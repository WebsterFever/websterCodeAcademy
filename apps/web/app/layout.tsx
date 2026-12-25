import type {Metadata} from 'next';
import './globals.css';
import Header from '@/components/Header';
export const metadata:Metadata={title:'Webster Code Academy | Learn. Build. Become.',description:'Interactive programming courses, real Java coding exercises and your own learning journey.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" data-scroll-behavior="smooth"><body><Header/>{children}</body></html>;}
