// Дело 21. Дым, спасение и двор. Координаты сцены 540 × 960.
window.fire23=function(c,n,u,t){
 const {sin,cos,atan2,PI,max,min,hypot}=Math
 const I='#111722',M='#aec5d7',white='#ecf6ff'
 const S=(a=0,b=1,v=u)=>{let k=min(1,max(0,(v-a)/(b-a)));return k*k*(3-2*k)}
 const at=(x,y,z=1,r=0,k=z)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(z,k)},end=()=>c.restore()
 function p(d,f,stroke=I,w=2){let a=new Path2D(d);if(f){c.fillStyle=f;c.fill(a)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(a)}return a}
 function l(d,s,w=2){p(d,null,s,w)}
 function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function e(x,y,b,h,col,z=0){c.beginPath();c.ellipse(x,y,b,h,z,0,2*PI);c.fillStyle=col;c.fill()}
 function g(x,y,X,Y,...colors){let a=c.createLinearGradient(x,y,X,Y);colors.forEach((col,i)=>a.addColorStop(i/(colors.length-1),col));return a}
 function glow(x,y,b,h,col){at(x,y,b,0,h);let a=c.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,col);a.addColorStop(1,col.slice(0,7)+'00');r(-1,-1,2,2,a);end()}
 function flakes(){for(let j=0;j<112;j++){let q=j%7*.34+.6;e((11400+j*282-44*t*q)%606-30,(j*763+t*96*q)%1000-20,q,q*1.46,'#eff8ffc3',.3)}}
 function powder(y){r(-150,y,900,1100-y,g(0,y,0,929,'#7394ae','#d3e2f1','#88a4c2'))
 for(let i=0;i<120;i++){let x=i*247%720-81,v=y+i*113%366;e(x,v,i%23+.8,i%4+.8,i%3?'#f4faff65':'#27456333',-.044)}}
 function fog(x,y,b){for(let j=0;j<13;j++){let q=(t*.65+.462*j)%1;glow(x+b*(.83*sin(j*32)+q*.35),y-q*380,90+110*q,75+105*q,'#3a404c88')}}
 function bricks(){
 r(-140,-50,851,1050,'#222a33')
 for(let j=-2;j<24;j++)for(let k=-1;k<7;k++){let x=120*k-60*(j&1),y=j*43
 r(x,y,118,41,['#383f50','#444b5a','#494858','#3a3f4a'][(100+j+7*k)%4]);r(x,y+2,118,2,'#9db3c533');r(x+5,y+10,63,3,'#22233324')}}
 function flame(x,y,z,h){
 at(x,y,z,0,h)
 for(let v=0;v<3;v++){
 let q=38*sin(t*9.5+x+v*.24),X=9*cos(t*12+x),Y=130+17*sin(12*t+y)+14*cos(19*t-x)
 at(0,0,1-v*.29)
 p('M-44 6 Q-55 -22 -29 -87 Q-32 -57 -12 -69 Q9 -86 '+q+' '+(-Y)+' Q47 -86 19 -49 Q26 -39 41 -69 Q38 -43 50 -24 Q57 -8 40 5Z',g(0,0,0,-Y,['#ef3e1388','#ff9e21','#fff3a5'][v],['#ff6d0aec','#ffc743','#fffde9'][v]),null);end()}
 end()}
 function sparks(){
 for(let j=0;j<47;j++){let q=(t*(.83+j%4*.07)+j*.17)%1,x=129+j*73%414+sin(j+8*q)*17,y=689-(x-125)*.55-q*432
 e(x,y,1+j%3,2+j%4,q<.62?'#ffdc89':'#f56030aa',-.28)}}
 function glove(x,y,b,a=0){
 at(x,y,b,a)
 p('M1 -30L-34 -19L-60 -22L-72 -8L-64 19L-19 30L18 25L72 34L73 -23Z',g(-70,-18,75,18,'#354459','#141b28','#252f40','#111522'),I,3)
 for(let j=3;j>=0;j--){at(-24+j*16,-5,1-.046*j,-.17)
 p('M-19 -29Q-11 -40 -3 -31L10 -6L8 17Q0 23 -7 15L-13 -5Z',g(-14,-28,3,15,'#556173','#26334a','#151b2a'),I,1.9)
 l('M-10 -7L2 -11M-6 4L4 1','#617083',1.2);end()}
 p('M11 5L-5 2L-38 19Q-60 28 -66 13L-18 -9L8 -17','#1a2536')
 l('M23 -17L20 14M37 -12L32 19M-63 15L-40 17L-11 0','#586782',1.7)
 end()}
 function sleeve(x,y,X,Y,b,uniform=false,cuff=false){
 let D=hypot(X-x,Y-y)
 at(x,y,1,atan2(Y-y,X-x))
 at(0,0,D/160,0,b/37)
 p('M-16 -33Q-27 -17 -15 18L-6 34L84 32L108 27L117 30L159 26L159 -31L91 -34L72 -30L63 -37Z',g(0,-34,0,33,'#617b91',uniform?'#254976':'#324a62','#1d2e44','#0c1423'),I,2.6)
 p('M125 29L97 10L117 27M81 -32L60 -14L65 -28L25 -30L62 -35M49 28L74 19L62 32',I,null)
 l('M-10 -23L65 -33L70 -28L107 -31L151 -26','#a6bed2',1.7)
 if(uniform)r(43,-35,16,67,'#a6b8c3')
 if(cuff){r(129,-32,21,59,'#35485a');r(129,-33,2,60,I);e(141,-12,5,5,I);e(139,-14,2,2,M)}
 end();end()}
 function coat(x,y,z,angle,view,blink,tilt){
 at(x,y,z,angle)
 p('M-30 -41L18 -41L22 49L-37 39Z','#8c513a')
 p('M-72 28L-29 -18L3 23L21 5L59 46L69 150L123 301L-84 341L-74 189L-99 94Q-111 44 -72 28Z',g(-91,0,94,3,'#526e86','#26394e','#152237','#364c64','#142334'),I,3)
 p('M-32 -13L8 21L26 0L42 34L38 135L24 92Z','#c8c7b9')
 p('M5 24L28 25L22 53L60 155L48 178L7 49Z','#792536')
 p('M-62 12L-37 -20L-8 5L45 135L-18 79L-9 63L-35 61Z','#2c4058',I,2)
 l('M-58 13L-38 -16L-12 5M-34 59L-5 62M-11 83L40 131','#89a5ba')
 p('M-69 186L61 166L66 187L-72 208Z','#101928')
 for(let j=0;j<3;j++)e(34,147+j*52,5,5,'#0d1320')
 head(c,-2,-108,124,view,{stress:.99,gazeY:.5,gazeX:.62,blink,tilt,cool:.38})
 // soot streaks on cheek
 for(let j=0;j<18;j++)e(3+(j*7)%13,-37+j%5-(j*5)%7,1+j%4,.85,'#3428304a',.35)
 end()}
 c.save();c.lineJoin=c.lineCap='round'
 if(n==='bolt'){
 let q=S(.14,.48),h=S(.52,.97)
 at(-61-24*S(),39,1.3,-.075)
 for(let i=-1;i<9;i++){
 let x=i*76
 r(x,-66,76,940,g(x,13,x+76,30,'#261d24','#664235','#5e3a2d','#301f24'))
 r(x+1,-66,2,930,'#92634c')
 for(let j=0;j<24;j++)r(x+6+j*37%64,j*31-53,1,j*49%191,j%4?'#190f1d40':'#f8bc8861')}
 r(128,-90,14,962,I);r(139,-90,2,952,'#ffae55')
 let steel=g(0,292,0,369,'#0d131b','#a8b3b2','#5c6469','#323b43','#18212d')
 for(let [x,w] of [[49,76],[157,228]]){
 r(x,269,w,117,I);r(x+3,271,w-6,111,steel)
 for(let a of [x+15,x+w-15])for(let b of [283,369]){e(a,b,7,7,I);e(a,b-2,4,4,'#949799');l('M'+(a-4)+' '+b+'l8 -4',I)}}
 r(150-95*q,310,255,31,I);r(152-95*q,312,251,26,g(0,313,0,337,'#939895','#d1d7c9','#323844','#151d27'))
 for(let x of [62,169,351]){r(x,296,35,59,I);r(x+2,298,30,55,g(x,0,x+35,0,'#474e56','#788381','#1d2129'))}
 let X=322-95*q,Y=376
 r(X-9,321,18,54,'#222835');e(X,376,20,19,steel)
 sleeve(X+238+138*h,523,X+26+212*h,Y+95*h,46,false,true)
 glove(X+11+205*h,Y+94*h,1.07,.26)
 glow(58,660,572,471,'#ff7a3e6d')
 end()
 }else if(n==='flames'){
 bricks();r(0,0,540,960,'#263b43af')
 for(let x of [58,87]){r(x,0,23,903,g(x,0,x+23,0,'#482b2a','#c28454','#633826'));for(let j=0;j<4;j++)r(x-3,j*233,29,9,'#423331')}
 r(342,37,212,364,'#331f24');for(let j=0;j<4;j++)r(353+48*j,47,46,284,'#5e3a2d')
 for(let i=0;i<9;i++){let x=364-33*i,y=310+57*i
 r(x,y,406,60,g(x,y,540,y,'#624333','#281c24'))
 r(x-6,y-2,405,9,'#b38a69')
 l('M'+x+' '+(y+12)+'h371','#150d17',6)
 let a=S(.06*i,.06*i+.31)
 if(a>0)for(let j=0;j<6;j++)flame(x+26+47*j,y,.76,a*(1.12+.34*sin(i*135+j*14+t*9)))}
 for(let i=0;i<5;i++){let x=359-66*i;l('M'+x+' '+(309+i*114)+'v-145',I,13)}
 l('M387 118L28 735',I,24);l('M387 110L28 727','#e79b5c',4)
 fog(360,372,235);glow(342,531,410,576,'#ff782692')
 at(201-127*S(),250+19*sin(7*u),1.49,-.03+.084*S())
 c.translate(-270,-100);turnaround(c,'back',{tilt:.04-.27*S()});end()
 glow(317,553,257,479,'#ff672959');sparks()

 }else if(n==='glass'){
 bricks()
 at(-35,-37,1.13,-.017)
 r(14,149,491,503,I);r(20,156,479,481,'#4e3730');r(30,166,460,462,'#141e2a')
 let h=S(.05,.36),v=S(.36,.92),k=h-v
 r(42,186,437,408,g(0,201,0,583,'#7c9db6','#d8e4ed'))
 c.save();c.beginPath();c.rect(42,186,437,408);c.clip()
 for(let j=0;j<7;j++){let x=43+j*81
 l('M'+x+' 603v-409m0 82l60 -86m-60 161l-91 -116','#7289a0',12)}
 flakes()
 at(372-26*h+22*v,337+22*h,1.42,.14-.22*h)
 p('M-213 281L-163 125L-64 60L53 45L136 115L176 323Z',g(-157,177,151,177,'#1e2e46','#375374','#1e3048'),I,4)
 p('M-144 124L40 171L149 127L150 142L39 188L-152 142Z','#abbdd2')
 p('M-65 -41Q-50 -105 40 -58L67 -2L36 72L-12 81L-54 40Z',g(-63,0,56,0,'#9e5945','#ecad7a','#994a39'),I,3)
 for(let j of [-1,1])at(-10+26*j,0,j,.13*j,1),p('M-17 1Q3 -11 17 -2Q6 7 -17 1','#f7e7c8'),e(-3*j,0,6,6,I),p('M-18 -8L-10 -16L17 -22L21 -16Z','#251e21'),end()
 p('M-11 2L-24 27L-8 30M-29 49Q-5 35 11 42',null,'#642c29')
 p('M-72 -53Q-64 -119 0 -121Q67 -120 77 -54L64 -18L-64 -32Z','#1b2534')
 p('M-75 -55Q-24 -70 78 -46L73 4Q-17 -38 -76 -26Z',g(-70,0,73,0,'#455268','#141e2f'))
 for(let j=0;j<19;j++)l('M'+(-71+j*8)+' '+(-53+9*j*j/324)+'l-1 24','#0b102099',1.5)
 p('M-100 40L-8 79L80 21L90 74L17 145L-81 106Z','#172436')
 end()
 let X=132+84*k,Y=296+114*k
 sleeve(53,608,X,Y,53,true,true)
 at(X,Y,1+.51*k,1.85-1.05*k)
 r(-16,-156,29,271,I);r(-10,-145,17,257,'#586471');r(-10,-128,5,237,M);r(-22,-178,43,55,'#162435');r(-17,-172,33,24,'#9ba9b5')
 glove(-8,18,-.85,.69)
 end()
 if(u<.36){
 r(41,174,438,421,g(0,188,0,579,'#8eb5dc75','#5e81ab8a','#101e31cb'))
 p('M52 193L321 176L33 484ZM478 167L234 579L344 591Z','#cfeeff52',null)
 for(let j=0;j<41;j++)e(j*231%406+45,j*49%372+191,3,4,'#eefaff73')
 }else{
 let a=S(.36,.46),f=(u-.36)/.64
 r(42,186,437,408,'rgba(253,253,255,'+.84*(1-a)+')')
 p('M32 186H480V593L436 551L421 581L383 513L334 569L353 585L246 534L214 591L157 572L118 493L87 555L42 513L32 186L126 316L180 224L261 255L297 183L332 233L460 295L478 414V186Z','#bfd9e174','#edffff',2)
 for(let j=0;j<35;j++){
 let x=242+182*cos(3*j)*(1+f),y=393+112*sin(3*j)+442*f*f-64*f
 at(x,y,.42+(j%8)*.102,11*f+j)
 p('M-30 -5L3 -16L48 56L8 25Z','#bddae6a3',white,1.7);end()}}
 c.restore()
 r(4,596,493,21,'#976440');r(4,597,490,3,'#dfb78c')
 for(let j=0;j<31;j++)e((j*73)%479+10,598+j%7,18,4,'#e1ecf9bd',.04)
 end();glow(69,787,552,430,'#f5773349');fog(78,970,233)
 }else if(n==='rescue'){
 bricks();powder(613);r(-3,211,340,454,I);r(-3,232,318,404,'#362830')
 glow(63,577,340,340,'#ff7d29e4')
 for(let j=0;j<9;j++)flame(36*j,609,.47,.64+.36*sin(4*t+j))
 r(302,218,22,408,'#643b2c');r(-3,622,365,44,'#623e32');r(0,624,366,17,M)
 p('M0 260L57 343L119 239L165 288L189 219H288L249 334L293 312V229H0Z','#9bb8c388',white)
 fog(187,488,100)
 let q=S(.10,.91),lift=S(.11,.56),j=S(.72,1)
 let x=95+199*q,y=509-102*lift+86*j,wx=x+163+8*lift,wy=y+51-9*lift
 p('M624 71Q504 110 480 234L467 450L401 712L601 790Z','#1b293b')
 sleeve(617,213,wx+43,wy-27,56,true,true)
 // Vetrov's neck, shoulders and near arm follow the same pulling point.
 coat(x,y,1.43,1.07-.19*lift+.37*j,'three',.76-.55*lift+.63*j,.025*sin(13*u))
 let X=x-80,Y=y+25
 let a=atan2(wy-Y,wx-X)+Math.acos(min(1,hypot(wx-X,wy-Y)/322))
 let ex=X+161*cos(a),ey=Y+161*sin(a)
 sleeve(X,Y,ex,ey,46);sleeve(ex,ey,wx,wy,39,false,true)
 at(wx,wy,1,-.46)
 p('M-23 -22L33 -40L80 -27L86 -12L78 18L27 23L-22 16Z','#c38869')
 for(let i=0;i<4;i++){at(39,-30+i*12,1,.03*i);p('M0 -3Q34 -7 43 -1L46 11Q22 6 0 9','#e5a879','#773836');end()}
 end()
 glove(wx-14,wy+9,.96,-.43)
 fog(-97,831,100);flakes()
 }else if(n==='gate'){
 let sl=.17-.093*S(),q=S(.07,.64),rebound=.073*sin(PI*S(.64,.79))
 at(-7,-97+10*S(),1.26,sl)
 r(-98,-84,869,1090,g(0,0,0,960,'#6688a8','#b1c6d3','#768697'))
 for(let j=0;j<21;j++){
 at(39*j-39,239+43*sin(5*j),1.01+.4*sin(j*2));r(-8,-130,14,620,'#516276')
 for(let m=0;m<6;m++){at(0,m*63,1+m*.07);p('M0 -179L-62 12L-32 -4L-40 11L0 3L63 26Z',j%3?'#324454':'#213041',null);p('M0 -132L-59 -5L-14 -50L55 6Z','#b2c9da84',null);end()}
 end()}
 powder(572)
 for(let x of [-40,377])for(let j=0;j<6;j++)r(x+33*j,260,19,363,I)
 for(let x of [-57,365])for(let y of [277,540])r(x,y,216,18,'#17202d')
 if(q<1){at(283-69*q,309+6*sin(u*23),.64)
 p('M-63 121Q-81 81 -35 62Q-63 2 -35 -27Q-18 -52 10 -48Q54 -40 42 46L72 116L103 295L44 290L28 419H-3L-13 293L-51 390H-79L-62 284L-103 251Z','#131c2b');end()}
 for(let x of [134,366]){
 r(x,180,37,453,g(x,0,x+37,0,'#17212e','#344657','#0f1926'))
 r(x-4,171,45,22,I);e(x+19,171,27,7,white)
 }
 let width=197*(.22+.78*q-rebound)
 at(369,227,-width/197,0,1)
 r(0,0,197,386,'#161d29');for(let j=0;j<6;j++){r(4+j*32,4,30,375,g(0,0,220,300,'#4d4144','#231e24'));r(5+j*32,4,2,374,'#ad967648')}
 p('M-5 3H198L196 22L-5 15Z',white);r(0,46,197,16,I);r(0,307,197,18,I)
 p('M0 46L197 307',null,I,16)
 e(174,209,11,11,'#9a8670');r(125,204,56,10,I)
 end()
 for(let i=0;i<6;i++)e(232+i%2*30,619+34*i,12,20,'#2a425d59',.12)
 end();flakes();glow(56,762,218,368,'#f5a24d4f')
 }else if(n==='snow'||n==='breath'){
 let close=n==='breath',q=close?1:S(.07,.46),bounce=sin(PI*S(.46,.64)),inhale=close?S(.16,.52)-.72*S(.54,.91):0
 let x=164+87*q+8*inhale,y=270+269*q-14*bounce-12*inhale
 at(close?-657-80*u:0,close?-1050-119*u:0,close?2.66+.22*u:1)
 bricks();r(-24,256,612,161,g(0,267,0,408,'#25394f','#90b0bf'));powder(417)
 glow(37,219,402,349,'#f5793f80')
 e(165,623,316,44,'#33466263')
 coat(x,y,2.04,.99+.49*q-.05*inhale,'three',close?1-.72*S(.25,.43)+.31*S(.63,.96):q,.015*sin(t*9))
 sleeve(-80,619,89,622,56,false,true)
 p('M75 583L168 598L242 629L229 663L146 649L70 648Z','#d2a07c')
 for(let j=0;j<4;j++){at(184-9*j,606+j*15,1,.18)
 p('M-3 -8L58 -5Q78 -1 64 11L39 12L-3 9','#d8a782','#67383a')
 l('M22 -4L19 4M30 -4L27 4','#8c5b4a');end()}
 for(let j=0;j<85;j++){
 let d=j*761%560,v=624+j*73%76
 e(d,v,20,9,j%3?'#bdd2e1':'#deecf6')}
 if(close){
 let b=S(.47,.98)
 for(let j=0;j<20;j++){
 let d=b*(.75+j*.027)
 c.globalAlpha=(1-b)*b*1.69
 glow(x+18+d*144,y+28+d*(17*sin(j*11)-39),36+55*d,19+16*d,'#fffdf5a3')}
 c.globalAlpha=1
 }else{
 let d=S(.45,1);for(let j=0;j<102;j++){
 let a=231+j%9*15+327*d*sin(j),v=619-251*d*(1-d)*(1+j%4)+108*d*d
 e(a,v,1+j%8,2+j%5,white)}}
 end();flakes()
 }
 c.restore()
}

