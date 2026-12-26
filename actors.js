function head(k,m=0){
let blink=cl((abs(sin(t*1.31+k+.22*sin(2.73*t)))-.019)*10)
if(k===0){
mirror(()=>{p([30,-25,61,-50,79,-91,63,-137,82,-121,100,-78,93,-39,61,5],grad(-138,0,G,'#b24534','#351331'),'#ff9770',1.5)
for(let j=0;j<6;j++)line([69+j*4-(j>3?(j-3)*10:0),-119+j*17,81+j*4-(j>3?(j-3)*11:0),-110+j*17],'#5c1c2c',3)
p([64,-134,76,-107,88,-80,83,-48,57,-4,92,-43,100,-78,82,-120],'#42132977',null)
line([63,-134,79,-91,61,-51,44,-37],'#ffd078',2)
p([37,6,96,-18,77,14,44,25],'#913249');p([46,9,83,-8,68,10],'#ff6554',null)})
p([-56,-38,-24,-63,0,-50,26,-63,57,-34,51,20,63,49,39,41,32,76,20,65,0,98,-23,66,-37,77,-42,40,-65,50,-50,11],grad(-64,87,'#a4303f','#260f26','#130e1d'),'#f5664c')
mirror(()=>{p([0,-36,29,-52,54,-29,43,-26,57,-10,13,2],'#611530',null);p([4,-6,51,-26,36,-3,14,5],'#ff5625');p([8,-6,42,-18,29,-5,15,0],'#fff6a2',null);glow(24,-9,31,'#ff4000af');p([40,2,56,-7,39,30,26,18],'#bb3843');line([6,-11,33,-33,54,-31],'#ff9563',3)})
p([-19,15,0,-5,19,15,0,26],'#14091a');p([-35,22,0,34,35,22,19,48+m*10,-19,48+m*10],'#090616')
for(let i=-3;i<=3;i++){let y=34-abs(i)*3;p([i*8-4,y,i*8+4,y,i*8,y+9+(abs(i)==3?8:0)],'#ffe5a1',null)}
mirror(()=>{p([8,49,21,52,34,37,29,64,14,69],'#722035','#d84d3c',1.5)
p([12,50,19,39,24,50],'#fcd5a4',D,1)
p([4,13,13,12,5,18],R,null)
line([19,60,11,73,7,68],'#ef7749',2)})
p([-7,43,9,42,13,67,29+sin(t*8)*6,79,21,88,3,77],'#ef3054')
}else if(k===1){
p([-46,-29,46,-31,38,23,15,63,-12,60,-36,28],grad(-32,62,'#060c21','#0c1935','#306d83'),'#84dacc')
mirror(()=>{p([6,-7,42,-15,33,8,10,13],'#050521');oval(22,-1,6,1+7*blink,B);glow(23,0,31,'#29edff99');p([14,20,37,11,22,33,15,50],'#93dbd6',null);line([37,12,22,23,16,42],'#27556b',2)})
let mouth=cl(hit(28,3)+hit(33.9,3)+hit(43.7,3)+hit(100,2)+m*.26)
oval(0,34,8-2*mouth,2+mouth*(8+3*sin(17*t)),'#010519',B,2);p([-4,5,-10,19,6,16],'#84dacc',null)
at(0,-29,1,.08*sin(t*3));p([-63,1,-40,-57,-19,-73,17,-68,41,-72,62,1],grad(-74,0,'#ffe08a','#ab5f34','#281a30'),G);for(let i=-4;i<=4;i++)line([i*9,-53,i*14,0],'#5a3032',1)
for(let j=1;j<5;j++)line([-42-j*2,-60+j*8,0,-54+j*8,42+j*2,-61+j*8],'#ffd28688',1.6)
p([-52,-26,50,-26,58,-5,-59,-4],'#104657');line([-54,-21,52,-21],B,2)
p([-123,-19,-55,-10,46,-12,119,-28,99,-5,47,12,-49,15,-103,3],grad(-22,16,G,'#8e4d29','#2f1930'),G)
line([-116,-15,-48,-5,56,-8,112,-22],'#ffe4a3',2)
p([-38,-16,-27,-28,-16,-17,-27,-7],'#37afa7',G,2)
for(let i=-8;i<=8;i++)line([i*12,-7,i*11,10-abs(i)*1.4],'#562c29',2);end()
}else{
oval(-47,9,14,18,'#e9987e',D,3);p([-48,-33,32,-44,56,-15,55,10,62,17,55,21,51,46,25,57,-23,48,-45,25],grad(-40,58,'#cf745e','#ffce99','#ffc891'))
let relief=cl(hit(91,2.6)+hit(30.6,3.3)), puzzled=cl(hit(12.3,2.7)+hit(94.3,3))
let fear=cl(m*.79+.1*sin(t*3)+.4*hit(25.6)-relief*.75)
let look=3*Math.tanh(3*sin(t*2.05+.35*cos(3*t)))
p([-45,5,-27,17,-21,40,24,56,-22,48,-45,24],'#98415a88',null)
p([-36,-14,56,-22,55,-6,27,-9,-17,1],'#71315548',null)
for(let x of [-6,37]){
 at(x,6,1,0,.06+blink*(.74+.2*fear))
 oval(0,0,13,15,W,D,2);oval(2+look,-1,8,12,'#28558a',D,2);oval(3+look,-3,6,9,D);oval(5+look,-7,3,4,W)
 line([-14,-2,-9,-12,1,-16,12,-12],D,3)
 end()
 let tilt=(fear*10-4)*(x<0?1:-1)+puzzled*4
 line([x-13,-14+tilt,x,-17,x+12,-14-tilt],D,4)
 line([x-5,24,x+4,23],'#bc6659',1)
}
p([20,9,26,17,18,18],'#cc7453',null)
let gape=max(0,fear-.38)*12+7*(hit(25,.7)+hit(57,.7)+hit(37,.55))
if(t>=78.3&&t<80.6)oval(23,35,6,5+sin(t*12)*1.6,D,'#8a3439',2)
else if(relief>.15)line([9,33,16,37,26,36,34,30],'#622036',3)
else p([8,36,14,32,28,32,32,35,25,36+gape,13,36+gape],'#44152a',D,1.5)
if(gape>2&&relief<=.15&&!(t>=78.3&&t<80.6))line([14,34,27,34],W,2)
p([-45,42,-64,14,-58,-18,-76,-11,-58,-47,-16,-61,33,-58,64,-26,36,-31,42,-16,15,-29,10,-11,-20,-29,-36,9],D)
p([-67,-32,-64,-63,-32,-90,23,-85,56,-63,61,-35],grad(-90,-30,'#ffc350','#eb4c27','#9c2030'));oval(-10,-90,17,16,G,D,3);oval(-15,-96,6,4,'#fff5cd');line([-54,-63,-32,-82,24,-77,48,-60],G,2)
p([-72,-49,53,-52,68,-25,-70,-22],'#fa6436');for(let i=-6;i<=5;i++)line([i*10,-46,i*10+4,-28],'#aa2b2d',2)
}}

// Positions are in shoulder space. Reflection applies only at the character root.
function stance(k,run){
 const phase=t*[12.8,13.8,15][k]+k*.81
 const breath=sin(t*(2.66+k*.35)+k)+.18*sin(t*6+k)
 return {phase,breath,lift:run*(1-cos(phase*2))*4+breath*(1-run)*1.6}
}
function hornPoints(x,y,s,r=0,run=0){
 const {lift,breath}=stance(0,run),angle=.028*breath
 return [-1,1].map(i=>{
 const a=(i*80*cos(angle)+65*sin(angle))*.94*s
 const b=(-44+2*breath+(i*80*sin(angle)-65*cos(angle))*.94)*abs(s)
 return [x+a*cos(r)-b*sin(r),y-abs(s)*lift+b*cos(r)+a*sin(r)]})
}
// Shared deterministic pose: drawing and props use the same local-to-stage transform.
function posePoint(x,y,s,r,lift,px,py){
 const X=px*s,Y=py*abs(s)
 return [x+X*cos(r)-Y*sin(r),y-abs(s)*lift+X*sin(r)+Y*cos(r)]
}
function poseHinge(x0,y0,x1,y1,len,side){
 const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||.001
 const h=side*Math.sqrt(max(0,len*len-.25*d*d))/d
 return [(x0+x1)*.5+dy*h,(y0+y1)*.5-dx*h]
}
function actorGeometry(k,args){
 const [x,y,s,r=0,run=0,a=0,b=0,m=.5,targets=null]=args
 const K=k===0,S=k===1,Y=k===2,H=S?156:103,L=S?158:K?99:78,A=S?41:K?65:38
 const {phase,breath:v,lift}=stance(k,run),sway=sin(phase-.78)*run
 const world=(px,py)=>posePoint(x,y,s,r,lift,px,py)
 const legs=[],arms=[]
 for(const i of [-1,1]){
  const cycle=((phase/(2*pi)+(i>0?.5:0))%1+1)%1
  const stride=cycle<.5?1-4*cycle:-cos((cycle-.5)*2*pi)
  const up=cycle<.5?0:sin(2*pi*(cycle-.5))**2
  const hip=A*.46*i,ankle=A*.73*i+run*stride*L*.47
  let depth=H+L*.94+lift-run*L*(.1+.43*up)
  const angle=run*up*.39,w=A*.34
  const vertices=K?[[-w,-8],[w*.8,-8],[w*1.25,14],[6,14],[1,3],[-3,14],[-w,14]]:
   [[-w,-10],[w*.7,-10],[w,0],[w*1.65,5],[w*1.6,12],[-w,12]]
  const points=()=>vertices.map(([px,py])=>world(ankle+px*cos(angle)-py*sin(angle),depth+px*sin(angle)+py*cos(angle)))
  let sole=points(),point=sole.reduce((a,b)=>a[1]>=b[1]?a:b)
  if(abs(s)>.001&&abs(r)<.78){
   // Both stance soles share one floor plane, independent of x and torso
   // tilt; the other sole follows the same plane minus its swing height.
   // This removes the support switching/jump caused by rotating both legs
   // around a raised shoulder. Large intentional falls stay uncorrected.
   const baseline=y+abs(s)*(H+L*.94+(K?14:12)-run*L*.1)*cos(r)
   const desired=baseline-abs(s)*run*L*.43*up
   depth+=(desired-point[1])/(abs(s)*cos(r))
   sole=points();point=sole.reduce((a,b)=>a[1]>=b[1]?a:b)
  }
  const [kx,ky]=poseHinge(hip,H,ankle,depth,L*.506,i*(1-run)+run)
  legs.push({side:i,hip,ankle,depth,kx,ky,angle,w,sole,point,contact:run<.05||cycle<.5})
 }
 for(let i of [-1,1]){
  const d=i<0?a:b,l=S?86:K?56:46,w=K?23:S?13:15
  const sx=i*A,sy=14,angle=-i*(.25+d*.81+v*.04)+run*i*sin(phase+.92)*.54
  const fore=angle-i*(.28+.09*sin(t*4)+d*.33)-run*.32
  let ex=sx-l*sin(angle),ey=sy+l*cos(angle),wx=ex-l*sin(fore),wy=ey+l*cos(fore)
  let handAngle=fore+i*.13
  if(targets?.[i<0?0:1]){
   const [tx,ty]=targets[i<0?0:1],dx=tx-x,dy=ty-y+abs(s)*lift
   const gx=(dx*cos(r)+dy*sin(r))/s,gy=(dy*cos(r)-dx*sin(r))/abs(s)
   // Solve the wrist, not the palm: compensate the grip offset before IK.
   for(let j=0;j<4;j++){
    wx=gx+12*sin(handAngle);wy=gy-12*cos(handAngle)
    const dist=Math.hypot(wx-sx,wy-sy)
    if(dist>2*l){wx=sx+(wx-sx)*2*l/dist;wy=sy+(wy-sy)*2*l/dist}
    ;[ex,ey]=poseHinge(sx,sy,wx,wy,l,i)
    handAngle=Math.atan2(ex-wx,wy-ey)
   }
  }
  const grip=world(wx-12*sin(handAngle),wy+12*cos(handAngle))
  arms.push({side:i,d,l,w,sx,sy,ex,ey,wx,wy,handAngle,grip})
 }
 return {root:[x,y],x,y,s,r,run,m,targets,K,S,Y,H,L,A,lift,v,sway,legs,feet:legs,arms}
}
function getHandPosition(k,args,side){return actorGeometry(k,args).arms.find(a=>a.side===side).grip}
function drawActorHand(k,arm,grasp=false){
 const K=k===0,S=k===1,Y=k===2,{side:i,d,w,wx,wy,handAngle}=arm
 at(wx,wy,w/16,handAngle,1)
 if(Y){
  p([-12,-3,12,-3,15,13,8,24,-8,25,-15,17,-15,12,-20,6,-17,1],grad(0,23,'#ff7436','#902743'))
  line([-10,3,10,3],G,3)
 }else{
  const skin=S?'#8bdedb':'#a6293c',curl=grasp?.34:d>.7?.25:.06
  p([-12,-3,12,-3,15,12,9,21,-10,19,-15,7],skin,D,2)
  p([-11,2,10,6,11,16,-8,16],'#40163566',null)
  for(let j=-1.5;j<=1.5;j++){
   let len=(grasp?11:17)-abs(j-.3)*3
   at(j*6.4,14,1,-j*curl)
   p([-3,0,3,0,3,len-5,0,len,-3,len-3],skin,D,1.4)
   if(K)p([-3,len-4,3,len-5,4,len+2,0,len+11],G,D,1)
   end()
  }
  at(-i*12,4,1,i*.8);p([-4,0,4,0,4,11,-2,16,-5,11],skin,D,1.4);end()
 }
 end()
}
function gripOverlay(k,args,side){
 const g=actorGeometry(k,args)
 at(g.x,g.y-abs(g.s)*g.lift,g.s,g.r,abs(g.s))
 drawActorHand(k,g.arms.find(a=>a.side===side),true)
 end()
}
function actor(k,x,y,s,r=0,run=0,a=0,b=0,m=.5,targets=null){
 if(!s)return
 const g=actorGeometry(k,[x,y,s,r,run,a,b,m,targets])
 const {K,S,Y,H,L,A,v,lift,sway}=g
 const F=K?'#591a31':S?'#185072':'#223458',E=K?'#ff6844':S?'#7ceaff':'#95cfff'
 at(x,y-abs(s)*lift,s,r,abs(s))
 function segment(x1,y1,x2,y2,w,f,detail=false){
  const length=Math.hypot(x2-x1,y2-y1)
  at(x1,y1,1,Math.atan2(x1-x2,y2-y1))
  p([-w,0,-w*.75,length,0,length+w*.38,w*.8,length,w,0,0,-w*.7],f,D,3)
  line([-w,0,-w*.75,length],E,1.8)
  p([0,-w*.5,w,0,w*.8,length,2,length],'#090c2455',null)
  if(detail)for(let j=0;j<3;j++)line([-w*.72,length-6-j*6,w*.78,length-6-j*6],K?G:E,2)
  end()
 }
 for(const {side:i,hip,ankle,depth,kx,ky,angle,w} of g.legs){
  segment(hip,H,kx,ky,A*.37,i<0?'#171630':F)
  segment(kx,ky,ankle,depth,A*.32,i<0?'#241631':F,true)
  at(ankle,depth,1,angle)
  if(K){
   p([-w,-8,w*.8,-8,w*1.25,14,6,14,1,3,-3,14,-w,14],grad(-8,14,'#772438','#190f21'),D,3)
   line([-w,-6,1,-2,w,-6],G,2)
   line([7,2,13,10,22,11],'#cd6147',2)
  }else{
   p([-w,-10,w*.7,-10,w,0,w*1.65,5,w*1.6,12,-w,12],D,E,1.5)
   line([-w,9,w*1.5,9],'#a0bed1',2)
  }
  end()
 }
 if(K&&t<84&&!(t>=46.6&&t<54.5)&&!(t>=41&&t<46.6))basket(-73,58,1.04,.21+sway*.12)
 if(S&&t<91)bag(-56,77,1.18,.15+sway*.24)
 if(Y){
  const drift=6*sin(t*4)+sway*9
  p([-21,6,-70,17+drift,-93,8+drift,-80,33+drift,-27,30],'#dc3c34')
  line([-68,19+drift,-82,16+drift,-74,28+drift],G,2)
 }
 p([-A,2,0,-23,A,4,A*.67,H*.56,A,H+6,0,H+20,-A,H+5,-A*.71,H*.57],grad(0,H,F,D,F),E,2)
 p([-19,-34,20,-34,15,11,-15,11],K?'#51152a':S?'#387382':'#bf755d')
 if(S){
  const flap=sin(t*4)*4+run*11
  p([-57,0,46,-8,71,63,39,51,28,91,4,74,-8,95,-11,88,-27,105,-43,65,-72-flap,77+sway*11],grad(0,97,'#268793','#102342'),B)
  p([-40,5,-30,85,-8,56],'#11274888',null)
  for(let j=0;j<4;j++)line([-55,12+j*10,0,49+j*10,50,7+j*10],j%2?G:'#62d4cd',2)
  p([-8,29,0,19,8,29,0,40],B,D,2)
  line([-24,106,-14,122,-4,108,12,115,28,94],'#326582',3)
 }
 if(K){
  mirror(()=>{for(let j=0;j<4;j++)p([0,9+j*14,61,3+j*15,39,30+j*14,0,44+j*14],'#361427','#9a3540')
   line([51,0,0,63],'#190f1d',14);line([51,0,0,63],'#a65532',8)
   for(let j=0;j<4;j++)oval(39-j*8,15+10*j,2,2,G)
  })
  rect(-53,76,106,13,D);rect(-12,73,24,19,G);rect(-8,77,16,11,D)
  for(let j=0;j<9;j++){const y=87+14*sin(j*pi/8);oval(11+j*6,y,4,5,null,'#b7c3d5',2)}
  bell(-38,89,.7);bell(0,48,1.1)
 }
 if(Y){
  for(let j=0;j<3;j++)line([-27,45+j*21,3,49+j*21,29,44+j*21],'#415478',2)
  line([6,2,6,103],W,2)
  rect(4,41,5,9,G)
  mirror(()=>line([14,84,25,73],'#8098bb',3))
  p([-51,-8,49,-8,38,25,0,37,-44,19],'#ff633d')
  line([-38,15,2,26,37,14],G,3)
 }
 at(0,-44+v*2,S?.86:K?.94:.73,v*.028+(Y?-.11*m:0))
 head(k,m)
 end()
 for(const arm of g.arms){
  const {side:i,w,sx,sy,ex,ey,wx,wy}=arm
  segment(sx,sy,ex,ey,w,F)
  if(K){
   at(sx,sy,i,0,1)
   p([-30,-5,-17,-30,1,-16,30,-30,25,13,37,31,8,21,-14,33],grad(-30,35,'#eb6544','#60152b'),E)
   p([-5,-6,22,-19,12,2,19,12,2,6],'#ad3731',null)
   end()
  }
  segment(ex,ey,wx,wy,w*.86,F,true)
  drawActorHand(k,arm,!!targets)

 }
 end()
}
function dogGeometry(args){
 const [x,y,s,sleep=false,run=1]=args
 const pace=t*15.5,speed=sleep?0:run,lift=speed*(1-cos(pace*2))*3,base=sleep?14:0
 const feet=[]
 for(const layer of [-1,1])for(const i of [-1,1]){
  const off=pace+layer*pi/2+i*.94,px=i*31+layer*6
  const step=sin(off)*speed,ankle=px+step*18+(sleep?10:5)
  const foot=31-base+lift-max(0,cos(off))*speed*16
  const sole=[[ankle-6,foot-4],[ankle+5,foot-4],[ankle+12,foot],[ankle+9,foot+4],[ankle-6,foot+4]].map(([X,Y])=>[x+s*X,y+(base-lift+Y)*abs(s)])
  const point=sole.reduce((a,b)=>a[1]>=b[1]?a:b)
  feet.push({layer,side:i,px,step,ankle,foot,sole,point,contact:speed<.05||cos(off)<=0})
 }
 return {feet,pace,speed,lift,base}
}
function dog(x,y,s,sleep=false,run=1){
 const {feet,pace,speed,lift,base}=dogGeometry([x,y,s,sleep,run]),breathing=sin(3.1*t)
 at(x,y+(base-lift)*abs(s),s,0,abs(s))
 const wag=sleep?breathing*2:sin(7.8*t)*12
 line([-37,-7,-66,-16+wag,-77,-39+wag],D,17)
 line([-37,-7,-66,-16+wag,-77,-39+wag],'#b95c34',10)
 line([-74,-33+wag,-78,-42+wag],'#fecc87',9)
 function paws(layer){
  for(const {side:i,px,step,ankle,foot} of feet.filter(f=>f.layer===layer)){
   const bone=[px,-3,px-i*(9+step*4),foot*.52,ankle,foot]
   const fur=layer===1?'#c96e38':'#703334'
   line(bone,D,15);line(bone,fur,10)
   p([ankle-6,foot-4,ankle+5,foot-4,ankle+12,foot,ankle+9,foot+4,ankle-6,foot+4],layer===1?'#ffca83':'#8e4d36')
  }
 }
 paws(-1)
 oval(0,-5,55,23+breathing*2,'#aa5432',D,3)
 p([-49,-13,-21,-28,13,-29,44,-37,42,-6,19,4,-10,-9],D)
 p([-7,9,23,-15,42,-4,32,14,6,17],'#ffbd70',null)
 paws(1)
 at(sleep?39:43,sleep?-2+breathing*1.5:-32+3*speed*sin(pace),1,sleep?.26:.09*speed*sin(pace-.14))
 const flap=sleep?9:7*sin(pace-.85)
 p([-26,-7,-35,-43+flap,-4,-18,13,-42-flap,22,-8,47,0,39,23,10,29,-16,22],'#d8793b')
 p([-27,-12,-30,-32+flap,-12,-17],'#85353a',null)
 p([-25,-25,-3,-14,25,-18,18,6,-7,12],D)
 p([14,4,39,-2,45,10,38,22,12,19],'#ffc477')
 if(sleep)line([2,-6,10,-2,17,-6],G,2)
 else{oval(10,-6,6,6,G);oval(12,-6,3,4,D);oval(13,-8,1,1,W);line([0,-13,15,-16],G,2)}
 oval(42,2,8,6,D)
 if(speed>.1)p([20,12,38,15,33,29,25,26],'#fc5e5e')
 line([15,11,23,15,40,15],D,3);line([-24,17,5,31],R,8);oval(3,32,4,5,G,D)
 end();end()
}
