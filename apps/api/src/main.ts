import 'reflect-metadata';
import 'dotenv/config';
import {Controller, Get, Post, Body, Headers, Injectable, Module, BadRequestException, UnauthorizedException, ConflictException, HttpException, HttpStatus, OnModuleInit, Req, Inject} from '@nestjs/common';
import {NestFactory} from '@nestjs/core';
import {Pool} from 'pg';
import {randomBytes, scryptSync, timingSafeEqual, createHash} from 'node:crypto';
import type {Request} from 'express';
import {reserveTutorQuota,tutorQuotaSchema,unlimitedTutorTesting} from './tutor-quota';

const digest=(s:string)=>createHash('sha256').update(s).digest('hex');
function field(v:unknown,max:number,min=1):string {if(typeof v!=='string'||v.length>max||v.length<min) throw new BadRequestException('Invalid input');return v;}
function hashPassword(p:string){const salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(p,salt,64).toString('hex');}
function checkPassword(p:string,hash:string){const [s,h]=hash.split(':');return timingSafeEqual(scryptSync(p,s,64),Buffer.from(h,'hex'));}
function email(v:unknown){const s=field(v,254).trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s))throw new BadRequestException('Enter a valid email');return s;}
const schema=`
CREATE TABLE IF NOT EXISTS academy_users (id UUID PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE IF NOT EXISTS academy_sessions (token_hash TEXT PRIMARY KEY, user_id UUID NOT NULL REFERENCES academy_users(id) ON DELETE CASCADE, expires_at TIMESTAMPTZ NOT NULL);
CREATE TABLE IF NOT EXISTS academy_progress (user_id UUID REFERENCES academy_users(id) ON DELETE CASCADE, lesson_id TEXT NOT NULL, completed_at TIMESTAMPTZ DEFAULT now(), PRIMARY KEY(user_id,lesson_id));
CREATE TABLE IF NOT EXISTS academy_run_quota (day DATE NOT NULL, scope TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(day,scope));
${tutorQuotaSchema}
`;
@Injectable()
class AcademyService implements OnModuleInit{
 private db=new Pool({connectionString:process.env.DATABASE_URL,max:8});
 async onModuleInit(){this.db.on('error',()=>console.error('Idle database connection interrupted'));if(!process.env.DATABASE_URL)throw Error('DATABASE_URL is required');await this.db.query(schema);console.info(unlimitedTutorTesting()?'Unlimited tutor testing enabled for all authenticated students':'Standard tutor quotas enabled');}
 async health(){await this.db.query('SELECT 1');return {ok:true};}
 async session(id:string){const t=randomBytes(32).toString('hex');await this.db.query("INSERT INTO academy_sessions VALUES ($1,$2,now()+interval '7 days')",[digest(t),id]);return t;}
 async register(b:any){const n=field(b?.name,80).trim();if(!n)throw new BadRequestException('Name is required');const e=email(b?.email),p=field(b?.password,128,10),id=crypto.randomUUID();
 try{await this.db.query('INSERT INTO academy_users (id,name,email,password_hash) VALUES ($1,$2,$3,$4)',[id,n,e,hashPassword(p)]);}catch(err:any){if(err?.code==='23505')throw new ConflictException('An account with this email already exists');throw err;}
 return {token:await this.session(id),user:{id,name:n,email:e}};}
 async login(b:any){const e=email(b?.email),p=field(b?.password,128,1);const {rows:[u]}=await this.db.query('SELECT id,name,email,password_hash FROM academy_users WHERE email=$1',[e]);
 if(!u){scryptSync(p,'dummy-salt',64);throw new UnauthorizedException('Invalid email or password');}if(!checkPassword(p,u.password_hash))throw new UnauthorizedException('Invalid email or password');
 return {token:await this.session(u.id),user:{id:u.id,name:u.name,email:u.email}};}
 token(h:string|undefined){if(!h?.match(/^Bearer [a-f0-9]{64}$/))throw new UnauthorizedException('Sign in first');return digest(h.slice(7));}
 async user(h:string|undefined){const {rows:[u]}=await this.db.query('SELECT u.id,u.name,u.email FROM academy_sessions s JOIN academy_users u ON u.id=s.user_id WHERE token_hash=$1 AND expires_at>now()',[this.token(h)]);if(!u)throw new UnauthorizedException('Sign in first');return u;}
 async logout(h:string|undefined){await this.db.query('DELETE FROM academy_sessions WHERE token_hash=$1',[this.token(h)]);return {ok:true};}
 async progress(h:string|undefined){const u=await this.user(h);const {rows}=await this.db.query('SELECT lesson_id FROM academy_progress WHERE user_id=$1 ORDER BY completed_at',[u.id]);return {completed:rows.map(r=>r.lesson_id)};}
 async complete(h:string|undefined,b:any){const u=await this.user(h);const id=field(b?.lessonId,100);if(!/^[a-z0-9-]+$/.test(id))throw new BadRequestException('Invalid lesson');await this.db.query('INSERT INTO academy_progress(user_id,lesson_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[u.id,id]);return this.progress(h);}
 async reserveTutor(h:string|undefined){const u=await this.user(h);return reserveTutorQuota(this.db,u.id);}
 async reserve(h:string|undefined){const u=await this.user(h);const c=await this.db.connect();try{await c.query('BEGIN');for(const [scope,limit] of [['global',Number(process.env.RUNS_GLOBAL_PER_DAY||100)],[u.id,Number(process.env.RUNS_PER_USER_PER_DAY||15)]] as const){if(!Number.isSafeInteger(limit)||limit<1||limit>10000)throw Error('Invalid runner limit');const r=await c.query('INSERT INTO academy_run_quota(day,scope,count) VALUES(current_date,$1,1) ON CONFLICT(day,scope) DO UPDATE SET count=academy_run_quota.count+1 WHERE academy_run_quota.count<$2 RETURNING count',[scope,limit]);if(!r.rowCount)throw new HttpException('Daily code execution limit reached. Try again tomorrow.',429);}await c.query('COMMIT');return {ok:true};}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}}
}
@Controller()
class AcademyController{
 private attempts=new Map<string,{count:number,until:number}>();
 constructor(@Inject(AcademyService) private readonly svc:AcademyService){}
 throttle(req:Request){const key=req.ip||'unknown';const now=Date.now();for(const [k,v] of this.attempts)if(v.until<now)this.attempts.delete(k);const v=this.attempts.get(key)||{count:0,until:now+60000};if(++v.count>20)throw new HttpException('Please wait before trying again',429);this.attempts.set(key,v);}
 @Get('health') health(){return this.svc.health();}
 @Post('auth/register') register(@Body() b:any,@Req() req:Request){this.throttle(req);return this.svc.register(b);}
 @Post('auth/login') login(@Body() b:any,@Req() req:Request){this.throttle(req);return this.svc.login(b);}
 @Post('auth/logout') logout(@Headers('authorization') h?:string){return this.svc.logout(h);}
 @Get('auth/me') me(@Headers('authorization') h?:string){return this.svc.user(h);}
 @Get('progress') progress(@Headers('authorization') h?:string){return this.svc.progress(h);}
 @Post('progress') complete(@Headers('authorization') h:string,@Body() b:any){return this.svc.complete(h,b);}
 @Post('tutor/reserve') reserveTutor(@Headers('authorization') h?:string){return this.svc.reserveTutor(h);}
 @Post('runs/reserve') reserve(@Headers('authorization') h?:string){return this.svc.reserve(h);}
}
@Module({controllers:[AcademyController],providers:[AcademyService]})class AppModule{}
async function bootstrap(){const app=await NestFactory.create(AppModule,{bodyParser:false});const express=require('express');app.use(express.json({limit:'24kb'}));await app.listen(Number(process.env.PORT||4000),'0.0.0.0');}
bootstrap().catch(e=>{console.error('API startup failed',e.message);process.exitCode=1;});
