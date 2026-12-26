import {HttpException} from '@nestjs/common';
import type {Pool} from 'pg';

export const tutorQuotaSchema = `
CREATE TABLE IF NOT EXISTS academy_tutor_quota (
  period DATE NOT NULL,
  scope TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(period, scope)
);`;

function limit(name:string,fallback:number,max:number){
    const n=Number(process.env[name]||fallback);
    if(!Number.isSafeInteger(n)||n<1||n>max)throw Error('Invalid tutor usage limit');
    return n;
}

// During the owner's private beta all authenticated students may ask without
// daily or monthly caps. Set TUTOR_UNLIMITED_TEST_MODE=false before launch
// to restore the transactional limits below.
export function unlimitedTutorTesting(env:NodeJS.ProcessEnv=process.env){
    return (env.TUTOR_UNLIMITED_TEST_MODE??'true').trim().toLowerCase()==='true';
}

// Reserve before calling the AI provider. All three counters update atomically;
// if any limit is reached, the earlier increments are rolled back.
export async function reserveTutorQuota(db:Pool,userId:string){
    if(unlimitedTutorTesting())return {ok:true};
    const scopes=[
        {name:'global-month',period:"date_trunc('month',now() AT TIME ZONE 'UTC')::date",max:limit('TUTOR_GLOBAL_PER_MONTH',1000,100000)},
        {name:'global-day',period:"(now() AT TIME ZONE 'UTC')::date",max:limit('TUTOR_GLOBAL_PER_DAY',50,10000)},
        {name:'student:'+userId,period:"(now() AT TIME ZONE 'UTC')::date",max:limit('TUTOR_PER_USER_PER_DAY',10,1000)},
    ];
    const c=await db.connect();
    try{
        await c.query('BEGIN');
        for(const scope of scopes){
            const result=await c.query(`INSERT INTO academy_tutor_quota(period,scope,count) VALUES(${scope.period},$1,1)
              ON CONFLICT(period,scope) DO UPDATE SET count=academy_tutor_quota.count+1
              WHERE academy_tutor_quota.count<$2 RETURNING count`,[scope.name,scope.max]);
            if(!result.rowCount)throw new HttpException('AI tutor usage limit reached.',429);
        }
        await c.query('COMMIT');
        return {ok:true};
    }catch(e){await c.query('ROLLBACK');throw e;}
    finally{c.release();}
}
