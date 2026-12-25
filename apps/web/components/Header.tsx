'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import {request} from '@/lib/client';
import ThemeToggle from '@/components/ThemeToggle';
import BrandMark from '@/components/BrandMark';

export default function Header(){
 const [user,setUser]=useState<{name:string}|null>(null);
 const pathname=usePathname();
 useEffect(()=>{request('auth/me').then(setUser).catch(()=>setUser(null));},[]);
 async function logout(){try{await request('auth/logout','POST',{});}finally{location.href='/';}}
 return <>
  <header className="header">
   <Link href="/" className="brand jtj-brand" aria-label="Java to Junior home">
    <BrandMark/><span>Java<span className="brand-to"> to </span>Junior<span className="brand-sub">JAVA DEVELOPMENT</span></span>
   </Link>
   <nav aria-label="Main navigation">
    <Link href="/courses" prefetch={false}>Curriculum</Link>
    <Link href="/learn/hello-java" prefetch={false}>Learn Java</Link>
    <Link href="/learn/hello-java#practice" prefetch={false}>Practice IDE</Link>
   </nav>
   <div className="header-actions"><ThemeToggle/>{user?<><span className="user-name">{user.name}</span><button onClick={logout} className="secondary">Sign out</button></>:<Link className="primary small" href="/login">Sign in</Link>}</div>
  </header>
  {pathname!=='/'&&<div className="languages"><span className="language active">☕ JAVA</span></div>}
 </>;
}
