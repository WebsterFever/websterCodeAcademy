'use client';

import dynamic from 'next/dynamic';
import {useId,useMemo,useRef,useState} from 'react';
import {java} from '@codemirror/lang-java';
import {oneDark} from '@codemirror/theme-one-dark';
import type {ConceptExample} from '@/lib/concept-examples';
import {loginPath} from '@/lib/auth-path';
import {displayMessage,knownError,type DisplayMessage,type MessageKey} from '@/lib/i18n';
import {useAcademyTheme} from '@/lib/theme';
import {validateProject} from '@/lib/project';
import CodeSample from './CodeSample';
import FileTabs from './FileTabs';
import {useLocale} from './LocaleProvider';
import CommentToggle from './CommentToggle';
import {commentDecoration} from '@/lib/comment-decoration';
import type {ReactNode} from 'react';
import type {TeacherReference} from '@/lib/audio-teacher';

const Editor=dynamic(()=>import('@uiw/react-codemirror'),{ssr:false});
const extensions=[java()];

// Keep examples independent from the exercise draft and from one another.
export default function RunnableExample({example,lessonId,generated=false,renderTutor,teacherReference,teacherFocus=""}:{example:ConceptExample;lessonId:string;generated?:boolean;teacherReference?:TeacherReference;teacherFocus?:string;renderTutor?:(errorTicket:string|undefined)=>ReactNode}){
    const {t,locale}=useLocale();
    const {theme}=useAcademyTheme();
    const prefix=useId();
    const [files,setFiles]=useState(()=>example.files.map(f=>({...f})));
    const [active,setActive]=useState(files[0].name);
    const [input,setInput]=useState(example.input||'');
    const [editing,setEditing]=useState(false);
    const [commentsVisible,setCommentsVisible]=useState(false);
    const editorExtensions=useMemo(()=>commentsVisible?[...extensions,commentDecoration(locale)]:extensions,[commentsVisible,locale]);
    const [running,setRunning]=useState(false);
    const [output,setOutput]=useState<DisplayMessage|null>(null);
    const [status,setStatus]=useState<MessageKey|null>(null);
    const [errorTicket,setErrorTicket]=useState<string|undefined>();
    const inFlight=useRef(false);
    const isOriginal=files.length===example.files.length&&files.every((f,i)=>f.name===example.files[i].name&&f.code===example.files[i].code);
    const file=files.find(f=>f.name===active)||files[0];

    async function run(){
        if(inFlight.current)return;
        inFlight.current=true;
        setRunning(true);
        setErrorTicket(undefined);
        setStatus('runningJava');
        setOutput({key:'runningMain'});
        try{
            const project=validateProject(files);
            const response=await fetch('/api/run',{
                method:'POST',headers:{'Content-Type':'application/json','x-academy':'1'},
                body:JSON.stringify({files:project,input,lessonId,exampleOnly:true})
            });
            if(response.status===401){location.replace(loginPath('/learn/'+lessonId));return;}
            const result=await response.json().catch(()=>null);
            if(!response.ok||!result)throw Error(result?.message||'Compiler service unavailable. Try again shortly.');
            setErrorTicket(typeof result.errorTicket==='string'?result.errorTicket:undefined);
            setOutput([result.stdout,result.stderr].filter(Boolean).join('\n')||{key:'noOutput'});
            setStatus(result.status==='success'?'processFinished':result.status==='compile_error'?'compileError':result.status==='timeout'?'timeout':'runtimeError');
        }catch(err){
            const message=(err as Error).message;
            const key=knownError(message);
            setOutput(key?{key}:message);
            setStatus('executionUnavailable');
        }finally{setRunning(false);inFlight.current=false;}
    }
    function reset(){
        setErrorTicket(undefined);
        setFiles(example.files.map(f=>({...f})));
        setActive(example.files[0].name);
        setInput(example.input||'');
        setOutput(null);
        setStatus(null);
    }
    return <div className="concept-ide">
        <div className="concept-ide-actions">
            <button type="button" className="concept-run" disabled={running} onClick={()=>void run()}>{running?'◌ '+t('running'):'▶ '+t('runProject')}</button>
            <button type="button" className="text-button" disabled={running} aria-expanded={editing} aria-controls={prefix+'-editor'} onClick={()=>setEditing(v=>!v)}>{editing?t('close'):t('codeEditor')}</button>
            {editing&&<button type="button" className="text-button" disabled={running} onClick={reset}>↺ {t('reset')}</button>}
        </div>
        {editing?<div id={prefix+'-editor'} className="concept-editable">
            {files.length>1&&<FileTabs files={files} active={file.name} prefix={prefix} label={t('editableProjectFiles')} onSelect={setActive}/>}
            <div className="concept-edit-file">{file.name}</div>
            <div className="code-comment-toolbar"><CommentToggle show={commentsVisible} onChange={setCommentsVisible}/></div>
            <Editor key={file.name} value={file.code} editable={!running} theme={theme==='dark'?oneDark:'light'} extensions={editorExtensions}
                onChange={code=>{setErrorTicket(undefined);setFiles(previous=>previous.map(f=>f.name===file.name?{...f,code}:f));}}
                minHeight="90px" maxHeight="380px" basicSetup={{lineNumbers:true,foldGutter:false,highlightActiveLine:true,bracketMatching:true,closeBrackets:true}}
                aria-label={t('sourceCode',{name:file.name})}/>
        </div>:<div id={prefix+'-editor'}><CodeSample files={files} compact commentsVisible={commentsVisible} onCommentsChange={setCommentsVisible} teacherReference={isOriginal?teacherReference:undefined} teacherFocus={teacherFocus}/></div>}
        {(example.input!==undefined||editing)&&<label className="concept-stdin">{t('standardInput')}<textarea rows={2} maxLength={4000} disabled={running} value={input} onChange={e=>{setErrorTicket(undefined);setInput(e.target.value);}} placeholder={t('enterInput')}/></label>}
        <div className="concept-result">
            <div className="concept-output-label">{output===null?t(generated?'tutorPredictedOutput':'expectedOutput'):t('terminalOutput')}</div>
            <pre aria-live="polite">{output===null?example.expected:displayMessage(output,t)}</pre>
            {status&&<div role="status" className="concept-run-status">{t(status)}</div>}
        </div>
        {renderTutor?.(errorTicket)}
    </div>;
}
