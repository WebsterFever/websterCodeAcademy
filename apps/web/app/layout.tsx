import type {Metadata} from 'next';
import './globals.css';
import Header from '@/components/Header';
import LocaleProvider from '@/components/LocaleProvider';
import {readUI} from '@/lib/i18n-server';

export async function generateMetadata():Promise<Metadata>{
    const {t,locale}=await readUI();
    return {title:{default:'Java Fullstack Developer | '+t('heroTitle1')+' '+t('heroTitle2'),template:'%s | Java Fullstack Developer'},description:t('heroDescription'),openGraph:{locale,title:'Java Fullstack Developer',description:t('heroDescription')}};
}
export default async function RootLayout({children}:{children:React.ReactNode}){
    const {locale,messages}=await readUI();
    return <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
        <head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('academy-theme')==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}"}} /></head>
        <body><LocaleProvider locale={locale} messages={messages}><Header/>{children}</LocaleProvider></body>
    </html>;
}
