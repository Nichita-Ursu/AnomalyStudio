(()=>{
let c;
const ink="#111621",sin=Math.sin,cos=Math.cos,pi=Math.PI;
function ramp(x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function path(d,f,s=ink,w=1.6){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}}
function oval(x,y,w,h,f,s,l=1){c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);c.fillStyle=f;c.fill();if(s){c.lineWidth=l;c.strokeStyle=s;c.stroke()}}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+"00");rect(x-r,y-r,r*2,r*2,g)}
function at(x,y,s,fn,a=0,ys=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,ys);fn();c.restore()}
function smooth(t,a,b){let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
function blink(t,a){return Math.max(0,1-Math.abs(t-a)*12)}
let seed;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function room(){
 rect(0,0,540,960,ramp(0,0,0,640,"#17282f","#736450","#483934"));
 for(let i=0;i<400;i++)rect(rand()*540,0,rand()*2,620,"#1d182015");
 for(let i=0;i<6;i++)rect(0,60+i*5,540,4,i%2?"#1d2027":"#59483c");
 // painted timber cabinet
 rect(-5,133,168,487,"#231e20");rect(0,140,155,477,"#8e5940");rect(0,151,146,463,"#201b1c");
 for(let j=0;j<4;j++){
  let y=246+j*106;for(let x=-10;x<131;){
   let w=13+rand()*9,h=64+rand()*29;
   rect(x,y-h,w-1,h,ramp(x,y,x+w,y,["#89463b","#324454","#727169","#50554c"][Math.floor(rand()*4)],"#29262a"));rect(x+2,y-h+6,w-6,29,"#d2b990");for(let k=0;k<4;k++)rect(x+4,y-h+10+k*4,w-10,1,"#735744");
   oval(x+w/2,y-14,3,3,"#110f13","#948973");x+=w
  }
  rect(0,y,146,11,"#6a4531");rect(0,y,141,2,"#b68e60");rect(0,y+11,146,8,"#120f1466")
 }
 rect(-2,124,173,15,"#48342c");rect(0,126,170,3,"#ab7852");
 // clock
 at(245,191,1,()=>{
 oval(3,6,53,53,"#080b1655");oval(0,0,52,52,"#28262a",ink,2);oval(0,0,46,46,"#d4bf95","#937352",3);
 for(let i=0;i<60;i++)at(0,0,1,()=>rect(-.7,-43,1.4,i%5?3:7,ink),i*pi/30);
 for(let [a,h] of [[11.5*pi/6,27],[30*pi/30,37]])at(0,0,1,()=>rect(-1.6,-h,3.2,h+6,ink),a);
 oval(0,0,3,3,"#ad3928")
 });
 rect(325,78,215,451,"#201e21");rect(334,86,206,428,"#84634b");rect(344,98,196,402,ramp(0,100,0,500,"#101d34","#5386a1","#a6b9ae"));
 for(let j=0;j<6;j++){
  let x=343+j*38,y=220+rand()*110;
  rect(x,y,45,500-y,j%2?"#30516a":"#263f55");rect(x,y-4,46,4,"#172b41");
  for(let k=0;k<10;k++)for(let l=0;l<3;l++)if(y+k*21<477)rect(x+4+12*l,y+7+k*21,7,11,rand()<.28?"#eebe79":"#142941")
 }
 rect(344,100,196,399,"#7299c41f");rect(465,91,13,414,"#362e2a");rect(465,91,3,414,"#95745f");rect(340,225,200,11,"#392f2d");
 for(let i=0;i<9;i++){let y=93+i*14;rect(324,y,216,11,"#21273299");rect(323,y,217,3,"#b3a48b")}
 rect(496,91,1,207,"#c9b694");oval(496,301,2,6,"#ddbc93");
 rect(313,505,227,16,"#624737");rect(313,505,227,3,"#d8af78");rect(0,546,540,75,"#342725");rect(0,547,540,4,"#84684f");
 glow(85,504,356,"#ffae4d66");glow(485,341,246,"#6dafff38")
}
function desk(){
 rect(0,615,540,345,ramp(0,615,0,960,"#785039","#ab6940","#56362e","#302125"));
 for(let i=0;i<540;i++){
 let x=rand()*600-190,y=615+rand()*345;path("M"+x+" "+y+"q80 -3 134 0t157 0",null,i%2?"#ffc87921":"#1b11172b",rand()*1.6)}
 for(let y of [663,732,833]){rect(0,y,540,2,"#36211f");rect(0,y+2,540,1,"#d19163")}
 glow(149,648,273,"#ffc35d77");
 at(452,818,1,()=>{for(let i=0;i<4;i++){rect(i*4,-i*6,135,158,"#39211d");rect(i*4,-i*6,135,155,i===3?"#83503c":"#dec494")}rect(20,-10,109,130,"#e6d5ac");for(let i=0;i<12;i++)rect(31,i*8+5,78,2,"#8a7961")},.16)
}
const caches={};
function cached(key,fn){
 let parent=c,k=parent.canvas.width/540;
 if(!caches[key]){let b=document.createElement('canvas');b.width=540*k;b.height=960*k;c=b.getContext('2d');c.scale(k,k);seed=44;fn();c=parent;caches[key]=b}
 c.drawImage(caches[key],0,0,540,960)
}
function lamp(){
 oval(50,694,77,17,"#24161788");oval(41,679,62,17,"#252023",ink,2);oval(41,673,59,15,"#686054",ink,2);oval(41,672,38,10,"#382e28");
 rect(29,416,15,254,ramp(29,0,44,0,"#31282a","#deb069","#4b3831"));oval(36,665,16,7,"#403732",ink);
 path("M36 423L36 391Q36 366 67 366L88 366",null,ink,13);path("M36 423L36 391Q36 366 67 366L88 366",null,"#ac7e47",7);
 path("M-18 443L58 376Q73 366 101 374Q144 391 157 433L158 447Q79 459 -18 443",ramp(0,375,0,448,"#192626","#427366","#193f3c","#0e282c"),ink,3);
 path("M20 416Q81 376 137 405Q90 366 57 389Z","#9ad2a246",null);
 oval(68,444,90,10,"#ffedaf","#322926",2);oval(85,451,23,7,"#ffffcd");
 path("M-16 446L156 445L274 685Q101 735 -70 680Z",ramp(0,450,0,690,"#fff19160","#ffbc4700"),null);
 glow(92,456,122,"#ffd1608f")
}
window.modelSheet=ctx=>{c=ctx;c.save();c.scale(c.canvas.width/540,c.canvas.width/540);rect(0,0,540,960,"#526170");["front","three","profile","back"].forEach((v,i)=>head(c,i%2?400:133,i>1?370:54,276,v,{}));head(c,265,688,386,"three",{stress:1,gazeX:1});c.restore()}
function jacket(){
 path("M-109 213L-131 55Q-129 26 -107 18L-42 -4L-38 -65H36L42 -6L107 18Q131 23 132 51L106 218Z",ramp(-118,0,118,80,"#465065","#202d40","#142132"),ink,2.6);
 path("M-39 -60L-43 1L2 41L42 0L35 -60Z","#a2644c");
 path("M-34 -44L37 -43L41 1L28 15L-35 -18Z","#583639",null);
 path("M-52 0L-3 158L50 2L2 16Z",ramp(-28,0,42,0,"#fff1d2","#a2adba"));
 path("M-14 16L-5 37L-16 122L0 159L14 117L7 37L18 14L3 9Z","#702034");
 path("M-6 37L7 37L0 43L-11 100Z","#c1453b",null);
 path("M-42 -20L1 12L-22 42L-58 3ZM40 -19L1 12L25 41L53 2Z","#e0daca");
 path("M-48 -9L11 180L-86 53L-65 41L-88 35ZM47 -9L-2 156L9 180L81 57L66 44L89 35Z","#354459");
 path("M-119 26L-86 15L-53 1L-79 16ZM-86 53L-67 46L-74 54L-38 111Z","#daa569",null);
 path("M89 35L48 -7L101 17L124 30L103 24Z","#80afc5",null);
 path("M44 104L93 96L92 105L44 112Z","#233447");
 path("M53 102L70 93L86 98Z","#d0c9ba");
 oval(7,182,5,5,"#9b8060",ink);
 path("M-99 74L-62 138L-92 120L-54 175L-96 156ZM95 72L74 134L95 117L93 157L73 172L106 176Z","#101a2c",null)
}
function sleeve(x,y,X,Y,r,R,lit){
 let h=Math.hypot(X-x,Y-y);
 at(x,y,1,()=>{
 path(`M${-r} 0 Q0 ${-r*1.9} ${r} 0 L${R+3} ${h*.58} l-3 6 3 4 L${R} ${h} Q0 ${h+5} ${-R} ${h} L${-R-3} ${h*.73} l3 -6 -4 -5Z`,ramp(-r,0,r,0,"#111b2e","#29384d",lit?"#5e5a59":"#37465a"),ink,2);
 at(0,h,1,()=>{
 path(`M${-R} -34 L8 -19 L${-R} -25 L${-R+3} -16 L3 -12 L${-R} -9Z`,"#111c2c",null);
 path(`M${-R+2} -2 Q0 3 ${R-2} -2`,null,"#77828a",.8);
 if(R<25){rect(-R+2,0,R*2-4,9,"#d6d5c4");for(let j=0;j<3;j++)oval(R-6,-9-8*j,2.6,2.6,"#101523","#8a8169")}
 })
 },Math.atan2(y-Y,x-X)+pi/2)
}
function fingers(){
 path("M-47 -15L-21 -21Q-14 -24 -4 -18L15 -7L19 6L9 15L-21 14L-42 10Z","#b37658");
 for(let i=0;i<4;i++)at(0,0,1,()=>{
 path("M-20 -7 Q-8 -12 3 -8 L16 -1 Q23 7 18 9 Q15 12 10 7 L1 4L-13 5",ramp(0,-8,0,10,"#f5bb87","#b77959"),"#422b29",1.25);
 path("M12 1Q16 1 18 6L16 8L11 5Z","#efba98",null)
 },0,1),c.translate(-3,6)
}
function cabinetAction(t){
 let reach=smooth(t,.45,1.54),u=smooth(t,1.6,3.35),release=smooth(t,3.48,4.67);
 let y=466+2*sin(t*2.6)+6*reach-3*release,x=270-9*reach+12*release;
 oval(272,496,135,173,"#2b2221",ink,5);
 at(x,y,1,jacket);
 head(c,x,294+5*sin(t*1.5)+8*reach,181,"front",{tilt:.025-.071*reach+.08*u,blink:blink(t,.51)+blink(t,3.56),gazeX:.42-reach*.92+.89*u-.5*release,gazeY:.97,stress:.34});
 cached("desk",desk);
 oval(297,661,193,29,"#2b141a66");oval(284,699,104,8,"#34171a55");
 // Desk phone, pen
 at(464,708,1,()=>{path("M0 0L49 0Q54 0 55 5L69 41Q71 49 64 49L11 49Z","#0f1721","#908b7e",2);path("M5 3L50 3L62 42Z","#283141",null)},-.17);
 at(117,709,1,()=>{rect(0,0,82,5,ink);rect(12,0,2,5,"#eeaf57");rect(58,0,21,2,"#ffc975")},.14);
 let a=pi*u,ex=329-138*cos(a),ey=690-126*sin(a);
 path("M205 622H330L337 702H185Z","#a46b3a");rect(184,642,18,26,"#912920");
 at(256,661,-1,()=>{
 rect(-68,-36,135,72,"#ead3a7");rect(-58,-16,33,22,"#526070");oval(-41,-6,7,9,"#a65e41");rect(-48,-13,14,4,"#673028");rect(-46,-6,10,1,ink);rect(-55,13,110,3,"#814031");
 for(let i=0;i<5;i++)rect(-15,-9+i*4,67,1.5,"#856a51");for(let i=0;i<4;i++)rect(-53,-30+i*4,94,1,"#927357")
 },0,-.91);
 // hand on the left edge stays with cover through the arc
 let hx=385-194*reach+(ex-191)-59*release,hy=654+36*reach+(ey-690)-54*release;
 let elbowX=458-157*reach+165*u-19*release+74*sin(a), elbowY=588-38*sin(a);
 sleeve(x+113,y+52,elbowX,elbowY,33,31,false);
 sleeve(x-111,y+51,101,588,33,30,true);sleeve(101,588,128,645,30,20,true);
 at(163,660,.88,fingers,.32,.88);
 let edge=329-128*cos(a);
 path(`M329 620L${edge} ${620-115*sin(a)}L${ex} ${ey+12}L329 702Z`,ramp(0,ey-61,0,ey+9,"#ae6f37","#d99750","#b3743e"),"#462820");
 if(a<1.5)at(329,ey-28,cos(a),()=>{rect(-108,-12,81,28,"#f4dbad");c.fillStyle="#5b3321";c.font="bold 15px Georgia";c.fillText("ДЕЛО 17",-102,7)});
 let angle=Math.atan2(hy-elbowY,hx-elbowX);
 let wx=hx-36*cos(angle),wy=hy-36*sin(angle);
 sleeve(elbowX,elbowY,wx,wy,29,19,false);
 at(hx,hy,.84,()=>{c.save();fingers();c.restore();
 path("M-31 -14Q-10 -32 3 -24L21 -17Q28 -9 17 -8L1 -11L-6 -2", "#e3a579","#492c2c",1.3);
 path("M9 -19L19 -16L20 -11L10 -12Z","#f6c7a6",null)},angle,-.84)
}
window.office=(ctx,t)=>{
 c=ctx;c.save();let z=1+.092*smooth(t,1.9,5);c.translate(270,540);c.scale(z,z);c.translate(-270,-540);
 cached("office",room);
 for(let i=0;i<38;i++){let y=110+(i*73+t*(42+i))%375;rect(349+i*53%190,y,1,11,"#a2d6ea55")}
 cabinetAction(t);lamp();for(let i=0;i<46;i++)oval(65+i*37%139+sin(t+i)*6,484+(i*13+t*9)%149,.8,.8,"#ffecaa79");c.restore()
}

function night(){
 rect(0,0,540,960,ramp(0,0,0,740,"#14233d","#76aac3","#243953"));
 for(let j=0;j<5;j++){
 let x=j*128-40,y=134+rand()*180;
 rect(x,y,124,700,"#293f55");rect(x-2,y,131,9,"#1b2d45");
 for(let i=0;i<11;i++)for(let k=0;k<3;k++){
 let u=x+13+k*37,v=y+22+i*51;
 let on=rand()<.34;
 rect(u,v,24,31,on?"#ffc687":"#132740");rect(u+8,v,2,31,"#2c3c56");
 if(on)glow(u+10,v+12,41,"#ffc17877")
 }}
 rect(0,0,540,960,"#8dcefb37");glow(427,395,210,"#80daff89");
}
function watcher(t){
 let s=smooth(t,1.07,1.87)-smooth(t,2.39,3.24);
 at(661-218*s,355+5*sin(t*10),.93,()=>{
 path("M-130 423L-116 183Q-110 141 -88 132L-44 108L-51 85L-65 77Q-63 55 -54 25Q-41 -9 1 -12Q54 -9 63 46L73 85L51 95L50 113L95 134Q120 145 124 180L151 425Z","#101c2a");
 path("M-65 76L-49 27Q-21 -14 18 -8L-13 5L-48 65L-15 102Z","#213144",null);
 path("M-48 105L5 139L-39 125L-102 149Z","#2a3d50",null)
 });
 rect(0,0,540,900,"#629ed317");
 for(let i=0;i<106;i++){let x=(i*79)%540,y=(i*127+t*(29+i%12*5))%742;rect(x,y,1,7+i%13,"#b6e1fd66");oval(x,y+9,1.3,2,"#d2edff66")}
 rect(323,0,25,726,"#20242c");rect(323,0,5,727,"#9ba1a1");rect(0,263,540,24,"#292a32");rect(0,263,540,4,"#a9b1ae");
 for(let i=0;i<6;i++){rect(0,5+i*37,540,23,"#172433dd");rect(0,5+i*37,540,4,"#73838b")}
 rect(0,697,540,263,"#362c2a");rect(0,697,540,7,"#d2af8b")
}
window.reaction=(ctx,t)=>{
 c=ctx;cached("night",night);watcher(t);
 let up=smooth(t,1.53,1.75),turn=smooth(t,1.65,2.36),lower=smooth(t,1.72,2.66),stress=smooth(t,.35,1.05);
 let x=136+24*turn,y=191+4*sin(3*t)-24*turn;
 at(134,615+4*sin(t*3),2.38,jacket);
 head(c,x,y,442,"three",{gazeY:.9-1.13*up,gazeX:-.27+1.21*up,blink:blink(t,.49)+blink(t,2.94),tilt:.126-.19*turn,stress:.75*stress+.25*up,cool:.14});
 glow(282,562+lower*280,238,"#8fdcff30");
 at(196+26*sin(t*2),631+319*lower+5*sin(t*3),1.08,()=>{
 path("M0 23Q-1 1 22 0H171Q191 0 191 22V373H0Z",ramp(0,0,182,90,"#354353","#0e1521","#232d37"),"#060b13",5);
 path("M1 252V21Q2 1 23 1H167",null,"#92bbc6",3);
 oval(32,31,18,18,ink,"#4a515d",4);oval(32,31,10,10,"#091122","#0d1623");oval(26,26,4,4,"#6190a4");oval(67,33,7,7,"#d3c5b1");
 path("M193 124Q252 122 249 203L261 374H180L193 249Z","#975847");for(let i=0;i<4;i++)at(192+i*2,128+i*40,.97,()=>{
 path("M53 23Q50 2 31 -6L-9 -8Q-32 -6 -25 16Q-21 28 1 27L24 29L42 48Z",ramp(0,-6,0,32,"#ebbb8a","#bd8263","#713f37"));
 path("M-20 10Q-20 -3 -4 -2L3 0V16L-14 17Z","#f6c59d","#874d41")
 })
 },.21-.18*lower);
}
window.officeSet=(ctx,front=false)=>{c=ctx;if(front){seed=392;desk();lamp()}else cached("office",room)};window.suit=(ctx,x,y,s)=>{c=ctx;at(x,y,s,jacket)};})();
