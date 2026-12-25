// Format repository-owned Java curriculum project files.
import fs from 'node:fs/promises';
import prettier from 'prettier';
import javaPlugin from 'prettier-plugin-java';
const options={parser:'java',plugins:[javaPlugin],tabWidth:4,useTabs:false,printWidth:92};
const fmt=async code=>(await prettier.format(code,options)).trimEnd();
// The ordered JavaPro curriculum stores complete projects.
const curriculumPath='lib/javapro.ts';
const curriculumSource=await fs.readFile(curriculumPath,'utf8');
const marker='export const javaProLessons: Lesson[] = ';
const markerIndex=curriculumSource.indexOf(marker)+marker.length;
const curriculum=JSON.parse(curriculumSource.slice(markerIndex).trim().replace(/;$/,''));
for(const lesson of curriculum){
  for(const property of ['example','starter','solution']) {
    for(const file of lesson[property]) file.code=await fmt(file.code);
  }
}
await fs.writeFile(curriculumPath,curriculumSource.slice(0,markerIndex)+JSON.stringify(curriculum,null,2)+';\n');
console.log(curriculumPath,curriculum.reduce((count,lesson)=>count+lesson.example.length+lesson.starter.length+lesson.solution.length,0),'Java files formatted');
