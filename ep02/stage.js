// Sovereign / Snooze. All shots use a seekable absolute clock.
function ripple(x,y,a,color=B,span=1){
 if(a<0||a>span)return
 c.save()
 for(let j=0;j<4;j++){
  let h=cl(a/span*1.36-j*.12)
  c.globalAlpha=(1-h)*.85
  oval(x,y,3+h*355,2+h*257,null,color,6*(1-h)+.4)
 }
 c.restore()
}
function splitSky(x,y,f){
 if(f<=0)return
 at(x,y,f)
 glow(0,0,288,'#ff283985')
 p([-11,-318,33,-201,-7,-166,110,-58,77,-49,126,30,55,83,66,125,-27,275,-9,138,-98,62,-84,25,-134,-45,-52,-136,-63,-169],grad(-310,264,'#ff3829','#440424',D,'#f12730'),'#ffb75e',3)
 line([-8,-254,-2,-204,-36,-185,-88,-240,-83,-211,-164,-243],'#ff8c73',3)
 line([90,-72,143,-106,190,-105,270,-141],'#ff9b58',2)
 end()
}
function fragments(x,y,age,power=1){
 if(age<0||age>2.1)return
 for(let i=0;i<33;i++){
  let d=age*(.38+.62*abs(sin(i*43)))*power
  at(x+cos(i*5)*d*277,y+sin(i*5)*d*242+136*d*d, (.25+abs(sin(i*61)))*max(0,1-age/2.1),i+age*5)
  p([-8,-7,12,-2,2,12,-6,7],i%3?'#392243':'#ffd470','#ff8260',1)
  end()
 }
}
function openGate(x,y,s,r=0){
 at(x,y,s,r);glow(0,0,100,'#75fff794')
 oval(0,0,22,88,D,B,4)
 for(let i=0;i<18;i++){let a=t*3+i*pi/9;oval(26*cos(a),93*sin(a),3,4,i%2?B:G)}
 end()
}
function links(x,y,X,Y,sag=0){
 let n=Math.ceil(Math.hypot(X-x,Y-y)/13)
 for(let j=0;j<n;j++){
  let u=(j+.5)/n
  at(x+u*(X-x),y+u*(Y-y)+sin(pi*u)*sag,1,Math.atan2(Y-y+pi*cos(pi*u)*sag,X-x))
  for(let [f,w] of [[D,8],['#ed233e',5],['#ffca76',1.6]])oval(0,0,11,j%2?3:6,null,f,w)
  end()
 }
}
function pipePart(x,y,s,r=0,bell=false){
 at(x,y,s,r)
 rect(-33,-6,63,12,D);rect(-31,-4,59,8,'#c37935');rect(-31,-4,59,3,G)
 for(let j=-2;j<=2;j++)oval(j*10,0,2,2,D)
 if(bell)p([21,-5,37,-14,37,14,21,5],G,D,2)
 end()
}
function mobile(x,y,s,state,r=0){
 at(x,y,s,r);glow(0,0,218,'#67dbff46')
 p([-105,-198,-91,-212,91,-212,105,-198,105,193,89,209,-89,209,-105,193],D,'#9bafcc',4)
 rect(-96,-193,192,380,grad(-193,187,'#1a5682','#10152c','#342048'));rect(-29,-199,58,10,D)
 rect(-28,192,56,3,W)
 if(state===2){
  txt('07:05',-59,-160,16,W,59,2)
  oval(0,-108,36,36,D,'#fa7849',2);at(0,-103,.32);kingFace(.44);end()
  txt('АЛЫЙ КОРОЛЬ',0,-42,24,G,171,3)
  let words=['Я СОГЛАСЕН','НА ЛЮБЫЕ УСЛОВИЯ.','ТОЛЬКО НЕ ЖМИ','«ПОВТОРИТЬ»!']
  words.forEach((w,i)=>{if(t>=[109.65,110.8,112.55,113.31][i])txt(w,0,-3+27*i,19,i>1?R:W,166,2)})
 }else{
  txt('БУДИЛЬНИК',0,-132,21,B,166,2)
  txt(state?'07:05':'07:00',0,-53,64,W,168,2)
  at(0,29,.85,.12*sin(t*42));oval(0,0,52,52,D,G,5)
  for(let i=0;i<12;i++){c.rotate(pi/6);rect(-1,-44,3,7,W)}
  line([-22,16,0,0,0,-33],W,5);oval(0,0,5,5,G);end()
 }
 rect(-81,115,162,43,state===2?'#a72542':'#eb572c')
 txt(state===2?'ПОВТОРИТЬ':'ЕЩЁ 5 МИНУТ',0,145,22,W,141,2)
 if(t>16.3&&t<18.5||t>113.7){
  let tap=t<20?ease(16.3,.56)*(1-ease(17,.73)):.85*ease(113.7,1.15)
  at(131-106*tap,259-117*tap,1,-.41)
  p([-24,180,-45,109,-44,63,-31,46,-21,51,-15,4,-5,-11,10,-10,18,-1,19,52,54,70,64,123,58,177],grad(0,173,'#ffe5bc','#cc694f'),D,4)
  oval(1,5,9,11,'#ffdfbb');end()
 }
 end()
}
function platform(x,y,s,r){
 at(x,y,s,r)
 p([-125,0,122,0,82,26,70,21,21,60,-43,39,-60,49,-96,25],'#403958',D,4)
 line([-120,1,120,1],'#afb8dc',6);line([0,2,-19,25,-7,43],D,5)
 for(let i=-4;i<=4;i++)line([i*24,-4,i*24+6,2],G,4)
 end()
}
function stage(){
 const j=lines.findLastIndex(l=>t+.00001>=l[0]),begin=lines[j][0],q=t-begin,duration=(lines[j+1]?.[0]||115)-begin
 const u=cl(q/duration),e=gsap.parseEase('sine.inOut')(u),pan=e*2-1
 const h=hit(30.7,.28)+hit(46.6,.26)+hit(55.6,.3)+hit(73.7,.3)+hit(95.8,.2)+hit(99.6,.26)
 const bob=sin(t*3), sway=sin(t*1.7)
 function H(x,s,emotion,run=0,phone=false,r=0,arms=.25,y=635){
  oval(x,y,abs(s)*67,abs(s)*9,'#09081e85')
  return hero(x,y,s,emotion,run,phone,r,arms)
 }
 function K(x,s,pose='idle',f=0,y=635){
  oval(x,y,abs(s)*107,abs(s)*14,'#0e061785')
  return king(x,y,s,pose,f)
 }
 function close(em,sz=2.3){
  let scale=sz*(1+e*.08)
  hero(247,449+scale*228/.73,scale/.73,em,0,false,.008*sway)
 }
 function bust(heat,hurt){
  p([-222,342,-162,188,-130,79,-55,41,0,27,64,42,133,79,171,190,220,342],grad(43,187,'#95263a','#10071d'),D,4)
  mirror(()=>{p([0,93,71,57,125,32,119,76,161,108,85,105,0,138],'#5f142f','#d14232',2)
   line([0,96,67,75,117,46],G,2);line([0,141,53,115,89,117],R,2)})
  kingFace(heat,hurt)
 }
 function lens(x,y,r,open){
  at(x,y,r/100)
  let w=5+open*52
  p([-100,0,-53,-w*.88,3,-w,53,-w*.76,100,0,55,w*.71,0,w,-58,w*.84],grad(-54,54,'#ca9e59','#ffe6a6','#8d5299'),D,5)
  oval(0,0,27*open,51*open,'#050827',B,2);glow(0,0,39*open+1,'#76e9ff70');end()
 }
 at(270+h*6*sin(t*121),449+h*6*cos(t*111),1+.022*e,.008*h);c.translate(-270,-449)
 if(j<8||j===45||j>=47){
  locationArt('room',pan)
  if(j===45){close('relief',2.14)}else if(j===6){
   let a=H(240,1.32,j===6?'confused':'relief',0,true,.035*bob)
   if(j===6)ripple(...a.phone,q%1,B,1.4)
  }else mobile(261,418,1.1,j>=47?2:0,.055*pan)
 }else if(j<12){
  if(j===9){at(270,427,1.55,.095);c.translate(-356,-460)}
  locationArt('square',pan,j>9?.2*ease(23,2):0)
  if(j<10){
   let kneel=ease(19.35,1.25)
   for(let i=0;i<6;i++){
    let x=40+51*i,y=595+17*(i%2)
    at(x,y,.8+.13*(i%2))
    oval(0,0,27,5,'#170d2777')
    line([-14,0,0,-36+28*kneel,13,-2],D,15)
    at(0,-30+22*kneel,1,1.1*kneel)
    p([-19,0,-14,-53,13,-52,16,0],i%2?'#392444':'#213255')
    oval(0,-66,14,16,D);end();end()
   }
   let bow=ease(21.5,1);at(393-pan*21,541,1,0)
   rect(-50,-8,100,18,D);line([-31,-10,-4,-75+54*bow,28,-9],'#3c3950',24)
   at(0,-70+49*bow,1,-1.2*bow)
   p([-27,0,-44,-86,0,-100,44,-86,26,0],grad(-100,0,'#dfbb82','#524351'))
   p([-27,-85,-23,-146,14,-151,27,-129,15,-83],'#a88a6a')
   line([-34,-77,-62,-119,-82,-187],'#ecc481',15);end();end()
   if(j===9){fragments(392,500,q,.55);end()}
  }else{
   splitSky(284,405,ease(23,.65));let power=ease(23.16,.93)
   if(power>.001){let k=K(308,-.99*power,'threat',ease(25.2,.85));if(j===11)ripple(...k.hand,q-.6,R,1.7)}
   if(j===11)H(92,.59,'fear',0,false,-.07,.58)
  }
 }else if(j<14){
  locationArt('street',pan,.25+.75*ease(30,.88))
  let fold=ease(30,.97)
  if(fold>0){
   at(270,626,1,-fold*1.23);p([0,0,464,-50,464,43,0,48],'#302847','#ff9463',3)
   for(let i=0;i<7;i++)rect(i*70,0,36,7,G);end()
   fragments(390,565,q-.48)
  }
  if(j===12)close('shock',2.49);else H(209-54*fold,1.05,'shock',0,true,-.18*fold,.43+fold)
  if(j===12)ripple(75,256,q-.32,B,1.52)
 }else if(j<25){
  if(j===16||j===20||j===23){
   let magnify=j===16?1.68:j===20?1.48:1.65
   at(270,430,magnify+(j===20?.1:0)*e,j===16?-.09:j===20?.11:0);c.translate(j===16?-347:j===20?-193:-270,j===16?-317:-422)
   locationArt('roof',pan);end()
   rect(0,0,540,960,j===16?'#07294f55':'#52042971')
  }else locationArt('roof',pan)
  if(j===14)H(115+279*u,.97,'fear',1,true,.12,.21)
  if(j===15||j===16){
   let f=ease(35,2.2);piper(j===15?317:236,j===15?335-31*f+9*bob:411+9*bob,j===15?1+f*.91:2.79,-.07)
   if(j===16){piper(79,272+14*sway,.66);piper(455,542+8*bob,-.79);ripple(405,395,q%1.4,B,1.5)}
   if(j===15)H(116,.88,'confused',0,true,-.035)
  }
  if(j>=17&&j<=20){
   let a=ease(40.62,.89),b=ease(44.1,1.67),wrap=ease(45.63,.84)
   if(j===20){rect(-40,620,620,337,grad(620,830,'#40334a','#110c23'));rect(-40,620,620,6,'#ff9c72')}
   let k=K(j===20?255:157,j===20?1.08:.84,wrap?'hurt':'attack',wrap||a)
   if(j!==20)H(445,.63,'shock',0,true,-.055,.6)
   let X=k.hand[0]+(367-k.hand[0])*a,Y=k.hand[1]+(492-k.hand[1])*a
   if(j===18)piper(355,253+7*bob,-.93)
   if(t>=41.27&&j!==20)openGate(374,492,ease(41.27,.34))
   if(t>=42.6&&t<44.1)ripple(301,253,t-42.6,B,1.5)
   if(j!==20)links(...k.hand,X,Y,-27*a)
   if(b>0&&j!==20){openGate(42,435,b);links(42,435,42+173*b,435-34*b,-61*b)}
   if(wrap>0){let left=j===20?161:95;for(let i=0;i<3;i++)links(left,(j===20?401:460)+i*29,left+(j===20?181:137)*wrap,(j===20?426:485)+i*29,9);fragments(187,466,t-46.47,.62)}
  }
  if(j===21){H(175,1.16,'hope',0,true);piper(402,342+14*bob,-1.45);ripple(310,345,q-.1)}
  if(j===22){
   H(342,.92,'hope',0,true)
   let fall=sin(pi*u);for(let i=0;i<5;i++){let x=30+fall*158,y=218+63*i+87*fall;at(x,y,1,t*5+i);p([-12,6,-3,-26,9,4,3,15],R,G);end()}
   openGate(223,433,.96,.1)
  }
  if(j===23){at(262,473,2.67+e*.26,-.04);bust(.86,0);end()}
  if(j===24){
   let f=ease(55.46,1.58);let k=K(153,.72,'rage',ease(54.6,.69))
   let y=635-172*f,x=394-35*f
   links(...k.hand,x-59,y,35*(1-f))
   platform(x,y,.94,.04*f);H(x,.72,'shock',0,true,-.14*f,.8,y)
   fragments(x,634,t-55.46)
  }
 }else cosmosShot(j,q,u,e,pan)
 end()
 for(let atTime of [14,32.6,57.6,64.94,76.5,103.4]){
  if(t>=atTime&&t<atTime+.28)rect(0,0,540,960,'rgba(20,10,43,'+.83*hit(atTime,.28)+')')
 }
 if(h)rect(0,0,540,960,'rgba(255,183,92,'+.16*h+')')
 function cosmosShot(j,q,u,e,pan){
  if(j===25){
   locationArt('sky',pan)
   let x=274+21*sway,y=595-e*86
   platform(x,y,1.31-.48*e,.045*sway);H(x,1-.33*e,'shock',0,true,.09*bob,1.37,y)
   for(let i=0;i<17;i++){
    at(29+((i*177)%512),((i*83+t*252)%1060)-40,.3+(i%4)*.24,i+t*2)
    p([-8,-21,23,4,-7,21,-21,0],'#273656','#f6a490');end()
   }
  }else if(j<29){
   spaceArt('orbit',pan)
   let away=ease(59.64,2.69),wake=ease(62.42,2.15),r=179-148*away
   if(j>=27){
    let scale=2.45-1.34*wake
    az(270,404,scale,.18+e*.14)
    lens(270,404,108*scale,.75)
   }
   earth(270,404,r*(1-.78*wake))
   if(j===28){
    piper(75,540+13*bob,.69);piper(439,312+14*sway,-.62)
    platform(267,647,.53,0);H(268,.3,'shock',0,true,.03,.48,647)
   }
  }else if(j<=32){
   spaceArt('court',pan)
   if(j===29){
    az(328,335,.81,.2);piper(442,517+9*bob,-.74)
    platform(131,633,.95,0);H(130,1.04,'confused',0,true,-.04,.35,633)
   }
   if(j>=30){
    let windup=ease(71.1,1.67),slash=ease(73.18,.53),broken=ease(73.67,.57),flight=ease(73.75,1.54)
    let k=K(129,.86,'attack',.3*windup+.7*slash,608)
    let px=425+32*flight,py=402+6*bob-150*flight
    if(flight<.98)piper(px,py,-1.26*(1-flight),.65*flight)
    if(windup>0&&broken<1){
     let [x,y]=k.hand,angle=-1.05+1.10*slash
     at(x,y,windup*(1-broken),angle)
     p([0,-8,136,-17,188,0,154,8,0,10],grad(-17,11,'#ffec84',R,'#86123a'),'#ffb047')
     line([0,-5,161,0],W,3);end()
    }
    if(broken>0){
     fragments(366,395,t-73.62,.68)
     pipePart(368-62*broken,395+133*broken,1.02,-2*broken)
     pipePart(375+66*broken,395+182*broken,1.03,2.3*broken,true)
    }
    if(j===32){glow(319,492,227,'#020516ab');txt('…',338,343,78)}
   }
  }else if(j<=35){
   spaceArt('void',pan,ease(78.66,1.74));if(j===35)splitSky(266,419,.92)
   if(j===33){
    az(270,422,1.44,.6+.39*e)
    lens(270,425,136,.04+.96*ease(76.6,1.19))
   }else if(j===34){
    az(270,412,1.26-.97*e,1)
    for(let i=0;i<12;i++){
     let a=i*2.4+t*.22,r=57+i*21
     glow(270+r*cos(a),422+r*sin(a),1+28*cl(1.6-e*2-i*.06),'#fff7daee')
    }
   }else{
    at(258,466,2.74-.24*e,.07*sway);bust(.14,.88);end()
   }
  }else if(j<=43){
   spaceArt('rift',pan)
   if(j===36){
    let k=K(179,.99,'threat',ease(83.14,.94),627)
    let [x,y]=k.hand,g=ease(83.1,.87)
    for(let i of [-1,1])pipePart(392+(x-392)*g+i*(62-g*33),604+(y-604)*g,1.02,(1-g)*i*2.2,i>0)
    if(t>84.5)ripple(x,y,t-84.5,R,.6)
   }else if(j===37){
    openGate(389,324,1-e*.96,.23)
    for(let i=0;i<8;i++)oval(389-11*i+e*87,406-i*12-e*69,4,2,G)
    platform(165,623,1,0);H(165,1.21,'confused',0,true,.05,.9,623)
   }else if(j===38){
    platform(216,624,1.22,0);let a=H(218,1.29,'shock',0,true,.02,.42,624)
    ripple(...a.phone,q-.52,G,1.38)
   }else if(j===39){
    mobile(264,416,1.06+.04*e,1,.03*sin(t*34))
    ripple(260,438,q%1,B,1.2)
   }else if(j===40){
    az(340,344,.86,.91-.4*e)
    platform(127,640,.88,0);let a=H(127,.87,'hope',0,true,0,.36,640)
    ripple(...a.phone,q%1.2,B,1.31);ripple(...a.phone,q-.9,G,1.6)
   }else if(j===41||j===42){
    let charge=ease(94.73,.97),back=ease(96.6,.98)
    let k=K(131,.87,'attack',charge-.8*back,615)
    platform(435,626,.77,0)
    let a=H(435,-.68,'fear',0,true,-.025,.63,626)
    let [x,y]=a.phone,[X,Y]=k.hand,f=ease(95.41,.45)
    let b=x+(X-x)*back,v=y+(Y-y)*back
    pipePart(X,Y,.87,.14,true)
    if(f>0){
     let tipX=X+(b-X)*f,tipY=Y+(v-Y)*f
     line([X,Y,tipX,tipY],D,19);line([X,Y,tipX,tipY],R,12);line([X,Y,tipX,tipY],G,4)
     glow(tipX,tipY,79,'#ff8f40be')
    }
    ripple(x,y,t-95.81,B,1.31)
    if(j===42){glow(b,v,90,'#7cf8ffcd');ripple(b,v,q-.65,B,.9);fragments(X,Y,q-.87,.53)}
   }else{
    let f=ease(98.41,1.19)
    at(234-17*f,463,2.15-.22*f,-.07+.1*f)
    bust(.67,f)
    let X=190-175*f,Y=84-55*f
    pipePart(X+30,Y,1,.09);pipePart(X+91,Y+6,1,.09,true)
    end()
    fragments(250,514,q-1.01,.6)
    ripple(472,534,q-1.33,G,1.26)
   }
  }else if(j===44){
   spaceArt('court',pan);az(268,400,1.03,.83-.81*e);lens(268,400,99,1-e)
   piper(104,575+.7*bob,.57);piper(423,575+3*bob,-.61)
  }else{
   spaceArt('court',pan)
   az(267,311,.68,.09)
   let k=K(239,.72,'block',.74,654)
   pipePart(k.eyes[0]+25,k.eyes[1]+22,1,.07)
   pipePart(k.eyes[0]+84,k.eyes[1]+26,1,.07,true)
   piper(86,481+10*bob,.76);piper(445,481+10*sway,-.76)
   ripple(k.eyes[0]+105,k.eyes[1]+25,q%1.47,G,1.64)
  }
 }


}

