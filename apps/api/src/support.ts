import {BadRequestException,ForbiddenException,NotFoundException,HttpException} from '@nestjs/common';
import type {Pool} from 'pg';

export const supportSchema=`
CREATE TABLE IF NOT EXISTS academy_support_messages (
 id BIGSERIAL PRIMARY KEY,
 user_id UUID NOT NULL REFERENCES academy_users(id) ON DELETE CASCADE,
 sender TEXT NOT NULL CHECK (sender IN ('student','admin')),
 body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 3000),
 lesson_id TEXT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 read_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS academy_support_user_id_idx ON academy_support_messages(user_id,id DESC);
CREATE INDEX IF NOT EXISTS academy_support_unread_idx ON academy_support_messages(user_id,sender,id) WHERE read_at IS NULL;
`;

export function requireAdmin(user:{id:string},adminId:string|null){
 if(!adminId||user.id!==adminId)throw new ForbiddenException('Admin access required');
}

export async function resolveAdmin(db:Pool,env:NodeJS.ProcessEnv=process.env):Promise<string|null>{
 const email=env.ACADEMY_ADMIN_EMAIL?.trim().toLowerCase();
 const cutoff=env.ACADEMY_ADMIN_CREATED_BEFORE?.trim();
 if(!email||!cutoff||!Number.isFinite(Date.parse(cutoff)))return null;
 const {rows}=await db.query('SELECT id FROM academy_users WHERE email=$1 AND created_at <= $2::timestamptz',[email,cutoff]);
 return typeof rows[0]?.id==='string'?rows[0].id:null;
}
function id(value:string){if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(value))throw new BadRequestException('Invalid user');return value;}
function cursor(value:unknown){if(typeof value!=='string'||!/^\d{1,18}$/.test(value))throw new BadRequestException('Invalid message cursor');return value;}
function page(value:unknown){const n=Number(value??0);if(!Number.isSafeInteger(n)||n<0||n>1000000)throw new BadRequestException('Invalid page');return n;}
export function validateMessage(raw:unknown){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new BadRequestException('Invalid message');
 const b=raw as Record<string,unknown>;
 if(Object.keys(b).some(k=>!['body','lessonId'].includes(k)))throw new BadRequestException('Invalid message');
 if(typeof b.body!=='string'||!b.body.trim()||b.body.trim().length>3000)throw new BadRequestException('Message must contain 1 to 3000 characters');
 if(b.lessonId!==undefined&&(typeof b.lessonId!=='string'||!(/^[a-z0-9-]{1,100}$/).test(b.lessonId)))throw new BadRequestException('Invalid lesson');
 return {body:b.body.trim(),lessonId:b.lessonId??null};
}
const fields='id::text AS id,sender,body,lesson_id AS "lessonId",created_at AS "createdAt",read_at AS "readAt"';

export async function listMessages(db:Pool,userId:string,before?:string){
 const params=[id(userId),...(before?[cursor(before)]:[])];
 const {rows}=await db.query(`SELECT ${fields} FROM academy_support_messages WHERE user_id=$1 ${before?'AND id<$2::bigint':''} ORDER BY academy_support_messages.id DESC LIMIT 101`,params);
 return {messages:rows.slice(0,100).reverse(),hasMore:rows.length>100};
}
export async function unreadMessages(db:Pool,userId:string,sender:'student'|'admin'){
 const {rows}=await db.query('SELECT count(*)::int AS count FROM academy_support_messages WHERE user_id=$1 AND sender=$2 AND read_at IS NULL',[id(userId),sender]);
 return {unread:rows[0].count as number};
}
export async function markMessagesRead(db:Pool,userId:string,sender:'student'|'admin',throughId:unknown){
 await db.query('UPDATE academy_support_messages SET read_at=now() WHERE user_id=$1 AND sender=$2 AND id <= $3::bigint AND read_at IS NULL',[id(userId),sender,cursor(throughId)]);
 return {ok:true};
}
export async function sendMessage(db:Pool,userId:string,sender:'student'|'admin',payload:unknown){
 const data=validateMessage(payload);
 const c=await db.connect();
 try{
  await c.query('BEGIN');
  // Lock the same student row to serialize burst checks, even across replicas.
  const exists=await c.query('SELECT id FROM academy_users WHERE id=$1 FOR UPDATE',[id(userId)]);
  if(!exists.rowCount)throw new NotFoundException('Student not found');
  const recent=await c.query("SELECT count(*)::int AS count FROM academy_support_messages WHERE user_id=$1 AND sender=$2 AND created_at>now()-interval '1 minute'",[userId,sender]);
  if(recent.rows[0].count>=20)throw new HttpException('Please wait before sending more messages',429);
  const {rows:[message]}=await c.query(`INSERT INTO academy_support_messages(user_id,sender,body,lesson_id) VALUES($1,$2,$3,$4) RETURNING ${fields}`,[userId,sender,data.body,sender==='student'?data.lessonId:null]);
  await c.query('COMMIT');
  return {message};
 }catch(error){await c.query('ROLLBACK');throw error;}finally{c.release();}
}

export async function studentList(db:Pool,offset:unknown,search:unknown,onlyChats:boolean,adminId:string){
 const skip=page(offset);
 const filter=typeof search==='string'?search.trim().slice(0,100):'';
 // All filters are parameterized. The administrator is not a subscriber.
 const criteria=`u.id<>$1 AND ($2='' OR position(lower($2) in lower(u.name))>0 OR position(lower($2) in lower(u.email))>0) ${onlyChats?'AND latest.id IS NOT NULL':''}`;
 const from=`FROM academy_users u LEFT JOIN LATERAL (SELECT id,body,sender,created_at FROM academy_support_messages WHERE user_id=u.id ORDER BY id DESC LIMIT 1) latest ON true`;
 const stats=await db.query(`SELECT count(*)::int AS total,count(*) FILTER (WHERE created_at >= now()-interval '24 hours')::int AS "newToday",count(*) FILTER (WHERE created_at>=now()-interval '7 days')::int AS "newWeek" FROM academy_users WHERE id<>$1`,[adminId]);
 const count=await db.query(`SELECT count(*)::int AS count ${from} WHERE ${criteria}`,[adminId,filter]);
 const {rows}=await db.query(`SELECT u.id,u.name,u.email,u.created_at AS "createdAt", latest.body AS "lastMessage",latest.sender AS "lastSender",latest.created_at AS "lastAt",
  (SELECT count(*)::int FROM academy_support_messages m WHERE m.user_id=u.id AND m.sender='student' AND m.read_at IS NULL) AS unread
  ${from} WHERE ${criteria}
  ORDER BY ${onlyChats?'latest.id DESC':'u.created_at DESC'},u.id LIMIT 50 OFFSET $3`,[adminId,filter,skip]);
 const unread=await db.query("SELECT count(*)::int AS count FROM academy_support_messages WHERE sender='student' AND read_at IS NULL AND user_id<>$1",[adminId]);
 return {students:rows,stats:{...stats.rows[0],unread:unread.rows[0].count},total:count.rows[0].count,offset:skip,pageSize:50};
}
