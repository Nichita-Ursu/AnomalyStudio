// Улыбающийся. Погоня. Базовая модель из raid.js, дополнительные позы и контакты.
window.hunt22=function(c,shot,u,t){
const {sin,cos,PI,asin,hypot,atan2,max,min}=Math,I='#0f1520',M='#adc9d8',B='#614232'
const S=(a=0,b=1)=>{let v=min(1,max(0,(u-a)/(b-a)));return v*v*(3-2*v)}
function at(x,y,z=1,a=0,k=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,k)}
const end=()=>c.restore()
function p(d,f,s=I,w=2){const a=new Path2D(d);if(f){c.fillStyle=f;c.fill(a)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(a)}}
function r(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function e(x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=f;c.fill()}
function g(x,y,X,Y,...a){let f=c.createLinearGradient(x,y,X,Y);a.forEach((q,i)=>f.addColorStop(i/(a.length-1),q));return f}
function halo(x,y,w,h,f){at(x,y,w,0,h);let a=c.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,f);a.addColorStop(1,f.slice(0,7)+'00');r(-1,-1,2,2,a);end()}
function snow(n=125){
for(let i=1;i<n;i++){
 let x=(i*237.87+7500-t*(28+i%6*7))%620;if(x<0)x+=620
 let y=(i*i*69.01+t*(63+i%5*23))%970
 e(x-32,y,.48+i%5*.33,.75+i%5*.44,'#daf3ff9d')
}}
c.save();c.lineWidth=2;c.lineJoin=c.lineCap='round'
r(0,0,540,960,g(0,0,0,960,'#0b1727','#465b72','#1f3040','#18202a'))
 function limb(x,y,X,Y,w,color,hi,leg=false){
 let L=hypot(X-x,Y-y)
 at(x,y,w,atan2(x-X,Y-y),L/100)
 p('M-1 1Q-.9 -9 0 -10Q1 -11 1 2L.86 51L.99 60L.79 78L.88 98L.57 104H-.74L-.82 94L-.71 89L-.84 70L-.76 52Z',g(-1,0,1,0,hi,color,color,I),null)
 p('M-.92 5L-.73 47L-.28 56L-.68 45M-.74 52L.1 67L-.84 60M.84 62L.26 75L.91 68M-.7 87L.21 93L-.86 90M-.7 97H.82V100H-.72','#1014239c',null)
 if(!leg){e(-.42,89,.123,2,I);e(-.43,82,.14,2,I);r(-.62,100,1.24,4,'#b7bab7')}
 end()
 }
 function boot(x,y,a){at(x,y,1,a);p('M-24 -17L18 -22L33 -5Q77 -3 75 19L29 25L12 20L8 25H-27Z',g(0,-16,0,23,'#101721','#574a46','#111620'));p('M-26 20L12 16L34 20L75 15M16 -6L29 -11M23 2L37 -3',null,I,4);p('M43 2L61 7',null,M,2);end()}
 function fist(x,y,a){at(x,y,.8,a);p('M-12 -15L16 -12L21 -5L25 8L16 23L3 27L-7 23L-18 15L-19 1Z','#d69974');p('M-16 7L-3 16L10 14M-9 17L2 21M16 -8L7 3L5 10L18 8',null,'#6e433b');end()}
 const blue=['#26374c','#61849a'],leather=['#80442d','#cf8150'],pants=['#202d3a','#4d5b6a']
 // Dynamic profile. Local origin at pelvis, leg endpoint is the boot pivot.
 function figure(x,y,k,vet,phase=0,lean=.23){
 let rot=lean+.03*sin(phase*2),swing=.17*sin(phase),fly=shot==='jump',landing=shot==='land'
 at(x,y,k)
 if(!fly)e(0,(floor-y)/k,144,12,'#0b111884')
 function leg(j){
 let a=phase+j*PI
 let Kx,Ky,Fx,Fy,roll
 let z=(a/(2*PI)+100)%1,f=max(0,(z-.31)/.69),lift=sin(PI*f)**2
 Fx=104-668*z+668*f*f*(3-2*f);Fy=(floor-y)/k-25-lift*(219-143*f)
 roll=lift*(2.41-3.1*f)
 if(shot==='pin'){const stance=S(.29,.8);Fx=j?81-36*stance:-128+35*stance;Fy=(floor-y)/k-25;roll=0}else if(fly){
 let h=S(.10,.47),release=S(.74,1)
 Fx=j?88+8*h:-108-102*h+68*release;Fy=j?275-178*h+175*release:Math.min((808-y)/k-25,275-204*S(.26,.55)+166*release);roll=j?-.1*h:.78*h
 }else if(landing){
 let q=S(.025,.22)
 Fx=j?87+3*q-(43*S(.23,.42)+34*S(.43,1))/k:-145+22*q-24*S(.34,.62)
 Fy=j?min(299,(floor-y)/k-25-152*(1-q)):min(260,(floor-y)/k-25-169*(1-S(.09,.35))-88*S(.52,1))
 roll=j?0:.53*(1-q)+.63*S(.52,1)
 }
 let a0=atan2(Fy,Fx)-Math.acos(min(1,hypot(Fx,Fy)/333))
 Kx=166*cos(a0);Ky=166*sin(a0)
 boot(Fx,Fy,roll)
 limb(Kx,Ky,Fx,Fy,31,...pants,true)
 limb(0,-9,Kx,Ky,39,...pants,true)
 }
 function arm(j){
 let a=phase+j*PI
 let travel=-cos(a-.92)*.85-.28
 let ex=123*sin(travel),ey=-209+123*cos(travel)
 let wx=ex+122*sin(travel+1.83),wy=ey+122*cos(travel+1.83)
 if(shot==='pin'){const stance=S(.29,.8);Fx=j?81-36*stance:-128+35*stance;Fy=(floor-y)/k-25;roll=0}else if(fly){ex=j?-113:115;ey=-141;wx=j?-208:206;wy=j?-117:-106}
 if(landing){ex=j?-83:94;ey=-132;wx=j?-176:144;wy=j?-88:-18}
 if(shot==='pin'){ex=vet?22:70;ey=vet?-93:-127;wx=vet?122:138;wy=vet?-137:-184}
  let clr=vet?blue:leather
 limb(2,-209,ex,ey,38,...clr);limb(ex,ey,wx,wy,31,...clr)
 fist(wx+13,wy-9,-.5)
 }
 c.rotate(rot);arm(0);c.rotate(-rot);leg(0);leg(1);c.rotate(rot)
 p('M-22 -277L26 -265L29 -218L-25 -211Z','#a76c52')
 if(vet){
 p('M-40 -62Q-128 57 -181 68L-68 116L-16 65Z','#132436');p('M-70 0Q-50 -70 -62 -194L-36 -244L-42 -268L-8 -265L42 -216L52 -219L72 -163L62 -5L97 46L40 52L-3 82L-12 46L-21 83L-122 93Z',g(-72,0,64,0,'#354e67','#192d42','#283e51'))
 p('M-40 -265L-6 -265L48 -215L63 -140L8 -207L26 -212L-25 -233Z','#43607b')
 p('M-66 -59L64 -47L66 -30L-68 -41Z',I)
 p('M-45 0L11 -17L17 -4L-43 14Z','#3d5569')
 p('M-115 85L-73 6L-67 -91L-60 -183M-36 -260L-9 -258L33 -219',null,M,3)
 head(c,15,-375,122,'profile',{tilt:.08+.24*swing,cool:.68,stress:.8,gazeY:.44})
 }else{
 p('M-74 24L-61 -95L-75 -201Q-61 -229 -22 -246L38 -240L76 -215L67 -106L80 21Z',g(-72,0,73,0,'#ab5a39','#733a2e','#44272a'))
 p('M-33 -247L35 -248L55 -214L50 -124Z',I)
 p('M-46 -263L12 -236L67 -145L-16 -197L-3 -204L-45 -219Z','#955338')
 p('M-72 -3L76 -5L77 22H-72Z','#41272a')
 p('M47 -179L59 -22M-51 -54L-13 -95M-49 -48L-9 -89',null,'#d6ac7d',3)
 at(21,-301,1.04,-rot*.72+.053*sin(phase),1.03)
 if(shot==='pin'){guest21(c,2,0,0,1.19,t,'head')}else profile()
 end()
 }
 if(!(shot==='pin'&&vet))arm(1)
 end()
 }

let floor=812
function profile(){
 p('M-42 30Q-63 -43 1 -60Q45 -64 46 -2L60 17L46 21L48 36Q53 55 31 59L5 57L-35 32Z',g(-42,0,48,0,'#914735','#e99765','#ffd8a1'))
 p('M-45 38L-60 9L-54 -2L-68 -12L-56 -14L-67 -59L-35 -52L-49 -88L-8 -63L5 -88L24 -63Q58 -67 66 -43L51 -44L43 -20L18 -37L9 -17L-3 -28L-14 16L-28 6L-40 36Z',g(-29,-68,4,1,'#be5d36','#73321f','#482423'))
 p('M-49 -49L-35 -36L-36 -46L-11 -39L-28 -62L-7 -48L-6 -56L11 -50L10 -66L29 -50L46 -49',null,'#eda166',2)
 p('M-17 4C-52 -28 -39 37 -15 22', '#da885c');p('M-31 6Q-30 -2 -22 13L-26 14',null,'#65382f')
 p('M11 -11L29 -22L43 -19L28 -17Z','#4a231b')
 if(sin(t*6)<.988){p('M15 3Q35 -14 40 0Q33 15 15 3','#ffe9c9')
 e(33,1,5,6,I);e(35,-2,1.8,1.8,'white')}else p('M16 2L41 1',null,I)
 p('M6 15L27 12L-1 31Z','#b45a423b',null)
 for(let i=0;i<12;i++)e(9+i*19%32,12+i*31%13,.88,.84,'#983f27')
 p('M24 37Q34 29 47 32L46 39Z','#442733')
 p('M26 43L39 44M14 11L22 10',null,'#995241',1.3)
}
function grove(d){
 e(384,137,46,46,'#cee6e9');halo(384,137,247,212,'#dfebff86')
 for(let j=0;j<3;j++){
 let speed=[.08,.31,.72][j]
 for(let i=-1;i<14;i++){
 let x=((i*139-speed*d+5600)%980)-190
 let y=582+j*39+sin(i*13.1)*36
 at(x,y,.33+j*.29+.15*sin(i*54))
 let shade=['#3b5166','#273b51','#142437'][j]
 r(-14,-741,28,740,shade)
 p('M-7 -238L-94 -355L-37 -317L-12 -321L-62 -596L-9 -421L56 -479L4 -385L7 -239L169 -425L105 -314L14 -166L23 -34L39 8H-49L-22 -53Z',shade,null)
 for(let h=0;h<5;h++){at(0,-536+h*74,.52+.18*h)
 p('M0 -153Q-22 -63 -114 -20L-81 -22L-138 6L-32 -9L-29 -2L0 -12L66 8L60 -5L119 14L93 -3L143 -3Q54 -29 0 -153',shade,null)
 p('M-116 -22L-57 -58L-67 -43L-48 -46ZM42 -66L86 -26L61 -34L58 -47Z','#84a0b355',null);end()}
 end()
 }
 }
 p('M0 586Q142 714 324 654Q437 630 540 642V960H0Z',g(0,650,35,960,'#7c9eb1','#415572','#172736'),null)
 for(let j=0;j<94;j++){let x=(12200+j*83-d)%700-100,y=681+(j*127)%250;e(x,y,j%25+1,1.9,j%2?'#b8f9ff44':'#25364772')}
 halo(228,600,480,140,'#7eb2cd5b')
}
function brick(X){
 at(X,0)
 for(let j=0;j<26;j++)for(let k=-1;k<9;k++){let x=89*k-j%2*45,y=j*32
 r(x,y,87,30,['#3d4150','#363e4e','#404453','#444653'][(j+k+4)%4]);r(x,y+1,87,1,'#c9ccce44')}
 r(197,82,334,486,'#152635');r(210,92,309,442,'#d5a26b')
 for(let x of [216,316,416])for(let y of [105,311]){r(x,y,94,197,'#613822');r(x+5,y+6,84,182,g(x,y,x+60,y+192,'#67412b','#fdd890'))}
 r(186,521,356,22,M);halo(310,317,326,253,'#ffb9477a')
 end()
}
if(shot==='jump'){
 grove(0)
 at(-135*S(.1,.93),0)
 r(0,0,422,960,g(0,0,241,635,'#173131','#3d5146','#1c2124'))
 for(let j=0;j<9;j++){r(j*55,0,3,611,'#ba90613f');r(j*55,636,52,175,'#4c312b')}
 r(0,811,433,149,g(0,811,0,960,'#925437','#2e191b'));r(0,618,396,20,'#91573b')
 r(192,62,267,562,'#472c2c')
 r(205,79,242,529,g(240,85,325,610,'#243e56','#8fb6cb'))
 for(let j=0;j<12;j++)r(210+j*21,139+j*13%280,9,465-j*13%280,'#1b334a8a')
 p('M192 50L255 49L238 302L218 337L259 647L143 623L194 338L149 300Z',g(150,0,243,0,'#301622','#963a36','#591f2c'))
 r(190,603,287,24,'#a87b56');r(189,603,291,4,'#fed096')
 p('M453 61L632 5L634 666L454 603Z','#a8e1f033','#704837',12)
 p('M458 339L633 337',null,'#84593d',14)
 let h=S(.08,.59),q=S(.64,1)
 figure(66+457*u,551+22*S(0,.14)-226*h+25*q,.84,false,0,.26+.68*h-.48*q)
 end()
}else if(shot==='land'){
 grove(0);brick(-190)
 halo(109,550,317,367,'#fec68670')
 let a=S(0,.25),b=S(.23,.42),d=S(.43,1)
 figure(120+110*a+43*b+34*d,322+237*a+79*b-81*d,.82,false,0,.38+.53*b-.6*d)
 for(let i=0;i<66;i++){
 let f=S(.213,.78)
 e(321+f*183*sin(i*42),811-91*sin(f*PI)*sin(i*87)**2,2+i%5,1+i%4,'#c6e5ff90')}
 snow()
}else if(shot==='chase'){
 let d=1950*u
 grove(d)
 for(let h of [0,1]){
 let x=h?43+89*u:337+28*u
 floor=h?799:781
 let z=h?.764:.739,a=(d+x)/(668*z)
 figure(x,floor-(306-16*cos((a-.154)*4*PI))*z,z,!!h,2*PI*a,.21+(h?.055:0))
 }
 for(let k=0;k<2;k++){let x=889+1631*k-d*1.54;at(x,0);p('M23 -1L4 236L82 112L0 285L34 994H-70L-38 300L-75 -10Z','#091428ee',null);end()}
 snow(230)

}else if(shot==='fob'){
 grove(1199*u)
 let press=S(.28,.47)-S(.63,.85)
 at(272+21*sin(12*u),428+31*cos(12*u),1.26,.12*sin(12*u)-.31)
 p('M-67 173L-181 112Q-150 47 -134 6L-115 -62L-26 -99L61 -69Q121 -7 87 73L-8 160Z',g(-116,0,75,24,'#e5ac78','#d8835d','#8b412e'))
 p('M-99 26Q-37 103 12 114L-78 152Z','#80432f',null)
 p('M-149 79L-25 150L-37 193L-171 125Z','#1f2230')
 p('M-151 82L-21 159L-13 192L-55 222L-193 599L-484 422L-184 97Z',g(-102,224,-284,150,'#54252a','#ad5731','#e58d52','#713732'))
 p('M-167 107L-29 185M-183 120L-79 206L-187 169L-165 213L-240 290',null,'#492930',6)
 p('M-27 98L-88 56L-22 -135Q-10 -161 62 -122L81 -101L74 -86L40 65Q28 113 -27 98Z',g(-71,0,64,0,I,'#8798a4','#344151',I),I,5)
 at(-2,0,1,.30)
 p('M-58 -98Q-50 -146 44 -116L55 60Q11 109 -54 69Z','#161b25')
 for(let k=0;k<2;k++){
 at(-4,-75+74*k)
 p('M-35 -21Q-13 -35 32 -24V24Q-1 34 -34 23Z',g(0,-20,0,28,'#4b5868','#26303b'))
 p(k?'M-12 -6Q-9 -28 14 -18':'M-12 -6Q-6 -34 11 -6',null,'#dcd4c5',4)
 r(-15,-5,30,17,'#dcd4c5');e(0,1,3,4,I)
 end()
 }
 e(-5,-114,6,4,press>.6?'#ff342d':'#89212c');if(press>.66)halo(0,-110,59,50,'#ff5a3966')
 end()
 for(let j=0;j<4;j++){at(90-j*7,-66+j*39,1,.12+j*.12)
 p('M-36 -13Q-2 -23 12 -12Q27 5 6 20L-44 21Q-64 5 -36 -13',g(0,-17,3,21,'#ffe2b0','#ce8056','#a95335'))
 p('M-35 -6L-18 -9L-20 8L-41 8Z','#f6c391','#8b523f');end()}
 at(-85,43,1,.39*press)
 p('M-49 45Q-71 -19 -29 -80L10 -132Q54 -150 48 -107L26 -63L24 -38Q15 16 -29 17',g(-60,-38,42,-17,'#965035','#f2b87c','#c86e4f'),'#63352d')
 p('M6 -100L22 -126Q39 -133 40 -113L28 -88Z','#f6c599','#985141')
 p('M-15 -74L20 -53M-17 -68L5 -55',null,'#9b5534')
 end();end();snow(42)
}else if(shot==='lights'||shot==='pin'){
 const back=shot==='pin',L=(a)=>S(a,a+.04)-S(a+.13,a+.17),on=back?.23:L(.155)+L(.54)
 grove(0)
 at(back?631:285,back?556:542,back?1.27:.80+.11*u)
 e(0,186,321,43,'#0c1522af')
 for(let j of [-1,1]){at(0,0,j,0,1);r(150,59,62,134,I);r(87,-218,18,52,I);r(87,-219,21,4,M)
 p('M145 -89L222 -121Q269 -119 246 -80L165 -67Z','#233954');end()}
 p('M-244 152L-243 5L-203 -58L-151 -193Q-4 -221 154 -192L205 -59L243 -4L247 156Q195 186 -225 164Z',g(0,-215,0,170,'#a4bdd0','#233954','#7d95ab','#233954','#122337','#34455a','#101c29'),I,5)
 p('M-181 -60L-142 -178Q-9 -199 147 -178L181 -60Z',g(0,-170,0,-60,'#405567','#0c1623','#253344'),'#9bb0c0',4)
 p('M-144 -171L-33 -181L-152 -97ZM-47 -60L78 -182L115 -177L-3 -60Z','#b3e0f316',null)
 p('M-181 -58Q4 -77 180 -61M-169 -52L-135 -72L-7 -61',null,I,6)
 r(-235,133,467,4,'#9cabbc')
 if(!back)for(let j=0;j<6;j++)r(-123,15+j*8,245,5,I)
 r(-81,81,162,40,'#d9d8cc')
 c.fillStyle=I;c.font='bold 30px Arial';c.textAlign='center';c.fillText('Р 602 ВА',0,111)
 for(let j of [-1,1]){
 at(0,0,j,0,1)
 p(back?'M147 -177L169 -172L223 -33V29L164 13Z':'M109 13L220 -21L217 31L144 49Z',back?'#c42e2b':on>.4?'#ffffe1':'#91a4ac')
 p(back?'M164 -74L201 -61L211 -34L171 -39Z':'M145 40L208 26',null,back?'#ffc496':'#ebf5ff',6)
 if(on>0){c.globalAlpha=on
 if(!back)p('M137 23L-50 555H500L215 10Z',g(140,10,140,516,'#fff2be70','#ffe59c00'),null)
 halo(183,12,227,178,back?'#ff3c3afc':'#ffe299fa');halo(184,17,338,16,back?'#ff312f99':'#fffdd4ff')}
 end()}
 end()
 if(back){
 let grab=S(.04,.44),push=S(.4,.77),bounce=sin(PI*S(.68,.92)),X=208+121*push-12*bounce,Y=635+19*sin(PI*push)
 let V=X-202-199*(1-grab)+28*push
 floor=989
 figure(X,Y,1.2,false,0,.13+.2*push)
 figure(V,Y-16,1.22,true,0,.16+.21*grab)
 let wx=X-35-167*(1-grab)+34*push,wy=Y-202+64*(1-grab),sx=V+87,sy=Y-252,ex=sx+56,ey=sy+99
 limb(sx,sy,ex,ey,44,...blue);limb(ex,ey,wx,wy,39,...blue)
 at(wx,wy,.93,.16-.48*grab)
 p('M-22 -19L12 -48Q19 -55 22 -43L17 -23L48 -19L54 15L19 25L-20 22Z','#c7895f')
 for(let j=0;j<4;j++){
 at(11,-20+11*j,1-j*.061,.09*grab*j)
 p('M0 -6Q52 -13 50 -2L43 8L1 6',g(0,-8,0,7,'#ffdbad','#d97c55'),'#79392b')
 p('M21 -5L22 3',null,'#8e4636');end()}
 end()
 halo(489,423,206,258,'#ff623435')
 }
 snow()
}
r(0,0,540,960,'#2f459019');c.restore()
}


