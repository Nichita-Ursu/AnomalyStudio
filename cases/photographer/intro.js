// Дело №20. Цветоделение отпечатка в красном свете и портреты на доске.
window.intro20=function(c,shot,u,t){
 const sin=Math.sin,cos=Math.cos,ink='#101321',red='#360f18',paper='#efe6cd'
 const ease=(a,b)=>{let k=Math.max(0,Math.min(1,(u-a)/(b-a)));return k*k*(3-2*k)}
 const at=(x=0,y=0,s=1,a=0,v=s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,v)},end=()=>c.restore()
 const r=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
 function g(x,y,X,Y,...arr){let z=c.createLinearGradient(x,y,X,Y);arr.forEach((v,i)=>z.addColorStop(i/(arr.length-1),v));return z}
 function p(d,f,l,w=1){let b=new Path2D(d);if(f){c.fillStyle=f;c.fill(b)}if(l){c.lineWidth=w;c.strokeStyle=l;c.stroke(b)}}
 const line=(d,f,w=1)=>p(d,null,f,w)
 function e(x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=f;c.fill()}
 function glow(x,y,z,f,ry=z){at(x,y,z,0,ry);let a=c.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,f);a.addColorStop(1,f.slice(0,7)+'00');r(-1,-1,2,2,a);end()}
 function text(s,x,y,z,f,face='Arial',w=600){c.fillStyle=f;c.textAlign='center';c.font='bold '+z+'px '+face;c.fillText(s,x,y,w)}
 let seed=345
 function rand(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
 // Each portrait has an individually cut outline, hair and accessories.
 function portrait(n,lab=false){
  const [K,D,M,H,W]=lab?['#280d15','#62171b','#ba3a27','#ee6d43','#ffac6f']:['#171b26','#3f414a','#888688','#c1bdb2','#faf2da']
  const lady=[2,5,7].includes(n),hair=[M,D,K,M,K,D,H,M][n]
  r(-60,-76,120,152,g(-50,-76,65,76,H,D))
  for(let i=0;i<5;i++)r(-60+i*28,-76,i%2?2:12,140,'#0000001a')
  at(0,3,[1.18,.97,.94,1.04,.98,.87,1.08,1][n],sin(n*9)*.06,1)
  if(lady)p('M-29 -34Q-40 -21 -37 19L-48 43L45 44Q32 18 35 -17L20 -45Z',hair,K,1.4)
  p('M-14 19L-16 42L-53 54L-75 83H71L54 54L17 41L14 17Z',g(-22,0,27,5,H,M,D),K,1)
  p('M-65 81Q-62 53 -19 40L2 67L19 40Q58 49 65 81Z',n%2?D:M,K,1)
  p('M-18 36L0 56L17 36L23 44L4 67L-21 45Z',H,K,1)
  for(let i of [-1,1]){e(i*29,-2,5,11,M);e(i*29,-3,3,6,D);if(lady)e(i*30,10,2.3,2.3,W)}
  p(lady?'M-30 -23Q-34 9 -16 28Q-1 44 13 31Q33 12 29 -24Q4 -62 -30 -23Z':'M-30 -24L-26 20L-10 35H11L26 20L29 -27Q-2 -64 -30 -24Z',g(-28,0,32,5,H,W,M),K,1)
  p('M8 -31L13 -15L26 -3L16 5L26 0L17 18L7 28L-7 32L9 33L23 19L29 -22Z',M)
  p('M-4 -6L-6 8L3 10L8 6L3 6L0 -8Z',M)
  line('M-6 8L-1 10L6 8M-11 18Q0 16 12 18M-6 22L6 22',D,1.3)
  if(lady)p('M-11 18Q0 13 12 18Q1 24 -11 18',D)
  for(let i of [-1,1]){
   at(i*13,-4,i,0,1)
   p('M-10 0Q-2 -7 9 -1Q0 6 -10 0',W,K,1);e((n%3-1)*2*i,0,3,3,K);e(-i,-1,1,.8,W)
   line('M-10 -6Q-3 -10 10 -7',D,lady?2.2:3.5);line('M-8 4Q-3 8 7 4',M,.85)
   if([0,4,7].includes(n))p('M-12 -6Q3 -9 13 -6Q14 8 4 9Q-13 11 -12 -6Z','#69889820',K,1.6)
   end()
  }
  if([0,4,7].includes(n))line('M-3 -4H3',K,1.5)
  if(n===1||n===3)p('M-16 20Q-10 9 1 12Q15 10 18 21L0 16Z',hair,K,.7)
  if(n===6)line('M-23 12L-9 28L8 29L21 14',D,7)
  const cut=[
   'M-29 -7Q-42 -41 -12 -40Q-28 -27 -29 -7M15 -40Q36 -40 29 -9L25 -28Z',
   'M-31 -7L-36 -31L-27 -29L-30 -43L-7 -36Q32 -56 32 -7L15 -29L-21 -22Z',
   'M-31 5Q-43 -42 -4 -48Q38 -44 29 0L17 -19L-13 -14L-17 -26Z',
   'M-30 -11Q-44 -46 -2 -44Q38 -49 30 -5L19 -32L4 -24L-16 -33Z',
   'M-29 -6L-35 -36L-21 -47L28 -43L34 -23L29 -9L21 -27L-20 -28Z',
   'M-30 8Q-49 -51 -3 -45Q39 -49 32 -6Q10 -6 2 -27L-20 -24Z',
   'M-31 -12Q-42 -24 -28 -32Q-27 -51 -9 -43Q8 -54 21 -43Q39 -39 31 -8L21 -25L-18 -26Z',
   'M-32 8Q-49 -34 -22 -40Q-8 -57 16 -45Q43 -39 31 0Q25 -15 14 -25Q-3 -10 -22 -17Z'
  ][n]
  p(cut,hair,K,1.4)
  if(n>0)line('M-28 -26Q-16 -43 13 -37M-24 -23Q-10 -35 6 -33',n===6?M:H,1.1)
  end()
 }
 function lab(){
  r(0,0,540,960,g(30,30,230,925,'#76151a','#2e0f19','#1c0b13'))
  for(let i=0;i<10;i++){r(i*84,0,2,950,'#150510');r(0,i*108,540,2,'#180611')}
  at(265,425,1,-.103)
  for(let b of [0,6,12,20,33]){
   c.beginPath();c.roundRect(-253+b,-322+b,506-b*2,644-b*2,38-b*.55)
   c.fillStyle=b===33?g(-100,-322,133,322,'#310811','#962123','#40101b'):g(-200,-276,210,170,b%4?'#56141b':'#ed5636','#7f2322','#220b12');c.fill()
  }
  for(let i=0;i<120;i++){let x=rand()*400-200,y=rand()*530-265;e(x,y,rand()*4,rand()*2,'#ff9f763b')}
  for(let j=0;j<5;j++){const a=(t*.65+j/5)%1;c.beginPath();c.ellipse(68,160,155*a,92*a,0,0,7);c.strokeStyle='rgba(255,174,120,'+(.38*(1-a))+')';c.lineWidth=1.5;c.stroke()}
  let lift=ease(.42,.95),enter=ease(.03,.34)
  at(-18-22*lift,-12-120*lift,2.32+.36*lift,.12-.22*lift)
  r(-62+lift*11,-80+lift*15,132,172,'#21061284')
  r(-66,-85,132,170,g(-65,-90,70,90,'#ffbc86','#ee5935','#ff9864'))
  c.save();c.beginPath();c.rect(-60,-76,120,152);c.clip();c.globalAlpha=.13+.87*ease(0,.43);portrait(7,true);c.restore()
  c.globalAlpha=.35*(1-lift);p('M-60 -13L60 -63V-52L-60 15M-60 22L60 -46V-44L-60 26','#ffb773');c.globalAlpha=1
  // Index over emulsion margin, thumb under the paper.
  at(55+54*(1-enter),66+51*(1-enter),.42,.25+.07*sin(t*3))
  const sk=g(-38,0,178,5,'#7a221f','#ff9060','#c03c2c','#642025')
  p('M22 405L9 231Q-40 183 -48 149Q-59 118 -38 94L-4 88L-15 -8Q-13 -38 4 -34Q17 -32 18 -7L28 43L31 -24Q33 -44 47 -40Q59 -38 61 -19L63 44L69 -6Q74 -25 88 -16L95 0L94 60L106 34Q115 14 127 28L135 45L138 92Q142 160 119 212L181 416Z',sk,red,3)
  p('M-14 10L4 97L-35 125L-11 145L-23 150L17 215L32 310L22 225L46 202L5 145L16 106L2 80Z','#6c1c1c9c')
  line('M-14 85L5 96L26 88M29 44L34 88L49 82M63 45L66 84M94 59L95 95M-7 40L9 37M38 20L53 19M72 34L86 36M14 191L55 206M43 106L62 151M97 110L96 144',red,2)
  for(let [x,y] of [[1,-13],[45,-21],[81,2],[119,46]]){at(x,y);p('M-9 2Q-10 -17 4 -14L9 -7L8 5L-7 7Z','#ff936a','#8a2725',1.4);line('M-6 0L-5 -8L1 -11','#ffd198',1.7);end()}
  p('M-9 11Q13 13 0 32Q5 18 -9 11Z','#ffddaf','#9f3430',1.3)
  p('M-12 233L145 201L228 576H7Z',g(0,255,142,209,'#310f18','#521624','#1d101b'),red,4)
  line('M-6 249L145 219M15 280L111 297L23 308','#9d352f',2)
  end();end();end()
  glow(43,56,370,'#ff491d80')
 }
 function yard(){
  const track=330*u,blue=.25+.68*Math.pow(Math.max(0,sin(t*8)),3),ruby=1.12-blue
  r(0,0,540,960,g(0,0,0,960,'#11182c','#617793','#24344a','#0e1627'))
  at(-track*.26,0)
  for(let a=0;a<3;a++){
   at(a*260,0)
   r(0,0,260,489,g(0,0,260,0,'#17243d','#384863','#354356','#202a42'))
   for(let j=0;j<6;j++){
    r(0,j*83,260,2,'#152233')
    for(let k=0;k<3;k++){
     at(18+k*83,j*83+14)
     r(-3,-4,60,56,'#152135');r(0,0,54,49,rand()<.21?g(0,0,0,48,'#ffe8a9','#a65f45'):'#526581')
     r(25,0,4,50,ink);r(0,15,54,3,ink);r(-5,48,64,5,'#778298');r(4,0,6+rand()*14,48,'#1b253960')
     end()
    }
   }
   r(6,0,5,490,'#11192c');r(8,0,2,490,'#7d8793')
   end()
  }
  end()
  at(-track*.64,0)
  line('M-5 12Q320 226 822 59M0 6Q219 197 818 26',ink,3)
  for(let i of [164,683]){
   at(i,0);r(-5,169,10,366,ink)
   line('M0 188Q14 140 73 154',ink,7)
   e(70,155,24,6,'#fff3c4');glow(70,155,133,'#ffbe5a8b')
   p('M53 158L-61 548H197L88 157Z',g(60,157,60,521,'#ffd98741','#ffd48802'))
   end()
  }
  end()
  at(-track,0)
  r(0,516,900,440,g(0,516,20,957,'#41536a','#172338','#3d5872'))
  for(let j=0;j<490;j++){let x=rand()*900,y=rand()*440+516;r(x,y,rand()*34,rand()*2,rand()<.4?'#8db3d744':'#08152966')}
  // Patrol car, reflected strobes and wet wheel wells.
  at(165,480)
  for(let i of [-148,148]){e(i,90,48,48,ink);e(i,90,30,30,'#637088');e(i,90,20,20,'#394354');for(let j=0;j<6;j++)e(i+15*sin(j*1.047),90+15*cos(j*1.047),4,4,ink)}
  p('M-236 85L-235 7L-145 -13L-75 -81L78 -79L143 -16L233 0L264 27L266 89H198C195 21 101 18 97 89H-96C-106 18 -194 21 -198 89Z',g(0,-55,0,85,'#f3f4f4','#91a7b6','#394958'),ink,3)
  p('M-126 -13L-68 -70H-6V-13ZM4 -70H70L121 -13H4Z',g(0,-70,0,-9,'#648ba1','#162540'),ink,3)
  p('M-232 11H230L238 33H-232Z','#245a9e')
  text('ПОЛИЦИЯ',-34,29,18,paper)
  r(-49,-98,99,16,ink)
  for(let k of [-1,1]){
   let col=k<0?'#fc4845':'#379dff'
   r(k*24-21,-98,43,14,col);glow(k*24,-92,112,col+(k<0?ruby>.5?'cb':'4d':blue>.5?'ed':'6c'))
   for(let j=0;j<73;j++)r(k*39+rand()*68-41,j*4+129,rand()*32,1+rand()*2,col+'57')
  }
  glow(249,16,99,'#e2ffffc0')
  end()
  // Stretcher, folded sheet, numbered evidence tent.
  e(439,719,218,19,'#0c1326a9')
  for(let k of [285,569]){e(k,702,16,16,ink);e(k,702,8,8,'#8296a3')}
  line('M282 700L545 640M559 700L325 642M259 642H592','#8798a6',7)
  p('M253 639Q260 605 280 606Q311 553 367 591Q421 551 467 589L555 604L587 648L546 657L525 640L499 659L399 660L367 633L356 658L283 647Z',g(330,569,325,659,'#d7dcd9','#8ea7bc','#536880'),ink,2)
  p('M349 584L371 627L340 611L354 648L329 633L320 603L310 643L319 589M436 580L422 619L456 607L437 640L468 614L466 594','#40567290')
  e(661,687,79,11,'#0911239c');drawCast(c,'anton',661,685,444,t,'idle')
  glow(661,454,390,'#efffff'+Math.round(255*Math.exp(-(((u-.76)/.048)**2))).toString(16).padStart(2,'0'))
  p('M615 744L632 694H661L682 747L651 750Z','#f6c94c',ink,2);text('4',649,737,31,ink)
  let x=19+615*u
  walk20(c,x,817,575,x/575*468/300*6.2831853)
  end()
  glow(0,387,510,'#ff344d'+Math.round(ruby*101).toString(16).padStart(2,'0'))
  glow(542,437,528,'#1b88ff'+Math.round(blue*146).toString(16).padStart(2,'0'))
  at(-150-track*.25,848+3*sin(4*t),1,-.138)
  r(0,0,985,40,'#e5bc5b')
  for(let j=0;j<4;j++){text('ПОЛИЦИЯ',j*250+132,29,28,ink);p('M'+(j*250+8)+' 0h18l-18 40h-18Z',ink)}
  end()
  for(let i=0;i<165;i++){let y=(rand()*1080+t*782)%1080-55,x=rand()*693-.12*y;r(x,y,1,rand()*18,'#c2e7ff48')}
 }
 function board(){
  const z=ease(.08,.94)
  r(0,0,540,960,g(0,0,140,928,'#111622','#526064','#252831'))
  at(270,354,1.33-.33*z,.01*(1-z))
  r(-258,-256,516,517,'#17212d');r(-254,-252,508,507,'#b59e76');r(-250,-248,500,498,g(-180,-232,118,244,'#bd905c','#855137','#543325'))
  for(let j=0;j<550;j++)r(rand()*497-250,rand()*496-248,3+rand()*5,1,'#f0d78935')
  r(-113,-222,226,36,paper);text('ДЕЛО  /  20',0,-196,23,ink)
  for(let j=0;j<8;j++){
   let x=-177+j%4*117,y=j<4?-86:105
   at(x,y,.79,.096*sin(j*19.76))
   r(-62,-79,133,190,'#140f1c7d');r(-66,-84,132,188,paper)
   c.save();c.beginPath();c.rect(-60,-76,120,152);c.clip();portrait(j);c.restore()
   text(['04.05','26.05','07.06','30.06','14.08','31.08','12.09','02.10'][j],0,97,18,ink)
   e(0,-84,6,6,red);e(0,-86,5,5,'#dc473c');e(-1,-88,2,1,paper)
   if(j<7||u>.62){
    let k=j===7?ease(.62,.92):1
    line('M-55 67L'+(-55+k*110)+' '+(67-k*133),'#c31e27bc',5)
   }
   end()
  }
  end()
  glow(172,129,381,'#ffdd993a')
  // Over-the-shoulder dolly exposes the last row.
  vet(203-236*z,1530-143*z,1324-251*z,'back')
 }
 function press(){
  r(0,0,540,960,g(0,0,515,829,'#955933','#6f3b29','#30232a'))
  for(let i=0;i<140;i++)r(rand()*500,rand()*960,154+rand()*100,1,'#36181b4e')
  caseLetter(c,250,229,450,-.22)
  let slide=ease(0,.39)
  at(271,636+201*(1-slide),1+.035*ease(.1,1),-.117+.067*slide)
  r(-242,-355,510,827,'#190d1a9c')
  r(-254,-366,504,840,g(-250,0,248,35,'#c1ad90','#f6eed4','#dfcfb0'))
  r(-238,-339,472,3,ink);text('ГОРОДСКОЙ ВЕСТНИК',-41,-302,33,ink,'Georgia, serif',359)
  text('№ 108',185,-316,15,ink);text('ОКТЯБРЬ',185,-301,13,ink);r(-238,-292,472,5,ink)
  text('ФОТОГРАФ',0,-214,77,'#892021','Arial',458)
  text('СНОВА УБИЛ',0,-149,64,ink,'Arial',457)
  r(-235,-134,465,3,ink)
  for(let j=0;j<4;j++)for(let i=0;i<44;i++)r(-229+j*117,-111+i*12,68+rand()*38,5,'#3c3534b8')
  at(-117,17,1.85);r(-64,-80,128,162,paper);c.beginPath();c.rect(-60,-76,120,152);c.clip();portrait(7);end()
  p('M-254 30L249 12V54L-254 46Z','#51302521')
  line('M-249 31L249 14','#fff7e6',2)
  end()
 }
 at();c.lineCap=c.lineJoin='round'
 if(shot==='portrait')portrait(u);else if(shot==='lab')lab()
 else if(shot==='yard')yard()
 else if(shot==='faces')board()
 else if(shot==='press')press()
 end()
}
