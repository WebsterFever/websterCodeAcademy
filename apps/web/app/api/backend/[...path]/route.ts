import {NextRequest,NextResponse} from 'next/server';
import {api,cookieName,authorizedMutation} from '@/lib/backend';
const allowed=new Set(['GET auth/me','GET progress','POST auth/login','POST auth/register','POST auth/logout','POST progress','GET support/messages','GET support/unread','POST support/messages','POST support/read','GET admin/students','GET admin/conversations']);
const adminConversation=/^admin\/conversations\/[a-f0-9-]{36}(?:\/read)?$/i;
async function handle(req:NextRequest,{params}:{params:Promise<{path:string[]}>}){
 const path=(await params).path.join('/');const conversationAllowed=adminConversation.test(path)&&(req.method==='POST'||(req.method==='GET'&&!path.endsWith('/read')));if(!allowed.has(req.method+' '+path)&&!conversationAllowed)return NextResponse.json({message:'Not found'},{status:404});
 if(req.method==='POST'&&!authorizedMutation(req))return NextResponse.json({message:'Invalid request origin'},{status:403});
 try{let body:unknown=undefined;if(req.method==='POST'){const text=await req.text();if(text.length>18000)return NextResponse.json({message:'Request too large'},{status:413});body=text?JSON.parse(text):{};}
 const query=new URLSearchParams();
 if(req.method==='GET')for(const key of ['offset','search','before']){const value=req.nextUrl.searchParams.get(key);if(value!==null)query.set(key,value);}
 const response=await api(path+(query.size?'?'+query.toString():''),req.method,body),data=await response.json();
 if(response.ok&&(path==='auth/login'||path==='auth/register')){
  if(typeof data.token!=='string')return NextResponse.json({message:'Authentication unavailable'},{status:502});
  const res=NextResponse.json({user:data.user},{headers:{'Cache-Control':'private, no-store'}});res.cookies.set(cookieName,data.token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/',maxAge:604800});return res;
 }
 const res=NextResponse.json(data,{status:response.status,headers:{'Cache-Control':'private, no-store'}});if(path==='auth/logout')res.cookies.delete(cookieName);return res;
 }catch{return NextResponse.json({message:'Academy service is unavailable. Try again shortly.'},{status:503});}
}
export {handle as GET,handle as POST};
