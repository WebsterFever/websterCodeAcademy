'use client';

import {useEffect,useRef} from 'react';
import type {JavaFile} from '@/lib/project';

export default function FileTabs({files,active,onSelect,prefix,label}:{
    files: JavaFile[];
    active: string;
    onSelect: (name:string)=>void;
    prefix:string;
    label:string;
}){
    const list=useRef<HTMLDivElement>(null);
    useEffect(()=>{
        const bar=list.current;
        const selected=bar?.querySelector<HTMLElement>('[aria-selected="true"]');
        if(!bar||!selected)return;
        const bounds=bar.getBoundingClientRect();
        const tab=selected.getBoundingClientRect();
        if(tab.left<bounds.left)bar.scrollLeft-=bounds.left-tab.left;
        if(tab.right>bounds.right)bar.scrollLeft+=tab.right-bounds.right;
    },[active,files.length]);
    return <div ref={list} className="project-file-tabs" role="tablist" aria-label={label}>
        {files.map((file,index)=><button key={file.name}
            type="button"
            id={prefix+'-tab-'+index}
            role="tab"
            aria-selected={active===file.name}
            aria-controls={prefix+'-panel'}
            tabIndex={active===file.name?0:-1}
            className={'file-tab '+(active===file.name?'active':'')}
            onClick={()=>onSelect(file.name)}
            onKeyDown={event=>{
                let next=index;
                if(event.key==='ArrowRight')next=(index+1)%files.length;
                else if(event.key==='ArrowLeft')next=(index-1+files.length)%files.length;
                else if(event.key==='Home')next=0;
                else if(event.key==='End')next=files.length-1;
                else return;
                event.preventDefault();
                onSelect(files[next].name);
                document.getElementById(prefix+'-tab-'+next)?.focus();
            }}
            title={file.name}>
            <span aria-hidden="true" className="java-file-icon">J</span>{file.name}
        </button>)}
    </div>;
}
