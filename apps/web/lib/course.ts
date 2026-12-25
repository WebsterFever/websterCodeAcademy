import {javaProLessons} from './javapro';
import type {JavaFile} from './project';
export type Lesson = {id:string; module:string; title:string; level:'Beginner'|'Intermediate'|'Advanced'; minutes:number; explanation:string; bullets:string[]; example:JavaFile[]; task:string; starter:JavaFile[]; expected:string; solution:JavaFile[]; input?:string; kind:'practice'|'guided'; origin:{package:string;files:string[]};};
// The entire published course is the 15 ordered JavaPro modules.
export const lessons: Lesson[] = javaProLessons;
export const modules = [...new Set(lessons.map(x=>x.module))].map(name=>({name,lessons:lessons.filter(l=>l.module===name)}));
export const courseInfo={name:'Java',description:'The complete 15-module JavaPro curriculum, from the main method to reflection.',lessons:lessons.length};
export function getLesson(id:string){return lessons.find(l=>l.id===id);}
export const normalized=(s:string)=>s.replace(/\r\n/g,'\n').trim();
export function matches(actual:string,expected:string){return normalized(actual)===normalized(expected);}
