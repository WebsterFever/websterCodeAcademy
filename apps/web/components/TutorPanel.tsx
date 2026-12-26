'use client';
import {useEffect,useRef,useState} from 'react';
import {useLocale} from './LocaleProvider';
import CodeSample from './CodeSample';
import {tutorActions,tutorLabels,type TutorAction,type TutorContext} from '@/lib/tutor-actions';
import type {MessageKey} from '@/lib/i18n';
import {loginPath} from '@/lib/auth-path';

type Props=TutorContext&{errorTicket?:string;exercise?:boolean};
const errors:Record<string,MessageKey>={notConfigured:'tutorNotConfigured',limit:'tutorLimit',runFirst:'tutorRunFirst',invalid:'tutorUnavailable',unavailable:'tutorUnavailable'};

// Render only plain text and fenced Java source. Never inject model HTML,
// and never execute model-generated code or change the student's draft.
function TutorAnswer({answer}:{answer:string}){
    const chunks=answer.split(/(```(?:java)?\s*\n[\s\S]*?```)/gi);
    return <div className="tutor-answer-content">{chunks.map((chunk,i)=>{
        const code=chunk.match(/^```(?:java)?\s*\n([\s\S]*?)```$/i);
        return code?<CodeSample key={i} compact files={[{name:'Main.java',code:code[1].trimEnd()}]}/>:chunk.trim()?<p key={i}>{chunk.trim()}</p>:null;
    })}</div>;
}

export default function TutorPanel({lessonId,source,index,errorTicket,exercise=false}:Props){
    const {t}=useLocale();
    const [selected,setSelected]=useState<TutorAction|null>(null);
    const [busy,setBusy]=useState(false);
    const [answer,setAnswer]=useState('');
    const [error,setError]=useState<MessageKey|null>(null);
    const cache=useRef(new Map<string,string>());
    const inFlight=useRef<AbortController|null>(null);

    useEffect(()=>()=>inFlight.current?.abort(),[]);
    useEffect(()=>{
        if(selected==='error'){
            inFlight.current?.abort();
            inFlight.current=null;
            setBusy(false);setAnswer('');setError(null);setSelected(null);
        }
        // The previous compiler error is stale once the program changes.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    },[errorTicket]);

    async function ask(action:TutorAction){
        if(inFlight.current)return;
        setSelected(action);setError(null);setAnswer('');
        if(action==='error'&&(!errorTicket||!['concept','playground'].includes(source))){
            setError('tutorRunFirst');return;
        }
        const cacheKey=action==='error'?'error:'+errorTicket:action;
        const cached=cache.current.get(cacheKey);
        if(cached){setAnswer(cached);return;}
        const controller=new AbortController();
        inFlight.current=controller;
        setBusy(true);
        try{
            const response=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json','x-academy':'1'},
                body:JSON.stringify({lessonId,source,...(index!==undefined?{index}:{}),action,...(action==='error'?{errorTicket}:{})}),
                signal:controller.signal});
            if(response.status===401){location.replace(loginPath('/learn/'+lessonId));return;}
            const data=await response.json().catch(()=>null);
            if(controller.signal.aborted)return;
            if(!response.ok||typeof data?.answer!=='string'){setError(Object.hasOwn(errors,data?.error)?errors[data.error]:'tutorUnavailable');return;}
            cache.current.set(cacheKey,data.answer);setAnswer(data.answer);
        }catch{if(!controller.signal.aborted)setError('tutorUnavailable');}
        finally{if(inFlight.current===controller){inFlight.current=null;setBusy(false);}}
    }

    const actions=exercise?tutorActions:tutorActions.filter(a=>a!=='exercises');
    return <details className="tutor-panel">
        <summary className="tutor-summary">
            <span className="tutor-symbol" aria-hidden="true">✦</span>
            <span className="tutor-label">{t('tutorAsk')}</span>
            <span className="tutor-tag">{t('tutorGuided')}</span>
            <span className="tutor-chevron" aria-hidden="true">⌄</span>
        </summary>
        <div className="tutor-body">
            <p className="tutor-hint">{t('tutorChoose')}</p>
            <div className="tutor-actions" role="group" aria-label={t('tutorAsk')}>
                {actions.map(action=><button key={action} type="button" className="tutor-question" disabled={busy} aria-pressed={selected===action} onClick={()=>void ask(action)}>
                    <span>{t(tutorLabels[action])}</span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </button>)}
            </div>
            {source==='concept'||source==='playground'?<p className="tutor-privacy">{t('tutorPrivacy')}</p>:null}
            {busy&&<div className="tutor-response" role="status" aria-live="polite">{t('tutorThinking')}</div>}
            {error&&<div className="tutor-response tutor-error" role="status">{t(error)}</div>}
            {answer&&<div className="tutor-response" aria-live="polite"><div className="tutor-response-title">✦ {t('tutorAnswer')}</div><TutorAnswer answer={answer}/><small>{t('tutorAccuracy')}</small></div>}
        </div>
    </details>;
}
