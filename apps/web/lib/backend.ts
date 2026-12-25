import {cookies} from 'next/headers';
export const cookieName='academy_session';
// Windows may resolve localhost to IPv6 while NestJS listens on IPv4.
export function resolveApiUrl(value=process.env.API_URL||'http://127.0.0.1:4000'){
 return value.replace(/^http:\/\/localhost(?=[:/]|$)/i,'http://127.0.0.1').replace(/\/$/,'');
}
export async function api(path:string,method='GET',body?:unknown){
 const token=(await cookies()).get(cookieName)?.value;
 return fetch(resolveApiUrl()+'/'+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(15000)});
}
export function authorizedMutation(req:Request){return req.headers.get('x-academy')==='1' && (!req.headers.get('origin')||req.headers.get('origin')===new URL(req.url).origin);}
