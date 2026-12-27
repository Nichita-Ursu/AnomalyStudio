(()=>{
let c;const {sin,cos,PI}=Math,ink='#0b141c',brass='#e4be77'
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function path(s,f,l=ink,w=1.6){const p=new Path2D(s);if(f){c.fillStyle=f;c.fill(p)}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(p)}}
function oval(x,y,w,h,f,l){c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fillStyle=f;c.fill();if(l){c.strokeStyle=l;c.lineWidth=1.2;c.stroke()}}
function grad(y,h,...cols){let g=c.createLinearGradient(0,y,0,y+h);cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));return g}
function light(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');box(x-r,y-r,r*2,r*2,g)}
function at(x,y,k,fn,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore()}
function S(t,a,b){let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
function txt(s,x,y,h,col,align='left'){c.fillStyle=col;c.font='bold '+h+'px "Courier New",monospace';c.textAlign=align;c.fillText(s,x,y)}
function opening(t){
 let z=1+.11*S(t,0,2)
 at(270,430,z,()=>{c.translate(-270,-430);gallery(c,t,false)})
 if(t<1.89){
  let x=127-253*S(t,.62,1.91)
  at(x,625+3*sin(8*t),1.44,()=>{
  path('M-167 272L-160 94Q-153 38 -65 23L-42 2L-36 -48L37 -49L42 2L66 21Q160 36 169 106L182 282Z',grad(0,280,'#314656','#0d1725'))
  path('M-40 12L-39 -60H37L38 18Z','#96644e')
  path('M-72 42L-66 -4Q-22 -25 60 -7L74 39L15 57Z','#233549',ink,3)
  path('M-153 78L-63 24L-68 -3L-53 -6L-63 0L-55 28Z','#d39e69',null)
  path('M26 49L65 31L60 -6L73 25L133 53Z','#77aac6',null)
  head(c,0,-156,159,'back',{tilt:-.045*sin(t*3)})
  })
 }
 if(t<1.83)txt('ХУДОЖЕСТВЕННАЯ ИСТОРИЯ',270,110,15,'#fff0cd','center')
}
function fly(x,y,t,z){
 at(x,y,z,()=>{
 for(let j of [-1,1]){path('M-4 0L-10 '+(j*6)+'L-14 '+(j*7)+'M2 0L4 '+(j*6)+'L9 '+(j*8),null,ink,1.4)}
 oval(-5,0,7,4,'#141b1f');oval(1,0,5,5,'#233b36',ink);oval(6,0,3.5,4,'#552c29',ink)
 for(let j of [-1,1])at(-1,0,1,()=>oval(-7,0,8,3.4,'#e7f5ffc0','#21333c'),j*(.6+.35*cos(51*t)))
 },-.12+.4*cos(11*t))
}
function screen(t,detail){
 const u=((t-4.26)%2+2)%2
 const x=-64+683*u/1.55, y=360+sin(6*u)*59-35*sin(11*u)
 const zoom=detail?1.18:.85
 box(0,0,540,960,grad(0,960,'#15202c','#4a6369','#152431'))
 for(let j=0;j<12;j++){box(0,j*14+46,540,10,'#152331');box(0,j*14+46,540,1,'#64818d')}
 light(270,475,425,'#76e7fe77')
 at(270,435,zoom,()=>{
 c.translate(-270,-435)
 box(-37,103,614,634,'#0c1219');box(-30,110,600,618,'#2c3943');box(-25,115,590,606,'#131923')
 box(1,139,538,536,ink)
 c.save();c.beginPath();c.rect(8,148,524,519);c.clip()
 gallery(c,u,true);box(0,0,540,700,'#4d94b642')
 fly(x,y,u,detail?1.52:1.16)
 for(let i=149;i<670;i+=4)box(0,i,540,1,'#06172145')
 box(0,148+((t*137)%515),540,3,'#dbfbff15')
 c.restore()
 oval(64,182,7,7,'#f45c49');txt('КАМЕРА  03',81,189,21,'#f5faf4')
 txt('ЗАЛ  № 2',466,189,20,'#e8fbff','right')
 txt('02:13:0'+(4+Math.floor(u)),65,642,23,'#e3fff5')
 if(detail&&t>10.63&&u<1.47){
  c.beginPath();c.arc(x,y,34,0,PI*2*S(t,10.63,10.98));c.strokeStyle='#ffcd60';c.lineWidth=2.5;c.stroke()
 }
 for(let i=0;i<6;i++)box(384+i*24,689,17,7,'#54636c')
 oval(49,693,4,4,'#93efc5')
 if(!detail){box(211,731,118,80,grad(731,80,'#080f18','#34404c'));oval(270,813,167,19,'#0c151b');oval(270,807,166,16,'#2c3c48')}
 })
 if(!detail){
 box(0,797,540,163,grad(797,160,'#384044','#131e29'))
 path('M85 823L454 823L534 956H6Z','#0f1821')
 for(let i=0;i<5;i++)for(let j=0;j<13;j++){let x=89-i*11+j*(28+i*1.6);box(x,829+i*21,23+i,16,'#48515a');box(x+4,833+i*21,7,2,'#90a4ad')}
 }
}
function booth(t){
 box(0,0,540,960,grad(0,960,'#15212d','#586867','#2d3840','#111d2d'))
 for(let i=0;i<12;i++){box(i*55,0,2,833,'#233442');box(i*55+2,0,1,830,'#84938b')}
 box(0,105,540,152,ink)
 for(let i=0;i<3;i++){
 let x=i*189-24;box(x,114,176,133,'#364955');box(x+6,120,165,118,grad(120,113,'#102633','#527b8f'))
 for(let j=0;j<3;j++){box(x+16+j*52,132,30,80,'#213847');box(x+21+j*52,136,7,70,'#85b6b56e')}
 for(let j=0;j<28;j++)box(x+6,123+j*4,165,1,'#0c182c52')
 txt('0'+(i+1),x+16,227,14,'#9bc3ca')
 }
 box(0,624,540,10,ink)
 for(let i=0;i<4;i++){box(0,339+i*68,123,65,'#222f37');box(0,342+i*68,119,59,'#4b5550');box(32,353+i*68,48,18,'#222a2c');box(37,356+i*68,38,12,'#d3c39a');box(41,379+i*68,30,4,'#bd9d73')}
 box(441,314,99,224,'#1b2932');box(447,320,93,209,'#d0bc91');box(451,327,89,25,'#822f27');txt('ПОСТ 2',458,345,16,'#f9e4c4')
 for(let i=0;i<10;i++)box(455,367+14*i,77,2,'#84765f')
 light(55,391,361,'#ffbb5f60');light(419,193,278,'#7ed4ff65')
}
function table(y){
 box(0,y,540,960-y,grad(y,960-y,'#754536','#ae724a','#4c3030'))
 for(let j=0;j<190;j++){let h=y+(j*13.329)%(960-y);box((j*233%727)-234,h,83+j%123,.6,j%2?'#431d1d59':'#ffdc9648')}
 for(let i=y+77;i<960;i+=123){box(0,i,540,2,'#462623');box(0,i+2,540,1,'#fac58a')}
 light(103,y+24,349,'#ffd68744')
}
function guardScene(t,lift,stress){
 booth(t)
 guard(c,t,lift,stress)
 table(804)
 at(92,875,1,()=>{
 box(-70,-57,165,179,'#1a171990');box(-76,-63,165,177,'#bc925b');box(-64,-58,142,169,'#f0d8ad')
 txt('ЖУРНАЛ',6,-32,17,ink,'center')
 for(let i=0;i<9;i++)box(-57,-22+i*15,128,1,'#89725a')
 box(-16,-22,1,134,'#89725a')
 },-.19)
 at(417,858,1,()=>{box(-76,-3,160,10,ink);box(54,-3,5,10,brass);box(55,-1,27,2,brass)},-.36)
}
function detective(t){
 booth(t);let u=t-9,eye=S(u,.22,.37),v=S(u,.42,1.28)
 at(270,434,1+.27*v,()=>{
 c.translate(-270,-434);suit(c,227,634+2*sin(4*t),2.45)
 head(c,228+v*14,189,462,'three',{gazeX:-.55+1.42*eye,gazeY:.46-.58*eye,tilt:.03-.07*v,blink:Math.max(0,1-Math.abs(u-.16)*14),stress:.16+.84*eye,cool:.4})
 light(435,401,266,'#8de2ff44')
 })
}
function reveal(t){
 let x=322-91*S(t,17.39,18.84),y=0
 if(t<17.72){
  guardScene(t,1,1)
  let d=S(t,17.37,17.72)
  c.save();c.beginPath();c.rect(0,192,540,768);c.clip();gem(c,306+24*d,175+311*((t-17.37)/.35)**2,39,t);c.restore()
  return
 }
 at(240,475,1+.17*S(t,18.74,19.9),()=>{
 c.translate(-240,-475)
 at(270,90,1.78,()=>{c.translate(-270,-457);guard(c,t,1,1)})
 table(360)
 at(63,653,1.76,()=>{box(-173,-44,229,276,'#32211d');box(-177,-50,229,276,'#b89361');box(-171,-43,216,266,'#e8cf9e');for(let i=0;i<12;i++)box(-146,-17+18*i,182,1,'#745645')},-.24)
 at(464,562,1.6,()=>{box(-3,-82,9,176,ink);box(-3,-78,9,7,brass);box(-1,-70,2,78,'#84a1ad');path('M-3 94L1 109L6 94Z',brass)},.39)
 let d=t-17.72
 y=493
 if(d<.42)y=-55+548*(d/.42)**2
 else if(d<.75)y-=85*(1-((d-.585)/.165)**2)
 else if(d<.91)y-=21*(1-((d-.83)/.08)**2)
 let h=Math.max(0,493-y)
 oval(x,551,67+h*.06,12,'rgba(17,15,26,'+(.38/(1+h/48))+')')
 let angle=d<.42?d*7.48:PI+.62*sin((d-.42)*20)*Math.exp(-(d-.42)*5)
 at(x,y,1,()=>gem(c,0,0,157,t),angle)
 if(d>.88){let k=sin(PI*S(d,.88,1.51));at(x+32,457,k+.001,()=>path('M0 -58L4 -4L42 0L4 4L0 58L-4 4L-42 0L-4 -4Z','#fffce8',null),.25)}
 })
}
window.museum=(ctx,t)=>{
 c=ctx
 if(t<1.88)opening(t)
 else if(t<3.81)at(270,400,1.82+.38*S(t,1.88,3.81),()=>{c.translate(-270,-440);gallery(c,t,false)})
 else if(t<6.33)screen(t,false)
 else if(t<9.02)guardScene(t,.44*(S(t,6.8,7.72)-S(t,7.84,8.95)),.54)
 else if(t<10.44)detective(t)
 else if(t<15.07)screen(t,true)
 else if(t<17.37)guardScene(t,S(t,15.4,17.36),.97)
 else reveal(t)
}
})();
