import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getLesson,courseNavigation} from '@/lib/course';
import {requireSession} from '@/lib/session';
import {readLocale} from '@/lib/i18n-server';
import {localizeLesson,localizeNavigation} from '@/lib/lesson-localization';
import Workspace from '@/components/Workspace';

// Never generate or cache private lessons as public static pages.
export const dynamic='force-dynamic';
export const metadata:Metadata={robots:{index:false,follow:false}};

export default async function Learn({params}:{params:Promise<{lesson:string}>}){
    const {lesson:id}=await params;
    await requireSession('/learn/'+id);
    const lesson=getLesson(id);
    if(!lesson)notFound();
    const locale=await readLocale();
    return <Workspace key={lesson.id} lesson={localizeLesson(lesson,locale)} navigation={localizeNavigation(courseNavigation,locale)}/>;
}
