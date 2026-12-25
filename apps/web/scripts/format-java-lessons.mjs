// Format repository-owned curriculum Java examples, starters, and solutions.
// This does not execute student code or change lesson IDs, tasks, or expected output.
import fs from 'node:fs/promises';
import ts from 'typescript';
import prettier from 'prettier';
import javaPlugin from 'prettier-plugin-java';

const options={parser:'java',plugins:[javaPlugin],tabWidth:4,useTabs:false,printWidth:92};
const fmt=async code=>(await prettier.format(code,options)).trimEnd();
const indent=(text,n)=>text.split('\n').map(line=>' '.repeat(n)+line).join('\n');
const unindent=(text,n)=>text.split('\n').map(line=>line.startsWith(' '.repeat(n))?line.slice(n):line).join('\n');
async function formatBody(body){
  const wrapper='public class Main {\n    public static void main(String[] args) {\n'+indent(body,8)+'\n    }\n}';
  const lines=(await fmt(wrapper)).split('\n');
  const start=lines.findIndex(l=>l.includes('main(String[] args) {'));
  if(start<0||lines.at(-2)?.trim()!=='}'||lines.at(-1)?.trim()!=='}')throw Error('Unexpected Java wrapper formatting');
  return unindent(lines.slice(start+1,-2).join('\n'),8).trimEnd();
}
async function formatGuided(code){
  // Some local-project lessons intentionally contain SQL, XML, commands, or a diagram.
  if(/^(?:--|mvn |<dependencies>|School \(id\)|\/\/ Javalin)/.test(code.trim()))return code;
  try{return await fmt(code);}catch{}
  try{
    const lines=(await fmt('class GuideSnippet {\n'+indent(code,4)+'\n}')).split('\n');
    if(lines[0]?.includes('class GuideSnippet')&&lines.at(-1)?.trim()==='}')return unindent(lines.slice(1,-1).join('\n'),4).trimEnd();
  }catch{}
  try{return await formatBody(code);}catch{return code;}
}
for(const path of ['lib/course.ts','lib/engineering.ts']){
 const text=await fs.readFile(path,'utf8'),ast=ts.createSourceFile(path,text,ts.ScriptTarget.Latest,true);
 const patches=[];let statements=0;
 async function visit(node){
  if(ts.isCallExpression(node)&&ts.isIdentifier(node.expression)){
   const name=node.expression.text;
   const choice= name==='l'?[[6,formatBody],[9,formatBody]]:
     name==='simple'?[[6,formatBody],[8,formatBody]]:
     name==='raw'?[[6,fmt],[9,fmt]]:
     name==='practice'?[[6,fmt],[8,fmt],[9,fmt]]:
     name==='guide'?[[path.endsWith('engineering.ts')?4:5,formatGuided]]:[];
   for(const [index,formatter] of choice){
    const arg=node.arguments[index];
    if(!arg||!ts.isStringLiteral(arg))continue;
    const next=await formatter(arg.text);
    statements++;
    if(next!==arg.text)patches.push({start:arg.getStart(ast),end:arg.end,replacement:JSON.stringify(next)});
   }
  }
  const children=[];ts.forEachChild(node,child=>{children.push(child);});
  for(const child of children)await visit(child);
 }
 await visit(ast);
 let next=text;for(const patch of patches.sort((a,b)=>b.start-a.start))next=next.slice(0,patch.start)+patch.replacement+next.slice(patch.end);
 await fs.writeFile(path,next);console.log(path,statements,'code samples checked,',patches.length,'formatted');
}

// The ordered JavaPro curriculum stores complete standalone programs.
const curriculumPath='lib/javapro.ts';
const curriculumSource=await fs.readFile(curriculumPath,'utf8');
const marker='export const javaProLessons: Lesson[] = ';
const markerIndex=curriculumSource.indexOf(marker)+marker.length;
const curriculum=JSON.parse(curriculumSource.slice(markerIndex).trim().replace(/;$/,''));
for(const lesson of curriculum){
  for(const property of ['example','starter','solution']) {
    lesson[property]=await fmt(lesson[property]);
  }
}
await fs.writeFile(curriculumPath,curriculumSource.slice(0,markerIndex)+JSON.stringify(curriculum,null,2)+';\n');
console.log(curriculumPath,curriculum.length*3,'code samples formatted');
