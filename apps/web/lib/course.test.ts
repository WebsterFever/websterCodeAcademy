import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,modules,foundationModules,foundationLessons,additionalModules,matches,getLesson} from './course';
import {javaProModules} from './javapro';

test('unique lesson ids and modules populated',()=>{assert.equal(new Set(lessons.map(x=>x.id)).size,lessons.length);assert.equal(foundationModules.length,15);assert.ok(lessons.every(l=>l.explanation&&l.example&&l.task));});
test('runnable tasks have starter, answer, expected console',()=>{for(const l of lessons.filter(l=>l.kind==='practice')){assert.ok(l.starter.includes('class Main'));assert.ok(l.solution.includes('class Main'));assert.ok(l.expected);}});
test('exact normalized console output',()=>{assert.ok(matches('Hello\r\n','Hello'));assert.ok(!matches('extra\nHello','Hello'));assert.ok(!matches('hello','Hello'));});
test('known and unknown lesson routes',()=>{assert.equal(getLesson('hello-java')?.title,'The main method and console output');assert.equal(getLesson('bad'),undefined);});
test('the starting 15 modules reflect the ordered actual JavaPro packages',()=>{assert.deepEqual(modules.slice(0,15).map(m=>m.name),javaProModules.map(m=>m.name));assert.equal(foundationLessons.length,48);for(const lesson of foundationLessons){assert.ok(lesson.origin?.files.length);assert.equal(lesson.origin?.package,javaProModules.find(m=>m.name===lesson.module)?.package);assert.equal(lesson.kind,'practice');}});
test('supplementary lessons are after foundations, preserve prior lesson routes, and expose no repository links',()=>{assert.ok(additionalModules.length>0);assert.ok(lessons.every(l=>!l.source));for(const id of ['car-registration-lab','hotel-reservation-total','hr-role-policy','two-sum-hashmap','reflection-metadata','generic-crud','spring-boot']) assert.ok(getLesson(id),id);});
