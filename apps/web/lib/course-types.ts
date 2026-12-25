import type {JavaFile} from './project';
export type Lesson = {id:string; module:string; title:string; level:'Beginner'|'Intermediate'|'Advanced'; minutes:number; explanation:string; bullets:string[]; example:JavaFile[]; task:string; starter:JavaFile[]; expected:string; solution:JavaFile[]; input?:string; kind:'practice'|'guided'; origin:{package:string;files:string[]}};
export type CourseNavigation = Array<{name:string;lessons:Array<{id:string;title:string}>}>;
