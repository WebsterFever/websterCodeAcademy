import Link from 'next/link';
import type {Metadata} from 'next';
import {requireSession} from '@/lib/session';
import {lessons,modules} from '@/lib/course';

function ModuleGrid({items}:{items:typeof modules}){
  return <div className="roadmap-grid">{items.map(m=><article className="roadmap-card" key={m.name}><h2>{m.name}</h2><p>{m.lessons.length} lessons</p>{m.lessons.map(l=><Link key={l.id} href={'/learn/'+l.id}>{l.title}<span>→</span></Link>)}</article>)}</div>;
}

export const dynamic='force-dynamic';
export const metadata:Metadata={robots:{index:false,follow:false}};

export default async function Courses(){
  await requireSession('/courses');
  return <main className="section courses-page">
    <span className="eyebrow">JAVA LEARNING PATH</span>
    <h1>Java foundations · 15 modules</h1>
    <p className="muted-text">{lessons.length} hands-on lessons in the original JavaPro course order. Read each explanation, run its example, and complete the challenge in the built-in Java editor.</p>
    <ModuleGrid items={modules}/>
  </main>;
}
