import WebSocket from 'ws';

export function pcmToWav(pcm:Buffer):Buffer{
    if(!pcm.length||pcm.length%2!==0)throw Error('Invalid PCM data');
    const header=Buffer.alloc(44);
    header.write('RIFF',0);header.writeUInt32LE(pcm.length+36,4);header.write('WAVEfmt ',8);
    header.writeUInt32LE(16,16);header.writeUInt16LE(1,20);header.writeUInt16LE(1,22);
    header.writeUInt32LE(24000,24);header.writeUInt32LE(48000,28);header.writeUInt16LE(2,32);header.writeUInt16LE(16,34);
    header.write('data',36);header.writeUInt32LE(pcm.length,40);
    return Buffer.concat([header,pcm]);
}

// Server-owned, single-utterance Realtime connection. No browser microphone,
// no live conversation, no tools and no student-provided prompt.
export function realtimeNarration(key:string,model:string,voice:string,instructions:string,input:string):Promise<Buffer>{
    return new Promise((resolve,reject)=>{
        const socket=new WebSocket('wss://api.openai.com/v1/realtime?model='+encodeURIComponent(model),{
            headers:{Authorization:'Bearer '+key},handshakeTimeout:12000,maxPayload:4*1024*1024
        });
        const chunks:Buffer[]=[];let size=0,done=false,requested=false;
        const timer=setTimeout(()=>finish(Error('Realtime narration timed out')),29000);
        function finish(error?:Error){
            if(done)return;done=true;clearTimeout(timer);
            socket.terminate();
            if(error){reject(error);return;}
            try{resolve(pcmToWav(Buffer.concat(chunks)));}catch(err){reject(err);}
        }
        function send(value:unknown){socket.send(JSON.stringify(value));}
        socket.on('error',()=>finish(Error('Realtime voice connection unavailable')));
        socket.on('close',()=>finish(Error('Realtime voice closed before completion')));
        socket.on('unexpected-response',(_req,res)=>{res.resume();finish(Error('Realtime voice connection HTTP '+res.statusCode));});
        socket.on('message',raw=>{
            if(done)return;
            try{
                const event=JSON.parse(raw.toString());
                if(event.type==='session.created'){
                    send({type:'session.update',session:{type:'realtime',output_modalities:['audio'],instructions,
                        audio:{output:{format:{type:'audio/pcm',rate:24000},voice}},
                        tools:[],tool_choice:'none'}});
                }else if(event.type==='session.updated'&&!requested){
                    requested=true;
                    send({type:'response.create',response:{conversation:'none',output_modalities:['audio'],
                        input:[{type:'message',role:'user',content:[{type:'input_text',text:input}]}],
                        max_output_tokens:1300}});
                }else if(event.type==='response.output_audio.delta'&&typeof event.delta==='string'){
                    const chunk=Buffer.from(event.delta,'base64');size+=chunk.length;
                    if(size>3000000){finish(Error('Realtime audio too long'));return;}chunks.push(chunk);
                }else if(event.type==='response.done'){
                    if(event.response?.status!=='completed'||!size)finish(Error('Realtime response did not complete'));
                    else finish();
                }else if(event.type==='error'){
                    const code=String(event.error?.code||event.error?.type||'unknown').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,80);
                    finish(Error('Realtime audio error: '+code));
                }
            }catch{finish(Error('Invalid Realtime audio event'));}
        });
    });
}
