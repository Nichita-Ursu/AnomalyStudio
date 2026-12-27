function tiles(y,tint='#3986ac'){
 rect(-150,y,840,960,grad(y,925,tint,D,'#08071a'))
 for(let i=-9;i<=9;i++)line([270+i*32,y,270+i*271,1000],D,2)
 for(let i=0;i<10;i++)rect(-140,y+i*i*6,820,2,D)
}
function station(){
 rect(-180,-120,900,1220,grad(0,580,D,'#165580','#66dbf4'))
 for(let i=-2;i<10;i++){
  let x=i*82
  rect(x,394+38*sin(i),80,178,'#224568')
  for(let j=0;j<8;j++)rect(x+19*(j%4),445+25*floor(j/4),9,13,j%3?'#407daa':G)
  rect(x,0,11,536,D);line([x,177,x+82,303,x,420],'#133149',6)
 }
 for(let i=0;i<100;i++){let x=rand()*660-60,y=(rand()*510+t*334)%510;line([x,y,x-4,y+19],'#cefaff66',1)}
 for(let y of [196,330,486])rect(-100,y,740,10,D)
 mirrorStation()
 tiles(531)
 for(let x of [31,180,356,465])p([x,532,x+18,532,x*2-238,866,x*2-310,866],'#8ffbff24',null)
 at(260,233)
 oval(0,0,63,63,D,G,3);oval(0,0,52,52,'#f7e7bd')
 for(let i=0;i<12;i++){c.rotate(pi/6);rect(-2,40,4,9,D)}
 line([-16,-26,0,0,-6,-42],D,5);c.rotate(t*.11);line([0,10,0,-44],R,2);end()
 rect(-10,312,222,77,D);txt('ОТПРАВЛЕНИЕ',100,340,22,B);txt('00:06    ПУТЬ  1',100,374,26,G)
}
function mirrorStation(){
 at(270,0);mirror(()=>{
 p([0,0,390,0,390,536,246,536,236,314,201,193,114,116,0,92],D,null)
 line([0,72,120,99,218,182,255,314,267,525],'#43729b',9)
 for(let y of [88,370,515])rect(216,y,127,14,'#284065')
 rect(124,0,5,247,D);rect(105,242,43,10,W);glow(126,249,104,'#c1fbff99')
 });end()
}
function booth(x,y,s){
 at(x,y,s)
 rect(-136,-428,272,428,D);rect(-130,-421,260,406,grad(-420,0,'#ffab59','#bc3849','#471738'))
 rect(-117,-407,234,60,D);txt('Ф О Т О',0,-362,47,G);glow(0,-375,136,'#ffaa434d')
 rect(-116,-333,154,301,D)
 for(let i=0;i<6;i++){let x=i*21-112+sin(t*2+i)*2
 p([x,-330,x+20,-330,x+10,-48,x-13,-39],i%2?'#671437':'#bc2744','#441333',2)
 line([x,-327,x-6,-55],'#f94555',3)}
 at(83,-211);panel();end()
 rect(47,-109,74,54,'#582336');rect(51,-104,66,12,D)
 rect(46,-64,77,11,G);end()
}
function panel(){
 rect(-36,-120,72,215,D);rect(-32,-115,64,202,'#563348')
 rect(-26,-109,52,27,W)
 for(let i=-2;i<3;i++)rect(i*10,-109,2,27,'#a2c5dd')
 oval(0,-40,28,28,D,G,2);oval(0,-40,17,17,'#214373',B,2);oval(-6,-46,6,6,W)
 oval(0,30,24,25,D);oval(0,27+ease(81.42,.2)*4,20,19,R,G,2);glow(0,26,31,'#ff673498')
 txt('ПУСК',0,79,15,W)
}
function peaks(){
 rect(-170,-100,900,1100,grad(0,534,'#0c1037','#3878b7','#ffa696'))
 oval(395,249,61,61,'#fff0ce');glow(395,249,120,'#ffffdb66')
 for(let j=0;j<2;j++)for(let i=-1;i<5;i++){
 let x=i*192+86*j,y=229+132*j+81*sin(i*8+j)
 p([x-260,665,x-93,y+122,x-58,y+102,x,y,x+214,665],j?'#203267':'#486197',null)
 p([x-93,y+122,x-58,y+102,x,y,x+53,y+110,x+7,y+59,x+21,y+105,x-13,y+81,x-76,y+188,x-46,y+108],W,null)
 }
 p([-130,536,81,492,323,564,704,441,712,1000,-120,1000],grad(490,865,W,'#81b1da','#32457c'),null)
 for(let i=0;i<28;i++){let x=rand()*660-60,y=560+rand()*260;p([x,y,x+rand()*88,y-16,x+29,y+1],'#3d67a477',null)}
}
function frost(){
 for(let i=0;i<74;i++){let x=(rand()*870+116*t)%870-120,y=(rand()*990+75*t)%990;line([x,y,x+8,y+4],W,i%3+1)}
}
function platform(){
 rect(0,0,540,960,grad(0,475,D,'#366387',D));tiles(451,'#24314a')
 for(let i=0;i<8;i++){
 let a=(i+1)**2*6
 rect(270-a,449-a*1.32,2*a,7,D)
 for(let k of [-1,1]){let x=270+a*k;rect(x,449-a*1.32,10,1.6*a,D);oval(x,465,4,4,G);glow(x,465,30,'#ffc651cc')}
 }
 for(let x of [-120,32,498,666])line([270,451,x,960],x<0||x>540?G:'#9eb5d8',14)
 rect(43,188,454,88,D);txt('ПРИБЫТИЕ    00:01',270,230,35,G);txt('ПУТЬ   1',270,262,23,B)
}
function portal(x,y,r,h){
 if(r<1||h<1)return
 at(x,y,r/110,0,h/110)
 for(let j=0;j<3;j++){
 let a=[]
 for(let i=0;i<72;i++){let u=i*pi/36,d=110-j*9+(5-j*2)*sin(17*u+4*t)+4*cos(u*7+t);a.push(d*cos(u),d*sin(u))}
 p(a,['#9c4627','#411e2b','#09081a'][j],j?D:'#ff9e41',2)
 }
 for(let i=0;i<20;i++){let a=i*pi/10;oval(cos(a)*119,sin(a)*117,2+i%5,3,'#743231')}
 end()
}
function door(x,y,s=1){
 at(x,y,s)
 rect(-93,-375,186,380,D);rect(-84,-367,168,365,'#833e2d');rect(-76,-358,152,358,D)
 line([-73,0,-73,-354,73,-354,73,0],G,3)
 for(let i=0;i<4;i++){
 let v=(i+t*.92)%4/4;at(0,-174,v);c.strokeStyle='#663337';c.lineWidth=3;c.strokeRect(-67,-164,134,328);end()}
 rect(-41,-410,82,38,D);txt('106',0,-380,31,G)
 end()
}
function maze(){
 rect(-300,-300,1200,1500,grad(0,710,D,'#9f3f21','#29192d'))
 for(let i=-4;i<13;i++)for(let j=-3;j<7;j++){
 let x=j*110+55*(i%2),y=i*49
 rect(x,y,106,45,['#612d3288','#421a27aa','#35142a77'][floor(rand()*3)])
 line([x,y+45,x,y,x+106,y],'#f0935238',2)
 }
 tiles(548,'#93412c')
 for(let i of [32,261,473]){
 rect(i,0,6,225,D);oval(i,224,24,9,G);glow(i,229,169,'#ff8c2288')
 p([i-20,225,i+21,225,i+112,557,i-94,557],'#ffb53510',null)}
 at(261,30,.53,pi);door(0,0);end()
 for(let i=0;i<55;i++)oval(rand()*660-60,(rand()*980+t*25)%980,1,2,G)
}
