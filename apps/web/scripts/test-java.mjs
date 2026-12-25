// Executes only trusted lesson solutions authored in this repository.
// Do not use this script to run code submitted by users.
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {lessons,matches} from '../lib/course.ts';
const java=process.env.JAVA_HOME?join(process.env.JAVA_HOME,'bin','java'):'java';
let failed=0;
for(const lesson of lessons.filter(l=>l.kind==='practice')){
 const dir=mkdtempSync(join(tmpdir(),'academy-java-'));
 try {
  writeFileSync(join(dir,'Main.java'),lesson.solution);
  const compile=spawnSync(java,['-m','jdk.compiler/com.sun.tools.javac.Main','-encoding','UTF-8','Main.java'],{cwd:dir,encoding:'utf8',timeout:20000});
  if(compile.status!==0)throw Error(compile.stderr||compile.error?.message||'Compilation failed');
  const run=spawnSync(java,['-Xmx96m','Main'],{cwd:dir,encoding:'utf8',input:lesson.input||'',timeout:8000});
  if(run.status!==0||!matches(run.stdout,lesson.expected))throw Error(run.stderr||'Unexpected console output: '+run.stdout);
  console.log('PASS',lesson.id);
 }catch(e){failed++;console.error('FAIL',lesson.id,e.message);}
 finally{rmSync(dir,{recursive:true,force:true});}
}
console.log(failed?'Failed lessons: '+failed:'All Java exercise solutions passed.');
process.exitCode=failed?1:0;
