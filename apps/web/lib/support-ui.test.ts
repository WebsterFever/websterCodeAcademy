import test from 'node:test';
import assert from 'node:assert/strict';
import {mergeMessages,type SupportMessage} from './support-ui';
const message=(id:string,body='Hello'):SupportMessage=>({id,sender:'student',body,lessonId:null,createdAt:'2026-12-26T12:00:00Z',readAt:null});
test('support message polling preserves earlier history, de-duplicates and sorts numeric IDs',()=>{
 const result=mergeMessages([message('2'),message('10')],[message('10','Updated'),message('11')]);
 assert.deepEqual(result.map(m=>m.id),['2','10','11']);assert.equal(result[1].body,'Updated');
});
