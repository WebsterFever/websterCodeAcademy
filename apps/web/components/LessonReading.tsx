import {readingParts,splitConcept} from '@/lib/reading-format';
import type {ConceptExample} from '@/lib/concept-examples';
import ConceptIDE from './ConceptIDE';

export function LessonText({text}:{text:string}){
    return <>{readingParts(text).map((part,i)=>part.code?<code className="reading-code" key={i}>{part.text}</code>:<span key={i}>{part.text}</span>)}</>;
}

export default function LessonReading({concepts,title,examples,lessonId}:{concepts:string[];title:string;examples:ConceptExample[];lessonId:string}){
    return <section id="lesson-key-concepts" className="reading-concepts" aria-labelledby="concept-heading">
        <div className="reading-section-head">
            <h2 id="concept-heading"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6a7 7 0 0 0-6-3H3v15h3a7 7 0 0 1 6 3M12 6a7 7 0 0 1 6-3h3v15h-3a7 7 0 0 0-6 3M12 6v15"/></svg>{title}</h2>
            <span className="reading-count" aria-hidden="true">{concepts.length.toString().padStart(2,'0')}</span>
        </div>
        <ol className="reading-concept-list" role="list">
            {concepts.map((concept,i)=>{
                const {heading,body}=splitConcept(concept);
                return <li className="reading-concept" key={i}>
                    <span className="concept-index" aria-hidden="true">{(i+1).toString().padStart(2,'0')}</span>
                    <div className="concept-copy">
                        {heading&&<h3><LessonText text={heading}/></h3>}
                        <p><LessonText text={body}/></p>
                    </div>
                    {examples[i]&&<ConceptIDE example={examples[i]} lessonId={lessonId} conceptIndex={i} focus={concept}/>}
                </li>;
            })}
        </ol>
    </section>;
}
