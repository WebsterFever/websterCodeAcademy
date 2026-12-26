import test from 'node:test';
import assert from 'node:assert/strict';
import type {Pool} from 'pg';
import {requireAdmin,resolveAdmin,validateMessage,listMessages,markMessagesRead,unreadMessages} from './support';

test('only the configured existing administrator can access the private inbox',async()=>{
 const db={query:async(sql:string,args:string[])=>{assert.match(sql,/created_at <= \$2/);assert.deepEqual(args,['owner@example.invalid','2026-12-26T12:00:00Z']);return {rows:[{id:'admin-id'}]};}} as unknown as Pool;
 assert.equal(await resolveAdmin(db,{}),null);
 const admin=await resolveAdmin(db,{ACADEMY_ADMIN_EMAIL:'owner@example.invalid',ACADEMY_ADMIN_CREATED_BEFORE:'2026-12-26T12:00:00Z'});
 assert.equal(admin,'admin-id');assert.doesNotThrow(()=>requireAdmin({id:'admin-id'},admin));
 assert.throws(()=>requireAdmin({id:'normal-id'},admin),{status:403});
 assert.throws(()=>requireAdmin({id:'admin-id'},null),{status:403});
});
test('message authors and recipient identities are not accepted from clients',()=>{
 assert.deepEqual(validateMessage({body:' Hello ',lessonId:'hello-java'}),{body:'Hello',lessonId:'hello-java'});
 for(const payload of [{body:'hello',userId:'someone-else'},{body:'hello',sender:'admin'},{body:' '},{body:'a'.repeat(3001)},{body:'hello',lessonId:'../../admin'}])assert.throws(()=>validateMessage(payload),{status:400});
});
test('history and read receipts are scoped by authenticated conversation and sender',async()=>{
 const userId='11111111-1111-4111-8111-111111111111';
 let queries=0;
 const db={query:async(sql:string,args:string[])=>{
  queries++;assert.match(sql,/user_id=\$1/);assert.equal(args[0],userId);
  if(sql.startsWith('UPDATE')){assert.equal(args[1],'admin');assert.equal(args[2],'15');assert.match(sql,/id <= \$3::bigint/);return {rows:[]};}
  if(sql.includes('count'))return {rows:[{count:3}]};return {rows:[]};
 }} as unknown as Pool;
 assert.deepEqual(await listMessages(db,userId),{messages:[],hasMore:false});
 assert.deepEqual(await unreadMessages(db,userId,'admin'),{unread:3});
 await markMessagesRead(db,userId,'admin','15');
 assert.equal(queries,3);
 await assert.rejects(markMessagesRead(db,userId,'admin','15 OR 1=1'),{status:400});
});
