'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import {useEffect,useId,useMemo,useRef,useState} from 'react';
import {java} from '@codemirror/lang-java';
import {oneDark} from '@codemirror/theme-one-dark';
import type {Lesson,CourseTrack} from '@/lib/course-types';
import {loginPath} from '@/lib/auth-path';
import {request,RequestError} from '@/lib/client';
import {MAX_FILES,validJavaFilename,validateProject,type JavaFile} from '@/lib/project';
import {useAcademyTheme} from '@/lib/theme';
import CodeSample from '@/components/CodeSample';
import LessonReading,{LessonText} from '@/components/LessonReading';
import FileTabs from '@/components/FileTabs';
import CourseSidebar from '@/components/CourseSidebar';
import {useLocale} from '@/components/LocaleProvider';
import CommentToggle from '@/components/CommentToggle';
import {commentDecoration} from '@/lib/comment-decoration';
import TutorPanel from '@/components/TutorPanel';
import {displayMessage,knownError,type DisplayMessage,type MessageKey} from '@/lib/i18n';

function EditorLoading(){const {t}=useLocale();return <div className="editor-loading">{t('loadingEditor')}</div>;}
const Editor=dynamic(()=>import('@uiw/react-codemirror'),{ssr:false,loading:EditorLoading});
const extensions=[java()];
const clone=(files:JavaFile[])=>files.map(file=>({...file}));
type IdeFocus='inline'|'ide'|'files'|'editor'|'input'|'console';
type PanelFocus=Exclude<IdeFocus,'inline'|'ide'>;

function ExpandControl({label,expanded,onClick,showText=false}:{label:string;expanded:boolean;onClick:()=>void;showText?:boolean}){
    const {t}=useLocale();
    return <button type="button" className="ide-expand-control" onClick={onClick} aria-label={label} title={label} aria-expanded={expanded}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={expanded?'M3 8h5V3m13 5h-5V3M3 16h5v5m13-5h-5v5':'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5'}/>
        </svg>
        {showText&&<span>{t(expanded?'restore':'expand')}</span>}
    </button>;
}

export default function Workspace({lesson,tracks}:{lesson:Lesson;tracks:CourseTrack[]}){
    const {t,locale}=useLocale();
    const [commentsVisible,setCommentsVisible]=useState(false);
    const editorExtensions=useMemo(()=>commentsVisible?[...extensions,commentDecoration(locale)]:extensions,[commentsVisible,locale]);
    const lessons=tracks.flatMap(track=>track.modules.flatMap(m=>m.lessons));
    const {theme}=useAcademyTheme();
    const tabPrefix=useId();
    const [completed,setCompleted]=useState<string[]>([]);
    const [files,setFiles]=useState<JavaFile[]>(()=>clone(lesson.starter));
    const filesRef=useRef(files);
    const [active,setActive]=useState('Main.java');
    const [input,setInput]=useState(lesson.input||'');
    const [output,setOutput]=useState<DisplayMessage>({key:'initialOutput'});
    const [running,setRunning]=useState(false);
    const [runStatus,setRunStatus]=useState<MessageKey|''>('');
    const [errorTicket,setErrorTicket]=useState<string|undefined>();
    const [showSolution,setShowSolution]=useState(false);
    const [error,setError]=useState<DisplayMessage>('');
    const [newFileOpen,setNewFileOpen]=useState(false);
    const [newFilename,setNewFilename]=useState('');
    const [fileError,setFileError]=useState<MessageKey|''>('');
    const inFlight=useRef(false);
    const ideRef=useRef<HTMLDialogElement>(null);
    const openerRef=useRef<HTMLElement|null>(null);
    const panelReturn=useRef<'inline'|'ide'>('inline');
    const normalScroll=useRef(0);
    const normalPageScroll=useRef(0);
    const fullScroll=useRef(0);
    const [ideFocus,setIdeFocus]=useState<IdeFocus>('inline');
    const expanded=ideFocus!=='inline';
    const index=lessons.findIndex(l=>l.id===lesson.id);
    const activeIndex=Math.max(0,files.findIndex(file=>file.name===active));
    const current=files[activeIndex];
    const storageKey='academy-project-draft:v2:'+lesson.id;

    useEffect(()=>{
        try{
            const saved=localStorage.getItem(storageKey);
            if(saved){
                const parsed=JSON.parse(saved) as {files:unknown;active?:unknown};
                const previous=validateProject(parsed.files);
                filesRef.current=previous;
                setFiles(previous);
                setActive(typeof parsed.active==='string'&&previous.some(f=>f.name===parsed.active)?parsed.active:'Main.java');
            }else{
                // Older single-file drafts remain intact and are restored without
                // adding duplicate class definitions. Reset loads the new starter project.
                const legacy=localStorage.getItem('academy-draft:'+lesson.id);
                if(legacy!==null){
                    const previous=[{name:'Main.java',code:legacy}];
                    filesRef.current=previous;
                    setFiles(previous);
                    setOutput({key:'legacyDraft'});
                }
            }
        }catch{}
        let cancelled=false;
        const checkSession=()=>request('progress').then(d=>{if(!cancelled)setCompleted(d.completed);}).catch(e=>{
            if(!cancelled&&e instanceof RequestError&&e.status===401)location.replace(loginPath('/learn/'+lesson.id));
        });
        void checkSession();
        const onVisible=()=>{if(document.visibilityState==='visible')void checkSession();};
        const onPageShow=(event:PageTransitionEvent)=>{if(event.persisted)void checkSession();};
        document.addEventListener('visibilitychange',onVisible);
        window.addEventListener('pageshow',onPageShow);
        return()=>{cancelled=true;document.removeEventListener('visibilitychange',onVisible);window.removeEventListener('pageshow',onPageShow);};
    },[lesson.id,storageKey]);

    // Keep the same editor and its undo history mounted throughout every layout.
    // Native dialog modal mode supplies background inertness and keyboard focus containment.
    useEffect(()=>{
        if(!expanded)return;
        const old=document.body.style.overflow;
        document.body.style.overflow='hidden';
        return()=>{document.body.style.overflow=old;};
    },[expanded]);

    function restoreIde(){
        const dialog=ideRef.current;
        if(!dialog)return;
        dialog.close();
        dialog.setAttribute('open','');
        setIdeFocus('inline');
        requestAnimationFrame(()=>{dialog.scrollTop=normalScroll.current;openerRef.current?.focus({preventScroll:true});window.scrollTo({top:normalPageScroll.current,behavior:'instant'});});
    }

    function openIde(mode:Exclude<IdeFocus,'inline'>){
        const dialog=ideRef.current;
        if(!dialog)return;
        if(ideFocus==='inline'){
            openerRef.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
            normalScroll.current=dialog.scrollTop;
            normalPageScroll.current=window.scrollY;
            dialog.close();
            dialog.showModal();
        }
        setIdeFocus(mode);
        requestAnimationFrame(()=>{dialog.scrollTop=0;dialog.querySelector<HTMLElement>('[data-maximize-header] button')?.focus({preventScroll:true});});
    }

    function togglePanel(panel:PanelFocus){
        if(ideFocus===panel){
            if(panelReturn.current==='ide'){
                setIdeFocus('ide');
                requestAnimationFrame(()=>{if(ideRef.current)ideRef.current.scrollTop=fullScroll.current;});
            }else restoreIde();
        }else{
            panelReturn.current=ideFocus==='inline'?'inline':'ide';
            fullScroll.current=ideRef.current?.scrollTop||0;
            openIde(panel);
        }
    }
    function panelButton(panel:PanelFocus,label:MessageKey){
        const active=ideFocus===panel;
        return <ExpandControl label={t(active?'restorePanel':'expandPanel',{panel:t(label)})} expanded={active} onClick={()=>togglePanel(panel)}/>;
    }

    function persist(next:JavaFile[],selected:string){
        filesRef.current=next;
        setFiles(next);
        setActive(selected);
        try{localStorage.setItem(storageKey,JSON.stringify({files:next,active:selected}));}catch{}
    }

    function selectFile(name:string){persist(filesRef.current,name);}
    function updateCode(name:string,value:string){
        setErrorTicket(undefined);
        persist(filesRef.current.map(file=>file.name===name?{...file,code:value}:file),name);
    }

    function loadProject(project:JavaFile[],message:MessageKey){
        setErrorTicket(undefined);
        persist(clone(project),'Main.java');
        setInput(lesson.input||'');
        setOutput({key:message});
        setRunStatus('');
        setError('');
        setFileError('');
        setNewFileOpen(false);
    }

    function addFile(event:React.FormEvent<HTMLFormElement>){
        event.preventDefault();
        let name=newFilename.trim();
        if(!name.endsWith('.java')) name+='.java';
        if(!validJavaFilename(name)){
            setFileError('invalidFilename');return;
        }
        if(filesRef.current.length>=MAX_FILES){setFileError('tooManyFiles');return;}
        if(filesRef.current.some(file=>file.name.toLowerCase()===name.toLowerCase())){setFileError('duplicateFile');return;}
        setErrorTicket(undefined);
        persist([...filesRef.current,{name,code:`public class ${name.slice(0,-5)} {\n    // Write your code here.\n}\n`}],name);
        setNewFilename('');
        setNewFileOpen(false);
        setFileError('');
    }

    function removeFile(name:string){
        if(name==='Main.java'||!filesRef.current.some(file=>file.name===name))return;
        if(!window.confirm(t('confirmRemove',{name})))return;
        const remaining=filesRef.current.filter(file=>file.name!==name);
        const selected=current.name===name?'Main.java':current.name;
        setErrorTicket(undefined);
        persist(remaining,selected);
        setFileError('');
        requestAnimationFrame(()=>document.getElementById(tabPrefix+'-tab-'+remaining.findIndex(file=>file.name===selected))?.focus({preventScroll:true}));
    }

    async function run(check=false){
        if(inFlight.current)return;
        let project:JavaFile[];
        try{project=validateProject(filesRef.current);}
        catch(e){const message=(e as Error).message;const key=knownError(message);setError(key?{key}:message);return;}
        inFlight.current=true;
        setRunning(true);
        setErrorTicket(undefined);
        setError('');
        setRunStatus('runningJava');
        setOutput([{key:project.length===1?'compilingOne':'compiling',params:{count:project.length}},{key:'runningMain'}]);
        try{
            const payload={files:project,input:check?(lesson.input||''):input,lessonId:lesson.id};
            const r=await fetch('/api/run',{method:'POST',headers:{'Content-Type':'application/json','x-academy':'1'},body:JSON.stringify(payload)});
            const d=await r.json().catch(()=>null);
            if(r.status===401){location.replace(loginPath('/learn/'+lesson.id));return;}
            if(!r.ok||!d)throw Error(d?.message||'Compiler service unavailable. Try again shortly.');
            if(JSON.stringify(project)===JSON.stringify(filesRef.current))setErrorTicket(typeof d.errorTicket==='string'?d.errorTicket:undefined);
            setOutput([d.stdout,d.stderr].filter(Boolean).join('\n')||{key:'noOutput'});
            setRunStatus(d.status==='success'?(d.passed?'exercisePassed':'processFinished'):d.status==='compile_error'?'compileError':d.status==='timeout'?'timeout':'runtimeError');
            if(d.passed&&d.progressSaved)setCompleted(previous=>Array.from(new Set([...previous,lesson.id])));
            if(check&&!d.passed&&d.status==='success')setError({key:'outputMismatch'});
            if(d.passed&&!d.progressSaved)setError({key:'progressNotSaved'});
        }catch(e){const message=(e as Error).message;const key=knownError(message);setOutput(key?{key}:message);setRunStatus('executionUnavailable');}
        finally{setRunning(false);inFlight.current=false;}
    }

    return <main className="workspace">
        <CourseSidebar tracks={tracks} completed={completed} selectedLesson={lesson.id}/>
        <section className="lesson" aria-labelledby="lesson-title" tabIndex={0}>
            <div className="breadcrumb"><Link href="/courses">Java</Link> / {lesson.module.slice(5)} / {t('lessonNumber',{number:index+1})}</div>
            <div className="lesson-top"><span className="badge">{t(lesson.level==='Beginner'?'beginner':lesson.level==='Intermediate'?'intermediate':'advanced')}</span><span className="muted-text">◷ {t('minutes',{count:lesson.minutes})}</span></div>
            <h1 id="lesson-title">{lesson.title}</h1>
            <p className="curriculum-note">{t('foundationsModule',{number:lesson.module.slice(0,2)})}</p>
            <div className="reading-intro"><p className="lead"><LessonText text={lesson.explanation}/></p><TutorPanel key={lesson.id+"-intro"} lessonId={lesson.id} source="lesson"/></div>
            <nav className="reading-jump-links" aria-label={t('keyConcepts')}>
                <a href="#lesson-key-concepts"><span aria-hidden="true">01</span>{t('keyConcepts')}</a>
                <a href="#lesson-examples"><span aria-hidden="true">02</span>{t('exampleProject')}</a>
                <a href="#lesson-challenge"><span aria-hidden="true">03</span>{t('practiceTitle')}</a>
            </nav>
            <LessonReading key={lesson.id} concepts={lesson.bullets} title={t('keyConcepts')} examples={lesson.conceptExamples||[]} lessonId={lesson.id}/>
            <div id="lesson-examples" className="example">
                <div className="example-head"><span>{t('exampleProject')} · {lesson.example.length} {t(lesson.example.length===1?'fileUpper':'filesUpper')}</span>
                    <button onClick={()=>{loadProject(lesson.example,'exampleLoaded');document.getElementById('practice')?.scrollIntoView({behavior:'smooth'});}} className="text-button">{t('tryExample')} →</button>
                </div>
                <p className="project-hint">{t('exampleHint')}</p>
                <CodeSample files={lesson.example} teacherReference={{lessonId:lesson.id,source:"example"}} teacherFocus={lesson.explanation}/>
                {lesson.exampleOutput!==undefined&&<div className="example-result"><p className="expected-label">{t('expectedOutput')}</p><pre className="expected">{lesson.exampleOutput}</pre></div>}
                <TutorPanel key={lesson.id+"-example"} lessonId={lesson.id} source="example"/>
            </div>
            {lesson.additionalExamples?.map((example,extraIndex)=><section className="example extra-example" key={example.id} aria-label={example.title}>
                <div className="example-head"><span>{example.title}</span><button className="text-button" onClick={()=>{loadProject(example.files,'exampleLoaded');document.getElementById('practice')?.scrollIntoView({behavior:'smooth'});}}>{t('tryExample')} →</button></div>
                <p className="extra-example-description"><LessonText text={example.explanation}/></p>
                <CodeSample files={example.files} label={example.title} teacherReference={{lessonId:lesson.id,source:"extra",index:extraIndex}} teacherFocus={example.explanation}/>
                <div className="example-result"><p className="expected-label">{t('expectedOutput')}</p><pre className="expected">{example.expected}</pre></div>
                <TutorPanel lessonId={lesson.id} source="extra" index={extraIndex}/>
            </section>)}
            <div id="lesson-challenge" className="exercise-card"><span className="eyebrow">{t('challenge')}</span><h2>{t('practiceTitle')}</h2>
                <p><LessonText text={lesson.task}/></p><p className="expected-label">{t('expectedOutput')}</p><pre className="expected">{lesson.expected}</pre>
                <button className="text-button" onClick={()=>setShowSolution(!showSolution)}>{t(showSolution?'hideSolution':'showSolution')}</button>
                <TutorPanel key={lesson.id+"-exercise"} lessonId={lesson.id} source="exercise"/>
                {showSolution&&<div className="solution-wrap"><CodeSample files={lesson.solution} label={t('solutionProjectLabel')} teacherReference={{lessonId:lesson.id,source:"solution"}}/><TutorPanel lessonId={lesson.id} source="solution"/></div>}
            </div>
            <div className="lesson-nav">
                {index>0?<Link className="secondary" href={'/learn/'+lessons[index-1].id}>← {t('previous')}</Link>:<span/>}
                {index<lessons.length-1&&<Link className="primary" href={'/learn/'+lessons[index+1].id}>{t('nextLesson')} →</Link>}
            </div>
        </section>
        <dialog ref={ideRef} id="practice" open className={'ide ide-shell '+(expanded?'ide-expanded':'')} data-focus={ideFocus}
            role={expanded?'dialog':'region'} aria-modal={expanded||undefined} aria-label={t('codePlayground')}
            onCancel={event=>{event.preventDefault();restoreIde();}}>
            <div className="ide-header"><div><span className="live">● JAVA 21</span><h2>{t('codePlayground')}</h2></div>
                <div className="ide-header-actions" data-maximize-header>
                    <ExpandControl label={t(expanded?'restoreIde':'expandIde')} expanded={expanded} onClick={()=>expanded?restoreIde():openIde('ide')} showText/>
                    <button className="secondary small" onClick={()=>loadProject(lesson.starter,'projectReset')}>↺ {t('reset')}</button>
                </div>
            </div>
            <div className="ide-project-workspace">
                <div className="ide-file-explorer">
                    <div className="ide-project-toolbar">
                        {panelButton('files','projectFiles')}
                        <button type="button" className="new-file-button" aria-expanded={newFileOpen} onClick={()=>{setNewFileOpen(!newFileOpen);setFileError('');}} title={t('newJavaFile')}>{t('addFile')}</button>
                    </div>
                    {newFileOpen&&<form className="new-file-form" onSubmit={addFile}><label htmlFor="new-java-file">{t('newJavaFile')}</label><input id="new-java-file" value={newFilename} onChange={e=>setNewFilename(e.target.value)} placeholder="Person.java" maxLength={69}/><button type="submit" className="secondary small">{t('add')}</button></form>}
                    {fileError&&<p className="file-error" role="alert">{t(fileError)}</p>}
                    <FileTabs files={files} active={current.name} onSelect={selectFile} prefix={tabPrefix} label={t('editableProjectFiles')} onRemove={removeFile}/>
                </div>
                <div className="ide-file-editor">
                    <div className="project-status"><span>{current.name} · {t(files.length===1?'fileCountOne':'fileCount',{count:files.length})}</span><div className="ide-panel-actions">{panelButton('editor','codeEditor')}</div></div>
                    <div className="code-comment-toolbar"><CommentToggle show={commentsVisible} onChange={setCommentsVisible}/></div>
                    <div id={tabPrefix+'-panel'} role="region" aria-labelledby={tabPrefix+'-tab-'+activeIndex} onKeyDown={e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();void run();}}} className="editor-area">
                        <Editor key={current.name} value={current.code} theme={theme==="dark"?oneDark:"light"} extensions={editorExtensions} onChange={value=>updateCode(current.name,value)} height={ideFocus==='editor'?'max(300px,65dvh)':ideFocus==='ide'?'clamp(360px,52dvh,760px)':'360px'} basicSetup={{lineNumbers:true,foldGutter:true,highlightActiveLine:true,autocompletion:true,bracketMatching:true,closeBrackets:true}} aria-label={t('sourceCode',{name:current.name})}/>
                    </div>
                </div>
            </div>
            <div className="run-controls"><button className="run" disabled={running} onClick={()=>run()}>{running?'◌ '+t('running'):'▶ '+t('runProject')}</button><button className="check" disabled={running} onClick={()=>run(true)}>✓ {t('checkExercise')}</button><span>Ctrl / ⌘ + Enter</span></div>
            <div className="stdin-label ide-input-panel"><div className="ide-input-heading"><label htmlFor={tabPrefix+'-input'}>{t('standardInput')} <span>{t('optional')}</span></label>{panelButton('input','standardInput')}</div><textarea id={tabPrefix+'-input'} value={input} onChange={e=>{setErrorTicket(undefined);setInput(e.target.value);}} rows={2} maxLength={4000} placeholder={t('enterInput')}/></div>
            {error&&<p role="alert" className="error">{displayMessage(error,t)}</p>}
            <div className="ide-terminal"><div className="console-title"><span>{t('terminalOutput')}</span><div className="ide-panel-actions"><button onClick={()=>{setOutput('');setRunStatus('');setErrorTicket(undefined);}} className="text-button">{t('clear')}</button>{panelButton('console','terminalOutput')}</div></div>
            <pre className="console" aria-live="polite" tabIndex={0}>{displayMessage(output,t)}</pre><div className="console-status" role="status">{t(runStatus||'ready')}{completed.includes(lesson.id)&&<span> · {t('lessonCompleted')}</span>}</div></div>
            <TutorPanel key={lesson.id+"-playground"} lessonId={lesson.id} source="playground" errorTicket={errorTicket}/>
        </dialog>
    </main>;
}
