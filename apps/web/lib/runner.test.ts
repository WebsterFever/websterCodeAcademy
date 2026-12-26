import test from 'node:test';
import assert from 'node:assert/strict';
import {validateRun} from './runner';
import {validateProject,MAX_FILES,MAX_FILE_BYTES,MAX_PROJECT_BYTES} from './project';
const main={name:'Main.java',code:'public class Main {}'};
const person={name:'Person.java',code:'public class Person {}'};
test('valid multi-file runner payload and single-file backwards compatibility',()=>{
    assert.deepEqual(validateRun({files:[main,person],lessonId:'jp-objects'}),{files:[main,person],lessonId:'jp-objects',input:'',exampleOnly:false});
    assert.deepEqual(validateRun({code:main.code,lessonId:'hello-java'}),{files:[main],lessonId:'hello-java',input:'',exampleOnly:false});
});
test('reject invalid, empty, ambiguous and oversized payloads',()=>{
    for(const payload of [null,{}, {code:' ',lessonId:'x'},{code:'a'.repeat(MAX_FILE_BYTES+1),lessonId:'x'},{code:'ok',lessonId:'x',input:'x'.repeat(4001)}, {files:[main],code:'x',lessonId:'x'}, {files:[{...main,code:''}],lessonId:'x'}])assert.throws(()=>validateRun(payload));
});
test('reject traversal, shell options, duplicate filenames, missing entry point and oversized projects',()=>{
    for(const name of ['../Main.java','/tmp/Main.java','Sub/Person.java','-J.java','Person;id.java','x.java\\foo','foo.txt','package-info.java']) assert.throws(()=>validateProject([main,{name,code:'class X {}'}]),name);
    assert.throws(()=>validateProject([main,{...person,name:'main.java'}]));
    assert.throws(()=>validateProject([person]));
    assert.throws(()=>validateProject([main,...Array.from({length:MAX_FILES},(_,i)=>({name:'F'+i+'.java',code:'x'}))]));
    assert.throws(()=>validateProject([main,{name:'F.java',code:'x'.repeat(MAX_FILE_BYTES)},{name:'G.java',code:'x'.repeat(MAX_PROJECT_BYTES-MAX_FILE_BYTES)}]));
});
