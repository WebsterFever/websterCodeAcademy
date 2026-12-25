'use client';

import {useMemo,useState} from 'react';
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

export default function CodeSample({code,language='java',label='Main.java'}:{code:string;language?:'java'|'text';label?:string}){
    const lines=useMemo(()=>colorize(code.trimEnd(),language),[code,language]);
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
        <div className="code-toolbar">
            <span><i aria-hidden="true"/> {label}</span>
            <button className="code-copy" type="button" onClick={copy} aria-label={'Copy '+label}>▣ {feedback||'Copy code'}</button>
            <span className="sr-only" aria-live="polite">{feedback}</span>
        </div>
        <pre className="code-pre" tabIndex={0} aria-label={label+' code block'}><code>
            {lines.map((line,index)=><span className="code-line" key={index}><span className="code-line-number" aria-hidden="true">{index+1}</span><span className="code-line-text">{line.map((part,i)=><span key={i} className={part.style}>{part.text}</span>)}</span></span>)}
        </code></pre>
    </div>;
}
