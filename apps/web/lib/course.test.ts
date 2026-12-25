import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,modules,matches,getLesson,courseTracks} from './course-data';
import {javaProModules} from './javapro';
import {validateProject} from './project';

test('unique lesson ids and modules populated',()=>{assert.equal(new Set(lessons.map(x=>x.id)).size,lessons.length);assert.equal(modules.length,15);assert.ok(lessons.every(l=>l.explanation&&l.example&&l.task));});
test('runnable tasks have starter, answer, expected console',()=>{for(const l of lessons.filter(l=>l.kind==='practice')){for(const project of [l.example,l.starter,l.solution]) { assert.ok(validateProject(project).find(f=>f.name==='Main.java')?.code.includes('class Main')); }assert.ok(l.expected);}});
test('exact normalized console output',()=>{assert.ok(matches('Hello\r\n','Hello'));assert.ok(!matches('extra\nHello','Hello'));assert.ok(!matches('hello','Hello'));});
test('known and unknown lesson routes',()=>{assert.equal(getLesson('hello-java')?.title,'The main method and console output');assert.equal(getLesson('bad'),undefined);});
test('the starting 15 modules reflect the ordered actual JavaPro packages',()=>{assert.deepEqual(modules.map(m=>m.name),javaProModules.map(m=>m.name));assert.equal(lessons.length,48);for(const lesson of lessons){assert.ok(lesson.origin?.files.length);assert.equal(lesson.origin?.package,javaProModules.find(m=>m.name===lesson.module)?.package);assert.equal(lesson.kind,'practice');}});
test('only JavaPro content is published; previous unrelated routes no longer exist',()=>{assert.equal(lessons.length,48);assert.ok(lessons.every(l=>l.origin&&!('source' in l)));for(const id of ['car-registration-lab','hotel-reservation-total','hr-role-policy','two-sum-hashmap','reflection-metadata','generic-crud','spring-boot','lekolpay-domain-map']) assert.equal(getLesson(id),undefined,id);});

test('OOP uses all five reviewed source files as navigable English file names plus an entry point',()=>{for(const id of ['jp-objects','jp-account']){const lesson=getLesson(id)!;assert.deepEqual(lesson.example.map(f=>f.name),['Main.java','Person.java','PersonExample.java','BankAccount.java','BankAccountExample.java','DateUtil.java']);assert.equal(lesson.example.find(f=>f.name==='Main.java')?.code.includes('class Person'),false);}});

test('Java Fundamentals contains the complete original 15-module curriculum exactly once',()=>{
    assert.equal(courseTracks.length,1);
    assert.equal(courseTracks[0].id,'fundamentals');
    assert.equal(courseTracks[0].titleKey,'javaFundamentals');
    assert.deepEqual(courseTracks.flatMap(track=>track.modules.map(m=>m.name)),modules.map(m=>m.name));
    assert.deepEqual(courseTracks.flatMap(track=>track.modules.flatMap(m=>m.lessons.map(l=>l.id))),lessons.map(l=>l.id));
});
