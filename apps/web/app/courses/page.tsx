import Link from 'next/link';
import {foundationLessons,foundationModules,additionalModules} from '@/lib/course';

function ModuleGrid({modules}:{modules:typeof foundationModules}){
  return <div className="roadmap-grid">{modules.map(m=><article className="roadmap-card" key={m.name}><h2>{m.name}</h2><p>{m.lessons.length} lessons</p>{m.lessons.map(l=><Link key={l.id} href={'/learn/'+l.id}>{l.title}<span>→</span></Link>)}</article>)}</div>;
}

export default function Courses(){
  return <main className="section courses-page">
    <span className="eyebrow">JAVA LEARNING PATH</span>
    <h1>Java foundations · 15 modules</h1>
    <p className="muted-text">{foundationLessons.length} hands-on lessons in the original JavaPro course order. Read each explanation, run its example, and complete the challenge in the built-in Java editor.</p>
    <ModuleGrid modules={foundationModules}/>
    <section className="additional-courses">
      <span className="eyebrow">CONTINUE AFTER MODULE 15</span>
      <h2>Additional practice & backend engineering</h2>
      <p className="muted-text">Extra exercises, real-world project labs, concurrency, Spring Boot, databases and testing.</p>
      <ModuleGrid modules={additionalModules}/>
    </section>
  </main>;
}
