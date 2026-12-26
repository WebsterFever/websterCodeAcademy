import Link from 'next/link';
import {lessons,modules} from '@/lib/course';
import BrandMark from '@/components/BrandMark';
import {readUI} from '@/lib/i18n-server';
import {hasValidSession} from '@/lib/session';
import type {MessageKey,Translate} from '@/lib/i18n';
import {expandedExamplesFor} from '@/lib/expanded-course';

type IconName='book'|'terminal'|'audio'|'spark'|'chat'|'language'|'cart'|'server'|'layout'|'box'|'bag'|'chart';
function Icon({type,size=24}:{type:IconName;size?:number}){
 const paths:Record<IconName,React.ReactNode>={
  book:<><path d="M4 4h5a3 3 0 0 1 3 3v14a4 4 0 0 0-3-2H4zM20 4h-5a3 3 0 0 0-3 3v14a4 4 0 0 1 3-2h5z"/></>,
  terminal:<><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/></>,
  audio:<><path d="M4 13v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/></>,
  spark:<><path d="M12 3 14.9 9.1 21 12l-6.1 2.9L12 21l-2.9-6.1L3 12l6.1-2.9zM19 3v4m-2-2h4"/></>,
  chat:<><path d="M20 12a8 8 0 0 1-8 8H4l2.5-4A8 8 0 1 1 20 12Z"/><path d="M9 11h6m-6 3h4"/></>,
  language:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18Z"/></>,
  cart:<><path d="M3 4h3l3 11h10l2-7H7M10 19h.01M18 19h.01" strokeWidth="2.2"/><circle cx="10" cy="19" r="1"/><circle cx="18" cy="19" r="1"/></>,
  server:<><rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6m-6 10h6"/></>,
  layout:<><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></>,
  box:<><path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm-9 5 9 5 9-5m-9 5v9"/></>,
  bag:<><path d="M5 9h14l1 12H4L5 9Zm4 0V6a3 3 0 0 1 6 0v3"/></>,
  chart:<><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 16v-4m5 4V8m5 8v-6"/></>,
 };
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

function CapstonePreview({t}:{t:Translate}){
 return <figure className="capstone-preview" aria-label={t('capstonePreviewLabel')}>
  <div className="capstone-frame">
   <div className="capstone-frame-top"><span className="landing-window-dots"><i/><i/><i/></span><span>commerce.app</span><span className="capstone-preview-pill">{t('plannedPreview')}</span></div>
   <div className="store-demo">
    <div className="store-demo-header"><strong><Icon type="bag" size={18}/> MODERN <span>STORE</span></strong><span><Icon type="cart" size={19}/></span></div>
    <div className="store-demo-hero"><div><small>{t('projectCustomer')}</small><strong>{t('projectCatalog')}</strong><span>{t('projectBrowse')}</span></div><div className="store-demo-package"><Icon type="box" size={44}/></div></div>
    <div className="store-demo-products">
     {(['box','bag','box'] as const).map((icon,i)=><div className={'store-demo-card product-'+i} key={i}><div className="store-demo-item"><Icon type={icon} size={30}/></div><span>{t('projectProduct')} {i+1}</span><div className="store-demo-card-bottom"><i/><span><Icon type="cart" size={12}/></span></div></div>)}
    </div>
   </div>
   <div className="store-admin">
    <div className="store-admin-icon"><Icon type="chart" size={22}/></div>
    <div className="store-admin-copy"><strong>{t('projectAdmin')}</strong><span>{t('projectInventory')} · {t('projectOrders')}</span></div>
    <div className="store-admin-chart" aria-hidden="true">{[38,63,49,88,65,98].map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div>
   </div>
   <div className="capstone-frame-footer"><span><i/> Spring Boot API</span><span>Angular</span><span>PostgreSQL</span></div>
  </div>
  <figcaption>{t('capstonePreviewCaption')}</figcaption>
 </figure>;
}
const fundamentalsGroups=[
 {range:'01–06',title:'fundamentalsBasics',summary:'stage1Summary'},
 {range:'07–11',title:'stage2Title',summary:'stage2Summary'},
 {range:'12–15',title:'fundamentalsCollections',summary:'stage3Summary'},
] as const;
const features:{icon:IconName,title:MessageKey,desc:MessageKey}[]=[
 {icon:'terminal',title:'featureLiveIDE',desc:'featureLiveIDEDesc'},
 {icon:'audio',title:'featureTeacherAudio',desc:'featureTeacherAudioDesc'},
 {icon:'spark',title:'featureAITutor',desc:'featureAITutorDesc'},
 {icon:'book',title:'featureUnderstand',desc:'featureUnderstandDesc'},
 {icon:'chat',title:'featureHuman',desc:'featureHumanDesc'},
 {icon:'language',title:'featureLanguages',desc:'featureLanguagesDesc'},
];
export default async function Home(){
 const {t}=await readUI();
 const signedIn=await hasValidSession();
 const joinHref=signedIn?'/learn':'/login?mode=signup&next=%2Flearn';
 const joinLabel=signedIn?t('continueLearning'):t('joinCourse');
 const examples=lessons.reduce((count,lesson)=>count+expandedExamplesFor(lesson.id).length,0);
 const stats=[{value:modules.length,label:'structuredModules'},{value:lessons.length,label:'handsOnLessons'},{value:examples,label:'runnableExamples'},{value:6,label:'supportedLanguages'}] as const;
 return <main className="landing-page commercial-landing">
  <section className="landing-hero">
   <div className="landing-hero-inner">
    <div className="landing-hero-copy">
     <span className="landing-kicker"><i/> {t('fullstackKicker')}</span>
     <h1 className="landing-headline"><span className="headline-main">{t('heroTitle1')}</span> <span className="headline-accent">{t('heroTitle2')}</span></h1>
     <p className="outcome-statement">{t('heroOutcome')}</p>
     <p>{t('heroDescription')}</p>
     <div className="landing-stack" aria-label={t('projectStack')}><span className="stack-java">☕ Java</span><span className="stack-spring"><i/> Spring Boot</span><span className="stack-angular">▲ Angular</span><span className="stack-db">PostgreSQL</span></div>
     <div className="landing-hero-actions">
      <Link href={joinHref} prefetch={false} className="landing-primary">{joinLabel} <span aria-hidden="true">→</span></Link>
      <a href="#curriculum" className="landing-secondary">{t('viewCurriculum')}</a>
     </div>
     <div className="landing-hero-note"><span>✓ {t('beginnerFriendly')}</span><span>✓ {t('realCompiler')}</span><span>✓ {t('teacherAudioShort')}</span></div>
    </div>
    <div className="landing-preview"><div className="landing-preview-tag"><span/> {t('capstoneKicker')}</div><CapstonePreview t={t}/></div>
   </div>
  </section>

  <section className="landing-stats" aria-label={t('courseStatistics')}>{stats.map(stat=><div key={stat.label}><strong>{stat.value}</strong><span>{t(stat.label)}</span></div>)}</section>

  <section className="landing-section landing-curriculum" id="curriculum">
   <div className="landing-section-heading"><div><span className="landing-label">{t('yourLearningPath')}</span><h2>{t('fullstackPathTitle')}</h2><p>{t('fullstackPathDescription')}</p></div></div>
   <div className="fullstack-roadmap">
    <article className="path-stage foundation-stage">
     <div className="path-stage-heading"><span className="stage-number">01</span><span className="landing-available"><i/> {t('availableNow')}</span></div>
     <h3>{t('javaFundamentals')}</h3><p className="path-stage-summary">{t('fundamentalsSummary')}</p>
     <div className="foundation-counts"><span><strong>{modules.length}</strong> {t('structuredModules')}</span><span><strong>{lessons.length}</strong> {t('handsOnLessons')}</span></div>
     <details className="foundation-overview">
      <summary>{t('foundationContents')} <span aria-hidden="true">⌄</span></summary>
      <div>{fundamentalsGroups.map(group=><section key={group.range}><small>{group.range}</small><div><h4>{t(group.title)}</h4><p>{t(group.summary)}</p></div></section>)}</div>
     </details>
     <Link href={joinHref} className="foundation-cta" prefetch={false}>{signedIn?t('openCourse'):t('startLearning')} <span aria-hidden="true">→</span></Link>
    </article>
    <article className="path-stage future-stage practical-stage">
     <div className="path-stage-heading"><span className="stage-number">02</span><span className="planned-badge">{t('comingNext')}</span></div>
     <span className="path-icon spring"><Icon type="terminal"/></span><h3>{t('practicalJuniorJavaTitle')}</h3><p className="path-stage-summary">{t('practicalJuniorJavaSummary')}</p>
     <span className="path-status">{t('contentInDevelopment')}</span>
    </article>
    {([
     {number:'03',title:'roadmapJpaTitle',summary:'roadmapJpaSummary',icon:'server'},
     {number:'04',title:'roadmapSpringTitle',summary:'roadmapSpringSummary',icon:'terminal'},
     {number:'05',title:'roadmapIntroTitle',summary:'roadmapIntroSummary',icon:'book'},
     {number:'06',title:'roadmapErdTitle',summary:'roadmapErdSummary',icon:'layout'},
     {number:'07',title:'roadmapBackendProjectTitle',summary:'roadmapBackendProjectSummary',icon:'terminal'},
     {number:'08',title:'roadmapJpaMappingTitle',summary:'roadmapJpaMappingSummary',icon:'box'},
     {number:'09',title:'roadmapRepositoryArchitectureTitle',summary:'roadmapRepositoryArchitectureSummary',icon:'server'},
     {number:'10',title:'roadmapRepositoryAiTitle',summary:'roadmapRepositoryAiSummary',icon:'spark'},
     {number:'11',title:'roadmapServiceAiTitle',summary:'roadmapServiceAiSummary',icon:'spark'},
    ] as const).map(stage=><article className="path-stage future-stage" key={stage.number}>
     <div className="path-stage-heading"><span className="stage-number">{stage.number}</span><span className="planned-badge">{t('comingNext')}</span></div>
     <span className="path-icon spring"><Icon type={stage.icon}/></span><h3>{t(stage.title)}</h3><p className="path-stage-summary">{t(stage.summary)}</p>
     <span className="path-status">{t('contentInDevelopment')}</span>
    </article>)}
    <article className="path-stage future-stage">
     <div className="path-stage-heading"><span className="stage-number">12</span><span className="planned-badge">{t('comingNext')}</span></div>
     <span className="path-icon angular"><Icon type="layout"/></span><h3>Angular</h3><p className="path-stage-summary">{t('angularSummary')}</p>
     <ul className="path-topics"><li>{t('angularTopic1')}</li><li>{t('angularTopic2')}</li><li>{t('angularTopic3')}</li></ul>
     <span className="path-status">{t('contentInDevelopment')}</span>
    </article>
   </div>
   <div className="capstone-band">
    <div className="capstone-band-icon"><Icon type="cart" size={32}/></div>
    <div><span className="landing-label">{t('capstoneKicker')}</span><h3>{t('capstoneTitle')}</h3><p>{t('capstoneDescription')}</p></div>
    <a href="#capstone" className="capstone-jump">{t('seeFinalProject')} →</a>
   </div>
  </section>

  <section className="landing-method">
   <div className="landing-section landing-method-inner">
    <div className="landing-section-heading"><div><span className="landing-label">{t('differentWay')}</span><h2>{t('studyDeveloper')}</h2><p>{t('studyDescription')}</p></div><span className="landing-available"><i/> {t('availableNow')}</span></div>
    <div className="landing-features commercial-features">
     {features.map(feature=><article key={feature.title}><span className="landing-feature-icon"><Icon type={feature.icon}/></span><h3>{t(feature.title)}</h3><p>{t(feature.desc)}</p></article>)}
    </div>
   </div>
  </section>

  <section className="landing-section capstone-details" id="capstone">
   <div className="capstone-details-copy"><span className="landing-label">{t('capstoneKicker')}</span><h2>{t('capstoneTitle')}</h2><p>{t('capstoneDescription')}</p><span className="planned-badge">{t('plannedCapstone')}</span>
   <div className="capstone-skill-grid">
    <article><Icon type="bag"/><h3>{t('projectCatalog')}</h3><p>{t('capstoneCatalogDesc')}</p></article>
    <article><Icon type="cart"/><h3>{t('capstoneCart')}</h3><p>{t('capstoneCartDesc')}</p></article>
    <article><Icon type="server"/><h3>{t('capstoneBackend')}</h3><p>{t('capstoneBackendDesc')}</p></article>
    <article><Icon type="chart"/><h3>{t('projectAdmin')}</h3><p>{t('capstoneAdminDesc')}</p></article>
   </div></div>
   <CapstonePreview t={t}/>
  </section>

  <section className="landing-section landing-final-section" id="join">
   <div className="landing-final membership-final"><div><span className="landing-kicker"><i/> {t('earlyAccess')}</span><h2>{t('joinHeadline')}</h2><p>{t('joinDescription')}</p></div><div className="membership-offer"><span>{t('plannedMembership')}</span><strong>CA$25<span> / {t('perMonth')}</span></strong><small>{t('noBillingYet')}</small><Link href={joinHref} prefetch={false} className="landing-primary">{joinLabel} <span aria-hidden="true">→</span></Link></div></div>
  </section>
  <footer className="landing-footer">
   <div><Link href="/" className="brand jtj-brand" aria-label="Java Fullstack Developer"><BrandMark/><span className="brand-name">Java Fullstack<span className="brand-sub">{t('brandSubtitle')}</span></span></Link><p>{t('footerTagline')}</p></div>
   <nav aria-label={t('footerNavigation')}><a href="#curriculum">{t('headerCurriculum')}</a><a href="#capstone">{t('seeFinalProject')}</a><Link href="/login">{t('signIn')}</Link></nav>
  </footer>
 </main>;
}
