'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import {useEffect,useId,useRef,useState} from 'react';
import {java} from '@codemirror/lang-java';
import {oneDark} from '@codemirror/theme-one-dark';
import type {Lesson,CourseNavigation} from '@/lib/course-types';
import {loginPath} from '@/lib/auth-path';
import {request,RequestError} from '@/lib/client';
import {MAX_FILES,validJavaFilename,validateProject,type JavaFile} from '@/lib/project';
import {useAcademyTheme} from '@/lib/theme';
import CodeSample from '@/components/CodeSample';
import FileTabs from '@/components/FileTabs';
import {useLocale} from '@/components/LocaleProvider';
import {displayMessage,knownError,type DisplayMessage,type MessageKey} from '@/lib/i18n';

function EditorLoading(){const {t}=useLocale();return <div className="editor-loading">{t('loadingEditor')}</div>;}
const Editor=dynamic(()=>import('@uiw/react-codemirror'),{ssr:false,loading:EditorLoading});
const extensions=[java()];
const clone=(files:JavaFile[])=>files.map(file=>({...file}));

export default function Workspace({lesson,navigation}:{lesson:Lesson;navigation:CourseNavigation}){
    const {t}=useLocale();
    const modules=navigation;
    const lessons=modules.flatMap(m=>m.lessons);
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
    const [showSolution,setShowSolution]=useState(false);
    const [mobileNav,setMobileNav]=useState(false);
    const [error,setError]=useState<DisplayMessage>('');
    const [newFileOpen,setNewFileOpen]=useState(false);
    const [newFilename,setNewFilename]=useState('');
    const [fileError,setFileError]=useState<MessageKey|''>('');
    const inFlight=useRef(false);
    const index=lessons.findIndex(l=>l.id===lesson.id);
    const count=completed.filter(x=>lessons.some(l=>l.id===x)).length;
    const percent=Math.round(count/lessons.length*100);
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

    function persist(next:JavaFile[],selected:string){
        filesRef.current=next;
        setFiles(next);
        setActive(selected);
        try{localStorage.setItem(storageKey,JSON.stringify({files:next,active:selected}));}catch{}
    }

    function selectFile(name:string){persist(filesRef.current,name);}
    function updateCode(name:string,value:string){
        persist(filesRef.current.map(file=>file.name===name?{...file,code:value}:file),name);
    }

    function loadProject(project:JavaFile[],message:MessageKey){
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
        persist([...filesRef.current,{name,code:`public class ${name.slice(0,-5)} {\n    // Write your code here.\n}\n`}],name);
        setNewFilename('');
        setNewFileOpen(false);
        setFileError('');
    }

    function removeFile(){
        if(current.name==='Main.java')return;
        if(!window.confirm(t('confirmRemove',{name:current.name})))return;
        persist(filesRef.current.filter(file=>file.name!==current.name),'Main.java');
        setFileError('');
    }

    async function run(check=false){
        if(inFlight.current)return;
        let project:JavaFile[];
        try{project=validateProject(filesRef.current);}
        catch(e){const message=(e as Error).message;const key=knownError(message);setError(key?{key}:message);return;}
        inFlight.current=true;
        setRunning(true);
        setError('');
        setRunStatus('runningJava');
        setOutput([{key:project.length===1?'compilingOne':'compiling',params:{count:project.length}},{key:'runningMain'}]);
        try{
            const payload={files:project,input:check?(lesson.input||''):input,lessonId:lesson.id};
            const r=await fetch('/api/run',{method:'POST',headers:{'Content-Type':'application/json','x-academy':'1'},body:JSON.stringify(payload)});
            const d=await r.json().catch(()=>null);
            if(r.status===401){location.replace(loginPath('/learn/'+lesson.id));return;}
            if(!r.ok||!d)throw Error(d?.message||'Compiler service unavailable. Try again shortly.');
            setOutput([d.stdout,d.stderr].filter(Boolean).join('\n')||{key:'noOutput'});
            setRunStatus(d.status==='success'?(d.passed?'exercisePassed':'processFinished'):d.status==='compile_error'?'compileError':d.status==='timeout'?'timeout':'runtimeError');
            if(d.passed&&d.progressSaved)setCompleted(previous=>Array.from(new Set([...previous,lesson.id])));
            if(check&&!d.passed&&d.status==='success')setError({key:'outputMismatch'});
            if(d.passed&&!d.progressSaved)setError({key:'progressNotSaved'});
        }catch(e){const message=(e as Error).message;const key=knownError(message);setOutput(key?{key}:message);setRunStatus('executionUnavailable');}
        finally{setRunning(false);inFlight.current=false;}
    }

    return <main className="workspace">
        <div className="mobile-nav-controls">
            <button type="button" className="mobile-menu secondary" onClick={()=>setMobileNav(!mobileNav)} aria-expanded={mobileNav} aria-controls="java-course-sidebar">{mobileNav?"✕ "+t('hideCourseContents'):"☰ "+t('courseContents')}</button>
            <span>{t('moduleCount',{count:modules.length})}</span>
        </div>
        <aside id="java-course-sidebar" className={'sidebar '+(mobileNav?'open':'')}>
            <div className="sidebar-head"><span className="eyebrow">{t('yourLearningPath')}</span><h2>☕ {t('javaTutorial')}</h2>
                <div className="progress-line"><span>{t('completedProgress',{completed:count,total:lessons.length})}</span><span>{percent}%</span></div>
                <div className="progress-track"><i style={{width:percent+'%'}}/></div>
            </div>
            <div className="side-links">{modules.map(m=><details key={m.name} open={m.name===lesson.module||undefined}><summary>{m.name}</summary>
                {m.lessons.map(l=><Link key={l.id} className={l.id===lesson.id?'selected':''} href={'/learn/'+l.id} onClick={()=>setMobileNav(false)}><span className={completed.includes(l.id)?'done':''}>{completed.includes(l.id)?'✓':'○'}</span>{l.title}</Link>)}
            </details>)}</div><Link className="all-courses" href="/courses">← {t('allCourseModules')}</Link>
        </aside>
        <section className="lesson" aria-labelledby="lesson-title" tabIndex={0}>
            <div className="breadcrumb"><Link href="/courses">Java</Link> / {lesson.module.slice(5)} / {t('lessonNumber',{number:index+1})}</div>
            <div className="lesson-top"><span className="badge">{t(lesson.level==='Beginner'?'beginner':lesson.level==='Intermediate'?'intermediate':'advanced')}</span><span className="muted-text">◷ {t('minutes',{count:lesson.minutes})}</span></div>
            <h1 id="lesson-title">{lesson.title}</h1>
            <p className="curriculum-note">{t('foundationsModule',{number:lesson.module.slice(0,2)})}</p>
            <p className="lead">{lesson.explanation}</p>
            <h2>{t('keyConcepts')}</h2><ul className="concepts">{lesson.bullets.map(b=><li key={b}>{b}</li>)}</ul>
            <div className="example">
                <div className="example-head"><span>{t('exampleProject')} · {lesson.example.length} {t(lesson.example.length===1?'fileUpper':'filesUpper')}</span>
                    <button onClick={()=>{loadProject(lesson.example,'exampleLoaded');document.getElementById('practice')?.scrollIntoView({behavior:'smooth'});}} className="text-button">{t('tryExample')} →</button>
                </div>
                <p className="project-hint">{t('exampleHint')}</p>
                <CodeSample files={lesson.example}/>
            </div>
            <div className="exercise-card"><span className="eyebrow">{t('challenge')}</span><h2>{t('practiceTitle')}</h2>
                <p>{lesson.task}</p><p className="expected-label">{t('expectedOutput')}</p><pre className="expected">{lesson.expected}</pre>
                <button className="text-button" onClick={()=>setShowSolution(!showSolution)}>{t(showSolution?'hideSolution':'showSolution')}</button>
                {showSolution&&<div className="solution-wrap"><CodeSample files={lesson.solution} label={t('solutionProjectLabel')}/></div>}
            </div>
            <div className="lesson-nav">
                {index>0?<Link className="secondary" href={'/learn/'+lessons[index-1].id}>← {t('previous')}</Link>:<span/>}
                {index<lessons.length-1&&<Link className="primary" href={'/learn/'+lessons[index+1].id}>{t('nextLesson')} →</Link>}
            </div>
        </section>
        <section id="practice" className="ide" aria-label="Java coding IDE">
            <div className="ide-header"><div><span className="live">● JAVA 21</span><h2>{t('codePlayground')}</h2></div>
                <button className="secondary small" onClick={()=>loadProject(lesson.starter,'projectReset')}>↺ {t('reset')}</button>
            </div>
            <div className="ide-project-workspace">
                <div className="ide-file-explorer">
                    <div className="ide-project-toolbar">
                        <button type="button" className="new-file-button" aria-expanded={newFileOpen} onClick={()=>{setNewFileOpen(!newFileOpen);setFileError('');}} title={t('newJavaFile')}>{t('addFile')}</button>
                    </div>
                    {newFileOpen&&<form className="new-file-form" onSubmit={addFile}><label htmlFor="new-java-file">{t('newJavaFile')}</label><input id="new-java-file" value={newFilename} onChange={e=>setNewFilename(e.target.value)} placeholder="Person.java" maxLength={69}/><button type="submit" className="secondary small">{t('add')}</button></form>}
                    {fileError&&<p className="file-error" role="alert">{t(fileError)}</p>}
                    <FileTabs files={files} active={current.name} onSelect={selectFile} prefix={tabPrefix} label={t('editableProjectFiles')}/>
                </div>
                <div className="ide-file-editor">
                    <div className="project-status"><span>{current.name} · {t(files.length===1?'fileCountOne':'fileCount',{count:files.length})}</span>{current.name!=='Main.java'&&<button type="button" className="text-button remove-file" onClick={removeFile}>{t('removeFile')}</button>}</div>
                    <div id={tabPrefix+'-panel'} role="tabpanel" aria-labelledby={tabPrefix+'-tab-'+activeIndex} onKeyDown={e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();void run();}}} className="editor-area">
                        <Editor key={current.name} value={current.code} theme={theme==="dark"?oneDark:"light"} extensions={extensions} onChange={value=>updateCode(current.name,value)} height="360px" basicSetup={{lineNumbers:true,foldGutter:true,highlightActiveLine:true,autocompletion:true,bracketMatching:true,closeBrackets:true}} aria-label={t('sourceCode',{name:current.name})}/>
                    </div>
                </div>
            </div>
            <div className="run-controls"><button className="run" disabled={running} onClick={()=>run()}>{running?'◌ '+t('running'):'▶ '+t('runProject')}</button><button className="check" disabled={running} onClick={()=>run(true)}>✓ {t('checkExercise')}</button><span>Ctrl / ⌘ + Enter</span></div>
            <label className="stdin-label">{t('standardInput')} <span>{t('optional')}</span><textarea value={input} onChange={e=>setInput(e.target.value)} rows={2} maxLength={4000} placeholder={t('enterInput')}/></label>
            {error&&<p role="alert" className="error">{displayMessage(error,t)}</p>}
            <div className="console-title"><span>{t('terminalOutput')}</span><button onClick={()=>{setOutput('');setRunStatus('');}} className="text-button">{t('clear')}</button></div>
            <pre className="console" aria-live="polite">{displayMessage(output,t)}</pre><div className="console-status" role="status">{t(runStatus||'ready')}{completed.includes(lesson.id)&&<span> · {t('lessonCompleted')}</span>}</div>
        </section>
    </main>;
}
