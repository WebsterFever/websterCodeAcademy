import Link from 'next/link';
import {lessons,modules} from '@/lib/course';
import BrandMark from '@/components/BrandMark';
import {readUI} from '@/lib/i18n-server';
import type {Translate} from '@/lib/i18n';

const stages=[
 {number:'01',range:'stage1Range',title:'stage1Title',summary:'stage1Summary',modules:modules.slice(0,6)},
 {number:'02',range:'stage2Range',title:'stage2Title',summary:'stage2Summary',modules:modules.slice(6,11)},
 {number:'03',range:'stage3Range',title:'stage3Title',summary:'stage3Summary',modules:modules.slice(11,15)},
] as const;

function Icon({type}:{type:'book'|'project'|'terminal'}){
 return <svg aria-hidden="true" viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  {type==='book'?<><path d="M4 4h5a3 3 0 0 1 3 3v14a4 4 0 0 0-3-2H4zM20 4h-5a3 3 0 0 0-3 3v14a4 4 0 0 1 3-2h5z"/></>:type==='project'?<><rect x="4" y="3" width="7" height="7" rx="1.5"/><rect x="13" y="14" width="7" height="7" rx="1.5"/><path d="M8 10v7h5m3-7V6h-5"/></>:<><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/></>}
 </svg>;
}

function ProjectPreview({t}:{t:Translate}){
 return <div className="landing-project" aria-label={t('projectPreview')}>
  <div className="landing-project-top"><div className="landing-window-dots"><i/><i/><i/></div><strong>{t('interactiveWorkspace')}</strong><span className="landing-runtime"><i/> JAVA 21</span></div>
  <div className="landing-locked-project">
   <div className="landing-lock-illustration" aria-hidden="true">
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4m-4 4v2"/></svg>
   </div>
   <span className="landing-locked-label">{t('membersOnly')}</span>
   <h2>{t('workspaceWaiting1')}<br/>{t('workspaceWaiting2')}</h2>
   <p>{t('unlockDescription')}</p>
   <Link href="/learn/hello-java" prefetch={false} className="landing-primary landing-unlock">{t('openCourse')} <span aria-hidden="true">→</span></Link>
  </div>
  <div className="landing-project-bottom"><span>{t('moduleLessonCounts',{modules:modules.length,lessons:lessons.length})}</span><span>{t('signInRequired')}</span></div>
 </div>;
}

export default async function Home(){
 const {t}=await readUI();
 const multiFileProjects=lessons.filter(l=>l.example.length>1).length;
 return <main className="landing-page">
  <section className="landing-hero">
   <div className="landing-hero-inner">
    <div className="landing-hero-copy">
     <span className="landing-kicker"><i/> {t('heroKicker')}</span>
     <h1 className="landing-headline"><span className="headline-main">{t('heroTitle1')}</span>{' '}<span className="headline-accent">{t('heroTitle2').replace(' ', '\u00a0')}</span></h1>
     <p>{t('heroDescription')}</p>
     <div className="landing-hero-actions">
      <Link href="/learn/hello-java" prefetch={false} className="landing-primary">{t('startLearning')} <span aria-hidden="true">→</span></Link>
      <Link href="/courses" prefetch={false} className="landing-secondary">{t('viewCurriculum')}</Link>
     </div>
     <div className="landing-hero-note"><span>✓ {t('beginnerFriendly')}</span><span>✓ {t('realCompiler')}</span><span>✓ {t('accountRequired')}</span></div>
    </div>
    <div className="landing-preview"><div className="landing-preview-tag"><span/> {t('learnBuilding')}</div><ProjectPreview t={t}/></div>
   </div>
   <div className="landing-hero-bottom"><span>{t('startHere')}</span><span>{t('corePath')}</span></div>
  </section>

  <section className="landing-stats" aria-label="Course statistics">
   <div><strong>{modules.length}</strong><span>{t('structuredModules')}</span></div>
   <div><strong>{lessons.length}</strong><span>{t('handsOnLessons')}</span></div>
   <div><strong>{multiFileProjects}</strong><span>{t('multiFileExamples')}</span></div>
   <div><strong>Java 21</strong><span>{t('realExecution')}</span></div>
  </section>

  <section className="landing-section landing-curriculum" id="curriculum">
   <div className="landing-section-heading">
    <div><span className="landing-label">{t('yourLearningPath')}</span><h2>{t('coreTitle')}</h2><p>{t('coreDescription')}</p></div>
    <span className="landing-available"><i/> {t('availableNow')}</span>
   </div>
   <div className="landing-stage-grid">{stages.map(stage=><article className="landing-stage" key={stage.number}>
     <div className="stage-top"><span className="stage-number">{stage.number}</span><span className="stage-range">{t(stage.range)}</span></div>
     <h3>{t(stage.title)}</h3><p>{t(stage.summary)}</p>
     <div className="stage-access"><span>{t('moduleCount',{count:stage.modules.length})}</span><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div>
     <Link className="stage-link" href={'/learn/'+stage.modules[0].lessons[0].id} prefetch={false}>{t('openStage')} <span aria-hidden="true">→</span></Link>
   </article>)}</div>
   <div className="landing-curriculum-end"><p><strong>{t('coreAvailable')}</strong> {t('pathGrow')}</p><Link href="/courses" prefetch={false} className="secondary">{t('openAllLessons',{count:lessons.length})} →</Link></div>
  </section>

  <section className="landing-method">
   <div className="landing-section landing-method-inner">
    <div className="landing-section-heading"><div><span className="landing-label">{t('differentWay')}</span><h2>{t('studyDeveloper')}</h2><p>{t('studyDescription')}</p></div></div>
    <div className="landing-features">
     <article><span className="landing-feature-icon"><Icon type="book"/></span><h3>{t('featureUnderstand')}</h3><p>{t('featureUnderstandDesc')}</p></article>
     <article><span className="landing-feature-icon"><Icon type="project"/></span><h3>{t('featureExplore')}</h3><p>{t('featureExploreDesc')}</p></article>
     <article><span className="landing-feature-icon"><Icon type="terminal"/></span><h3>{t('featureRun')}</h3><p>{t('featureRunDesc')}</p></article>
    </div>
   </div>
  </section>

  <section className="landing-section landing-final-section">
   <div className="landing-final"><div><span className="landing-kicker"><i/> {t('yourFirstStep')}</span><h2>{t('finalHeadline1')}<br/>{t('finalHeadline2')}</h2><p>{t('finalDescription')}</p></div><Link href="/learn/hello-java" prefetch={false} className="landing-primary">{t('startModule')} <span aria-hidden="true">→</span></Link></div>
  </section>
  <footer className="landing-footer">
   <div><Link href="/" className="brand jtj-brand" aria-label="Java Fullstack Developer"><BrandMark/><span className="brand-name">Java Fullstack<span className="brand-sub">{t('brandSubtitle')}</span></span></Link><p>{t('footerTagline')}</p></div>
   <nav aria-label="Footer navigation"><Link href="/courses" prefetch={false}>{t('headerCurriculum')}</Link><Link href="/learn/hello-java#practice" prefetch={false}>{t('headerPractice')}</Link><Link href="/login">{t('signIn')}</Link></nav>
  </footer>
 </main>;
}
