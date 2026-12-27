// Paper, ink and glass. Units are half-resolution composition pixels.
(() => {
const data = window.caseData = {
  id:'17',surname:'ОРЛОВ',name:'Матвей Ильич',dob:'06.03.1988',date:'14.11',
  time:'23:48',seen:'23:47',address:'Лесная, 9',sender:'Неизвестный',text:'Ты ищешь не того человека'
};
const ink='#242127',red='#a03126',bone='#f4e6c6',skin='#d39a73',dark='#381f21';
const smooth=(t,a,b)=>{let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
let c;
function paint(p,f,s,w=1){
 if(f){c.fillStyle=f;c.fill(p)}
 if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}
}
function path(d,...args){paint(new Path2D(d),...args)}
function box(x,y,w,h,f,r=0,s,b){let p=new Path2D;p.roundRect(x,y,w,h,r);paint(p,f,s,b)}
function oval(x,y,a,b,f,s,w){let p=new Path2D;p.ellipse(x,y,a,b,0,0,Math.PI*2);paint(p,f,s,w)}
function gradient(g,cols){cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
const line=(x,y,X,Y,...cols)=>gradient(c.createLinearGradient(x,y,X,Y),cols);
const light=(x,y,r,...cols)=>gradient(c.createRadialGradient(x,y,0,x,y,r),cols);
function label(str,x,y,sz,col=ink,font='bold Arial',max=480,align='left'){
 c.font=font.replace(/([^ ]+) (.*)/,'$1 '+sz+'px $2');c.textAlign=align;c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(str,x,y,max)
}
function layer(x,y,r,draw,s=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);draw();c.restore()}
function seed(n=177){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
const cache=new Map();
function texture(key,w,h,draw){
 let value=cache.get(key);
 if(!value){let old=c;value=document.createElement('canvas');value.width=w*2;value.height=h*2;
 c=value.getContext('2d');c.scale(2,2);c.lineJoin=c.lineCap='round';draw();c=old;
 if(cache.size>=4)cache.delete(cache.keys().next().value);
 cache.set(key,value)}
 return value
}
function desk(){
 let bg=texture('walnut',600,1060,()=>{
   box(0,0,600,1060,line(0,120,400,1020,'#9f6742','#603629','#381f1d'));
   let rnd=seed();
   for(let i=0;i<1000;i++){
     let y=rnd()*1070,x=rnd()*740-300;
     path('M'+x+' '+y+'q145 '+(rnd()*20-10)+' 200 1t'+(110+rnd()*280)+' -1',null,i%3?'#35181639':'#ffc88929',rnd()*2)
   }
   for(let y=80;y<1060;y+=243){box(0,y,600,3,'#1f1213');box(0,y+3,600,1,'#f2ba8777')}
   box(0,0,600,1060,light(65,230,620,'#ffca7855','#fda5581c','#190e160d'))
 });
 c.drawImage(bg,-30,-50,600,1060)
}
// Secondary character. Local coordinates 150 × 190, clipped to the picture border.
function portrait(){
 box(0,0,150,190,line(0,0,90,180,'#b4c7c2','#798689','#373e48'));
 c.save();c.beginPath();c.rect(0,0,150,190);c.clip();
 for(let i=0;i<6;i++){box(0,20+31*i,150,1,'#0b171c50');box(0,21+31*i,150,.8,'#fffeef55')}
 path('M-8 201L2 168Q6 159 42 148L51 111L100 111L107 145Q151 158 153 170L160 204Z','#995d48',ink,2);
 path('M48 116L104 114L105 148L83 166L50 149Z','#683c32');
 path('M-5 202L-1 169Q2 161 35 151L42 137Q77 164 107 136L115 150Q146 158 151 169L159 201Z','#37434a',ink,2);
 path('M5 165L35 152L41 140L45 159L73 190L44 170L22 167L31 172L-5 186M106 144L130 166L114 163L81 186Z','#616969');
 path('M36 150Q71 210 116 150L120 155L103 177L111 173L94 199L34 203L22 182L45 188Z','#202937');
 path('M39 154Q78 206 114 151M42 146Q80 184 109 145',null,'#111824',2);
 path('M28 76Q14 63 20 91Q24 106 33 102M117 77Q136 64 128 91Q125 101 116 103','#bc745a',dark,2);
 path('M24 80Q29 82 27 94M125 79L121 95',null,'#69382f',2);
 path('M29 65Q21 18 72 17Q130 17 119 74L116 104L103 128L82 142L63 141L36 116Z',line(28,64,119,85,'#f7c195','#de956e','#a35f4a'),dark,2);
 path('M86 35L109 37L121 53L112 81L118 91L94 103L92 116L77 122L86 106L79 96L85 91L79 73L89 59Z','#84453880');
 path('M40 87L61 90L54 101L38 96ZM36 61L44 43L63 38L56 56Z','#ffdb9a99');
 path('M46 52Q62 48 83 52M56 46Q77 46 92 49M39 81L33 85M105 82L113 83',null,'#865041',.9);
 // Wavy pompadour and temple locks
 path('M29 83Q22 70 25 55Q14 46 27 36Q23 20 39 21Q45 5 62 11Q80 1 93 14Q115 6 118 30Q133 34 123 55L117 84L109 76L109 57L100 42L105 39Q92 43 78 34Q63 47 45 40L45 50Q36 54 37 79Z','#5c3026','#2b1b1c',2);
 path('M28 59Q16 42 32 38Q22 25 44 23Q47 12 65 15Q87 3 99 24L80 19L93 28L78 25Q55 42 42 34L50 30Q33 29 28 59','#a45030');
 path('M37 30Q55 24 62 17M48 34Q60 35 75 22M25 49Q31 38 38 38M70 16Q85 11 89 19M100 18Q113 19 113 33M112 45Q122 54 115 65',null,'#ec9651',1.4);
 path('M32 73L38 95L49 103Q71 95 96 104L108 94L116 72L117 106L105 132L87 147L62 147L38 127L31 104Z','#693427',dark,1.6);
 path('M34 91L44 107L58 105L48 111L55 131L43 117L48 129L36 112M56 126L67 131L80 128L93 120L89 131L74 143L61 139Z','#a8512b');
 for(let j=0;j<2;j++){
 c.save();if(j){c.translate(148,0);c.scale(-1,1)}
 path('M36 66L63 62L70 73L61 85L45 84Z','#813f3488');
 path('M37 66L44 59L63 62L68 69L47 64Z','#4d221d',dark,.9);
 path('M41 77Q51 68 65 77Q54 84 41 77','#f1dcc2',dark,1.3);
 oval(54,76,4.5,4.8,'#54716d',ink,1);oval(54,76,2.5,3,'#141419');oval(52,74,1,1,'#fff');
 path('M39 76Q53 68 65 77M44 84L57 86L63 83M47 70L60 71',null,'#522a26',1.35);
 path('M70 100Q57 96 47 112L58 108L54 112L72 106Z','#4b221b');
 for(let k=0;k<7;k++)path('M'+(36+3*k)+' '+(100+4*k)+'l4 10',null,'#d98444aa',1.1);
 c.restore()
 }
 path('M69 74L66 92L61 97L71 101L83 98L80 93','#edac7f',dark,1.3);
 path('M69 81L66 95L74 95Z','#ffdaa6');
 path('M51 115Q72 109 94 115L79 122L67 121Z','#b66850',dark,1.2);
 path('M54 115L69 114L78 115L93 114M63 124L77 124',null,'#341e20',1.8);
 for(let i=0;i<190;i+=3)box(0,i,150,.55,'#fff8d920');
 c.restore()
}
window.suspectPortrait=(ctx,x,y,w)=>{c=ctx;layer(x,y,0,portrait,w/150)};
function paper(second){
 box(0,0,418,580,line(3,3,404,588,'#fff5d7','#eddebb','#d5bf99'));
 let r=seed();
 for(let i=0;i<4000;i++)box(r()*418,r()*580,r()*3,.7,'#84532d24');
 box(0,0,45,580,line(0,0,45,0,'#4a301864','#4a301800'));
 box(24,31,5,41,red);
 label(second?'КАМЕРА  04':'ДЕЛО № '+data.id,41,61,28,ink,'900 Arial Black, DejaVu Sans',second?209:168);
 label(second?'ПОДЪЕЗД  Б':'ПОДОЗРЕВАЕМЫЙ',391,58,16,red,'bold Arial',166,'right');
 box(24,84,369,2,ink);
 if(!second){
   layer(29,112,-.043,()=>{
     box(-4,-3,167,207,'#4d291f77');box(-8,-8,166,206,'#fffaf0',0,'#7d654e');portrait()
     path('M36 21V-21C36 -32 18 -32 18 -21V34Q27 47 31 33L31 -16',null,'#382f2a',4);
     path('M35 20V-21C35 -32 17 -32 17 -21V34Q26 47 30 33L30 -16',null,'#aaa79c',2.2)
   })
   label(data.surname,208,143,32,ink,'900 Arial Black, DejaVu Sans',184);label(data.name,210,172,21,ink,'bold Georgia',181);
   label('Дата рождения',210,214,17,'#594837','normal Arial');label(data.dob,210,243,24,ink,'bold Courier New, Liberation Mono');
   label('Место жительства',210,275,17,'#594837','normal Arial');label(data.address,210,301,22,ink,'bold Arial',180);
   path('M207 307L360 305L224 312',null,red,2);
   box(24,329,369,2,ink);
   label('Последняя запись с камеры',25,367,21);
   label(data.date+'  /  '+data.seen,29,419,32,ink,'bold Courier New, Liberation Mono');
   path('M267 384C164 374 163 454 302 424C355 393 278 373 221 390',null,red,3);
   for(let i=0;i<4;i++)box(25,469+i*23,366,1,'#72553f88');
   layer(37,505,-.075,()=>label('Проверить время!',0,0,32,'#2f3c58','italic Segoe Print, Liberation Serif',321))
 }else{
   box(23,110,372,262,line(50,102,250,400,'#bcbcb1','#515867','#202633'));
   for(let j=0;j<11;j++){
     box(25+j*34,110,3,260,'#30343b55');
     box(25,123+j*24,368,1,'#35353675')
   }
   box(65,109,170,263,'#252a33');box(77,119,147,248,'#636971');
   box(91,134,50,200,'#b8bcb6');box(97,144,39,178,'#393e47');
   path('M208 372L225 253Q227 227 251 224Q217 209 241 169Q262 143 292 169L312 208L299 214L292 234Q331 247 335 301L346 372Z','#171a21');
   path('M224 299L230 247L255 223L239 203L253 177L283 164L257 164L234 184L231 205L242 219L222 246Z','#979ba0');
   for(let k=110;k<370;k+=3)box(24,k,370,1,'#f4eee82b');
   label(data.date+'  '+data.seen,38,354,23,'#eeeedd','bold Courier New, Liberation Mono');
   oval(267,206,56,60,null,red,3);
   label('Лицо скрыто',32,434,30);label('Кто вышел вторым?',39,508,29,red,'italic Segoe Print, Liberation Serif',340)
 }
}
function cuff(x,y,r){
 layer(x,y,r,()=>{
   path('M-58 18L-56 -30Q0 -18 58 -30L65 38Z',line(-54,0,61,0,'#fff8dd','#c8b9a7','#63545a'),ink,2);
   path('M-107 550L-79 85L-72 -8Q-3 14 76 -13L99 550Z',line(-75,0,67,0,'#495365','#273142','#111725'),ink,3);
   path('M-70 9Q-12 24 73 5M39 10L50 186',null,'#8a869277',1.6);
   path('M-69 44L13 29L-53 52L-64 112Z','#191e2b');
   for(let k=0;k<3;k++)oval(55,30+k*26,8,9,'#171b23','#8e8173',1.4)
 })
}
function pageHand(x,y,r){
 layer(x,y,r,()=>{
   path('M-13 8Q-13 -27 14 -25L60 -11L87 20L102 66L127 124L46 145L15 78L-22 49Q-54 26 -31 12Q-22 7 -9 18L21 31L25 13Z',line(-10,20,96,98,'#f8be8d',skin,'#985441'),dark,2);
   path('M12 -22L53 -12L81 19L76 39L58 7L38 -1L15 2L26 14L-8 12Z','#a65b45');
   path('M32 -17L63 -7L89 24L97 57L80 34L56 1L37 -4M9 47L45 52L34 65L57 98',null,'#81402e',1.7);
   path('M-34 16Q-21 11 -16 25L-24 34Q-40 28 -34 16Z','#f8c2a3','#7d4837');
   path('M18 38L-4 24M16 45L8 43M3 -16L12 -20M46 112L75 96M65 36L70 60',null,'#904831',1.5);
   cuff(104,141,-.44)
 })
}
window.dossier=(ctx,t)=>{
 c=ctx;c.save();c.lineJoin=c.lineCap='round';desk();
 const pull=smooth(t,2.35,3.69),lift=Math.sin(Math.PI*pull),reach=1-smooth(t,1.55,2.27),away=smooth(t,3.54,4.34);
 let zoom=.93+.09*smooth(t,0,2.1)-.065*pull;
 layer(270,461,-.047,()=>{
   c.translate(-209,-290);
   box(-580,-28,1036,659,'#160d0da6',8);
   box(-560,-40,1007,655,line(0,-30,300,600,'#d8974b','#925331'),9,ink,2);
   box(415,20,52,91,'#a72b21',7,ink);layer(432,48,Math.PI*.5,()=>label(data.id,0,0,24,bone));
   box(-23,-39,13,650,'#48241966');box(-31,-39,2,650,'#ffe4a47d');
   for(let j=4;j>0;j--)box(2*j,4*j,417,579,'#e9d8b1',0,'#876d54');
   let sheet=b=>texture(JSON.stringify(data)+b,418,580,()=>paper(b));
   if(pull>0)c.drawImage(sheet(true),0,0,418,580);
   let edge=418*Math.cos(Math.PI*pull),dy=-70*lift;
   if(pull===0)c.drawImage(sheet(false),0,0,418,580);
   else {
     box(0,0,418,580,line(0,0,425,0,'#33160980','#31190800'));
     if(edge>0)box(0,0,Math.min(418,edge+84*lift),580,line(edge,0,edge+85*lift,0,'#25120e59','#25120e00'));
     let img=sheet(false);
     for(let j=0;j<38;j++){
       let u=j/38,v=(j+1)/38;
       let px=edge*u,dx=edge*(v-u),y=dy*u*(2-u),Y=dy*v*(2-v);
       c.save();c.transform(dx/11,(Y-y)/11,0,1,px,y);
       if(edge>0)c.drawImage(img,j*22,0,22,1160,0,0,11.9,580);
       else box(0,0,11.9,580,'#ead6ad');
       box(0,0,12,580,'rgba(59,25,16,'+(lift*(1-u)*.35)+')');
       c.restore();
     }
   }
   // Index hooks under the edge while the pad of the thumb stays on top.
   let x=edge+190*reach,y=492+dy+130*reach+400*away;
   oval(x+34,y+66,150,149,light(x+34,y+66,148,'#34110875','#34110800'));
   pageHand(x,y,-.12+pull*.62)
 },zoom);
 c.restore()
}
function screen(on,p){
 let hull=line(-129,-141,131,210,'#c6b5a4','#535963','#161822','#91969f','#393946');
 box(-137,-121,8,51,'#3c3a3b',2,ink);box(129,-83,8,67,'#44434a',2,ink);
 box(-133,-267,266,538,hull,36,'#160f11',3);box(-130,-265,260,531,'#0e1119',34);
 box(-121,-255,242,510,line(-100,-250,100,100,'#383239','#12141c','#1d2030'),27);
 c.save();c.globalAlpha=on;
 let clip=new Path2D;clip.roundRect(-121,-255,242,510,27);c.clip(clip);
 box(-121,-255,242,510,line(0,-255,80,230,'#487599','#1b324e','#111123'));
 oval(91,191,164,251,light(96,207,241,'#387a9777','#367e9900'));
 for(let i=0;i<28;i++)path('M-148 '+(104+i*6)+'Q7 '+(214+i*5)+' 136 '+(-35+i*5),null,'#75cdc32d',1);
 label('LTE',-97,-227,10,'white');box(76,-236,20,10,null,2,'#fff');box(78,-234,13,6,'#e3fffb');box(97,-233,2,4,'#fff');
 label(data.time,0,-139,61,'#f2ffff','normal Arial',200,'center');
 label(data.date,0,-110,19,'#e3f6ff','bold Arial',164,'center');
 c.globalAlpha*=p;
 layer(0,20*p-20,0,()=>{
   box(-113,-71,226,165,'#10273e70',16);
   box(-113,-75,226,165,'#e3eff6',16,'#faffff');
   box(-99,-59,23,22,'#297d97',6);
   path('M-95 -54H-80V-44H-89L-93 -40V-44H-95Z','white');
   label('СООБЩЕНИЯ',-69,-43,13,'#315170');label('сейчас',56,-43,12,'#315170','normal Arial');
   label(data.sender,-98,-10,21,'#101e30','bold Arial',190);
   let words=data.text.split(' '),a=words.splice(0,3).join(' ');
   label(a,-98,27,25,'#1b3453','normal Arial',199);label(words.join(' '),-98,57,25,'#1b3453','normal Arial',199);
 })
 box(-41,238,82,4,'#e4f4fc',2);
 c.restore();box(-28,-248,56,14,'#0c1015',8);oval(18,-241,4,4,'#172135','#484350');
 path('M-120 -48L-120 -211Q-120 -254 -92 -254H101Z','#fff7d414');
}
function gripBack(grip){
 let gap=125*(1-grip);
 layer(gap,0,0,()=>{
 path('M-125 -29L115 -2L174 32L204 112L196 228Q191 283 224 358L55 398L30 314Q-39 302 -123 200Z',line(29,60,189,295,skin,'#904936','#d38f5f'),dark,2);
 path('M12 283L95 270L160 239L94 301L48 316Z','#7c3e34');
 path('M149 310Q119 331 54 324M87 343L149 327',null,'#813e31',2);
 cuff(149,381,-.32)
 })
}
function gripFront(grip){
 for(let j=0;j<4;j++){
   let curl=smooth(grip,.33+j*.045,.87+j*.04);
   layer(-133-7*curl,-15+62*j,.12-j*.094,()=>{
     c.scale(curl,.85+.15*curl);
     path('M-4 -31Q-30 -29 -27 6Q-23 31 3 29L19 25Q39 21 35 -4Q31 -26 11 -26Z',line(-5,-29,12,30,'#ffd19a','#d59167','#854334'),dark,2.6);
     path('M10 -17Q35 -19 31 12Q27 17 10 15Q4 1 10 -17Z','#efb48d','#92513c',1.5);
     path('M-7 -19Q-12 -11 -7 -5M-14 11L-8 20M11 -12L22 -13',null,'#9f563a',1.3)
   },j===3?.81:1);
 }
 layer(136*(1-grip),3*Math.sin(grip*3),0,()=>{
   path('M189 213Q205 122 174 40Q152 -3 130 7Q97 13 103 63Q104 95 120 117L135 179L123 222Q134 257 159 262',line(112,41,181,93,'#f6c38e',skin,'#99583e'),dark,2.6);
   path('M111 24Q134 5 144 34L143 66Q128 72 111 64Z','#e9ae88','#844332',1.6);
   path('M112 30Q132 15 143 36L143 28Q129 6 112 23Z','#ffdbb7');
   path('M120 87Q134 81 149 85M126 93L144 91M144 159L173 180M134 199Q139 217 151 224',null,'#86422f',1.8);
   path('M105 65L112 75L119 111L109 97Z','#badcf4');
 })
}
window.message=(ctx,t)=>{
 c=ctx;c.save();c.lineJoin=c.lineCap='round';desk();
 layer(-365,135,-.085,()=>{
   box(-11,-19,448,634,'#bb804b',5,ink);
   for(let i=3;i>0;i--)box(3*i,3*i,418,580,'#cdbd9f',0,'#614839');
   c.drawImage(texture(JSON.stringify(data)+true,418,580,()=>paper(true)),0,0,418,580)
 })
 const on=smooth(t,.24,.47),p=smooth(t,.38,.74),reach=1-smooth(t,1.77,2.76),grip=smooth(t,2.59,3.07),up=smooth(t,2.98,4.27);
 let x=286-44*up+Math.sin(t*68)*2.5*on*(1-p),y=483-54*up+3*Math.sin(t*4)*up,r=.132-.208*up;
 layer(x+9+up*74,y+19+up*94,r,()=>{
    for(let j=1;j<12;j++)box(-131-j*(1+4*up),-268-j*(1+5*up),262+j*(2+8*up),536+j*(2+10*up),'#140a0b19',38+j)
 });
 c.save();c.globalAlpha=on;box(0,0,540,960,light(x,y,384,'#8adfff89','#62d8ff00'));c.restore();
 layer(x,y,r,()=>{
    layer(320*reach,484*reach,0,()=>gripBack(grip));
    screen(on,p);
    layer(320*reach,484*reach,0,()=>gripFront(grip))
 },.948+.398*up);
 c.restore()
}
})();
