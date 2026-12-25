'use client';

import Link from 'next/link';
import {useState} from 'react';
import type {CourseTrack} from '@/lib/course-types';
import {useLocale} from '@/components/LocaleProvider';
import CourseTrackGroup from '@/components/CourseTrackGroup';

export default function CourseSidebar({tracks,completed,selectedLesson,initialMobileOpen=false}:{
    tracks:CourseTrack[];completed:string[];selectedLesson?:string;initialMobileOpen?:boolean;
}){
    const {t}=useLocale();
    const [mobileNav,setMobileNav]=useState(initialMobileOpen);
    const modules=tracks.flatMap(track=>track.modules);
    const lessons=modules.flatMap(m=>m.lessons);
    const count=completed.filter(id=>lessons.some(l=>l.id===id)).length;
    const percent=lessons.length?Math.round(count/lessons.length*100):0;
    return <>
        <div className="mobile-nav-controls">
            <button type="button" className="mobile-menu secondary" onClick={()=>setMobileNav(!mobileNav)} aria-expanded={mobileNav} aria-controls="java-course-sidebar">{mobileNav?"✕ "+t('hideCourseContents'):"☰ "+t('courseContents')}</button>
            <span>{t('moduleCount',{count:modules.length})}</span>
        </div>
        <aside id="java-course-sidebar" className={'sidebar '+(mobileNav?'open':'')}>
            <div className="sidebar-head"><span className="eyebrow">{t('yourLearningPath')}</span><h2>☕ {t('javaTutorial')}</h2>
                <div className="progress-line"><span>{t('completedProgress',{completed:count,total:lessons.length})}</span><span>{percent}%</span></div>
                <div className="progress-track"><i style={{width:percent+'%'}}/></div>
            </div>
            <div className="side-links">{tracks.map(track=><CourseTrackGroup key={track.id} id={track.id} title={t(track.titleKey)}
                details={t('moduleLessonCounts',{modules:track.modules.length,lessons:track.modules.reduce((n,m)=>n+m.lessons.length,0)})} variant="sidebar">
                {track.modules.map(m=><details key={m.name} className="course-module" open={m.lessons.some(l=>l.id===selectedLesson)||undefined}><summary>{m.name}</summary>
                    {m.lessons.map(l=><Link key={l.id} className={l.id===selectedLesson?'selected':''} aria-current={l.id===selectedLesson?'page':undefined} href={'/learn/'+l.id} onClick={()=>setMobileNav(false)}><span className={completed.includes(l.id)?'done':''}>{completed.includes(l.id)?'✓':'○'}</span>{l.title}</Link>)}
                </details>)}
            </CourseTrackGroup>)}</div><Link className="all-courses" href="/courses">← {t('allCourseModules')}</Link>
        </aside>
    </>;
}
