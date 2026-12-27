(()=>{
let c;const ink='#141b28',gold='#f4cf85',red='#a51e25',paper='#ead8b7',pi=Math.PI,{sin,cos}=Math
function at(x,y,z,fn,r=0){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);fn();c.restore()}
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(x,y,w,h,f,l,d=1.4){c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);c.fillStyle=f;c.fill();if(l){c.strokeStyle=l;c.lineWidth=d;c.stroke()}}
function p(a,f,l=ink,w=1.6){let o=new Path2D(a);if(f){c.fillStyle=f;c.fill(o)}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(o)}}
function grad(y,h,...cols){let g=c.createLinearGradient(0,y,0,y+h);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,g)}
function text(s,x,y,h,f=ink,align='center',face='Arial',max=500){c.textAlign=align;c.font='bold '+h+'px '+face;c.fillStyle=f;c.fillText(s,x,y,max)}
function E(x,a=0,b=1){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
function mark(x,y,w,h,u=1,col=red,l=4){c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.ellipse(x,y,w,h,-.12,-1.4,-1.4+u*pi*2.12);c.stroke()}
function house(mono,t){
 rect(-200,-500,990,1120,mono?'#b6b3ae':grad(-210,500,'#132537','#6e8ca2'))
 rect(-50,-164,580,433,mono?'#81807f':grad(-124,390,'#344862','#637488','#314051'))
 for(let j=0;j<7;j++){
 let y=204-58*j;rect(-50,y-9,600,1.2,'#10152388')
 for(let i=-1;i<9;i++){
 let x=i*62+34;rect(x-10,y-8,1,58,'#10152362')
 if(!j&&i===6){rect(x-3,y-6,48,66,ink);rect(x+2,y,38,58,'#47494a');rect(x+7,y+9,13,18,'#151820');rect(x-7,y-10,54,6,'#b5ac95');continue}
 let on=(i+3*j)%4===0||(!j&&[1,5].includes(i))
 rect(x-2,y-2,41,38,mono?'#beb9b2':'#8797a3')
 rect(x,y,37,34,on?(mono?'#dedbd5':grad(y,34,'#ffe5ac','#ba7743')):(mono?'#353637':'#172737'))
 if(on){p('M'+x+' '+y+'h13l-8 34h-5Z','#15172455',null);if(!mono)glow(x+17,y+15,49,'#ffb95839')}
 rect(x+13,y,2,34,'#888b87');rect(x,y+9,36,1,'#909091');rect(x-4,y+35,44,3,'#b1aaa1')
 if(j&&(i+1)%3===0){rect(x-5,y+24,48,21,mono?'#525150':'#334659');for(let k=0;k<9;k++)rect(x-4+5*k,y+24,.8,21,ink)}
 }}
 rect(383,211,22,21,ink);text('17',394,227,15,'#fff')
 rect(-200,267,990,470,mono?'#75736e':grad(267,128,'#61717b','#223447','#152332'))
 for(let i=0;i<138;i++)rect(i*73%638-70,269+i*29%150,6+i%45,1,'#dad4c033')
 for(let [x,k] of [[11,1],[465,-1]])at(x,280,k===1?1:.9,()=>{c.scale(k,1);p('M-9 10L-2 -92L-27 -168L-5 -128L2 -201L4 -97L44 -158L7 -79L4 15Z','#131e28',null);p('M3 -77L53 -140L78 -156M26 -109L24 -154L13 -181M-10 -118L-33 -168M1 -167L28 -210M2 -54L-45 -95',null,'#1b232a',2)})
}
let cache={}
function layer(id,fn,w=540,h=960){
 let parent=c
 if(!cache[id]){let b=document.createElement('canvas');b.width=w*2;b.height=h*2;c=b.getContext('2d');c.scale(2,2);c.lineJoin=c.lineCap='round';fn();cache[id]=b;c=parent}
 c.drawImage(cache[id],0,0,w,h)
}
window.print17=(ctx,x,y,w,who=0,a=0)=>{
 const old=c;c=ctx;at(x,y,w/480,()=>{
 rect(-235,-174,480,360,'#080e1c80');rect(-240,-180,480,360,grad(-180,360,'#f7f2e7','#d4c7b1'))
 c.translate(-240,-180);c.save();c.beginPath();c.rect(13,13,454,331);c.clip()
 layer('bw',()=>house(true,0),480,360)
 rect(0,0,480,360,'#452a1520')
 c.restore()
 for(let i of (who===3?[1,3,5]:who===1?[1]:who===2?[3]:[]))mark([0,114,0,238,0,362][i],220,31,28,1,'#b41921',5)
 },a);c=old
}
function city(t,u,shot){
 let z=shot==='home'?1.29:shot==='windows'?1.1+.11*u:1.03+.13*E(u)
 at(270,475,z,()=>{
 c.translate(-380+(shot==='home'?-65+u*72:0),-462)
 layer('building',()=>{c.translate(140,274);house(false,t)},760,760)
 })
 if(shot==='windows'){
 for(let [j,x] of [114,238,362].entries())mark(270+(x-240)*z,475+32*z,37,34,E(u,.08+j*.19,.25+j*.19),'#ff5851',4)
 }else{
 let x=shot==='night'?64:451
 rect(x,201,8,508,ink);p('M'+x+' 220q0 -42 61 -42h24',null,ink,8);rect(x+52,174,53,12,'#ffebad');glow(x+77,186,134,'#ffd283a5')
 p('M'+(x+53)+' 185l-154 488h370l-163 -488Z',grad(185,490,'#ffd86b36','#ffce5300'),null)
 }
 if(shot==='night'||shot==='police'){
 let a=.5+.48*sin(t*11)
 at(118,671,1,()=>{
 p('M-200 -9L-136 -87Q-119 -104 -42 -100H61Q92 -99 146 -35L220 -19L238 39L-200 39Z',grad(-90,112,'#b5c5ce','#445561'),ink,3)
 p('M-39 -89L62 -89Q85 -85 128 -34H-40Z',ink);rect(-149,-72,82,45,ink);rect(-180,1,381,20,'#21457c');text('ПОЛИЦИЯ',21,17,18,'#e6e0d7')
 for(let x of [-105,158]){oval(x,35,39,39,ink);oval(x,35,23,23,'#677386');oval(x,35,11,11,'#2a3542')}
 rect(-41,-113,94,14,ink);rect(-39,-111,43,11,'#79c3ff');rect(9,-111,42,11,'#fd4738')
 })
 c.save();c.globalAlpha=a;glow(105,565,253,'#128dffed');glow(170,861,248,'#008aff94');c.globalAlpha=1-a;glow(158,567,217,'#ff3025df');c.restore()
 at(229,864,1,()=>{rect(-330,-20,730,40,'#d7a644');for(let i=-2;i<4;i++)text('ПОЛИЦИЯ •',i*138,8,22,ink)},-.098)
 }
 for(let i=0;i<215;i++){let x=(i*127-t*111%612+620)%612-25,y=(i*71+t*(580+i%6*70))%970;p('M'+x+' '+y+'l-3 16',null,'#cee6fa55',1)}
 if(shot==='night'){rect(0,70,540,168,grad(70,168,'#06132100','#061321a6','#06132100'));text('ХУДОЖЕСТВЕННАЯ ИСТОРИЯ',270,104,15,'#f9eace');text('СЛЕПОЙ ДВОР',270,173,48,'#fff4d6','center','Georgia');text('01   /   ОН ВЕРНУЛСЯ',270,207,21,gold)}
}
function wood(){
 layer('wood',()=>{rect(0,0,540,960,grad(0,960,'#271e24','#985b38','#452d2b'));for(let j=0;j<1610;j++)rect((j*79)%840-302,j*.6,74+j%296,1,j%2?'#f4c59023':'#1a0c1729');for(let j=0;j<8;j++)rect(0,j*141+30,540,3,'#29191b');glow(117,280,486,'#ffcc8265')})
}
function face(kind,x,y,h,t){
 at(x,y,h/200,()=>{
 let lady=kind==='vera'||kind==='lena',young=kind==='lena',grey=kind==='zuev'||kind==='vera',hair=grey?'#acaaa0':young?'#773725':'#44322a',skin=young?'#f4ba94':'#cc8966'
 if(lady)oval(0,110,83,109,hair,ink)
 if(kind==='vera')oval(34,25,41,30,hair,ink)
 p('M-101 267L-94 222L-34 190L-28 149H25L33 190L94 222L104 267Z',skin)
 p('M-105 274L-98 221L-37 187L0 215L37 187L98 221L105 274Z',kind==='vera'?'#2c435b':kind==='lena'?'#6d2834':'#644437')
 p('M-40 184L0 215L-27 240L-61 206ZM40 184L0 215L22 240L59 206Z',paper)
 for(let x of [-69,69])oval(x,109,11,21,skin,ink)
 p('M-67 103Q-80 15 0 16Q78 17 66 113L55 158L20 193Q0 204 -21 193L-56 160Z',grad(25,177,'#bd795a',skin,'#e3a07b','#a46a51'),ink,2.5)
 p('M21 33L56 77L47 119L23 139L47 142L16 192L57 158L68 89L55 34Z','#6f392c77',null)
 p(young?'M-69 128Q-102 12 -19 5Q85 -15 68 127L55 83L9 38Q-11 74 -60 88Z':grey?'M-66 112Q-92 7 -17 10Q73 -6 67 107L51 52Q-7 25 -54 60Z':'M-63 104Q-94 3 -10 5L-20 0Q76 -7 69 110L55 47L21 57L29 42L-54 62Z',hair)
 for(let j=0;j<6;j++)p('M-65 '+(75-j*5)+'Q-40 '+(32-j*6)+' 38 '+(31-j*4),null,'#f6d4a454',1.6)
 for(let j of [-1,1])at(30*j,102,1,()=>{
 p('M-20 0Q0 -17 19 -1Q-1 11 -20 0','#f2e1cd',ink,1.5);oval(0,-2,7,7,'#526254',ink);oval(0,-1,3,4,ink);oval(-2,-4,1.6,1.6,'white')
 p('M-22 -13Q-2 -26 19 -16L21 -20Q0 -31 -22 -19Z',grey?'#615456':hair,ink,1)
 if(kind==='zuev'){p('M-25 123L-35 140L-31 155M30 124L36 151M-14 179L15 179',null,'#845033',1.6);oval(46,120,3,3,'#733e35')};if(!young)p('M-14 10Q0 17 18 8M-16 25L-26 43',null,'#834c40',1)
 if(kind==='vera')oval(0,1,26,20,'#668bb534',ink,2.4)
 })
 if(kind==='vera')rect(-5,101,10,2,ink)
 p('M-2 103L-10 134L2 139L10 135',null,'#703a30',2);p('M-23 156Q-5 151 0 154L22 155Q3 167 -23 156',lady?'#973f43':'#8d5341','#603333',1)
 if(kind==='rudin')p('M-36 157Q-18 134 0 143Q23 135 36 158Q16 148 1 151Q-12 146 -36 157',hair)
 if(kind==='zuev'){p('M-25 123L-35 140L-31 155M30 124L36 151M-14 179L15 179',null,'#845033',1.6);oval(46,120,3,3,'#733e35')};if(!young)p('M-29 67Q0 63 28 68M-21 72Q1 69 21 72M-33 124L-44 148',null,'#955843',1)
 })
}
function portrait(kind,x,y,z,t,a=0){
 const names={lena:'ЛЕНА МОРОЗОВА',vera:'ВЕРА ПАВЛОВНА',rudin:'Н. РУДИН',zuev:'Б. ЗУЕВ',boy:'М. КОРНЕВ'}
 at(x,y,z,()=>{
 rect(-111,-142,238,322,'#0f101983');rect(-119,-151,238,322,paper)
 c.save();c.beginPath();c.rect(-107,-139,214,256);c.clip()
 rect(-107,-139,214,256,grad(-139,256,'#445769','#adb6b3'))
 if(kind==='boy'){rect(-70,25,140,85,'#b57657');oval(0,128,111,64,'#863c29');maxim(c,0,-129,207,true)}
 else face(kind,0,-130,200,t)
 for(let i=-139;i<116;i+=3)rect(-107,i,214,.8,'#25191021')
 c.restore();text(names[kind],0,150,21,ink,'center','Georgia',207);oval(0,-142,8,8,red,ink);oval(-2,-145,2,2,paper)
 },a)
}
function folder(x,y,z,t,a){
 at(x,y,z,()=>{
 rect(-173,-232,371,496,'#14162766');rect(-188,-249,372,500,grad(-245,480,'#cba06e','#956134'))
 rect(-175,-245,4,493,'#613e2a');rect(173,-187,42,89,red);text('17',194,-136,20,paper)
 rect(-148,-165,301,214,paper);rect(-132,-150,267,2,ink);text('УГОЛОВНОЕ ДЕЛО',0,-106,24);text('№  214 / 04',0,-52,36,red);rect(-130,-25,267,2,ink);text('ДВОР ДОМА № 17',0,10,21)
 text('06.11.2004',0,174,24,ink,'center','monospace')
 },a)
}
function evidence(s,u,t){
 wood()
 if(s==='first'||s==='window'){
 folder(91,505,.99,t,-.12)
 let v=E(u),z=s==='first'?1+.19*v:1.65+.47*v
 at(270,440,z,()=>{
 print17(c,s==='first'?0:121,s==='first'?44-69*v:-28,422,1,-.093+.057*v)
 })
 }else if(['vera','rudin','lena','pair'].includes(s)){
 folder(247,466,1.24,t,-.12)
 if(s==='pair'){
 portrait('lena',199-78*E(u,0,.52),386,1.09,t,-.085)
 portrait('boy',684-298*E(u,0,.55),460,1.12,t,.097)
 p('M187 566L197 552L211 567L228 546L246 562L264 547',null,red,5)
 }else{
 print17(c,409,367,330,0,.16)
 portrait(s,267,420+51*(1-E(u)),1.48+.09*E(u),t,-.04)
 if(s==='lena')text('1988 – 2004',269,675,23,'white')
 }
 }else if(s==='compare'){
 print17(c,246,290,392,1,-.052);print17(c,289,891-303*E(u,0,.47),387,2,.027)
 }else if(s==='pins'){
 rect(15,125,510,558,'#44291e');rect(24,132,492,538,'#996444')
 for(let j=0;j<460;j++)rect(25+j*173%486,132+j*57%532,4,2,'#211e2652')
 print17(c,270,270,283,0,0)
 for(let i=0;i<3;i++){
 let x=110+159*i;p('M'+x+' 404L'+(195+i*74)+' 295',null,'#922023',3)
 portrait(['vera','rudin','zuev'][i],x,497,.64,t,.045*(i-1))
 let v=E(u,.25+i*.15,.46+i*.15)
 if(i<2&&v>0)p('M'+(x-55)+' 428l'+110*v+' '+124*v+'M'+(x+55)+' 428l'+(-110*v)+' '+124*v,null,'#b21e22',8)
 if(i===2&&u>.72)mark(x,484,65,70,E(u,.72,1))
 }
 }else if(s==='sheets'){
 for(let j=0;j<2;j++)at(260+(j?1:-1)*9,j?493+426*(1-E(u,0,.45)):204,1,()=>{
 rect(-210,-105,430,279,'#30231e88');rect(-215,-110,430,280,paper)
 text('ПРОТОКОЛ  ДОПРОСА',0,-71,21,ink,'center','Georgia')
 text(j?'РУДИН НИКОЛАЙ':'ЛЕБЕДЕВА ВЕРА',0,-18,29,ink)
 rect(-154,-7,308*E(u,.22+j*.37,.43+j*.37),4,red)
 text('Я вышел'+(j?'':'а')+' в корридор…',-177,37,20,ink,'left','monospace')
 text('…из кухонного окна…',-177,66,20,ink,'left','monospace')
 text('08.11.04        В. Громов',-177,124,20,ink,'left','monospace')
 },j?.046:-.048)
 }else if(s==='calendar'||s==='dates'){
 let old=s==='calendar'
 at(270,403,1+.086*E(u),()=>{
 rect(-213,-256,426,530,'#362524');rect(-219,-266,428,527,paper);rect(-219,-266,428,94,red)
 text('НОЯБРЬ  '+(old?'2004':'2016'),-4,-205,39,paper)
 for(let j=0;j<7;j++)text('ПН ВТ СР ЧТ ПТ СБ ВС'.split(' ')[j],-177+j*57,-125,21,j>4?red:ink)
 for(let j=0;j<30;j++){let k=j+(old?0:1),x=-177+k%7*57,y=-60+Math.floor(k/7)*63;text(j+1,x,y,28,k%7>4?red:ink)
 if((old&&j===5)||(!old&&[7,9].includes(j)))mark(x,y-10,25,26,E(u,j===9?.42:.03,j===9?.79:.36),red,3)}
 for(let j=0;j<12;j++)oval(-198+j*35,-262,5,12,'#b2ada0',ink)
 },-.045)
 }
}
function phone(s,u,t){
 let v=E(u),answer=s==='release',who=s==='call'?'Виктор Громов':'Борис Зуев'
 if(s==='retry'){hall(c,'door',1,t);rect(0,0,540,960,'#0d182766')}else{wood();print17(c,20,211,330,0,-.21)}
 at(265,449+54*(1-v),.94+.05*v,()=>{
 oval(14,112,188,220,'#15152066')
 c.beginPath();c.roundRect(-166,-320,332,618,36);c.fillStyle='#0a121d';c.fill();c.lineWidth=5;c.strokeStyle='#74777a';c.stroke()
 rect(-151,-278,302,517,grad(-278,520,'#35516c','#172433'));rect(-33,-302,67,5,'#5b6371')
 text('13 НОЯБРЯ',-128,-246,15,paper,'left');text(s==='call'?'18:04':answer?'18:39':s==='retry'?'18:43':'18:40',128,-246,16,paper,'right')
 oval(0,268,18,18,ink,'#586673')
 if(answer){
 text('ДЕЖУРНАЯ ЧАСТЬ',0,-185,22,paper)
 at(0,110*(1-E(u,0,.21)),1,()=>{
 rect(-136,-128,272,264,'#e2e6d9');text('КОРНЕВ',0,-75,32);text('Максим',0,-41,22);rect(-111,-21,222,2,'#8a928f')
 text('ОСВОБОЖДЁН',0,24,24,red);text('08.11.2016',0,81,37)
 if(u>.56)mark(0,66,118,37,E(u,.56,.78),red,3)
 })
 }else{
 for(let i=0;i<3;i++){let a=(t+i*.4)%1.2;c.save();c.globalAlpha=1-a/1.2;oval(0,-118,72+a*32,72+a*32,'#00000000','#8ecee9',1.5);c.restore()}
 c.save();c.beginPath();c.arc(0,-118,72,0,pi*2);c.clip();rect(-80,-200,160,160,'#94a9ab')
 if(s==='call')viktor(c,0,-183,145);else face('zuev',0,-187,146,t)
 c.restore()
 text(who,0,22,30,'white');text('Вызов' + '.'.repeat(1+Math.floor(t*3)%3),0,59,20,'#a8cada')
 oval(0,162,41,41,'#cc4140')
 p('M-24 168Q-19 145 18 156L25 169L12 172L8 164L-10 164L-13 173Z','white',null)
 }
 for(let i=0;i<4;i++)at(-154,49+i*45,1,()=>{p('M-57 21Q-52 -17 -20 -19L7 -19Q25 -17 21 5Q19 18 -8 19Z',grad(-19,38,'#edb789','#955744'));oval(6,-2,10,12,'#e9ae8c','#8f5543')})
 p('M-200 178L-167 242Q-147 306 -64 294L39 300Q80 308 106 269L128 144L120 92Q122 44 157 60L178 147L188 256L147 347L154 562H-147L-119 367Z',grad(76,275,'#e4a376','#774136'))
 p('M124 102L124 76Q133 54 154 67L159 98Z','#f3c39b','#994f38')
 p('M-148 369L159 349L180 560H-164Z','#273243')
 },.09-.115*v)
}
function car(t,u,reverse){
 rect(0,0,540,960,grad(0,880,'#0d172b','#497388','#1e3040'))
 for(let i=0;i<13;i++){
 let x=i*48-40-27*u,y=128+i*83%132
 rect(x,y,53,304,'#233149')
 for(let j=0;j<3;j++)for(let k=0;k<12;k++)rect(x+6+j*15,y+13+k*21,9,13,(j+k*i)%5===2?'#ebb96f':'#101c31')
 }
 p('M-400 851L243 403L299 403L981 851Z',grad(400,400,'#344658','#0c1624'))
 for(let i=0;i<12;i++){
 let d=((t*1.14+i)%12)**2*3
 for(let j of [-1,1]){
 let x=270+j*(41+d*1.08)
 rect(x,407-.55*d,2+d*.018,1.38*d,'#121d28');glow(x,407-.55*d,10+d*.2,'#ffce86c4')
 rect(x-2,400+.87*d,5,d*.4,'#f7bd692f')
 }
 rect(268,410+d,2+d*.026,4+d*.19,'#c2c9b6')
 }
 for(let i=0;i<105;i++)oval(i*77%536,159+(i*127+t*24)%468,1+i%3,3+i%4,'#9fc6d540')
 p('M-50 102L250 134L580 98V-60H-50ZM-12 615Q274 575 560 615V990H-12Z','#101622')
 at(48,607,1,()=>{rect(-3,-395,8,398,'#12161a');rect(-7,-497,15,361,'#080f18')},.09+1.34*(.5-.5*cos(t*6)))
 if(reverse)glow(388,525,268,'#497aff55')
 at(201,756,1,()=>{oval(0,0,192,162,'#00000000','#060b12',29);for(let x of [-69,69]){oval(x,-34,57,57,'#142135','#94b0b4',3);for(let i=0;i<15;i++)at(x,-34,1,()=>rect(0,-52,2,7,gold),i*.34-2.4);p('M'+x+' -33l'+(17+sin(t*4)*3)+' -33',null,'#ff513e',3)}})
 rect(194,60,299,109,ink);rect(203,69,281,91,'#526579')
 c.save();c.beginPath();c.rect(204,70,279,89);c.clip();head(c,336,-40+2*sin(t*4),316,'front',{gazeX:.3*sin(t*3),stress:.77,cool:.51});c.restore()
}
window.direct=(ctx,t)=>{
 c=ctx;let shots=window.plan.shots,i=Math.min(shots.length-2,shots.findLastIndex(q=>q[0]<=t))
 let [start,s]=shots[i],u=(t-start)/(shots[i+1][0]-start)
 if(['night','home','windows','police'].includes(s))city(t,u,s)
 else if(['drive','drive2'].includes(s))car(t,u,s==='drive2')
 else if(['kitchen','cups','garage','wiper','boiler','jacket'].includes(s))crimes(c,s,u,t)
 else if(['mentor','son','scar','exit','ask'].includes(s))visit(c,s,u,t)
 else if(['door','ring','dark','man','hands','recognize','behind','floor','final'].includes(s))hall(c,s,u,t)
 else if(['retry','call','dialing','release'].includes(s))phone(s,u,t)
 else if(s==='zuev'){wood();portrait(s,270,391,1.5+.17*u,t,.09-.1*u)}
 else if(s==='archive'){wood();for(let j=0;j<3;j++)folder(180+j*69,362+28*j+(j===2?456*(1-E(u,0,.66)):0),1.02,t,j*.16-.22)}
 else if(s==='doubt'){wood();suit(c,239,647,2.4);head(c,263,174,482,'front',{tilt:.03-.097*u,gazeY:E(u),stress:.76,blink:Math.max(0,1-16*Math.abs(t-72.4))});glow(90,418,235,'#ffb95738')}
 else evidence(s,u,t)
}
})();


