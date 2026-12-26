'use client';
import type {ConceptExample} from '@/lib/concept-examples';
import RunnableExample from './RunnableExample';
import TutorPanel from './TutorPanel';

export default function ConceptIDE({example,lessonId,conceptIndex}:{example:ConceptExample;lessonId:string;conceptIndex:number}){
    return <RunnableExample example={example} lessonId={lessonId} renderTutor={errorTicket=><TutorPanel lessonId={lessonId} source="concept" index={conceptIndex} errorTicket={errorTicket}/>}/>;
}
