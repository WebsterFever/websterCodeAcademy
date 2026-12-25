import test from 'node:test';
import assert from 'node:assert/strict';
import {translator,validLocale,localeOptions} from './i18n';
import {lessons,modules} from './course-data';
import enUI from './locales/en-ui.json';
import frUI from './locales/fr-ui.json'; import frLessons from './locales/fr-lessons.json';
import esUI from './locales/es-ui.json'; import esLessons from './locales/es-lessons.json';
import itUI from './locales/it-ui.json'; import itLessons from './locales/it-lessons.json';
import deUI from './locales/de-ui.json'; import deLessons from './locales/de-lessons.json';
import ptUI from './locales/pt-ui.json'; import ptLessons from './locales/pt-lessons.json';
const versions=[['fr',frUI,frLessons],['es',esUI,esLessons],['it',itUI,itLessons],['de',deUI,deLessons],['pt',ptUI,ptLessons]] as const;
const placeholders=(s:string)=>[...s.matchAll(/\{[a-zA-Z]+\}/g)].map(m=>m[0]).sort();
test('all six supported languages have a complete UI dictionary',()=>{
    assert.equal(localeOptions.length,6);
    assert.ok(localeOptions.every(option=>validLocale(option.code)));
    assert.equal(validLocale('ru'),false);
    for(const [locale,ui] of versions){
        assert.deepEqual(Object.keys(ui).sort(),Object.keys(enUI).sort(),locale);
        for(const key of Object.keys(enUI) as Array<keyof typeof enUI>){
            assert.ok(ui[key].trim(),locale+':'+key);
            assert.deepEqual(placeholders(ui[key]),placeholders(enUI[key]),locale+':'+key);
        }
        assert.ok(!translator(ui)('completedProgress',{completed:1,total:48}).includes('{'));
    }
});
test('complete lesson translations preserve the original project and output fields',()=>{
    for(const [locale,,data] of versions){
        assert.equal(data.modules.length,modules.length,locale);
        assert.deepEqual(Object.keys(data.lessons).sort(),lessons.map(l=>l.id).sort(),locale);
        for(const lesson of lessons){
            const translated=data.lessons[lesson.id as keyof typeof data.lessons];
            assert.deepEqual(Object.keys(translated).sort(),['bullets','explanation','task','title'],locale+':'+lesson.id);
            assert.equal(translated.bullets.length,lesson.bullets.length,locale+':'+lesson.id);
            assert.ok(translated.title.trim()&&translated.explanation.trim()&&translated.task.trim());
        }
    }
});
