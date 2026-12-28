// Backgrounds only. Absolute offsets and stable local noise make seeks deterministic.
function world(room,scroll=0){
 const wrap=(v,n)=>v-n*floor(v/n),hash=i=>wrap(sin(i*142.133+75.49)*13571,1)
 const wash=f=>rect(-600,-600,1740,2160,f)
 const jewel=(x,y,a,b,f)=>p([x-a,y,x,y-b,x+a,y,x,y+b],f,null)
 function spark(x,y,r,f){jewel(x,y,r,r*.21,f);jewel(x,y,r*.18,r*1.45,f)}
 function city(day){
  const sun=day?154:383, sy=day?369:322
  wash(day?grad(0,590,'#21579b','#76c6e5','#ffd4af','#fbc18d'):grad(0,595,'#151641','#78438a','#ff775b','#ffd473'))
  glow(sun,sy,284,day?'#fffde7ed':'#ffad45db')
  oval(sun,sy,68,68,day?'#fffde9':'#ffedb0')
  for(let j=0;j<12;j++){
   let x=wrap(j*229+7*t-scroll*.04,1280)-375,y=148+hash(j+272)*311
   at(x,y,.5+hash(j+644))
   p([-117,5,-60,0,-43,-16,-5,-9,10,-23,38,-16,61,-3,202,6,33,11],day?'#fef4e48e':'#ffbeb468',null)
   line([-76,9,68,8,171,6],day?'#fffde9a8':'#ffdc9894',2)
   end()
  }
  for(let k=0;k<3;k++){
   let w=[41,70,108][k],offset=scroll*[.115,.31,.65][k],i0=floor(offset/w)
   let f=day?['#8f94b0','#485d88','#233660'][k]:['#aa536c','#543a71','#1b1b45'][k]
   for(let i=i0-4;i<=i0+Math.ceil(540/w)+4;i++){
    let id=i+128*k,x=i*w-offset,h=hash(id),y=459+k*72-h*(135+46*k)
    if(x< -245||x>715)continue
    let X=w-3,side=X*.23
    at(x,y)
    rect(0,0,X,1130,f)
    if(h>.65){
     rect(7,-21,X-14,23,f)
     rect(12,-32,X-24,20,f)
     line([X*.5,-31,X*.5,-76],f,3)
     oval(X*.5,-76,2.5,2.5,sin(t*4+i)>.35?'#ff463e':'#ffd7af')
    }else rect(5,-7,X*.4,10,f)
    rect(X-side,0,side,1070,'#15103359')
    rect(0,0,3,1065,day?'#f2f0db68':'#ffb9836c')
    if(k>0){
     for(let j=0;j<min(17,(900-y)/16);j++){
      let light=hash(id*171+j)
      if(light>.32)rect(7,11+j*16,X-side-13,6,day?'#c2e9fb57':light>.84?'#ffd28fba':'#bb98db48')
      if(light<.53)rect(X-side+3,13+j*16,side-6,4,day?'#96c4e383':'#ef856d8e')
     }
     for(let j=18;j<X-side;j+=15)rect(j,1,4,760,f)
    }
    end()
   }
   if(k<2)rect(-300,415+k*40,1100,650,grad(415+k*40,723,'#ffcbb000',day?'#ffd5a849':'#f09ca350'))
  }
  if(day)for(let j=0;j<6;j++){
   let x=wrap(34*t+j*32,822)-144,y=237+26*sin(j+1)+sin(t*1.5)*8
   line([x-8,y-4*cos(t*9+j),x,y,x+8,y-4*cos(t*9+j)],'#383965',2)
  }
 }
 function canyon(){
  wash(grad(0,960,'#ff975e','#a04470','#402056','#0c0a25'))
  glow(263,72,429,'#ffc97da8')
  for(let j=0;j<9;j++){
   let x=j*76-34,y=wrap(424+j*61-scroll*.17,1310)-130
   rect(x,-300,69,1900,'#452e6a54')
   for(let i=-1;i<7;i++)rect(x+7,wrap(y+128*i,900),52,38,'#ffc8bf26')
  }
  at(270,0)
  mirror(i=>{
   for(let k=0;k<3;k++){
    let x=100+61*k+i*16,w=58+15*k
    at(x,0);c.transform(1,0,.03+k*.021,1,-22,0)
    rect(0,-500,w+72,1950,['#3c3768','#1c214e','#111233'][k])
    rect(0,-500,4,1950,'#fda279')
    let h=57+34*k,dy=wrap(scroll*(.47+k*.265)+i*33,h*5)
    for(let j=-5;j<Math.ceil(1310/h)+6;j++){
     let y=j*h-dy
     if(y< -206||y>1120)continue
     rect(7,y,w-8,h*.69,(j+10)%5===1?'#f48253':'#7067a2')
     rect(7,y+h*.08,w-8,h*.25,'#271f4b73')
     rect(7,y+h*.61,w-8,h*.08,'#ffae879c')
     rect(w*.55,y,5,h*.75,'#392747')
     rect(0,y+h*.77,w+41,6,'#0e0f2b')
    }
    end()
   }
   for(let j=0;j<12;j++){
    let x=55+hash(j+i*17)*228,y=wrap(j*183-scroll*1.5,1360)-267
    line([x,y,x+4,y+58+hash(j)*117],'#ffd9ce87',1+j%3)
   }
  })
  end()
 }
 function cathedral(){
  wash(grad(0,980,'#100820','#50194e','#261034','#11091f'))
  glow(270,338,340,'#e83d8669')
  function arch(s){
   at(270,486,s);mirror(()=>{
    let arc=[0,-382,85,-304,143,-214,168,-132,168,646]
    line(arc,'#180c2c',32);line(arc,'#ce7b5a',18);line(arc,'#602744',12);line(arc,'#fdce88',2)
    rect(134,-122,65,22,'#c68258')
    rect(139,-104,56,9,'#481b38')
    jewel(166,-132,18,42,'#fdb564');jewel(166,-132,11,30,'#6b2546')
   });end()
  }
  for(let j=5;j>=0;j--)arch(.76**j*(1+.012*sin(t*.82)))
  at(270,316,1,.09*t)
  for(let r of [46,84,89])oval(0,0,r,r,null,'#ffc477a6',2)
  for(let j=0;j<12;j++){c.rotate(pi/6);jewel(0,63,7,20,'#fcb66eaa');line([0,20,0,44],'#ed9f76',2)}
  end()
  at(270,0);mirror(i=>{
   rect(196,-400,331,1800,'#170f23')
   for(let j=-2;j<=12;j++){
    let y=83*j
    for(let n=0;n<12;n++){
     let x=199+10*n,h=36+34*hash(j*631+n+i)
     rect(x,y-h,9,h,['#753149','#563054','#924033','#47325c'][(n+j+30)%4])
     rect(x,y-h+4,8,2,'#e5a366');rect(x,y-12,8,2,'#eca676')
    }
    rect(189,y,142,11,'#663443');rect(189,y,142,3,'#dda66b')
   }
   for(let j=0;j<3;j++){
    let x=189-58*j,y=271+47*j
    line([x,-12,x,y],'#c28156',2)
    jewel(x,y,18,43,'#3f172a');jewel(x,y,11,31,'#ffc874');glow(x,y,73,'#ffac47a6')
   }
  });end()
  for(let j=0;j<27;j++){
   let x=wrap(34*t+hash(j)*890,890)-175,y=wrap(179*j+28*t,1090)-75
   at(x,y,.27+.54*hash(j+45),sin(j+t)*1.2,.59+.42*cos(t*3+j))
   p([-15,-20,12,-23,20,12,-6,24],'#ffe9b9','#714860',1)
   for(let k=-1;k<3;k++)line([-7,k*6,11,k*6-4],'#92526b',1);end()
  }
 }
 function cosmos(){
  wash(grad(0,960,'#080620','#351255','#170939','#07051c'))
  for(let j=0;j<19;j++){
   let x=88+29*j+56*sin(t*.16+j*248),y=815-42*j+111*cos(t*.19+j*79)
   glow(x,y,129+45*sin(j),['#5648e959','#b42b9e56','#3b69ff50'][j%3])
  }
  for(let j=0;j<255;j++){
   let x=wrap(hash(j)*963+t*(j%5+2),963)-190,y=hash(j+381)*1080-48
   if(j%13===0)spark(x,y,3+2*sin(t*2+j),'#fff5ef')
   else rect(x,y,1+j%2,1+j%2,j%3?'#a6cdffc2':'#ffe9d7')
  }
  function spiral(x,y,r,tilt){
   at(x,y,r,tilt,r*.41)
   glow(0,0,205,'#8a77ff98')
   for(let j=0;j<3;j++){
    let a=j*2*pi/3+t*.14,pts=[]
    for(let n=1;n<53;n++){
     let u=a+n*.137,R=6+n*3.4,X=R*cos(u),Y=R*sin(u)
     pts.push(X,Y)
     oval(X+14*sin(82*n),Y+17*cos(67*n),2+hash(n)*3,2+hash(n)*4,'#fec7ff94')
    }
    line(pts,'#bd9aff4d',17);line(pts,'#edc6ff73',3)
   }
   glow(0,0,99,'#ffcbffdf');glow(0,0,42,'#fff4e7ff');spark(0,0,24,W);end()
  }
  spiral(365,265,1.08,-.51);spiral(92,601,.73,.64)
 }
 function above(){
  wash(grad(0,940,'#ad774a','#ffdda2','#fffced','#ffe4ae','#b26e4d'))
  glow(270,438,390,'#ffffffff')
  at(270,433)
  for(let j=0;j<8;j++){
   let u=wrap(j+t*.44,8)/8,z=.12*33**u
   at(0,0,z,.28*sin(u*2*pi))
   c.globalAlpha*=Math.min(1,u*6,(1-u)*7)
   let pts=[-156,-222,156,-222,156,222,-156,222,-156,-222]
   line(pts,'#bb743a',15);line(pts,'#ffed94',11);line(pts,'#fffcf5',4)
   for(let i of [-1,1])for(let k of [-1,1]){
    jewel(i*156,k*222,19,36,'#a66030');jewel(i*156,k*222,14,27,'#fff5b1')
   }
   end()
  }
  end()
  for(let j=0;j<42;j++){
   let x=wrap(j*123+sin(t*.7+j)*18,720)-80,y=wrap(93*j-t*44,1140)-80
   if(j%3===0)spark(x,y,8,W)
   else jewel(x,y,2,7,'#d89743bc')
  }
 }
 c.save()
 if(room==='city'||room==='morning')city(room==='morning')
 else if(room==='abyss')canyon()
 else if(room==='library')cathedral()
 else if(room==='cosmos')cosmos()
 else if(room==='above')above()
 c.restore()
}
