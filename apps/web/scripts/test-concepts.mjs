// Run only the trusted, authored concept examples with Java 21.
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import assert from 'node:assert/strict';
import {lessons,matches} from '../lib/course-data.ts';
import {expandedExamplesFor} from '../lib/expanded-course.ts';

const execute=promisify(execFile);
const java=process.env.JAVA_HOME?join(process.env.JAVA_HOME,'bin','java'):'java';
const jobs=lessons.flatMap(l=>expandedExamplesFor(l.id).map((example,i)=>({id:l.id+'#'+(i+1),example})));
let next=0,passed=0;
const failures=[];
async function worker(){
    while(next<jobs.length){
        const {id,example}=jobs[next++];
        const dir=mkdtempSync(join(tmpdir(),'academy-concept-'));
        try{
            for(const f of example.files)writeFileSync(join(dir,f.name),f.code);
            await execute(java,['-Xmx96m','-XX:ActiveProcessorCount=1','-m','jdk.compiler/com.sun.tools.javac.Main','-proc:none','-encoding','UTF-8',...example.files.map(f=>f.name)],{cwd:dir,timeout:20000});
            const result=await new Promise((resolve,reject)=>{
                const child=execFile(java,['-Xmx96m','-XX:ActiveProcessorCount=1','Main'],{cwd:dir,timeout:8000},(err,stdout,stderr)=>err?reject(err):resolve({stdout,stderr}));
                child.stdin.end(example.input||'');
            });
            assert.ok(matches(result.stdout,example.expected),JSON.stringify(result.stdout)+' != '+JSON.stringify(example.expected));
            passed++;
        }catch(err){failures.push(id);console.error('FAIL',id,err.message);}
        finally{rmSync(dir,{recursive:true,force:true});}
    }
}
await Promise.all(Array.from({length:4},worker));
console.log(passed+'/'+jobs.length+' concept projects passed');
if(failures.length)process.exitCode=1;
