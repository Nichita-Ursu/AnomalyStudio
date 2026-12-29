// Нагрудная камера Ветрова. Отражение сохраняет ракурс из первой серии.
window.mirror4=function(c,n,t,u,T){
 const {at,S,lens,rect:r,word:w,p,g}=fx20, {sin,cos}=Math, k='#121721',cream='#fff3d5',brass='#daa866'
 const oval=(x,y,a,b,color)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=color;c.fill()}
 const path=(d,f,width=1.3)=>p(d,f,k,width),line=(d,f,width=1)=>p(d,null,f,width)
 function light(x,y,z,a,b){
  let fill=c.createRadialGradient(x,y,z*.09,x,y,z);fill.addColorStop(0,a);fill.addColorStop(1,b)
  r(-420,-480,1450,2000,fill)
 }
 function clip(x,y,d,h,fn){c.save();c.beginPath();c.rect(x,y,d,h);c.clip();fn();c.restore()}
 function floor(){
  r(-400,-500,1440,1980,g(0,0,200,910,'#291c24','#996643','#352731'))
  for(let j=-6;j<12;j++){
   let x=76*j+35
   r(x,-430,3,1900,'#261821');r(x+3,-430,1.8,1900,'#ce885e')
   for(let i=0;i<9;i++)line('M'+(x+9+i*7)+' -416q'+sin(72*i+54*j)*14+' 94 0 163t0 373t0 187t0 344t0 198t0 360','#2113204d',1.06)
   r(x,200+41*(j%4),76,2,'#2a181d');r(x,686-56*(j%3),76,2,'#31232a')
  }
 }
 function frame(){
  for(let side of [0,1])at(side*540,0,side?-1:1,()=>{
   r(-160,-150,219,1300,g(0,0,58,0,k,'#80472a','#d4a461','#2d1f24',brass,k))
   for(let i=-4;i<39;i++){
    let y=i*29
    oval(29,y,7,13,'#241420aa');oval(27,y-4,3,6,'#ebc480')
    line('M15 '+y+'q13 22 27 0','#ba8e50',2)
   }
  },0,1)
 }
 // Local origin is the point where the lipstick touches the cheek.
 function hand(){
  let skin=g(37,-22,68,21,'#ffe2b6','#e8a675','#9a5245')
  path('M79 -11Q62 -24 48 -18L29 -11L21 0L28 16L44 24Q60 27 81 14Z',skin)
  path('M1 1Q-2 -1 2 -4L6 -6H19V5H4Z',g(0,-5,0,4,'#8a071d','#ff5160','#a50b29'),.7)
  line('M4 -3L13 -4','#ffd3ad',1)
  path('M14 -7H36V7H14Z',g(0,-7,0,7,'#947141','#ffe7a3','#986737','#fbdb94','#5a352b'),.8)
  path('M27 -9H65Q68 -8 68 0T65 9H27Z',g(0,-10,0,10,'#0d111c','#5b5160','#17131f','#080a12'),1)
  r(29,-8,2,16,brass)
  for(let j=0;j<3;j++){
   at(32+j*8,13+j*2,.98-j*.08,()=>{
    path('M1 -3Q-4 -12 -9 -6Q-12 -2 -8 3L0 8Q6 12 12 8L15 3Z',skin,.83)
    line('M-7 0L-3 2M1 5L3 3','#955146',.7)
   },-.24*j)
  }
  path('M70 -9L51 -23Q45 -26 36 -22L23 -15Q18 -13 20 -8Q22 -6 26 -7L43 -12L48 -6Q51 -1 55 0',skin,1.05)
  path('M71 12Q63 0 51 -2L35 -2Q27 0 30 6Q32 10 38 10L48 11Q54 18 65 18',skin,1)
  path('M33 1Q29 4 33 7L39 7L40 2Z','#f8d2ae',.5)
  line('M44 2L43 7M47 4L46 7M25 -14L28 -10M57 10L66 14','#914c40',.8)
  path('M72 -17L91 -19L92 19L70 17Z','#eee2d4',1)
  path('M80 -22Q104 -26 191 -20L198 24L96 19L81 23Z',g(79,-21,78,22,'#547565','#243f3b','#122728','#0c1722'))
  line('M84 -19L85 19M115 -18L100 -3M134 -17L107 -1M114 18L144 11','#0c1b21',1.25)
  line('M83 -20L119 -21','#cbe1c782',1.2)
  for(let i of [94,106,118]){oval(i,10,5,5,k);oval(i,10,4,4,brass);oval(i-1,8,2,1.5,cream)}
 }
 function reflected(q,v,tilt){
  floor()
  // Pavel leans forward, with his raised elbow behind the hand.
  at(302,218+v*12,1.37,()=>{
   path('M-95 152L90 143L143 249L62 320L-68 254Z','#161d27')
   guest21(c,1,0,0,1,.69+v)
   path('M72 89Q102 72 112 113L127 193Q130 228 106 233L83 223L67 134',g(68,108,138,116,'#142e2b','#375a4d','#15282b'))
   line('M111 110L119 183M83 191L114 176L90 198','#0e191c',1.4)
   line('M88 86Q105 89 109 111','#a5b6a0',1)
  },-.19+.12*v)
  // Keep Gromov's facial geometry, including the -0.10 tilt in guest21.
  at(190,439,1.72,()=>{
   oval(-6,11,64,80,'#120d17ac')
   guest21(c,0,0,0,1,0,'dead')
   at(0,0,1.03,()=>{
    let x=-40+q*79,y=14+24*4*q*(1-q)
    clip(-51,-10,51+x,78,()=>{
     p('M-40 13Q-28 28 -12 31Q13 39 39 12Q35 25 28 29L34 26Q22 42 4 41Q-23 44 -39 17L-32 23Z','#af0621')
     line('M-37 18Q1 62 39 14','#ee2839',2.7)
     line('M-28 29Q-15 42 1 43M24 36L35 24','#930a25',1.3)
    })
    at(x+v*113,y-46*v,1,()=>{
     oval(53,7,52,18,'#210f1b46');hand()
    },-.15+.18*sin(q*3)-.12*v)
   },-.1,1)
  },.29)
  r(-200,-140,1080,1320,'#152c4d47')
  light(231,382,620,'#ffc68016','#051327a7')
  at(tilt*83-55,0,1,()=>p('M-12 240L340 -48H466L-12 305ZM650 428L0 875V916L650 459ZM650 403L0 850V860L650 412Z','#c3daff1e'))
  frame()
 }
 function rec(stamp){
  let ts=(Math.floor(stamp*30)%30).toString().padStart(2,'0')
  for(let i=0;i<960;i+=5)r(0,i,540,1,'#192d4330')
  r(36,111,465,47,'#090f1bc4')
  oval(63,135,7,7,'#f95143')
  w('ВЕТРОВ  /  02.03',169,142,19,cream,'monospace')
  w('23:43:0'+Math.floor(stamp)+'.'+ts,391,142,20,'#cbe7ff','monospace')
  for(let j of [0,1])at(j?500:36,178,j?-1:1,()=>line('M0 33V0H33M0 485V518H33','#f1ffff99',2),0,1)
 }
 c.save();c.lineCap=c.lineJoin='round'
 if(n==='clean'){
  let panning=S(u,.79,1)
  lens(270+32*panning,452+6*sin(t*7)-70*panning,1.06+.34*panning,()=>table21(c,'clean',.025+.78*u,T))
  rec(2+u*1.5)
 }else if(n==='stairs'){
  let bob=sin(u*14)
  at(270,458+9*bob,1.16,()=>{
   c.translate(-275,-450)
   raid21(c,'run',u,T)
   light(188+154*u,252+bob*20,620,'#a9d9ff1c','#051125cc')
  },-.029*cos(u*14))
  rec(3.5+u*1.3)
 }else if(n==='mirror'){
  let z=S(u,.06,.74)
  lens(270+5*sin(6*u),452-40*z,1.01+.21*z,()=>{
   reflected(.19*S(u,.42,1),.5*(1-S(u,0,.57)),u)
   at(-45-180*z,0,1,()=>p('M0 -20H128L159 303Q266 344 222 960H0Z',g(0,0,226,0,k,k,'#0a111dea','#3b475b')))
  })
  rec(4.8+u*.96)
 }else if(n==='lipstick'){
  let swipe=S(u,0,.65),lift=S(u,.66,.96)
  lens(181+43*swipe,482-16*lift,2.56+.39*swipe,()=>reflected(.19+.81*swipe,lift,1))
  rec(5.76+u*1.03)
 }else if(n==='caught'){
  officeSet(c)
  r(0,0,540,960,'#0b1b39a3')
  let look=S(u,.36,.56)
  vet(205+14*S(u),2640+4*sin(t*3),2500,'three',{cool:.76,gazeX:.45-.75*look,gazeY:.84-.73*look,blink:sin(Math.PI*S(u,.28,.41)),stress:.36+.57*look,tilt:.12-.13*look})
  light(347,541,415,'#9bf0ff4d','#5999ff00')
  at(5,513+8*S(u),1,()=>{
   path('M-66 0H633V547H-66Z',g(0,0,56,405,'#292d39','#0d1621'),4)
   r(-54,3,672,3,'#79949f')
   clip(22,22,476,356,()=>{
    at(22,22,.89,()=>{c.translate(0,-152);reflected(.64,0,.86)})
   })
   r(37,37,86,29,'#0c0e17af');w('ПАУЗА',80,57,15,cream)
   r(35,355,445,3,'#b1c1c9');r(35,355,344,3,'#e03b36');oval(379,356,5,5,cream)
  },-.04)
 }
 c.restore()
}
