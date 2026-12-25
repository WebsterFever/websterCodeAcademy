import Link from 'next/link';
import type {Metadata} from 'next';
import {requireSession} from '@/lib/session';
import {lessons,courseNavigation} from '@/lib/course';
import {readUI} from '@/lib/i18n-server';
import {localizeNavigation} from '@/lib/lesson-localization';
import type {CourseNavigation} from '@/lib/course-types';
import type {Translate} from '@/lib/i18n';

function ModuleGrid({items,t}:{items:CourseNavigation;t:Translate}){
 return <div className="roadmap-grid">{items.map(m=><article className="roadmap-card" key={m.name}><h2>{m.name}</h2><p>{t(m.lessons.length===1?'lessonCountOne':'lessonCount',{count:m.lessons.length})}</p>{m.lessons.map(l=><Link key={l.id} href={'/learn/'+l.id}>{l.title}<span>→</span></Link>)}</article>)}</div>;
}
export const dynamic='force-dynamic';
export const metadata:Metadata={robots:{index:false,follow:false}};

export default async function Courses(){
 await requireSession('/courses');
 const {locale,t}=await readUI();
 const navigation=localizeNavigation(courseNavigation,locale);
 return <main className="section courses-page">
  <span className="eyebrow">{t('coursePath')}</span>
  <h1>{t('courseTitle',{count:navigation.length})}</h1>
  <p className="muted-text">{t('courseDescription',{count:lessons.length})}</p>
  <ModuleGrid items={navigation} t={t}/>
 </main>;
}
