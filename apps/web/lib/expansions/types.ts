import type {ConceptExample} from '../concept-examples';

// English, French, Spanish, Italian, German, Portuguese; numeric text/example
// refers to the zero-based existing concept card and preserves its content.
export type LocalizedText=[string,string,string,string,string,string];
export type ExpandedConcept={text:LocalizedText|number;example:ConceptExample|number};
export type ExpansionPack=Record<string,ExpandedConcept[]>;
export const card=(text:LocalizedText|number,example:ConceptExample|number):ExpandedConcept=>({text,example});
export const keep=(index:number)=>card(index,index);
export function program(code:string,expected:string,input?:string):ConceptExample{
    return {files:[{name:'Main.java',code:code.trim()+'\n'}],expected,input};
}
export function main(body:string,expected:string,members='',imports='',input?:string):ConceptExample{
    return program(`${imports?imports+'\n\n':''}public class Main {
    public static void main(String[] args) {
${body.split('\n').map(line=>'        '+line).join('\n')}
    }${members?'\n\n'+members.split('\n').map(line=>'    '+line).join('\n'):''}
}`,expected,input);
}
export const print=(expression:string,expected:string)=>main('System.out.println('+expression+');',expected);
export const util='import java.util.*;';
export const streams=util+'\nimport java.util.stream.Collectors;';
