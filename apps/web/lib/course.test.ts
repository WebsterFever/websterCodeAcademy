import test from 'node:test';import assert from 'node:assert/strict';import {lessons,modules,matches,getLesson} from './course';
test('unique lesson ids and all modules populated',()=>{assert.equal(new Set(lessons.map(x=>x.id)).size,lessons.length);assert.equal(modules.length,11);assert.ok(lessons.every(l=>l.explanation&&l.example&&l.task));});
test('runnable tasks have starter, answer, expected console',()=>{for(const l of lessons.filter(l=>l.kind==='practice')){assert.ok(l.starter.includes('class Main'));assert.ok(l.solution.includes('class Main'));assert.ok(l.expected);}});
test('exact normalized console output',()=>{assert.ok(matches('Hello\r\n','Hello'));assert.ok(!matches('extra\nHello','Hello'));assert.ok(!matches('hello','Hello'));});
test('known and unknown lesson routes',()=>{assert.equal(getLesson('hello-java')?.title,'Your first Java program');assert.equal(getLesson('bad'),undefined);});

test('engineering track is referenced and covers practical projects',()=>{const advanced=lessons.filter(l=>l.source);assert.ok(advanced.length>=25);assert.ok(advanced.every(l=>l.source!.url.startsWith('https://github.com/websterfievre-dotcom/Java-Backend-Engineering/tree/main/')));for(const id of ['car-registration-lab','hotel-reservation-total','hr-role-policy','two-sum-hashmap','lekolpay-many-to-one','lekolpay-tuition-balance'])assert.ok(getLesson(id)?.source);});
