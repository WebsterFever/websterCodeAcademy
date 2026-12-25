import Link from 'next/link';
import {lessons,modules} from '@/lib/course';
import BrandMark from '@/components/BrandMark';

const stages=[
 {number:'01',range:'MODULES 01–06',title:'Java fundamentals',summary:'Build confidence with your first program, variables, decisions, loops, arrays and matrices.',modules:modules.slice(0,6)},
 {number:'02',range:'MODULES 07–11',title:'Object-oriented Java',summary:'Write separate classes, model objects, and understand encapsulation, inheritance, abstraction, interfaces and polymorphism.',modules:modules.slice(6,11)},
 {number:'03',range:'MODULES 12–15',title:'Core Java projects',summary:'Work with collections, streams, exceptions and reflection, the building blocks of real Java applications.',modules:modules.slice(11,15)},
];

function Icon({type}:{type:'book'|'project'|'terminal'}){
 return <svg aria-hidden="true" viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  {type==='book'?<><path d="M4 4h5a3 3 0 0 1 3 3v14a4 4 0 0 0-3-2H4zM20 4h-5a3 3 0 0 0-3 3v14a4 4 0 0 1 3-2h5z"/></>:type==='project'?<><rect x="4" y="3" width="7" height="7" rx="1.5"/><rect x="13" y="14" width="7" height="7" rx="1.5"/><path d="M8 10v7h5m3-7V6h-5"/></>:<><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/></>}
 </svg>;
}

function ProjectPreview(){
 return <div className="landing-project" aria-label="Preview of Java project workspace">
  <div className="landing-project-top"><div className="landing-window-dots"><i/><i/><i/></div><strong>OOP project</strong><span className="landing-runtime"><i/> JAVA 21</span></div>
  <div className="landing-project-workspace">
   <div className="landing-preview-explorer">
    <span>PROJECT FILES</span>
    {['Main.java','Person.java','PersonExample.java','BankAccount.java','BankAccountExample.java','DateUtil.java'].map((file,i)=><div key={file} className={i===0?'preview-active':''}><b>J</b><span>{file}</span></div>)}
   </div>
   <div className="landing-preview-code">
    <div className="landing-file-label"><span/>Main.java</div>
    <pre aria-label="Java Main class example"><code><span className="preview-keyword">public class</span> <span className="preview-type">Main</span> {'{'}{'\n'}{'\n'}{'  '}<span className="preview-keyword">public static void</span> main({'\n'}{'      '}String[] args) {'{'}{'\n'}{'    '}<span className="preview-type">PersonExample</span>.run();{'\n'}{'  }'}{'\n'}{'}'}</code></pre>
   </div>
  </div>
  <div className="landing-project-console"><div><span>TERMINAL / OUTPUT</span><span className="landing-success">✓ SUCCESS</span></div><code>Maya, 25<br/>I am eating.</code></div>
  <div className="landing-project-bottom"><span>Module 07 · Introduction to OOP</span><Link href="/learn/jp-objects">Open example ↗</Link></div>
 </div>;
}

export default function Home(){
 const multiFileProjects=lessons.filter(l=>l.example.length>1).length;
 return <main className="landing-page">
  <section className="landing-hero">
   <div className="landing-hero-inner">
    <div className="landing-hero-copy">
     <span className="landing-kicker"><i/> YOUR JAVA DEVELOPMENT JOURNEY</span>
     <h1>Full-Stack Java.<br/><span>From zero to junior.</span></h1>
     <p>Learn Java with real code, guided projects, and an interactive IDE in your browser. Build a strong foundation, one lesson at a time.</p>
     <div className="landing-hero-actions">
      <Link href="/learn/hello-java" className="landing-primary">Start learning Java <span aria-hidden="true">→</span></Link>
      <Link href="/courses" className="landing-secondary">View curriculum</Link>
     </div>
     <div className="landing-hero-note"><span>✓ Beginner-friendly</span><span>✓ Real Java compiler</span><span>✓ Learn at your pace</span></div>
    </div>
    <div className="landing-preview"><div className="landing-preview-tag"><span/> LEARN BY BUILDING</div><ProjectPreview/></div>
   </div>
   <div className="landing-hero-bottom"><span>START HERE</span><span>CORE JAVA · THE FIRST STAGE OF YOUR FULL-STACK PATH</span></div>
  </section>

  <section className="landing-stats" aria-label="Course statistics">
   <div><strong>{modules.length}</strong><span>Structured modules</span></div>
   <div><strong>{lessons.length}</strong><span>Hands-on lessons</span></div>
   <div><strong>{multiFileProjects}</strong><span>Multi-file examples</span></div>
   <div><strong>Java 21</strong><span>Real code execution</span></div>
  </section>

  <section className="landing-section landing-curriculum" id="curriculum">
   <div className="landing-section-heading">
    <div><span className="landing-label">YOUR LEARNING PATH</span><h2>Start with Core Java.</h2><p>Follow the curriculum in order, from your first Java class to advanced language concepts.</p></div>
    <span className="landing-available"><i/> AVAILABLE NOW</span>
   </div>
   <div className="landing-stage-grid">{stages.map(stage=><article className="landing-stage" key={stage.number}>
     <div className="stage-top"><span className="stage-number">{stage.number}</span><span className="stage-range">{stage.range}</span></div>
     <h3>{stage.title}</h3><p>{stage.summary}</p>
     <ul className="stage-module-list">{stage.modules.map(module=><li key={module.name}><Link href={'/learn/'+module.lessons[0].id}><span className="stage-module-number">{module.name.slice(0,2)}</span><span>{module.name.slice(5)}</span><span className="stage-arrow">→</span></Link></li>)}</ul>
     <Link className="stage-link" href={'/learn/'+stage.modules[0].lessons[0].id}>Start this stage <span aria-hidden="true">→</span></Link>
   </article>)}</div>
   <div className="landing-curriculum-end"><p><strong>Core Java is available today.</strong> The full-stack learning path will grow as new modules are ready.</p><Link href="/courses" className="secondary">Explore all {lessons.length} lessons →</Link></div>
  </section>

  <section className="landing-method">
   <div className="landing-section landing-method-inner">
    <div className="landing-section-heading"><div><span className="landing-label">A DIFFERENT WAY TO LEARN</span><h2>Study like a developer.</h2><p>Don't just watch code. Understand it, change it, run it and see what happens.</p></div></div>
    <div className="landing-features">
     <article><span className="landing-feature-icon"><Icon type="book"/></span><h3>Understand the concept</h3><p>Plain-English explanations with colorful Java source code and examples that connect concepts to practice.</p></article>
     <article><span className="landing-feature-icon"><Icon type="project"/></span><h3>Explore real projects</h3><p>Open Java files in an IDE-style project explorer. Read classes, copy code and expand the viewer to study the details.</p></article>
     <article><span className="landing-feature-icon"><Icon type="terminal"/></span><h3>Run, debug and improve</h3><p>Write and compile Java in your browser, compare your output with the challenge, and save your progress when signed in.</p></article>
    </div>
   </div>
  </section>

  <section className="landing-section landing-final-section">
   <div className="landing-final"><div><span className="landing-kicker"><i/> YOUR FIRST STEP</span><h2>Every developer starts<br/>with a first line of code.</h2><p>Open Module 01 and write your first Java program today.</p></div><Link href="/learn/hello-java" className="landing-primary">Start Module 01 <span aria-hidden="true">→</span></Link></div>
  </section>
  <footer className="landing-footer">
   <div><Link href="/" className="brand jtj-brand"><BrandMark/><span>Java<span className="brand-to"> to </span>Junior</span></Link><p>A guided path to Java development.</p></div>
   <nav aria-label="Footer navigation"><Link href="/courses">Curriculum</Link><Link href="/learn/hello-java#practice">Practice IDE</Link><Link href="/login">Sign in</Link></nav>
  </footer>
 </main>;
}
