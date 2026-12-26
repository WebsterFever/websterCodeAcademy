import type {JavaFile} from './project';
import type {ConceptExample} from './concept-examples';
import type {MessageKey} from './i18n';
export type LessonExample = {id:string; title:string; explanation:string; files:JavaFile[]; expected:string};
export type Lesson = {id:string; module:string; title:string; level:'Beginner'|'Intermediate'|'Advanced'; minutes:number; explanation:string; bullets:string[]; example:JavaFile[]; exampleOutput?:string; additionalExamples?:LessonExample[]; conceptExamples?:ConceptExample[]; task:string; starter:JavaFile[]; expected:string; solution:JavaFile[]; input?:string; kind:'practice'|'guided'; origin:{package:string;files:string[]}};
export type CourseNavigation = Array<{name:string;lessons:Array<{id:string;title:string}>}>;

export type CourseTrack = {id:string;titleKey:MessageKey;modules:CourseNavigation};
