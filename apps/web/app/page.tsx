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
 return <div className="landing-project" aria-label="Members-only Java project workspace preview">
  <div className="landing-project-top"><div className="landing-window-dots"><i/><i/><i/></div><strong>Interactive workspace</strong><span className="landing-runtime"><i/> JAVA 21</span></div>
  <div className="landing-locked-project">
   <div className="landing-lock-illustration" aria-hidden="true">
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4m-4 4v2"/></svg>
   </div>
   <span className="landing-locked-label">MEMBERS-ONLY COURSE</span>
   <h2>Your Java workspace<br/>is waiting for you.</h2>
   <p>Sign in to unlock the lessons, project files, real Java compiler and your learning progress.</p>
   <Link href="/learn/hello-java" prefetch={false} className="landing-primary landing-unlock">Open the course <span aria-hidden="true">→</span></Link>
  </div>
  <div className="landing-project-bottom"><span>15 modules · 48 lessons</span><span>Sign-in required</span></div>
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
      <Link href="/learn/hello-java" prefetch={false} className="landing-primary">Start learning Java <span aria-hidden="true">→</span></Link>
      <Link href="/courses" prefetch={false} className="landing-secondary">View curriculum</Link>
     </div>
     <div className="landing-hero-note"><span>✓ Beginner-friendly</span><span>✓ Real Java compiler</span><span>✓ Account required</span></div>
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
    <div><span className="landing-label">YOUR LEARNING PATH</span><h2>Start with Core Java.</h2><p>Get an overview of the learning path. Sign in to access the complete curriculum and project lessons.</p></div>
    <span className="landing-available"><i/> AVAILABLE NOW</span>
   </div>
   <div className="landing-stage-grid">{stages.map(stage=><article className="landing-stage" key={stage.number}>
     <div className="stage-top"><span className="stage-number">{stage.number}</span><span className="stage-range">{stage.range}</span></div>
     <h3>{stage.title}</h3><p>{stage.summary}</p>
     <div className="stage-access"><span>{stage.modules.length} modules</span><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div>
     <Link className="stage-link" href={'/learn/'+stage.modules[0].lessons[0].id} prefetch={false}>Open this stage <span aria-hidden="true">→</span></Link>
   </article>)}</div>
   <div className="landing-curriculum-end"><p><strong>Core Java is available today.</strong> The full-stack learning path will grow as new modules are ready.</p><Link href="/courses" prefetch={false} className="secondary">Open all {lessons.length} lessons →</Link></div>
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
   <div className="landing-final"><div><span className="landing-kicker"><i/> YOUR FIRST STEP</span><h2>Every developer starts<br/>with a first line of code.</h2><p>Sign in or create an account to open Module 01 and write your first Java program.</p></div><Link href="/learn/hello-java" prefetch={false} className="landing-primary">Start Module 01 <span aria-hidden="true">→</span></Link></div>
  </section>
  <footer className="landing-footer">
   <div><Link href="/" className="brand jtj-brand"><BrandMark/><span>Java<span className="brand-to"> to </span>Junior</span></Link><p>A guided path to Java development.</p></div>
   <nav aria-label="Footer navigation"><Link href="/courses" prefetch={false}>Curriculum</Link><Link href="/learn/hello-java#practice" prefetch={false}>Practice IDE</Link><Link href="/login">Sign in</Link></nav>
  </footer>
 </main>;
}
