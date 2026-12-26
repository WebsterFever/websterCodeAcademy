'use client';
import {useEffect,useRef,useState} from 'react';
import {useLocale} from './LocaleProvider';
import CodeSample from './CodeSample';
import RunnableExample from './RunnableExample';
import {validateTutorExample,type TutorAnswer as TutorResult} from '@/lib/tutor-example';
import {tutorActionsFor,tutorLabels,type TutorAction,type TutorContext} from '@/lib/tutor-actions';
import type {MessageKey} from '@/lib/i18n';
import {loginPath} from '@/lib/auth-path';

type Props=TutorContext&{errorTicket?:string};
const errors:Record<string,MessageKey>={notConfigured:'tutorNotConfigured',limit:'tutorLimit',runFirst:'tutorRunFirst',invalid:'tutorUnavailable',unavailable:'tutorUnavailable'};

// Treat output as text. Highlight inline Java terms and render fences
// without inserting HTML or executing code automatically.
function InlineText({text}:{text:string}){
    return <>{text.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g).map((part,i)=>
        part.startsWith('`')&&part.endsWith('`')?<code className="reading-code" key={i}>{part.slice(1,-1)}</code>:
        part.startsWith('**')&&part.endsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>:<span key={i}>{part}</span>)}</>;
}
function TutorAnswer({answer}:{answer:string}){
    const chunks=answer.split(/(```[^\n]*\n[\s\S]*?```)/g);
    return <div className="tutor-answer-content">{chunks.map((chunk,i)=>{
        const code=chunk.match(/^```([^\n]*)\n([\s\S]*?)```$/);
        if(code){
            return ['java',''].includes(code[1].trim().toLowerCase())?
                <CodeSample key={i} compact files={[{name:'Main.java',code:code[2].trimEnd()}]}/>:
                <pre className="tutor-output" key={i}>{code[2].trimEnd()}</pre>;
        }
        return chunk.trim()?<p key={i}><InlineText text={chunk.trim()}/></p>:null;
    })}</div>;
}

export default function TutorPanel({lessonId,source,index,errorTicket}:Props){
    const {t}=useLocale();
    const [selected,setSelected]=useState<TutorAction|null>(null);
    const [busy,setBusy]=useState(false);
    const [answer,setAnswer]=useState<TutorResult|null>(null);
    const [error,setError]=useState<MessageKey|null>(null);
    const cache=useRef(new Map<string,TutorResult>());
    const inFlight=useRef<AbortController|null>(null);

    useEffect(()=>()=>inFlight.current?.abort(),[]);
    useEffect(()=>{
        if(selected==='error'){
            inFlight.current?.abort();
            inFlight.current=null;
            setBusy(false);setAnswer(null);setError(null);setSelected(null);
        }
        // The previous compiler error is stale once the program changes.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    },[errorTicket]);

    async function ask(action:TutorAction){
        if(inFlight.current)return;
        setSelected(action);setError(null);setAnswer(null);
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
            const result:TutorResult={answer:data.answer,...(action==='example'?{example:validateTutorExample(data.example)}:{})};
            cache.current.set(cacheKey,result);setAnswer(result);
        }catch{if(!controller.signal.aborted)setError('tutorUnavailable');}
        finally{if(inFlight.current===controller){inFlight.current=null;setBusy(false);}}
    }

    const actions=tutorActionsFor(source);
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
            {answer&&<div className="tutor-response" aria-live="polite"><div className="tutor-response-title">✦ {t('tutorAnswer')}</div><TutorAnswer answer={answer.answer}/>
                {answer.example&&<section className="tutor-generated" aria-label={t('tutorGeneratedExample')}>
                    <div className="tutor-generated-heading"><span>{t('tutorGeneratedExample')}</span><h4>{answer.example.title}</h4></div>
                    <RunnableExample key={JSON.stringify(answer.example.files)} example={answer.example} lessonId={lessonId} generated/>
                </section>}<small>{t('tutorAccuracy')}</small></div>}
        </div>
    </details>;
}
