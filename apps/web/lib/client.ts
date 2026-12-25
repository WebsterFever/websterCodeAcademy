export class RequestError extends Error {
 constructor(public status:number,message:string){super(message);this.name='RequestError';}
}
export async function request(path:string,method='GET',body?:unknown){
 const r=await fetch('/api/backend/'+path,{method,headers:{'Content-Type':'application/json','x-academy':'1'},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store'});
 const data=await r.json();
 if(!r.ok)throw new RequestError(r.status,typeof data.message==='string'?data.message:'Request failed');
 return data;
}
