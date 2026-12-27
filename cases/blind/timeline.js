const canvas=document.querySelector('canvas'),c=canvas.getContext("2d",{alpha:false,willReadFrequently:true}),mode=location.search;
if(mode.includes("half")||(!mode&&location.protocol==="file:")){canvas.width=540;canvas.height=960}
const {duration,cues}=window.plan;
function titles(t){
 const i=cues.findLastIndex(q=>q[0]<=t);if(i<0||!cues[i][1])return;
 const [a,str]=cues[i],lines=str.toUpperCase().split('|'),u=Math.min(1,(t-a)*20);
 c.save();c.globalAlpha=.48+.52*u;c.translate(253,752+4*(1-u));
 c.font="900 35px 'Arial Black','DejaVu Sans',Arial";c.fontKerning='none';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#090b11'
 for(let j=0;j<lines.length;j++){
  c.save();const line=lines[j],raw=line.replace('*',''),width=c.measureText(raw).width;
  c.translate(0,43*(j-(lines.length-1)/2));c.scale(Math.min(1,452/width),1)
  let x=-width/2;c.shadowColor='#03050b';c.shadowBlur=9;c.shadowOffsetY=3;c.strokeText(raw,x,0);c.shadowBlur=c.shadowOffsetY=0
  for(let word of line.split(" ")){c.fillStyle=word.startsWith('*')?'#ffda45':'#fff';word=word.replace('*','');c.fillText(word,x,0);x+=c.measureText(word+' ').width}
  c.restore()
 }
 c.restore()
}
const texture=document.createElement('canvas');texture.width=texture.height=256;
let tc=texture.getContext('2d'),im=tc.createImageData(256,256),seed=17;
for(let i=0;i<im.data.length;i+=4){seed=Math.imul(seed,1664525)+1013904220|0;im.data.fill(seed<0?255:0,i,i+3);im.data[i+3]=seed>>>28}
tc.putImageData(im,0,0);const grain=c.createPattern(texture,'repeat');
function draw(t){
 c.save();c.scale(canvas.width/540,canvas.width/540);c.lineJoin=c.lineCap="round";
 c.fillStyle="#101820";c.fillRect(0,0,540,960);c.save();
 direct(c,t);
 c.restore();let v=c.createRadialGradient(270,425,186,270,425,586);v.addColorStop(0,"#03081000");v.addColorStop(1,"#020914aa");c.fillStyle=v;c.fillRect(0,0,540,960);
 c.save();c.scale(.5,.5);c.fillStyle=grain;c.globalAlpha=.57;c.fillRect(0,0,1080,1920);c.restore();
 titles(t);if(t>duration-.58){c.globalAlpha=Math.min(1,(t-duration+.58)/.54);c.fillStyle="black";c.fillRect(0,0,540,960)}c.restore()
}
const clockState={set seconds(t){draw(t)},get seconds(){return 0}};
const tl=gsap.timeline({paused:true}).to(clockState,{seconds:duration,duration,ease:"none"});
window.__timelines={test:tl};
if(location.protocol==="file:"&&!mode.includes("render")){
 document.body.className="preview";let bar=document.createElement("input");bar.type="range";bar.min=0;bar.max=duration;bar.step=1/30;bar.value=0;bar.ariaLabel="Время";document.body.append(bar);
 bar.oninput=()=>tl.pause().time(+bar.value);tl.eventCallback("onUpdate",()=>bar.value=tl.time());
 canvas.onclick=()=>tl.paused()||tl.time()===duration?tl.play(tl.time()===duration?0:tl.time()):tl.pause();
 window.onkeydown=e=>{if(e.code==="Space"){e.preventDefault();canvas.onclick()}};draw(0);tl.play()
}


