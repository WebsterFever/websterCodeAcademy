import {javaProLessons} from './javapro';
import type {Lesson,CourseNavigation,CourseTrack} from './course-types';
// The complete curriculum data resides on the application server.
export const lessons:Lesson[]=javaProLessons;
export const modules=[...new Set(lessons.map(x=>x.module))].map(name=>({name,lessons:lessons.filter(l=>l.module===name)}));
// Only names and IDs are needed by the authenticated navigation sidebar.
export const courseNavigation:CourseNavigation=modules.map(m=>({name:m.name,lessons:m.lessons.map(({id,title})=>({id,title}))}));
// Tracks own modules, so Advanced Java can be added later without renumbering or altering the existing lessons.
export const courseTracks:CourseTrack[]=[{id:'fundamentals',titleKey:'javaFundamentals',modules:courseNavigation}];
export const courseInfo={name:'Java',description:'The complete 15-module JavaPro curriculum, from the main method to reflection.',lessons:lessons.length};
export function getLesson(id:string){return lessons.find(l=>l.id===id);}
export const normalized=(s:string)=>s.replace(/\r\n/g,'\n').trim();
export function matches(actual:string,expected:string){return normalized(actual)===normalized(expected);}
