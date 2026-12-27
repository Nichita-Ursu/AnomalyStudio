/* Museum interior • blue rotunda, antique gold, oxblood velvet */
(()=>{
const {sin,cos,PI}=Math, ink='#121926'
function tools(c){
 function path(d,fill,stroke,w=1){
  const p=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}
 }
 function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function oval(x,y,w,h,f,s,l=1){
  c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI)
  if(f){c.fillStyle=f;c.fill()}
  if(s){c.lineWidth=l;c.strokeStyle=s;c.stroke()}
 }
 function fade(x,y,w,h,...colors){
  const g=c.createLinearGradient(x,y,x+w,y+h)
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
 }
 function halo(x,y,r,col){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
  box(x-r,y-r,r*2,r*2,g)
 }
 function metal(x,w){return fade(x,0,w,0,'#6c4232','#e3b26b','#fff2b6','#b47b42','#835334','#dfb873')}
 return {path,box,oval,fade,halo,metal}
}
function sparkle(c,x,y,k){
 const {path,halo}=tools(c)
 if(k<.015)return
 c.save();c.translate(x,y);c.scale(k,k)
 halo(0,0,32,'#f0ffffce')
 path('M-25 0L-3 -2L0 -31L2 -3L25 0L3 2L0 31L-2 3Z','#fff')
 c.restore()
}
window.gem=(c,x,y,width,t=0)=>{
 c.save();c.translate(x,y);c.scale(width/100,width/100);c.lineJoin='round'
 const {path,halo}=tools(c),edge='#ddfaff'
 halo(0,0,78,'#65ddff66')
 path('M-50 -11L-28 -35L23 -35L50 -11L0 36Z','#3d88d6','#102945',3)
 const facets=[
  ['M-50 -11L-28 -35L-33 -10Z','#448cc7'],['M-33 -10L-28 -35L-10 -31Z','#effefe'],
  ['M-33 -10L-10 -31L-12 -8Z','#73caf1'],['M-10 -31L13 -31L23 -35H-28Z','#b1ecff'],
  ['M-10 -31L-12 -8L13 -31Z','#b3d8ff'],['M-12 -8L13 -31L17 -8Z','#f8ffff'],
  ['M17 -8L13 -31L23 -35L37 -11Z','#6badeed9'],['M37 -11L23 -35L50 -11Z','#cdfaff'],
  ['M-50 -11L-33 -10L0 36Z','#e6fafa'],['M-33 -10L-12 -8L0 36Z','#285388'],
  ['M-33 -10L-12 -8L-21 2Z','#5da2e5'],['M-12 -8L17 -8L0 36Z','#70b8ec'],
  ['M-12 -8L17 -8L-4 16Z','#d7fcff'],['M17 -8L37 -11L0 36Z','#3155a3'],
  ['M17 -8L37 -11L22 7Z','#4d96d6'],['M37 -11L50 -11L0 36Z','#a7f8ff']
 ]
 for(const [d,col] of facets)path(d,col,edge,.66)
 path('M-50 -11L-28 -35L23 -35L50 -11L0 36Z',null,'#a4eeff',1.25)
 sparkle(c,-28,-34,.32+.56*Math.max(0,cos(t*PI))**7)
 sparkle(c,36,-11,.65*Math.max(0,sin(t*PI))**9)
 c.restore()
}
let layer
function paint(c){
 const {box,path,fade,oval,halo,metal}=tools(c)
 let state=137
 const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 // High stained-glass window
 box(0,0,540,960,fade(0,0,0,590,'#111928','#3d4146','#48444a','#1b222c'))
 for(let i=0;i<34;i++)box(i*16,0,1,530,'#d0965d24')
 for(const y of [28,37,182,189,427,436,523,539]){box(0,y,540,8,'#1e1f27');box(0,y,540,1.6,'#a7774e')}
 path('M116 552V261A154 154 0 0 1 424 261V552Z','#233141',ink,6)
 for(let i=0;i<15;i++){
  c.save();c.translate(270,261);c.rotate((i-7)*PI/15)
  path('M-14 -153L-12 -125H12L14 -153Z',fade(0,-153,0,28,'#837363','#3a4148'),ink,1.2)
  c.restore()
 }
 path('M155 535V261A115 115 0 0 1 385 261V535Z',fade(0,145,0,370,'#0d2039','#396183','#789aaa','#273345'),'#c29460',4)
 oval(215,235,23,23,'#a6cae0');halo(215,235,71,'#aedcff66')
 for(let i=0;i<64;i++)oval(190+160*r(),195+137*r(),.7,.7,'#e0f2ff8a')
 for(let i=-4;i<=4;i++){
  let x=270+24*i
  box(x-1.5,261,3,273,ink)
  if(i)c.save(),c.translate(270,261),c.rotate(i*PI/9),box(-1.6,-114,3,97,ink),c.restore()
 }
 oval(270,261,64,64,null,ink,4);oval(270,261,22,22,'#244162',ink,4)
 path('M270 239L275 256L289 261L275 266L270 283L265 266L251 261L265 256Z','#bb976d')
 box(155,258,230,6,ink);box(155,261,230,1,'#996f4f')
 for(let j=0;j<4;j++)box(155,305+j*53,230,3,'#182939')
 // Gilt landscape paintings and pilasters
 for(let flip of [0,1]){
  c.save()
  if(flip){c.translate(540,0);c.scale(-1,1)}
  box(-55,238,141,180,'#100e13')
  for(let i=0;i<12;i++)box(-55,240+i,136-i,173-i*2,['#dfb576','#694229','#bf8549','#4e2e20'][i%4])
  box(-44,252,112,148,fade(0,252,0,148,'#2e3e4d',flip?'#cf8154':'#e6bb89','#875d42','#17232c'))
  oval(33,307,10,10,'#ffdd97')
  path('M0 333L15 323L29 329L43 320L68 330V340H0Z','#68423acc')
  if(flip){
   path('M7 343H54L43 351H14ZM27 337V278H29V347H27Z','#2e2a28')
   path('M26 289Q8 310 10 337L26 333ZM32 287L52 329L33 332Z','#ffe3a4','#705242')
  }else{
   path('M0 378L29 361L41 325L32 300L43 318L47 295L46 324L55 316L44 342L45 361L68 367V400H0Z','#25272b')
   for(let i=0;i<45;i++)oval(27+35*r(),284+r()*38,3+6*r(),1+r()*6,r()>.5?'#303530d6':'#54402cd9')
  }
  for(let i=0;i<52;i++)box(r()*57,351+48*r(),10*r(),1,'#ffa85842')
  for(let i=0;i<5;i++)box(0,458+13*i,85,1,'#876d55')
  // carved column
  box(93,206,64,347,ink)
  box(95,206,60,306,fade(95,0,60,0,'#655e59','#d9c3a1','#9d8d76','#514c4a','#252a34','#575863'))
  for(let j=0;j<7;j++){
   let x=98+j*8
   box(x,223,5,265,'#1a161d40');box(x,223,1,265,'#1a172254');box(x+5,223,1,265,'#ffefce66')
  }
  for(let [y,w,h] of [[186,91,13],[198,80,7],[204,72,14],[497,66,6],[503,74,10],[514,82,11],[525,93,21]]){
   box(125-w/2,y,w,h,fade(0,y,0,h,'#baa380','#79716a','#323640'));box(125-w/2,y+h-1,w,2,ink)
  }
  box(76,178,104,10,'#3b3740');box(76,178,104,2,'#dba066')
  for(let i=0;i<3;i++)oval(108+17*i,210,5,5,'#654933','#ca9f65')
  // Wall light
  oval(32,205,11,25,metal(21,22),ink)
  path('M32 207V155',null,ink,7);path('M31 207V155',null,'#ffc673',2)
  path('M13 164L20 119H45L53 164Z',fade(13,0,40,0,'#ce843c','#fffeb4','#feaa4b'),ink,2)
  halo(32,153,136,'#ffa34087');halo(32,154,58,'#ffee9688')
  c.restore()
 }
 // Inlaid tiles, low reflections
 box(0,546,540,414,fade(0,546,0,414,'#434752','#766757','#253746','#131927'))
 let ys=[546,568,596,636,697,788,938,1130]
 for(let i=0;i<ys.length-1;i++)for(let j=-6;j<6;j++){
  let X=(j,y)=>270+j*(y-414)*.438,Y=ys[i],Z=ys[i+1]
  path('M'+X(j,Y)+' '+Y+'L'+X(j+1,Y)+' '+Y+'L'+X(j+1,Z)+' '+Z+'L'+X(j,Z)+' '+Z+'Z',(i+j)%2?'#c4cec020':'#0a152346','#161d2a',1.4)
 }
 for(let i=0;i<160;i++){
  let x=270+sin(i%2?1:-1)*(239+82*r()),y=550+380*r()
  box(x,y,22*r(),1+r()*3,'#f7c57f2c')
 }
 oval(270,731,228,37,'#040b16a3')
 box(159,733,222,227,fade(0,733,0,220,'#120e1ca3','#101a2500'))
 // Plinth
 box(145,500,250,217,fade(145,0,250,0,'#23242f','#403743','#282636','#131d2f'))
 box(159,530,222,161,ink);box(162,533,216,155,'#a77443')
 box(164,535,212,151,fade(0,535,0,151,'#372a2f','#402f30','#1e202a'))
 for(let i=0;i<80;i++)box(164+r()*210,535,2,151,'#bc74531c')
 for(let i of [147,387])box(i,518,6,180,metal(i,6))
 for(let [y,w,h] of [[690,253,8],[698,263,13],[711,280,19],[502,278,15],[517,262,7]]){
  box(270-w/2,y,w,h,fade(0,y,0,h,'#928174','#4e4748','#161c28'));box(270-w/2,y,w,2,metal(145,250))
 }
 box(183,565,174,64,ink);box(186,567,168,59,metal(186,168))
 for(let x of [192,348])for(let y of [573,620])oval(x,y,2,2,'#574130')
 c.fillStyle='#392728';c.textAlign='center';c.font='bold 16px Georgia,serif';c.fillText('ПОЛЯРНАЯ',270,592)
 c.font='bold 14px Georgia,serif';c.fillText('ЗВЕЗДА',270,612)
 path('M252 654H288M270 638L275 650L286 654L275 658L270 671L265 658L254 654L265 650Z','#c89652','#e1bd83')
 // overhead spot
 path('M239 63H301L466 499H74Z',fade(0,65,0,430,'#fff7c654','#fff5c20b','#fff9ec26'))
 path('M252 -5H288V39H252ZM232 38H308L319 73H221Z','#152132',ink,3)
 oval(270,73,46,6,'#fffddc','#c38544',2);halo(270,74,145,'#ffffce8f')
 // Top of plinth and velvet pad
 path('M122 503L157 428H383L418 503Z','#1a2231',ink,2)
 box(122,502,296,8,metal(120,298))
 oval(270,478,109,16,'#030911b0')
 path('M164 478Q177 460 178 441Q208 433 239 439Q270 443 302 439Q338 434 361 441Q363 463 376 478Q355 492 270 490Q184 492 164 478Z',fade(0,438,0,52,'#7c1e36','#be3044','#e3534c','#7c1a31','#3e1226'),ink,2)
 path('M164 478Q181 485 270 483Q359 485 376 478M168 474L178 444M372 474L361 444',null,'#ffbd61',2)
 for(let side of [0,1]){
  c.save();if(side)c.translate(540,0),c.scale(-1,1)
  path('M179 442L200 453L185 448ZM169 476L210 464L180 476ZM179 474L191 466L187 471Z','#871730')
  path('M169 477Q164 484 167 493',null,'#eec269',3)
  path('M165 485L156 498H171L168 486Z',metal(156,15))
  c.restore()
 }
 oval(270,455,48,8,'#77182cc9')
 oval(270,454,29,4,'#4e1328')
}
window.gallery=(c,t,full)=>{
 c.save();c.lineJoin='round';c.lineCap='round'
 if(!layer){
  layer=document.createElement('canvas');layer.width=1080;layer.height=1920
  const u=layer.getContext('2d');u.scale(2,2);u.lineJoin='round';paint(u)
 }
 c.drawImage(layer,0,0,540,960)
 const {box,path,metal,oval,halo,fade}=tools(c)
 for(let i=0;i<93;i++){
  let y=100+(i*17.07+t*5)%340,x=270+sin(i*26.36+t*.37)*(25+y*.31)
  c.globalAlpha=.27+.2*sin(t*2+i)
  oval(x,y,.7+i%3*.2,.7+i%3*.2,'#ffeabb')
 }
 c.globalAlpha=1
 if(full)window.gem(c,270,419,94,t)
 box(130,293,280,208,'#aeedff11')
 path('M130 293H191L130 396ZM198 293H205L130 414V406ZM410 462L382 501H325L410 363Z','#e0faff21')
 path('M130 293L155 304H385L410 293ZM155 304V430M385 304V430',null,'#bceaff85',1.4)
 path('M130 502V293H410V502',null,'#17344c',5)
 path('M130 502V293H410V502',null,'#bde9f2',2)
 for(let s of [0,1]){
  c.save();if(s)c.translate(540,0),c.scale(-1,1)
  path('M125 497V477H134V491H146V501Z',metal(125,21),ink)
  path('M126 289H143V295H132V307H126Z',metal(126,17),ink)
  // Stanchions
  path('M-32 808Q24 839 85 612',null,'#2f0d21',22)
  path('M-32 805Q24 836 85 609',null,'#972433',15)
  path('M-32 801Q24 832 82 609',null,'#ee6248',3)
  oval(82,862,59,14,'#0d1622a5')
  oval(82,850,47,14,metal(35,94),ink,2)
  path('M41 845Q70 826 71 810H93Q95 826 123 845Z',metal(41,82),ink,1)
  box(70,592,24,226,ink);box(72,594,20,224,metal(72,20))
  for(let y of [587,598,620,803,812])oval(82,y,17,5,metal(65,34),ink,1)
  oval(82,565,25,25,metal(57,50),ink,2);oval(77,556,10,6,'#fff9cd')
  oval(85,572,20,10,'#63321673')
  c.restore()
 }
 sparkle(c,133,293,.38+.29*sin(PI*t))
 halo(272,371,181,'#c6edff19')
 c.restore()
}
})()
