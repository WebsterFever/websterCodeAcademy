import type {Lesson} from './course-types';
import type {TutorRequest} from './tutor-actions';

export function curriculumContext(lesson:Lesson,request:TutorRequest){
    let explanation=lesson.explanation,files=lesson.example,output=lesson.exampleOutput,task='';
    if(request.source==='concept'){
        const index=request.index!;
        const example=lesson.conceptExamples?.[index];
        if(!example||!lesson.bullets[index])throw Error('Invalid concept');
        explanation=lesson.bullets[index];files=example.files;output=example.expected;
    }else if(request.source==='extra'){
        const example=lesson.additionalExamples?.[request.index!];
        if(!example)throw Error('Invalid example');
        explanation=example.title+'\n'+example.explanation;files=example.files;output=example.expected;
    }else if(['exercise','playground','solution'].includes(request.source)){
        task=lesson.task;
        files=request.source==='solution'?lesson.solution:lesson.starter;
        output=lesson.expected;
    }
    return {lessonTitle:lesson.title,moduleName:lesson.module,
        teachingText:explanation.slice(0,2400),
        trustedSource:files.map(f=>f.name+'\n'+f.code).join('\n\n').slice(0,6000),
        expectedOutput:(output||'').slice(0,1000),exercise:task.slice(0,1500)};
}
