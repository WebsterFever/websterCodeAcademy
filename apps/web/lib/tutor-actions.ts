import type {MessageKey} from './i18n';

export const tutorActions=['simpler','example','error','exercises'] as const;
export type TutorAction=typeof tutorActions[number];
export const tutorLabels:Record<TutorAction,MessageKey>={
    simpler:'tutorSimpler',
    example:'tutorAnotherExample',
    error:'tutorErrorQuestion',
    exercises:'tutorExercises',
};
export const tutorSources=['lesson','concept','example','extra','exercise','solution','playground'] as const;
export type TutorSource=typeof tutorSources[number];

// This single source of truth governs both the UI and server validation.
// Explanations and read-only samples have no compiler error to diagnose.
export function tutorActionsFor(source:TutorSource):TutorAction[]{
    const actions:TutorAction[]=['simpler','example'];
    if(source==='concept'||source==='playground')actions.push('error');
    if(source==='exercise'||source==='playground')actions.push('exercises');
    return actions;
}
export type TutorContext={lessonId:string;source:TutorSource;index?:number};
export type TutorRequest=TutorContext&{action:TutorAction;errorTicket?:string};

export function validateTutorRequest(raw:unknown):TutorRequest{
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid tutor request');
    const b=raw as Record<string,unknown>;
    if(Object.keys(b).some(k=>!['lessonId','source','index','action','errorTicket'].includes(k)))throw Error('Invalid tutor request');
    if(typeof b.lessonId!=='string'||!/^[a-z0-9-]{1,100}$/.test(b.lessonId)||
        !tutorSources.includes(b.source as TutorSource)||!tutorActions.includes(b.action as TutorAction))throw Error('Invalid tutor request');
    const source=b.source as TutorSource;
    const action=b.action as TutorAction;
    if(source==='concept'||source==='extra'){
        if(typeof b.index!=='number'||!Number.isInteger(b.index)||b.index<0||b.index>100)throw Error('Invalid tutor request');
    }else if(b.index!==undefined)throw Error('Invalid tutor request');
    if(!tutorActionsFor(source).includes(action))throw Error('Invalid tutor request');
    if(action==='error'){
        if(typeof b.errorTicket!=='string'||b.errorTicket.length>16000||!b.errorTicket.match(/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/))throw Error('Run the Java code first');
    }else if(b.errorTicket!==undefined)throw Error('Invalid tutor request');
    return {lessonId:b.lessonId,source,action,...(typeof b.index==='number'?{index:b.index}:{}),...(typeof b.errorTicket==='string'?{errorTicket:b.errorTicket}:{})};
}
