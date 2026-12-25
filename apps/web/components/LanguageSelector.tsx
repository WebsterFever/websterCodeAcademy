'use client';
import {useEffect,useState,useTransition} from 'react';
import {useRouter} from 'next/navigation';
import {LOCALE_COOKIE,localeOptions,validLocale} from '@/lib/i18n';
import {useLocale} from './LocaleProvider';

export default function LanguageSelector(){
    const router=useRouter();
    const {locale,t}=useLocale();
    const [selected,setSelected]=useState(locale);
    const [pending,startTransition]=useTransition();
    useEffect(()=>{setSelected(locale);},[locale]);
    return <label className="language-picker" title={t('language')}>
        <span aria-hidden="true" className="language-globe"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-2.5 2.6-4 5.6-4 9s1.5 6.4 4 9c2.5-2.6 4-5.6 4-9s-1.5-6.4-4-9z"/></svg></span>
        <span className="language-short" aria-hidden="true">{selected.toUpperCase()} <svg viewBox="0 0 16 16" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none"><path d="m4 6 4 4 4-4"/></svg></span>
        <select aria-label={t('language')} value={selected} disabled={pending} onChange={e=>{
            const value=e.target.value;
            if(!validLocale(value))return;
            setSelected(value);
            document.cookie=LOCALE_COOKIE+'='+value+'; Path=/; Max-Age=31536000; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');
            startTransition(()=>router.refresh());
        }}>
            {localeOptions.map(option=><option key={option.code} value={option.code}>{option.code.toUpperCase()} · {option.label}</option>)}
        </select>
    </label>;
}
