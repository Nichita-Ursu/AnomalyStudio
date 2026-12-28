// Room 304. All actor and camera coordinates are based on time, not frame order.
(()=>{
window.chairWear=c=>{
 c.save();c.translate(-367,1420);c.scale(4.7,4.7);c.lineCap='round'
 c.lineWidth=.58;c.strokeStyle='#ecbf86'
 c.stroke(new Path2D('M86 -114L93 -118M87 -110L94 -114M88 -106L93 -110M88 -106Q87 -104 90 -102'))
 c.restore()
}
window.room20=function(c,shot,u,t){
 const ink='#121828',gold='#e3b66e',skin='#d88b61',S=Math.sin,sm=(a,b)=>{let k=Math.min(1,Math.max(0,(u-a)/(b-a)));return k*k*(3-2*k)}
 function at(x=0,y=0,s=1,v=s,r=0){c.save();c.translate(x,y);c.rotate(r);c.scale(s,v)}
 function end(){c.restore()}
 function cam(x,y,z){at(270,480,z);c.translate(-x,-y)}
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function p(d,col,l=ink,w=1.8){let q=new Path2D(d);if(col){c.fillStyle=col;c.fill(q)}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(q)}}
 function line(d,col,w=1.3){p(d,null,col,w)}
 function g(x,y,a,b,...colors){let m=c.createLinearGradient(x,y,a,b);colors.forEach((f,i)=>m.addColorStop(i/(colors.length-1),f));return m}
 function o(x,y,w,h,f,l=null){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();if(l){c.strokeStyle=l;c.lineWidth=1.3;c.stroke()}}
 function glow(x,y,r,col){let m=c.createRadialGradient(x,y,0,x,y,r);m.addColorStop(0,col);m.addColorStop(1,col.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,m)}
 function lamp(x,y){
  at(x,y)
  o(0,3,22,41,ink);o(0,-2,18,38,'#86693d')
  p('M-5 22L-4 62L4 62L5 22Z',gold)
  p('M-19 -29Q0 -37 19 -29L27 19Q0 29 -27 19Z',g(-25,0,25,0,'#a9683e','#ffe7af','#ffedbc','#b96135'))
  for(let i=-3;i<4;i++)line('M'+i*5+' -29L'+i*7+' 20','#694a393e')
  o(0,19,24,3,'#ffe7b1');glow(0,13,150,'#ffb0579b');end()
 }
 function hall(){
  box(-550,-90,1670,1160,g(0,0,0,960,'#202433','#59515a','#7c5341','#3d2832'))
  for(let x=-540;x<1020;x+=13)box(x,0,2,674,'#ffcc8d10')
  for(let y of [67,481,687]){
   box(-550,y,1700,19,ink);box(-550,y+1,1700,14,g(0,y,0,y+14,'#bb895b','#5d3d35','#281923'))
  }
  for(let i=-5;i<11;i++){let x=i*98;box(x,500,96,187,'#2e242b');box(x+6,507,83,172,'#855540');box(x+8,509,79,168,'#4c3636')}
  box(-550,706,1700,400,g(0,706,0,980,'#201d29','#6b3841','#321f35'))
  for(let j=0;j<3;j++)for(let y of [735,879])box(-550,y+7*j,1700,2,'#cca36991')
  for(let i=-10;i<18;i++){at(i*63,815);p('M-26 0L0 -29L26 0L0 29Z',null,'#d2926629',3);o(0,0,6,6,'#d2946329');end()}
  for(let i=-1;i<=1;i++){
   at(270+i*608,121)
   box(-142,-8,284,595,ink);box(-137,-5,274,591,'#98664a');box(-132,-1,264,587,'#513333');box(-126,13,252,573,ink)
   box(-117,18,234,564,g(-117,0,117,570,'#825541','#644337','#362532'))
   for(let y of [36,348]){let h=y===36?288:205
    box(-94,y,188,h,'#37232a');box(-92,y+3,184,h-4,'#a3734f');box(-88,y+4,176,h-10,'#53332b');box(-81,y+10,162,h-22,g(-81,y,81,y+h,'#4a3030','#81523e','#553730'))
    for(let j=0;j<22;j++)box(j*7-77,y+14+(j*41)%68,1.25,h-108,'#f5bb7510')
   }
   p('M-50 134L-40 128H40L50 134V178L40 184H-40L-50 178Z','#28232c',gold,2)
   c.font='bold 32px Georgia, serif';c.fillStyle='#ffdf99';c.textAlign='center';c.fillText(String(304+i),0,167)
   o(0,217,7,7,gold,ink);o(0,217,4,4,'#151828')
   box(82,279,24,84,ink);box(84,281,20,80,g(84,0,104,0,'#524437',gold,'#694537'))
   box(87,288,14,20,ink);o(94,297,3,3,'#b93839')
   line('M94 326H46',ink,14);line('M94 324H47',gold,8);line('M92 322H48','#ffdead',2)
   lamp(-187,115);lamp(187,115);end()
  }
  box(-550,0,1700,960,g(0,0,0,960,'#080c2444','#10142900','#15162220','#0e12224d'))
 }
 // Sleeve between two independently posed joints.
 function sleeve(ax,ay,bx,by,r,R,coat=false,lower=false){
  let d=Math.hypot(bx-ax,by-ay);at(ax,ay,1,1,Math.atan2(ay-by,ax-bx)+Math.PI*.5)
  p(`M${-r} 1Q${-r} ${-r} 1 ${-.85*r}Q${r} ${-r} ${r} 3L${R+4} ${d*.62}L${R} ${d}Q0 ${d+8} ${-R} ${d}L${-R-4} ${d*.68}Z`,g(-r,0,r,0,'#161d30',coat?'#354f65':'#314366','#203047','#10192a'))
  line(`M${2-r} 0Q0 ${-r*1.6} ${r-2} 3L${R+2} ${d*.55}`,'#748f9f',1.6)
  at(0,d)
  p(`M${-R} -39L${R*.3} -23L${-R} -28L0 -9L${-R} -18M${R} -27L0 -20L${R} -21`,'#0c1423af',null)
  if(lower){box(-R,-17,R*2,15,coat?'#304761':'#17253c');box(-R,-2,R*2,4,'#aaa79d');o(8,-10,3,3,coat?ink:gold)}
  else if(!coat){p('M-14 13H13V32L0 40L-14 32Z','#202f49','#a93c37',2);o(0,25,6,7,gold)}
  end();end()
 }
 function guard(x,y,h,second,phone){
  at(x,y-h,h/710);o(0,706,130,15,'#0e0c1c79')
  let b=S(t*2.68+(second?0:3)),z=phone?sm(.09,.58):0
  const cloth=g(-90,115,77,362,'#405573','#27374f','#162335','#203045')
  for(let k of [-1,1]){
   at(40*k,315,k,1)
   p('M-24 319L24 318L30 355Q62 370 53 393L-30 394Z',g(-23,0,39,0,'#151a28','#453c41','#111624'))
   line('M-26 386H51',ink,6);line('M11 367Q23 362 37 367M3 355H22','#957d69',2)
   p('M-42 0H37L32 142L37 161L30 187L34 315L29 329L35 350L-30 355L-34 334L-30 225L-37 177Z',g(-40,0,37,0,'#131928','#34425b','#182338'))
   p('M-36 157L7 178L-27 177L-34 197L11 185L-21 207L-30 301L9 329L-31 316L-26 341L8 350L-30 352',ink,null)
   line('M30 40L27 162M31 181L28 314','#913844',3);end()
  }
  at(0,b*1.65)
  p('M-25 70H24L30 119H-29Z',skin)
  p('M-29 98L-93 126L-77 240L-81 320L-91 365H90L77 259L93 125L27 99L0 117Z',cloth)
  p('M-35 100L0 119L33 96L4 204Z','#b2c5ce');p('M-9 125L-1 118L8 125L3 136L10 166L2 201L-9 168L-4 136Z',ink)
  p('M-28 100L-51 117L-37 131L-49 144L4 211L51 145L36 133L48 115L31 99L3 198Z',cloth)
  line('M1 210L5 354',ink,2)
  for(let i of [223,257,322])o(11,i,3,3,gold)
  for(let k of [-1,1]){
   at(0,0,k,1);p('M23 194H65V237L46 242L23 236Z',cloth);p('M22 194H66V205L44 212L22 206Z',cloth)
   o(45,204,3,3,gold)
   p('M41 112L83 125L77 138L35 122Z','#253449','#9e3d39',1.8);o(48,120,3,3,gold)
   for(let j=0;j<2;j++)line('M'+(66+j*4)+' 121l-4 10','#d7b178',2)
   end()
  }
  box(-79,279,160,24,'#111522');box(-16,279,32,23,'#908977');box(-12,282,24,17,'#181924')
  p('M44 276L76 279L75 331L55 347L43 309Z','#171622')
  line('M47 295L78 296','#514045',4);o(61,299,3,3,gold)
  for(let k of [-1,1])if(!(k===-1&&phone)){
   let X=k*(101+b*3)
   at(X,345,k,1);p('M-14 -4H13L16 22L11 43L4 49L-5 48L-13 26L-18 31L-20 25Z',skin)
   line('M-7 24L-5 42M1 25L3 47M9 24L10 39','#76372e');end()
   sleeve(84*k,144,106*k,249,29,23);sleeve(106*k,249,X,350,24,19,false,true)
  }
  // Distinct brows, jawlines and headgear.
  at(0,88,second?.91:1.08,1,b*.025-.07*z);c.translate(0,-88)
  let flesh=g(-33,12,40,52,second?'#9f6047':'#a35847','#ecc08f',second?'#b87956':'#c07755','#8a4e42')
  for(let k of [-1,1])o(36*k,54,7,13,flesh,'#452732')
  p(second?'M-37 29Q-30 6 1 8Q35 9 35 35L32 69L17 94L5 101L-10 98L-33 76Z':'M-36 22L31 24L35 60Q37 85 16 95L-4 97L-26 91L-36 68Z',flesh,'#311e29')
  p('M-34 39L29 38L30 46L19 43L-30 47M-29 56L-16 61L-22 68M26 61L16 66L21 71','#793e364f',null)
  let blink=Math.min(1,Math.abs(t-(second?1.64:.69))*14),scan=second?sm(.13,.24)-.5:.6-sm(.44,.65)
  for(let k of [-1,1]){
   at(k*15,51,k,1)
   line('M-10 7Q1 11 11 4','#8c4b42')
   at(0,0,1,.07+blink*.93);p('M-10 0Q-3 -6 10 -1Q1 5 -10 0Z','#ffefce','#3c232d',1.1);o(k*scan*4,-.65,3.4,3.2,ink);o(k*scan*4-1,-1.4,.9,1,'white');end()
   p(second?'M-12 -7Q3 -17 15 -7L3 -10L-9 -4Z':'M-11 -4L-10 -10Q9 -16 15 -8L5 -10Z',second?'#2c2028':'#763e26',null)
   end()
  }
  line('M-2 51L-6 65L1 68L7 65L5 61M-2 83L4 83','#70362f',1.4)
  line('M-1 54L-3 62','#f9d4a7',1.8)
  p(second?'M-11 78L0 75L13 77L5 80H-5Z':'M-13 78L2 75L12 79L5 82L-5 81Z','#934c43',null)
  line('M-11 78L2 77L12 78','#3d2424',1.3)
  if(second){
   p('M-38 24L-34 52L-29 34L-19 28L29 37L33 52L37 25Z','#33282d')
   for(let j=0;j<75;j++){
    let X=j*17%53-26,Y=76+j*8%17
    if(Math.abs(X)>16||Y>85)box(X,Y,.7,1.5,'#4a2b2988')
   }
  }else p('M-34 53L-39 21L-29 10L-33 4L-10 7Q18 -8 38 15L36 52L29 37L27 23Q14 22 -9 27L-3 22L-25 28Z',g(-38,0,37,0,'#68381f','#ad6f42','#452b25'))
  if(second){
   p('M-38 29L-57 11Q-3 -14 54 8L38 29Z',cloth)
   p('M-39 19Q-5 10 38 19V31H-37Z','#182433','#a94539')
   p('M-40 30Q-3 22 39 30Q26 42 0 40Q-23 41 -40 30Z',ink)
   line('M-35 31Q-2 25 34 31','#7e8591',1.5);o(0,16,8,10,gold,ink);o(0,16,4,6,'#a35236');o(0,16,2,3,'#e8d8ac')
  }else line('M-30 18L-9 12M-14 19Q7 4 25 15M11 20L24 18','#e3a662',1.7)
  end()
  if(phone){
   const bx=-106-z*10,by=249-36*z,wx=-71+25*z+66*S(z*Math.PI),wy=324-221*z
   sleeve(-83,143,bx,by,29,24)
   sleeve(bx,by,wx,wy,25,19,false,true)
   at(wx,wy,1,1,.25-.4*z)
   p('M-16 3Q-20 -34 -13 -44L0 -33L14 -42Q22 -51 22 -33L13 -15L14 1Z',skin)
   p('M-7 -67H16Q20 -67 20 -61V-16Q20 -11 14 -11H-7Q-11 -11 -11 -14V-63Q-11 -67 -7 -67Z','#121421','#6e8097',1.5)
   o(-4,-60,3,3,'#466283');o(4,-59,1.5,1.5,'#efd4ab')
   for(let j=0;j<4;j++){
    at(-16,-46+j*7);p('M0 5Q-3 -1 3 -3L15 -4Q21 -1 16 3L4 6Z',flesh,'#673831',1.1);line('M11 1L15 0','#f6cc9c');end()
   }
   if(z<.98)glow(17,-32,46,'#90d5ef52');end()
  }
  end();end()
 }
 function patrol(watch){
  if(watch)cam(285+119*sm(0,.64),409-73*sm(.12,.8),1.2+.66*sm(.06,.8))
  else cam(150+220*u,473,1.05)
  hall()
  guard(97,776,545,false,false)
  guard(446,785,563,true,watch)
  if(watch){
   box(-180,0,1100,960,'#071c3947')
   glow(445,286,137,'#a3ddf017')
  }else{
   let dist=824*u
   walk20(c,-162+dist,895,693,dist*6.2831853/(693*300/468))
  }
  end()
 }
 function ask(){
  // Cross the room in her line of sight. V is the dark left foreground.
  let q=sm(.18,.85)
  cam(343-48*q,419+76*q,1.78-.53*q)
  drawHotel(c,t,'wide',0)
  o(354,841,83,14,'#100e1c79')
  drawCast(c,'lida',354,843,606,Math.max(0,t-.37),'fear')
  glow(429,425,174,'#ffb96142');end()
  at(-16-182*q,206+6*S(t*2.3),1.31)
  p('M-122 190L-37 116L63 131L128 172Q162 183 185 246L229 603H-80Z',g(-22,182,185,222,'#0e1523','#26374c','#131c2e'))
  p('M-58 98H54L56 175H-61Z','#75463f')
  head(c,4,-9,170,'back')
  p('M-66 130Q-22 119 67 131L83 177L-62 169Z','#192c40')
  p('M-62 168L82 169L137 191L141 281L-38 305Z',g(-6,145,158,280,'#314459','#141e30'))
  line('M79 136L86 166L134 189Q184 194 193 371M137 285L4 302','#516c83',2.5)
  end()
 }
 function chairMove(m,reach,close){
  const x=108+128*m,y=780-96*m,k=.97-.16*m,b=S(t*2.8)*1.5
  if(close)cam(x-60,y-258*k,1.64+.17*m)
  else cam(120-50*sm(0,.78),441+27*reach,1.22+.12*sm(.4,1))
  drawHotel(c,t,'wide',m,{chair:false})
  at(x,y,k)
  // The shoes are planted in room coordinates except during their respective swing intervals.
  function leg(back){
   let a=back?sm(.38,.94):sm(.025,.6);if(!close)a=0
   const X=((back?-92:8)+a*(back?167:145)-x)/k,Y=((back?759:726)-a*(back?94:72)-24*S(a*Math.PI)-y)/k
   let tx=-151+(back?-9:8),ty=-216+6*S(m*Math.PI*2)
   const mx=(X+tx)*.5+39+30*S(a*Math.PI),my=(Y+ty)*.5-6
   at(X,Y);o(6,0,45,6,'#170f1b81')
   p('M-21 -46H21L25 -24L51 -16Q59 -12 55 -3L-23 -2Z',g(-18,-14,31,-12,'#101522','#65504a','#1d1d29'))
   line('M-21 -4H54',ink,5);line('M21 -21L31 -22L41 -18M12 -27L24 -29','#d1ab80',1.6);end()
   function legPart(x0,y0,x1,y1,w,v){
    let d=Math.hypot(x1-x0,y1-y0)
    at(x0,y0,1,1,Math.atan2(y0-y1,x0-x1)+Math.PI*.5)
    p(`M${-w} 1Q0 ${-w} ${w} 1L${v-2} ${d*.72}L${v+2} ${d-9}L${v} ${d+6}L${-v} ${d+3}L${-v-3} ${d-14}Z`,g(-w,0,w,0,ink,back?'#2a3247':'#435066','#192235'))
    at(0,d);p(`M${-v} -24L7 -12L${-v} -16L0 0L${-v} -7M${v} -16L0 -6L${v} -11`,ink,null);end()
    end()
   }
   legPart(tx,ty,mx,my,37,26);legPart(mx,my,X,Y-33,26,21)
  }
  leg(false);leg(true)
  const lean=16*reach+7*S(Math.PI*m),sx=-134+lean,sy=-378+20*reach+b
  const sleeveEnd=-225-83*(1-reach)
  let wx=-42-(1-reach)*46,fx=44-94*(1-reach)
  // Far arm, then the lapel and the near sleeve.
  sleeve(sx+35,sy+6,sx+119,sy+36,28,23,true)
  sleeve(sx+119,sy+36,fx,sleeveEnd-10,23,18,true,true)
  at(sx+10,sy)
  p('M-46 -10L-12 -38L38 -24Q65 -4 52 39L28 136L30 231L-92 221L-71 146L-63 81Z',g(-68,-8,41,130,'#54718b','#203449','#172436','#2c3d50'))
  p('M-54 36L-25 115L-48 103L-34 145L-70 178M31 89L9 119L27 112L15 147L30 139M-60 163L-54 215L-82 211','#0d14238f',null)
  p('M-72 128L29 138L26 156L-74 145Z','#172234')
  p('M-58 162L-14 170L-18 183L-65 175Z','#273a52')
  line('M-55 165L-18 171M-68 132L22 141','#58758c',1.7)
  p('M-6 -63L37 -60L31 -18L45 1L-19 -1Z','#8c5748')
  p('M-16 -49L44 -12L32 -1L51 16L29 67L8 16L-28 -13Z','#354b63')
  p('M30 -16L51 6L34 11Z','#d8cfbe')
  line('M-16 -44L39 -12L27 -2L46 16','#87a2b4',1.8)
  head(c,18+lean,-142+b,116,'profile',{tilt:.04+.31*reach-.12*m,gazeX:.56,gazeY:.8,blink:Math.max(0,1-Math.abs(u-.41)*38),cool:.24})
  end()
  const ex=sx-4+23*reach,ey=sy+105
  sleeve(sx,sy,ex,ey,34,26,true)
  sleeve(ex,ey,wx,sleeveEnd-12,26,18,true,true)
  end()
  drawHotelChair(c,m);at(x,y,k)
  function grip(px,py,side){
   at(px,py,side,1,(1-reach)*.62)
   p('M-17 -10L14 -16L25 -6Q34 3 26 9L19 6L13 17Q10 21 5 19L2 22Q-2 23 -6 20L-15 17L-21 7Z',g(-18,-6,19,4,'#8b4a3f','#edab79','#fac99c','#9a5743'),'#41292c',1.5)
   line('M-10 2L-7 17M-2 2L0 20M6 1L8 16M14 -5L18 8','#803d35',1.3)
   line('M-13 -6L-9 -8M-2 -6L4 -7M7 -7L11 -7','#ffe9bc',1.6)
   end()
  }
  grip(fx,sleeveEnd,1);grip(wx,sleeveEnd,-1)
  end()
  glow(233,364,165,'#749bd224');end()
 }
 at();c.lineCap=c.lineJoin='round'
 if(shot==='empty')hall();else if(shot==='guards'||shot==='watch')patrol(shot==='watch')
 else if(shot==='ask')ask()
 else if(shot==='door')chairMove(0,sm(.12,.95),false)
 else chairMove(sm(.035,.95),1,true)
 end()
}
})();
