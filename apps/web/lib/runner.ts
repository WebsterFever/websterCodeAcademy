import {spawn} from 'node:child_process';
export type RunResult={status:'success'|'compile_error'|'runtime_error'|'timeout',stdout:string,stderr:string,exitCode:number};
export const MAX_CODE=16000,MAX_INPUT=4000;
export function validateRun(body:unknown){if(!body||typeof body!=='object')throw Error('Invalid request');const {code,input='',lessonId} = body as Record<string,unknown>;
 if(typeof code!=='string'||!code.trim()||Buffer.byteLength(code)>MAX_CODE||typeof input!=='string'||Buffer.byteLength(input)>MAX_INPUT||typeof lessonId!=='string'||lessonId.length>100)throw Error('Code or input exceeds the allowed size.');return {code,input,lessonId};}
const command='ulimit -f 64; timeout 12s javac -J-Xmx96m -J-XX:ActiveProcessorCount=1 -encoding UTF-8 Main.java >compile.out 2>compile.err; c=$?; if [ "$c" -ne 0 ]; then cat compile.err >&2; if [ "$c" = 124 ]; then exit 124; fi; exit 65; fi; timeout 8s java -Xmx96m -XX:ActiveProcessorCount=1 Main < input.txt >run.out 2>run.err; c=$?; head -c 16384 run.out; head -c 16384 run.err >&2; if [ "$c" = 124 ]; then exit 124; elif [ "$c" -ne 0 ]; then exit 66; fi';
function result(exitCode:number,stdout:string,stderr:string):RunResult {return {status:exitCode===0?'success':exitCode===65?'compile_error':exitCode===124?'timeout':'runtime_error',stdout:stdout.slice(0,16384),stderr:stderr.slice(0,16384),exitCode};}
async function sandboxRun(code:string,input:string):Promise<RunResult>{
 const snapshotId=process.env.JAVA_SNAPSHOT_ID;if(!snapshotId)throw Error('Java sandbox is not configured. Set JAVA_SNAPSHOT_ID or use the local Docker runner.');
 const credentials=process.env.VERCEL_TOKEN?{token:process.env.VERCEL_TOKEN,teamId:process.env.VERCEL_TEAM_ID!,projectId:process.env.VERCEL_PROJECT_ID!}:{};
 const {Sandbox}=await import('@vercel/sandbox');
 const s=await Sandbox.create({source:{type:'snapshot',snapshotId},resources:{vcpus:1},timeout:40000,persistent:false,networkPolicy:'deny-all',...credentials});
 try{
 // The Ubuntu image and restored snapshots may have different working directories.
 const cwd='/tmp/academy-run';
 const mkdir=await s.runCommand('mkdir',['-p',cwd]);
 if(mkdir.exitCode!==0)throw Error('Unable to prepare Java workspace');
 await s.writeFiles([{path:cwd+'/Main.java',content:Buffer.from(code)},{path:cwd+'/input.txt',content:Buffer.from(input)}]);
 const r=await s.runCommand({cmd:'bash',args:['-c',command],cwd});return result(r.exitCode,await r.stdout(),await r.stderr());}
 finally {await s.stop();}
}
async function dockerRun(code:string,input:string):Promise<RunResult>{
 // Local developer only. Never enable a Docker socket on a public web server.
 if(process.env.NODE_ENV==='production'||process.env.VERCEL||process.env.RAILWAY_ENVIRONMENT)throw Error('Docker runner is local-only.');
 const name='academy-'+crypto.randomUUID(); const args=['run','--rm','--name',name,'--network','none','--cap-drop','ALL','--security-opt','no-new-privileges','--pids-limit','64','--memory','384m','--cpus','1','--read-only','--tmpfs','/tmp:rw,nosuid,noexec,size=32m','--user','1000:1000','-w','/tmp','-i','eclipse-temurin:21-jdk','bash','-c','read -r code; read -r input; printf "%s" "$code" | base64 -d >Main.java; printf "%s" "$input" | base64 -d >input.txt; '+command];
 return new Promise((resolve,reject)=>{const child=spawn('docker',args,{stdio:['pipe','pipe','pipe'],shell:false});let out='',err='',done=false;
 const cleanup=()=>{spawn('docker',['rm','-f',name],{stdio:'ignore',shell:false}).on('error',()=>{});};
 const timer=setTimeout(()=>{if(!done){done=true;child.kill();cleanup();resolve(result(124,out,err||'Time limit exceeded'));}},45000);
 child.stdout.on('data',b=>{out=(out+b.toString()).slice(0,16384);});child.stderr.on('data',b=>{err=(err+b.toString()).slice(0,16384);});
 child.on('error',()=>{if(!done){done=true;clearTimeout(timer);cleanup();reject(Error('Local Docker runner unavailable. Start Docker Desktop and pull eclipse-temurin:21-jdk.'));}});
 child.on('close',c=>{if(!done){done=true;clearTimeout(timer);resolve(result(c??66,out,err));}});
 child.stdin.on('error',()=>{});child.stdin.end(Buffer.from(code).toString('base64')+'\n'+Buffer.from(input).toString('base64')+'\n');
 });
}
export async function runJava(code:string,input:string){return process.env.RUNNER_MODE==='docker'?dockerRun(code,input):sandboxRun(code,input);}
