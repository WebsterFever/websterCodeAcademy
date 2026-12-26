'use client';
import {useEffect,useState,useId} from 'react';
import {usePathname} from 'next/navigation';
import {useLocale} from './LocaleProvider';
import {request} from '@/lib/client';
import {usePoll} from '@/lib/use-poll';
import ChatThread from './ChatThread';
export default function SupportChat(){
 const {t}=useLocale();const path=usePathname();const id=useId();
 const [student,setStudent]=useState(false),[open,setOpen]=useState(false),[unread,setUnread]=useState(0);
 useEffect(()=>{let active=true;request('auth/me').then(user=>{if(active)setStudent(user.isAdmin!==true);}).catch(()=>{});
  return()=>{active=false;};},[]);
 usePoll(async active=>{const data=await request('support/unread');if(active())setUnread(data.unread);},student&&!open,15000);
 if(!student)return null;
 const lessonId=path.startsWith('/learn/')?path.split('/')[2]:undefined;
 return <aside className="support-widget" aria-label={t('chatSupport')}>
  {open&&<section id={id} className="support-window" role="dialog" aria-label={t('chatSupport')}>
   <header className="support-window-header"><div><span className="support-avatar" aria-hidden="true">W</span><div><strong>{t('chatSupport')}</strong><small>{t('chatHuman')}</small></div></div><button type="button" aria-label={t('close')} onClick={()=>setOpen(false)}>×</button></header>
   <ChatThread path="support/messages" readPath="support/read" actor="student" lessonId={lessonId} onRead={()=>setUnread(0)}/>
  </section>}
  <button type="button" className="support-launch" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls={id} aria-label={t('chatSupport')} title={t('chatSupport')}>
   <svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11a8 8 0 0 1-8 8H5l-3 3v-9a8 8 0 0 1 8-9h3a8 8 0 0 1 8 7Z"/><path d="M8 11h7M8 14h4"/></svg>{!open&&unread>0&&<span className="support-badge">{unread>99?'99+':unread}</span>}
  </button>
 </aside>;
}
