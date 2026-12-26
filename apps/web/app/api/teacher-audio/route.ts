import {NextResponse} from 'next/server';
import {unstable_cache} from 'next/cache';
import {createHash} from 'node:crypto';
import {gzipSync,gunzipSync} from 'node:zlib';
import {realtimeNarration} from '@/lib/teacher-voice';
import {authorizedMutation} from '@/lib/backend';
import {hasValidSession} from '@/lib/session';
import {getLesson} from '@/lib/course';
import {localizeLesson} from '@/lib/lesson-localization';
import {readLocale} from '@/lib/i18n-server';
import {teacherCues,teacherProject,teacherLanguages,validateTeacherRequest} from '@/lib/audio-teacher';

export const runtime='nodejs';
export const maxDuration=60;
const fail=(status:number)=>NextResponse.json({error:'audioUnavailable'},{status,headers:{'Cache-Control':'private, no-store'}});
const inFlight=new Map<string,Promise<string>>();

async function speech(input:string,language:string){
    const key=process.env.OPENAI_API_KEY?.trim();
    if(!key)throw Error('Audio service not configured');
    const model=process.env.OPENAI_TEACHER_VOICE_MODEL?.trim()||'gpt-realtime-2.1-mini';
    const voice='coral';
    const instructions='Speak only in '+language+' as a friendly, patient Java teacher explaining one highlighted line. Use natural conversational delivery, clear pronunciation of Java identifiers and operators, and a calm pace. Read the supplied lesson explanation faithfully. Do not add greetings, questions, unrelated material or new claims. Output speech only.';
    const hash=createHash('sha256').update(JSON.stringify([model,voice,instructions,input])).digest('hex');
    const pending=inFlight.get(hash);
    if(pending)return pending;
    // Only approved curriculum utterances enter the shared persistent Data Cache.
    // No student text, session, or credentials are retained in cache entries.
    const cached=unstable_cache(async()=>{
        const bytes=await realtimeNarration(key,model,voice,instructions,input);
        // PCM compresses well; keep each shared cache entry much smaller.
        return gzipSync(bytes).toString('base64');
    },['academy-teacher-audio-v2',hash],{revalidate:false});
    const promise=cached();
    inFlight.set(hash,promise);
    try{return await promise;}finally{inFlight.delete(hash);}
}

export async function POST(req:Request){
    if(!authorizedMutation(req))return fail(403);
    if(!await hasValidSession())return fail(401);
    let ref;
    try{
        const body=await req.text();
        if(Buffer.byteLength(body)>1500)return fail(413);
        ref=validateTeacherRequest(JSON.parse(body));
    }catch{return fail(400);}
    const base=getLesson(ref.lessonId);
    if(!base)return fail(404);
    const locale=await readLocale();
    let cue;
    try{
        const {files,focus}=teacherProject(localizeLesson(base,locale),ref);
        cue=teacherCues(files,locale,focus).find(c=>c.file===ref.file&&c.line===ref.line);
    }catch{return fail(400);}
    if(!cue)return fail(404);
    try{
        const bytes=gunzipSync(Buffer.from(await speech(cue.text,teacherLanguages[locale]),'base64'));
        return new Response(new Uint8Array(bytes),{headers:{'Content-Type':'audio/wav','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
    }catch(e){console.error('Teacher audio:',e instanceof Error?e.message:'unavailable');return fail(503);}
}
