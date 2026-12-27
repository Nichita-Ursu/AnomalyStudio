// Gromovs' apartment. Facial expressions and right-handed cup prop share absolute scene time.
(()=>{
const ink='#161722',skin='#cf8860',br='#572f2a',gold='#ddaf61',light='#ffe1a8',blue='#79b4cd'
const {sin,cos,PI}=Math
let c,seed=1
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function smooth(x,a,b){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function at(x,y,k,a,f,sy=k){c.save();c.translate(x,y);c.rotate(a);c.scale(k,sy);f();c.restore()}
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function p(d,f,l,w=2){let a=new Path2D(d);if(f){c.fillStyle=f;c.fill(a)}if(l){c.lineWidth=w;c.strokeStyle=l;c.stroke(a)}}
function line(d,l,w=1.5){p(d,null,l,w)}
function oval(x,y,w,h,f,l,v=1.5){c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fillStyle=f;c.fill();if(l){c.strokeStyle=l;c.lineWidth=v;c.stroke()}}
function grad(x,y,X,Y,...cols){let g=c.createLinearGradient(x,y,X,Y);cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));return g}
function glow(x,y,r,s){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,s);g.addColorStop(1,s.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,g)}
function face(older,t,look,squint,blink){
 // Two different silhouettes, shared inner family features.
 let hair=older?'#8a8c89':'#3d241f',edge=older?'#c9c7b9':'#955e40'
 const sun=older?'#e2a578':'#f6b481',jaw=older?'#9a5a49':'#955240'
 for(let s of [-1,1])at(94*s,0,s,0,()=>{
 p('M-9 4Q6 -27 19 -11C32 5 15 48 3 51L-10 47Z',s===1?jaw:skin,ink)
 p('M1 12Q13 -14 15 3L10 19L5 18L8 28L1 39Z',br)
 line('M2 6Q13 -15 17 -5',s===1?blue:light,2)
 },1)
 p(older?'M-94 25L-99 -30Q-106 -131 2 -129Q102 -127 97 -36L93 35L86 86L55 120Q26 137 -37 128L-62 114L-85 89Z':'M-91 13L-89 -79Q-21 -155 90 -87L95 -15L81 65L40 117Q33 125 -18 125L-69 79Z',grad(-90,-15,98,13,'#c58158',sun,sun,'#b46f51',jaw),ink,2.6)
 p(older?'M-95 -45Q-92 -126 7 -123Q-54 -120 -64 -69L-76 -28Z':'M-90 -76L-62 -88L-69 -29Z','#ffd196')
 p(older?'M20 -114L75 -70L68 -12L49 19L73 32L47 60L56 89L14 127L48 121L83 84L91 30L94 -66Z':'M-56 -67L15 -54L42 -59L71 -23L64 -5L38 17L65 24L49 48L24 88L-17 110L31 119L78 62L91 -37L64 -99Z','#6b374158')
 p('M-80 22L-54 31L-36 30L-55 49L-73 42Z','#fbc48c')
 if(older){
 line('M-45 -79Q-2 -87 43 -78M-57 -66Q-15 -72 27 -69L53 -65M-33 -56Q-9 -60 17 -57','#91533e',1.4)
 line('M-37 -77Q0 -83 19 -79M-40 -65Q-6 -69 18 -66','#ffd396',1.5)
 }
 for(let s of [-1,1])at(0,0,s,0,()=>{
 if(older){
 p('M71 -96Q105 -85 101 -26L93 14L84 17L77 -27L85 -58Q87 -78 71 -96Z',hair,ink)
 for(let j=0;j<7;j++)line('M79 '+(-79+j*7)+'q14 15 12 35',j%2?edge:'#484454',1.4)
 }
 p('M10 -22L45 -35L73 -27L67 -6L48 8L24 3Z','#8444369e')
 p('M19 12Q45 22 65 9L52 22L31 22Z','#914b40a6')
 line('M16 11Q41 24 61 12M68 2L77 0','#894734',1.6)
 if(older)line('M29 24L55 25L65 19M70 10L81 13M66 8L80 6M18 32L43 57L50 81M55 53L64 76L57 94M63 88L51 105','#915038',1.3)
 const k=(1-blink)*(1-.28*squint)
 const aperture='M16 5 Q39 '+(5-23*k)+' 64 2Q43 '+(3+17*k)+' 16 5Z'
 if(k>.04){
 p(aperture,'#f5e6ce',br,1.4)
 c.save();c.clip(new Path2D(aperture))
 let x=39+look*s*9
 oval(x,2,9,10,older?'#777f72':'#845937',ink,1.5);oval(x,2,5.2,6.1,ink)
 oval(x-3*s,-1,2.2,2.2,'#fff2ca');c.restore()
 }
 line('M16 5 Q39 '+(5-23*k)+' 66 1',ink,3.4)
 line('M14 1Q33 -21 61 -10','#79362c')
 at(13,-19+s*1.6,1,-squint*.15,()=>{
 p('M-4 -6L41 -15L57 -4L39 -6L4 5Z',older?'#615c54':'#271920',ink,1.4)
 line('M1 -5L40 -13L49 -7M6 0L26 -7',edge,1.3)
 })
 if(older){
 p('M7 -11Q40 -20 78 -12L72 17Q41 32 15 17Z','#44698535','#21212a',4)
 line('M13 -10L57 -13L74 -11L72 -2M75 -7L95 -14','#af9a6b',2)
 p('M19 -10L33 -12L17 11Z','#fefad42a')
 }
 },1)
 if(older)line('M-9 -6Q0 -10 9 -6','#342822',5)
 p('M-9 -12L-15 20L-24 36L-16 44L5 47L20 39L22 33L10 16L6 -7L4 34L-16 34Z','#a45840')
 p('M-9 -7L-11 20L-16 32L2 32L-3 7Z','#ffd29a')
 line('M-21 31L-23 38L-10 42L0 47L12 43L20 39L20 32',br,2)
 p('M-17 41Q-13 34 -6 43ZM8 44Q12 34 18 40Z',br)
 p('M-28 75L26 75L7 85L-15 84Z','#b5644f')
 line('M-32 75L-8 72L2 74L11 72L31 76',br,2.4)
 line('M-9 80L11 80','#efa67c',1.4)
 p('M-18 91L17 91L6 96L-15 95Z',jaw)
 if(older){
 p('M-42 73Q-27 45 -4 49L1 52L5 49Q28 47 43 74L24 68L30 73L5 65L0 61L-8 66L-31 71L-21 66Z',grad(0,49,0,73,'#ada79a','#66605e'),br,1.6)
 for(let s of [-1,1])for(let j=1;j<5;j++)line('M'+s*j*4+' '+(51+j)+'l'+s*(5+j*3)+' '+(10+j),edge,1)
 line('M-37 104Q-5 116 27 106M-13 -41L-7 -26M14 -45L8 -31','#925340')
 }else{
 let state=seed;seed=952
 for(let j=0;j<198;j++){
 let x=rand()*132-66,y=30+rand()*91
 if(y>100-Math.abs(x)*1.16&&y<121-Math.max(0,Math.abs(x)-22)*1.22)line('M'+x+' '+y+'l-1 2','#512e2780',1.25)
 }
 seed=state
 p('M-89 17L-102 -59L-92 -56L-99 -92L-78 -89Q-108 -142 -32 -135L-46 -149L27 -137Q108 -142 92 -77L102 -84L90 14L78 -18L76 -65L41 -64L49 -72L-29 -58L-13 -70L-69 -62L-77 -28Z',grad(-90,-130,50,-14,'#67402c',hair,'#231b24'),ink,3)
 for(let j=0;j<8;j++)line('M'+(-87+j*5)+' '+(-105+j*5)+'q'+(42-j*3)+' '+(-48+j*5)+' 114 -17',j%3?'#231f24':'#96634a',1.8)
 line('M79 -102Q96 -86 81 -54L88 -11M68 -123L82 -114',blue,1.6)
 }
 line('M93 15L83 53L80 67M84 -29L88 -17',blue,1.6)
}
window.viktor=(ctx,x,y,h)=>{c=ctx;at(x,y+h*.5,h/260,0,()=>face(true,0,0,.12,0))}

function room(t,door){
 box(0,0,540,960,grad(0,0,0,800,'#243037','#68523b','#332826'))
 for(let i=0;i<24;i++){box(i*25,0,8,770,'#a088651f');box(i*25,0,1,770,'#1c11172f')}
 for(let y of [74,82,672,690])box(0,y,540,6,'#2d2420')
 if(door){
 box(158,115,337,765,'#1a1920');box(168,123,316,752,'#724933');box(184,145,286,740,grad(170,160,425,527,'#162530','#496073','#202534'))
 box(217,184,218,478,'#191d29');box(228,193,198,452,'#394959')
 for(let x=239;x<412;x+=55){box(x,207,48,429,'#192838');box(x+3,211,41,423,'#2a3a45')}
 oval(402,451,8,9,gold,ink)
 p('M185 826L218 654H436L470 826Z',grad(0,650,0,825,'#343440','#615546'))
 glow(340,204,269,'#84c5e742')
 box(477,129,3,725,'#b59762')
 }else{
 box(336,90,226,503,'#201e24');box(349,107,192,461,grad(0,107,0,570,'#132136','#4d7095'))
 for(let i=0;i<4;i++){
 let h=218+rand()*132
 box(348+i*54,h,58,570-h,'#213140')
 for(let j=h+9;j<548;j+=27)for(let k=0;k<2;k++)box(355+i*54+22*k,j,13,17,rand()<.3?'#e0b373':'#141e2a')
 }
 for(let i=0;i<40;i++)box(354+(i*23)%191,116+(i*71+t*68)%423,1,18,'#93ceff55')
 box(430,96,12,482,'#211c23');box(343,232,198,12,'#282327');box(317,566,226,16,'#392421')
 p('M465 91Q511 330 470 640H540V91Z',grad(472,0,537,0,'#352531','#764644','#3a2534'))
 glow(391,295,236,'#7dcbff33')
 }
 box(0,146,139,518,'#2c211d');box(0,152,131,504,'#795033');box(0,160,123,490,'#21181b')
 for(let j=0;j<4;j++){
 let y=260+117*j
 for(let x=-8;x<111;){
 let w=9+12*rand(),h=74+24*rand()
 box(x,y-h,w-1,h,['#68423a','#6c5339','#263e42','#323746'][Math.floor(rand()*4)])
 for(let k of [9,15,57])box(x+1,y-h+k,w-4,1,'#bfa874')
 x+=w
 }
 box(0,y,125,11,'#5a3726');box(0,y,121,2,'#af8150')
 }
 if(!door){
 box(138,114,163,132,'#281b17');box(144,120,151,120,'#97733e');box(149,125,141,110,'#3f2c20')
 if(window.print17)window.print17(c,219,180,129,0,0)
 }
 // Reading lamp
 box(63,449,10,258,'#95703f')
 p('M17 335L106 335L146 467H-12Z',grad(0,0,135,0,'#875532','#ffe795','#a97542'),ink)
 for(let i=0;i<9;i++)line('M'+(17+i*11)+' 338L'+(-10+i*19)+' 466','#77453157')
 oval(67,466,79,7,light,'#8a5739')
 glow(72,461,247,'#ffac47a0')
}
function desk(y){
 box(0,y,540,960-y,grad(0,y,0,960,'#603a2b','#a16943','#54382d','#221f22'))
 for(let i=0;i<310;i++){let x=rand()*770-230;box(x,y+rand()*(960-y),60+rand()*197,rand()+.3,i%2?'#ffb27c24':'#2314253b')}
 for(let j=y+105;j<950;j+=148){box(0,j,540,3,'#39211dbb');box(0,j+3,540,1,'#f1bc795e')}
 glow(114,y+137,302,'#ffac504a')
}
function mug(t){
 line('M-45 -32C-104 -57 -110 -3 -47 16',ink,18)
 line('M-45 -32C-104 -57 -110 -3 -47 16','#eee1ba',13)
 p('M-54 -47L-43 35Q-42 49 1 49Q42 49 43 35L54 -47Z',grad(-54,0,51,0,'#c8af85','#fff1cc','#dfd5c2','#798394'),ink)
 p('M-52 -35Q3 -10 52 -35L52 -30Q0 -6 -52 -30ZM-44 25Q0 47 44 25L44 31Q0 51 -44 31Z','#28465d')
 for(let i=-2;i<=2;i++)at(i*17,10-i*i*2,.8,0,()=>{
 p('M-7 0L0 -9L7 0L0 9Z','#355577');oval(0,0,2,2,light)
 })
 oval(0,-47,54,12,'#eadcbd',ink,2)
 oval(0,-46,48,8,'#603224','#b9945e')
 line('M-30 -44Q-13 -40 4 -42','#d5985d')
 for(let i=-1;i<2;i++){
 let d=sin(t*3+i)*9
 line('M'+(i*21)+' -52q'+d+' -16 0 -35t0 -34','#f9ffef33',2.6)
 }
}
function grasp(k){
 // Wrist at -165, knuckles at -98, fingers curl inside handle.
 at(-35*k,-6*k,1,0,()=>{
 p('M-293 -80L-153 -38L-120 -51Q-97 -58 -79 -46L-71 -28L-75 8L-95 23L-150 17L-289 3Z',grad(0,-65,0,19,'#ffd195','#dd9065','#8f4e3d'),ink)
 p('M-268 -29L-154 4L-118 -10L-136 6L-101 18L-149 15L-268 1Z','#92503b')
 p('M-166 -28C-193 -16 -168 10 -149 -5C-160 -1 -178 -12 -166 -28Z','#ffdbb3','#b37252',.75)
 line('M-186 -29L-194 -13M-129 -35L-136 -21M-135 -32L-139 -25','#874b34',1)
 p('M-465 -184L-222 -90L-222 -75L-197 -70L-215 39L-251 36L-260 48L-458 27Z',grad(0,-92,0,37,'#40576b','#1e2d3b','#121823'),ink)
 p('M-201 -68L-220 38L-248 35L-227 -76Z','#213646',ink)
 oval(-222,19,5,5,'#806f53',ink)
 p('M-319 -117L-334 32L-357 33L-343 -128Z','#ba6934')
 line('M-231 -72L-256 32M-239 -55L-281 -76L-246 -34M-255 5L-310 -13',ink,2)
 for(let j=3;j>=0;j--)at(-94-j*1.3,-30+j*12,1,-.2+.04*j,()=>{
 p('M-19 -3Q-14 -10 -8 -8L14 -8Q25 -7 22 2L16 9L-10 7L-21 5',grad(0,-9,0,8,'#f7ba87','#c87550'),'#6d3d32',1.4)
 line('M-7 -6L-4 -1M11 -4L13 2','#9a5742',.95)
 })
 p('M-126 -17Q-117 -34 -111 -37L-93 -49Q-87 -53 -78 -50L-59 -39Q-51 -32 -63 -27Q-68 -24 -89 -32L-104 -13','#e9a173','#754034',1.7)
 p('M-75 -43L-61 -38L-64 -32L-78 -37Z','#ffd3a4','#a35841',1)
 })
}
function body(old,back=false){
 p('M-207 435L-203 138Q-198 87 -163 73L-62 27H61L167 75Q202 96 201 147L213 439Z',grad(-196,83,195,241,...(old?['#735348','#513636','#392734','#252230']:['#405965','#233548','#1e2938','#314458'])),ink,3)
 p('M-188 185L-159 120L-136 267L-157 229L-156 431L-203 429ZM159 130L180 251L160 222L197 351L201 423L137 427Z','#050a174f')
 p('M-54 10L-60 85L-4 171L59 88L53 3Z',skin,ink)
 p('M-48 24L52 27L54 98L-42 65Z','#703735')
 if(old){
 p('M-77 61L-1 110L68 56L0 266Z','#c1bba6',ink)
 p('M-59 53L-4 109L-42 145L-83 82ZM57 53L-4 109L33 139L82 70Z','#e3dbc1',ink)
 p('M-55 32L5 247L-4 381L-18 382L-18 270L-98 70ZM54 35L-17 256L-16 384H9L10 264L95 70Z','#4b3333',ink)
 for(let j=0;j<3;j++)oval(-2,278+j*42,6,6,'#8e745c',ink)
 for(let j=0;j<8;j++)line('M'+(-141+j*13)+' 195l3 221M'+(44+j*13)+' 203l-3 209','#b3856522')
 }else{
 p('M-97 48L-55 86L47 87L84 45L176 79L146 108L-151 108L-179 80Z','#bc6d37',ink)
 p('M-151 108L145 108L144 116L-149 116Z','#acb8b0')
 p('M-66 43L-47 71L1 92L49 72L63 43L78 108L-1 195L-82 111Z','#141f2c',ink)
 p('M-64 27L4 164L-96 95ZM63 27L0 165L92 91Z','#3a5261',ink)
 if(back)return
 line('M0 155L0 423','#8597a0',4)
 for(let j=0;j<40;j++)box(-3,165+j*6,7,2,'#151923')
 p('M-129 205H-40V279L-85 298L-131 284ZM-129 205H-39V225L-88 238L-132 225Z','#2e4355',ink)
 at(86,171,1,0,()=>{
 oval(0,0,32,31,'#142837','#d4974d',3)
 p('M-19 17L3 -7Q1 -21 15 -21L9 -12L15 -8L22 -14Q21 0 10 0L-11 23Z','#eab86d')
 })
 }
 line('M57 35L159 76Q192 88 196 129L199 161',blue,3)
 line('M-58 35L-170 80L-187 99',gold,2)
}
function hanging(side,u,back,old=false){
 const swing=back?sin(8*u)*side:sin(13*u)*side*.23
 const a=old?'#764a38':'#314961',b=old?'#513337':'#1c2e42',d=old?'#35212a':'#122131'
 at(158*side,102,1,-side*(.08+.09*swing),()=>{
 c.scale(side,1)
 p('M-39 37Q-54 -39 -3 -39Q38 -39 45 26L59 178L49 211Q5 243 -37 208L-47 155Z',grad(-48,0,54,0,d,a,b),ink,2.6)
 if(!old){p('M-43 74L48 61L52 89L-41 104Z','#b7642e',ink);line('M-40 111L52 96','#b2baae',5)}
 p('M-38 152L25 186L-12 175L-36 190Z',d)
 at(5,202,1,.16+.14*swing,()=>{
 p('M-34 -9Q-2 -33 46 -5L53 37L37 139H-32L-40 44Z',grad(-40,0,49,0,b,a,d),ink,2.4)
 p('M-37 6L16 40L-22 32L-28 59L-40 40ZM-32 105L34 69L-2 111Z',d)
 at(1,140,1,-.03,()=>{
 p('M-26 -6L25 -9L33 40L22 73Q17 84 11 79Q3 88 -3 82Q-13 87 -17 80L-25 72L-29 42Q-39 59 -45 49L-36 15Z',grad(-42,0,28,0,'#f8bc85','#c37a54','#92543e'),ink,2)
 line('M-27 40L-14 23M-14 50L-14 78M-1 52L-2 81M14 51L10 78','#784331',1.6)
 p('M-36 -25H40L38 6L-33 8Z',b,ink,2);oval(19,-8,4,4,gold)
 })
 })
 })
}
function lowerBody(u,back){
 for(let j of [-1,1])at(j*70,356,1,j*.04*(back?sin(7*u):1),()=>{
 let k=back?1+.048*j*sin(7*u):1
 c.scale(j,k)
 p('M-74 -29H78L60 248L57 289L44 558L-48 553L-60 270L-76 157Z',grad(-69,0,82,0,'#111b29','#304154','#16202d'),ink,3)
 p('M-59 212L42 260L-20 240L15 273L-58 248ZM-44 495L41 521L-48 536Z','#121f2c')
 line('M50 113L44 226M40 281L33 481','#627282',2)
 p('M-44 535L49 536L73 584L69 604H-52Z','#242026',ink,3)
 })
}

function portrait(old,u,t,ask=false){
 let blink=Math.max(0,1-Math.abs(u-.48)*25)
 let lean=ask?smooth(u,.22,.8):0
 at(0,-23+3*sin(t*2)+4*lean,1,0,()=>{
 body(old)
 hanging(1,u,false,old);if(old)hanging(-1,u,false,true);at(5*sin(3*u),-24+lean*9,1+.06*lean,.042*sin(t*1.6)-.058*lean,()=>face(old,t,old?(ask?.52-.59*lean:.45-.87*smooth(u,.26,.46)):-.38+.81*smooth(u,.46,.74),old?.32+.65*lean:.36,blink))
 })
}
window.visit=(ctx,shot,u,t)=>{
 c=ctx;c.save();c.lineJoin=c.lineCap='round';seed=132
 let door=shot==='son'||shot==='exit'
 room(t,door)
 if(shot==='mentor'||shot==='ask'){
 let q=shot==='ask'
 at(269,q?487:445,q?1.49+.21*smooth(u,0,1):1.02+.07*u,0,()=>portrait(true,u,t,q))
 if(!q){desk(703);oval(408,848,84,17,'#2d1b1b66');at(420,799,1,0,()=>mug(t))}
 }else if(shot==='son'){
 let k=.82+.3*smooth(u,0,.9),x=340-49*u,y=348+6*sin(13*u)-9*u
 at(x,y,k,0,()=>{lowerBody(u,false);portrait(false,u,t)})
 desk(807)
 // Forearm folds back in perspective. Hand/cup share a local frame.
 let X=x-59*k,Y=y+250*k+38*smooth(u,.74,1)
 at(x,y,k,0,()=>{
 p('M-159 89Q-210 81 -214 153L-239 246Q-248 283 -209 286L-169 256L-151 162',grad(-227,0,-146,0,'#172637','#394f62'),ink)
 p('M-219 170L-167 185L-168 204L-223 188Z','#b46633')
 line('M-223 191L-170 207','#bec8b5',5)
 })
 at(X,Y,.61*k,0,()=>{
 mug(t);c.save();c.beginPath();c.ellipse(-90,0,194,111,0,0,2*PI);c.clip();grasp(0);c.restore()
 })
 }else if(shot==='scar'){
 box(0,0,540,384,grad(0,0,0,385,'#29202a','#38485a','#1d2936'))
 for(let j=0;j<5;j++){box(0,j*81,540,4,'#101d2a');box(0,j*81+4,540,2,'#6e7a83')}box(122,0,11,370,'#94553a');box(138,0,3,370,'#d38a53')
 desk(371)
 let a=smooth(u,0,.56),b=smooth(u,.64,1)
 let x=385-29*a,y=343+176*a
 oval(x,621,124+40*(1-a),21,'rgba(47,20,20,'+(.14+.45*a)+')')
 at(x,y,2.02,0,()=>{
 mug(t)
 at(-216*b,-48*b,1,.17*b,()=>grasp(b))
 })
 }else if(shot==='exit'){
 let v=smooth(u,.04,1),k=1.04-.39*v,x=233+92*v,y=321-61*v+6*sin(15*u)
 at(x,y,k,0,()=>{
 lowerBody(u,true);hanging(-1,u,true);hanging(1,u,true);body(false,true)
 p('M-83 -13Q-107 -146 -34 -147L-38 -161L31 -146Q116 -145 80 -10L44 53L-57 44Z',grad(-80,0,80,0,'#71452d','#291d1e','#14141c'),ink)
 for(let j=0;j<10;j++)line('M'+(-60+j*13)+' -109l-5 66','#edbd872e')
 p('M-82 24L0 42L75 22L84 76L-83 76Z','#2a4151',ink)
 })
 box(486,139,54,572,'#352521')
 desk(693)
 oval(332,843,108,23,'#25151977');at(337,778,1.3,0,()=>mug(t))
 }
 c.restore()
}
})();


