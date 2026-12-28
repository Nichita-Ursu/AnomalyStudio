// Backdrops in stage coordinates. Dock waterline 580, all solid ground at 620.
// Scenery never consumes the actors' random sequence.
function harbor(room,scroll=0){
 const mod=(v,n)=>v-n*floor(v/n),span=(y,h,f)=>rect(-700,y,1940,h,f)
 const night=room!=='street'&&room!=='dawn',sunrise=room==='dawn'
 function sky(){
  span(-600,2100,night?grad(0,565,'#090e2e','#1e3772','#3188ae','#82c4ce'):sunrise?grad(40,520,'#314186','#7855aa','#fe9e89','#ffe9a1'):grad(75,533,'#301846','#8c3864','#ed624f','#ffbc6d'))
  let X=(sunrise?154:night?372:325)-mod(scroll*.012,750),Y=sunrise?421:night?229:312,r=night?42:76
  if(night)for(let i=0;i<56;i++){
   let x=mod(i*311-scroll*.018,900)-170,y=mod(17*i*i+8*i,330)
   oval(x,y,.9+.45*sin(t+i),1.2,'#caecffad')
  }
  oval(X,Y,r,r,night?'#b8f2ff':'#ffe295');glow(X,Y,r*2.8,night?'#84dbff59':'#ffcb6f94')
  for(let i=0;i<14;i++){
   let x=mod(i*291+t*(4+i%3)-scroll*.069,1170)-310,y=141+mod(i*71,294)
   at(x,y,.52+i%5*.17)
   p([-160,4,-58,-3,-28,-17,9,-14,62,-44,107,-34,136,-9,197,-5,215,3],night?'#28396885':sunrise?'#ffd9ca62':'#7729546e',null)
   line([-74,9,127,7],night?'#73b8e24f':'#fff2b952',2);end()
  }
  if(!night)for(let i=0;i<4;i++){
   let a=mod(t*31+54*i,840)-120,b=248+37*sin(i*2)+13*cos(t+i),k=8*sin(t*5+i)
   line([a-15,b-k,a-8,b-3-k*.6,a,b+2,a+6,b-4-k*.5,a+13,b-k],'#4c284c',2.5)
  }
 }
 function horizon(y){
  for(let i=-3;i<8;i++){
   let x=i*133-mod(scroll*.12,133)
   p([x-132,y,x+4,y-115+27*sin(i*6),x+125,y-41,x+173,y],night?'#42628b':'#95496788',null)
  }
  let delta=scroll*.19
  for(let j=-3;j<17;j++){
   let i=j+floor(delta/49),x=j*49-mod(delta,49),h=55+32*cos(i*4)
   rect(x,y-h,51,h,night?'#273c68':'#60365a')
   if(i%2)rect(x+16,y-1.36*h,9,h*.4,night?'#273c68':'#60365a')
   for(let n=0;n<3;n++)rect(x+6+n*11,y-h+11,7,4,i%3===1?G:'#82d3ff96')
  }
 }
 function crane(x,y,s,flip=1,lit=false){
  const ink=lit?'#172846':'#344773',edge=lit?'#f0a34f':'#8490ae'
  at(x,y,s*flip,0,s)
  p([-45,0,-21,-143,14,-143,52,0,28,0,-1,-107,-22,0],ink,ink)
  line([-41,-8,-19,-138,-7,-245,2,-245,14,-148,45,-6],edge,3)
  rect(-49,-142,103,18,ink)
  line([-39,-130,39,-65,-33,-65,37,-126],ink,6)
  line([-112,-180,-4,-246,155,-197,-12,-233,-112,-166],ink,3)
  p([-112,-183,164,-201,164,-188,-112,-157],ink,ink)
  line([-112,-183,164,-201],edge,4)
  for(let j=0;j<12;j++){
   let a=-105+j*22,b=-179-j*1.4
   line([a,b,a+11,b+13,a+22,b-1],edge,1.5)
  }
  rect(-109,-163,39,27,ink);rect(-31,-184,65,43,ink);rect(12,-170,17,20,lit?G:'#b5dcfa')
  at(105,-181,1,.035*sin(t*1.53+x))
  line([-6,0,-6,86,6,86,6,0],ink,2)
  p([-12,82,12,82,9,98,0,104,-8,98],edge,ink,3)
  line([0,102,0,110,7,112,10,107],ink,5);end()
  oval(-4,-248,4,4,R);glow(-4,-248,20+8*sin(t*4+x),'#ff5638a8');end()
 }
 function water(y){
  span(y,1300,night?grad(y,960,'#2682a3','#135372','#0b1839','#070f29'):grad(y,700,'#ed9480','#965488','#312555'))
  for(let j=0;j<52;j++){
   let x=mod(j*177+t*(4+j%7)-scroll*.35,946)-206,Y=y+mod(j*j*9,385)+sin(t*2+j)*2
   let w=17+mod(66*j,91)
   p([x,Y,x+w*.4,Y-2,x+w,Y,x+w*.22,Y+3],j%3?'#c2f8ff47':'#08194362',null)
  }
  for(let i=0;i<22;i++){
   let x=(sunrise?154:night?372:325)+18*sin(t*2+i*8),Y=y+5*i+i*i*.46,w=6+mod(i*9,34)
   line([x-w,Y,x+w,Y],night?'#9cfaff75':'#fff3b9a1',2+i*.1)
  }
 }
 function port(){
  sky();horizon(513)
  crane(45-scroll*.24,518,.62,1)
  crane(488-scroll*.24,520,.72,-1)
  p([-500,514,964,514,965,583,-500,583],'#153056',null)
  for(let i=0;i<24;i++)rect(29*i-52,525,19,4,i%3?'#88d9ee':G)
  crane(143-scroll*.45,575,1.22,1,true);crane(503-scroll*.45,575,1.03,-1,true)
  for(let i=-6;i<15;i++){
   let x=i*63-mod(scroll*.51,63)
   rect(x,549,60,30,i%2?'#245576':'#753550');rect(x,549,60,3,'#83b6c8')
   rect(x+8,557,13,4,G)
  }
  water(580)
 }
 function asphalt(y){
  span(y,1190,grad(y,875,'#46506b','#2a3154','#141730','#100f2c'))
  span(y,8,D);span(y+8,4,'#97abc5')
  for(let j=-4;j<8;j++){
   let x=144*j-mod(scroll,144)
   p([x,y+134,x+91,y+134,x+96,y+142,x-5,y+142],'#ffaf5388',null)
   line([x,y+12,x-39,y+145,x-24,y+151,x-69,y+280],'#0e163962',2)
  }
  for(let j=0;j<12;j++){
   let x=mod(151*j-scroll,940)-165,Y=y+34+mod(j*29,221)
   p([x,Y,x+82,Y-3,x+105,Y+1,x+34,Y+4],'#99e1ff27',null)
  }
 }
 function street(){
  sky();horizon(490);water(490)
  at(270,0);mirror(i=>{
   let height=i<0?177:252
   p([116,height+97,253,height,560,height,560,565,116,514],'#30233f')
   p([116,height+97,253,height,253,550,116,514],'#733359')
   for(let j=0;j<4;j++){
    let y=height+114+(433-height)*j*.25
    for(let k=0;k<3;k++){
     let x=127+42*k,a=y-(21-3*j)*k
     p([x,a,x+27,a-9,x+27,a+26,x,a+34],j===1&&k===2?'#ff9d53':'#271d3b')
     line([x,a+34,x+27,a+26],'#d65b57',3)
    }
   }
   p([110,height+102,255,height-5,440,height-5,440,height+17,258,height+17,109,height+114],'#3d2443')
   rect(92,257,9,293,D);line([97,325,78,299,33,299],D,6);rect(25,297,34,9,G)
   glow(42,308,58,'#ffbd5c80')
   line([90,250,97,301,151,278,274,216],D,3)
   line([0,285,41,279,99,253],D,2)
   p([41,307,-31,546,112,546], '#ffe8ab14',null)
  });end()
  asphalt(544)
  at(96,405,1,-.08)
  rect(-58,-32,116,66,D);rect(-54,-28,108,58,'#334c66')
  txt('ПОРТ',0,0,27,G,89);line([-33,14,31,14,18,6,31,14,18,23],G,3)
  end()
  for(let j=0;j<8;j++){
   let x=mod(t*74+93*j,689)-78,y=600+31*sin(t*3+j)
   at(x,y,1,t*4+j);p([-9,-5,12,-4,8,6,-12,3],'#faac716b',null);end()
  }
 }
 function road(){
  sky();horizon(445)
  for(let j=-2;j<=3;j++){
   let x=321*j-mod(scroll*.44,321)
   p([x,330,x+155,246,x+322,330,x+322,538,x,538],'#223454')
   line([x,330,x+155,246,x+322,330],'#6194b8',7)
   for(let k=0;k<8;k++)rect(x+17+k*37,335,30,49,k%3?'#558aa9':'#7fbabc')
   for(let k=0;k<2;k++)rect(x+12+k*156,393,139,115,D)
  }
  for(let j=-2;j<5;j++){
   let n=scroll*.82,i=j+floor(n/233),x=233*j-mod(n,233)
   for(let k=0;k<(i%3===0?2:1);k++){
    at(x,445-k*103)
    rect(0,0,230,105,D);rect(3,5,224,95,['#327095','#9d3f4e','#2a5b75'][mod(i+k,3)])
    for(let m=0;m<15;m++)rect(11+14*m,10,7,84,'#09163059')
    rect(3,5,224,4,'#b3cecb87');rect(158,24,59,30,D);txt('0'+mod(i,10),188,48,26,'#abc8df',49,1)
    end()
   }
  }
  for(let j=-1;j<=2;j++){
   let x=j*393-mod(.89*scroll,393)
   rect(x,185,11,376,D);line([x,200,x+70,181,x+70,201],D,8)
   rect(x+47,199,48,12,'#adffff');glow(x+71,208,103,'#68edff8a')
   p([x+48,211,x+94,211,x+205,549,x-61,549],'#8dffff18',null)
  }
  asphalt(548)
 }
 function cabin(){
  at(23,-26,.91);port();end()
  span(-580,762,grad(0,173,D,'#39405a'));span(171,19,D)
  for(let x of [57,483]){
   let i=x>270?1:-1
   line([x,180,x-i*34,565],D,34);line([x-5,184,x-5-i*34,565],'#846265',11)
   for(let y=205;y<565;y+=81)oval(x-(y-180)*i*.09,y,4,4,'#e19e58',D)
  }
  p([91,183,238,183,112,509,85,542],'#ceefff19',null)
  p([366,183,425,183,213,560,194,553],'#ceefff19',null)
  span(505,116,D);span(510,19,'#ad7557');span(531,79,'#3e3852')
  for(let i=-6;i<21;i++)rect(i*37,548,22,42,'#27283d')
  span(606,721,grad(606,870,'#6a5362','#251934',D))
  for(let j=-6;j<9;j++)line([270+42*j,606,270+196*j,960],D,2)
  for(let y=654;y<960;y+=93)span(y,3,'#25172f')
  at(270,0);mirror(()=>{
    p([180,526,270,457,700,457,700,721,183,654],'#272440',D,4)
    p([180,526,270,457,700,457,700,505,183,560],'#615263',D,4)
    for(let i=0;i<4;i++)oval(204+i*17,529-i*11,7,5,i%2?G:'#49ced6',D,2)
    rect(194,566,78,50,D)
    for(let j=0;j<6;j++)rect(201+10*j,575,5,29,j%3?'#3d5e77':G)
  });end()
 }
 function dawn(){
  sky();horizon(474);crane(445,490,.58,-1);water(477)
  let x=mod(800-9*t,1020)-200
  at(x,495,.78);p([-89,-26,110,-26,71,0,-60,0],'#3f355c');rect(-41,-58,82,31,'#e69d7c')
  rect(-28,-52,54,13,'#453b62');rect(13,-81,8,29,D);end()
  asphalt(566)
  for(let i=-2;i<7;i++){
   let x=i*122
   rect(x,492,14,79,D);rect(x-4,492,22,9,G)
   line([x+6,512,x+30,526,x+62,531,x+99,528,x+128,512],D,4)
  }
  span(577,68,'#ffb96924')
 }
 if(room==='street')street()
 else if(room==='road')road()
 else if(room==='cabin')cabin()
 else if(room==='dawn')dawn()
 else port()
}
