(()=>{
// Hotel room 304. Coordinates in logical pixels at 540×960.
function room(c,t,angle,moved,options){
 const ink='#171920', m=Math.min(1,Math.max(0,moved)), close=angle==='photo';
 c.save(); c.lineJoin='round';c.lineCap='round';
 function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function path(d,f,s=ink,w=1.7){const p=new Path2D(d); if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
 function grad(x,y,X,Y,...a){const g=c.createLinearGradient(x,y,X,Y);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
 function glow(x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,g)}
 function at(x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()}
 function oval(x,y,w,h,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,6.284);c.fill()}
 function wood(x,y,w,h){rect(x,y,w,h,ink);rect(x+2,y+2,w-4,h-4,grad(x,y,x+w,y+h,'#97654a','#644239','#342730'));rect(x+3,y+3,w-6,1.8,'#f6be8666');for(let i=0;i<h/7;i++){let l=(i*i*7.27)%w;rect(x+l,y+6+i*6,(w-l)*.86,1,'#e6af7822')}}
 function lamp(){
  path('M-21 0Q-24 -6 -7 -12L-3 -21V-96H3V-21L7 -12Q24 -6 21 0Z',grad(-9,0,9,0,'#3c271e','#edbf80','#72553c','#382526'));
  path('M-33 -144Q0 -150 33 -144L50 -78Q0 -69 -50 -78Z',grad(-50,0,50,0,'#b4612f','#ffcc76','#fff2c7','#fdb958','#964323'));
  for(let i=-7;i<=7;i++) path('M'+(i*4.2)+' -144L'+i*6.6+' -79',null,'#8d421531',1);
  oval(0,-77,48,5,'#fcd587');oval(0,-78,29,3,'#fff6d5');glow(0,-96,105,'#ffc15a69')
 }
 function nightstand(){
  oval(0,8,77,12,'#17101b88');wood(-57,-96,114,94);wood(-51,-88,102,35);wood(-51,-49,102,35);
  for(let y of [-72,-32]){oval(0,y,7,4,ink);oval(0,y-2,5,3,'#d2a063')}
  path('M-68 -101L-46 -122H46L68 -101V-94H-68Z','#795445');
  path('M-68 -101H68',null,'#f4c686',2);at(-7,-109,1,lamp);
  if(options.phone!==false && !close){path('M13 -109L23 -116L53 -106L44 -99Z','#121727');path('M18 -109L25 -113L48 -106L43 -102Z','#384353',null);oval(26,-111,2,1.4,'#0b1020')}
 }
 function pillow(){
  path('M0 63Q6 52 6 16Q-2 -9 20 0Q80 -5 134 4Q156 -5 151 14Q141 35 153 58Q159 70 139 67Q62 79 10 68Q-5 76 0 63Z',grad(70,0,59,74,'#efdbc4','#d4beab','#8d817f','#605b63'));
  path('M9 10L42 20L15 16L9 40ZM139 18L106 31L134 23L149 47ZM8 65L30 50L25 60Q72 69 125 56L145 66Q54 79 8 65','#86737875',null);
  path('M4 66Q8 62 11 20M15 6Q80 2 135 8L146 6',null,'#fff0d38c',1.7)
 }
 function painting(){
  wood(0,0,150,98);rect(6,6,138,86,'#ddc6a1');rect(11,11,128,76,grad(0,12,0,87,'#36465c','#e7ac74','#68707e'));
  oval(99,40,12,12,'#fce099');path('M11 56L30 48L48 55L84 36L119 54L139 49V63H11Z','#424157',null);
  path('M11 55L18 51L25 55L35 39L45 55L63 63L11 67Z','#222634',null);
  for(let i=0;i<7;i++)rect(87+i%3*7,64+i*3,21-i*2,1.2,'#ffd59a9a');
  path('M6 92L56 6H81L32 92Z','#fff2ac13',null)
 }
 function chair(){
  oval(0,-2,107,17,'#14101ca0');
  for(let x of [-66,65]){wood(x-6,-44,12,38);oval(x,-7,7,7,ink);oval(x,-7,3,3,'#887260')}
  path('M-64 -64L-78 -195Q-80 -229 -50 -232Q1 -242 54 -231Q80 -226 77 -200L68 -63Z',grad(-74,-230,75,-80,'#6b9a93','#30505b','#192533'),ink,2.6);
  path('M-58 -96L-68 -198Q-70 -222 -48 -223Q-3 -234 51 -221Q70 -218 66 -195L58 -96Z',grad(0,-223,0,-96,'#49736e','#345461','#152533'),'#1f2a32',2);
  for(let x of [-37,0,37]){path('M'+(x-12)+' -189l11 13l12 -14l-9 17l12 17l-16 -14l-10 10l7 -16Z','#101b275f',null);oval(x,-174,4,4,'#112633');oval(x,-172,2,2,'#70968d')}
  path('M-79 -98L-43 -130H49L81 -103V-31Q0 -18 -79 -31Z',grad(0,-129,0,-30,'#59777a','#375565','#25323f','#19202c'));
  path('M-66 -91Q0 -84 68 -93M-67 -68Q0 -62 69 -70',null,'#14202d',2);
  for(let a of [-1,1]){c.save();c.scale(a,1);
   path('M62 -149Q70 -168 86 -154L99 -116Q109 -92 91 -86L85 -46Q70 -36 61 -49L59 -89Q46 -94 52 -117Z',grad(51,-129,99,-125,'#0e2430','#426769','#264655','#132430'));
   path('M52 -106C48 -135 93 -142 100 -115Q105 -96 83 -88L65 -88Q52 -90 52 -106Z','#385862','#142335',2);
   path('M56 -108Q56 -123 73 -126Q92 -128 95 -112',null,'#72928b',2);
   path('M59 -134Q65 -164 80 -156',null,'#aec3a44d',4);c.restore()}
  path('M-72 -207Q-72 -230 -50 -230Q0 -239 52 -228',null,'#a8c99f86',3)
  // A crescent of exposed leather backing and three repair stitches.
  path('M77 -124L82 -127L87 -124L91 -125L97 -118L92 -119L95 -113L90 -114L86 -110L87 -117L83 -117Z','#bc8652','#33262a',1)
  path('M79 -123L83 -125L91 -122L86 -122L89 -118L85 -119Z','#f3d5a2',null)
  path('M86 -114L94 -118M87 -110L95 -114M88 -106L94 -110',null,'#15151e',1.3)
 }
 if(angle==='edge'||angle==='chair'){if(angle==='edge')at(-367,1420,4.7,chair);else at(108+128*m,780-96*m,.97-.16*m,chair);c.restore();return}
 rect(-324,0,864,960,grad(0,0,0,800,'#212b38','#695a54','#3c3132'));
 for(let i=-324;i<540;i+=18){rect(i,0,4,680,'#ffddb211');rect(i+5,0,1,680,'#1a13251a')}
 rect(-324,0,864,89,'#252932');wood(-324,87,876,10);
 rect(-324,645,864,325,grad(0,645,0,960,'#332732','#684039','#312433'));
 for(let x=-600;x<1200;x+=41)path('M'+x+' 960L'+(254+(x-254)*.29)+' 645',null,'#dea6801e',2);
 for(let i=0;i<25;i++)rect(-324,645+i*i*.58,864,1,'#e7a47212');
 wood(-324,620,873,26);
 if(!close){
  // Door and brass fittings
  wood(-90,161,211,494);wood(-72,175,179,474);wood(-61,185,159,458);
  for(let y of [200,442]){wood(-56,y,144,y===200?224:182);wood(-49,y+6,131,y===200?211:169)}
  oval(25,316,5,5,ink);oval(25,315,3,3,'#c99862');wood(79,385,17,59);rect(83,390,9,45,'#97783d');path('M88 403H51',null,ink,9);path('M88 402H51',null,'#d9aa6e',5);oval(88,428,3,4,ink);
  rect(126,390,15,27,'#392f2d');rect(126,389,14,25,'#b39d79');rect(129,393,8,12,'#877964');
  // Window
  wood(151,128,210,405); rect(159,136,195,386,grad(0,145,0,545,'#091829','#204265','#588294'));
  c.save();c.beginPath();c.rect(159,136,195,386);c.clip();
  for(let i=0;i<4;i++){let x=157+i*53,y=315-(i*79)%115;rect(x,y,55,320,'#1b283e');rect(x+6,y-5,36,6,'#141d31');for(let j=0;j<35;j++){let X=x+j%3*15+5,Y=y+9+Math.floor(j/3)*20;rect(X,Y,9,11,(j*61+i*37)%11>7?'#ffca77':'#394963');rect(X+4,Y,1,11,'#26364a')}}
  for(let i=0;i<90;i++){let x=157+i*37%200,y=120+(i*73+t*(90+i%18))%410;path('M'+x+' '+y+'l-1 6',null,'#bce6ff48',1)}
  path('M150 420L273 134H312L162 496ZM170 531L350 151V215L212 531Z','#8fc4f51e',null);c.restore();
  wood(250,132,11,393);wood(156,234,201,11);
  for(let i=0;i<10;i++)wood(176+i*16,549,13,78);
  for(let x of [145,325])for(let j=0;j<3;j++){
   const X=x+j*16;path('M'+X+' 110h20l-4 240l12 224q-12 8 -25 3l-6 -224Z',grad(X,0,X+19,0,'#222033','#52526a','#313048'),'#252234',1)}
  wood(137,103,242,9);wood(154,522,205,13);
  glow(246,306,273,'#679ad141');glow(430,435,253,'#ffa43fa0');
  at(413,218,1,painting);at(417,650,.94,nightstand);
  wood(488,358,93,323);wood(501,370,66,201);
  path('M455 556L565 565L561 821L288 771V675Z','#291f28');
  at(453,495,.92,pillow);
  path('M431 556Q466 551 555 569L558 806Q481 820 303 780L294 688Q288 663 319 649Z',grad(392,554,362,799,'#bc9d82','#ddccb6','#918b90','#474355'));
  path('M309 665Q394 688 550 685M310 671Q389 693 549 692',null,'#605560',2);
  path('M377 609Q438 635 548 629V810L303 781L294 687Q287 669 318 649Z',grad(354,622,342,798,'#9f5755','#773d41','#4a2b3e'));
  path('M357 622Q438 650 554 644M346 628Q427 656 548 651M297 692Q426 721 543 713',null,'#e8b46a86',2);
  if(options.chair!==false)at(108+128*m,780-96*m,.97-.16*m,chair)
 } else {
  at(124,120,1.98,painting);glow(54,405,358,'#f5ac54bd');
  wood(97,352,520,300);wood(111,362,483,228);
  for(let x=123;x<550;x+=42)wood(x,376,38,185);
  at(40,682,1.37,nightstand);
  path('M112 513H542V821H79Z',grad(0,514,0,820,'#cbb296','#e1ceb5','#77717b','#403c46'));
  at(122,443,1.54,pillow);at(362,448,1.45,pillow);
  path('M102 556Q208 569 294 550Q430 572 544 546V768L73 770Z',grad(0,553,0,767,'#ccbca7','#aba3a3','#615a64'));
  path('M92 602Q205 590 298 609Q453 587 549 600V809Q311 830 78 805Z',grad(0,596,0,805,'#a0564d','#6b3940','#492537'));
  path('M95 613Q196 603 295 621Q454 599 542 612M94 620Q198 611 293 628Q463 606 544 619M90 667Q323 685 540 671',null,'#e4af7277',3);
  for(let i=0;i<8;i++)path('M'+(102+i*63)+' 681l17 93l-25 28Z','#210f231e',null);
  if(options.foreground!==false)at(-367,1420,4.7,chair)
 }
 c.restore()
}
window.drawHotel=(c,t=0,angle='wide',moved=1,options={})=>room(c,t,angle,moved,options);
window.drawHotelEdge=c=>room(c,0,'edge',1,{});
window.drawHotelChair=(c,moved=1)=>room(c,0,'chair',moved,{});
})();

