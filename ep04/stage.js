// Открой, это я. Координаты сцены 540 × 960, опора на 620.
function camera(x,y,z,r=0){at(270,439,z,r);c.translate(-x,-y)}
function pool(x,y,w){oval(x,y,w,15,'#09081f97');oval(x,y,w*.61,8,'#09081f95')}
function echoMark(x,y,start,col=G){
 let u=t-start
 if(u<0||u>1.92)return
 for(let j=0;j<3;j++){
  let v=(u*1.6+j/3)%1
  c.save();c.globalAlpha=1-v;c.beginPath();c.arc(x,y,16+91*v,-.8,.8)
  c.strokeStyle=col;c.lineWidth=6;c.stroke();c.restore()
 }
}
function pulse(x,y,z,zero){
 at(x,y,z)
 let col=zero?R:'#62ffe7'
 rect(-114,-45,228,90,D);rect(-109,-40,218,80,'#102334')
 for(let i=-5;i<6;i++)rect(18*i,-39,1,78,'#255059')
 for(let i=-2;i<=2;i++)rect(-108,15*i,216,1,'#255059')
 let a=[]
 for(let i=0;i<144;i++){
 let d=(i-t*120+12000)%96
 a.push(i-100,4+(zero?0:d<14?-28*sin(d*pi/7):d<32?6*sin(d*pi/9):0))}
 line(a,col,3);txt(zero?'0':'75',75,14,39,col,55,1);glow(77,0,50,col+'38')
 end()
}
function monitor(){
 at(270,437,1+.045*sin(t*2),-.024)
 rect(-235,-201,470,402,D);rect(-228,-194,456,388,'#40657a');rect(-220,-186,440,372,'#0c1d35')
 txt('ПОСТ   07',0,-133,36,B)
 at(-132,-19)
 rect(-64,-84,128,161,'#31445b')
 p([-61,75,-56,29,-26,7,26,7,57,30,62,75],'#172e4c')
 oval(0,-15,34,42,'#ce815d',D,3)
 p([-48,-49,-39,-71,0,-81,41,-70,47,-45,35,-40,29,-27,-29,-28,-39,-42],'#253b67')
 rect(-36,-44,71,5,G);oval(0,-56,9,10,G,D)
 for(let i of [-1,1])line([11*i,-13,22*i,-12],D,4)
 line([-9,9,9,9],D,2);p([-22,21,0,27,22,21,0,54],G);end()
 for(let i of [-1,1]){
 let y=i*61-8
 line([-66,15,-36,15,-36,y,-8,y],'#49969f',3)
 pulse(94,y,.91,t>=24.08)
 }
 txt('ОХРАНА',-132,96,23,W,132)
 txt(t<24.08?'НА СВЯЗИ':'НЕТ ПУЛЬСА',72,136,28,t<24.08?B:R,194)
 for(let i of [-1,1])for(let j of [-1,1])oval(i*209,j*174,5,5,'#7b9fb6',D)
 end()
}
function gate(x,y,s){
 at(x,y,s)
 rect(-99,-409,198,409,D);rect(-88,-398,176,397,'#30536a')
 rect(-80,-391,160,384,grad(-386,0,'#578ca3','#284359','#1c2745'))
 rect(-66,-339,132,119,D);rect(-59,-332,118,105,grad(-335,-217,'#1e162b','#6a2835'))
 if(t>31.6){at(-30,-269,.7*ease(31.6,1.65),.16);ep4Jaws(.25);end()}
 for(let i=-2;i<3;i++)rect(23*i,-333,4,106,'#122239')
 rect(-69,-201,138,47,D);txt('ПОСТ 07',0,-168,29,G)
 oval(55,-121,12,12,D);line([55,-121,28,-121],W,7)
 for(let i=0;i<6;i++)rect(-47,-83+i*11,94,5,D)
 end()
}
function lobbyStory(){
 if(t>=19.2&&t<25||t>=29&&t<31.6){
 hospital('lobby');rect(0,0,540,960,'#040d26b3')
 let q=t<25?ease(21,1.45)-ease(23.1,.72):1-ease(29,2.45)
 camera(270+31*q,439-4*q,1+.18*q);monitor();end();return}
 if(t<19.2){
 let u=ease(16.9,2.25)
 camera(270,420+19*u,1.14-.14*u);hospital('lobby')
 pool(56+177*u,620,79);hero(56+177*u,620,1.25,'confused',1-u)
 at(414,448,.24);c.translate(-270,-437);monitor();end();end();return}
 if(t<33.6){
 let v=ease(25,2.36),z=ease(31.6,1.7)
 camera(270+89*z,435-64*z,1+.12*v+.65*z)
 hospital('hall');gate(355+4*(hit(25)+hit(32.8))*sin(t*70),620,1.04)
 let x=80+94*v
 pool(x,620,76);hero(x,620,1.15,t<27.2?'fear':t<29?'hope':'shock',1-v,false,.06*v,.2+.83*v)
 echoMark(365,340,25);end();return}
 let u=ease(33.6,2.32)
 camera(243+73*u,448-36*u,1.17+1.07*u,-.04)
 hospital('hall');rect(-90,0,720,960,'#32052080')
 pool(133,620,188);beast(133,620,1.22,0,.46+.42*sin(t*23))
 echoMark(352,433,33.6,R);end()
}
function pursuit(){
 let d=t-35.9,u=ease(35.9,1.45),z=ease(37.2,1)-ease(38.8,.96),enter=ease(40.1,1.52)
 camera(270-39*z,449+30*z,1+.18*z,.028*sin(8*t))
 hospital('hall',d*310)
 let x=378+124*enter+24*sin(t*2.5),m=-191+262*u+43*enter+21*cos(t*2)
 pool(x,620,67)
 pool(m,620,159);beast(m,620,1.01,1,.69+.23*sin(t*11))
 if(d>2.9){
 let X=434+(5.13-d)*310
 rect(X-82,171,199,461,D);rect(X-66,236,165,384,grad(250,620,'#da9057','#503249'))
 txt('ЛИФТ',X+14,219,39,G);rect(X-79,238,9,383,G)
 }
 hero(x,620,1.14,'shock',1,false,.14,.37)
 for(let j=0;j<18;j++){let y=rand()*473+180,x=670-((rand()*930+t*577)%930);line([x,y,x+rand()*74,y],'#c5faff57',2)}
 end()
}
function speaker(x,y,s){
 at(x,y,s)
 rect(-102,-77,204,154,D);rect(-96,-71,192,142,'#827281')
 oval(-16,0,57,57,D,G,2);oval(-16,0,38,38,'#353345')
 let v=t>55.3&&t<57.25?sin(t*52):0
 oval(-16,0,23+v*4,23+v*4,D,'#bf9d79',4)
 for(let i=-4;i<=4;i++)rect(-72,10*i,112,4,'#52495d')
 oval(67,-33,9,9,v?R:B);glow(67,-33,26,v?'#ff5533bb':'#85ffff76')
 echoMark(29,0,55.3);end()
}
function liftStory(){
 if(t>=51.9){
 let q=ease(53.27,1.74)-ease(57.5,1.12),drop=ease(59.5,2.35)
 camera(270+30*q,440-146*q,1+1.35*q,.015*drop*sin(41*t))
 hospital('lift');speaker(300,277,.61)
 rect(88,212,118,74,D);txt('▼ '+(1-floor(drop*5)),147,264,42,R)
 pool(198,625,71);hero(198,625,1.05,t<53.5?'relief':'shock',0,false,-.04,.2+.53*drop)
 pool(384,620,80);doctor(384,620,-.99)
 end();return}
 let nose=ease(43.23,.63),grab=ease(45.43,2.16),fall=ease(49.76,.57),recede=ease(50.52,1.21)
 let u=ease(46.1,1.45)-ease(49.63,.97),shut=ease(41.65,1.89)
 camera(270-60*u,445+11*u,1+.72*u)
 hospital('lift')
 let edge=196-106*shut-90*recede
 rect(-160,0,edge+160,620,'#102234');rect(edge,157,17,462,'#ffe5a1')
 for(let j=0;j<7;j++)rect(edge+3,205+j*52,10,29,D)
 let xx=-237+249*nose-273*recede
 if(nose>0)beast(xx,620,1.01,0,.67-.47*grab,fall)
 let x=362+32*(1-grab)
 if(t<45.4){let X=327+203*ease(44,1.4);pool(X,624,77);hero(X,624,-1.13,'shock',0,false,-.08,.89)}
 if(t>=44){
 let X=x+248*(1-ease(44,1.64))
 pool(X,620,88);doctor(X,620,-1.1,0,grab*(1-ease(49.79,.8)),[204,463])}
 if(t>=47.57&&t<48.3)glow(204,463,120*hit(47.57,.75)+1,'#96f7c5aa')
 end()
}
function duck(x,y,s,r=0,squash=0){
 at(x,y,s,r,s*(1-.54*squash))
 p([-31,-9,-43,-39,-21,-28,-6,-35,21,-33,32,-21,29,-8,14,0,-18,0],'#f5a118',D,3)
 oval(12,-43,20,20,'#ffde41',D,3)
 oval(17,-49,4,5,D);oval(18,-50,1,1,W)
 p([26,-46,46,-41,35,-33,25,-34],'#ff6c23',D,2)
 oval(-10,-17,17,9,'#ffde41');end()
}
function table(){
 for(let X of [51,273]){rect(X,431,12,178,D);rect(X+2,438,3,165,B);oval(X+6,609,10,10,D,W,2)}
 rect(15,402,302,36,D);rect(22,407,288,19,'#65aaa7');rect(17,396,297,15,W)
}
function labStory(){
 if(t<64.4){
 hospital('lab');let q=ease(62.21,1.04)
 pool(251,620,216);beast(251,620,-1.22,0,.33+.3*sin(t*7))
 for(let i of [-1,1]){let x=270+i*284*q
 rect(x-(i<0?300:0),0,300,960,'#4a415a');rect(x,0,7,960,G)}
 }else if(t<70.4){
 let z=ease(65,1.53)-ease(68,1.45)
 camera(270-19*z,445+12*z,1+.46*z)
 hospital('lab');let q=ease(65.64,1.02)
 pool(139,620,99);let hand=doctor(139,620,1.22,0,1,[220+80*q,512-107*q])
 pool(412,620,69);hero(412,620,-1.04,'confused',0,false,-.03,.41)
 rect(172,487,142,105,D);rect(177,502,132,81,'#78443b');rect(183,507,120,42,'#ab6043')
 rect(225,510,39,10,W);rect(239,495,10,39,W)
 if(q)duck(hand[0]+10,hand[1]+9,.91*q,-.14)
 if(t>66.54&&t<67.31)echoMark(331,377,66.54)
 end()
 }else if(t<75.4){
 hospital('lab');table()
 let u=cl((t-70.85)/.82),v=ease(72.32,2.85)
 if(t<72){doctor(449+221*ease(71.1,.9),621,-1.05,0,1,[301,463-45*hit(70.85)])}
 let x=302-158*u,y=469+134*u-113*sin(pi*u)-26*abs(sin(max(0,t-71.67)*11))*hit(71.67,.58)
 duck(x,y,.83,-.27*sin(pi*u),hit(71.67,.2));echoMark(160,580,71.67)
 let bx=740-353*v
 pool(bx,620,146);beast(bx,620,-1.04,sin(v*pi),.36+.17*sin(t*5))
 }else if(t<78.1){
 hospital('lab')
 let u=cl((t-75.4)/2.7)
 let x=74+270*u;pool(x,620,63);hero(x,620,1.05,'fear',.46,false,.09,.84)
 rect(406,195,141,425,D);rect(414,254,115,366,'#35546d');txt('ВЫХОД',471,234,29,'#5ffbc3',121)
 duck(396,623,.57)
 }else if(t<80.2){
 let u=ease(78.55,.43),q=hit(78.98,.36)
 camera(326,568,2.64+.09*q,.03*q)
 hospital('lab');duck(341,623,.78,0,u)
 hero(239+64*u,610-7*u-33*sin(pi*u),1.12,'shock',0,false,.01,.35)
 echoMark(360,593,78.98);end()
 }else{
 let u=cl((t-80.22)/1.39),v=ease(81.66,.65),h=hit(81.63,.33)
 camera(270,437,1+.36*h,h*.04)
 hospital('lab')
 let x=-97+237*u,y=616-110*sin(pi*u)
 pool(x,622,130);beast(x,y,.93,1-u,1-v,v)
 pool(475,620,83);doctor(475,620,-1.12,0,ease(80.61,.92)*(1-v),[316.7,473])
 if(h)glow(317,474,182*h,'#92ffd2cb')
 end()
 }
}
function dawn(){
 let u=ease(83.5,1.56),hold=ease(87.3,.75),q=ease(88.73,1.35),z=ease(92.95,1.92)
 camera(270+68*z,433-72*z,1+.08*q+1.31*z)
 hospital('roof')
 let x=339-53*(1-u)
 pool(x,620,81);hero(x,620,-1.12,t<87.56?'relief':t<92.2?'confused':'shock',1-u,false,0,.2+.22*hold)
 let X=132-222*(1-ease(86.3,1.43))
 pool(X,620,86);doctor(X,620,1.09,0,hold,[x-69,467])
 if(t>90){
 at(166*(1-ease(90,1.78)),0)
 rect(414,210,146,412,D);rect(419,220,121,401,'#25415c')
 for(let j=0;j<8;j++)rect(432,299+j*9,92,5,D)
 at(439,345,-1,0,1);echoMark(0,0,92.2,R);end();end()
 }
 end()
}
function stage(){
 c.save();rect(0,0,540,960,D)
 if(t<35.9)lobbyStory()
 else if(t<41.6)pursuit()
 else if(t<62.2)liftStory()
 else if(t<83.5)labStory()
 else dawn()
 c.restore()
 rect(0,770,540,190,grad(770,960,'#03031800','#060615bb'))
 for(let s of [19.2,25,29,31.6,33.6,35.9,41.6,51.9,62.2,64.4,70.4,75.4,78.1,80.2,83.5]){
 let k=hit(s,.145);if(k)rect(0,0,440*k*k,960,'#0c0b21ae')}
}
