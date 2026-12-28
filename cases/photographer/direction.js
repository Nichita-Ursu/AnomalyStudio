window.direct=function(c,time){
 const {at,lens,S,photo,thumb,grip,rect,p,g,word}=fx20
 const list=plan.shots,i=Math.min(list.length-2,list.findLastIndex(q=>q[0]<=time)),[start,name]=list[i],t=time-start,u=t/(list[i+1][0]-start),s=S(u),sin=Math.sin,blink=Math.max(0,1-Math.abs(t-.77)*11)
 const mk=(opts={})=>({blink,tilt:.015*sin(3*time),gazeX:.4*sin(time*2),...opts})
 function bg(){station(c)}
 function study(){officeSet(c);for(let j=0;j<32;j++)rect(353+j*73%186,110+(j*37+time*104)%377,1,14,'#b7e7ff50')}
 function face(x,y,h,opts={}){suit(c,x,y+h*.96,h/180);head(c,x,y,h,'three',mk(opts))}
 function letter(y,k,rot=0){
  at(270,y,k,()=>{caseLetter(c,0,0,386);thumb(-165,20,.97);thumb(168,9,.9,-1)},rot)
 }
 function viewPrint(x,y,w,room=false,a=0){
  at(x,y,w/400,()=>{photo(c,0,0,400,room);thumb(-175,room?46:145,1.02);thumb(172,104,.9,-1)},a)
 }
 function nightPose(){
  study();suit(c,278,458,1.59);head(c,286,173,298,'three',mk({gazeY:.82-.72*s,stress:.33+s*.58}));officeSet(c,true)
 }
 function call(){
  study();const z=S(u,.01,.62);face(296,162,385,{stress:.9,gazeX:-.75,gazeY:.3-.54*z})
  at(159-32*z,774-351*z,1,()=>{
   p('M-46 -129Q-49 -146 -28 -146H34Q50 -146 50 -129V90Q50 110 33 110H-30Q-46 110 -46 90Z',g(-49,0,52,0,'#637787','#131c29','#35455a'),'#091522',5)
   rect(-35,-132,34,31,'#0d121c');rect(-28,-126,17,18,'#60758c');rect(-23,-121,9,9,'#162238')
   grip(20,10,1.23,false,1,-.2)
   p('M-193 458L-188 59L-102 18L-64 85L-43 443Z',g(-180,0,-45,0,'#3d5666','#172333'),'#101524',4)
   p('M-176 50L-107 17L-92 38L-169 68Z','#d4d2ca','#1b2638',3)
  },-.39+.27*z)
 }
 switch(name){
 case 'lab':case 'yard':case 'press':intro20(c,name,u,t);break
 case 'faces':case 'board':{
 let q=(time-8.535)/(15.625-8.535)
 if(name==='faces')intro20(c,'faces',q,t)
 else lens(351+72*s,323+127*s,1.49+1.05*s,()=>intro20(c,'faces',q,t))
 break}
 case 'hall':{
 bg();let X=-85+452*u;walk20(c,X,848,618,6.283185*(X+82)/396.15)
 at(0,583-96*s,1,()=>{caseLetter(c,-35+159*s,0,181,.13);thumb(-96+159*s,9,.83,1,.94)})
 break}
 case 'mail':mailbox(c,s*2.34);break
 case 'seal':bg();letter(545-130*s,1+.24*s,-.25+.3*s);break
 case 'ninth':bg();face(255,199,354,{gazeY:1,stress:.5});letter(766-37*s,.92,-.08);break
 case 'open':{
 bg();let lift=S(u,.12,.94)
 at(270,564,1,()=>{
   p('M-213 -100L-5 -241L213 -100V119H-213Z','#242332','#090d17',3)
   at(32*lift,-53-229*lift,.72,()=>{photo(c,0,0,354);thumb(154,-109,1,-1,-.38)},.17*lift)
   p('M-213 -107L0 12L213 -107V119H-213Z',g(-210,-91,120,82,'#34313b','#10121c','#373337'),'#0c0e13',4)
   p('M-212 114L-27 -6M211 114L24 -4',null,'#4a4852',2);thumb(-187,26,1.03)
 },-.09+.07*lift);break}
 case 'girl':bg();viewPrint(266,443-30*s,410,false,-.084+.071*s);break
 case 'glass':{
 bg();let z=1+1.5*s;lens(270,388-143*s,z,()=>viewPrint(270,423,414,false,-.017));break}
 case 'recognize':bg();face(244,156,415,{tilt:.13-.21*s,gazeY:.9-1.28*S(u,.1,.35),gazeX:S(u,.22,.45),stress:.25+.66*s});viewPrint(299,951+148*s,419,false,.06);break
 case 'exterior':lens(273,268+96*s,2.6-1.42*s,()=>{drawStop(c,t,12);drawCast(c,'lida',288,724,390,t)},270,384);break
 case 'window':case 'run':case 'bus':case 'clock':bus20(c,name,u,t);break
 case 'entry':{
 bg();drawCast(c,'lida',325,934,735,t);let x=-128+233*u;walk20(c,x,976,912,(x+128)/584.6*6.283);break}
 case 'meet':{
 bg();drawCast(c,'lida',98,830,584,t);vet(238,903,695,'three',mk({gazeX:.8}));drawCast(c,'anton',452,891,700,t)
 if(u>.54)lens(439,314,2.55,()=>{bg();drawCast(c,'anton',452,891,700,t)})
 break}
 case 'take':{
 bg();vet(125,887,670,'three',mk({gazeY:.7}));drawCast(c,'anton',426,890,715,t*.71,'reach')
 if(u>.52){let z=S(u,.52,.94);at(0,-22*z,1,()=>{
  rect(0,0,540,1030,g(0,0,510,940,'#222f41','#566470','#172431'))
  at(258+42*z,487-33*z,.8,()=>{photo(c,0,0,351);thumb(-150-188*z,80+223*z,1.4,1,.2)},-.08+.17*z)
  at(395+43*z,436-20*z,1.55,()=>{grip(-52,0,1,true,-1);p('M68 -43L256 -81V97L73 51Z',g(82,-57,90,55,'#18282b','#556462','#18242d'),'#11141a',3)},.15)
 })}
 break}
 case 'grip':{
 bg();let k=S(u,.08,.43);lens(252,413,2.8+.18*s,()=>{
  drawCast(c,'lida',104,843,655,t,'fear')
  vet(342,897,706,'three',mk({gazeX:-1,gazeY:1}))
  at(254-83*(1-k),453+39*(1-k),.55,()=>{
   grip(6,0,1,false,1,-.16)
   p('M-265 -27L-96 -48L-81 36L-239 82L-271 38Z',g(-193,-46,-164,54,'#9a4d1c','#ffd264','#a45321'),'#372225',3)
   p('M-139 -42L-122 44M-111 -45L-94 40',null,'#86491c',3)
  },-.15)
 });break}
 case 'fear':bg();drawCast(c,'lida',256,2735,2515,t+.25,'fear');vet(779,2490,2513,'back');break
 case 'chief':{
 study();drawCast(c,'chief',322,1973,1720,t);vet(-121,2437,2206,'back')
 at(380-237*s,800-295*s,1,()=>{rect(-78,-47,156,94,'#fff0cf');rect(-78,-47,156,17,'#213453');word('НАЧАЛЬНИК',0,-1,14,'#282837');word('ОТДЕЛА',0,17,14,'#282837');thumb(59,6,.67,-1)},-.3+.4*s);break}
 case 'key':{
 bg();at(265,353+39*s,1,()=>{
 c.beginPath();c.arc(0,0,56,0,7);c.strokeStyle='#273541';c.lineWidth=13;c.stroke();c.lineWidth=7;c.strokeStyle='#cab796';c.stroke()
 at(0,53,1,()=>{p('M-16 11L-3 -9L26 5L20 165H48V183H20V205H-13Z','#edbd64','#583323',3)},.41*sin(6*u))
 p('M-75 85L-19 37H22L75 85V203L-75 203Z','#862c27','#271e25',4);word('НОМЕР',0,113,18);word('304',0,173,52)
 thumb(-19,-43,1.65,1,2.6)
 },.2*sin(u*5));break}
 case 'guards':case 'ask':case 'door':case 'move':case 'watch':room20(c,name,u,t);break
 case 'night':{
 if(u<.46)lens(245,191,3.15,()=>study(),270,415)
 else{nightPose();let z=S(u,.5,1);at(714-316*z,568,1,()=>{caseLetter(c,0,0,242,-.11);thumb(94,23,.78,-1,-.65)})}
 break}
 case 'again':nightPose();letter(562-64*s,.97,.06-.13*s);break
 case 'bed':study();viewPrint(268,634-204*S(u,0,.36),422,true,-.11+.155*s);break
 case 'edge':{
 study();if(u<.53){let z=S(u,0,.46);lens(270-165*z,441+218*z,1+1.42*z,()=>viewPrint(270,414,418,true))}
 else{face(273,132,447,{gazeY:.7,gazeX:-.65,stress:.99,tilt:-.08});viewPrint(364,985,426,true,.06)}
 break}
 case 'call':call();break
 case 'turn':case 'note':{
 study();let v=name==='turn'?S(u,.18,.99):1,flip=Math.cos(v*Math.PI)
 at(270,426+8*sin(time*3),1,()=>{
  c.save();c.transform(Math.max(.006,Math.abs(flip)),.12*sin(v*3.14),0,1,0,0)
  if(flip>=0)photo(c,0,0,428,true)
  else{
   rect(-214,-285,428,570,g(-214,-285,213,280,'#d7cbb0','#fff8e2','#e4d6bd'))
   for(let j=0;j<110;j++)rect(-210+(j*37%386),-282+(j*101%556),17,1,'#572e2410')
   at(0,-9,1,()=>{c.transform(1,0,-.18,1,0,0);word('Спасибо',0,-7,58,'#43232c','serif');word('за помощь',0,58,55,'#43232c','serif');p('M-123 86Q-9 63 155 79L93 82Q-35 78 -123 86','#6a3036')},-.1)
  }
  c.restore();thumb(-190*Math.abs(flip)-10,153,1);thumb(190*Math.abs(flip)+10,112,.94,-1)
 },-.06+.07*v)
 break}
 default:throw Error(name)
 }
 if(name==='yard'){c.save();c.globalAlpha=S(u,0,.14)*(1-S(u,.77,.96));c.shadowColor='#080e1a';c.shadowBlur=8;word('ФОТОГРАФ',270,130,47,'#fff2d6','serif');word('СЕРИЯ 1   /   ДЕВЯТАЯ',270,164,17,'#fbd6a5');c.restore()} if(time<3.8){c.globalAlpha=1-S(time,3.1,3.8);word('ХУДОЖЕСТВЕННАЯ ИСТОРИЯ',270,107,15,'#f8eddd')}
}
