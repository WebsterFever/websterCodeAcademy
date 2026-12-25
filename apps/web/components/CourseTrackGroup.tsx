'use client';

import {useEffect,useRef,type ReactNode} from 'react';

export default function CourseTrackGroup({id,title,details,variant,children}:{
    id:string;title:string;details:string;variant:'sidebar'|'catalog';children:ReactNode;
}){
    const group=useRef<HTMLDetailsElement>(null);
    const storageKey='academy-course-track:'+id;
    // A new visitor sees the collapsed course. Remember a learner's choice
    // across lesson navigation, without creating or modifying any progress data.
    useEffect(()=>{
        try{if(group.current&&sessionStorage.getItem(storageKey)==='open')group.current.open=true;}catch{}
    },[storageKey]);

    return <details ref={group} className={'course-track course-track-'+variant} data-track={id}
        onToggle={event=>{try{sessionStorage.setItem(storageKey,event.currentTarget.open?'open':'closed');}catch{}}}>
        <summary className="course-track-summary">
            <span className="course-track-icon" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h7l2 2h9v13H3z"/><path d="M7 12h10m-10 4h7"/></svg>
            </span>
            <span className="course-track-info"><strong>{title}</strong><small>{details}</small></span>
            <svg className="course-track-chevron" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
        </summary>
        <div className="course-track-content">{children}</div>
    </details>;
}
