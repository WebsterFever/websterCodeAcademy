import test from 'node:test';
import assert from 'node:assert/strict';
import {examplesFor,extraExamples} from './lesson-examples';
import {localeOptions} from './i18n';
import {lessons} from './course-data';
import {validateProject} from './project';
test('worked examples are tied to existing lessons, with all languages and identical executable code',()=>{
    for(const [lessonId,examples] of Object.entries(extraExamples)){
        assert.ok(lessons.some(lesson=>lesson.id===lessonId));
        assert.equal(new Set(examples.map(example=>example.id)).size,examples.length);
        for(const example of examples){validateProject(example.files);assert.ok(example.expected);}
        const english=examplesFor(lessonId,'en');
        for(const {code} of localeOptions){
            const localized=examplesFor(lessonId,code);
            assert.equal(localized.length,english.length);
            for(const [i,ex] of localized.entries()){
                assert.ok(ex.title.trim()&&ex.explanation.trim());
                assert.deepEqual(ex.files,english[i].files);
                assert.equal(ex.expected,english[i].expected);
            }
        }
    }
    assert.equal(examplesFor('jp-types','en').length,3);
});
