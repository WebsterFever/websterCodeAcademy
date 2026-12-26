import type {MessageKey} from './i18n';

export const tutorActions=['why','simpler','example','error','exercises'] as const;
export type TutorAction=typeof tutorActions[number];
export const tutorLabels:Record<TutorAction,MessageKey>={
    why:'tutorWhy',
    simpler:'tutorSimpler',
    example:'tutorAnotherExample',
    error:'tutorErrorQuestion',
    exercises:'tutorExercises',
};
export const tutorSources=['lesson','concept','example','extra','exercise','solution','playground'] as const;
export type TutorSource=typeof tutorSources[number];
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
    if(action==='exercises'&&source!=='exercise'&&source!=='playground')throw Error('Invalid tutor request');
    if(action==='error'){
        if(source!=='concept'&&source!=='playground')throw Error('Invalid tutor request');
        if(typeof b.errorTicket!=='string'||b.errorTicket.length>16000||!b.errorTicket.match(/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/))throw Error('Run the Java code first');
    }else if(b.errorTicket!==undefined)throw Error('Invalid tutor request');
    return {lessonId:b.lessonId,source,action,...(typeof b.index==='number'?{index:b.index}:{}),...(typeof b.errorTicket==='string'?{errorTicket:b.errorTicket}:{})};
}
