import {spawn} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {writeFileSync,mkdirSync,readFileSync} from 'node:fs';
import {once} from 'node:events';
const [mode,...frames]=process.argv.slice(2);
mkdirSync('renders/frames',{recursive:true});
const browser=spawn(process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--disable-background-networking','--disable-extensions','--disable-sync','--user-data-dir='+resolve('local/render-profile'),'--remote-debugging-port=0','about:blank'],{windowsHide:true});
let socket,encoder;
try{
const port=await new Promise((ok,fail)=>{
 let timer=setTimeout(()=>fail(Error('Chrome timeout')),45000);
 let watch=setInterval(()=>{try{const port=Number(readFileSync(resolve('local/render-profile/DevToolsActivePort'),'utf8').split('\n')[0]);if(port){clearTimeout(timer);clearInterval(watch);ok(port)}}catch{}},180);watch.unref();
 browser.once('exit',code=>{clearInterval(watch);clearTimeout(timer);fail(Error('Browser exit '+code))});
 browser.stderr.on('data',buf=>{let m=String(buf).match(/DevTools listening on ws:..127.0.0.1:([0-9]+)/);if(m){clearInterval(watch);clearTimeout(timer);ok(m[1])}else if(mode==='probe'||mode==='check')console.error(String(buf).slice(0,240))})
});
let tabs=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
socket=new WebSocket(tabs.find(x=>x.type==='page').webSocketDebuggerUrl);
await once(socket,'open');let id=0;
async function send(method,params={}){
 socket.send(JSON.stringify({id:++id,method,params}));
 while(true){let obj=JSON.parse((await once(socket,'message'))[0].data);if(obj.id===id){if(obj.error)throw Error(obj.error.message);return obj.result}}
}
async function evaluate(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
await send('Page.navigate',{url:pathToFileURL(resolve(process.env.DS_CASE==='smile4'?'cases/smile/episode4.html':process.env.DS_CASE==='smile3'?'cases/smile/episode3.html':process.env.DS_CASE==='smile2'?'cases/smile/episode2.html':process.env.DS_CASE==='smile'?'cases/smile/index.html':process.env.DS_CASE==='photo3'?'cases/photographer/episode3.html':process.env.DS_CASE==='photo2'?'cases/photographer/episode2.html':process.env.DS_CASE==='photographer'?'cases/photographer/index.html':process.env.DS_CASE==='photo-preview'?'cases/photographer/preview.html':process.env.DS_CASE==='blind'?'cases/blind/index.html':process.env.DS_CASE==='museum'?'cases/museum/index.html':'index.html')).href+'?render'+((mode==='hd'||mode==='movie')?'':'half')});
for(let i=0;i<80;i++){if(await evaluate('!!window.__timelines'))break;await new Promise(ok=>setTimeout(ok,75))}
console.log(await evaluate('[gsap.version,tl.duration(),canvas.width]'));
if(mode==='movie'){
 encoder=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','-','-an','-pix_fmt','yuv420p','-c:v','libx264','-threads','2','-preset','veryfast','-crf','17','-movflags','+faststart','renders/test.mp4'],{stdio:['pipe','inherit','inherit'],windowsHide:true});
 const count=Math.round(30*await evaluate("tl.duration()"));for(let i=0;i<count;i++){let data=await evaluate((i?'tl.time('+i+'/30)':'draw(0)')+',canvas.toDataURL("image/jpeg",.947).split(",")[1]');if(!encoder.stdin.write(Buffer.from(data,'base64')))await once(encoder.stdin,'drain');if(i%150===0)console.log(i)}
 encoder.stdin.end();if((await once(encoder,'exit'))[0])throw Error('FFmpeg');
}else for(let f of frames){
 let data=await evaluate((['front','three','back'].includes(f)?'c.fillStyle="#627682",c.fillRect(0,0,540,960),turnaround(c,"'+f+'")':f==='model'?'modelSheet(c)': 'draw('+Number(f)+')')+',canvas.toDataURL().split(",")[1]');
 writeFileSync('renders/frames/'+mode+'-'+f+'.png',Buffer.from(data,'base64'))
}
}finally{if(socket?.readyState===1){socket.send(JSON.stringify({id:98765,method:'Browser.close'}));socket.close()}else browser.kill();if(encoder?.exitCode===null)encoder.kill()}





