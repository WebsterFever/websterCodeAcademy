import {Sandbox} from '@vercel/sandbox';
import {loadEnvFile} from 'node:process';
try{loadEnvFile('.env')}catch{}
try{loadEnvFile('.env.local')}catch{}
const c=process.env.VERCEL_TOKEN?{token:process.env.VERCEL_TOKEN,teamId:process.env.VERCEL_TEAM_ID,projectId:process.env.VERCEL_PROJECT_ID}:{};
const s=await Sandbox.create({image:'vercel/sandbox/ubuntu',timeout:300000,persistent:false,resources:{vcpus:1},...c});
let snap=false;
try{
 const r=await s.runCommand({cmd:'bash',args:['-c','apt-get update && apt-get install -y --no-install-recommends openjdk-21-jdk-headless && javac -version'],sudo:true});
 if(r.exitCode!==0)throw Error(await r.stderr());
 const res=await s.snapshot();snap=true;console.log('JAVA_SNAPSHOT_ID='+res.snapshotId);
}finally{if(!snap)await s.stop();}
