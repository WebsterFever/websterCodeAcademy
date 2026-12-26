'use client';
import {useState,useEffect} from 'react';
import Link from 'next/link';
import {request,RequestError} from '@/lib/client';
import {useLocale} from './LocaleProvider';
import {usePoll} from '@/lib/use-poll';
import type {SupportList,SupportStudent} from '@/lib/support-ui';
import ChatThread from './ChatThread';

export default function AdminDashboard(){
 const {t,locale}=useLocale();
 const [tab,setTab]=useState<'students'|'chat'>('students');
 const [data,setData]=useState<SupportList|null>(null),[query,setQuery]=useState(''),[search,setSearch]=useState(''),[offset,setOffset]=useState(0),[revision,setRevision]=useState(0),[error,setError]=useState(false);
 const [selected,setSelected]=useState<SupportStudent|null>(null);
 useEffect(()=>{const timer=setTimeout(()=>{setSearch(query);setOffset(0);},300);return()=>clearTimeout(timer);},[query]);
 usePoll(async active=>{
  try{
   const result:SupportList=await request('admin/'+(tab==='students'?'students':'conversations')+'?'+new URLSearchParams({offset:String(offset),search}));
   if(active()){setData(result);setError(false);}
  }catch(e){if(active()){setError(true);if(e instanceof RequestError&&(e.status===401||e.status===403))location.replace('/learn');}}
 },true,5000,revision);
 useEffect(()=>{setData(null);setRevision(n=>n+1);},[tab,search,offset]);
 const refreshed=()=>setRevision(n=>n+1);
 const date=(s:string)=>new Date(s).toLocaleString(locale,{dateStyle:'medium',timeStyle:'short'});
 function select(person:SupportStudent){setSelected(person);setTab('chat');setOffset(0);}
 return <main className="admin-page">
  <div className="admin-page-heading"><div><span className="eyebrow">{t('adminPrivate')}</span><h1>{t('adminDashboard')}</h1><p>{t('adminDescription')}</p></div><Link href="/learn" className="secondary">{t('headerLearn')}</Link></div>
  <div className="admin-stats">
   {([['adminRegistered',data?.stats.total],['adminNewToday',data?.stats.newToday],['adminNewWeek',data?.stats.newWeek],['adminUnread',data?.stats.unread]] as const).map(([key,value])=><div className="admin-stat" key={key}><span>{t(key)}</span><strong>{value??'–'}</strong></div>)}
  </div>
  <p className="admin-note">{t('adminNotPaid')}</p>
  <div className="admin-tabs" role="group" aria-label={t('adminDashboard')}>
   <button type="button" aria-pressed={tab==='students'} onClick={()=>{setTab('students');setOffset(0);setSelected(null);}}>{t('adminStudents')}</button>
   <button type="button" aria-pressed={tab==='chat'} onClick={()=>{setTab('chat');setOffset(0);}}>{t('adminInbox')} {data?.stats.unread? <span className="admin-unread">{data.stats.unread}</span>:null}</button>
  </div>
  <div className={'admin-content '+(tab==='chat'?'admin-inbox':'')}>
   <section className="admin-list" aria-label={t(tab==='students'?'adminStudents':'adminInbox')}>
    <div className="admin-list-tools"><label><span className="sr-only">{t('adminSearch')}</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('adminSearch')}/></label><button className="secondary" type="button" onClick={refreshed} aria-label={t('adminRefresh')}>↻</button></div>
    {error&&<p className="support-error">{t('chatConnectionError')}</p>}
    {!data&&!error&&<p className="support-empty">{t('chatLoading')}</p>}
    {data?.students.length===0&&<p className="support-empty">{t(tab==='students'?'adminNoStudents':'adminNoChats')}</p>}
    {tab==='students'&&data&&data.students.length>0&&<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>{t('adminName')}</th><th>{t('adminEmail')}</th><th>{t('adminJoined')}</th><th>{t('adminInbox')}</th></tr></thead><tbody>{data.students.map(person=><tr key={person.id}><td>{person.name}</td><td>{person.email}</td><td>{date(person.createdAt)}</td><td><button type="button" className="text-button" onClick={()=>select(person)}>{t('chatSupport')}{person.unread>0?' ('+person.unread+')':''}</button></td></tr>)}</tbody></table></div>}
    {tab==='chat'&&data?.students.map(person=><button type="button" key={person.id} className={'admin-person '+(selected?.id===person.id?'selected':'')} onClick={()=>select(person)}><span className="admin-person-avatar">{person.name.slice(0,1).toUpperCase()}</span><span className="admin-person-text"><strong>{person.name}</strong><small>{person.email}</small><span>{person.lastMessage||t('chatNoMessages')}</span></span>{person.unread>0&&<span className="admin-unread">{person.unread}</span>}</button>)}
    {data&&data.total>data.pageSize&&<div className="admin-pages"><button className="secondary" disabled={offset===0} onClick={()=>setOffset(Math.max(0,offset-data.pageSize))}>‹</button><span>{offset+1}–{Math.min(offset+data.pageSize,data.total)} / {data.total}</span><button className="secondary" disabled={offset+data.pageSize>=data.total} onClick={()=>setOffset(offset+data.pageSize)}>›</button></div>}
   </section>
   {tab==='chat'&&<section className="admin-conversation">
    {selected?<><header><div><h2>{selected.name}</h2><small>{selected.email}</small></div><button className="secondary" onClick={()=>setSelected(null)} type="button">{t('close')}</button></header><ChatThread key={selected.id} path={'admin/conversations/'+selected.id} readPath={'admin/conversations/'+selected.id+'/read'} actor="admin" onRead={refreshed} onChange={refreshed}/></>:<div className="support-empty"><span aria-hidden="true">💬</span><p>{t('adminChooseChat')}</p></div>}
   </section>}
  </div>
 </main>;
}
