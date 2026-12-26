'use client';
import {useRef,useState} from 'react';
import {useLocale} from './LocaleProvider';
import type {MessageKey} from '@/lib/i18n';

type IconType='bag'|'cart'|'search'|'heart'|'arrow'|'box'|'chart'|'check';
function Icon({type,size=16}:{type:IconType;size?:number}){
 const paths:Record<IconType,React.ReactNode>={
  bag:<path d="M5 9h14l1 12H4L5 9Zm4 0V6a3 3 0 0 1 6 0v3"/>,
  cart:<><path d="M3 4h3l3 11h10l2-7H7"/><circle cx="10" cy="19" r="1"/><circle cx="18" cy="19" r="1"/></>,
  search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  heart:<path d="M12 20 4.5 12.5a5 5 0 0 1 7.5-6.5 5 5 0 0 1 7.5 6.5Z"/>,
  arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,
  box:<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm-9 5 9 5 9-5m-9 5v9"/>,
  chart:<><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 16v-4m5 4V8m5 8v-6"/></>,
  check:<path d="m5 12 4 4L19 6"/>,
 };
 return <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>;
}
const products:{id:number;name:MessageKey;price:string}[]=[
 {id:0,name:'galleryBackpack',price:'$59.00'},{id:1,name:'galleryHeadphones',price:'$89.00'},{id:2,name:'gallerySneakers',price:'$79.00'},{id:3,name:'galleryAccessories',price:'$32.00'}
];
function ProductPhoto({id,label,className=''}:{id:number;label:string;className?:string}){
 return <div role="img" aria-label={label} className={'commerce-product-photo commerce-photo-'+id+' '+className}/>;
}
export default function CommerceGallery(){
 const {t}=useLocale();
 const track=useRef<HTMLDivElement>(null);
 const [index,setIndex]=useState(0);
 const titles=['galleryStorefront','galleryCart','projectAdmin'] as const;
 const subtitle=['galleryStorefrontDescription','galleryCartDescription','galleryAdminDescription'] as const;
 function go(next:number){
  const el=track.current;if(!el)return;
  const target=(next+titles.length)%titles.length;
  setIndex(target);
  el.scrollTo({left:target*el.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 function scroll(){
  const el=track.current;if(el&&el.clientWidth)setIndex(Math.max(0,Math.min(titles.length-1,Math.round(el.scrollLeft/el.clientWidth))));
 }
 const storeHeader=<div className="commerce-shop-head"><strong><span className="commerce-logo"><Icon type="bag" size={15}/></span> NORTHLINE<span className="commerce-logo-dot">.</span></strong><span className="commerce-shop-nav">{t('projectCatalog')}</span><span className="commerce-shop-tools"><Icon type="search" size={14}/><Icon type="cart" size={16}/><b>2</b></span></div>;
 return <figure className="capstone-preview commerce-gallery" aria-label={t('capstonePreviewLabel')}>
  <div className="capstone-frame commerce-frame">
   <div className="capstone-frame-top"><span className="landing-window-dots"><i/><i/><i/></span><span>commerce.app</span><span className="capstone-preview-pill">{t('plannedPreview')}</span></div>
   <div className="commerce-gallery-track" ref={track} onScroll={scroll} tabIndex={0} aria-label={t('gallerySwipe')} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1));}}}>
    <section className="commerce-slide" aria-hidden={index!==0}>
     {storeHeader}
     <div className="commerce-shop-body">
      <div className="commerce-store-hero">
       <div className="commerce-hero-text"><small>{t('galleryCollection')}</small><strong>{t('galleryEssentials')}</strong><span className="commerce-demo-button">{t('galleryExplore')} <Icon type="arrow" size={11}/></span></div>
       <ProductPhoto id={0} label={t('galleryBackpack')} className="commerce-hero-image"/>
      </div>
      <div className="commerce-featured"><strong>{t('galleryFeatured')}</strong><span>{t('galleryAllProducts')} →</span></div>
      <div className="commerce-product-grid">
       {products.slice(0,3).map(product=><article className="commerce-product" key={product.id}><ProductPhoto id={product.id} label={t(product.name)}/><span className="commerce-product-name">{t(product.name)}</span><div className="commerce-product-price"><strong>{product.price}</strong><span className="commerce-mini-cart"><Icon type="cart" size={13}/></span></div></article>)}
      </div>
      <div className="commerce-shop-note"><Icon type="check" size={12}/> {t('galleryCatalogDemo')}</div>
     </div>
    </section>
    <section className="commerce-slide" aria-hidden={index!==1}>
     {storeHeader}
     <div className="commerce-shop-body">
      <div className="commerce-detail-path">{t('projectCatalog')} / {t('galleryHeadphones')}</div>
      <div className="commerce-product-detail">
       <ProductPhoto id={1} label={t('galleryHeadphones')} className="commerce-detail-photo"/>
       <div><small>{t('galleryInStock')}</small><h3>{t('galleryHeadphones')}</h3><strong>$89.00</strong><p>{t('galleryHeadphoneCopy')}</p><span className="commerce-demo-button commerce-detail-button"><Icon type="cart" size={13}/>{t('galleryAddCart')}</span></div>
      </div>
      <div className="commerce-cart-preview"><div className="commerce-cart-header"><strong><Icon type="cart" size={14}/> {t('galleryCart')}</strong><span>2 {t('galleryItems')}</span></div>
       <div className="commerce-cart-line"><ProductPhoto id={1} label={t('galleryHeadphones')}/><span>{t('galleryHeadphones')}<small>1 × $89.00</small></span><strong>$89.00</strong></div>
       <div className="commerce-cart-line"><ProductPhoto id={3} label={t('galleryAccessories')}/><span>{t('galleryAccessories')}<small>1 × $32.00</small></span><strong>$32.00</strong></div>
       <div className="commerce-cart-total"><span>{t('galleryTotal')}</span><strong>$121.00</strong><span className="commerce-demo-button">{t('galleryCheckout')} <Icon type="arrow" size={11}/></span></div>
      </div>
     </div>
    </section>
    <section className="commerce-slide commerce-admin-slide" aria-hidden={index!==2}>
     <div className="commerce-admin-head"><strong><span className="commerce-logo"><Icon type="chart" size={15}/></span> NORTHLINE<span className="commerce-logo-dot">.</span></strong><span>{t('galleryAdminPanel')}</span><span className="commerce-avatar">A</span></div>
     <div className="commerce-admin-body">
      <div className="commerce-admin-title"><div><small>{t('galleryDemoData')}</small><h3>{t('projectAdmin')}</h3></div><span>{t('galleryLast7Days')}</span></div>
      <div className="commerce-admin-kpis">
       <div><span>{t('galleryRevenue')}</span><strong>$2,840</strong><small>+12.4%</small></div>
       <div><span>{t('projectOrders')}</span><strong>48</strong><small>+8.2%</small></div>
       <div><span>{t('projectCatalog')}</span><strong>124</strong><small>{t('galleryActive')}</small></div>
      </div>
      <div className="commerce-sales-chart"><div><strong>{t('gallerySales')}</strong><span>{t('galleryLast7Days')}</span></div><div className="commerce-chart-bars" aria-hidden="true">{[37,62,47,71,53,86,96].map((h,i)=><i style={{height:h+'%'}} key={i}/>)}</div></div>
      <div className="commerce-recent-orders"><strong>{t('galleryRecentOrders')}</strong><div className="commerce-order-label"><span>{t('projectOrders')}</span><span>{t('galleryStatus')}</span><span>{t('galleryTotal')}</span></div>
       {([['#1028','galleryCompleted','$121.00'],['#1027','galleryProcessing','$79.00'],['#1026','galleryCompleted','$59.00']] as const).map(([id,status,price])=><div className="commerce-order-row" key={id}><span>{id}</span><span className={status==='galleryCompleted'?'commerce-order-success':'commerce-order-pending'}>{t(status)}</span><strong>{price}</strong></div>)}
      </div>
     </div>
    </section>
   </div>
   <div className="commerce-gallery-controls">
    <button type="button" className="commerce-gallery-arrow" onClick={()=>go(index-1)} aria-label={t('galleryPrevious')}>‹</button>
    <div className="commerce-gallery-caption" aria-live="polite"><strong>{t(titles[index])}</strong><span>{t(subtitle[index])}</span><div className="commerce-gallery-dots">{titles.map((title,i)=><button key={title} type="button" aria-label={t(title)} aria-current={index===i?'true':undefined} onClick={()=>go(i)} className={index===i?'active':''}/>)}</div></div>
    <button type="button" className="commerce-gallery-arrow" onClick={()=>go(index+1)} aria-label={t('galleryNext')}>›</button>
   </div>
   <div className="capstone-frame-footer"><span><i/> Spring Boot API</span><span>Angular</span><span>PostgreSQL</span></div>
  </div>
  <figcaption>{t('gallerySwipe')} · {t('capstonePreviewCaption')}</figcaption>
 </figure>;
}
