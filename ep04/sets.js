// The floor meets the back wall at 540. Actors stand one tile closer at 620.
function hospital(room,scroll=0){
 const wrap=(x,n)=>x-n*floor(x/n)
 const wall=(y,h,f)=>rect(-540,y,1620,h,f)
 function floorGrid(col){
  wall(540,1040,grad(540,850,col,'#202741','#090c21'))
  for(let j=0;j<7;j++){
   let y=540+15*j+9*j*j
   wall(y,2,'#07132d8c');wall(y+2,1,'#aadcff33')
  }
  for(let j=-12;j<=12;j++){
   let x=82*j-wrap(scroll,82)
   line([270+x*.71,540,270+x*4,1450],'#080f2799',2)
  }
  for(let j=0;j<5;j++){
   let x=j*256-240-wrap(scroll,256)
   p([x,541,x+46,541,x*1.8-123,812,x*1.8-213,812],grad(535,820,'#bcfffa2e','#c8fbff00'),null)
  }
 }
 function cross(x,y,s,f){
  rect(x-s,y-s/3,s*2,s*2/3,f);rect(x-s/3,y-s,s*2/3,s*2,f)
 }
 function lamp(x,y,w){
  p([x-w-14,y-20,x+w+14,y-20,x+w,y,x-w,y],D)
  rect(x-w,y-9,2*w,8,'#cefaff')
  glow(x,y,145,'#78effd4d')
  p([x-w,y,x+w,y,x+w+145,574,x-w-145,574],grad(y,574,'#b5fbff26','#c0ffff05'),null)
 }
 function lobby(){
  wall(-500,1040,grad(0,500,D,'#273c6b','#4b6490'))
  // Storm seen through the corner window. Only the glass brightens.
  c.save();c.beginPath();c.rect(270,98,290,370);c.clip()
  rect(270,98,290,370,grad(98,425,'#211940','#3f569f','#96cce9'))
  let v=wrap(t+2.3,5.7)
  if(v<.65){
   c.save();c.globalAlpha*=.85*(1-v/.65)**3
   p([476,94,372,228,421,205,335,348,440,187,397,203],W,null)
   line([397,200,366,191,319,223],B,2);glow(397,192,201,'#e9faffdf');c.restore()
  }
  for(let i=0;i<5;i++){
   let x=263+66*i,y=313+41*cos(i*3.7)
   rect(x,y,69,182,'#2c4169');rect(x+12,y-18,22,18,'#223359')
   for(let j=0;j<9;j++)rect(x+9+16*(j%3),y+9+19*floor(j/3),9,12,(j+i)%4?'#58799a':G)
  }
  for(let i=0;i<85;i++){
   let y=wrap(137*i+377*t,392)+87,x=wrap(199*i-.25*y,304)+259
   line([x,y,x-4,y+18],'#bfeffe81',1.4)
  }
  for(let i=0;i<4;i++)rect(268+89*i,85,10,393,D)
  for(let y of [145,257,370,453])rect(264,y,310,10,D)
  line([444,259,403,289,426,309,377,362],'#b8d4ed96',2)
  line([402,290,389,269,365,265],'#b8d4ed85',1);c.restore()
  rect(252,462,341,12,D);rect(254,461,330,3,'#a3c6e6')
  rect(-80,241,319,220,D);rect(-75,252,301,198,'#1f2d51')
  for(let i=0;i<3;i++){
   let y=270+53*i
   for(let j=0;j<9;j++){
    let x=23*j,h=35+8*sin(i*7+j*63)
    rect(x,y+39-h,19,h,j%4?'#475c7b':'#745668');rect(x+5,y+13,9,4,'#d5cdad')
   }
   rect(-80,y+39,301,7,D)
  }
  at(108,208,1,.04*sin(1.35*t)+.044)
  for(let x of [-91,89])rect(x,-155,4,149,D)
  rect(-131,-30,271,60,D);rect(-128,-27,264,53,'#154760')
  cross(-99,0,17,'#97fff0');txt('РЕГИСТРАТУРА',25,10,28,'#befff3',191,1);end()
  p([-90,405,229,405,271,434,271,541,-90,541],'#203559')
  rect(-80,434,350,10,'#7290b2');rect(-80,449,350,15,'#101d3b')
  at(43,392,1,-.24)
  for(let i=0;i<4;i++)rect(-57+i*19,-i*4,74,14,'#bfc1c7')
  end()
  floorGrid('#354d77')
  p([270,540,535,540,217,760,-94,760],grad(540,760,'#87dcff40','#77b3ff03'),null)
  for(let i=0;i<6;i++){
   let x=12+113*i,y=570+(i*67)%147
   p([x-21,y,x+13,y-4,x+24,y+5,x-11,y+10],'#93aac9',D,1)
   line([x,y,x+12,y+1],'#526483',2)
  }
 }
 function hall(){
  wall(-500,1040,grad(0,540,D,'#37537b','#537790','#26334a'))
  wall(197,14,D);wall(400,125,'#254460');wall(399,5,'#8aa7b1');wall(521,20,D)
  for(let i=-2;i<5;i++){
   let n=i+floor(scroll/318),x=i*318-wrap(scroll,318)
   at(x,0)
   rect(8,197,34,344,'#152642');rect(34,197,6,344,'#6b86a3')
   rect(55,253,139,126,D);rect(62,259,126,113,grad(259,374,'#18213b','#417997'))
   for(let j=0;j<7;j++)rect(62,265+15*j,126,7,'#203653')
   rect(121,259,7,114,D)
   p([65,370,112,259,150,259,102,370],'#a9e9fe21',null)
   rect(208,252,91,61,'#16284c');txt('0'+(wrap(n,8)+1),242,298,37,'#aad0d6',52,0)
   line([271,271,283,282,271,293],'#a5e1db',5)
   rect(201,326,101,14,'#16284c');rect(202,327,100,4,'#a47863')
   lamp(159,180,73)
   let blink=.5+.5*cos(5*t+n)
   rect(6,211,33,18,D);rect(10,213,25,12,'#ff675d');glow(22,220,40+59*blink,'#ff3e4799')
   end()
  }
  wall(428,16,D);wall(429,3,'#b3ccda')
  floorGrid('#44627e')
  for(let y of [558,677])wall(y,4,'#d6b57598')
 }
 function lift(){
  wall(-500,1070,grad(0,525,D,'#4d425d','#9a7271','#3b334c'))
  for(let j=0;j<3;j++){
   let x=62+139*j
   rect(x,162,137,384,grad(168,559,'#3f4159','#af8986','#4b4763'))
   p([x,288,x+137,197,x+137,267,x,358],'#ffc59b2e',null)
   rect(x,169,4,368,'#dbb89c47');rect(x+133,169,6,368,'#24203c')
   for(let m of [11,120])for(let y of [185,520])oval(x+m,y,3,3,'#e1b694',D)
  }
  rect(62,431,416,17,D);rect(62,432,416,4,'#dcbea8')
  for(let i=0;i<21;i++)rect(88+18*i,476,10,25,'#322439')
  floorGrid('#7d5969')
  at(270,0);mirror(()=>{
   p([207,155,317,-25,708,-114,708,973,207,543],grad(0,690,D,'#756073','#251932'))
   p([208,433,407,492,407,526,208,451],D)
   line([208,434,407,494],'#c4948b',5)
   line([209,155,209,541,558,799],'#ffa873',4)
   rect(219,190,7,168,'#ffe1b7');glow(222,255,98,'#ff973e69')
  });end()
  rect(66,152,408,17,D);rect(117,156,302,6,'#fff0c1')
  glow(270,147,152,'#ffcf9c65')
  for(let i=0;i<5;i++){
   let y=175+wrap(t*132+40*i,200)
   p([66,y,474,y-4,474,y+12,66,y+16],'#ffc28b0e',null)
  }
 }
 function lab(){
  wall(-500,1040,grad(0,535,D,'#12505b','#5d9e92','#214250'))
  for(let i=0;i<13;i++)wall(67+37*i,2,'#08253760')
  for(let i=-3;i<14;i++)rect(50*i,40,2,500,'#08253760')
  at(270,0);mirror(()=>{
   rect(161,215,199,316,'#0a2739');rect(168,222,188,302,'#236071')
   for(let i=0;i<4;i++){
    let y=275+i*65
    for(let j=0;j<3;j++){
     let x=178+j*33,h=22+9*sin(7*i+j*3)
     rect(x+6,y-h-11,11,16,D);rect(x,y-h,24,h,'#132c3d')
     rect(x+2,y-h+3,20,h-5,j===i?'#d18761':'#5aa197');rect(x+3,y-h/2,14,5,'#b6d4ca')
    }
    rect(168,y,188,7,D)
   }
   line([129,0,129,130,72,175,72,210],D,18)
   line([126,0,126,130,69,175,69,210],'#608489',6)
   oval(129,130,12,12,'#93c1b6',D,4)
  });end()
  floorGrid('#427575')
  for(let i of [-1,1]){
   let x=270+i*83
   at(x,204,1,-i*.27)
   p([-72,0,-57,-24,47,-24,72,0,54,22,-53,22],'#387477',D,4)
   oval(0,6,64,19,'#102d3c')
   for(let j=-2;j<3;j++)oval(23*j,8,10,9,'#daffed','#86fff4',2)
   end()
   p([x-55,210,x+52,210,422+45*i,602,94+45*i,602],grad(210,597,'#b2ffe344','#b2ffe307'),null)
   glow(x,219,119+7*sin(3*t),'#8dffd790')
  }
  for(let i=0;i<24;i++)oval(95+(i*173)%340+sin(t+i)*10,245+wrap(122*i-t*19,270),1,1.4,'#bdffe37a')
 }
 function roof(){
  wall(-500,1040,grad(0,479,'#252451','#8e5281','#fe9b6c','#ffe5a0'))
  oval(377,310,73,73,'#ffe588');glow(377,310,200,'#fff49d99')
  for(let j=0;j<8;j++){
   let x=wrap(177*j+6*t,972)-220,y=167+54*sin(j*8)+18*j
   p([x-161,y,x-24,y-7,x+6,y-17,x+119,y-13,x+61,y-6,x+173,y],'#ffe2be77',null)
  }
  for(let layer=0;layer<2;layer++)for(let i=-10;i<23;i++){
   let x=i*51+layer*34,y=381+layer*51+49*sin(i*7.47+layer*27)
   let f=layer?'#413559':'#9c596c'
   rect(x,y,50,540-y,f);rect(x+8,y-15,27,16,f);rect(x+19,y-37,2,36,f)
   rect(x,y,4,540-y,'#ffb67e68')
   if(layer&&x>-88&&x<571)for(let j=0;j<6;j++)rect(x+9+12*(j%3),y+11+14*floor(j/3),6,8,(i+j)%4?'#815566':G)
  }
  for(let i=-6;i<13;i++){
   let x=92*i
   rect(x,455,6,84,D)
   if(i%5===0){rect(x-4,442,14,14,R);glow(x+3,449,34+12*sin(4*t),'#ff3c24af')}
  }
  for(let y of [462,489,530])wall(y,7,D)
  wall(540,1070,grad(540,950,'#925870','#433957',D))
  oval(270,631,316,81,'#5e4056','#ffc380',8)
  oval(270,631,298,75,null,'#f2dbad',3)
  p([215,586,250,586,228,672,177,672],'#ffdea185',null)
  p([290,586,325,586,363,672,312,672],'#ffdea185',null)
  rect(219,620,99,14,'#ffdea185')
  for(let i=0;i<16;i++){
   let x=wrap(187*i+155*t,860)-140,y=251+(i*163)%412
   line([x,y,x+14+i%6*7,y-3],'#fee7c688',1.5)
  }
 }
 c.save()
 if(room==='lobby')lobby()
 else if(room==='hall')hall()
 else if(room==='lift')lift()
 else if(room==='lab')lab()
 else if(room==='roof')roof()
 else throw Error('Unknown hospital room '+room)
 c.restore()
}
