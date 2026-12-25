'use client';
import Link from 'next/link';import {useEffect,useState} from 'react';import {request} from '@/lib/client';import ThemeToggle from '@/components/ThemeToggle';
export default function Header(){const [user,setUser]=useState<{name:string}|null>(null);
 useEffect(()=>{request('auth/me').then(setUser).catch(()=>setUser(null));},[]);
 async function logout(){try{await request('auth/logout','POST',{});}finally{location.href='/';}}
 return <><header className="header"><Link href="/" className="brand"><span className="logo">&lt;/&gt;</span><span>Webster<span className="brand-sub">CODE ACADEMY</span></span></Link><nav aria-label="Main navigation"><Link href="/courses">Courses</Link><Link href="/learn/hello-java">Java roadmap</Link><Link href="/learn/hello-java#practice">Practice IDE</Link></nav><div className="header-actions"><ThemeToggle/>{user?<><span className="user-name">{user.name}</span><button onClick={logout} className="secondary">Sign out</button></>:<Link className="primary small" href="/login">Sign in</Link>}</div></header><div className="languages"><span className="language active">☕ JAVA</span><span>PYTHON <small>SOON</small></span><span>JAVASCRIPT <small>SOON</small></span><span>TYPESCRIPT <small>SOON</small></span><span>SQL <small>SOON</small></span><span>C# <small>SOON</small></span></div></>;
}
