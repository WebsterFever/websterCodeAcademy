import type {JavaFile} from './project';
import type {MessageKey} from './i18n';
export type Lesson = {id:string; module:string; title:string; level:'Beginner'|'Intermediate'|'Advanced'; minutes:number; explanation:string; bullets:string[]; example:JavaFile[]; task:string; starter:JavaFile[]; expected:string; solution:JavaFile[]; input?:string; kind:'practice'|'guided'; origin:{package:string;files:string[]}};
export type CourseNavigation = Array<{name:string;lessons:Array<{id:string;title:string}>}>;

export type CourseTrack = {id:string;titleKey:MessageKey;modules:CourseNavigation};
