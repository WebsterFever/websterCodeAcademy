import test from 'node:test';import assert from 'node:assert/strict';import {validateRun} from './runner';
test('valid runner payload',()=>assert.deepEqual(validateRun({code:'class Main {}',lessonId:'hello-java'}),{code:'class Main {}',lessonId:'hello-java',input:''}));
test('invalid, empty and oversized payload denied',()=>{for(const payload of [null,{}, {code:' ',lessonId:'x'},{code:'a'.repeat(16001),lessonId:'x'},{code:'ok',lessonId:'x',input:'x'.repeat(4001)}])assert.throws(()=>validateRun(payload));});
