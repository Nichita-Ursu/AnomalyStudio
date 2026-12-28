// Printed evidence, hand poses and camera framing
function vet(x,y,h,v='three',opts={}){c.save();c.translate(x,y);c.scale(h/755,h/755);c.translate(-270,-853);turnaround(c,v,opts);c.restore()}
const fx20=(()=>{
const clamp=v=>Math.max(0,Math.min(1,v)),S=(v,a=0,b=1)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)}
function at(x,y,s,fn,a=0,sy=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,sy);fn();c.restore()}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function p(d,col,stroke,w=2){let path=new Path2D(d);if(col){c.fillStyle=col;c.fill(path)}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(path)}}
function g(x,y,X,Y,...s){let b=c.createLinearGradient(x,y,X,Y);s.forEach((v,i)=>b.addColorStop(i/(s.length-1),v));return b}
function word(s,x,y,z,col='#eee0bb',font='Arial'){c.font='bold '+z+'px '+font;c.textAlign='center';c.fillStyle=col;c.fillText(s,x,y)}
function lens(x,y,z,fn,X=270,Y=460){at(X,Y,z,()=>{c.translate(-x,-y);fn()})}
const cache={}
function photo(ctx,x,y,w,room=false){
 const k=room?'bed':'stop'
 if(!cache[k]){
 const b=cache[k]=document.createElement('canvas');b.width=1080;b.height=1440
 const q=b.getContext('2d');q.scale(2,2);q.lineJoin=q.lineCap='round'
 if(room){q.translate(0,-155);drawHotel(q,1,'photo',1,{foreground:false});drawCast(q,'lida',273,941,746,1.2,'sit');drawHotelEdge(q);chairWear(q)}
 else{q.translate(0,-105);drawStop(q,1,6);drawCast(q,'lida',288,724,390,1.13)}
 }
 ctx.save();ctx.translate(x,y);ctx.scale(w/540,w/540)
 ctx.shadowColor='#090913b8';ctx.shadowBlur=18;ctx.shadowOffsetY=9;ctx.fillStyle='#f3eddb';ctx.fillRect(-270,-360,540,720);ctx.shadowColor='transparent'
 ctx.drawImage(cache[k],-254,-344,508,670);ctx.fillStyle='#efd7bf0e';ctx.fillRect(-254,-344,508,670);ctx.restore()
}
window.stopPhoto=(ctx,x,y,w)=>photo(ctx,x,y,w)
function thumb(x,y,k=1,dir=1,a=0,coat='#2b4059'){
 at(x,y,k*dir,()=>{
 let edge='#352024'
 p('M-140 224L-86 71Q-86 33 -51 7L-13 -22Q4 -37 13 -22Q21 -13 6 3L-16 30L-7 49L-5 81L-37 141L-53 231Z',g(-85,0,5,10,'#7c3933','#de9164','#ffd59d'),edge,2.6)
 p('M-10 -21Q0 -34 10 -20L1 -6Q-12 -7 -14 -15Z','#ffd4a8','#965144',1.4)
 p('M-55 54Q-50 13 -20 7L-4 -2L-14 26L-5 66Q-25 93 -29 117L-60 93Z','#843f3655')
 p('M-29 1L-17 12M-30 6L-22 16M-17 37Q-38 53 -45 84M-71 50L-67 63',null,'#90493a',1.5)
 p('M-103 83L-13 119L-33 165L-124 130Z','#ece4d5','#1c2230',3)
 p('M-116 102L-10 142L-32 212L-51 221L-149 534L-320 449Z',g(-140,143,-35,200,'#111b29',coat,'#101926'),'#090e1b',3)
 p('M-111 119L-17 153M-143 210L-87 197L-135 178',null,'#556475',2)
 },a,k)
}
// Fingers closing on a sleeve, phone, or the edge of a print
function grip(x,y,k=1,scar=false,dir=1,a=0){
 at(x,y,k*dir,()=>{
 const line='#442429'
 p('M-216 -39L-105 -29L-58 -39L-16 -18L-6 31L-51 54L-125 34L-216 41Z',g(0,-42,0,53,'#965042','#f8be8f','#a35540'),line,2)
 for(let i=3;i>=0;i--)at(-65-i*2,i*18-28,1,()=>{
 const len=[61,69,62,46][i]
 p('M-21 -8Q-4 -13 12 -11L'+len+' -9Q'+(len+15)+' 2 '+len+' 9L10 11L-21 9',g(0,-11,0,12,'#fbd6aa','#eaac81','#b1654a'),line,2)
 p('M10 -8L12 1M15 -8L17 -2M33 -5L35 3',null,'#97503e',1.2)
 if(!i&&scar)p('M17 -8Q36 0 17 9Q27 0 17 -8','#fffce7','#a35647',.85)
 },-.06+.044*i)
 },a,k)
}
return {S,at,lens,photo,thumb,grip,rect,p,g,word}
})()
