import test from 'node:test';
import assert from 'node:assert/strict';
import {explainCode} from './code-comments';
import {lessons} from './course-data';
import {expandedExamplesFor} from './expanded-course';
import {examplesFor} from './lesson-examples';
import {localeOptions} from './i18n';

test('every authored project with Java code receives explanations in all six languages',()=>{
    for(const lesson of lessons){
        const files=[...lesson.example,...lesson.starter,...lesson.solution,...expandedExamplesFor(lesson.id).flatMap(e=>e.files),...examplesFor(lesson.id,'en').flatMap(e=>e.files)];
        for(const file of files){
            const source=file.code;
            const baseline=explainCode(source);
            if(!source.trim()||source.trim().split('\n').every(line=>line.trim().startsWith('//')))continue;
            assert.ok(baseline.length,lesson.id+':'+file.name);
            for(const {code:locale} of localeOptions){
                const notes=explainCode(source,locale);
                assert.deepEqual(notes.map(n=>n.line),baseline.map(n=>n.line));
                for(const note of notes){
                    assert.ok(note.line>=1&&note.line<=source.split('\n').length);
                    assert.ok(note.text.trim()&&!/\{(name|type|parent|value|left|right|operator)\}/.test(note.text),lesson.id+':'+note.text);
                }
            }
            assert.equal(source,file.code);
        }
    }
});
test('casting explains widening and truncation; var reports the inferred type',()=>{
    const casting=lessons.find(l=>l.id==='jp-casting')!.example[0].code;
    const notes=explainCode(casting);
    assert.match(notes.find(n=>n.line===5)!.text,/long largerCount.*explicit cast/);
    assert.match(notes.find(n=>n.line===7)!.text,/truncating.*toward zero.*whole/);
    const inferred=explainCode(lessons.find(l=>l.id==='jp-var')!.example[0].code);
    assert.match(inferred.find(n=>n.line===5)!.text,/infers int/);
    assert.match(inferred.find(n=>n.line===7)!.text,/infers float/);
    assert.match(inferred.find(n=>n.line===8)!.text,/infers double/);
});
test('comments, strings and an unfinished program are never mistaken for executable instructions',()=>{
    const code='class Demo {\n    String text = "if (x) // sample";\n    // System.out.println("disabled");\n    void read() {\n        text.toString();\n    }\n}';
    const notes=explainCode(code);
    assert.ok(!notes.some(n=>n.line===3));
    assert.match(notes.find(n=>n.line===2)!.text,/String/);
    assert.doesNotThrow(()=>explainCode('class Broken { void f(){ var x ='));
    assert.equal(explainCode('').length,0);
});
