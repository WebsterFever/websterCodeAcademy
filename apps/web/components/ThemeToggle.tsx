'use client';
import {useLocale} from './LocaleProvider';
import {useAcademyTheme} from '@/lib/theme';

export default function ThemeToggle(){
    const {t}=useLocale();
    const {theme,toggleTheme}=useAcademyTheme();
    const dark=theme==='dark';
    return <button className="theme-toggle" type="button" aria-label={dark?t('switchLight'):t('switchDark')} title={dark?t('light'):t('dark')} aria-pressed={dark} onClick={toggleTheme}>
        {dark?
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>:
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 15.3A9 9 0 0 1 8.7 4 9 9 0 1 0 20 15.3Z"/></svg>}
        <span>{dark?t('light'):t('dark')}</span>
    </button>;
}
