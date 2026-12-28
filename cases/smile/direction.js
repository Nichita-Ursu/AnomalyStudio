window.direct=function(c,T){
const {at,lens,S,thumb,grip,rect:r,p,g,word:w}=fx20,shots=plan.shots,i=Math.min(shots.length-2,shots.findLastIndex(q=>q[0]<=T)),[start,n]=shots[i],t=T-start,u=t/(shots[i+1][0]-start),s=S(u),sin=Math.sin
const k='#141825',gold='#f2c278',light='#fbe7bf',red='#982c27',cream='#e6d3ad'
function dot(x,y,z,f){c.fillStyle=f;c.beginPath();c.arc(x,y,z,0,7);c.fill()}
function glow(x,y,z,f){let a=c.createRadialGradient(x,y,1,x,y,z);a.addColorStop(0,f);a.addColorStop(1,f.slice(0,7)+'00');r(x-z,y-z,z*2,z*2,a)}
function clip(x,y,b,h,fn){c.save();c.beginPath();c.rect(x,y,b,h);c.clip();fn();c.restore()}
function table(){r(0,0,540,960,g(0,0,390,937,'#311f27','#a46d47','#56332b','#201a26'));for(let j=0;j<750;j++)r((j*19%790)-184,j*77%960,45+j*13%170,1.4,j%3?'#ffe29814':'#25192440');for(let y=17;y<960;y+=203)r(0,y,540,4,'#1a142145');glow(108,230,390,'#ffe89b40')}
function card(x,y,b,h){r(x+6,y+10,b,h,'#110d19a8');r(x,y,b,h,g(x,y,x+b,y+h,'#c8b08c','#fff2d7','#e4d0ab'));for(let j=0;j<85;j++)r(x+(j*7)%(b*.8),y+(j*13)%h,b*.17,.55,'#66482f17')}
function lily(x,y,z){at(x,y,z,()=>{for(let j of [-1,1])at(0,0,j,()=>p('M0 41Q-7 10 -50 -13Q-32 -15 -12 -1Q-25 -28 0 -56L0 16Q-6 -2 -36 -8Q-13 2 0 41M-38 14Q-15 12 -6 29Q-26 16 -38 14',gold),0,1)})}
function snow(){for(let j=0;j<100;j++){let f=(j%8)*.17+.3;dot((j*77+T*24*f)%560,(j*119+T*94*f)%980,f*1.7,'#edf6ff91')}}
function face(x,y,h,view='three',q=0){let opts={stress:.4+.46*s,gazeX:q||-.4+S(u,.45,.53),gazeY:.6-.66*S(u,.43,.55),tilt:.036*sin(t*3)-.044*s,blink:Math.max(0,1-Math.abs(u-.39)*19),cool:.27};vet(x,y+h+3*sin(t*3),h,view,opts)}
function portrait(id,x,y,b){card(x-b*.5,y-b*.6,b,b*1.28);clip(x-b*.46,y-b*.56,b*.92,b*1.15,()=>{r(x-b*.5,y-b*.6,b,b*1.2,g(x,y-70,x,y+72,'#899da2','#526679','#203449'));guest21(c,id,x,y-.045*b,b/155,0)})}
function lamp(){glow(88,175,370,'#ffc47442');glow(490,376,340,'#7bc8ec31')}
function funeral(){
r(0,0,540,960,g(0,0,460,750,'#142833','#416163','#15212a'))
for(let j=0;j<9;j++){r(j*70,0,4,960,'#110f1c77');r(j*70+5,0,1,960,'#cfb98665')}
r(0,108,540,203,k);r(0,116,540,2,gold);r(0,303,540,2,gold);lily(269,175,.85);w('Л И Л И Я',270,253,38,gold,'serif');w('ПОХОРОННОЕ БЮРО',270,284,15,cream)
for(let j of [0,1])at(48+447*j,519,.78,()=>{p('M-17 84Q-57 17 -35 -12H35Q57 17 17 84L38 98H-38Z','#211e22',gold);for(let h=0;h<12;h++)at(0,-10,1,()=>{r(0,-125,3,123,'#627763');p('M0 -48Q-29 -52 -19 -97Q5 -73 0 -48','#567455');for(let a=0;a<6;a++){c.rotate(1.047);dot(0,0,1,gold)}dot(0,-122,16,h%3?'#a93d34':cream);dot(-4,-128,9,h%3?'#eb7560':'#ffffde')},sin(h*51)*.58)})
r(0,639,540,321,'#4e302a');for(let j=-4;j<8;j++)p('M270 570L'+(j*147)+' 960',null,k,3);lamp()}
function anna(){p('M-121 150Q-142 116 -111 -67Q-105 -181 0 -166Q145 -184 111 13L124 173Z',g(-109,0,94,0,'#201925','#6f3f38','#291e2a'),k,4)
p('M-192 241Q-191 162 -58 133L-41 77H41L58 133Q184 147 192 241Z','#bf806a',k,3)
p('M-193 240Q-192 161 -70 127L0 220L70 127Q192 163 193 240Z','#426063',k,3)
p('M-89 -48Q-103 -111 -17 -120L82 -61Q101 67 21 115Q0 126 -23 115Q-91 78 -89 -48',g(-88,10,90,0,'#b06852','#ffdbaf','#d48b67'),k,3)
p('M-111 -8Q-121 -157 -23 -152Q86 -182 108 -50L102 12Q13 -36 -38 -107Q-44 -38 -111 -8','#4a2b2d',k,3)
for(let j of [-1,1])at(0,0,j,()=>{p('M18 -18Q39 -32 65 -19L71 -12Q49 -22 18 -11','#55302b');p('M19 5Q46 -16 67 1Q45 21 19 5','#fbf5da','#45202a',3);dot(42,3,10,'#547064');dot(42,3,6,k);dot(45,0,2,'white');r(81,39,2,26,gold);dot(82,70,11,gold);dot(82,70,9,'#6b1834');dot(79,66,3,'#ffb99d')},0,1)
p('M4 0L-7 38L6 43',null,'#975447',2);p('M-31 68Q-4 59 0 64Q10 59 31 67Q0 93 -31 68','#9e4348');p('M-29 68Q0 72 29 67',null,'#48212a',2)}
function file(){card(-212,-268,424,551);w('СОКОЛОВА  А. В.',0,-217,26,k,'serif');r(-181,-199,362,2,k);r(-135,-182,270,302,'#5d7581');at(0,-58,.73,anna);w('05 ЯНВАРЯ     •     ДЕЛО 01',0,160,20,red);w('Личные вещи',0,202,19,k);w('Серьга с гранатом — 1 шт.',0,232,18,k,'serif')}
function phone(mode){
table();at(267,434,1,()=>{c.fillStyle='#101420';c.beginPath();c.roundRect(-189,-341,378,682,33);c.fill();clip(-179,-316,358,621,()=>{at(-180,-319,.667,()=>mask21(c,mode==='rewind'?'rise':'cup',mode==='rewind'?1-s:.77,mode==='rewind'?5-2*s:3));r(-179,173,358,143,'#0e1226ad');r(-150,214,300,3,'#dcdcdc');dot(mode==='rewind'?106-188*s:-42,215,8,'#ff523c');for(let j of [-1,1])r(j*10-4,240,8,36,light);if(mode==='trash'){r(-180,-316,360,621,'#102033ce');w('Недавно удалённые',0,-217,27);w('Видео  •  02 марта',0,-145,21);r(-146,62,292,62,'#236574');w('Восстановить',0,102,24,'white');if(u>.66){r(-146,62,292,62,'#428379');w('Восстановлено',0,102,24,'white')}}});thumb(-168,57,1.08);thumb(mode==='rewind'?118-184*s:mode==='trash'?102:22,mode==='trash'?142-38*s:251,.95,-1,.29)},-.083+s*.056)}
function lawn(){r(0,0,540,960,g(0,0,0,900,'#20334b','#7798a6','#223046'));for(let j=0;j<11;j++){r(j*67,133+j*13%115,63,500,'#29394c');for(let m=0;m<14;m++)r(j*67+12+26*(m%2),242+Math.floor(m/2)*42,14,26,(m+j)%5?'#142536':'#ffc979')}r(0,667,540,300,'#708796');glow(110,400,320,'#e8b46a6b')}

if(['chair','cup','rise','stare','slit','adjust','smile','recall'].includes(n)){
mask21(c,n==='recall'?'cup':n,n==='recall'?.55:u,T)
if(n!=='smile'){for(let j=0;j<960;j+=4)r(0,j,540,1,'#05072221');dot(65,116,6,'#ff4939');w('REC',99,122,18,'#fff');w('02/03   20:17:'+String(14+Math.floor(n==='recall'?3:T)).padStart(2,'0'),389,122,16,'#fff','monospace')}
if(n==='chair')w('ХУДОЖЕСТВЕННАЯ ИСТОРИЯ',266,76,15,'#f4ead9')
}else if(['approach','drive','kick','run','catch','shock'].includes(n))raid21(c,n,u,T)
else if(n==='grin'&&t>2.05&&t<2.86){table21(c,'clean',.28+(t-2.05)*.35,T);r(0,0,540,960,'#87d5ff30');r(0,0,540,960,'rgba(255,245,222,'+.58*(1-S(t,2.05,2.19))+')')}
else if(['seven','pair','outage','clean','mirror','grin'].includes(n))table21(c,n,u,T)
else switch(n){
case 'gaze':case 'puzzle':case 'recognition':{
if(n==='recognition'){lawn();face(245,103,3060,'three',.9);snow();r(0,0,540,960,'#438cca25')}
else{officeSet(c);face(227,n==='gaze'?174:157,n==='gaze'?2540:2110);lamp();at(329+13*s,629-28*s,1,()=>{r(-91,-130,182,290,'#111728');r(-84,-124,168,275,'#253951');dot(-56,-97,15,k);dot(-56,-97,8,'#486079');thumb(86,57,.86,-1,-.05);thumb(-78,52,.84)},.08)}break}
case 'rewind':case 'trash':case 'pause':phone(n);break
case 'stretcher':{
station(c);face(357,226,1180,'three',-.88)
at(-420+u*1200,620,1,()=>{drawCast(c,'chief',323,258,628,t,'idle');grip(312,0,.57,false,-1,-.26);r(-400,31,812,31,'#9ca7af');for(let x of [-252,242]){p('M'+x+' 60l120 270M'+(x+120)+' 60l-120 270',null,'#818b92',13);dot(x,302,31,k)}
p('M-366 26Q-371 -61 -319 -63Q-241 -153 -146 -91Q-70 -106 66 -53L315 -21L367 31L321 96L244 72L137 83L-99 54L-311 98Z',g(0,-111,0,84,'#fcf3d9','#b7c3c7','#54697e'),k,3)
for(let x=-310;x<248;x+=77)at(x,0,1,()=>p('M-33 61Q-9 -5 13 -36L-4 29L7 59','#3b52663d'))});break}
case 'press':{
if(u<.35){officeSet(c);face(261,171,1974,'three',-.77);at(239,875-278*S(u,0,.35),1,()=>{card(-248,0,485,360);w('ВЕЧЕРНИЙ ВЕСТНИК',0,65,31,k,'serif');thumb(-215,88,1);thumb(203,88,1,-1)},.07);break}
table();at(270,394,1.02+.11*s,()=>{card(-216,-295,432,606);w('ВЕЧЕРНИЙ ВЕСТНИК',0,-231,31,k,'serif');r(-194,-214,388,4,k);w('УЛЫБАЮЩИЙСЯ',0,-159,38,red,'serif');w('Шестая жертва за два месяца',0,-121,21,k);r(-186,-95,372,235,'#202532');porcelain21(c,0,16,.69);for(let j=0;j<12;j++)for(let l of [-1,1])r(l*93-80,157+j*9,153+j%3*6,3,'#3e3940a8');thumb(-187,128,.82)},-.12+.065*s);break}
case 'school':case 'garage':{
let a=n==='school';lawn();at(-30*s,0,1,()=>{r(-30,221,640,467,a?'#775e50':'#354952');for(let j=0;j<70;j++)r(0,244+j*6,632,1,'#141b2447');r(0,209,620,15,'#b9d1de');r(0,278,590,79,'#172f46');w(a?'ШКОЛА  № 17':'АВТОСЕРВИС',296,333,38,gold);for(let j=0;j<5;j++){let x=j*128-23;r(x,403,114,272,k);r(x+7,414,100,253,a?'#d49251':'#667581');for(let l=0;l<11;l++)r(x+7,414+l*23,100,a?2:5,'#28334291');if(a)r(x+53,410,10,257,k)}
if(!a){p('M-43 695L6 585L163 563L296 618L441 640L456 721H-51Z','#672933',k,4);p('M49 587L154 577L252 615H35Z','#111d2e');for(let x of [39,338]){dot(x,707,54,k);dot(x,707,34,'#586170')}}});face(a?138:401,351,554,'back');snow();glow(40,663,303,'#62adff76');break}
case 'anna':case 'first':table();at(265,n==='anna'?428:490,n==='anna'?1+.1*s:1.68,()=>{file();thumb(-195,94,.92)},n==='anna'?-.08:.05);break
case 'grill':funeral();guest21(c,1,345,434,1.91,T);face(14,223,1788,'back');break
case 'floor':{
table();at(255,426,1,()=>{r(-95,-570,194,1130,'#141723');for(let j=-2;j<=2;j++)r(-95,223*j,195,47,'#4a3939');at(0,0,1,()=>{r(-84,-585,168,1160,g(-84,0,89,0,'#442624','#b27c51','#68402c'));for(let j=0;j<60;j++)r(j*17%162-82,j*7%87-424,2,480+311*sin(j),'#25151749');grip(81,125,.94,false,-1,0);grip(-77,-106,1)},-.32*s)},.19);glow(266,414,267,'#fff0cb5c');break}
case 'lily':funeral();face(264,355,1600,'three');break
case 'desk':officeSet(c);face(273,233,1621);officeSet(c,true);at(272,608,1,()=>{r(-142,-68,298,183,k);r(-138,-63,289,176,'#3b4958');dot(4,16,16,'#bbc4c6');glow(4,-79,186,'#88ceff42')});break
case 'partners':lawn();guest21(c,0,380,368,1.9,T);face(137,219,1808,'three',1);snow();r(0,0,540,960,'#ffbe6d30');glow(89,455,227,'#268aff65');break
case 'badge':case 'seventh':{table();at(270,411,1.5+.17*s,()=>{portrait(0,0,-26,234);r(-115,84,230,31,light);w(n==='badge'?'ЧАСТНЫЙ СЫЩИК':'07    С. ГРОМОВ',0,107,16,red,'serif');thumb(-103,64,.72)},.074-.19*s);break}
case 'call':officeSet(c);face(254,150,2110);at(426-50*s,508-106*s,.88,()=>{r(-67,-126,110,227,k);r(-60,-120,98,210,'#2d3341');thumb(27,51,1.04,-1,-.09)},.13);break
case 'mail':case 'photos':case 'note':case 'warning':{
let mail=n==='mail',note=n==='note'||n==='warning';table()
at(270,418,mail?1.09:1,()=>{if(mail){card(-209,-218,418,447);r(-209,-218,418,78,'#23465b');w('ВХОДЯЩИЕ     •     23:00',0,-170,21,light);portrait(0,-117,-28,106);w('Сергей Громов',58,-53,23,k);w('7 вложений',51,-14,19,red);r(-179,60,358,2,k);w('Посёлок Берёзки, дом 9',0,121,23,k);thumb(-183,109,.9);return}
for(let j=0;j<7;j++){let a=S(u,j*.075,.46+j*.075);at(j<4?-180+j*119:-122+(j-4)*124,(j<4?-161:5)+(n==='photos'?50*(1-a):0),1,()=>portrait((j+1)%7,0,0,113),.079*sin(j*17))}
at(0,note?28:238,n==='warning'?1.13:1,()=>{card(-202,-106,404,220);for(let j=0;j<7;j++)r(-200,-74+j*27,400,1,'#6283aa55')
w('Берёзки, дом 9',0,-52,24,k,'serif');if(!note){w('02 марта    •    23:40',0,-11,20,red)}if(note){c.transform(1,0,-.13,1,0,0);w('Среди этих семерых',0,1,29,k,'serif');w('есть Улыбающийся.',0,47,30,red,'serif');if(n==='warning')r(-103,61,269*s,3,red);thumb(-186,77,.9)}},-.04)},-.03+s*.04);break}
default:throw Error(n)
}
}
