'use client';
import {useLocale} from './LocaleProvider';

export default function CommentToggle({show,onChange,className='comment-toggle'}:{show:boolean;onChange:(value:boolean)=>void;className?:string}){
    const {t}=useLocale();
    return <button type="button" className={className} onClick={()=>onChange(!show)} aria-pressed={show} aria-label={t(show?'hideComments':'showComments')}>
        <span aria-hidden="true" className="comment-icon">//</span> {t(show?'hideComments':'showComments')}
    </button>;
}
