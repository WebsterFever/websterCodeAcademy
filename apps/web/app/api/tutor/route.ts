import {NextResponse} from 'next/server';
import {cookies} from 'next/headers';
import {api,authorizedMutation,cookieName} from '@/lib/backend';
import {hasValidSession} from '@/lib/session';
import {getLesson} from '@/lib/course';
import {localizeLesson} from '@/lib/lesson-localization';
import {readLocale} from '@/lib/i18n-server';
import {validateTutorRequest} from '@/lib/tutor-actions';
import {curriculumContext} from '@/lib/tutor-context';
import {verifyDiagnostic} from '@/lib/tutor-diagnostic';
import {askOpenAI,tutorRequestBody} from '@/lib/tutor-provider';
import {validateTutorExample} from '@/lib/tutor-example';

export const runtime='nodejs';
export const maxDuration=60;
const json=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'private, no-store'}});

export async function POST(req:Request){
    if(!authorizedMutation(req))return json({error:'invalid'},403);
    if(!await hasValidSession())return json({error:'signin'},401);
    let payload;
    try{
        const raw=await req.text();
        if(Buffer.byteLength(raw)>22000)return json({error:'invalid'},413);
        payload=validateTutorRequest(JSON.parse(raw));
    }catch{return json({error:'invalid'},400);}
    const base=getLesson(payload.lessonId);
    if(!base)return json({error:'invalid'},400);
    const key=process.env.OPENAI_API_KEY?.trim();
    if(!key)return json({error:'notConfigured'},503);
    const locale=await readLocale();
    let context;
    try{context=curriculumContext(localizeLesson(base,locale),payload);}
    catch{return json({error:'invalid'},400);}
    let diagnostic;
    if(payload.action==='error'){
        const session=(await cookies()).get(cookieName)?.value||'';
        diagnostic=verifyDiagnostic(payload.errorTicket!,payload.lessonId,session);
        if(!diagnostic)return json({error:'runFirst'},400);
    }
    try{
        // Persisted quotas must succeed before a single billable request.
        const permit=await api('tutor/reserve','POST',{});
        if(!permit.ok)return json({error:permit.status===429?'limit':'unavailable'},permit.status===429?429:503);
        const answer=await askOpenAI(key,tutorRequestBody(process.env.OPENAI_MODEL?.trim()||'gpt-6-luna',payload.action,locale,
            {...context,...(diagnostic?{actualRun:{status:diagnostic.status,submittedCode:diagnostic.code,compilerDiagnostic:diagnostic.diagnostic}}:{})}));
        if(payload.action==='example'){
            const example=validateTutorExample(JSON.parse(answer));
            return json({answer:example.explanation,example:{...example,input:example.input||''}});
        }
        return json({answer});
    }catch{return json({error:'unavailable'},503);}
}
