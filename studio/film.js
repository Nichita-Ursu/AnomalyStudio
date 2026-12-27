const canvas=document.querySelector("canvas"), c=canvas.getContext("2d",{alpha:false,willReadFrequently:true});
const mode=location.search;
if(mode.includes("half") || (!mode && location.protocol==="file:")){canvas.width=540;canvas.height=960}
const cues=[[.55,2.52,"Я ВЕРНУЛСЯ"],[2.65,4.72,"В *ПУСТОЙ ОТДЕЛ."],[5.5,7.56,"НА СТОЛЕ ЛЕЖАЛО"],[7.62,9.52,"ДЕЛО *ОРЛОВА."],[19.45,20.88,"Я *ПОДНЯЛ ГЛАЗА."]];
function titles(t){
 for(const [a,b,line] of cues)if(t>=a&&t<b){
  let u=Math.min(1,(t-a)*9);c.save();c.globalAlpha=u;c.translate(255,760+7*(1-u)**2);
  c.font="900 36px 'Arial Black', 'DejaVu Sans', Arial";c.lineJoin="round";c.lineWidth=8;c.strokeStyle="#090909";
  let words=line.split(" "),w=s=>c.measureText(s.replace("*","")).width; c.fontKerning="none";
  const width=w(line); c.scale(Math.min(1,450/width),1);let x=-width/2;
  c.shadowBlur=10;c.shadowColor="#000";c.shadowOffsetY=3;c.strokeText(line.replace("*",""),x,0);c.shadowBlur=c.shadowOffsetY=0;
  for(let word of words){c.fillStyle=word.startsWith("*")?"#ffda45":"white";c.fillText(word.replace("*",""),x,0);x+=w(word+" ")}c.restore()
 }
}
const texture=document.createElement('canvas');texture.width=texture.height=256;
let tc=texture.getContext('2d'),im=tc.createImageData(256,256),seed=17;
for(let i=0;i<im.data.length;i+=4){seed=Math.imul(seed,1664525)+1013904223|0;im.data.fill(seed<0?255:0,i,i+3);im.data[i+3]=seed>>>28}
tc.putImageData(im,0,0);const grain=c.createPattern(texture,'repeat');
function draw(t){
 c.save();c.scale(canvas.width/540,canvas.width/540);c.lineJoin=c.lineCap="round";
 c.fillStyle="#101823";c.fillRect(0,0,540,960);c.save();
 if(t<5)street(c,t);else if(t<10)office(c,t-5);else if(t<14.5)dossier(c,t-10);else if(t<19)message(c,t-14.5);else reaction(c,t-19);
 c.restore();let v=c.createRadialGradient(270,425,186,270,425,586);v.addColorStop(0,"#03081000");v.addColorStop(1,"#020914aa");c.fillStyle=v;c.fillRect(0,0,540,960);
 c.save();c.scale(.5,.5);c.fillStyle=grain;c.globalAlpha=.57;c.fillRect(0,0,1080,1920);c.restore();
 titles(t);if(t>22.3){c.globalAlpha=Math.min(1,(t-22.3)/.67);c.fillStyle="black";c.fillRect(0,0,540,960)}c.restore()
}
const clockState={set seconds(t){draw(t)},get seconds(){return 0}};
const tl=gsap.timeline({paused:true}).to(clockState,{seconds:23,duration:23,ease:"none"});
window.__timelines={test:tl};
if(location.protocol==="file:"&&!mode.includes("render")){
 document.body.className="preview";let bar=document.createElement("input");bar.type="range";bar.min=0;bar.max=23;bar.step=1/30;bar.value=0;bar.ariaLabel="Время";document.body.append(bar);
 bar.oninput=()=>tl.pause().time(+bar.value);tl.eventCallback("onUpdate",()=>bar.value=tl.time());
 canvas.onclick=()=>tl.paused()||tl.time()===23?tl.play(tl.time()===23?0:tl.time()):tl.pause();
 window.onkeydown=e=>{if(e.code==="Space"){e.preventDefault();canvas.onclick()}};draw(0);tl.play()
}
