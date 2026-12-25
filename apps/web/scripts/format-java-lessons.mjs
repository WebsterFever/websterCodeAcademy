// Format repository-owned standalone Java curriculum programs.
import fs from 'node:fs/promises';
import prettier from 'prettier';
import javaPlugin from 'prettier-plugin-java';
const options={parser:'java',plugins:[javaPlugin],tabWidth:4,useTabs:false,printWidth:92};
const fmt=async code=>(await prettier.format(code,options)).trimEnd();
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
