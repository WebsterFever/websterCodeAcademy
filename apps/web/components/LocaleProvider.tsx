'use client';
import {createContext,useContext,useMemo} from 'react';
import {translator,type Locale,type Messages,type Translate} from '@/lib/i18n';

const LocaleContext=createContext<{locale:Locale;t:Translate}|null>(null);
export default function LocaleProvider({locale,messages,children}:{locale:Locale;messages:Messages;children:React.ReactNode}){
    const value=useMemo(()=>({locale,t:translator(messages)}),[locale,messages]);
    return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
export function useLocale(){
    const value=useContext(LocaleContext);
    if(!value)throw Error('LocaleProvider is required');
    return value;
}
