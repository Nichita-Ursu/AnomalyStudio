// A book becomes a stage. All effects are evaluated at the requested instant.
function seal(x,y,r,angle,col=G){
 at(x,y,1,angle)
 for(let k of [1,.94,.78])oval(0,0,r*k,r*k,null,col,2)
 for(let i=0;i<24;i++){
 c.rotate(pi/12)
 line([0,-r*.94,0,-r*(i%3?.91:.77)],col,2)
 if(!(i%3))p([-5,-r*.88,0,-r*1.03,5,-r*.88,0,-r*.8],col,D,1)
 }
 end()
}
function cover(x,y,s,r,i){
 let col=['#bf334d','#175094','#613286'][i%3]
 at(x,y,s,r)
 rect(-52,-69,108,149,D);rect(-49,-65,102,142,G);rect(-44,-66,95,137,W)
 rect(-52,-77,109,145,D);rect(-48,-73,101,137,col)
 rect(-45,-71,11,132,'#1a1137')
 line([-27,-65,43,-65,43,54,-27,54,-27,-65],G,2)
 seal(8,-6,30,t+i,G)
 p([8,-31,19,-5,8,18,-3,-5],B)
 for(let j of [-54,-43,34,45])rect(-47,j,16,4,G)
 end()
}
function binding(x,y,s,r=0){
 at(x,y,s,r)
 mirror(()=>{
 p([0,-148,176,-161,210,-151,215,160,177,171,0,159],'#703159',D,5)
 p([0,-144,182,-151,204,-142,204,147,170,158,0,147],G,D,3)
 p([0,-139,52,-156,193,-155,194,141,66,133,0,144],grad(-150,146,'#fff1bc','#ffffe2','#e6b774'),'#936041',2)
 p([0,-136,25,-147,11,134,0,143],'#77492e49',null)
 line([17,-123,55,-140,180,-140,181,123,48,119,14,132],'#ac6c39',1.4)
 })
 end()
}
function ribbonText(str,x,y,z,ink){
 at(x,y,1,-.035)
 p([-182,-38,-149,-45,165,-41,183,-15,166,29,-162,36],'#ffe8b7',D,4)
 txt(str,0,15,z,ink,319,0);end()
}
function library(){
 world('library')
 if(t<41.7){
 let u=ease(39.4,1.56)
 cam(271,423,1.08-.08*u)
 seal(354,369,133,t*.55,'#f29cd0')
 fea(352+149*(1-u),608,1.09*-1,0,.54)
 hero(97,644,.83,'shock',1-u,false,-.04,.57)
 sam(82,441,.64,.34,.93)
 end()
 }else if(t<44.5){
 let q=ease(41.88,1.76)
 for(let i of [-1,1])cover(270+i*(135+126*q),438+25*sin(t+i),1.35,.24*i,i+1)
 binding(270,433,.34+.76*q,-.1+.11*q)
 at(270,421,.57+.49*q)
 c.beginPath();c.ellipse(0,0,107,107,0,0,pi*2);c.clip()
 rect(-120,-120,240,240,'#211143')
 for(let i=0;i<105;i++)oval(rand()*220-110,rand()*220-110,1,1,W)
 sphere(3,0,69,0);end()
 seal(270,421,61+52*q,t*.56)
 }else{
 let u=ease(44.48,.85)
 let h=fea(389,624,-1.15,u,1)
 glow(...h,122,'#fe78ffad')
 for(let i=0;i<13;i++){
 let d=cl((t-44.65-i*.095)/1.3),a=i*2.4
 let X=310+138*cos(a)-d*(464+122*sin(a)),Y=363+138*sin(a)+d*d*345
 cover(X,Y,.4+2.2*d*d,a+d*6,i)
 }
 halo(...h,t-45.27,'#f27aff')
 }
}
function vanishing(){
 if(t<61.5){
 world('library')
 let q=ease(57.3,1.39),p=ease(59.63,.75)
 let tip=fea(387,630,-1.21,q,1)
 binding(176,504,.58,.055)
 for(let j=0;j<5;j++)line([100,473+12*j,158,475+12*j],'#865138',2)
 if(t>59.54){
 at(176,217,.32+.51*p);ribbonText('СЭМ ИСЧЕЗ',0,0,49,'#9c1228');end()
 }
 if(t>58.6)glow(...tip,42+9*sin(21*t),'#e444fcac')
 }else{
 let d=cl((t-61.53)/1.46)
 world('cosmos');hero(383,637,1,'shock',0,false,-.1,.93)
 c.save();c.beginPath()
 for(let i=0;i<50;i++){
 let y=164+10*i
 if(i/50+.14*rand()<d*1.17)continue
 c.rect(0,y,288,10.05)}
 c.clip();sam(142,620,1.18,.4,.83);c.restore()
 for(let i=0;i<102;i++){
 let v=cl((d-i/109)*2.9)
 if(v>0&&v<1)rect(136+rand()*138-80-v*260,208+i*3.8-v*70,rand()*92,4,B)}
 halo(155,276,t-61.52,'#ef75fe')
 }
}
function tear(){
 world('library')
 let rip=ease(65.81,1.04),zoom=ease(67.75,2.62)
 binding(263,443,1.14,-.026)
 at(271,439,.69+.23*zoom,.04)
 seal(0,-56,133,t*.35,'#b95493')
 fea(0,157,-.81-.13*zoom,.14,.29)
 end()
 if(t<67.61){
 at(270+90*rip,438-646*rip,1,-.06+.59*rip)
 p([-217,-171,204,-169,213,148,158,160,104,149,63,169,-55,158,-111,172,-208,158],grad(-172,156,'#fffeda','#e9be92'),D,3)
 txt('СЭМ ИСЧЕЗ',0,-64,37,D,348,0)
 line([-163,-38,152,-38],'#75413b',2)
 txt('ТЫ',-117,35,48,'#8d162a',130,0)
 let k=ease(63.78,1.92);c.save();c.beginPath();c.rect(-67,-19,218*k,89);c.clip();txt('ПОГИБ',44,35,48,'#8d162a',210,0);c.restore()
 end()
 for(let side of [-1,1]){
 at(271+side*(173+109*rip),510-570*rip,side,.14*side,1)
 p([-2,221,-8,74,-39,8,-33,-15,-16,-20,1,-7,14,13,24,-38,49,-56,75,-39,79,40,57,108,81,217],'#ffae73',D,5)
 line([-29,-7,-15,-10,-7,3],'#ffdab3',6)
 p([-16,114,66,84,92,256,-5,256],'#bc3828',D,6);end()}
 debris(233,442,t-66.52,'#ffdda1',22)
 }
}
function outside(){
 let q=ease(73.89,1.26),power=ease(74.67,1.49)
 world('above')
 let x=268+72*q,y=427-58*q,z=1.14-.62*q
 if(q>.02){
 let h=sam(111,692,1.31,1,power)
 glow(...h,180,'#50dfff72')
 }
 binding(x,y,z,-.1*q)
 at(x,y,z,-.1*q)
 seal(0,-12,116,t*.35,'#a8458b')
 fea(0,116,-.71,.19+power*.54,.55)
 end()
 halo(134,304,t-74.73);halo(338,460,t-76.41,G)
}
function lastStrike(){
 let fire=ease(78.45,.75),dodge=ease(79.93,.55),stop=ease(80.61,1.02),shatter=cl((t-81.67)/1.36)
 world('above')
 let shake=hit(81.67,.42)
 cam(268,423,1+.24*shake,.045*shake*sin(55*t))
 let tip=fea(445,563,-.98,fire,1,t<79.19)
 let X=321-132*cl((t-79.2)/1.15),Y=339+15*cl((t-79.2)/1.15)
 if(t<79.2)glow(...tip,109,'#ffa3feb6')
 hero(136+218*dodge,637,1.05,'shock',.62*dodge,false,-.88*dodge,.73)
 let h=sam(78-288*(1-stop),529,.76,1,1)
 if(t>=79.2){
 let bx=X+(h[0]-X)*stop,by=Y+(h[1]-Y)*stop
 if(shatter===0){line([424,333,bx,by],'#f336843f',36);line([390,343,bx,by],'#ff6494',7)}
 for(let k of [-1,1]){
 at(bx+shatter*k*143,by+285*shatter*shatter-k*137*shatter,1,shatter*k*4)
 c.beginPath();c.rect(k<0?-240:0,-235,240,470);c.clip()
 at(0,0,-1.43,0,1.43);feaQuill(0,0,1,0);end();end()}
 }
 halo(203,341,t-81.68);debris(203,341,t-81.68,'#ff84cf',44)
 end()
}
function closeBook(){
 world('above')
 let q=ease(83.94,1.34),z=1-.28*q
 let h=sam(90,642,1.16,1,.98)
 at(302,446,z,.09-.12*q)
 binding(0,0,1)
 c.save();c.beginPath();c.rect(-190,-144,380,280);c.clip()
 fea(41,133,-.74,1,.68,false)
 c.restore()
 let edge=-203+406*q
 p([-209,-154,edge,-155-84*sin(q*pi),edge,149+74*sin(q*pi),-209,151],'#5c1d50',D,4)
 if(q>.01){at(-208+207*q,0,q,0,1);seal(0,-21,89,t*.5);txt('КОНЕЦ',0,106,39,G);end()}
 end()
 halo(330,433,t-85.29,G);debris(318,414,t-85.31,G,48)
}
function finale(){
 world('morning')
 roof(-80,628,700)
 if(t<92){
 let q=ease(86.21,.71)
 hero(173,628-105*(1-q),1.19,'relief',1-q,false,.03,.65-.5*q)
 sam(383,612,-.99,.19,.46)
 halo(264,423,t-88.64,G)
 if(t>=88.42)ribbonText('SCP-3812 ПОБЕДИЛ',235,202,35,D)
 }else{
 let q=ease(93.39,.96)
 rect(155,248,274,382,D);rect(164,257,256,359,'#3b4b71')
 rect(189,265,206,326,grad(265,591,'#ffe293','#905961','#2a183a'))
 rect(230,268,124,9,W);glow(292,282,80,'#ffda8099')
 for(let j=0;j<6;j++)rect(380,376+18*j,7,7,j===2?B:G)
 c.save();c.beginPath();c.rect(162,250,259,368);c.clip()
 for(let i of [-1,1]){rect(292+(i<0?-125:1)+i*q*104,259,124,356,'#647d94')}
 c.restore();rect(206,191,172,52,D);txt('ЛИФТ',292,229,37,q>.5?B:G)
 hero(115+134*q,625,1.13,'relief',q*(1-q)*4,false,.09,.3)
 if(t<94.32){
 at(273,485+439*q,1-.4*q,.06)
 binding(0,0,1.1)
 for(let i=0;i<6;i++)line([-182,-102+i*29,-43,-102+i*29],'#be8b75',4)
 txt('ЛИФТ',101,-24,42,D,153,0);txt('РАБОТАЕТ',101,25,37,D,171,0);end()}
 }
}
function stage(){
 rect(0,0,540,960,D)
 if(t<24.88)chase()
 else if(t<34.4)fall()
 else if(t<39.4)rescue()
 else if(t<47)library()
 else if(t<57.3)battle()
 else if(t<63.3)vanishing()
 else if(t<72.6)tear()
 else if(t<78.2)outside()
 else if(t<83.2)lastStrike()
 else if(t<86.2)closeBook()
 else finale()
 rect(0,786,540,174,grad(786,960,'#03031800','#060615bd'))
 for(let a of [14.4,16.4,18.16,19.3,22.5,24.88,34.4,39.4,41.7,44.5,47,49.4,52,57.3,61.5,63.3,72.6,78.2,83.2,86.2,92]){
 let q=hit(a,.15);if(q)p([0,0,540*q,0,398*q,960,0,960],'#26164788',null)}
}
