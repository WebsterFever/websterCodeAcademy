'use client';
import {useEffect,useState} from 'react';

export type AcademyTheme = 'light' | 'dark';
const KEY='academy-theme';
const EVENT='academy-theme-change';

function currentTheme(): AcademyTheme {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function useAcademyTheme() {
    const [theme,setTheme]=useState<AcademyTheme>('light');
    useEffect(()=>{
        const sync=()=>setTheme(currentTheme());
        const onStorage=(event:StorageEvent)=>{
            if(event.key===KEY){
                document.documentElement.dataset.theme=event.newValue==='dark'?'dark':'light';
                sync();
            }
        };
        sync();
        window.addEventListener(EVENT,sync);
        window.addEventListener('storage',onStorage);
        return ()=>{
            window.removeEventListener(EVENT,sync);
            window.removeEventListener('storage',onStorage);
        };
    },[]);
    function toggleTheme(){
        const next=currentTheme()==='dark'?'light':'dark';
        document.documentElement.dataset.theme=next;
        setTheme(next);
        try{localStorage.setItem(KEY,next);}catch{}
        window.dispatchEvent(new Event(EVENT));
    }
    return {theme,toggleTheme};
}
