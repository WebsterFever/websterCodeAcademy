import {notFound} from 'next/navigation';import {lessons,getLesson} from '@/lib/course';import Workspace from '@/components/Workspace';
export function generateStaticParams(){return lessons.map(l=>({lesson:l.id}));}
export default async function Learn({params}:{params:Promise<{lesson:string}>}){const lesson=getLesson((await params).lesson);if(!lesson)notFound();return <Workspace key={lesson.id} lesson={lesson}/>;}
