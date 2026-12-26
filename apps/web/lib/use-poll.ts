'use client';
import {useEffect,useRef} from 'react';

// One request at a time; no background polling in hidden tabs. Cleanup also
// prevents a response from a previous conversation changing the current one.
export function usePoll(task:(active:()=>boolean)=>Promise<void>,enabled:boolean,interval:number,revision=0){
 const current=useRef(task);
 current.current=task;
 useEffect(()=>{
  if(!enabled)return;
  let stopped=false,hour:ReturnType<typeof setTimeout>|undefined,inFlight=false;
  const active=()=>!stopped;
  async function tick(){
   if(stopped||inFlight)return;
   if(document.visibilityState==='hidden'){hour=setTimeout(tick,interval);return;}
   inFlight=true;
   try{await current.current(active);}catch{}finally{
    inFlight=false;
    if(!stopped)hour=setTimeout(tick,interval);
   }
  }
  function resume(){if(document.visibilityState==='visible'){clearTimeout(hour);void tick();}}
  void tick();
  document.addEventListener('visibilitychange',resume);
  return()=>{stopped=true;clearTimeout(hour);document.removeEventListener('visibilitychange',resume);};
 },[enabled,interval,revision]);
}
