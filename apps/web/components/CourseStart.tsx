'use client';

import {useEffect,useState} from 'react';
import type {CourseTrack} from '@/lib/course-types';
import {request,RequestError} from '@/lib/client';
import {loginPath} from '@/lib/auth-path';
import {useLocale} from '@/components/LocaleProvider';
import CourseSidebar from '@/components/CourseSidebar';

export default function CourseStart({tracks}:{tracks:CourseTrack[]}){
    const {t}=useLocale();
    const [completed,setCompleted]=useState<string[]>([]);
    useEffect(()=>{
        let cancelled=false;
        const check=()=>request('progress').then(data=>{if(!cancelled)setCompleted(data.completed);}).catch(error=>{
            if(!cancelled&&error instanceof RequestError&&error.status===401)location.replace(loginPath('/learn'));
        });
        void check();
        const onVisible=()=>{if(document.visibilityState==='visible')void check();};
        const onPageShow=(event:PageTransitionEvent)=>{if(event.persisted)void check();};
        document.addEventListener('visibilitychange',onVisible);
        window.addEventListener('pageshow',onPageShow);
        return()=>{cancelled=true;document.removeEventListener('visibilitychange',onVisible);window.removeEventListener('pageshow',onPageShow);};
    },[]);
    return <main className="workspace course-start">
        <CourseSidebar tracks={tracks} completed={completed} initialMobileOpen/>
        <section className="lesson course-selection-panel" aria-labelledby="choose-lesson-title">
            <div className="course-selection-card">
                <span className="course-selection-icon" aria-hidden="true"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h7l2 2h7v13H4z"/><path d="m8 13 2 2 5-5"/></svg></span>
                <span className="eyebrow">{t('noLessonSelected')}</span>
                <h1 id="choose-lesson-title">{t('chooseLessonTitle')}</h1>
                <p>{t('chooseLessonDescription')}</p>
            </div>
        </section>
    </main>;
}
