window.direct=function(c,time){
const {at,lens,S,photo,thumb,grip,rect:r,p,g,word:w}=fx20
const a=plan.shots,i=Math.min(a.length-2,a.findLastIndex(q=>q[0]<=time)),[start,name]=a[i],t=time-start,u=t/(a[i+1][0]-start),s=S(u),sin=Math.sin
const ink='#121923',ivory='#f8e8c4',red='#9a302a'
function circle(x,y,z,f,l,b=1){c.beginPath();c.arc(x,y,z,0,7);c.fillStyle=f;c.fill();if(l){c.strokeStyle=l;c.lineWidth=b;c.stroke()}}
function table(){r(0,0,540,960,g(0,0,450,950,'#30232b','#9f6747','#56392f','#211f27'));for(let j=0;j<680;j++)r((j*19%790)-184,j*77%960,45+j*13%170,1.6,j%3?'#ffe29813':'#25192440');for(let y=17;y<960;y+=203)r(0,y,540,4,'#1a142145')}
function lamp(){let h=c.createRadialGradient(270,211,3,270,323,468);h.addColorStop(0,'#ffefc446');h.addColorStop(1,'#ffa84900');r(0,0,540,960,h)}
function paper(stamp=false){
 r(-203,-266,427,562,'#13172178');r(-214,-282,428,548,g(-162,-260,181,209,'#baa583','#f7eacd','#d7c498'))
 w(stamp?'ПОСТАНОВЛЕНИЕ':'ПРОТОКОЛ ОПРОСА',0,-227,26,ink,'serif');r(-184,-207,369,2,ink)
 w(stamp?'Дело № 412 / 2004':'14 октября 2004 года',0,-175,18,ink)
 w(stamp?'Пожар в детском доме «Маяк»':'Серов Антон, 16 лет',0,-122,23,ink,'serif')
 for(let j=0;j<18;j++)if(j<4||j>8)r(-164,-87+j*11,306+(j*7)%29,2,'#51484499')
 if(!stamp){r(-164,-34,330,36,'#e8b644ac');w('В момент возгорания спал.',0,-8,23,ink,'serif')}
 if(stamp){w('Прокуратура города',-18,167,20,ink);return} w('Следователь',-99,163,18,ink)
 p('M-6 155Q75 103 38 181Q-3 234 52 135Q88 76 65 165L94 140L89 163Q112 136 110 151Q145 168 175 138L63 178',null,'#303962',3)
 w('А. В. Крылов',97,209,18,'#303962')
}
function cassette(q=0){
 r(-200,-118,400,240,'#171820');r(-195,-113,390,221,g(-121,-111,33,143,'#322d32','#545257','#242331'))
 for(let j of [-1,1])for(let k of [-1,1]){circle(j*182,k*97,6,'#777578',ink,2);r(j*182-4,k*97,8,1,ink)}
 r(-166,-92,332,152,ivory);r(-166,39,332,16,'#b54630')
 w('А. Серов   /   14.10.04',0,-58,22,'#273658','serif');r(-138,-43,276,74,ink)
 for(let j of [-1,1]){circle(j*91,-6,31,'#68605b');at(j*91,-6,1,()=>{circle(0,0,23,ink,ivory,5);for(let k=0;k<6;k++){r(-3,16,6,9,ivory);c.rotate(Math.PI/3)}},q)}
 r(-46,-27,92,40,'#7c4d38');for(let j=0;j<10;j++)r(-40+j*9,-6,1,12,ivory)
 p('M-122 113L-111 72H111L122 113Z','#454248',ink);for(let x of [-93,-61,61,93])circle(x,91,7,ink)
}
function behindBars(k){
 for(let j=-3;j<5;j++){let x=j*112-77+73*k;r(x+9,0,31,960,'#00000038');r(x,0,26,960,g(x,0,x+26,0,'#0c111a','#51606b','#1d2632','#090e14'))}
}
function chiefCard(){
 officeSet(c);drawCast(c,'chief',322,1973,1720,t);vet(-121,2437,2206,'back')
 at(385-193*s,742-254*s,1.27,()=>{r(-90,-49,180,98,ivory);r(-90,-49,180,13,'#293a54');w('НАЧАЛЬНИК',0,-9,15,ink);w('А. В. Крылов',0,16,17,ink);thumb(68,17,.65,-1)},-.22+.29*s)
}
function monitor(){r(0,0,540,960,g(0,0,0,960,'#17232e','#58696e','#23242a'));for(let j=0;j<26;j++)r(0,44*j,540,2,'#26364188');r(91,42,358,33,'#ebebda');lamp()}
if(i<10)reveal3(c,name,u,t)
else if(i>=38)bike3(c,name,u,t)
else if(i>=12&&i<=22&&name!=='memory')rescue3(c,name,u,t)
else switch(name){
case 'protocol':case 'sign':case 'reopen':{
 let sign=name==='sign',stamp=name==='reopen';table()
 lens(sign?335:270,sign?566:378,sign?1.4+.43*s:1+.16*s,()=>at(270,419,1,()=>{
 paper(stamp);thumb(-182,104,1)
 if(stamp&&u>.31)at(0,-8,1+.18*(1-S(u,.31,.39)),()=>{c.strokeStyle=red;c.lineWidth=4;c.strokeRect(-187,-37,374,72);w('ДЕЛО ВОЗОБНОВЛЕНО',0,9,27,red)},-.15)
 },-.068))
 if(sign&&u>.62){officeSet(c);drawCast(c,'chief',268,2693,2512,t)}break}
case 'memory':{
 if(u<.47)intro20(c,'yard',.31+u,t);else intro20(c,'faces',S(u,.47,.98),t)
 if(u<.065||Math.abs(u-.47)<.039)r(0,0,540,960,'#fffff0b0');break}
case 'tape':{
 if(u<.42){room20(c,'empty',0,t);drawCast(c,'lida',300,1470,1245,t);at(99+107*S(u,0,.42),639-96*S(u,0,.42),.55,()=>{cassette();thumb(-178,67,1.14)},.28-.32*s)}
 else{table();at(272,433,1.08,()=>{cassette();thumb(-162,70,1.13);thumb(161,63,1,-1)},.3-.42*s)}
 break}
case 'bag':{
 r(0,0,540,960,g(0,0,540,0,'#0b1523','#4b5261','#111423'));for(let j=0;j<16;j++)r(j*39,0,6,960,'#14162388')
 p('M83 521Q112 123 252 136Q435 114 471 524',null,'#5e392b',34)
 p('M19 453Q273 357 511 454L535 829L16 810Z','#301f20',ink,5)
 at(274,610-292*s,.83,()=>{cassette();thumb(158,24,1.4,-1,-1.8)},.17-.3*s)
 p('M14 478Q208 593 515 481L535 829L8 838Z',g(0,489,0,843,'#865537','#482a26','#261b20'),ink,4);p('M15 498Q214 612 515 500',null,'#c18b5a',5);r(229,542,72,69,'#a67750');break}
case 'play':{
 table();r(37,166,466,529,'#161e26');r(46,174,448,512,'#515c62')
 at(270,345,1,cassette.bind(null,t*5));for(let j=0;j<6;j++)r(75+j*66,514+(j===2?14:0),59,75,j===2?'#d8b670':'#a0a9ab')
 for(let j=0;j<48;j++)r(84+8*j,653,5,-11-36*Math.abs(sin(j*1.3+t*11)),'#c4f1c6');break}
case 'books':{
 table();for(let j=0;j<4;j++)at(263,518-j*27-48*s,1,()=>{r(-157,-202,314,413,ink);r(-147,-210,300,409,'#415452');r(-123,-208,5,407,'#1d3230');r(-92,-107,226,119,ivory);w('ГЛАВНАЯ КНИГА',21,-64,20,ink);w(String(2001+j),20,-26,27,ink)},.16*j-.35)
 for(let j=0;j<36;j++){let x=17*j-35,y=985-410*s+sin(t*9+j)*39;at(x,y,1,()=>p('M-65 360Q-87 171 0 0Q-15 99 45 148L64 360Z',g(0,0,0,289,'#ffa32b77','#f25616','#801516')),sin(t*5+j)*.17)}
 break}
case 'fire':archive2(c,'burn',u,t);break
case 'act':archive2(c,'eight',u,t);break
case 'card':{
 if(u<.49){
 drawHotel(c,0,'photo',1,{foreground:false})
 drawCast(c,'lida',273,941,746,1.2,'sit');drawHotelEdge(c);chairWear(c)
 if(u>.29)r(0,0,540,960,'rgba(255,250,240,'+(.76*(1-S(u,.29,.45)))+')')
 }else chiefCard()
 break}
case 'deal':{
 drawHotel(c,t,'wide',1);drawCast(c,'lida',362,1048,812,t,'fear')
 at(145+58*s,716-306*S(u,0,.45),1,()=>{
 r(-132,-246,264,518,ink);r(-124,-232,248,481,'#263946');w('А. В. Крылов',0,-179,23,ivory)
 for(let j=0;j<2;j++)if(u>.23+j*.33){r(-105,-129+123*j,211,99,j?'#386764':'#475465');w(j?'Кассета в «Маяке».':'Цена?',0,-75+123*j,19,'#ffffff')}
 thumb(-112,84,1)},-.2+.15*s);break}
case 'record':{
 ruin2(c,t);at(270,400,1,()=>{r(-228,-153,456,304,ink);c.save();c.beginPath();c.rect(-211,-137,422,274);c.clip();at(-238,-690,1.59,()=>rescue3(c,'knees',.37,t));c.restore();circle(-182,-104,9,'#ed4333');w('REC',-142,-99,16,'white');thumb(-190,72,1);thumb(197,73,1,-1)},.043*sin(4*t));break}
case 'aim':rescue3(c,'gun',u,t);break
case 'question':case 'answer':{
 monitor();const q=name==='question'
 drawCast(c,'anton',q?350:259,q?1545:2690,q?1290:2470,t,'custody')
 if(q){r(0,588,540,361,'#44312d');vet(-4,2183,1992,'back');at(337,693-24*s,.53,()=>caseLetter(c,0,0,400),.08,.28)}
 else if(u>.55){intro20(c,'lab',S(u,.55,1),t);r(0,0,540,960,'#231b2660')}
 break}
case 'arrest':{
 station(c);drawCast(c,'lida',148,892,608,t,'fear');drawCast(c,'chief',395,914,706,t)
 r(0,0,540,960,sin(t*10)>0?'#274cc22e':'#de35352c');behindBars(s);break}
case 'sentence':{
 monitor();drawCast(c,'anton',272,2181,1986,t,'custody');behindBars(s);r(0,516,540,81,'#101623ed');w('ПОЖИЗНЕННО',270,570,36,ivory,'serif');break}
default:throw Error(name)
}
if(name==='tape'){w('ЗА ПОЛГОДА ДО ЭТОГО',270,110,21,ivory)} if(time<3.4){c.shadowBlur=7;c.shadowColor=ink;w('ХУДОЖЕСТВЕННАЯ ИСТОРИЯ',270,50,15,'#fff')}
if(name==='driver'){c.shadowBlur=8;c.shadowColor=ink;w('ФОТОГРАФ',270,99,42,ivory,'serif');w('СЕРИЯ 3   /   ПОСЛЕДНИЙ СНИМОК',270,134,16)}
}
