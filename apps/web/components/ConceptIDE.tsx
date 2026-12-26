'use client';
import type {ConceptExample} from '@/lib/concept-examples';
import RunnableExample from './RunnableExample';
import TutorPanel from './TutorPanel';

export default function ConceptIDE({example,lessonId,conceptIndex,focus}:{example:ConceptExample;lessonId:string;conceptIndex:number;focus:string}){
    return <RunnableExample example={example} lessonId={lessonId} teacherReference={{lessonId,source:"concept",index:conceptIndex}} teacherFocus={focus} renderTutor={errorTicket=><TutorPanel lessonId={lessonId} source="concept" index={conceptIndex} errorTicket={errorTicket}/>}/>;
}
