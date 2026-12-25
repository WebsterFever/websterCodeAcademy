import type {Metadata} from 'next';
import {requireSession} from '@/lib/session';
import {courseTracks} from '@/lib/course';
import {readLocale} from '@/lib/i18n-server';
import {localizeTracks} from '@/lib/lesson-localization';
import CourseStart from '@/components/CourseStart';

export const dynamic='force-dynamic';
export const metadata:Metadata={robots:{index:false,follow:false}};

// The learning hub deliberately has no selected lesson. Only a lesson URL
// chosen by the learner loads an explanation, starter code, or the compiler.
export default async function LearnStart(){
    await requireSession('/learn');
    const locale=await readLocale();
    return <CourseStart tracks={localizeTracks(courseTracks,locale)}/>;
}
