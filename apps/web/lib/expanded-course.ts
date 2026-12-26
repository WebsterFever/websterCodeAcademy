import {conceptExamplesFor} from './concept-examples';
import type {Locale} from './i18n';
import type {Lesson} from './course-types';
import type {ExpansionPack} from './expansions/types';
import basics from './expansions/basics';
import references from './expansions/references-decisions';
import loops from './expansions/loops-arrays';
import oop from './expansions/oop-inheritance';
import interfaces from './expansions/interfaces-lists';
import streams from './expansions/collections-streams';
import errors from './expansions/errors-reflection';

export const expansionPacks=[basics,references,loops,oop,interfaces,streams,errors] as const;
export const expansions:ExpansionPack=Object.assign({},...expansionPacks);
const localeIndex:Record<Locale,number>={en:0,fr:1,es:2,it:3,de:4,pt:5};

function cardsFor(id:string){
    const cards=expansions[id];
    if(!cards||cards.length<12)throw Error('Incomplete course expansion: '+id);
    return cards;
}
export function expandedExamplesFor(id:string){
    const originals=conceptExamplesFor(id);
    return cardsFor(id).map((card,index)=>{
        const example=typeof card.example==='number'?originals[card.example]:card.example;
        if(!example)throw Error('Missing example: '+id+' #'+(index+1));
        return example;
    });
}

export function expandedBullets(lesson:Pick<Lesson,'id'|'bullets'>,locale:Locale){
    return cardsFor(lesson.id).map((card,index)=>{
        const text=typeof card.text==='number'?lesson.bullets[card.text]:card.text[localeIndex[locale]];
        if(!text?.trim())throw Error('Missing concept translation: '+lesson.id+' #'+(index+1)+' ('+locale+')');
        return text;
    });
}
