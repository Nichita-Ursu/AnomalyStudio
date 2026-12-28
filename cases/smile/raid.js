// Улыбающийся. Ночной выезд, взлом, перехват.
window.raid21=function(c,shot,u,t){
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
if(shot==='drive'){
 halo(250,400,400,335,'#9ecbee77')
 for(let k of [-1,1]){
 at(270,420,k,0,1)
 for(let j=0;j<15;j++){
 let d=((j+u*2)%15)/15,z=.04+1.3*d*d
 at(36+241*z,132*z,z)
 p('M-7 0L-4 -540H8L11 0M-4 -320L-85 -448L0 -354M0 -226L100 -374L2 -260','#152132','#1c3041')
 if(j%4===0){p('M0 0V-350Q0 -379 -46 -382H-82',null,I,9);e(-72,-377,26,6,'#ffebb9');halo(-72,-378,122,122,'#f6b36aaa')}
 end()
 }
 p('M10 0L470 192V540H20L370 315L400 243Z','#859bb0',null)
 p('M-1 0L295 180L404 210V560H0Z',g(0,0,0,560,'#253543','#111923'),null)
 for(let i=1;i<60;i++){let a=(i*.177+u*1.9)%1;e(i*53%267,a*a*570+123,1+i%24,1.3,'#bdddee29')}
 end()
 }
 at(245+45*S(),490+28*S()+1.7*sin(25*t),.61+.66*S())
 e(0,147,244,27,'#0d131d')
 for(let k of [-1,1]){at(0,0,k,0,1);p('M149 71H193V142Q193 161 177 161H155Q147 156 149 71Z','#0a1018');p('M147 -23L180 -29Q179 -49 215 -40L220 -26L204 -15H160Z','#293d56');end()}
 p('M-192 113L-197 12L-162 -27L-124 -129Q0 -152 124 -129L162 -27L197 12L192 113L128 136H-128Z',g(0,-145,0,130,'#caddee','#38455d','#1f3148','#65788a','#162134','#0d121b','#2b4052'),I,4)
 p('M-149 -30L-116 -120Q0 -137 116 -120L149 -30Z','#121d29')
 c.save();c.clip(new Path2D('M-149 -30L-116 -120Q0 -137 116 -120L149 -30Z'))
 at(67,-108,.46);c.translate(-270,-100);turnaround(c,'three',{gazeX:-.8,stress:.65,cool:.7});end();end()
 p('M-125 -27Q-126 -60 -84 -63L-80 -88L-46 -86L-43 -64Q-5 -59 -2 -26Z','#243951')
 p('M-83 -94L-66 -104L-44 -96L-47 -69L-60 -60L-78 -71Z','#bb927b')
 p('M-84 -87Q-97 -114 -61 -113Q-40 -112 -41 -88L-53 -100L-77 -98Z','#34323a')
 p('M-77 -85L-67 -84M-59 -84L-51 -85M-66 -75H-61M-68 -69L-56 -70',null,I,2)
 p('M20 -20Q60 -72 105 -21',null,I,7)
 p('M-149 -30L-116 -120Q0 -137 116 -120L149 -30Z',g(0,-118,0,-28,'#98c6d256','#4c8baf45','#111925cd'))
 at(-60,-32,1,-.45-.37*sin(t*6));p('M0 0H126M58 -4H174',null,I,4);end()
 p('M-194 11L-153 -29H153L194 11L119 44H-119Z',g(0,-33,0,44,'#485971','#152438','#55687c'))
 p('M-154 -20L-121 14L-53 34L-111 10M145 -20L122 17L63 31L113 11','#b0cfe166',null)
 for(let j=0;j<6;j++)r(-96+j*3,47+6*j,192-j*6,3,'#131923')
 r(-56,81,112,25,'#d9dfe0');c.font='bold 20px Arial';c.textAlign='center';c.fillStyle=I;c.fillText('К 318 ТА',0,101)
 for(let k of [-1,1]){
 at(0,0,k,0,1)
 p('M98 43L182 18L179 53L114 66Z','#fffde0')
 p('M141 61L274 369H5Z',g(0,50,0,360,'#ffe9b66b','#ffe8b000'),null)
 halo(144,45,138,128,'#ffe5a8d4');halo(144,45,170,14,'#fffde8da');halo(146,273,76,160,'#e7cfa764')
 end()}
 end();snow()
}else if(shot==='approach'){
 const X=u*600
 at(-X,0)
 r(0,0,1150,755,g(0,0,0,755,'#16202c','#415165','#1c2936'))
 for(let j=0;j<21;j++)for(let i=0;i<13;i++){
 let x=i*99-j%2*49,y=j*35
 r(x,y,97,33,['#c9d9f40d','#0d142321','#cccccc0a'][(i+j*j)%3]);r(x,y,97,2,'#91b8ce21')
 }
 for(let x of [10,490,970]){
 at(x,100)
 r(-14,-16,328,444,'#182534');r(-6,-9,312,432,'#697482')
 r(0,0,300,410,g(0,0,0,410,'#6b4734','#efba75','#875d4a'))
 p('M0 0H90Q92 136 22 265L73 410H0M300 0H218Q208 178 261 265L218 410H300','#603737')
 for(let j=0;j<5;j++)p('M'+(12+j*14)+' 0L16 265L'+(6+j*12)+' 410',null,'#b3784b55',3)
 if(x===490){
 at(147,293,.66);guest21(c,1,0,0,1,t);end()
 }
 r(0,0,300,410,'#669db62b');r(143,0,14,410,'#443833');r(0,156,300,15,'#4d4340')
 r(-21,408,342,28,'#1f3042');p('M-21 408Q17 390 86 403Q226 392 319 405L318 414L-21 417Z','#abc5d3')
 halo(130,223,298,346,'#f8c17a4b')
 end()
 }
 p('M0 735Q326 753 690 731T1150 749V970H0Z',g(0,740,0,960,'#95adba','#3d5065'))
 for(let i=0;i<90;i++)e(i*81%1150,755+i*i%200,3+i%18,1.3,'#17283842')
 for(let i=0;i<5;i++)if(i*150<X)e(278+i*150,818,38,5,'#30435a90')
 walk20(c,181+X,818,610,X/300*2*PI)
 end()
 snow()
}else{
 const flash=shot==='shock'?S(0,.26):0
 function wall(){
 r(-520,-350,1800,1260,g(0,0,0,900,'#101f23','#33504a','#102128'))
 for(let i=-12;i<23;i++)for(let j=0;j<9;j++){let x=i*59+j%2*30,y=j*66;p('M'+x+' '+y+'l13 28 -13 28 -13 -28Z',null,'#b3915640',1.6);e(x,y+28,3,6,'#ab905235')}
 r(-500,551,1800,282,'#352a2a')
 for(let i=-4;i<12;i++){let x=i*141;r(x,573,126,233,g(x,0,x+126,0,'#181d25','#624139','#31292c'));r(x+7,580,3,218,'#b48d655b')}
 r(-500,545,1800,11,'#99704e');r(-500,553,1800,6,I)
 r(-500,828,1800,240,g(0,830,0,966,'#694939','#221d24'))
 for(let j=-15;j<15;j++)p('M'+j*65+' 828l'+(j*26-108)+' 155',null,'#221c24')
 }
 function stairs(){
 p('M186 822L820 414V834H186Z','#2b2023')
 for(let j=0;j<13;j++){
 at(153+54*j,808-35*j);r(0,0,78,11,'#86614a');r(9,12,54,23,'#281f23')
 p('M15 0L14 -24Q4 -48 14 -70V-139L8 -158L12 -173H27L29 -158L23 -139V-70Q33 -48 23 -24L24 0Z',g(8,0,30,0,'#221b21','#714436','#463536'))
 end()}
 p('M140 654L803 224',null,I,25);p('M140 645L803 215',null,'#956044',7)
 e(148,623,23,25,'#6d4934');e(139,612,7,5,'#dbac77')
 }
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
 function figure(x,y,k,vet,phase=0){
 let wind=S(0,.28),strike=S(.25,.49),rec=S(.52,.94),swing=strike-rec,rev=wind-rec
 let rot=vet?.13*rev-.39*swing:.26
 at(x,y,k)
 e(0,(838-y)/k,143,10,'#0b111884')
 function leg(j){
 let a=phase+j*PI
 let Kx,Ky,Fx,Fy,roll
 if(vet){
 if(!j){Kx=-21+43*rev;Ky=151;Fx=-80;Fy=(838-y)/k-25;roll=0}
 else{Kx=58+60*wind+41*strike-68*rec;Ky=147-85*wind-97*strike+169*rec;Fx=83-11*wind+224*strike-137*rec;Fy=300-96*wind-218*strike+300*rec;roll=-1.26*swing-.14*rev}
 }else{
 let z=(a/(2*PI)+100)%1,f=max(0,(z-.315)/.685),lift=sin(PI*f)**2
 Fx=101-642*z+642*f*f*(3-2*f);Fy=838-y-25-lift*(229-158*f)
 let a0=atan2(Fy,Fx)-Math.acos(min(1,hypot(Fx,Fy)/333))
 Kx=166*cos(a0);Ky=166*sin(a0);roll=lift*(2.75-3.63*f)
 }
 boot(Fx,Fy,roll)
 limb(Kx,Ky,Fx,Fy,31,...pants,true)
 limb(0,-9,Kx,Ky,39,...pants,true)
 }
 function arm(j){
 let a=phase+j*PI
 let ex=vet?-78+26*strike:-60+73*cos(a),ey=vet?-103:-111+29*cos(a)
 let wx=vet?29+27*strike:ex+93-31*cos(a),wy=vet?-146-50*strike:ey-61-38*cos(a)
 let clr=vet?blue:leather
 limb(2,-209,ex,ey,38,...clr);limb(ex,ey,wx,wy,31,...clr)
 fist(wx+13,wy-9,-.5)
 }
 c.rotate(rot);arm(0);c.rotate(-rot);leg(0);leg(1);c.rotate(rot)
 p('M-22 -277L26 -265L29 -218L-25 -211Z','#a76c52')
 if(vet){
 p('M-70 0Q-50 -70 -62 -194L-36 -244L-42 -268L-8 -265L42 -216L52 -219L72 -163L62 -5L97 46L40 52L-3 82L-12 46L-21 83L-122 93Z',g(-72,0,64,0,'#354e67','#192d42','#283e51'))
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
 at(23,-298,.86,-.17,.95);guest21(c,2,0,0,1.15,t,'head');end()
 }
 arm(1)
 end()
 }
 if(shot==='kick'){
 let h=S(.416,.69),j=S(.42,.49)-S(.49,.58)
 at(-8+j*4,-18+5*j,1.035)
 wall()
 r(300,44,335,808,I)
 r(317,59,335,763,g(327,0,565,0,'#304953','#0c1423'))
 for(let i=0;i<5;i++)r(338+i*45,96,40,378,'#6f74771a')
 r(285,21,29,826,g(285,0,311,0,'#241a1e','#8a5c40','#352424'))
 at(317+306*h,58+130*h,1-.85*h,0,1-.34*h)
 r(0,0,366,781,g(0,0,366,0,'#3b2726','#794d36','#463336'))
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 let x=28+i*161,y=31+j*370;r(x,y,144,334,'#231e21');r(x+10,y+12,123,321,'#6a422f');r(x+18,y+17,109,306,'#49302a');r(x+6,y+4,121,5,'#b08155')
 }
 r(31,348,27,73,'#271b1b');e(47,369,16,16,'#9a7953');p('M45 369H108',null,'#d3ae6a',11);end()
 figure(108,535+26*S(0,.26)-35*S(.27,.48)+17*S(.52,.7)-7*S(.7,1),.92,true)
 if(h>0)for(let i=0;i<14;i++){let d=(u-.416)*1.85;at(311+(i*67%190-75)*d,507+395*d*d-(i*33%383)*d,1,d*(i+3));p('M0 0L6 6L-12 3Z','#c39664',null);end()}
 halo(470,473,243,530,'#80b4d034');end()
 }else if(shot==='run'){
 let x=81+u*651
 at(-500*u,0);wall();at(190,0);stairs();end()
 const phase=u*651/642*2*PI
 figure(x,533+15*cos(phase*2-1.82),1,false,phase)
 end()
 }else{
 wall();stairs()
 let shock=shot==='shock',h=shock?1:S(.16,.56),a=shock?1:S(.51,.98)
 at(shock?-109-42*S():0,shock?-96-64*S():0,shock?1.54+.14*S():1)
 let X=98+76*h-30*a,Y=189+14*h-21*a
 let ax=shock?391+24*flash:387+43*h-39*a,ay=280+47*h-40*a+8*sin(t*5)
 let stretch=shock?1:S(.02,.36)
 at(X,Y,1.17,shock?0:.13*(h-a));c.translate(-270,-100)
 turnaround(c,'three',{hideArm:1,cool:.67,stress:1-.61*flash,gazeX:.7-1.57*flash,gazeY:.4*flash,blink:shock?sin(PI*S(.08,.26)):0,tilt:.1-.19*flash})
 end()
 at(ax,ay,1.13,.16-.25*h+.07*flash)
 p('M-107 540L-95 246L-88 115L-27 69L32 57L103 103L112 320L81 493Z','#252531')
 limb(71,119,139,250,29,...leather);limb(139,250,112,381,29,...leather);fist(111,389,.13)
 p('M-93 370L-74 244L-98 123Q-101 86 -31 62L42 59L89 95L99 162L86 236L100 359Z',g(-88,0,100,0,'#ab6847','#64372a','#89452e','#4c2822'))
 p('M-39 44L41 45L41 94L21 224L-41 109Z','#171a22')
 p('M-47 59L-65 89L-30 116L-53 116L24 231ZM46 54L74 91L55 107L68 113L22 231Z','#995237')
 p('M25 215L33 359M-72 256L-16 219M51 231L88 251',null,'#e5ba87',3)
 guest21(c,2,0,0,1.16,t,'head')
 limb(-83,121,-108,239,32,...leather);limb(-108,239,-54,344,29,...leather);fist(-48,353,-.4)
 end()
 const sx=X+94,sy=Y+185,wx=ax-116-89*(1-stretch)-62*flash,wy=ay+119+139*(1-stretch)+119*flash
 const ex=sx+42-24*h-34*(1-stretch),ey=sy+121
 limb(sx,sy,ex,ey,36,...blue);limb(ex,ey,wx,wy,31,...blue)
 at(wx,wy,1.1,-.23+.37*flash)
 p('M-17 -13L6 -23Q23 -35 35 -27L51 -21L52 0L36 9L18 15L-8 18Z','#cc906e')
 for(let i=3;i>=0;i--){at(21,-24+i*9,1,.03*i+.09*flash*i);p('M0 0Q26 -3 31 7Q35 18 26 14L22 9L0 10','#dfa37c','#6a4038',1.5);end()}
 p('M-10 -16Q-6 -21 6 -26L14 -40Q25 -45 24 -32L21 -20L8 -10','#e6a982','#61352f')
 end();end()
 }
 r(0,0,540,960,'rgba(8,22,45,'+(.29-flash*.27)+')')
 halo(80,260,385,427,flash>.1?'#ffc67042':'#80bee730')
}
c.restore()
}

