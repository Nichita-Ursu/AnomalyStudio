// The mirror, the garage, the arrest. Coordinates in half-resolution units.
window.garage4=function(c,n,t,u,T){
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
 const blue=['#26374c','#61849a'],leather=['#1d382f','#507364'],pants=['#202d3a','#4d5b6a']
 // Dynamic profile. Local origin at pelvis, leg endpoint is the boot pivot.
 function figure(x,y,k,vet,phase=0,lean=.23){
 let rot=lean+.03*sin(phase*2),swing=.17*sin(phase)
 at(x,y,k)
 e(0,(floor-y)/k,144,12,'#0b111884')
 function leg(j){
 let a=phase+j*PI
 let Kx,Ky,Fx,Fy,roll
 let z=(a/(2*PI)+100)%1,f=max(0,(z-.31)/.69),lift=sin(PI*f)**2
 Fx=104-668*z+668*f*f*(3-2*f);Fy=(floor-y)/k-25-lift*(219-143*f)
 roll=lift*(2.41-3.1*f)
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
  let clr=vet?blue:leather
 limb(2,-209,ex,ey,38,...clr);limb(ex,ey,wx,wy,31,...clr)
 if(!vet&&j===1)weapon(wx,wy,.59,.3);else fist(wx+13,wy-9,-.5)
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
 p('M-74 24L-61 -95L-75 -201Q-61 -229 -22 -246L38 -240L76 -215L67 -106L80 21Z',g(-72,0,73,0,'#476855','#253e38','#192832'))
 p('M-33 -247L35 -248L55 -214L50 -124Z',I)
 p('M-46 -263L12 -236L67 -145L-16 -197L-3 -204L-45 -219Z','#355f52')
 p('M-72 -3L76 -5L77 22H-72Z','#142724')
 p('M47 -179L59 -22M-51 -54L-13 -95M-49 -48L-9 -89',null,'#d6ac7d',3)
 at(21,-301,1.04,-rot*.72+.053*sin(phase),1.03)
 profile()
 end()
 }
 arm(1)
 end()
 }



const floor=698
function profile(){
 p('M-39 32Q-62 -39 -3 -63Q47 -68 47 -8L61 19L48 23L50 39Q49 64 29 61L-1 57L-28 36Z',g(-36,0,47,0,'#914735','#edaa78','#ffdea2'))
 p('M-39 35Q-89 -26 -47 -54L-54 -61Q-11 -82 26 -65Q61 -71 51 -29L32 -44L24 -37L5 -45L-7 15L-27 5Z',g(-43,-64,27,-10,'#302128','#745447','#251f26'))
 l('M-46 -38Q-39 -61 8 -57M-48 -26Q-45 -52 12 -53M9 -55Q34 -48 42 -54','#b38155')
 p('M-10 -32L1 -37L-7 13L-21 3Z','#c5b596')
 p('M-12 1C-44 -20 -35 39 -12 24','#d9936d');l('M-25 2Q-17 -3 -19 13L-23 15','#65382f')
 p('M16 -15Q26 -21 40 -14L44 -9L13 -10Z',I)
 p('M18 5Q31 -6 42 3Q32 14 18 5','#ffecd8');e(36,4,4,5,I)
 e(37,5,13,16,'#bbecf930');l('M-13 0L24 4M24 4a13 16 0 1 1 26 0a13 16 0 1 1 -26 0','#fdd790',3)
 l('M30 36L47 32M31 41L44 40M24 23Q30 26 34 32','#713a34')
}
function weapon(x,y,z,a){
 at(x,y,z,a)
 p('M-23 -50H107L108 -24L50 -20L34 -6L24 0L13 29L-24 23L-13 -20L-23 -24Z',g(0,-50,0,29,'#b2c1c2','#283445','#192332','#58616f'),I,3)
 r(-20,-45,126,3,'#ccd1cc');r(4,-39,96,9,'#2d3443');r(89,-54,8,6,I)
 for(let j=0;j<6;j++)l('M'+(-15+j*4)+' -39l3 12',I,2)
 p('M52 -20Q55 5 39 6H21L25 0H40Q47 0 47 -21Z','#78868a')
 p('M-32 12Q-32 -11 -21 -22L13 -16L37 -12Q46 -6 39 -2L23 -3L20 22Q15 33 -18 23Z',g(0,-26,0,23,'#f7c392','#c67b57','#985245'))
 for(let j=0;j<3;j++)at(9,j*9,1),p('M13 -5Q19 0 13 4L-4 3Q-13 -1 -5 -6Z','#e9ad80','#824135',1.4),end()
 p('M-22 -7L-9 -21L13 -21Q21 -19 13 -13L-2 -10L-7 2','#f1bc96','#8c5238')
 end()
}
function mirror(){
 let duck=n==='duck',rise=duck?1:S(.12,.84),fall=duck?S(.17,.56):0,v=duck?max(0,u-.46):0,shake=sin(v*71)*Math.exp(-12*v)
 at(270+14*shake,380+6*shake,1+.14*(duck?1:S()),-.042+.035*shake)
 c.translate(-270,-380)
 r(-103,-93,764,1255,'#27272c')
 r(40,47,486,853,g(0,35,500,659,'#283549','#766453','#4c4745','#142332'))
 for(let j=0;j<12;j++)r(52+j*41,47,3,860,'#17142163')
 for(let j=0;j<3;j++){
  r(45,45+j*186,478,16,'#281b1e');r(45,60+j*186,478,3,'#f1ba8787')
  for(let i=0;i<6;i++){let x=53+i*76,y=165+j*186
   r(x,y,72,65,'#877049');r(x-1,y,74,6,'#504132');r(x+25,y+17,28,14,'#ecd3a8');r(x+32,y+22,15,4,I)}
 }
 glow(379,158,250,292,'#ffd77b68')
 at(347-22*rise,290+12*rise,1.65+.12*rise,.05-.11*rise)
 r(-96,216,195,224,'#173031')
 guest21(c,1,0,0,1,T)
 let x=46-113*rise,y=225-157*rise
 limb(86,104,105,172,31,'#1a3129','#416354',true)
 limb(105,172,x,y,26,'#153529','#577564')
 at(x,y,-.84,.03-.63*(1-rise),.84);weapon(0,0,1,0);end()
 end()
 r(40,47,486,853,'#6198b825')
 for(let x of [0,378,467])at(x,43,1),p('M0 0H66L-218 786H-304ZM74 0H91L-196 786H-212Z','#cbf0ff16',null),end()
 for(let x of [-45,500]){
  r(x,-100,104,1210,g(x,0,x+104,0,'#372732','#965333','#372732'))
  for(let j=0;j<63;j++)r(x+5+j*11%91,1007*j%879,2,60+j%59,j%3?'#29151f62':'#dfaf7450')
  r(x+5,-100,3,1210,'#e6ad65');r(x+94,-100,5,1210,'#dba969')
 }
 r(-60,-65,740,134,'#492937');r(-60,62,740,5,'#eba663')
 if(v>0){
 for(let j=0;j<21;j++){
  at(239,350,1,j*.3+.083*sin(73*j))
  let L=110+171*(1+sin(j*17))
  l('M0 0L41 -4L67 8L115 3L'+L+' -23M67 8l12 37l36 8','#e1f8ffc7',1.4+j%3*.53)
  if(j%3===0)p('M0 0L41 -4L67 8L115 3L104 54L59 22Z','#0c131bf3','#cfedff')
  end()
 }
 }
 // Vetrov clears the line of fire before the round hits the glass.
 at(102-42*fall,585+355*fall,2.08,.08+.39*fall)
 p('M-169 282L-141 50L-62 8L-26 -48L44 -28L72 13Q102 40 106 121L154 287Z',g(-106,0,88,0,'#192537','#304b66','#101e2e'))
 p('M-69 -8L-63 -42L14 -56L61 -29L45 38L8 -2Z','#293c53')
 l('M-62 -38L14 -53L56 -27M71 12Q97 33 100 107','#9ebed2')
 head(c,-3,-136,124,duck?'profile':'back',{tilt:.04+.19*fall,stress:1,blink:fall,cool:.4})
 end()
 end()
 if(v>0){
 for(let j=0;j<85;j++){
  let a=j*47.39,d=(200+j*23%1017)*v
  at(233+cos(a)*d,343+sin(a)*d+1347*v*v,.14+j%9*.11,a+v*(j%8+4))
  p('M-8 -4L6 -20L8 -1L-3 20Z','#b6e0f5a6','#e7ffff',1.4)
  end()
 }
 c.globalAlpha=max(0,1-v*17);r(0,0,540,960,'#fff5d5e8');c.globalAlpha=1
 }
}

function hearse(x,y,z){
 at(x,y,z)
 e(0,-6,531,35,'#080f1ca5')
 p('M-511 -87L-505 -210L-466 -275L167 -273Q202 -273 243 -248L347 -170L478 -144Q502 -138 504 -93L495 -56H-501Z',g(0,-275,0,-50,'#8e9dae','#28354a','#161e2a','#39465a','#0f1724'),I,5)
 p('M-476 -172L-449 -251H105V-174ZM123 -249H182Q196 -248 302 -173H123Z',g(0,-249,0,-176,'#17202f','#445775','#101620'),M,3)
 for(let j=-437;j<100;j+=15)l('M'+j+' -248q-14 34 -4 70','#8597a638',5)
 for(let x of [-278,-102,112])r(x-4,-251,8,188,'#131626')
 r(-495,-163,876,4,M);r(-473,-107,926,4,'#688399')
 r(139,-143,32,6,'#97b4be');r(466,-137,27,17,'#f3d9b6')
 r(-505,-172,22,79,'#912534');r(-505,-145,21,8,'#f7c287')
 for(let x of [-321,336]){
 e(x,-58,71,71,I);e(x,-58,49,49,'#667584');e(x,-58,37,37,'#131722')
 at(x,-58,1)
 for(let j=0;j<9;j++){c.rotate(PI*2/9);r(-4,-38,8,32,'#818c99')}
 e(0,0,13,13,M);end()
 }
 at(-187,-212,1);p('M0 -32Q-18 -12 0 6Q18 -12 0 -32M0 20Q-2 -4 -32 -5Q-12 -10 0 4Q12 -10 32 -5Q2 -4 0 20','#e4bc73',null);end()
 end()
}
function hall(scroll){
 r(-53,-74,670,1246,g(0,0,0,940,'#101b30','#546775','#192536','#4c6174','#152639'))
 for(let y=51;y<555;y+=37){r(0,y,540,3,'#12233773');r(0,y+4,540,1,'#cde7f24f')}
 for(let j=-1;j<4;j++){
 let x=j*350-scroll*.49%350
 r(x,0,27,612,'#23384a');r(x,0,6,612,'#547592')
 r(x+9,63,328,7,'#91adb9')
 r(x+57,120,215,25,'#141e27');r(x+65,137,197,9,'#def2fe')
 glow(x+153,143,207,92,'#b6eaff88')
 p('M'+(x+67)+' 146l-152 450h499l-151 -450Z','#dffaff11',null)
 }
 for(let j=-1;j<7;j++)at(190*j-scroll%190,631,1),p('M0 0H16L-93 315H-121Z','#f5bb7747',null),end()
 for(let j=0;j<90;j++)r((j*97+9000-scroll)%653-58,630+j*179%326,19+j%60,1+j%4,'#85a7bc40')
}
function chase(){
 const z=.752,dist=t*1.63*668*z,x=135+161*u,scroll=dist+135-x
 hall(scroll)
 for(let j=-1;j<4;j++)hearse(j*815-scroll*.82%815+239,602,.78)
 for(let j of [0,1]){
 let a=1.63*t+j*.42
 figure(x-213*j,floor-(306-16*cos((a-.154)*4*PI))*z,z,!!j,2*PI*a,.22+j*.03)
 }
 for(let j=-1;j<3;j++)hearse(j*1334-scroll*1.44%1334+398,1050,1.15)
 glow(402,171,270,341,'#b1dffc35')
}
function intercept(){
 hall(0)
 r(53,111,451,516,I);r(68,129,421,497,g(0,126,0,625,'#1e3b59','#9ebcd5','#cfdfdf'))
 for(let j=0;j<150;j++)e(69+(j*179+849-t*42)%406,133+(j*79+t*76)%488,1+j%3,2+j%3,'#effaffca')
 for(let j of [-1,1])at(270,0,j,0,1),hearse(737,749,1.04),end()
 const h=S(.05,.62),v=S(.22,.75)
 at(103+211*h,325+13*sin(h*PI),1.28+.39*S(),-.14+.16*h)
 r(-83,176,176,338,'#172537')
 p('M-213 281L-163 125L-64 60L53 45L136 115L176 323Z',g(-157,177,151,177,'#1e2e46','#375374','#1e3048'),I,4)
 p('M-144 124L40 171L149 127L150 142L39 188L-152 142Z','#abbdd2')
 p('M-65 -41Q-50 -105 40 -58L67 -2L36 72L-12 81L-54 40Z',g(-63,0,56,0,'#9e5945','#ecad7a','#994a39'),I,3)
 for(let j of [-1,1])at(-10+26*j,0,j,.13*j,1),p('M-17 1Q3 -11 17 -2Q6 7 -17 1','#f7e7c8'),e(-3*j,0,6,6,I),p('M-18 -8L-10 -16L17 -22L21 -16Z','#251e21'),end()
 p('M-11 2L-24 27L-8 30M-29 49Q-5 35 11 42',null,'#642c29')
 p('M-72 -53Q-64 -119 0 -121Q67 -120 77 -54L64 -18L-64 -32Z','#1b2534')
 p('M-75 -55Q-24 -70 78 -46L73 4Q-17 -38 -76 -26Z',g(-70,0,73,0,'#455268','#141e2f'))
 for(let j=0;j<19;j++)l('M'+(-71+j*8)+' '+(-53+9*j*j/324)+'l-1 24','#0b102099',1.5)
 p('M-100 40L-8 79L80 21L90 74L17 145L-81 106Z','#172436')

 let x=-84+43*v,y=227-167*v
 sleeve(-110,130,x,y,43,true,true)
 sleeve(116,117,78,198,42,true);sleeve(78,198,x+17,y+33,41,true)
 glove(x+13,y+35,.81,-.38)
 at(x,y,.9,-.31+.28*v)
 glove(-12,22,.91,-.3)
 p('M-22 -28H18V4H14L13 45H-12L-18 3H-22Z','#354455',I,4)
 r(-18,-24,32,4,M);e(-3,-9,11,11,'#728392');e(-3,-9,8,8,'#070812')
 end();end()
 at(38+18*S(),457+105*S(),2.04,.03-.23*S())
 p('M-127 250L-117 105Q-100 81 -38 63L-23 28H28L42 58L98 79Q128 86 134 253Z',g(-77,74,114,124,'#101e22','#295144','#1a3330'))
 p('M-34 27Q-58 -39 -29 -60Q4 -78 38 -54Q67 -26 40 18L22 51L-24 48Z',g(-11,-69,12,48,'#68493f','#251f26','#1c151d'))
 p('M32 -15L44 -22L42 10L31 28Z','#c1a68b')
 p('M-48 73L-37 42L28 41L58 73L13 60Z','#3e6151')
 l('M-39 45L28 42L47 60M55 71Q118 79 119 112','#9fb79f')
 end()
 glow(445,172,228,325,'#8ebce746')
}

function arrest(){
 let h=S(.07,.53),k=S(.49,.71),away=S(.74,.99)
 at(270,432,1.03+.12*S(),-.125+.13*S())
 r(-456,-615,910,1348,g(-300,-276,300,-195,'#17232a','#344f41','#1c342d','#3f5c51','#142124'))
 l('M0 -580V201M4 -580V201','#121c24',2)
 for(let j of [-1,1]){
 at(0,0,j,0,1)
 p('M5 194L153 146L286 198L473 94V657H3Z',g(13,0,292,0,'#16212f','#354453','#192631'),I,3)
 p('M177 -559L228 -182L151 -295L253 -16L316 -281','#0c182052',null)
 end()
 }
 for(let j of [-1,1]){
 at(j*(101+(j>0?38*(1-h):0)),j*15,j,-j*.19,1)
 limb(115,-492,0,-69,82,'#1b382e','#5a7c67',true)
 r(-48,-99,97,34,'#e0d2b8')
 p('M-52 -83L52 -83L45 19L63 74L42 143L12 154L-39 128L-62 74L-48 14Z',g(-55,-21,55,23,'#914e41','#e7a879','#f9cca1','#bf735a'),I,3)
 for(let d=0;d<4;d++){
 at(-39+d*25,87-d*4,1,.06*d)
 p('M-12 7L-8 38L2 58Q15 65 15 49L12 34L11 9L6 -2',g(-2,-6,3,60,'#f2b183','#bc664c','#8d4339'),'#79372c',1.8)
 l('M-6 25L7 21M-3 33L7 30','#994134',1.6)
 end()
 }
 p('M-43 28Q-92 83 -37 116Q-19 123 -17 108L-30 91L-20 65','#e8a278','#753724')
 let steel=g(-67,0,62,0,'#3c4e61','#f6f4db','#566777','#283848','#bfd3d9')
 at(-60,-44,1,j===1?1.73*(1-k):0)
 p('M-1 -8Q81 17 118 -8L118 21Q74 44 -2 20Z',steel,I,3)
 l('M7 -1Q81 19 110 -1','#d6e3e6',2);e(96,13,5,5,I)
 end()
 p('M-68 -64H-35L-37 -4L-72 -12Z',steel,I,3)
 e(-52,-30,8,7,I);r(-54,-28,4,11,I)
 end()
 }
 for(let j=0;j<5;j++){
 let q=j*.25
 at(-34+q*(68+38*(1-h)),-38+31*q+sin(PI*q)*9,1,.27)
 let path=j%2?'M-11 0H11':'M-10 -6H8A6 6 0 0 1 8 6H-10A6 6 0 0 1 -10 -6'
 l(path,I,8);l(path,M,4);end()
 }
 let x=143+108*(1-h)+141*away,y=-67+101*(1-h)+190*away
 sleeve(429,195,x+34,y+35,63,false,true)
 glove(x+22,y+12,1.14,.57)
 sleeve(-436,213,-164,-55,63,false,true)
 at(-168,-58,-1,.04,1);glove(0,0,1.17,.62);end()
 glow(183,-47,84,52,'#dbf5ff'+(k>.61&&k<1?'88':'00'))
 end()
}
c.save();c.lineCap=c.lineJoin='round'
if(n==='run')chase()
else if(n==='block')intercept()
else if(n==='cuffs')arrest()
else mirror()
c.restore()
}

