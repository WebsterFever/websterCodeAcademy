import test from 'node:test';
import assert from 'node:assert/strict';
import {safeNextPath,loginPath} from './auth-path';
test('sign-in returns to the requested internal course route',()=>{
 assert.equal(safeNextPath('/courses'),'/courses');
 assert.equal(loginPath('/admin'),'/login?next=%2Fadmin');
 assert.equal(safeNextPath('/learn'),'/learn');
 assert.equal(loginPath('/learn'),'/login?next=%2Flearn');
 assert.equal(safeNextPath('/learn/jp-objects#practice'),'/learn/jp-objects#practice');
 assert.equal(loginPath('/learn/jp-objects'),'/login?next=%2Flearn%2Fjp-objects');
});
test('post-login redirect rejects untrusted destinations',()=>{
 for(const input of [null,'https://evil.test','//evil.test','/learn/../evil','/learn/x?next=https://evil.test','/learn/x\n','/login','javascript:alert(1)','/learn/%2f%2fevil.test'])assert.equal(safeNextPath(input),'/learn');
});
