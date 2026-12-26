import test from 'node:test';
import assert from 'node:assert/strict';
import type {Pool} from 'pg';
import {reserveTutorQuota,unlimitedTutorTesting} from './tutor-quota';

test('per-user and global tutor limits roll back the entire failed reservation',async()=>{
    const names=['TUTOR_PER_USER_PER_DAY','TUTOR_GLOBAL_PER_DAY','TUTOR_GLOBAL_PER_MONTH','TUTOR_UNLIMITED_TEST_MODE'] as const;
    const previous=names.map(name=>process.env[name]);
    process.env.TUTOR_UNLIMITED_TEST_MODE='false';
    process.env.TUTOR_PER_USER_PER_DAY='2';
    process.env.TUTOR_GLOBAL_PER_DAY='3';
    process.env.TUTOR_GLOBAL_PER_MONTH='4';
    let counts=new Map<string,number>(),pending=new Map<string,number>();
    const db={connect:async()=>({
        query:async(sql:string,args?:[string,number])=>{
            if(sql==='BEGIN')pending=new Map(counts);
            else if(sql==='COMMIT')counts=new Map(pending);
            else if(sql==='ROLLBACK')pending=new Map(counts);
            else if(args){
                const [scope,limit]=args;
                const current=pending.get(scope)||0;
                if(current>=limit)return {rowCount:0};
                pending.set(scope,current+1);return {rowCount:1};
            }else throw Error('Unexpected query');
            return {rowCount:null};
        },
        release(){}
    })} as unknown as Pool;
    try{
        await reserveTutorQuota(db,'alice');
        await reserveTutorQuota(db,'alice');
        await assert.rejects(reserveTutorQuota(db,'alice'),{status:429});
        assert.equal(counts.get('global-day'),2);
        assert.equal(counts.get('global-month'),2);
        await reserveTutorQuota(db,'bob');
        await assert.rejects(reserveTutorQuota(db,'charlie'),{status:429});
        assert.equal(counts.get('global-day'),3);
        assert.equal(counts.get('global-month'),3);
        assert.equal(counts.has('student:charlie'),false);
        process.env.TUTOR_GLOBAL_PER_DAY='8';
        await reserveTutorQuota(db,'bob');
        await assert.rejects(reserveTutorQuota(db,'charlie'),{status:429});
        assert.equal(counts.get('global-month'),4);
        assert.equal(counts.get('global-day'),4);
    }finally{
        names.forEach((name,i)=>previous[i]===undefined?delete process.env[name]:process.env[name]=previous[i]);
    }
});


test('unlimited beta disables all AI tutor caps, independently of account',async()=>{
    const old=process.env.TUTOR_UNLIMITED_TEST_MODE;
    process.env.TUTOR_UNLIMITED_TEST_MODE='true';
    let called=0;
    const db={connect:async()=>{called++;throw Error('Quota DB should not be opened in unlimited mode');}} as unknown as Pool;
    try{
        for(const user of ['student-1','student-2'])for(let i=0;i<1500;i++)assert.deepEqual(await reserveTutorQuota(db,user),{ok:true});
        assert.equal(called,0);
        assert.equal(unlimitedTutorTesting({}),true);
        assert.equal(unlimitedTutorTesting({TUTOR_UNLIMITED_TEST_MODE:'false'}),false);
        assert.equal(unlimitedTutorTesting({TUTOR_UNLIMITED_TEST_MODE:'typo'}),false);
    }finally{
        if(old===undefined)delete process.env.TUTOR_UNLIMITED_TEST_MODE;else process.env.TUTOR_UNLIMITED_TEST_MODE=old;
    }
});
