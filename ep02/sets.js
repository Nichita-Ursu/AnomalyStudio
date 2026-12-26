// All locations share the same plane for feet, at y=635. Local hashes keep
// silhouettes, window lights and debris stable across cuts and timeline seeks.
function locationArt(id,pan=0,damage=0){
 const d=cl(damage),off=pan*21,tau=2*pi,ink='#0e0d24',amber='#ffcc7a',aqua='#75e5ff'
 const hash=i=>{let a=sin(i*147.32+11.1)*42187;return a-floor(a)}
 function clip(x,y,w,h){c.save();c.beginPath();c.rect(x,y,w,h);c.clip()}
 function haze(y,col,speed=5){
  for(let i=0;i<9;i++){
   let x=((1100+i*117+t*speed)%1020)-260-off*.3,b=y+98*hash(i)
   p([x,b,x+62,b-9,x+92,b-6,x+125,b-18,x+180,b-12,x+275,b-18,x+186,b-4,x+67,b+3],col,null)
  }
 }
 function windows(x,y,w,h,n,m,key,col){
  let dx=w/n,dy=h/m
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   let v=hash(key+i+17*j)
   if(v<.12)continue
   rect(x+i*dx,y+j*dy,dx*.59,dy*.47,v>.79?col:v>.55?'#9b9ccb66':'#050a2055')
  }
 }
 function blocks(base,dist,layer,col,lights){
  let w=layer?60:33
  for(let i=-3;i<23;i++){
   let x=i*w-off*dist,b=hash(i+layer*77),h=layer?65+168*b:50+100*b
   if(x>638)break
   at(x,base,1)
   rect(0,-h,w+1,h+10,col);rect(w*.16,-h-8,w*.47,8,col)
   if(b>.68){line([w*.4,-h,w*.4,-h-29],col,2);rect(w*.4-1,-h-30,3,3,'#ff6a64')}
   rect(w*.74,-h,w*.26,h,'#06091f44')
   windows(4,-h+10,w*.68,h-9,layer?5:3,floor(h/12),i*61,lights)
   end()
  }
 }
 function skyline(base,colA,colB,lights){
  blocks(base-58,.16,0,colA,lights);blocks(base,.43,1,colB,lights)
 }
 function room(){
  rect(-90,-90,730,1170,grad(50,625,'#151329','#563457','#231f38'))
  at(-off*.65,0)
  for(let j=0;j<18;j++)rect(-90+j*44,25,1,559,'#fc94a516')
  rect(-90,78,720,16,ink);rect(-90,94,730,3,'#ab536d')
  rect(-19,157,281,366,ink);rect(-12,164,267,350,'#976887')
  clip(-5,171,253,336)
  rect(-5,171,253,336,grad(171,497,'#192654','#a04d83','#fc7568'))
  haze(232,'#ffb38547',1)
  glow(127,322,115,'#ff9844aa')
  skyline(535,'#5a426e','#202447',amber)
  for(let j=0;j<4;j++)p([-115+j*105,510,83+j*105,171,113+j*105,171,-85+j*105,510],'#e1d8ff14',null)
  for(let j=0;j<44;j++){
   let x=hash(j)*260,y=170+(hash(111+j)*350+t*(24+j*.69))%370
   line([x,y,x-1,y+7],'#9acad95c',1)
  }
  end()
  rect(105,162,12,345,ink);rect(-12,265,268,10,ink)
  rect(-32,501,302,15,ink);rect(-32,501,302,4,'#cb8290')
  for(let i=0;i<4;i++){
   let w=i*14
   p([-69+w,132,-17+w,132,-24+w,337,-6+w+sin(t+i*.53)*8,551,-65+w,535],i%2?'#441a38':'#8e3855',ink)
  }
  rect(298,148,319,8,ink)
  for(let i=0;i<8;i++){let h=20+hash(i)*22;rect(420+i*13,148-h,10,h,['#cf8060','#965977','#4c7c9d'][i%3]);rect(420+i*13,139,10,2,amber)}
  for(let [x,y,s] of [[336,235,1],[434,213,.7]]){
   at(x,y,s);rect(-40,-55,80,110,ink);rect(-35,-50,70,100,'#e5a376')
   rect(-31,-46,62,92,'#33204c');oval(0,-8,21,21,'#f99e60')
   p([-31,11,-9,-6,4,8,19,-2,31,7,31,45,-31,45],'#154664',null)
   p([-31,28,2,17,31,23,31,45,-31,45],ink,null);end()
  }
  rect(-108,553,760,37,ink);rect(-108,558,760,4,'#995c62')
  rect(-108,585,760,492,grad(585,971,'#68424c','#1d1529'))
  for(let i=-6;i<=6;i++)line([270+i*58,585,270+i*276,1040],ink,2)
  for(let j=0;j<6;j++)rect(-103,588+11*j*j,750,2,'#1d162ca3')
  p([-72,617,127,611,341,737,-74,784],'#d8616c26',null)
  oval(456,619,167,16,'#10082472')
  rect(366,470,16,151,ink);rect(517,470,66,153,ink)
  for(let j=0;j<3;j++){rect(525,482+j*45,49,37,'#66375b');rect(534,493+j*45,24,3,'#eda278')}
  p([355,446,561,446,589,474,333,474],'#975358');rect(333,473,252,12,ink)
  rect(452,423,12,27,ink);rect(418,449,77,5,ink)
  rect(370,327,176,106,ink);rect(377,334,162,91,grad(334,425,'#113d63','#27abc0'))
  for(let i=0;i<10;i++)rect(386,341+i*7,17+hash(i)*55,2,i%3?aqua:amber)
  glow(465,382,139,'#35edff39')
  p([399,459,481,459,493,470,393,470],ink)
  for(let j=0;j<8;j++)rect(402+9*j,462,6,3,aqua)
  oval(366,447,10,9,null,amber,3);rect(344,433,20,23,'#cf6745')
  // Warm pendant and cool light from the monitor.
  line([202,-90,202,182],ink,3)
  glow(202,213,132,'#ffac3677');oval(202,204,12,12,'#ffe29a')
  p([170,205,192,176,212,176,234,205],ink);line([171,205,233,205],amber,3)
  end()
 }
 function tower(x,y,w,h,i,color){
  let sign=x<270?-1:1,lean=d*(.11+.24*hash(i))*sign
  at(x,y,1,lean)
  rect(-w/2,-h,w,h+42,color);rect(-w/2,-h,14,h,'#bfa0e81e')
  rect(-w/2+10,-h-12,w*.63,12,ink)
  line([0,-h,0,-h-43],ink,4)
  let lit=id==='street'?aqua:amber
  windows(-w/2+13,-h+10,w-23,h-17,6,Math.ceil(h/21),i*12,lit)
  for(let j=0;j<h;j+=62)rect(-w/2-2,-h+j,w+4,4,ink)
  line([-sign*w/2,0,-sign*w/2,-h],lit+'99',2)
  if(d>0){
   let a=h*.48
   p([-w*.5,-a,4,-a+13*d,-10,-a-24,27,-a-17,w*.5,-a-51,w*.5,-a-51+76*d,13,-a+14*d,-w*.5,-a+d*30],ink,null)
   line([-w*.5,-a,4,-a+13*d,-10,-a-24,27,-a-17,w*.5,-a-51],'#ff554d',d*3)
  }
  end()
 }
 function lamp(x,y,s){
  at(x,y,s)
  line([0,0,0,-197,18,-219,61,-219],ink,7)
  rect(-7,-24,14,24,ink);rect(26,-219,33,6,'#fff1bf')
  p([26,-213,60,-213,118,5,-40,3],'#ffd4800d',null)
  glow(43,-214,54,'#ffe374a3');end()
 }
 function boulevard(){
  rect(-98,-95,760,1170,grad(82,549,'#0e1538','#23567a','#ed8193'))
  haze(246,'#cf91d170')
  skyline(539,'#485079','#1e3456','#ffb965')
  glow(270,505,184,'#209ffc55')
  for(let i=0;i<3;i++)for(let k of [-1,1])
   tower(270+k*(125+96*i)-off*.62,555+7*i,88+i*25,181+106*i,i+k,k<0?'#1d1d44':'#262442')
  at(-off,0)
  for(let j=0;j<3;j++){
   rect(20,268+j*37,48,37,ink)
   p([27,287+j*37,44,274+j*37,61,287+j*37,44,300+j*37],'#641965','#ff6ecf',2)
   glow(44,286+j*37,40,'#ff448844')
  }
  for(let i=0;i<3;i++)line([-115,155+i*40,201,334+i*11,520,205+i*27,710,178],ink,2)
  rect(-115,543,770,534,grad(543,902,'#474066','#18223d','#0b0b21'))
  for(let i of [-1,1]){
   p([270+i*63,543,270+i*430,543,270+i*430,971,270+i*370,833],'#273450')
   line([270+i*63,543,270+i*407,869],'#ffb556',4)
   line([270+i*42,543,270+i*384,1005],'#f9c88888',3)
  }
  for(let i=0;i<7;i++){
   let y=543+10*i*i,w=1+i*3
   p([270-w,y,270+w,y,270+w*1.3,y+5+i*7,270-w*1.3,y+5+i*7],'#e5cede8a',null)
  }
  for(let i=0;i<57;i++)rect(hash(i+1)*706-70,552+hash(i*7)*220,hash(i+8)*49,2,i%2?'#3acfff42':'#ff659d34')
  lamp(36,605,1.62);lamp(150,560,.74);lamp(409,560,.71)
  at(455,583-d*126,.88,d*.31)
  oval(0,12,89,7,'#090617a6')
  p([-99,5,-96,-26,-61,-37,-32,-65,27,-67,64,-38,87,-35,95,4],grad(-67,4,'#c24d66','#4c244b'),ink,3)
  p([-53,-36,-28,-59,0,-59,0,-36],ink);p([6,-59,24,-59,54,-36,6,-36],ink)
  for(let j of [-57,58]){oval(j,4,17,17,ink);oval(j,4,9,9,'#626584')}
  rect(-95,-22,26,10,aqua);glow(-85,-20,56,'#abfbff99')
  end();end()
 }
 function plaza(){
  rect(-99,-97,750,1170,grad(0,539,'#220f35','#a21a46','#ff9d52'))
  glow(288,365,226,'#ff8826af')
  haze(170,'#2b123863',17);haze(258,'#ffcc8054',10)
  skyline(532,'#994957','#45233b','#fca564')
  tower(501-off*.55,542,154,329,1,'#46213c')
  tower(31-off*.55,542,143,246,5,'#42223b')
  at(111-off*.72,535,1,-d*.31)
  rect(-36,-259,72,259,'#372035')
  for(let j=-2;j<=2;j++)rect(12*j-2,-172,5,160,'#bf5155')
  p([-36,-266,-17,-298,0,-359,18,-298,36,-266],ink,amber,1)
  rect(-44,-265,88,9,'#ff9558')
  rect(-42,-196,84,8,'#ff9558')
  oval(0,-227,28,28,'#ffe3ac',ink,4)
  at(0,-227);for(let i=0;i<12;i++){c.rotate(pi/6);rect(-1,-24,2,5,ink)}
  line([-12,-9,0,0,14,-14],ink,3);c.rotate(t*.11+d*9);rect(-1,-22,2,24,'#b62648');end()
  end()
  rect(-100,534,770,534,grad(534,842,'#b56a68','#462540','#211431'))
  for(let i=-9;i<=9;i++)line([270+i*30-off*.3,535,270+i*282-off,998],'#2e143eaa',2)
  for(let i=0;i<8;i++)rect(-90,535+8*i*i,740,3,'#26162b80')
  at(393-off,574,1,-d*.14)
  for(let j=0;j<4;j++){rect(-68+j*8,-j*10,136-j*16,10,'#3c2034');rect(-68+j*8,-j*10,136-j*16,2,'#e78c61')}
  p([-25,-30,-9,-142,0,-158,15,-129,27,-30],'#34233e','#ebb37e',2)
  p([0,-151,15,-129,27,-31,0,-31],'#734360',null)
  oval(0,-120,34,34,null,amber,5)
  end()
 }
 function ruin(){
  if(d<=0)return
  c.save();c.globalAlpha=d
  glow(270,434,411,'#ff103b78')
  for(let s of [-1,1]){
   at(270,535,s,0,1)
   p([5,0,116,54,92,68,226,162,151,134,42,236,139,122,57,66,94,54],ink,null)
   line([5,0,116,54,92,68,226,162],'#ff7845',3)
   line([151,134,42,236],'#e4283f',2)
   end()
  }
  for(let i=0;i<38;i++){
   let q=hash(i),x=i%2?445+92*q:98-90*q
   at(x+d*19*sin(t+i),577-d*(65+hash(i+17)*415)+d*13*sin(t*1.63+i),d*(.16+.81*hash(i+42)),d*(i+t*(.3+q)))
   p([-18,-7,4,-16,22,-2,13,18,-15,12],'#3d213e',ink)
   p([-18,-7,4,-16,22,-2,2,1],'#da6459',null)
   p([2,1,22,-2,13,18],'#874052',null)
   end()
  }
  c.restore()
 }
 function roof(){
  rect(-99,-99,760,1180,grad(3,541,'#0b0c25','#315375','#e66a68'))
  for(let j=0;j<80;j++)oval(hash(j)*721-90,hash(j+53)*354,.9,.9,'#fffccaa0')
  glow(363,295,145,'#68eeff61');oval(363,295,48,48,'#e1debf')
  haze(215,'#1a2543ac',47);haze(283,'#9f9aba72',30)
  skyline(553,'#554568','#1a203d',amber)
  at(-off,0)
  for(let x=-60;x<679;x+=86)rect(x,475,6,104,ink)
  rect(-116,479,785,5,ink);rect(-116,513,785,4,ink)
  rect(-116,560,785,45,'#10142a');rect(-116,558,785,6,'#819abb')
  rect(-116,592,785,517,grad(592,897,'#384056','#0f142d'))
  for(let i=-6;i<=6;i++)line([270+i*55,592,270+i*237,1044],'#10122a',3)
  for(let j=0;j<5;j++)rect(-110,592+16*j*j,780,3,'#151326')
  for(let j=0;j<30;j++)p([j*31-126,607,j*31-109,607,j*31-99,617,j*31-116,617],'#eaa553',null)
  rect(20,212,9,382,ink);line([-44,597,24,265,113,597],ink,4)
  for(let j=0;j<5;j++)line([-20,291+j*32,77,281+j*32],ink,5)
  glow(24,211,22,'#ff4444db');oval(24,211,4,4,'#ffaca2')
  p([28,240,131,241+12*sin(t*6),172,228+18*sin(t*7),148,256,173,267+7*sin(t*5),27,267],'#ad3558')
  rect(439,504,160,105,'#203252');rect(439,504,160,9,'#638497')
  oval(484,559,38,38,ink,'#6f8295',3)
  at(484,559,1,t*3)
  for(let j=0;j<5;j++){c.rotate(tau/5);p([-6,0,-20,-23,-4,-34,6,0],'#485778',null)}
  end()
  end()
  for(let j=0;j<14;j++){let x=880*((hash(j)+t*.57)%1)-230,y=180+hash(j+9)*454;line([x,y,x+115,y-9],'#c2edff35',1.5)}
 }
 function orbit(){
  rect(-96,-90,760,1190,grad(0,720,'#06051c','#1c2052','#3daadc'))
  for(let j=0;j<110;j++){let v=hash(j+313)+.4;oval(hash(j)*680-66-off*.13,hash(j+13)*544,v,v,'#c6efffd6')}
  glow(152,479,241,'#a1ecffab')
  at(244-off*.36,1225,1,-.25)
  for(let j=4;j>=0;j--)oval(0,0,762+j*7,762+j*7,j?'#7ddfff30':'#173666')
  oval(0,0,761,761,null,'#bcfbff',5)
  clip(-702,-761,1404,716)
  c.beginPath();c.arc(0,0,757,0,tau);c.clip()
  rect(-700,-769,1400,819,grad(-765,-258,'#209ccf','#12418c','#0b112d'))
  for(let j=0;j<16;j++){
   at(hash(j)*980-480-off,-747+hash(j+47)*430,1.3,hash(j+3)*1.3-.6)
   p([-73,37,-45,-19,-8,-11,38,-49,101,-25,76,8,36,12,47,37,-12,60,-18,23],'#508f98',null)
   p([-73,37,-45,-19,-8,-11,38,-49,21,-10,5,2,-25,3],'#76bdb6',null)
   end()
  }
  for(let j=0;j<68;j++){
   at(hash(j)*1180-600-off*1.5,-769+hash(j+130)*480,hash(j+510)+.34,-.27)
   p([-117,11,-57,-4,3,-7,25,-17,70,-11,111,-17,97,-3,35,4,4,16,-42,9],'#cbeaff99',null)
   end()
  }
  end();end()
  for(let j=0;j<7;j++)haze(649+51*j,'#dbf7ff82',30+j)
  glow(61,525,129,'#ffd5758e')
 }
 if(id==='room')room()
 else if(id==='street'){boulevard();ruin()}
 else if(id==='square'){plaza();ruin()}
 else if(id==='roof')roof()
 else if(id==='sky')orbit()
 else throw Error('unknown location '+id)
}

