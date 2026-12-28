// Номер 304. Две экспозиции с одного подоконника.
window.timer2=function(c,shot,u,t){
 const {at,p,g,rect:r,word,lens,S,thumb}=fx20
 const sin=Math.sin,ink='#121925',ease=(a,b)=>S(u,a,b),blink=Math.max(0,1-Math.abs(u-.46)*25)
 function clip(x,y,w,h,draw){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();draw();c.restore()}
 function oval(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,6.284);c.fill()}
 function light(x,y,w,col){const gr=c.createRadialGradient(x,y,0,x,y,w);gr.addColorStop(0,col);gr.addColorStop(1,col.slice(0,7)+'00');r(x-w,y-w,w*2,w*2,gr)}
 function angle(){drawHotel(c,t,'photo',1,{foreground:false})}
 function wide(){drawHotel(c,t,'wide',1)}
 function edge(){drawHotelEdge(c);chairWear(c)}
 function seated(q=1,fixed=false){
  const k=1-q,x=273-55*k,h=783
  const y=174-128*k+(fixed?0:1.6*sin(t*3))
  for(let j of [-1,1]){let a=x+j*54,b=273+j*59;p("M"+(a-43)+" "+(y+381)+"h86L"+(b+49)+" 615H"+(b-49)+"Z",g(a-50,0,a+51,0,"#101827","#354058","#172131"),ink,3)} oval(278,615,135,21,'#18121e70')
  for(let j of [-1,1]){
   
   at(273,620,j,()=>{
    p('M19 246L101 244L139 288Q141 306 113 311L31 306Z',g(20,245,107,301,'#151b24','#493633','#18161a'),ink,3)
    p('M28 291Q100 310 139 290L134 305Q97 319 26 306Z',ink)
    p('M53 272L89 263M62 280L97 272',null,'#ddc8a4',2)
    p('M11 -81Q47 -140 110 -68L102 108L113 225L104 264L23 264L18 168L23 85L9 39Z',g(11,10,120,23,'#131c28','#3b4a5c','#253346','#131b25'),ink,3)
    p('M23 62L64 92L23 81M101 85L65 114L99 101M22 217L69 236L25 231M103 243L66 255L104 254',ink)
   },0,1)
  }
  clip(-20,0,600,y+398,()=>vet(x,y+h,h,'front',{gazeY:.55*k,tilt:.12*k,blink:fixed?0:blink,stress:.52,gazeX:fixed?0:.37*sin(3*t)}))
  at(x,y+370,1,()=>{
   p('M-87 -25L-24 6L4 4L87 -28L95 1L116 51L118 81L18 91L0 49L-21 90L-112 76L-109 52Z',g(0,-32,0,83,'#213048','#455970','#192332'),ink,2)
   p('M-100 42Q-65 18 -31 44M3 12L2 44M33 45Q69 27 105 48',null,'#72889a',1.8)
   for(let d of [-1,1])at(0,0,d,()=>{
    p('M118 -118Q162 -118 148 -44L118 32L60 6L87 -99Q87 -114 118 -118Z',g(82,-65,143,-54,'#152236','#37516b','#192839'),ink,3)
    p('M75 -27L128 -7L120 20L67 1Z','#283e54',ink)
    p('M76 4L110 14L102 42L93 65L79 78Q73 80 72 72Q63 79 61 70Q50 71 52 60Q45 62 45 55L58 32L48 39Q39 40 43 30L54 13Z',g(52,12,92,65,'#8d4f40','#fbc28d','#be7757'),'#382429',2)
    p('M58 32L71 24M53 60L68 37M61 70L80 41M72 72L91 46',null,'#894a3e',1.7)
    oval(111,2,5,5,ink)
   },0,1)
  })
 }
 function source(lida){angle();if(lida)drawCast(c,'lida',273,941,746,1.2,'sit');else seated(1,true);edge()}
 function compare(q){
  source(false);clip(0,0,540*q,960,()=>source(true))
  if(q>.002&&q<.998){r(q*540-3,0,6,960,'#090d17');r(q*540-1,0,2,960,'#f8d89a')}
 }
 function finder(){
  for(let s of [-1,1])for(let y of [-1,1])at(270+186*s,416+235*y,s,()=>p('M-38 0H0V-38',null,'#fff5d6de',3),0,y)
 }
 function sill(){
  lens(271,445,3.55,()=>drawHotel(c,t,'wide',1,{chair:false}))
  r(-50,342,700,95,g(0,342,0,437,'#846455','#3b302f','#151621'))
  r(-10,348,560,3,'#eeb083')
  r(0,428,540,296,g(0,429,0,714,'#9e8974','#c9b9a6','#a18a76'))
  for(let i=0;i<39;i++)r((91*i)%549,433+7*i,181,1,'#76523832')
  r(0,699,540,270,g(0,698,0,890,'#483834','#252634','#191821'))
  r(0,699,540,4,'#ebc7a4');r(0,716,540,5,'#151923')
  for(let j=0;j<2500;j++){
   let x=(j*129.31)%540,y=430+(j*j*12.331)%266
   r(x,y,j%3+1,1,j%3?'#ffe8bc6e':'#5046395e')
  }
  p('M164 540L374 540L387 571H155Z',g(0,540,0,571,'#463430','#795849','#997761'),'#ffe3bc',2)
  p('M148 572L189 576M237 534L294 535M354 578L394 572',null,'#fff1cfb0',2)
  if(shot==='dust'){
   light(565-356*ease(.08,.87),523,221,'#fff5cb77')
   at(-526,-394,2.31,()=>drawHotelChair(c,1))
  }
 }
 function phone(){
  const z=ease(.08,.62),release=ease(.63,.98)
  oval(273,558,114,16,'#26141a66')
  at(269-358*(1-z),552-175*(1-z),1,()=>{
   p('M-108 -387Q-108 -410 -82 -410H82Q108 -410 108 -387V-11Q108 12 84 12H-84Q-108 12 -108 -11Z',g(-108,0,108,0,'#95b4c8','#172839','#506375','#131d29'),ink,4)
   r(-100,-394,200,389,'#10151d')
   clip(-94,-356,188,291,()=>at(-94,-364,.35,()=>{angle();edge()}))
   oval(0,-375,7,7,'#386382');r(-39,-378,23,4,'#44515c')
   oval(0,-35,23,23,'#879ba9');oval(0,-35,19,19,'white')
   word('3',0,-199,50,'#fff')
   thumb(-91-280*release,-133+117*release,1.47,1,.31)
  },-.28*(1-z))
 }
 function crying(){
  angle()
  const k=4.58,tm=t+.01,breath=sin(tm*2.32),drop=ease(.16,.94)
  let top=136+39*ease(.45,.95),x=270-19*drop
  drawCast(c,'lida',x,top+750*k,750*k,tm,'fear')
  at(x,top+k*(90+breath*1.35-2*ease(.0,.15)),k,()=>{
   for(let j of [-1,1]){
    let d=j<0?drop:ease(.46,1)
    if(!d)continue
    c.save();c.globalAlpha=Math.min(1,d*6)
    let dx=j*18
    p('M'+dx+' -33q'+j*3+' '+12*d+' 0 '+d*25,null,'#d3e8fa93',1.35)
    oval(dx,-33+d*25,1.33,2.1,'#a9d5eec4');oval(dx-.5,-34+d*25,.45,.9,'#fff')
    c.restore()
   }
  },-.035+.016*breath+.075*ease(0,.15))
 }
 c.save();c.lineJoin=c.lineCap='round'
 switch(shot){
 case 'flash':{
  const z=ease(.26,.93)
  lens(274,460-108*z,1.01+.54*z,()=>{angle();seated();edge()})
  finder()
  r(0,0,540,960,'rgba(255,248,224,'+(.99*Math.exp(-9*Math.max(0,t-.045)))+')');break}
 case 'match':{
  let q=ease(.02,.51)-.5*ease(.62,.91)
  compare(q)
  break}
 case 'walk':{
  wide();drawCast(c,'lida',435,882,533,t,'fear')
  let x=-96+304*ease(0,1)
  walk20(c,x,904,650,(x+96)*6.283*468/300/650)
  break}
 case 'point':{
  let z=ease(.47,.88)
  lens(347+97*z,440+106*z,1.4+2.76*z,()=>{
   wide();c.save();c.clip(new Path2D('M0 0H540V487H300L312 665H540V960H0Z'));drawCast(c,'lida',256,850,572,t);c.restore()
   const a=ease(.04,.46)
   at(312,486,1,()=>{
    p('M-20 7Q-19 -21 7 -19L82 -12L79 16L-9 24Z',g(0,-19,3,20,'#a9541b','#ffc749','#c27025'),ink)
    p('M53 -12L71 -13L72 17L55 17Z','#bd711c',ink)
    oval(63,-5,2.5,2.5,ink)
    p('M80 -10L103 -14L132 -9Q137 -4 131 -3L111 -3L112 4L102 16L79 14Z',g(79,-10,80,13,'#dc8869','#ffe2b1','#b87059'),'#542627',1.3)
    p('M103 -6L111 -3M102 4L109 8M99 8L106 11',null,'#91493e',1)
   },1.32-.85*a)
  },270,445);break}
 case 'dust':lens(270,510+36*u,1+.36*ease(.18,.95),sill);break
 case 'set':sill();phone();break
 case 'timer':{
  angle();seated(ease(.08,.67));edge();finder()
  let n=3-Math.floor(u*3.1)
  if(n>0){oval(270,399,58,58,'#09152292');word(String(n),270,426,79,'white')}
  if(u>.92)r(0,0,540,960,'rgba(255,252,245,'+sin((u-.92)*39.27)+')')
  break}
 case 'wear':{
  let z=ease(.03,.43)
  lens(270-195*z,469+348*z,1+2.85*z,()=>compare(ease(.3,.82)),270,469)
  break}
 case 'ask':{
  wide();drawCast(c,'lida',403,1002,805,t,'fear')
  vet(34+35*ease(.04,.68),1385,1191,'back')
  break}
 case 'tears':crying();break
 }
 c.restore()
}
