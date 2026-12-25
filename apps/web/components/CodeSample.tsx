'use client';

import {useId,useMemo,useState} from 'react';
import type {JavaFile} from '@/lib/project';
import FileTabs from './FileTabs';
import {javaLanguage} from '@codemirror/lang-java';
import {highlightTree,classHighlighter} from '@lezer/highlight';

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

export default function CodeSample({files,label='Example project'}:{files:JavaFile[];label?:string}){
    const prefix=useId();
    const [active,setActive]=useState(files[0].name);
    const index=Math.max(0,files.findIndex(file=>file.name===active));
    const {code,name}=files[index];
    const lines=useMemo(()=>colorize(code.trimEnd(),'java'),[code]);
    const [feedback,setFeedback]=useState('');
    async function copy(){
        try{
            await navigator.clipboard.writeText(code);
            setFeedback('Copied!');
        }catch{
            setFeedback('Select and copy the code.');
        }
    }
    return <div className="code-sample">
        <div className="code-toolbar project-toolbar">
            <FileTabs files={files} active={name} prefix={prefix} label={label+' files'} onSelect={name=>{setActive(name);setFeedback('');}}/>
            <button className="code-copy" type="button" onClick={copy} aria-label={'Copy '+name}>▣ {feedback||'Copy code'}</button>
            <span className="sr-only" aria-live="polite">{feedback}</span>
        </div>
        <pre id={prefix+'-panel'} role="tabpanel" aria-labelledby={prefix+'-tab-'+index} className="code-pre" tabIndex={0}><code>
            {lines.map((line,index)=><span className="code-line" key={index}><span className="code-line-number" aria-hidden="true">{index+1}</span><span className="code-line-text">{line.map((part,i)=><span key={i} className={part.style}>{part.text}</span>)}</span></span>)}
        </code></pre>
    </div>;
}
