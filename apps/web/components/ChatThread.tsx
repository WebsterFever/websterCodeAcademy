'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {request} from '@/lib/client';
import {useLocale} from './LocaleProvider';
import {usePoll} from '@/lib/use-poll';
import {mergeMessages,type SupportMessage,type SupportHistory} from '@/lib/support-ui';

export default function ChatThread({path,readPath,actor,lessonId,onRead,onChange}:{path:string;readPath:string;actor:'student'|'admin';lessonId?:string;onRead?:()=>void;onChange?:()=>void}){
 const {t,locale}=useLocale();
 const [messages,setMessages]=useState<SupportMessage[]>([]);
 const [hasMore,setHasMore]=useState(false);
 const [loaded,setLoaded]=useState(false);
 const [draft,setDraft]=useState('');
 const [sending,setSending]=useState(false);
 const [older,setOlder]=useState(false);
 const [error,setError]=useState(false);
 const [sendError,setSendError]=useState(false);
 const [revision,setRevision]=useState(0);
 const scroll=useRef<HTMLDivElement>(null),stick=useRef(true),mounted=useRef(true),readThrough=useRef('0'),loadingOlder=useRef(false),submission=useRef(false),historyInitialized=useRef(false);
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;}},[]);
 usePoll(async active=>{
  try{
   const result:SupportHistory=await request(path);
   if(!active())return;
   setMessages(prev=>mergeMessages(prev,result.messages));setLoaded(true);setError(false);
   if(!historyInitialized.current){historyInitialized.current=true;setHasMore(result.hasMore);}
   const unread=result.messages.filter(m=>m.sender!==actor&&m.readAt===null);
   const latest=unread.at(-1);
   if(latest&&BigInt(latest.id)>BigInt(readThrough.current)&&document.visibilityState==='visible'){
    await request(readPath,'POST',{throughId:latest.id});
    if(!active())return;
    readThrough.current=latest.id;
    onRead?.();
   }
  }catch(e){if(active())setError(true);}
 },true,3000,revision);
 useEffect(()=>{if(stick.current&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight;},[messages]);
 async function send(e:FormEvent){
  e.preventDefault();if(!draft.trim()||submission.current)return;
  submission.current=true;setSending(true);setSendError(false);
  try{
   const data:{message:SupportMessage}=await request(path,'POST',{body:draft.trim(),...(actor==='student'&&lessonId?{lessonId}:{})});
   if(!mounted.current)return;
   stick.current=true;setMessages(prev=>mergeMessages(prev,[data.message]));setDraft('');setRevision(n=>n+1);onChange?.();
  }catch{if(mounted.current)setSendError(true);}
  finally{submission.current=false;if(mounted.current)setSending(false);}
 }
 async function loadEarlier(){
  const before=messages[0]?.id;
  if(!before||loadingOlder.current)return;
  loadingOlder.current=true;setOlder(true);stick.current=false;
  const top=scroll.current?.scrollHeight||0;
  try{
   const result:SupportHistory=await request(path+'?before='+encodeURIComponent(before));
   if(!mounted.current)return;
   setMessages(prev=>mergeMessages(prev,result.messages));setHasMore(result.hasMore);
   requestAnimationFrame(()=>{if(scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight-top;});
  }catch{if(mounted.current)setError(true);}
  finally{loadingOlder.current=false;if(mounted.current)setOlder(false);}
 }
 return <div className="support-thread">
   <div className="support-message-list" ref={scroll} onScroll={()=>{const el=scroll.current;if(el)stick.current=el.scrollHeight-el.scrollTop-el.clientHeight<80;}} role="log" aria-relevant="additions text">
    {hasMore&&<button className="text-button support-older" type="button" disabled={older} onClick={()=>void loadEarlier()}>{t('chatEarlier')}</button>}
    {!loaded&&!error&&<p className="support-empty">{t('chatLoading')}</p>}
    {loaded&&messages.length===0&&<div className="support-empty"><span aria-hidden="true">💬</span><p>{t(actor==='student'?'chatWelcome':'chatNoMessages')}</p></div>}
    {messages.map(m=><div className={'support-bubble '+(m.sender===actor?'own':'other')} key={m.id}>
     <span className="support-sender">{t(m.sender==='admin'?'chatTeacher':'chatStudent')}</span>
     {m.lessonId&&actor==='admin'&&<small className="support-lesson">{m.lessonId}</small>}
     <p>{m.body}</p><time dateTime={m.createdAt}>{new Date(m.createdAt).toLocaleString(locale,{dateStyle:'short',timeStyle:'short'})}</time>
    </div>)}
   </div>
   {(error||sendError)&&<div className="support-error" role="status">{t(sendError?'chatSendError':'chatConnectionError')}</div>}
   <form className="support-compose" onSubmit={send}>
    <label className="sr-only" htmlFor={'chat-message-'+actor}>{t('chatMessage')}</label>
    <textarea id={'chat-message-'+actor} value={draft} onChange={e=>setDraft(e.target.value)} maxLength={3000} placeholder={t('chatMessage')} rows={2} disabled={sending} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();e.currentTarget.form?.requestSubmit();}}}/>
    <button type="submit" className="primary" disabled={sending||!draft.trim()} aria-label={t('chatSend')} title={t('chatSend')}><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m22 2-7 20-4-9-9-4 20-7M22 2 11 13"/></svg></button>
   </form>
 </div>;
}
