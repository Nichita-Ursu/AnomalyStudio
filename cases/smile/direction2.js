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
function anna(){p('M-121 150Q-142 116 -111 -67Q-105 -181 0 -166Q145 -184 111 13L124 173Z',g(-109,0,94,0,'#201925','#6f3f38','#291e2a'),k,4)
p('M-192 241Q-191 162 -58 133L-41 77H41L58 133Q184 147 192 241Z','#bf806a',k,3)
p('M-193 240Q-192 161 -70 127L0 220L70 127Q192 163 193 240Z','#426063',k,3)
p('M-89 -48Q-103 -111 -17 -120L82 -61Q101 67 21 115Q0 126 -23 115Q-91 78 -89 -48',g(-88,10,90,0,'#b06852','#ffdbaf','#d48b67'),k,3)
p('M-111 -8Q-121 -157 -23 -152Q86 -182 108 -50L102 12Q13 -36 -38 -107Q-44 -38 -111 -8','#4a2b2d',k,3)
for(let j of [-1,1])at(0,0,j,()=>{p('M18 -18Q39 -32 65 -19L71 -12Q49 -22 18 -11','#55302b');p('M19 5Q46 -16 67 1Q45 21 19 5','#fbf5da','#45202a',3);dot(42,3,10,'#547064');dot(42,3,6,k);dot(45,0,2,'white');r(81,39,2,26,gold);dot(82,70,11,gold);dot(82,70,9,'#6b1834');dot(79,66,3,'#ffb99d')},0,1)
p('M4 0L-7 38L6 43',null,'#975447',2);p('M-31 68Q-4 59 0 64Q10 59 31 67Q0 93 -31 68','#9e4348');p('M-29 68Q0 72 29 67',null,'#48212a',2)}
function file(){card(-212,-268,424,551);w('СОКОЛОВА  А. В.',0,-217,26,k,'serif');r(-181,-199,362,2,k);r(-135,-182,270,302,'#5d7581');at(0,-58,.73,anna);w('05 ЯНВАРЯ     •     ДЕЛО 01',0,160,20,red);w('Личные вещи',0,202,19,k);w('Серьга с гранатом — 1 шт.',0,232,18,k,'serif')}

const pale='#bedce4',blue='#192638',jade='#67d2be',char='#111523'
function street(){
 r(0,0,540,960,g(0,0,0,890,'#0c1626','#688ba4','#172334'))
 for(let i=0;i<22;i++){let x=(i*145+14*s)%640-60,y=550-22*(i%7)
 p('M'+x+' 810v-680m0 169l-73 -96m73 248l57 -132',null,i%2?'#1a283adb':'#0e1d3087',7+i%9)
 for(let j=0;j<7;j++)at(x,y-j*43,(8-j)*.14,()=>{p('M0 -162L-73 17L-6 3L62 23Z','#152638b9');p('M-58 -14L0 -87L49 -13L0 -34Z','#d0e3ed31')})}
 r(0,629,540,331,g(0,629,0,913,'#adc1d4','#526789','#233045'));glow(36,471,322,'#ffdc8788');snow()
}
function round(x,y,b,h,z,f){c.beginPath();c.roundRect(x,y,b,h,z);c.fillStyle=f;c.fill()}
function bodycam(){
 at(276,430,1,()=>{
 r(-286,-451,572,920,g(-190,-456,171,276,'#321f26','#865341','#231e2b'))
 for(let j=-4;j<5;j++){r(j*85,-470,4,915,'#1b141c');r(j*85+4,-470,2,915,'#ffffff33')}
 r(-257,-281,284,288,'#141723');r(-238,-263,244,244,'#395264')
 for(let j=0;j<43;j++)dot(j*17%234-229,j*39%226-248,2,'#ffdc94')
 r(-121,-264,9,250,k);r(-240,-151,246,9,k)
 // Shatov, in the office of a car dealership.
 at(-133,8+3*sin(4*T),1,()=>{
 p('M-122 266L-109 125Q-106 97 -34 88L-29 52L31 45L37 91Q87 86 118 129L127 260Z',g(-120,0,100,0,'#242634','#657388','#222230'),k,3)
 p('M-36 85L-1 112L41 83L9 216Z','#ebdcc8',k,3)
 p('M-17 122L0 109L16 121L9 137L19 188L0 246L-9 188L-6 139Z','#703539',k,2)
 p('M-36 84L10 220L-67 135L-48 126L-70 118ZM36 82L8 216L69 131L57 122L75 105Z','#46566b',k,3)
 at(0,0,1,()=>{
 p('M-70 5Q-93 -20 -64 -22Q-67 -101 0 -98Q69 -95 70 -29Q99 -33 66 14L56 53L19 83L-27 79L-61 40Z',g(-67,0,72,0,'#9f5c49','#edb282','#c28262'),k,3)
 p('M-61 -3L-76 -32Q-79 -116 -6 -112Q49 -121 66 -81L76 -42L60 -12L55 -64Q25 -52 -21 -74L-51 -53Z','#30262b',k,3)
 for(let j of [-1,1])at(j*30,-14,1,()=>{p('M-20 2Q1 -14 18 0Q-4 10 -20 2','#f3dcb9',k,2);dot(5+sin(T*5)*3,0,6,k);dot(6,0,1.7,'#fff');p('M-23 -13L-12 -22L17 -18L24 -9L-6 -15Z','#3f2926');c.strokeStyle='#302428';c.lineWidth=4;c.beginPath();c.roundRect(-23,-12,46,27,8);c.stroke()})
 p('M-7 -13L7 -13M4 -7L13 19L-3 22M-21 49Q0 35 30 47',null,'#663630',2.8)
 for(let j=0;j<72;j++)dot((j*37)%66-33,55+j%17,.85,'#42222288')
 },-.08+.08*sin(T*2))})
 at(123,-16+3*sin(2*T),1,()=>{
 p('M-151 285L-145 116L-103 64Q-149 -168 -14 -184Q119 -204 124 6L153 182L193 310Z',g(-125,0,143,0,'#344766','#0c1422','#283449'),k,6)
 p('M-117 54Q-132 -155 0 -150Q117 -153 109 33Q77 128 0 151Z','#030818')
 at(0,0,1,()=>porcelain21(c,0,0,.91),-.18+.15*s)
 p('M-140 93Q-11 177 100 91L71 167L-23 223Z','#1b273d',k,4)
 p('M-96 -108Q-56 -184 25 -171M-138 93Q-26 187 73 131',null,'#4b607a',4)})
 r(-289,225,580,240,g(0,227,0,414,'#9e6543','#3c2826'))
 r(-40,169,110,64,'#351e24');r(-46,157,123,21,'#84432c');r(-43,175,116,4,gold);lily(17,202,.34)
 },.012*sin(T*3))
 for(let j=0;j<960;j+=4)r(0,j,540,1,'#0b162226')
 dot(53,142,7,'#f45043');w('23 ЯНВ   •   21:06',174,149,19,'white','monospace')
 r(48,678,444,4,'#aeb2b4');r(48,678,184+112*s,4,gold);dot(232+112*s,680,7,gold)
}
function cell(){
 street()
 at(271,422+5*sin(T*2),1,()=>{
 round(-189,-333,378,664,40,'#a8b2bd');round(-185,-330,370,658,38,'#090e19');round(-174,-316,348,630,26,g(0,-316,0,300,'#294056','#132131','#0c1422'))
 round(-57,-314,114,23,15,'#0a1019')
 clip(-169,-280,338,570,()=>{
 let d=n==='price'?130-84*s:n==='advance'?0:n==='receipt'?-169*s:-169
 at(0,d,1,()=>{
 w('23 ЯНВАРЯ',0,-242,16,pale)
 round(-143,-209,288,103,15,'#223e51');w('Стоимость заказа',0,-175,18,pale);w('2 000 000 ₽',0,-131,32,light)
 for(let j=0;j<2;j++){
 let y=j?249:-38
 round(-136,y-36,280,90,12,'#1f5457');w(j?'21:12   •   Остаток':'10:03   •   Аванс',2,y-7,18,'#aee3da')
 w('1 000 000 ₽',0,y+33,29,'#e6ffec')}
 round(-145,34,288,151,12,'#080e1c');glow(-10,118,97,'#485577b0');porcelain21(c,-14,112,.47)
 w('00:29',101,162,16,'#fff');p('M-107 96L-107 131L-78 113Z','#ffffffc8')
 if(n==='proof'){round(-146,315,292,83,12,'#264655');w('Получено  ✓✓',0,365,22,jade)}
 })})
 thumb(-160,92,1.14);thumb(158,176-151*(n==='receipt'?s:0),1.06,-1)
 },-.068+.044*s)
}
function env(x,y,b,a,lift=0){
 at(x,y,b,()=>{
 r(-198,-90,416,240,'#130e1991');r(-210,-109,420,231,'#967758')
 if(lift>0){p('M-210 -107L0 -271L210 -107Z','#dcc09b',k);card(-187,-83-152*lift,374,188);w('ВЫПИСКА',0,-41-152*lift,22,k,'serif');w('••  8019     1 000 000 ₽',0,10-152*lift,24,red)}
 p('M-210 -107L0 19L210 -107V121H-210Z',g(0,-90,40,115,'#b6936a','#ffe9c0'),'#75533c')
 p('M-210 120L-35 1M210 120L35 1',null,'#86654a')
 if(!lift){p('M-210 -108H210L0 34Z','#f3dbb4','#a7845c');dot(0,26,29,'#661e24');dot(0,26,23,red);w('Г',0,36,27,cream,'serif')}
 },a)
}
const dues=['850 000','1 000 000','600 000','1 200 000','750 000']
function ledger(q){
 r(-224,-190,448,405,'#101b2a');r(-223,-188,446,55,'#2c4959')
 w(n==='one'?'ПОЛУЧАТЕЛЬ':'ОКОНЧАТЕЛЬНЫЕ ПЛАТЕЖИ',n==='one'?83:0,-153,21,'#d6e4e3')
 for(let j=0;j<5;j++){let y=-81+50*j,show=S(q,j*.15,j*.15+.18)
 r(-208,y-31,416,46,j%2?'#182838':'#142334')
 r(87,y-29,115*show,41,'#216456')
 if(n!=='one')w(['6214','8019','3351','6408','2366'][j],-160,y,21,pale,'monospace')
 w(dues[j],n==='one'?4:-29,y,21,light,'monospace')
 w('→',n==='one'?72:63,y,22,jade);w('0417',144,y,23,show>.25?'#f3e3a2':'#aac3c7','monospace')}
 if(n!=='one')w('Данные восстановлены  •  5 строк',0,188,17,'#a5c7ce')
}
function laptop(){
 table();at(266,438,1,()=>{
 round(-257,-225,514,480,18,k);round(-252,-222,504,468,14,'#435468');dot(0,-205,4,k)
 ledger(0);p('M-256 246H256L363 482H-376Z','#69747b',k,4)
 for(let j=0;j<5;j++)for(let l=-6;l<7;l++)r(l*(37+j*2)-17,263+j*36,34+j*2,27,k)
 let a=-162,b=-119;for(let j=0;j<13;j++)at(a,b,1,()=>p('M0 0L10 -25L3 -39L21 -52L12 -94L27 -150',null,'#dce6e28c',1.45),j*1.2)
 dot(a,b,15,'#090e17');thumb(-194,317-18*sin(12*T),1);thumb(112,343+12*sin(16*T),1,-1)
 },-.06+.04*s)
}

function contacts(q){
 for(let j=0;j<6;j++){
 let z=S(q,j*.095,.5+j*.09),x=107+(j%3)*161,y=264+237*Math.floor(j/3)
 at(x+sin(j*9)*5,y+(1-z)*799,1,()=>{portrait([5,3,2,6,1,4][j],0,0,151);dot(0,-83,7,red);dot(-2,-85,2,light)},.105*sin(j*32+1))
 }
}
function dusk(){
 officeSet(c);r(0,0,540,960,'#efb66f28');glow(477,188+sin(T)*5,347,'#ffd499a1')
 for(let j=0;j<43;j++)dot(140+j*39%397+12*sin(T+j),145+(j*81+T*15)%394,1.2,'#ffe7ad88')
}
function scene(){
 if('guests signal glance corner wait sneak recoil'.split(' ').includes(n)){trap22(c,n,u,T);if(n==='guests'){w('ХУДОЖЕСТВЕННАЯ ИСТОРИЯ',266,80,14,'#f5e5ca')}return}
 if('jump land chase fob lights pin'.split(' ').includes(n))return hunt22(c,n,u,T)
 if('trunk find pale offer compare crack touch smooth'.split(' ').includes(n))return car22(c,n,u,T)
 switch(n){
 case 'victim':table21(c,'grin',.15+.62*s,T);break
 case 'stairs':raid21(c,'catch',.25+.75*u,T);r(0,0,540,960,'#679bb63b');break
 case 'corpse':table21(c,'outage',.07+.83*u,T);if(u>.39&&u<.75)glow(323,389,487,'#e6c59640');break
 case 'forest':lens(342,453,1.64+s*.2,()=>hunt22(c,'chase',u*.49,T));break
 case 'price':case 'advance':case 'receipt':case 'proof':{if(n==='advance')lens(268,376,1.19+.29*s,cell);else if(n==='proof')lens(267,377,1.12+.16*s,cell);else cell();break}
 case 'report':lens(272,402,1+.119*s,bodycam);break
 case 'realize':street();face(229,135,2540,'three');glow(274,671,338,'#83d6ff60');snow();break
 case 'replay':mask21(c,'adjust',s,T);r(0,0,540,960,'#9daaf61c');round(46,108,247,44,6,'#0a1020d9');dot(70,130,6,'#ed5e4e');w('02 МАРТА    •    КОТОВ',180,136,17,light);break
 case 'guestsback':lens(277+121*s,424,1.62,()=>trap22(c,'guests',1-u,T));break
 case 'envelope':table();for(let j=0;j<6;j++)env(120+235*(j%2),245+154*Math.floor(j/2)-48*(1-S(u,.072*j,.44+.084*j)),.53,.09*sin(9*j));thumb(433,603-60*s,.82,-1);break
 case 'demand':table();env(270,523,1.03,-.076,s);thumb(105,573,.9);thumb(381,389-155*s,.81,-1,-.05);break
 case 'ransom':table();at(268,402,1+.07*s,()=>{
 card(-217,-218,434,435);w('02 МАРТА   /   23:40',0,-144,22,k,'serif');w('Берёзки, дом 9',0,-89,33,k,'serif')
 r(-170,-54,340,2,k);w('Принеси',0,-6,25,k,'serif');w('1 000 000 ₽',0,59,50,red,'serif')
 r(-149,76,307*S(u,.31,.81),3,red);w('и я промолчу.',0,129,29,k,'serif')
 thumb(-196,92,1.1);thumb(196,88,1.12,-1)},.04-.115*s);break
 case 'gather':table21(c,'seven',u,T);r(0,0,540,960,'#d490531c');break
 case 'dawn':dusk();face(251,207,1593,'three',.56);officeSet(c,true);at(313,647-49*s,1,()=>{r(-170,-91,346,247,k);r(-165,-88,336,238,'#374658');dot(0,32,13,pale);glow(0,-104,207,'#a4d6e735')});break
 case 'broken':laptop();break
 case 'data':{
 if(u<.44){dusk();face(227,133,2241,'three');glow(224,696,452,'#7ddeff42');r(0,610+23*s,540,348,'#15202b')}
 else{table();at(270,430,1.09,()=>ledger(0))}
 break}
 case 'payments':case 'one':{
 table();let one=n==='one'
 lens(one?356:270,419,one?1.14+.34*s:1+.079*s,()=>at(270,417,1,()=>{ledger(one?1:s);thumb(one?174:-149,one?144-94*s:-29+175*s,.8,one?-1:1)}))
 break}
 case 'photos':table();contacts(u);thumb(378,732-125*s,.93,-1);break
 case 'buyers':case 'sixth':{
 let last=n==='sixth'
 if(last){dusk();face(259,126,2608,'three',.54-.99*s);glow(263,565,354,'#ffe49822');break}
 table();contacts(1);at(270,626,1,()=>{r(-184,-37,368,77,'#152233');w('5 ЗАКАЗЧИКОВ',0,12,23,light)});for(let j=0;j<5;j++){dot(182+44*j,674,8,j<1+4.9*u?gold:k)}
 break}
 case 'count':{
 table()
 for(let j=0;j<6;j++){
 let x=123+j%3*146,y=290+Math.floor(j/3)*197,sh=S(u,j*.12,.24+j*.12)
 at(x,y-21*sh,.85,()=>{
 r(-78,-106,166,226,'#1215226b');r(-81,-110,160,220,j?'#ba925b':'#8b3430')
 r(-76,-100,150,201,cream);r(-83,-80,164,189,j?'#cead7c':'#ab4841');r(-78,-34,154,53,light)
 w(['Соколова','Грачёв','Шатов','Орлова','Зотов','Котов'][j],0,0,25,k,'serif')
 w(['05.01','11.01','23.01','04.02','17.02','02.03'][j],0,62,19,j?k:cream)
 w('0'+(j+1),-47,-49,20,j?k:light)
 },.08*sin(9*j))}
 thumb(421,674-121*s,.95,-1);break}
 case 'anna':table();at(269,449,1,()=>{file();if(Math.abs(1-2*s)>.02)at(-207,-269,1-2*s,()=>{r(0,-10,426,556,'#943f33');if(s<.5)w('ДЕЛО 01',195,194,37,light,'serif')},0,1);thumb(181-322*s,106,.89,-1);},-.031);break
 case 'jewel':table();at(239,470,1.56+.68*s,()=>{file();glow(60,-7,31+13*s,'#ffd4b7ad');c.beginPath();c.ellipse(60,-7,19,22,-.12,0,6.283*S(u,.28,.74));c.strokeStyle='#9a252d';c.lineWidth=2.2;c.stroke()},.028);break
 case 'missing':{
 table();at(270,410,.98,()=>{card(-221,-252,442,513);w('ДАТА                 ПЕРЕВОД',0,-197,20,k);r(-187,-177,374,2,k)
 for(let j=0;j<6;j++){let y=-124+56*j;if(!j)r(-192,y-32,389*S(u,.26,.57),46,'#d68d698a')
 w(['05.01','11.01','23.01','04.02','17.02','02.03'][j],-123,y,24,k,'monospace');w(j?dues[j-1]+' ₽':'—',76,y,25,j?k:red,'monospace')}
 thumb(-195,110,.95);thumb(167,186-286*s,.84,-1)},-.044);break}
 case 'question':dusk();face(233,137,2600,'three',.44-.8*s);glow(377,354,342,'#f8bb5435');r(0,0,540,960,'rgba(4,7,14,'+S(u,.79,1)+')');break
 case 'outro':{
 r(0,0,540,960,'#04070e');glow(269,440,340,'#441b233b')
 c.globalAlpha=S(t,.08,.5);let z=1-.035*s
 at(270,443,z,()=>{r(-99,-121,198*S(u,0,.54),2,'#a9403e');w('ПРОДОЛЖЕНИЕ',0,-26,43,'#f6eddc','serif');w('СЛЕДУЕТ…',0,48,49,'#e6ac72','serif');r(99,111,-198*S(u,0,.54),2,'#a9403e')});break}
 default:throw Error(n)
 }
}
scene()
}
