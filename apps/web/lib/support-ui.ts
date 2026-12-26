export type SupportMessage={id:string;sender:'student'|'admin';body:string;lessonId:string|null;createdAt:string;readAt:string|null};
export type SupportStudent={id:string;name:string;email:string;createdAt:string;lastMessage:string|null;lastSender:'student'|'admin'|null;lastAt:string|null;unread:number};
export type SupportList={students:SupportStudent[];stats:{total:number;newToday:number;newWeek:number;unread:number};total:number;offset:number;pageSize:number};
export type SupportHistory={messages:SupportMessage[];hasMore:boolean};
export function mergeMessages(old:SupportMessage[],next:SupportMessage[]){
 const entries=new Map(old.map(m=>[m.id,m]));
 next.forEach(m=>entries.set(m.id,m));
 return [...entries.values()].sort((a,b)=>BigInt(a.id)<BigInt(b.id)?-1:BigInt(a.id)>BigInt(b.id)?1:0);
}
