import {createHmac,timingSafeEqual} from 'node:crypto';
import type {JavaFile} from './project';
import type {RunResult} from './runner';

type Diagnostic={lessonId:string;status:RunResult['status'];code:string;diagnostic:string;expires:number};
const sign=(secret:string,session:string,body:string)=>createHmac('sha256',secret).update('academy-tutor-v1\0').update(session).update('\0').update(body).digest('base64url');

// A dedicated secret is preferred. A domain-separated derived signing key
// allows setup with only a server-held OpenAI API key, without exposing it.
export function diagnosticSecret(){
    if(process.env.TUTOR_CONTEXT_SECRET?.length&&process.env.TUTOR_CONTEXT_SECRET.length>=32)return process.env.TUTOR_CONTEXT_SECRET;
    return process.env.OPENAI_API_KEY?createHmac('sha256',process.env.OPENAI_API_KEY).update('academy-only:tutor-diagnostic:v1').digest('hex'):undefined;
}
export function issueDiagnostic(lessonId:string,files:JavaFile[],result:RunResult,session:string,secret:string|undefined=diagnosticSecret(),now=Date.now()){
    if(!secret||!session||!['compile_error','runtime_error','timeout'].includes(result.status))return undefined;
    const payload:Diagnostic={lessonId,status:result.status,
        code:files.map(file=>file.name+'\n'+file.code).join('\n\n').slice(0,5000),
        diagnostic:(result.stderr||result.status).slice(0,1500),
        expires:now+15*60*1000};
    const body=Buffer.from(JSON.stringify(payload)).toString('base64url');
    const ticket=body+'.'+sign(secret,session,body);
    return ticket.length<=16000?ticket:undefined;
}
export function verifyDiagnostic(ticket:string,lessonId:string,session:string,secret:string|undefined=diagnosticSecret(),now=Date.now()):Diagnostic|null{
    if(!secret||!session||ticket.length>16000)return null;
    const [body,sig,extra]=ticket.split('.');
    if(!body||!sig||extra!==undefined)return null;
    const expected=Buffer.from(sign(secret,session,body));
    const actual=Buffer.from(sig);
    if(expected.length!==actual.length||!timingSafeEqual(expected,actual))return null;
    try{
        const d=JSON.parse(Buffer.from(body,'base64url').toString()) as Diagnostic;
        if(d.lessonId!==lessonId||!Number.isFinite(d.expires)||d.expires<now||d.expires>now+15*60*1000||
            !['compile_error','runtime_error','timeout'].includes(d.status)||typeof d.code!=='string'||d.code.length>5000||
            typeof d.diagnostic!=='string'||d.diagnostic.length>1500)return null;
        return d;
    }catch{return null;}
}
