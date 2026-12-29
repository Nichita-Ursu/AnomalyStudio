// Дело 21. Багажник и проверка копии. Геометрия фарфора та же, что в записи, без линий излома.
(()=>{
let c;
const ink='#0a101b',clamp=x=>Math.max(0,Math.min(1,x)),ease=(u,a=0,b=1)=>{let f=clamp((u-a)/(b-a));return f*f*(3-2*f)};
function at(x,y,s,fn,r=0,v=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,v);fn();c.restore()}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function p(d,col,stroke,w=2){let a=new Path2D(d);if(col){c.fillStyle=col;c.fill(a)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(a)}}
function l(d,s,w=1){p(d,null,s,w)}
function o(x,y,a,b,col,r=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r,0,Math.PI*2);c.fill()}
function g(x,y,X,Y,...colors){let a=c.createLinearGradient(x,y,X,Y);colors.forEach((z,i)=>a.addColorStop(i/(colors.length-1),z));return a}
function glow(x,y,r,col){let a=c.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,col);a.addColorStop(1,'#ffdc9500');box(x-r,y-r,2*r,2*r,a)}
function mask(){
 p('M-99 -16 C-104 -89 -76 -128 0 -128 C72 -128 104 -87 99 -21 L93 27 Q89 72 45 114 Q0 150 -45 114 Q-89 72 -93 27Z',g(-99,-26,100,5,'#ab8977','#f6e2bf','#fff3da','#a8acb2','#596b81'),ink,4);
 p('M-83 -75 Q-32 -137 53 -98 Q5 -121 -46 -88Z','#fff7e8a8');
 p('M-91 0 Q-86 62 -30 101 Q-16 114 11 111 Q42 105 78 54 Q46 131 -1 129 Q-58 123 -87 44Z','#67434644');
 for(let i of [-1,1])at(0,0,i,()=>{
 p('M11 -27 Q42 -71 86 -35 Q83 10 46 15 Q23 14 11 -27',g(42,-52,42,15,'#5b4543','#95827b','#cebca880'));
 p('M16 -18 C33 -54 70 -51 81 -31 C66 0 40 7 16 -18','#070914',ink,2.2);
 p('M16 -17 Q38 -42 77 -30 Q46 -38 25 -14Z','#222232');
 l('M23 -9 Q54 15 78 -19','#fffce8',2.1);
 p('M15 -53 Q50 -90 80 -54 Q46 -73 15 -53',ink);
 p('M26 32 Q44 9 83 6 L61 17 L42 35Z','#98695648');
 l('M36 24 Q60 2 80 9','#fffcea99',2.3);
 },0,1)
 p('M-1 -25 L-18 19 Q-22 29 -9 27 L0 33 L17 25 L10 -18 L6 11 L0 19 L-7 17Z','#59414166');
 p('M-4 -21 L-13 16 L-2 13 L4 17Z','#fffcde');
 l('M-16 24 Q-12 21 -7 26 M8 26 Q12 21 16 24','#433740',3)
 p('M-82 14 C-53 65 45 64 82 11 L75 34 C45 114 -49 112 -78 34Z',g(0,16,0,91,'#84132a','#c71728','#820727'),'#641424',1.7);
 p('M-70 33 Q0 88 69 33 Q1 118 -70 33Z','#210e1c');
 p('M-52 62 Q-6 97 50 63 Q1 106 -52 62','#e73832');
 l('M-82 26 Q-58 67 -35 73 M68 42 L81 24 M41 82 L67 58','#b22231',1.5);
}
function glove(){
 p('M-49 99 L-58 51 L-106 -6 Q-114 -24 -98 -28 Q-86 -33 -57 -2 L-77 -77 Q-78 -94 -63 -94 Q-49 -94 -38 -37 L-31 -19 L-42 -101 Q-39 -119 -24 -115 Q-12 -112 -7 -69 L1 -28 L5 -110 Q10 -127 24 -118 Q31 -115 27 -72 L26 -21 L48 -81 Q56 -94 69 -85 Q76 -78 65 -48 L49 4 Q52 52 29 77 L31 103Z',g(-81,-15,69,-17,'#414b61','#222c41','#101727','#2e3750'),ink,4);
 p('M-47 38 Q-43 16 -15 -9 L35 -5 L11 10 Q-24 10 -47 38 M-103 -24 L-76 -14 L-55 11 L-78 -4Z','#56647b');
 l('M-56 -1 Q-17 11 -25 54 M-41 77 Q-28 37 40 31 M-62 -62 L-50 -65 M-34 -76 L-19 -77 M11 -76 L22 -75 M49 -50 L61 -44 M-43 92 L23 84',ink,3);
 l('M-75 -82 L-58 -23 M-40 -98 L-33 -64 M6 -98 L5 -58 M48 -75 L35 -39 M-92 -28 L-77 -21','#9ea8b5',2)
}

window.smoothMask22=(ctx,x,y,s)=>{c=ctx;at(x,y,s,mask)}
const {sin,cos}=Math
function panel(x,y,w,h,r,col,line=ink,z=2){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill()
 if(line){c.strokeStyle=line;c.lineWidth=z;c.stroke()}
}
function forest(){
 box(-100,-200,740,1240,g(0,0,0,780,'#101831','#486484','#a0c7de'))
 glow(53,241,233,'#a1dafc65')
 for(let j=0;j<3;j++)for(let i=0;i<9;i++)at(i*99-107+j*31,713-j*7,.58+j*.19+.06*sin(i*7),()=>{
 let k=['#48647b','#253e56','#101e32'][j]
 p('M-14 0L-5 -913L-1 -918L19 0Z',k)
 for(let d=0;d<16;d++)at(0,-788+d*37,1+sin(i*d)*.3,()=>{
 let width=46+((d*37+i*23)%116)
 p('M0 0L'+width+' 58L61 53L89 77L-9 32Z',k)
 l('M0 0L'+width+' 58','#b1d6ef49',5)
 },.16*sin(i+d),1)
 },.06*cos(i*j),1+j*.12)
 p('M-150 647Q0 603 165 650T695 630L670 1030H-150Z',g(0,640,0,950,'#81a0bb','#354b65'))
 for(let j=0;j<93;j++)o(j*37%680-57,670+j*17%253,3+j%17,1+j%2,'#dbefff35')
}
function snow(t){
 for(let i=1;i<83;i++){let z=.73+i%5*.45;o((71*i+t*18*z)%580-20,(105*i+t*45*z)%972-6,z*.75,z,'#e1efffa3',-.19)}
}
function clothes(f){
 // Felt, coat lapels and a pair of leather gloves.
 p('M-176 47Q-198 -13 -139 -66L-104 -103L15 -81L123 -86L179 -24L162 52L66 62L35 81L-93 70Z',g(-155,-46,143,32,'#34475f','#10121b','#26374e','#111526'),ink,3)
 for(let j of [1,-1])at(0,0,j,()=>{
 p('M9 -59L42 -84L104 -66L85 -27L115 -13L21 53L37 -12Z',g(16,-23,94,17,'#4b6381','#111725','#1a2236'),ink,2)
 l('M89 0L37 37M43 -76L89 -61L73 -35M144 32L126 19L94 35M116 -65L156 -39L144 -45','#5c7488')
 },0,1)
 for(let j=0;j<4;j++)o(-3,17*j-22,4,4,'#6d7c8a')
 at(74,-28,.62,()=>{o(0,15,106,137,'#03071088');mask()},-.18,.54)
 // Cloth is pulled away from the face as the search continues.
 at(-123,0,1,()=>{
 at(137-120*f,-32+17*f,.52,glove,-1.24-.36*f,.57)
 at(23,-24,.53,glove,-1.29,.56)
 })
}
function hatch(u,t,find){
 let m=find?1:ease(u,.1,.76),q=find?ease(u,.06,.58):0,z=find?1.56+1.17*ease(u):1.09+.25*ease(u)
 forest()
 at(270-74*q*z,448+26*q,z,()=>{
 o(0,168,290,50,'#090f1ccf')
 for(let j of [-1,1])at(0,0,j,()=>{
 panel(174,74,63,102,13,'#070e18')
 panel(121,-300,48,27,7,'#a8bfd1')
 },0,1)
 p('M-251 55L-240 -149L-195 -270Q-190 -304 0 -296Q190 -304 195 -270L240 -149L251 55L247 107L186 127H-186L-247 107Z',g(-240,-280,223,112,'#233954','#607e9d','#16273c','#233954'),ink,4)
 p('M-213 58L-209 -131L-162 -266Q0 -278 162 -266L209 -131L213 58Z','#0c121f',ink,5)
 p('M-130 -261H130L146 -203H-146Z',g(0,-261,0,-199,'#546e86','#344a5c'))
 for(let j of [-1,1])at(0,0,j,()=>{
 panel(48,-228,68,51,14,'#172538')
 panel(3,-195,152,109,8,g(0,-191,0,-103,'#25364c','#0a0f1c'))
 p('M151 -121L208 -48V61L134 -64Z','#1a2a3c')
 },0,1)
 p('M-204 62L-142 -93H142L204 62Z',g(0,-93,0,62,'#1d283b','#485466'))
 for(let i=-15;i<=15;i++)l('M'+(i*9)+' -90L'+(i*13)+' 58','#13202e',2)
 clothes(q)
 for(let j of [-1,1])at(0,0,j,()=>{
 l('M208 -70L168 '+(-215-125*m),'#070c16',7);l('M207 -70L170 '+(-215-125*m),'#afc2d3',2)
 p('M212 16L210 -139L190 -231L207 -223L242 -126L247 27Z',g(209,0,250,0,'#730f27','#fa2828','#97152e'),ink,2)
 for(let i=0;i<19;i++)l('M218 '+(-130+i*7)+'l15 4','#ffc794a3',1.8)
 glow(231,-43,71,'#ff352989')
 },0,1)
 // Liftgate pivots at roof seam.
 let flap=cos(m*1.94)
 if(Math.abs(flap)>.003)at(0,-284,1,()=>{
 p('M-184 9Q0 -7 184 9L208 169L213 352H-213L-208 169Z',g(0,0,0,350,'#314960','#142033','#4a627d','#162339'),ink,4)
 p('M-179 21Q0 13 179 21L198 181Q0 175 -198 181Z',g(0,0,0,178,'#152131','#395679','#141f33'),'#91a6ba',2)
 for(let i=0;i<11;i++)box(-181,31+i*13,362,1,'#9ccadc4f')
 if(flap>0){
 l('M-51 177L108 161',ink,7)
 panel(-85,236,170,44,4,'#dfe0cf')
 c.textAlign='center';c.fillStyle=ink;c.font='bold 31px Arial';c.fillText('Р 602 ВА',0,269)
 o(0,207,15,15,'#a1b1bf');o(0,207,11,11,'#162736')
 }else panel(-62,283,124,43,8,ink)
 },0,flap)
 p('M-251 58L-146 66H146L251 58L240 134H-240Z',g(0,60,0,134,'#466079','#111b29','#273954','#121a28'),ink,3)
 l('M-242 63L-144 71H144L242 63','#a5bcd4',3)
 panel(-42,62,84,12,2,ink)
 glow(131-83*ease(u),-34,138,'rgba(255,222,144,'+(m*.25)+')')
 if(find)fx20.thumb(-96+118*(1-q),-38+25*q+122*ease(u,.6,1),.51,1,.55)
 },find?-.11:0)
 snow(t)
}

function video(t){
 panel(-101,-199,202,398,25,g(-101,0,101,0,'#223049','#b9ccdd','#2d3a55'),ink,3)
 panel(-98,-196,196,392,23,'#0a111b')
 panel(-90,-177,180,354,12,g(-84,0,84,0,'#29364b','#807566','#2c3144'))
 c.save();c.clip()
 p('M-112 165L-80 67Q-65 39 -82 -28Q-86 -149 -6 -134Q87 -145 80 -42L85 64L139 178Z',g(-85,0,86,0,'#34465e','#0a0e16','#34465e'))
 l('M-80 -72Q-63 -148 6 -132M17 88L63 66L90 70M-34 159L-49 98L-39 96','#6988a1',1.5)
 porcelain21(c,0,-17,.71)
 for(let i=0;i<120;i++)box(-91,-177+i*3,182,.6,'#030b1933')
 box(-90,114,180,72,'#111726ed')
 box(-77,126,154,2,'#859199')
 box(-77,126,89,2,'#f36e67')
 o(12,127,3,3,'#ffb39b')
 p('M-74 141L-64 148L-74 155Z','#f4f7ff')
 c.font='bold 12px monospace';c.textAlign='center';c.fillStyle='#dbeaff';c.fillText('00:17 / 00:29',16,152)
 o(-66,-150,4,4,'#d93b2c')
 p('M-95 -72L88 -166L97 -139L-100 -45Z','#fffbee0d')
 c.restore()
 box(-16,-189,32,4,'#465062')
}
function finger(){
 const skin='#603532'
 p('M116 142Q85 99 42 50L5 17C-13 2 0 -14 19 -7L91 41Q102 30 119 33L163 49Q185 43 211 73L245 119L286 145L212 214L154 177Q114 169 101 145Q80 135 66 109L56 88Q54 76 65 74L80 80L116 119',g(79,23,27,85,'#f3b88f','#d88e65','#8b4841'),skin,2.4)
 p('M3 4Q5 -6 15 -3L30 7Q28 16 21 18Z','#f7d7bf',skin,1.4)
 l('M41 20L34 30M44 23L37 33M67 35L60 42M92 42L117 62M138 41L157 55M103 146L124 140M69 83L75 94L70 98M155 146L142 112L125 87',skin,1.6)
 p('M182 205L250 121L288 149L222 245Z','#dbd6c5',ink,2)
 p('M194 222L271 122L540 283L423 432Z',g(202,216,258,138,'#132033','#435a74','#223852'),ink,3)
 l('M221 220L283 145M334 199L280 241L319 231','#71889f',2)
}
window.car22=(ctx,n,u,t)=>{
 c=ctx;c.save();c.lineCap=c.lineJoin='round'
 let s=ease(u),A=(a,b)=>ease(u,a,b)
 if(n==='trunk'||n==='find')hatch(u,t,n==='find')
 if(n==='pale'||n==='offer'){
 forest()
 let offer=n==='offer',z=offer?1.95:3.21+.42*s,x=offer?135:261+6*sin(t*4),y=offer?247:372+9*s
 guest21(c,2,x,y,z,t)
 at(x,y+1.2*sin(t*2.14+2),z*.96,()=>{
 p('M-13 37Q-1 30 14 37Q9 33 3 34Q-6 34 -13 37Z','#402634')
 o(0,37,10,2+2*s,'#481c29')
 p('M-36 8Q-41 16 -35 16Q-30 15 -36 8Z','#e3f2f580')
 },sin(t*2.14+2)*.026,z*.95)
 box(0,0,540,960,'#b0e8fe1d')
 for(let j=0;j<13;j++){let h=(j/13+t*.68)%1;o(x+19+h*105,y+z*38-40*h+sin(j*4)*h*26,11+h*26,8+h*20,'rgba(206,238,255,'+.06*sin(h*Math.PI)+')')}
 if(offer){
 p('M0 588Q32 563 70 538L190 541L159 870H0Z','#743d32',ink,3)
 let reach=A(.04,.5),take=A(.43,.64),leave=A(.59,.92),pull=A(.68,1)
 at(158+102*reach+52*pull,628-177*reach+31*pull,.69+.21*reach+.15*pull,()=>{
 video(t)
 fx20.thumb(-88-251*leave,59+160*leave,1,1,.32,'#9f5131')
 fx20.thumb(88+245*(1-take),51+185*(1-take),1,-1,-.16)
 },-.25+.34*reach-.17*pull)
 }
 snow(t)
 }else if(['compare','crack','touch','smooth'].includes(n)){
 if(n==='smooth'){
 forest()
 vet(222,2756,2600,'three',{stress:.9,gazeX:.67-.72*s,gazeY:.8-.79*s,tilt:.08-.13*s,blink:1-Math.min(1,20*Math.abs(u-.52))})
 at(397,628+102*s,1.04,()=>{mask();fx20.thumb(81,36,.83,-1)},.22+.27*s)
 snow(t)
 }else{
 let crack=n==='crack',touch=n==='touch',cx=crack?101:touch?319:270,cy=crack?392-22*s:touch?382:418,zoom=crack?2.91+.39*s:touch?2.32:1
 at(270,424,zoom,()=>{
 c.translate(-cx,-cy)
 box(-60,-160,660,1330,g(0,-170,450,1000,'#0a0e19','#6687a2','#233954','#0d1324'))
 for(let i=0;i<136;i++){let x=(i*103)%580-12,y=(i*57)%1024;o(x,y,1.4,2.3,'#162038b0');o(x-.4,y-1,.65,1.3,'#abcaea')}
 p('M-20 56Q250 146 610 42L585 109Q266 184 -10 136Z','#192b42')
 l('M-50 136Q235 194 598 112M-8 775Q224 824 612 774','#b9dcfa7f',3)
 at(131,407,.98,()=>{panel(-95,-191,206,402,25,'#0a122697');video(t)},-.08)
 let q=n==='compare'?A(.03,.62):1
 at(383+163*(1-q),428+148*(1-q),1.1+.26*(1-q),()=>{
 o(5,13+(1-q)*17,108,136,'#060e1dc6')
 mask()
 if(n==='compare'){let d=A(.65,.97);fx20.thumb(82+162*d,45+247*d,.85,-1)}
 if(touch){
 let j=A(.17,.79),x=-59+16*j,y=-95+119*j+132*A(.82,1),d=1-A(0,.23)+A(.79,1)
 o(x+5,y+7,15,12,'#42171744')
 at(x+122*d,y,.86,finger,-.07-.1*j)
 }
 },.09+.24*(1-q))
 })
 }
 }
 c.restore()
}
})()
