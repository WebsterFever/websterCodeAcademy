import type {Locale} from './i18n';
import type {Lesson} from './course-types';
import type {JavaFile} from './project';
import {explainCode} from './code-comments';
import {splitConcept} from './reading-format';

export type TeacherSource='concept'|'example'|'extra'|'solution';
export type TeacherReference={lessonId:string;source:TeacherSource;index?:number};
export type TeacherCue={file:string;line:number;text:string};
export const teacherLanguages:Record<Locale,string>={en:'English',fr:'French',es:'Spanish',it:'Italian',de:'German',pt:'Portuguese'};

// Use only the course's reviewed examples and localized explanations.
export function teacherProject(lesson:Lesson,ref:TeacherReference):{files:JavaFile[];focus:string}{
    switch(ref.source){
        case 'concept': {
            const example=lesson.conceptExamples?.[ref.index!];
            const focus=lesson.bullets[ref.index!];
            if(!example||!focus)throw Error('Unknown concept');
            return {files:example.files,focus};
        }
        case 'extra':{
            const example=lesson.additionalExamples?.[ref.index!];
            if(!example)throw Error('Unknown example');
            return {files:example.files,focus:example.explanation};
        }
        case 'example':return {files:lesson.example,focus:lesson.explanation};
        case 'solution':return {files:lesson.solution,focus:''};
    }
}

export function teacherCues(files:JavaFile[],locale:Locale,focus=''):TeacherCue[]{
    const cues:TeacherCue[]=[];
    // Open Main first, then explain the supporting files in project order.
    const ordered=[...files].sort((a,b)=>Number(b.name==='Main.java')-Number(a.name==='Main.java'));
    for(const file of ordered){
        const lines=file.code.trimEnd().split('\n');
        const notes=explainCode(file.code.trimEnd(),locale);
        for(const note of notes)cues.push({file:file.name,line:note.line,text:note.text});
        // A short file with unfamiliar syntax still has a visible anchor.
        if(!notes.length&&focus){
            const index=lines.findIndex(line=>line.trim()&&!/^[{}]+$/.test(line.trim()));
            if(index>=0)cues.push({file:file.name,line:index+1,text:focus});
        }
    }
    // Put the specific pedagogical focus on the actual matching expression,
    // rather than reading it over an unrelated class declaration.
    if(focus&&cues.length){
        const {heading}=splitConcept(focus);
        const phrase=heading.trim().replace(/[`"']/g,'');
        const target=phrase&&phrase.length<65?cues.find(c=>files.find(f=>f.name===c.file)?.code.split('\n')[c.line-1]?.includes(phrase)):undefined;
        const cue=target||cues[0];
        if(cue.text!==focus)cue.text=(focus.length>340?focus.slice(0,340).replace(/\s+\S*$/,'')+'…':focus)+' '+cue.text;
    }
    return cues.map(c=>({...c,text:c.text.slice(0,720)}));
}

export function validateTeacherRequest(value:unknown):TeacherReference&{file:string;line:number}{
    if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Invalid request');
    const v=value as Record<string,unknown>;
    if(Object.keys(v).some(k=>!['lessonId','source','index','file','line'].includes(k)))throw Error('Invalid request');
    if(typeof v.lessonId!=='string'||!/^([a-z0-9-]{1,80})$/.test(v.lessonId)||
        !['concept','example','extra','solution'].includes(String(v.source))||
        typeof v.file!=='string'||!/^[a-zA-Z_$][\w$]*\.java$/.test(v.file)||
        typeof v.line!=='number'||!Number.isInteger(v.line)||v.line<1||v.line>1000)throw Error('Invalid request');
    const indexed=v.source==='concept'||v.source==='extra';
    if(indexed?(typeof v.index!=='number'||!Number.isInteger(v.index)||v.index<0||v.index>=100):v.index!==undefined)throw Error('Invalid index');
    return v as TeacherReference&{file:string;line:number};
}
