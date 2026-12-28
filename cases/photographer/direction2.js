window.direct=function(c,time){
const {at,lens,S,photo,thumb,grip,rect:r,p,g,word:w}=fx20
let a=plan.shots,i=Math.min(a.length-2,a.findLastIndex(q=>q[0]<=time)),[start,name]=a[i],t=time-start,u=t/(a[i+1][0]-start),s=S(u),sin=Math.sin
const blink=Math.max(0,1-Math.abs(t-.81)*13),ink='#111b28',milk='#f4e7c8'
function face(x,y,h,opts={}){suit(c,x,y+h*.95,h/180);head(c,x,y,h,'three',{blink,stress:.55,gazeY:.81,gazeX:.6*sin(t*2.6),tilt:.08*sin(t*2),...opts})}
function portrait(j,x,y,k,rot=0){at(x,y,k,()=>{r(-66,-82,132,173,milk);c.beginPath();c.rect(-60,-76,120,152);c.clip();intro20(c,'portrait',j,t)},rot)}
function desk(){
 r(0,0,540,960,g(0,0,540,960,'#533627','#ae744f','#392528'))
 for(let i=0;i<400;i++)r(i*79%631-120,i*157%960,32+i*101%195,i%3+.2,i%2?'#ffd1961d':'#28171921')
 for(let i=0;i<5;i++)r(0,i*230+71,540,4,'#201b1ab6')
}
function clipping(){
 p('M-215 -245L-28 -252L12 -244L209 -250L216 117L210 137L215 251L34 245L2 237L-5 247L-218 256Z',g(-200,-250,180,210,'#bfa782','#faedc6','#beac8f'),'#342829',2)
 w('ГОРОДСКОЙ ВЕСТНИК',0,-197,30,ink,'serif');r(-194,-185,388,3,ink)
 w('«МАЯК» ОТКРЫЛ ДВЕРИ',0,-140,28,'#7d322b','serif')
 r(-190,-117,380,241,'#b2b0a4')
 for(let j=0;j<9;j++){r(-190+j*44,-117,42,241,'#bdb5a2');r(-187+j*44,-111,36,215,'#ada794')}
 r(-61,-103,122,226,'#e4dcca');r(-57,-98,114,216,'#585656');r(-7,-94,9,211,'#25242a')
 r(-48,-81,93,36,'#343232');w('МАЯК',-1,-56,18,milk)
 for(let [id,x] of [[0,-100],[7,100]]){
   c.save();c.beginPath();c.rect(-187,-116,374,236);c.clip()
   at(x,0,1,()=>{
     c.save();c.beginPath();c.clip(new Path2D('M-52 0Q-46 -62 -18 -69Q12 -78 40 -53L54 -8L46 46L85 78L89 128L-83 126L-80 61L-49 40Z'))
     at(0,-21,1.33,()=>intro20(c,'portrait',id,t));c.restore()
     p('M-81 121L-77 55L-29 36L0 64L24 35L75 55L82 121Z',g(-75,0,67,0,'#28282a','#5a5956','#29272b'),ink)
     p('M-18 37L0 68L20 35L1 113Z',milk)
     p('M-31 39L-44 60L-24 62L-37 72L0 114L-28 51M32 40L43 63L26 64L36 72L0 115Z','#777268')
   });c.restore()
 }
 p('M-159 107L-53 53L-20 83L-69 119L-163 119M138 104L57 62L39 91L72 118H147','#4b4845',ink,2);grip(6,55,.35,false,1,-.32);grip(2,84,.32,false,-1,.3)
 c.beginPath();c.arc(3,63,16,0,7);c.strokeStyle='#eed3a4';c.lineWidth=5;c.stroke();r(0,78,6,33,'#f5d9a1');r(3,99,12,9,'#f5d9a1')
 w('В. Орлов                  Н. Зимина',0,151,18,ink,'serif')
 for(let j=0;j<10;j++)for(let h=0;h<3;h++)r(-189+h*130,169+j*6,106+(j*7+h*5)%17,2,'#43342eba')
 r(-4,-241,5,477,'#5b372c27')
}
function mobile(x,y,k,fn,rot=0){
 at(x,y,k,()=>{
 p('M-152 -248Q-152 -276 -123 -276H123Q152 -276 152 -248V248Q152 276 123 276H-123Q-152 276 -152 248Z','#10151d','#76818a',4)
 r(-24,-264,48,4,'#757882');r(-139,-245,278,483,'#1e3140')
 c.save();c.beginPath();c.rect(-139,-245,278,483);c.clip();fn();c.restore()
 thumb(-124,93,1.03);if(name==='video')thumb(133,137,.92,-1)
 },rot)
}
function paper(x,y,k,flip=1){
 at(x,y,k,()=>{
 c.save();c.scale(Math.max(.01,Math.abs(flip)),1)
 r(-178,-232,356,464,milk)
 if(flip>0){
 c.save();c.beginPath();c.rect(-165,-219,330,420);c.clip()
 r(-165,-219,330,420,'#40505c')
 for(let j=0;j<16;j++)r(-165,j*23-208,330,8,'#7c8992')
 drawCast(c,'chief',0,1410,1590,.5)
 c.restore()
 }else{at(0,0,1,()=>{c.transform(1,0,-.19,1,0,0);w('Остался',0,-12,51,'#452025','serif');w('последний',0,52,49,'#452025','serif');p('M-129 78Q0 55 140 69L66 73L-129 78','#762f33')},-.09)}
 c.restore();thumb(-154*Math.abs(flip)-7,108,.89);thumb(154*Math.abs(flip)+7,123,.89,-1)
 },-.06+.035*sin(t*2))
}
if(name==='walk'&&u<.41)room20(c,'guards',u/.41,t);else if(name==='dust'&&u>.62)lens(270,493,1.85+.41*S(u,.62,.99),()=>timer2(c,name,u,t));else if(i<10)timer2(c,name,name==='walk'?(u-.41)/.59:u,t)
else if('wake stacks burn six find missing unfold names eight list'.split(' ').includes(name))archive2(c,name,u,t)
else if('drive gate hall canteen group hole ring'.split(' ').includes(name))orphan2(c,name,u,t)
else switch(name){
case 'leave':if(u<.61)room20(c,'guards',u/.61,t);else{station(c);walk20(c,100+(u-.61)*760,879,716,(u-.61)*760/459*6.283)}break
case 'desk':{
 officeSet(c);face(275,150,322);officeSet(c,true)
 at(250,715-195*S(u,.03,.64),1,()=>{for(let j=0;j<4;j++)portrait([3,2,0,7][j],j*29-46,0,1.64,(j-2)*.21);thumb(-111,82,1.1);thumb(139,74,1,-1)},.09*sin(5*t));break}
case 'spill':{
 desk();let z=S(u,.17,.93)
 at(277+42*sin(t*12)*(1-z),186+334*z,.73,clipping,.48-z*.77)
 at(254-321*z,191-134*z,1,()=>{portrait(0,0,0,2,.2);portrait(7,97,5,2,-.16);thumb(182,82,1.45,-1,-.09)},.18*sin(t*13));break}
case 'keys':case 'may':{
 desk();let m=name==='may',z=m?1:s
 lens(m?351-171*S(u,0,.65):270+81*z,413-14*z,1+z*.62,()=>{at(270,401,1,clipping,-.037);thumb(462,575,1.3,-1)})
 if(m&&u>.66){officeSet(c);face(222,143,454,{gazeY:.86-1.3*S(u,.68,.84),stress:.97})}break}
case 'corpse':{
 r(0,0,540,960,g(0,0,90,913,'#101827','#40576e','#181b29'))
 for(let j=0;j<13;j++){r(39*j,0,13,659,'#101b2c');r(39*j+4,0,2,600,'#425060')}
 at(270-73*s,495,.99,()=>{
 p('M-383 76L-326 -152Q-305 -234 -227 -240L196 -240Q241 -229 324 -35L430 5L430 274H-388Z','#263949',ink,7)
 p('M-308 -57L-264 -202L-31 -208L-18 -54Z M2 -205L174 -205L260 -58L8 -56Z','#0c1520','#738b95',6)
 p('M-297 -62Q-269 -142 -202 -119L-117 -108Q-83 -100 -63 -61Z','#6e7078');p('M-206 -118L-186 -64L-137 -63','#494d57')
 r(-301,1,57,9,'#94a5ad');r(-317,100,696,9,'#111c26')
 for(let x of [-224,232]){c.beginPath();c.arc(x,259,91,0,7);c.fillStyle='#0d1220';c.fill();c.beginPath();c.arc(x,259,48,0,7);c.fillStyle='#475361';c.fill()}
 })
 vet(59+166*s,1278,1146,'back')
 r(0,0,540,960,sin(13*t)>0?'#5277ff39':'#ff394334')
 at(217,637,1,()=>{r(-380,0,800,49,'#deb24a');w('ПОЛИЦИЯ      ПОЛИЦИЯ      ПОЛИЦИЯ',40,35,32,ink)},-.15)
 break}
case 'request':case 'text':{
 officeSet(c);let req=name==='request'
 mobile(274,454+225*(1-S(u,0,.28)),1.14,()=>{
 r(-140,-245,280,78,'#385762');w(req?'Редакция':'Лида',0,-196,23)
 let lines=req?['Пришлите все','снимки «Маяка»','до пожара.']:['Еду в «Маяк».']
 let z=S(u,.21,.6)
 at(8,-90+239*(1-z),1,()=>{r(-106,-29,226,lines.length*31+19,'#466e72');lines.forEach((l,j)=>w(l,7,j*31,21,'#fcf5db'));if(u>.7)w('Прочитано',61,lines.length*31+13,15,'#a2dfcc')})
 for(let j=0;j<3;j++)for(let h=0;h<10;h++){r(-135+27*h,116+37*j,23,31,'#4a5d6b');w('ЙЦУКЕНГШЩЗФЫВАПРОЛДЖЯЧСМИТЬБЮ.'[j*10+h],-123+27*h,137+37*j,14)}
 },-.08+.05*s);thumb(381-98*S(u,.12,.35)+158*S(u,.46,.81),615-59*sin(Math.PI*u),1.28,-1);break}
case 'pickup':{
 room20(c,'empty',u,t);r(0,0,540,960,'#12263855');drawCast(c,'lida',317,812,517,t,'fear');drawCast(c,'chief',174,867,655,t);lens(190,309,1.3+1.21*s,()=>{room20(c,'empty',u,t);drawCast(c,'lida',317,812,517,t,'fear');drawCast(c,'chief',174,867,655,t)})
 for(let j=0;j<960;j+=5)r(0,j,540,1,'#09102050')
 w('КАМЕРА  03      06:17:0'+Math.floor(t),233,104,21,'#fff');break}
case 'envelope':{
 lens(302,591,1.16+1.15*s,()=>{drawHotel(c,t,'photo',1,{foreground:false});caseLetter(c,311,633,219,-.13);thumb(441-62*s,748-94*s,1,-1);drawHotelEdge(c)})
 break}
case 'video':{
 ruin2(c,t)
 if(u<.34){face(226,169,363,{gazeY:.9,stress:.83});mobile(334,907-199*s,.73,()=>r(-139,-245,278,483,'#1b2936'))}
 else if(u<.68)mobile(268,434,1.34,()=>{at(-137,-244,.51,()=>{drawHotel(c,t,'photo',1,{foreground:false});caseLetter(c,257,559,357,-.06);paper(282,598-236*S(u,.39,.67),.77)});w('ВИДЕОСВЯЗЬ',0,-207,16,'white')},-.045)
 else paper(270,421,1+.18*S(u,.68,1));break}
case 'flip':case 'last':{
 ruin2(c,t);paper(270,426,1.14,name==='last'?-1:Math.cos(Math.PI*S(u,.1,1)));break}
default:throw Error(name)
}
if(name==='drive'&&u>.39){at(270,-55+226*S(u,.39,.57),1,()=>{r(-191,-46,382,96,'#172636f5');r(-191,-46,5,96,'#e1ad4b');w('ЛИДА',-122,-10,18,'#ffe7ac');w(u>.8?'Бывшая столовая':'Печатает…',0,27,27,'#fafafa')})}
if(name==='walk'&&u<.62){w('ПОЛЧАСА НАЗАД',270,209,20,'#ffdca3')} if(time<3){c.shadowBlur=6;c.shadowColor=ink;w('ХУДОЖЕСТВЕННАЯ ИСТОРИЯ',270,96,15,'#fff')}
if(name==='walk'){c.globalAlpha=S(u,0,.1)*(1-S(u,.86,1));c.shadowBlur=9;c.shadowColor=ink;w('ФОТОГРАФ',270,120,48,milk,'serif');w('СЕРИЯ 2   /   МЕСТО У ОКНА',270,154,17)}
}

