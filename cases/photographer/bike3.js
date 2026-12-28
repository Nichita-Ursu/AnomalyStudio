// Warm Super 35 memory. World origin at the rear tyre contact.
window.bike3=function(c,shot,u,t){
 const {at,p,g,rect:r,word:w,S,thumb}=fx20
 const {sin,cos,PI,hypot}=Math,ink='#261e28',red='#b73829',ivory='#ffe7b3',skin='#f7b782'
 const still=shot==='free'?S(u,.54,.59):0
 const sec=still===1?.59*t/u:t, travel=sec*(shot==='release'?118:266),a=travel/61
 function e(x,y,h,v,col,edge,b=1){c.beginPath();c.ellipse(x,y,h,v,0,0,PI*2);c.fillStyle=col;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=b;c.stroke()}}
 function line(x,y,X,Y,f,b){c.strokeStyle=f;c.lineWidth=b;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function beam(x,y,X,Y,f,b){line(x,y,X,Y,ink,b+3);line(x,y,X,Y,f,b)}
 function glow(x,y,d,f){let z=c.createRadialGradient(x,y,0,x,y,d);z.addColorStop(0,f);z.addColorStop(1,f.slice(0,7)+'00');r(x-d,y-d,d*2,d*2,z)}
 function link(x,y,X,Y,b,d,f,h){
  const len=hypot(x-X,y-Y)
  at(x,y,1,()=>{
   p('M-'+b+' 2Q-'+b+' -'+b+' 0 -'+b+'Q'+b+' -'+b+' '+b+' 2L'+(d+2)+' '+(len*.78)+'L'+d+' '+len+'q-'+d+' '+d+' -'+(2*d)+' 0Z',g(-b,0,b,0,f,h,f),ink,1.6)
   line(-b+2,2,-d+1,len*.72,'#ffe7b37a',1.5)
   at(0,len,1,()=>p('M-'+d+' -16L5 -9L-'+d+' -11M'+d+' -17L-2 -6L'+d+' -10',ink+'77'))
  },Math.atan2(y-Y,x-X)+PI/2)
 }
 function joint(x,y,X,Y,len,side){
  const dx=X-x,dy=Y-y,d=hypot(dx,dy),q=side*Math.sqrt(Math.max(0,len*len-d*d/4))/Math.max(.1,d)
  return [(x+X)/2+dy*q,(y+Y)/2-dx*q]
 }
 function profile(girl){
  let hair=girl?'#783724':'#292033'
  p('M-16 -7L12 1L10 36L-16 40Z',g(-16,2,12,2,'#a45b47',skin),ink,1.6)
  p('M-30 -11Q-25 -40 10 -36Q31 -31 30 -4L37 5L30 9L28 22Q27 30 19 30L2 27L-20 11Z',g(-22,-10,32,15,'#ba674a',skin,'#ffdf9c'),ink,1.6)
  p('M-14 -1L-4 18L14 28L-8 24L-17 16Z','#bc6a50')
  if(girl){
   at(-30,-20,1,()=>{
    p('M2 -4Q-21 -21 -38 3Q-49 21 -74 9Q-61 26 -41 20L-51 28Q-27 30 -20 19Q-12 6 2 5Z',g(-41,0,-32,27,'#c16b35',hair,'#412236'),ink,2)
    p('M-10 -5Q-28 -9 -39 12L-25 2M-36 7L-60 16L-38 10','#efa962')
   },sin(6*sec)*.12)
   p('M-32 -4Q-38 -49 6 -42Q34 -40 35 -17L24 -19L29 -13L19 -17L18 -13L1 -19L-5 4L-11 -3L-22 21Z',g(-30,-28,4,0,'#cf7939',hair,'#4c2531'),ink,1.7)
   e(-31,-20,4,10,red,ink);e(-33,-21,1.7,6,ivory)
  }else{
   p('M-23 22L-34 -2L-32 -21L-40 -28L-24 -29L-26 -38L-5 -36L25 -46L20 -40L36 -41Q33 -20 23 -20L7 -16L-4 6L-11 -5L-20 18Z',g(-5,-45,7,2,'#563c3a',hair,'#1b1825'),ink,2)
   p('M-14 -28L21 -39L11 -32L26 -36L-4 -24L-16 -16','#855647')
  }
  e(-10,3,6,9,skin,'#65362f',1.5)
  p('M-12 4Q-10 -2 -7 5L-9 8M29 8L25 7',null,'#a9543f',1.4)
  at(20,-2,1,()=>{
   p('M-10 0Q-2 -7 6 0Q1 7 -10 0','#fff6e1',ink,1.4);e(1,0,3.5,4,ink);e(2,-1,1.3,1.2,'white')
  },0,Math.max(.07,Math.min(1,Math.abs(sec%2.7-(girl?.75:1.55))*14)))
  p('M10 -10Q17 -17 26 -10L18 -12Z',ink,ink,1)
  p('M13 13Q21 18 28 14Q20 24 13 13','#ffedd1','#783528',1.5)
  e(9,8,9,4,'#cd4c3640')
  p('M29 -15L29 -5L35 4M13 -40L27 -41',null,'#ffdd8d',1.8)
 }
 function wheel(x){
  at(x,-61,1,()=>{
   e(0,0,56,56,'#fff4c20d',ink,10);e(0,0,51,51,'#ffffff11',ivory,3)
   at(0,0,1,()=>{for(let j=0;j<10;j++){c.rotate(PI/10);line(-50,0,50,0,'#463c4199',.94)}r(28,-3,14,6,'#ffae2d')},a)
   e(0,0,8,8,'#ced4be',ink,2)
  })
 }
 function shoe(x,y,k,angle,col){
  at(x,y,k,()=>{
   p('M-14 -10L8 -13L20 -4Q37 -4 37 9Q17 14 -14 10Z',col,ink,2)
   p('M-15 5Q10 10 36 5V11H-15Z',ivory,ink,1.4)
   p('M6 -3L14 -8M11 0L20 -5M-10 0L0 -2',null,ivory,2)
  },angle)
 }
 function cycle(){
  wheel(0);wheel(211)
  for(let [x,y] of [[-50,-146],[44,-146]])beam(x,y,1,-61,'#b49f86',2)
  beam(-52,-146,46,-146,'#d2b69a',5);r(-55,-144,10,7,red)
  beam(79,-167,104,-78,'#9ca69e',6)
  for(let [x,y,X,Y] of [[0,-61,104,-78],[0,-61,89,-133],[104,-78,193,-124],[196,-119,211,-61],[82,-159,104,-78],[193,-116,182,-179]])beam(x,y,X,Y,red,7)
  p('M90 -123Q153 -90 188 -148',null,ink,10);p('M90 -123Q153 -90 188 -148',null,'#d34f36',6)
  beam(181,-177,200,-199,'#bbbab0',5);beam(200,-199,178,-200,ink,5)
  p('M181 -192Q159 -144 196 -112',null,ink,1.7)
  p('M48 -184Q68 -193 111 -179L110 -169L54 -168Z','#502e29',ink,2)
  e(104,-78,19,19,'#5b5456',ink,2)
  p('M-2 -71L104 -97Q122 -97 123 -77L101 -75L-1 -57Z','#b94734',ink,2)
  p('M5 -68L98 -89',null,'#ffb673',2)
 }
 function childLeg(f){
  let q=a*.72+f*PI,X=104+24*cos(q),Y=-78+24*sin(q)
  let [x,y]=joint(78,-176,X-12,Y-10,65,1)
  beam(104,-78,X,Y,'#aaa494',3);line(X-11,Y+2,X+12,Y+2,ink,5)
  link(78,-176,x,y,18,12,'#283348','#535d70')
  link(x,y,X-12,Y-10,13,9,'#26334d','#496283')
  shoe(X-12,Y-10,.86,0,'#a3322d')
 }
 function girl(){
  const z=2*sin(a*1.44)
  at(75,-170+z,1,()=>{
   p('M-15 -3Q-23 -32 8 -97L23 -109L49 -90L34 -12L39 1L-21 4Z',g(-17,-71,44,-51,'#8c2f2d','#d74b2e','#f88343'),ink,2)
   p('M-20 -12L37 -16L-7 -21L-16 -31M-14 -38L1 -54L-2 -38Z','#852630')
   at(30,-133,.98,()=>profile(true),-.04+.032*sin(sec*4))
   p('M1 -97L14 -110L49 -96L45 -82Z','#f7c057',ink,2)
   p('M8 -106Q-26 -86 -60 -97L-57 -87L-77 -84Q-33 -68 11 -97Z','#e59d36',ink,1.6)
  })
  link(103,-254+z,133,-207,14,11,'#b92f28','#fd8748')
  link(133,-207,175,-199,11,9,'#c03829','#fa7443')
  e(184,-199,11,9,skin,ink,1.6);line(183,-198,185,-193,'#924c32',1.2)
 }
 function brother(){
  let lift=shot==='release'?S(u,.27,.91):0,phase=travel/255,hipX=-186-lift*60,hipY=-209-10*cos(phase*PI*4)
  function leg(f){
   let v=(phase+.5*f)%1,air=v<.47?0:sin((v-.47)*PI/.53)
   let X=hipX+62-(v<.47?v*255:120*(1-S(v,.47,1)))-33*air,Y=-13-67*air
   let [x,y]=joint(hipX,hipY,X,Y,109,1)
   link(hipX,hipY,x,y,28,18,'#1e2938','#484a55');link(x,y,X,Y,18,13,'#222630','#444452')
   shoe(X,Y,1.18,.7*air,'#453336')
  }
  leg(1);leg(0)
  const ax=hipX+51-lift*26,ay=hipY-116
  const sw=sin(2*PI*phase)
  if(shot!=='release'){link(ax+12,ay+4,ax+28-51*sw,ay+88,21,16,'#263b39','#586759')
  link(ax+28-51*sw,ay+88,ax+94-61*sw,ay+129-40*sw,15,11,'#263b39','#586759')
  at(ax+98-61*sw,ay+132-40*sw,1,()=>{p('M-11 -9L5 -11L15 -5L18 8L13 14L-6 13L-14 5Z',skin,ink,1.8);p('M-6 12L-6 7M2 13L2 7M9 13L9 8M-9 -4L5 -1',null,'#824630',1.2)})}
  at(hipX,hipY,1,()=>{
   p('M-38 5L-20 -64L17 -137L59 -150L89 -104L54 -39L30 17Z',g(-10,-72,78,-69,'#263a37','#536d56','#8a895d'),ink,2)
   p('M-36 -6L31 7M47 -48L25 -31L49 -35M-19 -60L9 -35',null,'#1d3332',5)
   at(79,-169,1.14,()=>profile(false),.4)
   p('M18 -136L44 -159L81 -118L65 -102Z','#98854b',ink,1.6)
  },-.14*lift)
  let x=-38-121*lift,y=-157-40*lift,[ex,ey]=joint(ax,ay,x,y,107,-1)
  link(ax,ay,ex,ey,22,17,'#253932','#6c8062')
  link(ex,ey,x-3,y,17,12,'#233432','#758365')
  at(x,y,1,()=>{
   p('M-16 -24L10 -20L11 -8L-12 -10Z','#485444',ink,1.8)
   p('M-12 -9Q-8 -13 10 -8L21 4L17 9L-9 11Q-15 9 -12 -9Z',skin,ink,1.35)
   for(let i=0;i<4;i++)at(-8+i*5.8,5,1,()=>{
    p('M-3 -1L3 -1V10Q0 15 -3 10Z',g(0,0,3,13,'#ffcf99','#c17b61'),'#633b33',.9)
    if(i===3)p('M-1 2Q4 4 -1 7Q1 4 -1 2','#fff1cc')
   },-.12-.45*lift)
   line(-7,-7,5,-5,ivory,1.5)
  },-.03-.62*lift)
 }
 function lane(){
  r(-900,-1130,1800,1690,g(0,-824,0,163,'#527782','#eea365','#ffe6ac','#d8ab75','#834637'))
  glow(304,-564,357,'#ffdb8cb9');e(304,-564,74,74,'#fff4c7')
  for(let j=0;j<7;j++){
   const X=-846+j*278-(travel*.1)%278,Y=-565+60*sin(j*4)
   r(X,Y,275,430,'#ae6b52');r(X-4,Y,280,13,'#7c554c')
   for(let k=0;k<4;k++)for(let q=0;q<6;q++){let a=X+k*65+22,b=Y+q*74+31;r(a,b,34,47,'#ffe2a3');r(a+4,b+3,30,40,'#675260');r(a+18,b,3,41,'#d59b70')}
  }
  r(-870,-612,1710,566,g(0,-611,0,-62,'#ffd5a000','#fdd998dc'))
  for(let j=0;j<7;j++){
   let x=-826+j*283-(travel*.48)%283
   at(x,-100,1,()=>{
    p('M-41 22L-11 -118L-32 -344L-123 -470L-28 -381L-11 -601L4 -425L100 -559L21 -388L21 -202L9 -145L37 16Z','#674039')
    line(3,-128,14,-373,'#c87c49',6)
    for(let z=0;z<62;z++){
     let d=z*17.7
     e(159*sin(d),-434+157*cos(d*.34),38+z%20,55,['#a64426','#df762b','#912c20','#efad39','#ffca4f'][z%5])
    }
   })
  }
  for(let j=0;j<25;j++){let x=-760+j*66-(travel*.7)%66;r(x,-261,5,192,'#633e35');e(x+2,-264,6,6,'#544037')}
  r(-800,-242,1600,7,'#583d37');r(-800,-128,1600,6,'#413735')
  r(-800,-98,1600,425,g(0,-98,0,195,'#cd854b','#ecae69','#8d553a'))
  r(-800,-96,1600,8,'#ffe3a4')
  for(let i=0;i<420;i++){let x=(i*229+16384-travel)%1536-768,y=-87+i*31%418;r(x,y,i*31%43+3,1+i%3,i%3?'#8a3b2944':'#ffedbc88')}
  for(let i=0;i<6;i++){let x=736-i*298-travel%298;p('M'+x+' -86l-610 364h117l560 -364Z','#54232c2a')}
  glow(299,-433,470,'#ffcf6fb9')
  for(let i=0;i<26;i++)at((i*127+9216-.55*travel)%1024-512,(i*73+sec*62)%858-804,1,()=>e(0,0,8,3,'#ffd069dd'),i+sec*3)
 }
 function action(){
  if(shot!=='free'&&shot!=='release'){e(-179,-2,121,9,'#381f2b72');brother()}
  e(96,0,204,9,'#48212461');childLeg(1);cycle();girl();childLeg(0);if(shot==="release")brother()
 }
 function film(){
  officeSet(c);suit(c,278,441,1.53);head(c,277,177,275,'three',{tilt:.1-.08*S(u),gazeY:.95,gazeX:-.86+1.6*S(u),blink:Math.max(0,1-Math.abs(u-.41)*27)})
  r(-10,625,565,345,'#47343a')
  p('M32 650H505L609 914H-65Z','#aba290',ink,8)
  p('M54 662H489L565 889H-39Z','#fff8c6',ink,2)
  glow(255,747,355,'#ffd98b7a')
  at(266,682-100*S(u),1,()=>{
   r(-467,-88,940,176,'#48241c')
   for(let j=-22;j<23;j++){r(j*22,-82,12,9,ivory);r(j*22,73,12,9,ivory)}
   for(let j=-3;j<=0;j++)at(j*191+187*(1-S(u)),0,1,()=>{
    r(-92,-68,184,136,'#b97841');r(-92,-56,184,91,'#563942')
    at(-21,48,.235,action);w(String(36+j),9,81,9,ivory)
   })
   thumb(-184,-3,1.22);thumb(212,10,1.13,-1)
  },-.1+.18*S(u))
 }
 c.save()
 if(shot==='film')film()
 else{
  const free=shot==='free',close=shot==='release',wide=shot==='ride'
  const q=free?S(u,.6,.99):0
  if(free){r(0,0,540,960,'#342630');glow(260,450,467,'#d48b5e68')}
  at(270,460,1-.26*q,()=>{
   c.translate(-270,-460);r(-16,-22,572,1000,'#fff1d4')
   c.beginPath();c.rect(0,0,540,960);c.clip()
   let zoom=close?3.1+.58*S(u):free?1.42-.32*S(Math.min(.59,u)/.59):wide?.865+.12*S(u):1.16
   at(close?401+78*S(u):free?106+65*Math.min(.59,u):wide?224+47*u:275,close?969:wide?649:722,zoom,()=>{
    lane();action()
   })
   if(wide){
    // Over Lida's shoulder, through the camera in her hands.
    let z=S(u,.04,.73)
    at(38-189*z,666+188*z,1,()=>{
     p('M-142 321L-90 -45Q-108 -111 -65 -162L-6 -171L44 -114L26 -51L-6 -28L70 27L110 322Z','#80402b',ink,4)
     r(5,-101,96,66,ink);r(18,-116,48,19,'#393640');e(97,-66,23,34,'#282334',ink,3)
     thumb(50,-58,.72,1,-.26,'#a86c2b')
    })
   }
   if(free&&u>.54){c.globalAlpha=Math.max(0,1-(u-.54)*16);r(0,0,540,960,'#fff9e6');c.globalAlpha=1}
  },-.068*q)
 }
 c.restore()
}
