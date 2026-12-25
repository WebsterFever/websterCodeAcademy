import type {Metadata} from 'next';
import './globals.css';
import Header from '@/components/Header';
export const metadata:Metadata={title:{default:'Java to Junior | Full-Stack Java from Zero to Junior',template:'%s | Java to Junior'},description:'Begin your Java development path with 15 Core Java modules, hands-on projects, a real Java 21 compiler and an interactive project IDE.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('academy-theme')==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}"}} /></head><body><Header/>{children}</body></html>;}
