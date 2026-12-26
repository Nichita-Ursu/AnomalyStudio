// Atmospheric perspective uses continuous camera displacement and a local star catalogue.
function spaceArt(id,pan=0,damage=0){
 const ruin=cl(damage), orbit=id==='orbit',court=id==='court',lost=id==='void'
 const black='#070617',amber='#ffbf6e',teal='#64f9f1'
 let state=17573
 function next(){state=state*16807%2147483647;return state/2147483647}
 function star(x,y,r,color){
  p([x-r*2,y,x-r*.26,y-r*.31,x,y-r*3.4,x+r*.24,y-r*.31,x+r*2,y,x+r*.24,y+r*.31,x,y+r*3.4,x-r*.26,y+r*.31],color,null)
 }
 function rock(x,y,s,u){
  at(x,y,s,u)
  p([-27,-6,-13,-23,17,-14,25,3,8,22,-18,13],black,'#79698c',1.2)
  p([-27,-6,-13,-23,17,-14,-7,-7,-18,13],'#68678e',null)
  p([-7,-7,17,-14,16,7,8,22],'#302849',null)
  line([-27,-6,-13,-23,17,-14],'#aecbed',2)
  end()
 }
 function stars(){
  for(let i=0;i<265;i++){
   const x=next()*760-110,y=next()*1140-90,dist=next(),z=next()
   if(lost&&z<ruin)continue
   let X=x-pan*(9+dist*26),Y=y+2*sin(i+t*.5),w=(.4+1.35*dist)*(.84+.23*sin(i+t*1.95))
   if(lost)w*=cl((z-ruin)*8)
   if(i%13===0)star(X,Y,1.45*w,i%2?teal:'#ffd9a4')
   else rect(X,Y,w,w,i%2?'#a5ceeeaf':'#f6dfdfb5')
  }
 }
 rect(-130,-130,800,1220,lost?black:orbit?grad(0,960,'#03051a','#0d1939','#293962','#090b1c'):court?grad(0,930,'#08061a','#37224f','#773652','#170c21'):grad(0,960,'#180927','#300f32','#102242','#100b1b'))
 if(!lost){
  glow(70-pan*21,262,300,orbit?'#2a76ca55':court?'#d278ff42':'#f8446655')
  glow(490-pan*28,521,372,orbit?'#6245cc7d':court?'#ff924873':'#2549d770')
 }
 stars()
 if(orbit){
  // Two tilted belts recede to opposite vanishing points.
  for(let side of [-1,1]){
   at(270-31*pan,side===1?236:586,1,side*.39)
   for(let j=0;j<3;j++)oval(0,536,814+j*27,526+j*8,null,j===1?'#a9cbe352':'#ba99ff30',1.2)
   for(let j=0;j<36;j++){
    let u=-pi/2+(j-18)*.032+.01*sin(t*.54+j)+t*.003*side-.013*side*pan
    let d=next()*33
    rock((840+d)*cos(u),536+(521+d)*sin(u),.05+next()**3*.42,j*7-t*.23)
   }
   end()
  }
  // Foreshortened lunar rim and stepped craters with one illuminated edge.
  at(270-80*pan,691,1,-.105)
  glow(0,136,368,'#87ddff58')
  oval(0,902,1050,930,grad(-37,290,'#c5dbea','#56658a','#252844','#090b23'),'#d5f6ff',4)
  for(let j=0;j<77;j++){
   let x=next()*950-475,y=next()*446+4+x*x/2150
   at(x,y,.23+y*.006+next()*.4,.00072*x)
   oval(0,0,15,4.3,'#adbbcf')
   oval(-1,-1,15,4,'#33304d')
   oval(-4,-1,10,2.6,'#5b5f82')
   end()
  }
  end()
  for(let side of [-1,1]){
   at(side<0?-65:605,816,side<0?1:-1,0,1)
   p([-48,200,-26,-141,34,-104,59,-105,126,-112,161,-76,220,-59,281,8,455,92,565,286,-81,302],grad(-130,207,'#5a5a81','#16152f',black),null)
   p([-20,-144,39,-124,66,-118,127,-112,216,-64,123,-85,110,-69,89,-74,47,-28,20,-30],'#9cb5c9',null)
   p([47,-28,89,-74,110,-69,127,-88,212,-60,306,23,173,-33,88,46],black,null)
   end()
  }
 }else if(court){
  glow(270,300,240,'#ffbc605c')
  for(let j=0;j<4;j++){
   at(270-pan*14,341,1,t*.038*(j%2?1:-1)+j*.64)
   const d=124+j*20
   for(let h=0;h<10;h++){
    at(0,0,1,h*pi/5)
    line([0,-d,d*.57,-d*.81],j===3?'#ffd482a1':'#ffb76050',1.4)
    if(j===3)p([-4,-d,0,-d-17,4,-d,0,-d+7],amber,null)
    end()
   }
   end()
  }
  function buttress(x,y,size,side){
   at(x,y,side*size,0,size)
   // A gothic lancet with stacked carved ribs.
   p([-59,13,-47,-57,-34,-72,-34,-353,-57,-389,-26,-416,-18,-477,73,-563,219,-630,130,-526,39,-407,43,-379,30,-352,30,-78,55,-55,67,12],grad(-548,13,'#4f2855','#281630','#0e091e'),'#bf6d50',2)
   p([219,-630,110,-519,26,-405,15,-412,82,-525],'#ed9159',null)
   line([0,-432,59,-528,219,-630],amber,3)
   line([32,-377,24,-353,24,-77,51,-54,57,-21],'#e1a061',3)
   p([-27,-352,9,-352,8,-85,-27,-85],'#110b21',null)
   for(let z of [-340,-93])p([-38,z-9,35,z-9,35,z,-38,z],grad(z-9,z,'#ffca77','#754157'),black,2)
   for(let j=0;j<5;j++){
    let y=-309+j*47
    p([-15,y,0,y-23,15,y,0,y+23],black,'#c98a61',2)
    line([-5,y,0,y-10,4,y,0,y+9],j===2?teal:amber,2)
   }
   p([-58,-391,0,-413,43,-390,0,-344],'#512849',amber,2)
   p([-22,-390,0,-405,22,-390,0,-361],black,amber,1)
   star(0,-389,6,teal);glow(0,-389,42,'#00f8ff80')
   line([25,-412,60,-445,80,-452,80,-402,70,-387,80,-372,90,-387,80,-402],amber,1.5)
   p([72,-362,80,-382,88,-362,80,-336],amber,null)
   end()
  }
  for(let i of [-1,1]){
   for(let j=0;j<8;j++){
    const x=270+i*(40+j*39)-14*pan,y=528-j*12
    p([x-19,716,x-14,y,x,y-52-43*cos(j),x+17,y,x+21,718],'#432046','#7d4354',1)
    line([x,y-19,x,y+44],amber,2)
   }
   for(let j=0;j<3;j++)buttress(270+i*(105+j*71)-pan*(10+j*17),565+64*j,.48+j*.29,-i)
  }
  for(let j=0;j<15;j++){
   const y=598+8*j+1.5*j*j,w=111+17*j+j*j
   p([270-w,y,270+w,y,270+w+21,y+12+j*3,270-w-21,y+12+j*3],j%2?'#221027':'#311634',null)
   line([270-w,y,270+w,y],'#b07665',1.8)
   for(let i of [-1,1])line([270+i*w*.5,y,270+i*(w+21)*.5,y+12+j*3],amber,2.8)
  }
  for(let i of [-1,1])buttress(270+i*344-pan*39,805,1.57,-i)
 }else if(lost){
  // Darkness travels from the outer dust lanes to the last star at the hub.
  const scale=1-ruin*.33
  at(268-17*pan,395,scale,-.45+t*.041,scale*.69)
  c.globalAlpha*=cl((1-ruin)*5)
  glow(0,0,357,'#7324de88')
  for(let j=0;j<4;j++){
   let path=[]
   for(let k=0;k<67;k++){
    const d=12+4.98*k,u=j*pi/2+.097*k-.00045*k*k
    const visibility=cl((1-k/75-ruin)*8)
    if(visibility>0)path.push(cos(u)*d,sin(u)*d)
    for(let m=0;m<3;m++){
     let v=u+(next()-.5)*.36,b=d+33*(next()-.5),w=next()*2.6+.6
     let sz=cl(visibility+next()*.65-.65)*w
     if(sz>0)rect(cos(v)*b,sin(v)*b,sz,sz,m===0?'#9efbec':m===1?'#ac8dff':'#ffe3ae')
    }
   }
   if(path.length>4){
    line(path,'#5135af4d',26);line(path,'#7baefb50',11);line(path,'#ffdcaa8a',2)
   }
  }
  glow(0,0,134,'#33d1ffab');glow(0,0,73,'#ffd080fe')
  star(0,0,11, '#fff1c7')
  end()
  // A very faint rim remains after the stars disappear.
  glow(270,918,432,'#6038bb35')
 }else{
  // Broken windows into the street, bedroom, star court and lunar shelf.
  for(let i=0;i<7;i++){
   const u=i*pi*2/7+.03*sin(t*.73+i)
   at(270-pan*18,411,1,u)
   line([36,1,111,8,155,-22,208,-8,233,-15,270,7,423,-22],i%2?'#e04e7088':'#5ec4dc66',2)
   line([155,-22,188,-39,226,-39],'#bd91e283',1.2)
   end()
  }
  for(let side of [-1,1])for(let j=0;j<6;j++){
   const k=j*2+(side===1?1:0),s=.72+.19*cos(k*3)
   at(270+side*(228+31*sin(t*.58+k))-pan*41,89+155*j+17*cos(t*.73+k),s,.51*sin(k*4+t*.49))
   const poly=[-106,-90,66,-115,116,-15,63,19,38,114,-66,76,-105,29,-82,5]
   p(poly,'#160e38',null)
   c.save();c.clip()
   if(k%4===0){
    rect(-120,-120,240,240,grad(-120,100,'#480e33','#e55e49'))
    for(let q=-2;q<=2;q++){
     let x=q*53,y=-39+44*sin(q*8+k)
     rect(x-22,y,46,210,'#1f142e')
     for(let l=0;l<5;l++)for(let b=0;b<3;b++)rect(x-16+b*12,y+8+l*22,6,11,(l+b)%2?amber:'#784263')
    }
   }else if(k%4===1){
    rect(-120,-120,240,240,grad(-95,95,'#285ba3','#cf87a7'))
    oval(-21,-39,23,23,'#fff5bc')
    rect(13,-122,9,175,black);rect(-106,-18,204,9,black)
    rect(-122,42,244,99,'#432641');rect(-66,-4,81,54,black);rect(-60,1,69,39,'#777fc9')
    line([-42,47,-32,65,-9,65,-17,47],black,6)
   }else if(k%4===2){
    rect(-120,-120,240,240,grad(-120,113,'#eec869','#6c294b',black))
    for(let z of [-68,18,85]){
     p([z-34,122,z-28,-55,z,-102,z+19,-52,z+22,122],black,amber,3)
     line([z,-72,z,91],teal,2)
    }
   }else{
    oval(-18,133,188,178,grad(-38,117,'#82b7d7','#292747'),teal,4)
    for(let j=0;j<9;j++)rock(93*cos(j*12),54*sin(j*7),.68,.7*j)
   }
   c.restore();line(poly.concat(poly.slice(0,2)),k%2?teal:'#ff8876',3)
   p([-106,-90,66,-115,37,-99,-71,-40],'#ffffff3a',null)
   end()
  }
  for(let j=0;j<18;j++)rock(270+(j%2?1:-1)*(174+69*sin(t*.54+j)),j*51+19*cos(j+t),.14+.18*next(),j+t*.4)
 }
}

function earth(x,y,radius){
 at(x,y,radius/100)
 glow(0,0,136,'#359cffb0')
 oval(0,0,100,100,grad(-100,100,'#53d9f5','#13598c','#14204e','#071229'),'#86ebff',3)
 c.save();c.clip()
 const shift=7*sin(t*.08)
 at(shift,0,1)
 // Europe and Africa at the centre, the Americas recede at the western limb.
 const land=[
  [-114,-53,-83,-64,-74,-60,-67,-67,-44,-56,-54,-43,-47,-39,-72,-26,-78,-15,-85,-14,-90,-22,-102,-28],
  [-84,-10,-61,-4,-50,12,-41,17,-58,37,-69,61,-76,49,-77,28,-92,10],
  [-29,-28,-18,-37,2,-36,16,-27,28,-10,41,-10,27,6,21,30,13,38,10,51,-4,55,-12,32,-11,11,-20,3,-37,3,-43,-12],
  [-26,-41,-30,-50,-16,-52,-11,-64,-4,-66,-6,-54,2,-54,30,-75,51,-70,84,-65,111,-33,87,-27,81,-12,66,-3,64,12,53,-8,48,-15,39,-2,29,-11,24,-24,16,-21,12,-35,5,-29,-7,-43,-12,-37],
  [73,34,85,24,106,32,98,54,78,56,70,43],
  [-91,89,-48,78,2,82,40,74,92,88,29,118,-50,118]
 ]
 for(let i=0;i<land.length;i++)p(land[i],i===5?'#cfedff':grad(-69,58,'#95e7d8','#6fbda0','#416d74'),'#16364a',1.1)
 p([-16,-34,8,-34,21,-19,27,-10,-14,-11,-35,-17],'#caba76',null)
 p([15,-38,40,-44,77,-54,60,-26,37,-27],'#aeaa7e',null)
 end()
 for(let j=0;j<12;j++){
  let x=68*sin(j*18+t*.07),y=62*cos(j*7.2)-5
  p([x-45,y-5,x-9,y-1,x+2,y-4,x+35,y+1,x+9,y,x+4,y+4,x-19,y+3],'#ffffff99',null)
 }
 const shade=c.createRadialGradient(-62,-54,12,-62,-54,166)
 shade.addColorStop(0,'#84ecff00');shade.addColorStop(.48,'#170b340c')
 shade.addColorStop(.65,'#101439a6');shade.addColorStop(1,'#08081cf9')
 rect(-102,-102,204,204,shade)
 for(let i=0;i<39;i++){
  const x=46+39*cos(i*1.64),y=26+29*sin(i*4.5)
  oval(x,y,.68,.68,'#fbd380b9')
 }
 c.restore()
 oval(0,0,99,99,null,'#a0edff96',1.7)
 end()
}
