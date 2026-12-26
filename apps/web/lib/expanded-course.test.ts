import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from './course-data';
import {expansionPacks,expansions,expandedExamplesFor,expandedBullets} from './expanded-course';
import {validateProject} from './project';
import fr from './locales/fr-lessons.json';
import es from './locales/es-lessons.json';
import it from './locales/it-lessons.json';
import de from './locales/de-lessons.json';
import pt from './locales/pt-lessons.json';
import type {Locale} from './i18n';

const localized={fr,es,it,de,pt};

test('all 48 ordered JavaPro lessons include at least 12 distinct runnable concept projects',()=>{
    const ids=expansionPacks.flatMap(pack=>Object.keys(pack));
    assert.equal(new Set(ids).size,ids.length,'duplicate lesson pack');
    assert.deepEqual(Object.keys(expansions).sort(),lessons.map(l=>l.id).sort());
    let total=0;
    for(const lesson of lessons){
        const projects=expandedExamplesFor(lesson.id);
        assert.ok(projects.length>=12,lesson.id);
        // Independently authored examples must differ in their program or supplied input.
        const keys=projects.map(p=>JSON.stringify([p.files.map(f=>[f.name,f.code.replace(/\s+/g,' ').trim()]),p.input||'']));
        assert.equal(new Set(keys).size,keys.length,lesson.id+': duplicate projects');
        for(const p of projects){
            validateProject(p.files);
            assert.ok(p.expected.trim(),lesson.id);
        }
        total+=projects.length;
    }
    assert.ok(total>=576);
});

test('every expanded concept is explained in all six course languages and preserves its original example',()=>{
    for(const lesson of lessons){
        const expected=expandedExamplesFor(lesson.id).length;
        for(const card of expansions[lesson.id]){
            if(typeof card.text!=='number'){
                assert.equal(card.text.length,6,lesson.id);
                for(const text of card.text)assert.ok(text.trim().length>=45,lesson.id+': '+text);
            }
        }
        assert.equal(expandedBullets(lesson,'en').length,expected,lesson.id);
        for(const [locale,translation] of Object.entries(localized)){
            const source=translation.lessons[lesson.id as keyof typeof translation.lessons];
            const bullets=expandedBullets({id:lesson.id,bullets:source.bullets},locale as Locale);
            assert.equal(bullets.length,expected,locale+':'+lesson.id);
            assert.ok(bullets.every(b=>b.trim().length>0),locale+':'+lesson.id);
        }
    }
});
