import {NextResponse} from 'next/server';
import {cookies} from 'next/headers';
import {issueDiagnostic} from '@/lib/tutor-diagnostic';
import {authorizedMutation,api,cookieName} from '@/lib/backend';
import {validateRun,runJava} from '@/lib/runner';
import {getLesson,matches} from '@/lib/course';
import {hasValidSession} from '@/lib/session';
export const runtime='nodejs';
export const maxDuration=60;
export async function POST(req:Request){
 if(!authorizedMutation(req))return NextResponse.json({message:'Invalid origin'},{status:403});
 if(!await hasValidSession())return NextResponse.json({message:'Sign in first'},{status:401});
 let payload;try{const raw=await req.text();if(Buffer.byteLength(raw)>90000)throw Error('Request too large');payload=validateRun(JSON.parse(raw));}catch(e){return NextResponse.json({message:e instanceof Error?e.message:'Invalid input'},{status:400});}
 const lesson=getLesson(payload.lessonId);if(!lesson||lesson.kind!=='practice')return NextResponse.json({message:'Lesson is not runnable'},{status:400});
 try{
 if(process.env.RUNNER_MODE!=='docker'&&!process.env.JAVA_SNAPSHOT_ID)return NextResponse.json({message:'Java execution is not configured yet. Configure the isolated Java sandbox (see README).'}, {status:503});
 const permit=await api('runs/reserve','POST',{});if(!permit.ok){const error=await permit.json();return NextResponse.json(error,{status:permit.status});}
 // Always test using the exercise's canonical input. Separate Run uses custom input.
 const result=await runJava(payload.files,payload.input);
 const passed=!payload.exampleOnly&&result.status==='success'&&payload.input===(lesson.input||'')&&matches(result.stdout,lesson.expected);
 if(passed){const saved=await api('progress','POST',{lessonId:lesson.id});return NextResponse.json({...result,passed,progressSaved:saved.ok});}
 const errorTicket=issueDiagnostic(payload.lessonId,payload.files,result,(await cookies()).get(cookieName)?.value||'');
 return NextResponse.json({...result,passed:false,progressSaved:false,...(errorTicket?{errorTicket}:{})});
 }catch(e){return NextResponse.json({message:'Compiler service unavailable or timed out. Check configuration and try again.'},{status:503});}
}
