import test from 'node:test';
import assert from 'node:assert/strict';
import {teacherCues,teacherProject,validateTeacherRequest} from './audio-teacher';
import {expandedExamplesFor,expandedBullets} from './expanded-course';
import {lessons} from './course-data';
import {localeOptions} from './i18n';
import fr from './locales/fr-lessons.json';
import es from './locales/es-lessons.json';
import it from './locales/it-lessons.json';
import de from './locales/de-lessons.json';
import pt from './locales/pt-lessons.json';

test('every course concept gets bounded, valid synchronized word cues in all six languages',()=>{
    const translations={fr,es,it,de,pt};
    for(const lesson of lessons){
        const files=expandedExamplesFor(lesson.id);
        for(const {code:locale} of localeOptions){
            const localized=locale==='en'?lesson:{...lesson,...translations[locale].lessons[lesson.id as keyof typeof fr.lessons]};
            const bullets=expandedBullets(localized,locale);
            files.forEach((example,index)=>{
                const cues=teacherCues(example.files,locale,bullets[index]);
                assert.ok(cues.length,lesson.id+' '+locale+' '+index);
                assert.equal(new Set(cues.map(c=>c.file+':'+c.line)).size,cues.length);
                for(const cue of cues){
                    assert.ok(example.files.find(f=>f.name===cue.file)?.code.split('\n')[cue.line-1]?.trim());
                    assert.ok(cue.text.trim()&&cue.text.length<=1600);
                }
            });
        }
    }
});
test('public concept explains the highlighted declaration and method calls in order',()=>{
    const lesson=lessons.find(l=>l.id==='hello-java')!;
    const localized={...lesson,conceptExamples:expandedExamplesFor(lesson.id),bullets:expandedBullets(lesson,'en')};
    const project=teacherProject(localized,{lessonId:'hello-java',source:'concept',index:0});
    const cues=teacherCues(project.files,'en',project.focus);
    assert.match(cues[0].text,/public/i);assert.equal(cues[0].line,1);
    assert.ok(cues.some(c=>c.line===3&&c.text.includes('greet')));
    assert.ok(cues.some(c=>c.line===7&&c.text.includes('Hello')));
    assert.notEqual(teacherCues(project.files,'fr')[0].text,teacherCues(project.files,'en')[0].text);
});
test('audio requests cannot submit free text, arbitrary filenames or malformed references',()=>{
    const good={lessonId:'hello-java',source:'concept',index:0,file:'Main.java',line:1};
    assert.deepEqual(validateTeacherRequest(good),good);
    for(const bad of [{...good,text:'read arbitrary text'},{...good,file:'../Main.java'},{...good,line:0},{...good,index:-1},{...good,source:'example'},{...good,source:'playground'}])assert.throws(()=>validateTeacherRequest(bad));
});

test('Realtime PCM is wrapped in a valid 24 kHz mono WAV',async()=>{
    const {pcmToWav}=await import('./teacher-voice');
    const pcm=Buffer.alloc(48000);
    const wav=pcmToWav(pcm);
    assert.equal(wav.toString('ascii',0,4),'RIFF');
    assert.equal(wav.readUInt32LE(24),24000);
    assert.equal(wav.readUInt16LE(22),1);
    assert.equal(wav.readUInt32LE(40),48000);
    assert.deepEqual(wav.subarray(44),pcm);
    assert.throws(()=>pcmToWav(Buffer.alloc(1)));
});
