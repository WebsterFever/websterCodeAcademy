'use client';

import {useEffect,useRef} from 'react';
import {useLocale} from './LocaleProvider';
import type {JavaFile} from '@/lib/project';

export default function FileTabs({files,active,onSelect,prefix,label,onRemove}:{
    files: JavaFile[];
    active: string;
    onSelect: (name:string)=>void;
    prefix:string;
    label:string;
    onRemove?: (name:string)=>void;
}){
    const {t}=useLocale();
    const list=useRef<HTMLDivElement>(null);
    const editable=Boolean(onRemove);
    useEffect(()=>{
        const bar=list.current;
        const selected=bar?.querySelector<HTMLElement>('[aria-selected="true"],[aria-pressed="true"]');
        if(!bar||!selected)return;
        const bounds=bar.getBoundingClientRect();
        const tab=selected.getBoundingClientRect();
        if(tab.top<bounds.top)bar.scrollTop-=bounds.top-tab.top;
        if(tab.bottom>bounds.bottom)bar.scrollTop+=tab.bottom-bounds.bottom;
    },[active,files.length]);

    return <div className="project-file-explorer"><div className="project-explorer-heading"><span aria-hidden="true">▾</span> {t('projectFiles')} <span className="project-explorer-count">{files.length}</span></div><div ref={list} className="project-file-tabs" role={editable?'list':'tablist'} aria-orientation={editable?undefined:'vertical'} aria-label={label}>
        {files.map((file,index)=>{
            const selected=active===file.name;
            const button=<button key={file.name}
                type="button"
                id={prefix+'-tab-'+index}
                role={editable?undefined:'tab'}
                aria-selected={editable?undefined:selected}
                aria-pressed={editable?selected:undefined}
                aria-controls={prefix+'-panel'}
                tabIndex={editable||selected?0:-1}
                className={'file-tab '+(selected?'active':'')}
                onClick={()=>onSelect(file.name)}
                onKeyDown={event=>{
                    if(editable&&event.key==='Delete'&&file.name!=='Main.java'){
                        event.preventDefault();
                        onRemove?.(file.name);
                        return;
                    }
                    let next=index;
                    if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(index+1)%files.length;
                    else if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(index-1+files.length)%files.length;
                    else if(event.key==='Home')next=0;
                    else if(event.key==='End')next=files.length-1;
                    else return;
                    event.preventDefault();
                    onSelect(files[next].name);
                    document.getElementById(prefix+'-tab-'+next)?.focus();
                }}
                title={file.name}>
                <span aria-hidden="true" className="java-file-icon">J</span><span className="file-tab-name">{file.name}</span>
            </button>;
            if(!editable)return button;
            return <div key={file.name} role="listitem" className={'editable-file-row '+(selected?'active':'')}>
                {button}
                {file.name==='Main.java'?
                    <span className="file-lock" role="img" aria-label={t('requiredEntryFile')} title={t('requiredEntryFile')}>
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
                    </span>:
                    <button type="button" className="file-delete-button" aria-label={t('deleteFileNamed',{name:file.name})} title={t('deleteFileNamed',{name:file.name})} onClick={()=>onRemove?.(file.name)}>
                        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 10v7m4-7v7"/></svg>
                    </button>}
            </div>;
        })}
    </div></div>;
}
