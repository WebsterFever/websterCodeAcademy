// Next.js rejects importing this module into a client component.
import 'server-only';
export {lessons,modules,courseNavigation,courseTracks,courseInfo,getLesson,matches,normalized} from './course-data';
export type {Lesson,CourseNavigation,CourseTrack} from './course-types';
