// Executes only trusted curriculum projects authored in this repository.
// Never execute student submissions on the application host.
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {lessons,matches} from '../lib/course-data.ts';
const java=process.env.JAVA_HOME?join(process.env.JAVA_HOME,'bin','java'):'java';
let failed=0;
for(const lesson of lessons.filter(l=>l.kind==='practice')){
 for(const stage of ['example','starter','solution']){
  const dir=mkdtempSync(join(tmpdir(),'academy-java-'));
  try {
   const files=lesson[stage];
   for(const file of files)writeFileSync(join(dir,file.name),file.code);
   const compile=spawnSync(java,['-m','jdk.compiler/com.sun.tools.javac.Main','-proc:none','-encoding','UTF-8',...files.map(f=>f.name)],{cwd:dir,encoding:'utf8',timeout:20000});
   if(compile.status!==0)throw Error(compile.stderr||compile.error?.message||'Compilation failed');
   const run=spawnSync(java,['-Xmx96m','Main'],{cwd:dir,encoding:'utf8',input:stage==='starter'?'':lesson.input||'',timeout:8000});
   if(run.status!==0||(stage==='solution'&&!matches(run.stdout,lesson.expected)))throw Error(run.stderr||'Unexpected console output: '+run.stdout);
   console.log('PASS',lesson.id,stage);
  }catch(e){failed++;console.error('FAIL',lesson.id,stage,e.message);}
  finally{rmSync(dir,{recursive:true,force:true});}
 }
}
console.log(failed?'Failed projects: '+failed:'All Java project examples, starters and solutions passed.');
process.exitCode=failed?1:0;
