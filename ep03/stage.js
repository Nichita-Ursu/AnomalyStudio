function lens(x,y,s,r=0){
 at(270,441,s,r);c.translate(-x,-y)
}
function snap(split=false){
 station();rect(0,0,540,960,'#08082199')
 let z=split?0:ease(18.83,3.12),q=split?ease(30.43,.56):0
 for(let k of (q?[-1,1]:[1])){
 at(270+k*q*91,444+sin(t*3)*6+k*q*26,1+10*z+.15*ease(21.95,1.4)*(split?0:1),k*q*.29-.068+.075*z)
 let edge=[0,-212,8,-157,-4,-118,3,-71,-11,-33,5,6,-8,60,1,104,-10,151,0,221]
 if(q){p([...edge,246*k,221,246*k,-212],'#fff0cf',null);c.clip()}
 rect(-215,-192,430,375,'#fffef5')
 c.beginPath();c.rect(-201,-178,402,315);c.clip()
 let time=t;t=0
 at(-209,-310,.78);peaks();end()
 oval(0,72,58,7,'#6684b3')
 creature(false,-2,70,.21);t=time
 end()
 }
 if(q)shard(270,430,t-30.63,9)
 for(let i of [-1,1]){
 at(270+i*(173+q*103+600*z),555+q*i*26,i,.22*i,1)
 p([9,126,-18,53,-36,7,-32,-21,-16,-28,0,-19,12,14,47,-31,79,18,78,179],'#eb915f',D,4)
 p([-28,-17,-16,-23,-5,-15,1,5,-20,11],'#ffd3a1',null);end()}
}
function shard(x,y,d,n=33){
 if(d<0||d>1.6)return
 for(let i=0;i<n;i++){
 let a=rand()*6.28,v=rand()*570,b=rand()*13+3
 at(x+v*d*cos(a),y+v*d*sin(a)+368*d*d,1,d*v*.03)
 p([-b,-4,b,-b,6,6],i%3?'#ae7960':G);end()}
}
function stationAttack(){
 if(t<39.4){
 platform()
 let a=cl((t-36.75)/2.65),s=.03+1.65*a*a
 glow(270,414,65+180*ease(34.5,2.5),'#ffefa0dd')
 if(t>36.82)creature(false,270-54*s,450+214*s,s,1,.45,.95,0,.15)
 if(t<37.62)glow(270,443,120,'#ffffe8'+(t<37.2?'fa':'65'))
 return
 }
 station()
 let d=max(0,t-39.69),x=12+299*(t-39.4)
 for(let i=0;i<4;i++){
 let v=max(0,d-i*.134)
 at(228+69*i+v*229,617-274*v+390*v*v,1,v*4)
 rect(-27,-199,53,198,D);rect(-23,-190,41,172,'#637698');rect(-22,-178,37,14,R)
 line([-11,-91,-91,-80,-104,-57],D,13);line([-11,-91,-91,-80,-104,-57],W,7)
 end()}
 creature(false,x,625,1.19,1,1,1,0,.34);shard(234,435,d);shard(411,465,d-.29)
}
function dive(){
 station()
 let q=ease(41.3,1.93),up=ease(43.34,1.34),grab=ease(45.25,.77),drop=ease(46.65,1.3)
 portal(255,622,228*q,61*q)
 c.save();c.beginPath();c.rect(-100,-200,870,851);c.clip()
 let x=340-25*grab,y=620+448*drop
 hero(x,y,-1.23,up>.1?'shock':'fear',0,false,-.14*grab,.36+.6*q)
 if(up){
 let Y=624+407*(1-up)+359*drop
 creature(true,145,Y,1.11,0,grab,0,0,.2,grab>0?[223+(x-57-223)*grab,Y-105+grab*(y-179-Y+105)]:null)}
 c.restore()
}
function shaft(){
 rect(0,0,540,960,'#120c20')
 at(270,445,1,(t-48)*.63)
 for(let i=0;i<13;i++){
 let s=(i+(t*3)%1)**2*.05
 at(0,0,s,i*.02)
 for(let j=0;j<8;j++){c.rotate(pi/4);p([-38,87,38,87,48,116,-48,116],j%3?'#633032':'#a54a25',D,2);rect(-26,99,38,2,G)}
 end()}
 end()
 at(270,439,1,t*1.78);hero(0,180,1.08,'shock',.61,false,0,1);end()
}
function doors(){
 maze();door(407,606,1.12)
 if(t<54){
 let u=ease(51.1,1.3);door(75,606,1.12)
 hero(233,626-263*(1-u),1.15,'confused',0,false,0,1-u*.7)
 }else if(t<56.1){
 let u=cl((t-54)/1.6)
 portal(199,193,142,47)
 creature(false,197,188+424*min(1,u*1.3),1.11,.68,.26,.97,0,.35)
 shard(195,607,t-55.23)
 }else{
 let j=[56.1,57.78,59.46,60.93,62.19].findLastIndex(a=>a<=t)
 let a=[56.1,57.78,59.46,60.93,62.19][j],v=(t-a)/([1.68,1.68,1.47,1.26,1][j])
 let x=j===0?40+489*v:529-379*sin(min(1,v)*pi),r=j===0?1:v<.5?-1:1
 if(j===4){x=529-362*ease(62.19,.95);r=-1}
 if(t>=63.4){x=167;r=1}
 let stop=ease(62.65,.63)
 c.save();c.beginPath();c.rect(-140,30,610,680);c.clip()
 creature(false,x,621,r*(1-.31*abs((x-154)/380)),1-stop,.4*(1-stop),.94-.75*stop,0,.22)
 c.restore()
 if(j>0)txt('×'+min(j,3),397,306,56,G)
 glow(402,447,127*hit(a,.54)+1,'#ff9c40a8')
 }
}
function tunnel(){
 maze()
 let q=ease(67.42,1.94),u=sin(8*t),x=337+144*q
 rect(x,137,273,490,'#201024')
 for(let i=0;i<10;i++)for(let j=0;j<3;j++)rect(x+4+j*89,143+i*47,84,43,i%2?'#923b2b':'#66302a')
 let y=427+65*u
 creature(false,91+132*q,664,1.24,0,1,.66,0,.5,[x-38,y])
 for(let i=0;i<4;i++)line([x+4,353+i*18,x+20,369+i*18,x+6,419+i*21],D,4)
 for(let i=0;i<22;i++){let v=(t*2+rand())%1;line([x-v*111,y+v*v*185-79*v,x-v*111-9,y+v*v*185-74*v],G,2)}
 shard(x,411,(t-65.1)%.78,13)
 if(q>.65){portal(x,411,124*(q-.65),267*(q-.65));shard(x,411,t-68.96)}
}
function escape(){
 station();booth(358,614,1)
 let opened=ease(69.8,2.3),close=ease(89.35,.71)
 if(opened<1){
 c.save();c.beginPath();c.rect(0,0,540,960);c.arc(312,441,440*opened,0,2*pi,true);c.clip('evenodd');maze();c.restore()
 }
 portal(116,441,145*(1-close),247*(1-close))
 let release=ease(88.42,.66),run=ease(88.55,2.05),flinch=ease(85.12,.62)
 let x=303+267*run,y=630
 hero(x,y,1.22,t<73.7?'hope':t>88.8?'relief':'shock',run>0?1:0,false,.07*flinch,.78+.37*ease(78.6,1))
 if(close<1){
 let X=130-32*flinch-240*close
 creature(true,X,625,1.12,0,1-release,0,0,.39-.72*flinch,[x-65-93*release-240*close,482+38*release])}
 if(t>=82.7&&t<85.12){
 let a=t<83.51?3:t<84.4?2:1
 glow(441,308,92,'#fffcac99');txt(String(a),437,393,87,G)
 }
 if(t>=85.12&&t<86){glow(440,302,1+769*hit(85.12,.82),'#fffaffcc');rect(0,0,540,960,'rgba(255,255,255,'+hit(85.12,.53)+')')}
}
function eject(){
 rect(0,0,540,960,grad(0,887,'#331731','#b14446',D))
 rect(75,224,390,331,D);rect(88,237,364,301,'#773043');rect(104,272,332,58,D)
 let q=ease(91.45,2.61)
 c.save();c.beginPath();c.rect(0,296,540,650);c.clip()
 at(270,296+q*351,1,.02*sin(31*t)*(1-q))
 rect(-147,-346,294,346,'#fff4cf');rect(-131,-328,262,309,'#dfd1b9')
 for(let i=0;i<4;i++)line([-113,-306+i*18,-49,-306+i*18],'#a39a8a',2)
 rect(60,-309,48,54,'#c3b69c');txt('№ 096',0,-60,27,'#70615a',158,0)
 end();c.restore()
 rect(104,265,332,34,'#181324');rect(104,267,332,4,G)
 if(t>93.6){let a=ease(93.68,1.64)-.24*ease(95.33,.49)
 at(344,1060-370*a,1,-.29)
 p([-42,245,-56,51,-93,-12,-83,-33,-59,-29,-41,-4,-26,-95,-13,-109,3,-104,10,-90,11,-47,52,-36,63,5,40,107,47,245],'#f1a46d',D,5);line([-19,-84,1,-81],'#ffcc91',9);end()}
}
function stage(){
 rect(0,0,540,960,D)
 c.save()
 if(t<16.68){
 let a=ease(13.66,2.96)
 lens(270+52*a,441+10*a,1+a*.86)
 station();booth(309,605,.96)
 let v=ease(12,1.93),pick=ease(15.21,.88)
 let H=hero(34+207*v,630,1.13,'confused',1-v,false,.04,.18+.85*ease(14,1.6))
 let [x,y]=H.hand
 at(389+(x-389)*pick,520+(y-36-520)*pick,.76,-.15*pick)
 rect(-35,-6,70,79,W);rect(-31,-2,62,60,'#6095bc');p([-31,58,2,14,31,58],W,null);end()
 }else if(t<23.4)snap()
 else if(t<30){
 let q=ease(25.28,1.01)-ease(27.46,.55),s=ease(27.52,.36)
 lens(270+7*s,441-82*ease(23.5,2)-116*s,1+.43*ease(23.5,2)+1.85*s,s*.065*sin(44*t))
 peaks();creature(false,258,643,1.23,0,0,s,q);frost()
 }else if(t<34.2)snap(true)
 else if(t<41.2)stationAttack()
 else if(t<47.9){let z=1-ease(42.7,1.2);lens(264,441+98*z,1+.62*z);dive()}
 else if(t<51.1)shaft()
 else if(t<65.1){let z=ease(63,2);lens(270-91*z,441-132*z,1+1.22*z);doors()}
 else if(t<69.8)tunnel()
 else if(t<81||t>=82.7&&t<91.4){
 let z=ease(73.69,1.67)-ease(78.47,1.71)
 lens(270-60*z,441-67*z,1+.73*z);escape()
 }else if(t<82.7){
 rect(0,0,540,960,'#a33738');at(270,420,3.74);panel();end()
 let z=ease(81.08,.53)-ease(82.05,.45)
 at(-85+310*z,718-184*z,1,-.19)
 p([-160,-65,-17,-78,72,-40,101,-15,103,8,83,21,21,11,8,82,-150,97],'#ffb075',D,6)
 line([46,-7,93,3],'#ffe2b3',14);end()
 }else eject()
 c.restore()
 rect(0,770,540,190,grad(770,960,'#09091900','#06061bbb'))
}
