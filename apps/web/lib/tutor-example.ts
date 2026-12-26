import {validateProject} from './project';
import type {ConceptExample} from './concept-examples';

export type TutorExample=ConceptExample&{title:string;explanation:string};
export type TutorAnswer={answer:string;example?:TutorExample};

// The model produces data, never markup or executable server-side instructions.
export const tutorExampleFormat={
    type:'json_schema',name:'java_teaching_example',strict:true,
    schema:{
        type:'object',additionalProperties:false,
        properties:{
            title:{type:'string',description:'Short localized title focused on the selected concept'},
            explanation:{type:'string',description:'Two to four clear sentences connecting the new code to the precise concept and reference example'},
            files:{type:'array',items:{type:'object',additionalProperties:false,
                properties:{name:{type:'string'},code:{type:'string'}},required:['name','code']}},
            input:{type:'string',description:'Exact standard input, or empty when no input is needed'},
            expected:{type:'string',description:'Predicted console output only, without Markdown or labels'},
        },required:['title','explanation','files','input','expected']
    }
} as const;

export function validateTutorExample(raw:unknown):TutorExample{
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid tutor example');
    const {title,explanation,files,input,expected}=raw as Record<string,unknown>;
    if(typeof title!=='string'||!title.trim()||title.length>160||
        typeof explanation!=='string'||!explanation.trim()||explanation.length>3000||
        typeof input!=='string'||input.length>4000||
        typeof expected!=='string'||expected.length>4000)throw Error('Invalid tutor example');
    const project=validateProject(files);
    const main=project.find(f=>f.name==='Main.java')!;
    if(!/\bstatic\s+void\s+main\s*\(/.test(main.code)||project.some(f=>!f.code.trim()||f.code.includes('```')))throw Error('Invalid runnable Java example');
    return {title:title.trim(),explanation:explanation.trim(),files:project,expected,input:input||undefined};
}
