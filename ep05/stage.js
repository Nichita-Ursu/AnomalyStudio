function cam(x,y,z,r=0){at(270,438,z,r);c.translate(-x,-y)}
function shadow(x,y,w){oval(x,y,w,11,'#09081f99');oval(x,y,w*.6,5,'#09081fa0')}
function waves(x,y,k,color,side=1){
 if(k<=0)return
 at(x,y,side,0,1)
 for(let i=0;i<4;i++){
 let q=(t*1.27+i*.25)%1
 c.save();c.globalAlpha=cl(k)*(1-q);c.beginPath();c.arc(0,0,14+q*156,-.69,.69)
 c.lineWidth=5*(1-q)+1;c.strokeStyle=color;c.stroke();c.restore()}
 end()
}
function giant(x,y,s,walk=0,sound=0,reach=0){
 let a=siren(x,y,s,walk,sound,reach)
 waves(...a.left,sound,R,-Math.sign(s));waves(...a.right,sound,R,Math.sign(s))
 return a
}
function el(x,y,s,run=0,w=0,q=0){
 shadow(x,y,72*abs(s));let a=silbon(x,y,s,run,w,q);waves(...a,w,B,Math.sign(s));return a
}
function pier(y=620){
 rect(-400,y,1400,620,grad(y,y+360,'#36466b','#16142c',D))
 rect(-400,y-7,1400,8,'#d28949')
 for(let j=-10;j<20;j++){let x=j*59;p([x,y,x+24,y,x+8,y+19,x-16,y+19],G,null);line([x,y+34,x+60,y+322],D,2)}
 rect(-400,y+20,1400,9,D)
}
function sparks(x,y,start,qty=32){
 let d=t-start;if(d<0||d>1.25)return
 for(let i=0;i<qty;i++){
 let v=rand()*734,a=rand()*pi,X=x+v*cos(a)*d,Y=y-v*sin(a)*d+660*d*d
 at(X,Y,1,d*13+i);p([-3,-2,rand()*26,-3,4,4],i%2?G:'#ffecc2',null);end()}
}
function magnet(x,y,s,on=0){
 at(x,y,s)
 for(let i of [-1,1]){
 line([i*43,-960,i*43,-64,i*67,-42],D,10)
 line([i*40,-960,i*40,-64,i*64,-42],'#8d9cb3',3)
 oval(i*64,-44,13,13,D,G,4)}
 rect(-68,-52,136,35,D);rect(-57,-46,114,30,'#b24d27')
 p([-90,-39,90,-39,108,-12,99,0,-99,0,-108,-12],grad(-39,0,'#ffe570','#c35522'),D,4)
 for(let i=-4;i<5;i++){let X=i*20;p([X,-34,X+10,-34,X-2,-12,X-12,-12],D,null)}
 rect(-104,-9,208,11,D);rect(-94,-7,188,5,on?B:'#acbcca')
 oval(0,-47,11,11,on?B:R,D,3)
 if(on){glow(0,-5,103,'#66faff58')
 for(let i of [-1,1]){let q=(t*2)%1;line([i*87,5,i*(91+16*q),16,i*71,26+q*9,i*62,7],B,3)}}
 end()
}
function car(x,y,s){
 at(x,y,s)
 p([-150,54,-137,27,-88,21,-55,0,43,0,86,25,137,34,147,70,136,84,-145,84],grad(0,86,'#ffab5d','#b12e38'),D,4)
 p([-70,24,-44,7,34,7,75,28],D)
 p([-40,9,-9,9,-28,23,-57,23],B,null)
 line([1,8,1,28],G,4);rect(108,43,30,12,G);rect(-131,42,16,10,R)
 for(let i of [-1,1]){oval(i*91,80,28,28,D);oval(i*91,80,16,16,'#8797a9');oval(i*91,80,7,7,D)}
 end()
}
function opening(){
 if(t<16.1||t>=21&&t<24.5){
 let v=ease(13.3,2.7),w=ease(21,3.5)
 cam(270,443-67*w,1+.64*w,.02*w*sin(22*t))
 harbor('street');let x=38+210*v
 shadow(x,620,82);hero(x,620,1.27,t>21?'shock':'hope',1-v,false,-.07*w,.21+.66*w)
 if(t>21){glow(476,300,330,'#ff282877');waves(527,325,1,R,-1)}
 end()
 }else{
 harbor('dock');pier();let x=270+119*ease(18,3),y=395+111*ease(16.1,1)-206*ease(17.18,1.84)
 shadow(x,613,177-(506-y)*.35);car(x,max(506-206*ease(17.18,1.84),y),1)
 magnet(x,y,1,t>17.1);sparks(x,506,17.14,13)
 }
}
function chase(){
 if(t<26.4){
 harbor('road',(t-24.5)*271);let x=112+127*(t-24.5)
 shadow(x,620,72);hero(x,620,1.26,'fear',1,false,.15)
 rect(317,177,190,74,D);txt('УКРЫТИЕ',410,211,29,W,174);line([361,230,461,230,447,219,461,230,447,241],B,6)
 }else if(t<31.3){
 let u=ease(26.4,2.56),q=ease(28.5,1.1),x=179+113*(t-26.4)/4.9
 cam(213+61*u,254+165*u,2.69-1.69*u,.023*q*sin(t*15));harbor('road')
 shadow(x,620,99);giant(x,620,.79,u,q)
 end()
 }else if(t<33.4){
 let v=ease(31.3,1.46)
 cam(270+85*v,430,1+.43*v);harbor('road')
 giant(73,620,.87,0,.06,v);hero(430,620,-.87,'shock',0,false,.1,.93)
 end()
 }else if(t<38.8){
 let v=ease(33.4,2.1),q=ease(36.15,1.52)
 cam(270,431-42*v,1+.36*v);harbor('dock');pier()
 shadow(270,620,96);hero(270,620,q>.5?-1.26:1.26,q>.5?'hope':'confused',0,false,0,.64)
 if(t<36.32)waves(49,344,ease(34.35,.3),B)
 end()
 }else if(t<41.6){
 harbor('dock')
 rect(0,466,540,62,D);rect(0,466,540,7,G)
 el(353,466,.56,0,.48)
 rect(16,354,200,66,D);txt('ДРУГОЙ БЕРЕГ',116,397,25,W,184)
 pier(675);hero(67,1020,2.12,'shock')
 }else{
 let v=ease(41.6,1.13),q=ease(45.56,.88)
 harbor('dock');pier()
 giant(60,620,.79,0,1-v,.55*v)
 hero(406,620,-.92,q>.5?'relief':'fear',0,false,0,.51)
 if(t>44.44&&t<46.3)waves(221,357,.47,B)
 if(q){c.save();c.beginPath();c.rect(0,0,540,622);c.clip();el(277,1015-395*q,-1.04,1-q,.55*(1-q));c.restore()}
 if(t>45.9&&t<46.75)burst(277,619,t-45.94)
 }
}
function cargo(x,y,s,broken){
 at(x,y,s)
 let low=broken*104
 p([-144,-166,-46,-166,9,-166+low,75,-166,144,-166,144,0,-144,0],grad(-170,0,'#cf4d3c','#652642'),D,5)
 for(let i=-6;i<=6;i++){let h=-157+low*max(0,1-abs(i)/3);line([i*22,h,i*22+low*.13,-12],'#fa9357',6);line([i*22+6,h,i*22+6,-12],'#3e1730',6)}
 rect(-140,-18,281,14,D);rect(-126,-131,68,35,D);txt('07',-92,-104,26,G)
 end()
}
function decoy(){
 harbor('road')
 if(t<51.4){
 let u=cl((t-49.18)/.76),q=ease(48.4,.75)
 cargo(416,622,.8,0);el(101,620,1.11,0,0,q)
 if(t>49.11&&u<1){
 at(280+124*u,336+180*u-144*sin(pi*u),1,u*11)
 rect(-26,-5,52,11,W);for(let i of [-1,1])for(let j of [-1,1])oval(26*i,6*j,8,8,W,D,1);end()}
 if(t>=49.94)waves(406,487,hit(49.94,.8),G,-1)
 }else{
 let d=ease(51.49,.49),h=hit(52,.47)
 cam(263,424,1.04,.052*h*sin(55*t));harbor('road')
 cargo(387,620,.95,ease(51.94,.22))
 at(102,620,.82,d*.36);giant(0,0,1,0,1,d);end()
 sparks(375,484,52);end()
 }
}
function consoleView(){
 let throwLever=ease(62.98,1.48)+ease(78,.34),q=ease(54,1.63)
 harbor('cabin')
 let x=144-244*(1-q)
 let a=hero(x,620,1.16,t<56?'fear':t<60.4?'confused':'hope',1-q,false,.02,.53+.53*min(1,throwLever))
 rect(245,461,243,208,D);rect(252,471,228,179,'#4d5973')
 for(let i=0;i<6;i++)rect(271+i*32,624,18,7,i%2?G:B)
 rect(264,491,122,96,D);txt('МАГНИТ',325,524,25,W,113);txt(throwLever>1?'ВКЛ':'ВЫКЛ',325,568,32,throwLever>1?B:R)
 let ax=409,ay=548
 line([ax,ay,ax+46,ay],D,23)
 let [X,Y]=a.hand
 if(q===1){line([ax,ay,X,Y],D,19);line([ax,ay,X,Y],'#95aabf',9);oval(X+6,Y,19,19,R,D,4);oval(X+3,Y-6,6,4,W)}
 if(t>=78.3)glow(330,535,149,'#7afaff99')
}
function cabin(){
 if(t<56.4||t>=58.6&&t<60.4||t>=63&&t<65||t>=78&&t<79.4){
 let v=t>=78?1:t>=63?.24:0
 cam(270+18*v,443,1+.63*v);consoleView();end()
 }else if(t<58.6){
 harbor('dock');pier();el(142,620,1.17,0,0,ease(56.42,.67));magnet(408,328,.97)
 }else{
 harbor('dock')
 cam(260,284,2.27+.39*ease(60.4,2.6));giant(260,644,.73,0,.2);end()
 at(275,571,1+.11*hit(61.49));rect(-113,-37,226,66,D);txt('ЖЕЛЕЗО',0,13,41,G);end()
 }
}
function trap(){
 harbor('dock');pier(651)
 let q=ease(67.44,2.5),duck=ease(76.34,.47),v=ease(73.71,2.84),w=ease(78.27,1.15)
 let X=485-155*ease(65,2)
 let m=253-39*ease(65,2.5)
 let r=.38*v
 let bx=90+67*v,by=650
 at(bx,by,.84,r);giant(0,0,1,0,0,v*.5);end()
 let x=524-194*q+103*duck
 at(x,650,1,0,1-.29*duck);el(0,0,-.79,sin(q*pi),t>72.2&&t<74?1:0);end()
 magnet(X,m,.84,w)
}
function crusher(){
 harbor('dock');pier(653)
 let v=ease(81.4,1.91),release=ease(83.3,.58),crush=ease(84.22,.37)
 let x=330-60*v,y=228-6*v
 let s=.75
 let left=32+238*crush,right=511-241*crush
 if(t<84.59){
 at(x-6,y+23+16*release,1,-.09*sin(pi*v))
 c.scale(1-.88*crush,1)
 giant(0,515*s,s,0,1-v)
 end()}
 magnet(x,y-381*release,.86,1-release)
 if(t<80)glow(x,y,156*hit(79.4,.67)+1,'#82ffffbf')
 sparks(x,y,79.44)
 if(t>81.6){
 let rise=ease(81.6,1.41)
 at(0,495*(1-rise)+197*ease(85.28,.82))
 for(let i of [-1,1]){
 let edge=i<0?left:right
 at(edge,650,-i,0,1)
 rect(-292,-437,294,443,D);rect(-281,-427,273,419,'#53506a')
 for(let j=0;j<9;j++){let h=-423+j*45;p([-54,h,-8,h+18,-8,h+40,-54,h+22],G,null)}
 for(let j=0;j<4;j++){rect(-266,-372+j*97,191,54,D);rect(-260,-359+j*97,176,18,'#98c7d7')}
 end()}
 rect(0,642,540,39,D);txt('ПРЕСС',270,672,27,G);end()
 sparks(272,376,84.49,77)}
}
function ending(){
 harbor('dawn')
 if(t<88.5){
 let q=ease(86.12,1.33);cam(264,542,1+q*.44)
 shadow(269,620,147)
 p([130,611,146,502,195,520,215,480,266,497,321,469,384,520,402,615],grad(480,610,'#ad6b54','#271e37'),D,4)
 for(let j=0;j<7;j++)line([151+j*33,594,165+j*32,546,147+j*32,533],'#e6a36a',4)
 at(278,547,1,.24);oval(0,0,86,25,D,G,5);oval(0,0,45,10,'#5a3444');line([-29,-22,4,-4,-18,3,17,20],G,4);end()
 end();return}
 let q=ease(91.6,2.14),z=ease(93.56,.75)
 cam(270,442-26*z,1+.39*z)
 shadow(142,620,83)
 let a=hero(142,620,1.16,'relief',0,false,0,.19+q*.99)
 el(418,620,-1.08,0,0,.68*q)
 if(q>.03){let [x,y]=a.hand;at(x+24,y-24,.84*q,-.08)
 rect(-36,-57,88,89,D);rect(-31,-51,78,77,'#70d9de');txt('БЕРУШИ',7,-32,17,D,73,0)
 for(let i of [-1,1]){at(8+15*i,-7,1,.26*i);oval(0,0,10,16,G,D,2);line([-9,5,9,5],'#f58c31',4);end()}end()}
 end()
}
function stage(){
 rect(0,0,540,960,D)
 if(t<24.5)opening()
 else if(t<48.4)chase()
 else if(t<54)decoy()
 else if(t<65||t>=78&&t<79.4)cabin()
 else if(t<78)trap()
 else if(t<86.1)crusher()
 else ending()
 rect(0,769,540,191,grad(769,960,'#03031800','#060615bc'))
 for(let s of [16.1,21,24.5,26.4,31.3,33.4,38.8,41.6,48.4,51.4,54,56.4,58.6,60.4,63,65,78,79.4,86.1,88.5]){
 let k=hit(s,.14);if(k)rect(0,0,501*k*k,960,'#0c0b2190')}
}
