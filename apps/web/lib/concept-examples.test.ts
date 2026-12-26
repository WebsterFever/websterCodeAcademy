import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from './course-data';
import {conceptExamplesFor} from './concept-examples';
import {validateProject} from './project';
import {validateRun} from './runner';

test('each concept in every lesson has its own validated runnable source and expected result',()=>{
    for(const lesson of lessons){
        const examples=conceptExamplesFor(lesson.id);
        assert.equal(examples.length,lesson.bullets.length,lesson.id);
        for(const example of examples){
            validateProject(example.files);
            assert.ok(example.expected.trim());
            assert.equal(validateRun({files:example.files,input:example.input||'',lessonId:lesson.id,exampleOnly:true}).exampleOnly,true);
        }
    }
});
test('example mode is explicit and defaults to false for existing exercise requests',()=>{
    const files=conceptExamplesFor('jp-var')[0].files;
    assert.equal(validateRun({files,lessonId:'jp-var'}).exampleOnly,false);
    assert.throws(()=>validateRun({files,lessonId:'jp-var',exampleOnly:'yes'}));
});
