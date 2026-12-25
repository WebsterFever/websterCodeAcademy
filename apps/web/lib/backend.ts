import {cookies} from 'next/headers';
export const cookieName='academy_session';
export async function api(path:string,method='GET',body?:unknown){
 const token=(await cookies()).get(cookieName)?.value;
 return fetch((process.env.API_URL||'http://localhost:4000').replace(/\/$/,'')+'/'+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(15000)});
}
export function authorizedMutation(req:Request){return req.headers.get('x-academy')==='1' && (!req.headers.get('origin')||req.headers.get('origin')===new URL(req.url).origin);}
