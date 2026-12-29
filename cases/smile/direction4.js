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

const ice='#c2dee5',night='#111c2c',teal='#7fd3c2'
function rr(x,y,b,h,z,col){c.beginPath();c.roundRect(x,y,b,h,z);c.fillStyle=col;c.fill()}
function oval(x,y,b,h,col){c.beginPath();c.ellipse(x,y,b,h,0,0,7);c.fillStyle=col;c.fill()}
function house(){
 r(0,0,540,960,g(0,0,0,830,'#6c8b9b','#a0b9c8','#314154'));r(0,110,540,593,'#324457')
 for(let y=0;y<22;y++)for(let x=0;x<9;x++)r(x*83-41*(y%2),y*30+81,81,28,['#504247','#695458','#775e57'][(x*x+y)%3])
 for(let x of [3,371]){r(x,215,166,243,'#212835');r(x+8,225,149,217,g(0,222,0,440,'#192332','#708993'));r(x+77,225,8,221,k);r(x+8,323,149,7,k);r(x-8,444,182,11,ice)}
 r(190,240,156,391,'#362626');r(201,254,134,366,'#151923');r(223,266,113,346,'#684b3a');r(233,277,94,199,'#322a29');dot(236,510,5,gold)
 for(let j=0;j<4;j++){r(170-j*20,607+j*30,199+j*40,31,'#47535f');r(170-j*20,608+j*30,199+j*40,8,ice)}
 for(let j of [167,352]){r(j,158,22,454,'#43393b');r(j+3,158,5,454,'#95755a')}
 p('M111 234L266 98L414 234Z','#3b414f',k,5);p('M99 230L266 89L429 226',null,'#c0d0d5',16)
 r(254,176,29,28,k);w('9',269,197,20,light);r(0,719,540,241,g(0,719,0,955,'#b8cdda','#677b93'))
}
function sedan(){
 oval(0,132,293,35,'#14192773');for(let j of [-1,1])at(0,0,j,()=>{r(136,23,62,118,'#101321');p('M139 -62L210 -66Q246 -51 221 -31L171 -26Z','#6b3a3c',k,4)},0,1)
 p('M-226 101L-224 -5L-173 -41L-128 -154Q-1 -179 133 -154L182 -43L225 -11L226 108L182 129H-180Z',g(0,-169,0,126,'#c49789','#612f38','#994e4b','#442c36','#161c26'),k,4)
 p('M-160 -51L-118 -142Q0 -162 121 -140L165 -51Z',g(0,-148,0,-48,'#202d39','#455463'),k,4)
 p('M-147 -51L-99 -142H-7L-80 -51ZM-24 -55L41 -144H59L7 -53Z','#d7fff918')
 p('M-137 -161Q-26 -186 142 -157L128 -148Q-15 -162 -129 -148Z','#d5dfe2')
 r(-204,30,412,13,'#23222a');for(let j of [-1,1])at(0,0,j,()=>{p('M91 2L202 -15L209 22L106 22Z','#a93c32',k,3);r(120,6,72,6,'#e88d66')},0,1)
 r(-68,55,136,34,ice);w('М 817 СК',0,81,24,k)
}
function memory(){
 table();at(255,426,1,()=>{r(-95,-570,194,1130,'#141723');for(let j=-2;j<=2;j++)r(-95,223*j,195,47,'#4a3939');at(0,0,1,()=>{r(-84,-585,168,1160,g(-84,0,89,0,'#442624','#b27c51','#68402c'));for(let j=0;j<60;j++)r(j*17%162-82,j*7%87-424,2,480+311*sin(j),'#25151749');grip(81,125,.94,false,-1,0);grip(-77,-106,1)},-.36*s)},.19);glow(266,414,267,'#fff0cb5c')
}
function anna(){p('M-121 150Q-142 116 -111 -67Q-105 -181 0 -166Q145 -184 111 13L124 173Z',g(-109,0,94,0,'#201925','#6f3f38','#291e2a'),k,4)
p('M-192 241Q-191 162 -58 133L-41 77H41L58 133Q184 147 192 241Z','#bf806a',k,3)
p('M-193 240Q-192 161 -70 127L0 220L70 127Q192 163 193 240Z','#426063',k,3)
p('M-89 -48Q-103 -111 -17 -120L82 -61Q101 67 21 115Q0 126 -23 115Q-91 78 -89 -48',g(-88,10,90,0,'#b06852','#ffdbaf','#d48b67'),k,3)
p('M-111 -8Q-121 -157 -23 -152Q86 -182 108 -50L102 12Q13 -36 -38 -107Q-44 -38 -111 -8','#4a2b2d',k,3)
for(let j of [-1,1])at(0,0,j,()=>{p('M18 -18Q39 -32 65 -19L71 -12Q49 -22 18 -11','#55302b');p('M19 5Q46 -16 67 1Q45 21 19 5','#fbf5da','#45202a',3);dot(42,3,10,'#547064');dot(42,3,6,k);dot(45,0,2,'white');r(81,39,2,26,gold);dot(82,70,11,gold);dot(82,70,9,'#6b1834');dot(79,66,3,'#ffb99d')},0,1)
p('M4 0L-7 38L6 43',null,'#975447',2);p('M-31 68Q-4 59 0 64Q10 59 31 67Q0 93 -31 68','#9e4348');p('M-29 68Q0 72 29 67',null,'#48212a',2)}
function file(){card(-212,-268,424,551);w('СОКОЛОВА  А. В.',0,-217,26,k,'serif');r(-181,-199,362,2,k);r(-135,-182,270,302,'#5d7581');at(0,-58,.73,anna);w('05 ЯНВАРЯ     •     ДЕЛО 01',0,160,20,red);w('Личные вещи',0,202,19,k);w('Серьга с гранатом — 1 шт.',0,232,18,k,'serif')}
function stage(){
 r(0,0,540,960,g(0,0,399,912,'#15273f','#426783','#102038'))
 for(let j=0;j<10;j++){let x=j*73-14;r(x,0,8,940,'#0c172746');r(x+9,0,2,940,'#bbe4fc35')}
 for(let j=-1;j<5;j++)for(let i=0;i<4;i++){let x=i*176-(j%2?30:120),y=157+j*167;w('ПРЕСС-ЦЕНТР',x,y,15,'#98bac7');r(x-56,y+9,112,1,'#c3dddf80')}
 lamp()
}
function podium(){
 r(0,620,540,340,g(0,620,0,940,'#66352d','#261c22'));r(0,623,540,6,gold)
 for(let j of [-1,1])at(260+j*128,625,1,()=>{r(-6,-149,13,204,k);rr(-24,-168,48,100,21,'#0e131e');for(let i=0;i<8;i++)r(-17,-152+i*7,35,2,'#414456');r(-37,-97,74,54,j<0?'#96232b':'#285989');w(j<0?'24':'СЕТЬ',0,-59,24,'white')},j*.29)
}
function live(raise){
 stage();face(raise?164:270,155,1610,'three',.16)
 if(raise)at(388,412+439*(1-S(u,0,.67)),.85,()=>{p('M-96 719L-103 94L43 93L95 744Z','#1d2a40',k,4);r(-91,63,119,54,'#cecabf');grip(-28,25,1.2);r(-104,-172,211,256,'#a1c2ce62');r(-104,-172,211,14,ice);r(-104,-149,211,3,red);garnet4(0,-116,1.18,.14*sin(t*6),true);thumb(-85,41,.9)},.07)
 podium();rr(39,108,176,38,4,'#a2212e');w('ПРЯМОЙ ЭФИР',126,134,18,'white');w('ХУДОЖЕСТВЕННАЯ ИСТОРИЯ',270,74,15,light)
 for(let j of [.26,.78])glow(530*j,456,682,'#fffbe5'+(Math.abs(u-j)<.028?'92':'00'))
}
function display(key){
 stage();at(260,420,1.4+.21*s,()=>{r(-132,-188,264,371,'#172036');r(-129,-184,258,362,g(-126,-120,143,182,'#a8c7dc','#365371','#294259'));r(-129,-173,258,6,light);r(-129,-156,258,3,red)
 if(!key)garnet4(0,-102,1.43,.12*sin(t*5),true)
 else{dot(-38,-58,42,gold);dot(-38,-58,25,k);r(-46,-32,17,146,gold);r(-37,93,41,17,gold);r(-39,71,30,10,gold);p('M-37 -83Q85 -176 73 -53',null,light,3);rr(19,-57,88,133,12,'#143034');lily(62,4,.78)}
 p('M-120 133L77 -154H96L-99 142ZM-120 -62L-59 -154H-20L-120 9','#e6fbff24');thumb(-115,89,1.21);thumb(117,113,1,-1)},-.13+.21*s)
}
function cabin(pav){
 r(0,0,540,960,'#121928');clip(0,97,540,494,()=>{r(0,91,540,565,g(0,100,0,516,'#33475d','#a1bcc5'))
 for(let j=0;j<19;j++){let x=(j*79+t*204)%1191-180,y=120+(j%5)*42;r(x,y,74,403,'#364558');for(let b=0;b<14;b++)r(x+13+b%2*31,y+21+Math.floor(b/2)*38,16,19,b%6?'#182437':'#ffce90')}})
 p('M0 0H540V134L450 128L539 503V661H0V546H439L358 132H0','#121824')
 rr(86,174,360,658,74,'#302831');if(pav)guest21(c,1,270,415,2.16,T);else face(236,201,1811,'three',.8)
 p('M-20 778Q250 379 576 715V960H0','#17212b','#050f18',12)
 p('M61 741C49 453 500 456 494 737',null,'#0b1016',38)
 grip(118,586,1.18);grip(434,593,1.07,false,-1,0)
 p('M0 0L426 0L0 632M540 20L240 678L344 648L540 291','#87bfd426');glow(62+t*205,328,310,'#fed6926a')
}
function velvet(){
 table();at(263,434,1,()=>{rr(-234,-245,468,466,30,'#39252c');rr(-223,-234,446,443,24,g(-201,-131,231,213,'#15393b','#2f5553','#112329'));for(let j=0;j<9;j++)r(-209,j*47-198,418,4,'#162e36');r(-177,-191,354,2,gold);r(-177,169,354,2,gold)},-.04);glow(206,348,291,'#ffda9f36')
}
function courthouse(){
 r(0,0,540,960,g(0,0,530,550,'#7c503b','#48282a','#8e6241'))
 for(let j=0;j<10;j++){r(71*j,0,6,960,'#27161d');r(71*j+7,0,2,960,'#dfa765')}
 r(0,110,540,104,'#211f26');w('ОБЛАСТНОЙ СУД',270,174,30,gold,'serif')
}
if('clean stairs mirror lipstick caught'.split(' ').includes(n))return mirror4(c,n,t,u,T)
if('cabinet boxes first anna fraud monday sunday'.split(' ').includes(n))return work4(c,n,t,u,T)
if('reflect duck run block cuffs'.split(' ').includes(n))return garage4(c,n,t,u,T)
switch(n){
case 'live':live(false);break
case 'tv':funeral();at(166,396,.48,()=>{r(-11,-11,562,982,k);live(false);for(let i=0;i<960;i+=7)r(0,i,540,2,'#10142766')});guest21(c,1,476-67*s,390,1.61,T);break
case 'show':live(true);break
case 'jewel':case 'key':display(n==='key');break
case 'close':funeral();guest21(c,1,270-76*s,450,1.55,T);for(let i=0;i<32;i++){let y=933*S(u,.32,1)-i*31;r(0,y,540,30,g(0,y,0,y+30,'#57717c','#243342'));r(0,y,540,1,ice)}break
case 'chase':cabin(true);break
case 'tail':raid21(c,'drive',u,T);snow();break
case 'couple':table();at(187,392,1,()=>{portrait(1,0,0,274);r(-137,137,274,49,cream);w('ПАВЕЛ РУДНЕВ',0,169,23,k,'serif')},-.18);at(358,506+381*(1-S(u,0,.43)),.78,()=>{file();thumb(179,146,1,-1)},.12);break
case 'lost':table();at(270,420-87*s,1.24,file);break
case 'market':velvet();for(let j=0;j<6;j++)garnet4(130+j%3*137,246+Math.floor(j/3)*166,1,.06*sin(j+t),j===1);at(271,155+141*s,1,()=>grip(0,0,.95),1.58);break
case 'price':velvet();garnet4(248,274,1.48,.12,true);for(let j=0;j<3;j++)at(234+25*j,578+186*(1-S(u,j*.13,.66)),1,()=>{card(-152,-69,304,134);w('100',-67,22,59,'#886131','serif');for(let b=0;b<18;b++)oval(68,0,43-b,59-b*2,b%2?'#bc8f61':light);w('₽',69,10,39,k)},.22-j*.24);thumb(149,611,1.21);break
case 'press':stage();face(222,165,1902);at(412,470,1,()=>{portrait(3,0,0,181);thumb(74,72,.8,-1)},.11);podium();break
case 'rear':cabin(false);break
case 'arrive':house();r(106,278,330,58,k);w('МАСТЕРСКАЯ',270,317,27,gold);at(247+44*s,623,.92,sedan);snow();break
case 'bank':table();at(266,416,1.04,()=>{card(-220,-267,440,571);r(-206,-251,412,92,'#17403c');lily(-155,-201,.62);w('ЛИЛИЯ    •    0417',41,-194,26,gold);for(let j=0;j<5;j++){let y=-90+j*64;r(-187,y+16,375,1,k);w(['11.01','23.01','04.02','17.02','02.03'][j],-128,y,24,k);w('+ 500 000 ₽',64,y,25,'#32584c');r(-182,y+6,341*S(u,j*.14,j*.14+.24),4,red)}thumb(-192,169,1)},.05-.1*s);break
case 'restore':officeSet(c);face(135,192,1560);rr(219,382,340,285,13,k);clip(232,397,308,242,()=>{at(232,311,.58,()=>mirror4(c,'clean',t,u,T))});r(247,614,245*s,5,teal);lamp();break
case 'search':memory();break
case 'orders':table();for(let j=0;j<5;j++)at(110+j%3*155+(j>2?86:0),307+Math.floor(j/3)*225+761*(1-S(u,j*.134,j*.134+.35)),1,()=>{portrait([3,2,4,5,6][j],0,0,139);r(-68,67,136,37,cream);w(['ВОЛКОВ','ЛИСИЦЫН','ОРЛОВ','БЕЛОВА','КРАВЦОВА'][j],0,91,17,k)},.06*sin(j*3));break
case 'masks':table();porcelain21(c,269,426,2.04+.18*s);break
case 'husband':funeral();guest21(c,1,343,443,1.94,T);face(13,226,1744,'back');glow(112,377,480,'#ff93532e');break
case 'gun':clue23(c,'gun',.6+.37*u,T);at(133,521-74*s,1,()=>portrait(0,0,0,181),-.21);break
case 'court':courthouse();guest21(c,1,276,410,1.91,T);for(let j=-1;j<6;j++)r(j*123-12*s,226,12,735,'#131820');r(0,564,540,104,'#1b141cec');w('ПОЖИЗНЕННО',270,629,39,light,'serif');break
case 'clients':courthouse();for(let j=0;j<4;j++){guest21(c,[2,4,5,6][j],129+268*(j%2),331+240*Math.floor(j/2),1.14,T);if(j===1)r(0,426,540,45,'#412925')}r(0,674,540,296,'#422528');lamp();break
case 'give':table();at(227,225,.68,file,-.09);at(298,738-196*s,1,()=>{card(-129,-112,258,221);garnet4(0,-79,1.14);thumb(-110,65,1);thumb(110,68,1,-1)},.12);break
case 'pair':case 'color':case 'endpair':{
 if(n==='color'&&u<.51){officeSet(c);face(260,143,2390);glow(98,406,334,'#ffcf7150');break}
 let h=n==='pair'?S(u,0,.57):1,d=n==='pair'?0:n==='color'?S(u,.51,.93):1
 velvet();garnet4(161,323,1.29,.12);garnet4(271,323-425*(1-h),1.29,-.06)
 if(n==='pair')at(278,317-425*(1-h)-421*S(u,.62,1),1,()=>{p('M-63 -520H68L47 -41L17 -4L-27 -6L-47 -46Z','#f1bc91',k,3);thumb(-10,-29,.82)},3.14-3.14)
 garnet4(391,323+682*(1-d),1.29,-.07,true)
 if(n==='endpair'){glow(167+206*s,411,157,'#f9b15442');c.globalAlpha=S(u,.55,.81);w('ДЕЛО № 21   •   ЗАКРЫТО',270,598,24,light,'serif')}
 break}
default:throw Error(n)
}
}
