'use client';

import {useEffect,useId,useMemo,useRef,useState} from 'react';
import type {JavaFile} from '@/lib/project';
import FileTabs from './FileTabs';
import {useLocale} from './LocaleProvider';
import type {MessageKey} from '@/lib/i18n';
import {javaLanguage} from '@codemirror/lang-java';
import {highlightTree,classHighlighter} from '@lezer/highlight';
import {explainCode} from '@/lib/code-comments';
import CommentToggle from './CommentToggle';
import AudioTeacher from './AudioTeacher';
import type {TeacherCue,TeacherReference} from '@/lib/audio-teacher';

type Fragment={text:string;style?:string};

function colorize(code:string,language:'java'|'text'):Fragment[][] {
    const fragments:Fragment[]=[];
    let cursor=0;
    if(language==='java'){
        highlightTree(javaLanguage.parser.parse(code),classHighlighter,(from,to,style)=>{
            if(from>cursor)fragments.push({text:code.slice(cursor,from)});
            const start=Math.max(from,cursor);
            if(to>start)fragments.push({text:code.slice(start,to),style});
            cursor=Math.max(cursor,to);
        });
    }
    if(cursor<code.length)fragments.push({text:code.slice(cursor)});
    const lines:Fragment[][]=[[]];
    for(const fragment of fragments){
        const parts=fragment.text.split('\n');
        parts.forEach((part,index)=>{
            if(index>0)lines.push([]);
            if(part)lines[lines.length-1].push({text:part,style:fragment.style});
        });
    }
    return lines;
}

export default function CodeSample({files,label,compact=false,commentsVisible,onCommentsChange,teacherReference,teacherFocus=""}:{files:JavaFile[];label?:string;compact?:boolean;commentsVisible?:boolean;onCommentsChange?:(show:boolean)=>void;teacherReference?:TeacherReference;teacherFocus?:string}){
    const {t,locale}=useLocale();
    const projectLabel=label||t('exampleProjectLabel');
    const prefix=useId();
    const [active,setActive]=useState(files[0].name);
    const index=Math.max(0,files.findIndex(file=>file.name===active));
    const {code,name}=files[index];
    const lines=useMemo(()=>colorize(code.trimEnd(),'java'),[code]);
    const [localComments,setLocalComments]=useState(false);
    const showComments=commentsVisible??localComments;
    const setComments=onCommentsChange??setLocalComments;
    const notes=useMemo(()=>new Map(showComments?explainCode(code.trimEnd(),locale).map(note=>[note.line,note.text]):[]),[code,showComments,locale]);
    const [feedback,setFeedback]=useState<MessageKey|''>('');
    const [expanded,setExpanded]=useState(false);
    const dialogRef=useRef<HTMLDialogElement>(null);
    const sampleRef=useRef<HTMLDivElement>(null);
    const [cue,setCue]=useState<TeacherCue|null>(null);
    const [stopKey,setStopKey]=useState(0);
    function followCue(next:TeacherCue|null){setCue(next);if(next)setActive(next.file);}
    useEffect(()=>{
        if(!cue)return;
        const parent=expanded?dialogRef.current:sampleRef.current;
        parent?.querySelector(".code-line.teacher-active-line")?.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"});
    },[cue,expanded]);
    const expandRef=useRef<HTMLButtonElement>(null);

    useEffect(()=>{
        const dialog=dialogRef.current;
        if(expanded&&dialog&&!dialog.open)dialog.showModal();
    },[expanded]);

    function selectFile(file:string){setStopKey(v=>v+1);setCue(null);setActive(file);setFeedback('');}
    async function copy(){
        try{
            await navigator.clipboard.writeText(code);
            setFeedback('copied');
        }catch{
            setFeedback('copyFallback');
        }
    }
    function close(){
        dialogRef.current?.close();
    }
    function onClose(){
        setExpanded(false);
        setCue(null);setStopKey(v=>v+1);
        expandRef.current?.focus();
    }
    function renderCode(id:string){
        return <pre id={id+'-panel'} role="tabpanel" aria-labelledby={id+'-tab-'+index} className="code-pre" style={{WebkitTextSizeAdjust:'none',textSizeAdjust:'none'}} tabIndex={0}><code>
            {lines.map((line,index)=><span className="code-line-group" key={index}>
                {notes.has(index+1)&&<span className="java-explanation-line"><span className="code-line-number" aria-hidden="true">·</span><span className="java-explanation-text">// {notes.get(index+1)}</span></span>}
                <span className={"code-line"+(cue?.file===name&&cue.line===index+1?" teacher-active-line":"")} aria-current={cue?.file===name&&cue.line===index+1?"step":undefined}><span className="code-line-number" aria-hidden="true">{index+1}</span><span className="code-line-text">{line.map((part,i)=><span key={i} className={part.style}>{part.text}</span>)}</span></span>
            </span>)}
        </code></pre>;
    }
    function copyButton(){
        return <button className="code-copy" type="button" onClick={copy} aria-label={t('copyFile',{name})}>▣ {feedback?t(feedback):t('copyCode')}</button>;
    }
    function teacher(){return teacherReference&&<AudioTeacher key={locale+":"+teacherReference.lessonId+":"+teacherReference.source+":"+teacherReference.index} files={files} reference={teacherReference} focus={teacherFocus} onCue={followCue} stopKey={stopKey}/>;}
    return <div ref={sampleRef} className="code-sample">
        <div className="code-toolbar project-toolbar project-actions">
            <span className="active-file-label"><i aria-hidden="true"/>{name}</span>
            <div className="code-action-buttons">
                {copyButton()}
                <button ref={expandRef} className="code-copy expand-code" type="button" onClick={()=>{setStopKey(v=>v+1);setCue(null);setExpanded(true);}} aria-label={t('expandViewer')} aria-haspopup="dialog" aria-expanded={expanded} aria-controls={prefix+'-dialog'}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg> {t('expand')}
                </button>
            </div>
            {!expanded&&<span className="sr-only" aria-live="polite">{feedback?t(feedback):''}</span>}
        </div>
        <div className="code-comment-toolbar"><CommentToggle show={showComments} onChange={setComments}/></div>
        {!expanded&&teacher()}
        <div className="project-preview-layout">
            <div className={'project-tab-bar '+(compact&&files.length===1?'compact-single-file':'')}>
                <FileTabs files={files} active={name} prefix={prefix} label={t('sampleFiles',{label:projectLabel})} onSelect={selectFile}/>
            </div>
            {renderCode(prefix)}
        </div>

        <dialog ref={dialogRef} id={prefix+'-dialog'} className="project-code-dialog code-sample" aria-labelledby={prefix+'-dialog-title'} onClose={onClose}>
            {expanded&&<>
                <div className="code-toolbar project-toolbar project-actions">
                    <div className="expanded-code-title"><strong id={prefix+'-dialog-title'}>{projectLabel}</strong><span>{name}</span></div>
                    <div className="code-action-buttons">
                        {copyButton()}
                        <button className="code-copy close-code" type="button" onClick={close} aria-label={t('closeViewer')}>✕ {t('close')}</button>
                    </div>
                    <span className="sr-only" aria-live="polite">{feedback?t(feedback):''}</span>
                </div>
                <div className="code-comment-toolbar"><CommentToggle show={showComments} onChange={setComments}/></div>
                {teacher()}
                <div className="expanded-project-layout">
                    <div className="project-tab-bar">
                        <FileTabs files={files} active={name} prefix={prefix+'-expanded'} label={t('expandedSampleFiles',{label:projectLabel})} onSelect={selectFile}/>
                    </div>
                    <div className="expanded-code-body">{renderCode(prefix+'-expanded')}</div>
                </div>
            </>}
        </dialog>
    </div>;
}
