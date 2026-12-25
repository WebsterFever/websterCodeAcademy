import type {Metadata} from 'next';
import './globals.css';
import Header from '@/components/Header';
export const metadata:Metadata={title:'Webster Code Academy | Learn. Build. Become.',description:'Interactive programming courses, real Java coding exercises and your own learning journey.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('academy-theme')==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}"}} /></head><body><Header/>{children}</body></html>;}
