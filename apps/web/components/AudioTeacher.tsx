'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import type {JavaFile} from '@/lib/project';
import {teacherCues,type TeacherReference,type TeacherCue} from '@/lib/audio-teacher';
import {useLocale} from './LocaleProvider';

export default function AudioTeacher({files,reference,focus,onCue,stopKey}:{
    files:JavaFile[];reference:TeacherReference;focus:string;
    onCue:(cue:TeacherCue|null)=>void;stopKey:number;
}){
    const {locale,t}=useLocale();
    const cues=useMemo(()=>teacherCues(files,locale,focus),[files,locale,focus]);
    const audioRef=useRef<HTMLAudioElement>(null);
    const root=useRef<HTMLDivElement>(null);
    const urls=useRef(new Map<number,string>());
    const requests=useRef(new Map<number,Promise<string>>());
    const generation=useRef(0);
    const controller=useRef(new AbortController());
    const selected=useRef(-1);
    const [index,setIndex]=useState(-1);
    const [status,setStatus]=useState<'idle'|'loading'|'playing'|'paused'|'finished'|'error'>('idle');
    const [speed,setSpeed]=useState(1);
    const speedRef=useRef(1);
    const onCueRef=useRef(onCue);
    onCueRef.current=onCue;
    const stateRef=useRef(status);
    stateRef.current=status;
    function stop(){
        generation.current++;
        audioRef.current?.pause();
        selected.current=-1;
        setIndex(-1);setStatus('idle');onCueRef.current(null);
    }
    useEffect(()=>{
        const listener=(event:Event)=>{if((event as CustomEvent).detail!==root.current)stop();};
        window.addEventListener('academy-teacher-start',listener);
        const currentUrls=urls.current,currentRequests=requests.current,element=audioRef.current;
        return ()=>{
            window.removeEventListener('academy-teacher-start',listener);
            generation.current++;
            controller.current.abort();
            element?.pause();
            currentUrls.forEach(url=>URL.revokeObjectURL(url));currentUrls.clear();currentRequests.clear();
        };
    },[]);
    useEffect(()=>{stop();},[stopKey]);
    function clip(i:number):Promise<string>{
        const url=urls.current.get(i);
        if(url)return Promise.resolve(url);
        const pending=requests.current.get(i);
        if(pending)return pending;
        if(controller.current.signal.aborted)controller.current=new AbortController();
        const signal=controller.current.signal;
        const cue=cues[i];
        const promise=(async()=>{
            const res=await fetch('/api/teacher-audio',{method:'POST',headers:{'Content-Type':'application/json','x-academy':'1'},body:JSON.stringify({...reference,file:cue.file,line:cue.line}),signal});
            if(!res.ok||!res.headers.get('content-type')?.startsWith('audio/'))throw Error('audio unavailable');
            const blob=await res.blob();
            if(signal.aborted)throw Error('cancelled');
            const url=URL.createObjectURL(blob);
            urls.current.set(i,url);return url;
        })();
        requests.current.set(i,promise);
        void promise.finally(()=>requests.current.delete(i)).catch(()=>{});
        return promise;
    }
    async function play(i:number){
        const audio=audioRef.current;if(!audio||!cues[i])return;
        const token=++generation.current;
        audio.pause();selected.current=i;setIndex(i);setStatus('loading');onCueRef.current(cues[i]);
        try{
            const url=await clip(i);
            if(token!==generation.current)return;
            audio.src=url;audio.playbackRate=speedRef.current;
            try{await audio.play();}catch(e){
                if(token!==generation.current)return;
                if((e as Error).name==='NotAllowedError'){setStatus('paused');return;}
                throw e;
            }
            if(token!==generation.current)return;
            setStatus('playing');
            if(i+1<cues.length)void clip(i+1).catch(()=>{});
        }catch{if(token===generation.current)setStatus('error');}
    }
    function start(){
        window.dispatchEvent(new CustomEvent('academy-teacher-start',{detail:root.current}));
        void play(0);
    }
    function toggle(){
        const audio=audioRef.current;
        if(!audio)return;
        if(status==='playing'){audio.pause();setStatus('paused');return;}
        if(status==='paused'&&audio.src){
            window.dispatchEvent(new CustomEvent('academy-teacher-start',{detail:root.current}));
            const token=generation.current;
            void audio.play().then(()=>{if(token===generation.current){setStatus('playing');if(index+1<cues.length)void clip(index+1).catch(()=>{});}}).catch(()=>setStatus('error'));return;
        }
        if(status==='error'&&index>=0){void play(index);return;}
        start();
    }
    if(!cues.length)return null;
    return <div ref={root} className="audio-teacher">
        <audio ref={audioRef} preload="none" onEnded={()=>{
            if(selected.current<0||stateRef.current==='idle'||stateRef.current==='loading')return;
            if(selected.current+1<cues.length)void play(selected.current+1);
            else{setStatus('finished');onCueRef.current(null);}
        }}/>
        <div className="audio-teacher-controls">
            <button type="button" className="teacher-listen" onClick={toggle} disabled={status==='loading'}>
                {status==='loading'?'◌ '+t('teacherLoading'):status==='playing'?'Ⅱ '+t('teacherPause'):status==='paused'?'▶ '+t('teacherResume'):status==='error'?'↻ '+t('teacherRetry'):status==='finished'?'↻ '+t('teacherReplay'):'🎧 '+t('teacherListen')}
            </button>
            {index>=0&&<>
                <button type="button" className="teacher-small" title={t('teacherPrevious')} aria-label={t('teacherPrevious')} disabled={index===0||status==='loading'} onClick={()=>void play(index-1)}>◀</button>
                <button type="button" className="teacher-small" title={t('teacherNext')} aria-label={t('teacherNext')} disabled={index===cues.length-1||status==='loading'} onClick={()=>void play(index+1)}>▶|</button>
                <button type="button" className="teacher-small" aria-label={t('teacherStop')} title={t('teacherStop')} onClick={stop}>■</button>
                <label className="teacher-speed"><span className="sr-only">{t('teacherSpeed')}</span><select value={speed} onChange={event=>{const rate=Number(event.target.value);speedRef.current=rate;setSpeed(rate);if(audioRef.current)audioRef.current.playbackRate=rate;}}>
                    {[0.75,1,1.25,1.5,2].map(rate=><option key={rate} value={rate}>{rate}×</option>)}
                </select></label>
            </>}
        </div>
        <p className="teacher-disclosure">{t('teacherAiVoice')}{index>=0&&<> · {index+1}/{cues.length}</>}</p>
        {index>=0&&status!=='finished'&&<div className="teacher-transcript" aria-live="polite">
            <strong>{cues[index].file} · {t('teacherLine',{number:cues[index].line})}</strong><p>{cues[index].text}</p>
        </div>}
        {status==='error'&&<p className="teacher-error" role="alert">{t('teacherUnavailable')}</p>}
    </div>;
}
