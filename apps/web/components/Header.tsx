'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import {request} from '@/lib/client';
import ThemeToggle from '@/components/ThemeToggle';
import BrandMark from '@/components/BrandMark';
import LanguageSelector from '@/components/LanguageSelector';
import {useLocale} from '@/components/LocaleProvider';

export default function Header(){
 const [user,setUser]=useState<{name:string;isAdmin?:boolean}|null>(null);
 const pathname=usePathname();
 const {t}=useLocale();
 useEffect(()=>{request('auth/me').then(setUser).catch(()=>setUser(null));},[]);
 async function logout(){try{await request('auth/logout','POST',{});}finally{location.href='/';}}
 return <>
  <header className="header">
   <Link href="/" className="brand jtj-brand" aria-label="Java Fullstack Developer">
    <BrandMark/><span className="brand-name">Java Fullstack<span className="brand-sub">{t('brandSubtitle')}</span></span>
   </Link>
   <nav aria-label="Main navigation">
    <Link href="/courses" prefetch={false}>{t('headerCurriculum')}</Link>
    <Link href="/learn" prefetch={false}>{t('headerLearn')}</Link>
    <Link href={pathname.startsWith("/learn/")?pathname+"#practice":"/learn"} prefetch={false}>{t('headerPractice')}</Link>
   </nav>
   <div className="header-actions"><LanguageSelector/><ThemeToggle/>{user?<>{user.isAdmin&&<Link className="secondary admin-header-link" href="/admin" prefetch={false}>{t('adminDashboard')}</Link>}<span className="user-name">{user.name}</span><button onClick={logout} className="secondary">{t('signOut')}</button></>:<Link className="primary small" href="/login">{t('signIn')}</Link>}</div>
  </header>
  {pathname!=='/'&&<div className="languages"><span className="language active">☕ JAVA</span></div>}
 </>;
}
