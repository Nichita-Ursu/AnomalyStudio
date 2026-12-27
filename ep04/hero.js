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
let mouth=.7+.2*sin(t*4)
oval(0,34,8-2*mouth,2+mouth*(8+3*sin(17*t)),'#010519',B,2);p([-4,5,-10,19,6,16],'#84dacc',null)
at(0,-29,1,.08*sin(t*3));p([-63,1,-40,-57,-19,-73,17,-68,41,-72,62,1],grad(-74,0,'#ffe08a','#ab5f34','#281a30'),G);for(let i=-4;i<=4;i++)line([i*9,-53,i*14,0],'#5a3032',1)
for(let j=1;j<5;j++)line([-42-j*2,-60+j*8,0,-54+j*8,42+j*2,-61+j*8],'#ffd28688',1.6)
p([-52,-26,50,-26,58,-5,-59,-4],'#104657');line([-54,-21,52,-21],B,2)
p([-123,-19,-55,-10,46,-12,119,-28,99,-5,47,12,-49,15,-103,3],grad(-22,16,G,'#8e4d29','#2f1930'),G)
line([-116,-15,-48,-5,56,-8,112,-22],'#ffe4a3',2)
p([-38,-16,-27,-28,-16,-17,-27,-7],'#37afa7',G,2)
for(let i=-8;i<=8;i++)line([i*12,-7,i*11,10-abs(i)*1.4],'#562c29',2);end()
 }else heroFace('fear')
}
function heroFace(emotion='fear',phone=false){
const blink=cl((abs(sin(t*1.31+2+.22*sin(2.73*t)))-.019)*10)
const shock=emotion==='shock',relief=emotion==='relief',hope=emotion==='hope',puzzled=emotion==='confused'
const fear=shock?1:emotion==='fear'?.76:puzzled?.36:.17
const look=phone?4:2.8*Math.tanh(3*sin(t*2.05+.35*cos(3*t)))
const gaze=phone?3:shock?-3:hope?-2:1.3*sin(3*t)
oval(-47,9,14,18,'#e9987e',D,3);p([-48,-33,32,-44,56,-15,55,10,62,17,55,21,51,46,25,57,-23,48,-45,25],grad(-40,58,'#cf745e','#ffce99','#ffc891'))
p([-45,5,-27,17,-21,40,24,56,-22,48,-45,24],'#98415a88',null)
p([-36,-14,56,-22,55,-6,27,-9,-17,1],'#71315548',null)
for(let x of [-6,37]){
 at(x,6,1,0,.06+blink*(.74+.2*fear))
 oval(0,0,13,15,W,D,2);oval(2+look,gaze-1,8,12,'#28558a',D,2);oval(3+look,gaze-3,6,9,D);oval(5+look,gaze-7,3,4,W)
 line([-14,-2,-9,-12,1,-16,12,-12],D,3)
 end()
 let tilt=(fear*10-4)*(x<0?1:-1)+puzzled*5
 line([x-13,-14+tilt,x,-17-(puzzled&&x<0?4:0),x+12,-14-tilt],D,4)
 line([x-5,24,x+4,23],'#bc6659',1)
}
p([20,9,26,17,18,18],'#cc7453',null)
if(t>=90)line([10,36,18,34,31,36],D,4)
else if(hope)line([10,36,17,38,26,37,33,33],D,3)
else if(shock)oval(21,36,9,10+1.5*sin(t*8),D,'#ae4e42',2)
else if(relief||hope){
 p([7,32,19,35,35,30,29,40,20,42,13,40],D)
 line([12,34,22,36,31,33],W,2.6)
}else if(puzzled)line([10,36,15,33,23,35,31,33],D,3.6)
else{
 p([7,36,14,30,28,30,34,36,25,41+sin(t*6),12,39],'#44152a',D,1.5)
 line([14,32,27,32],W,2)
 line([16,38,22,38],'#ef6755',2)
}
p([-45,42,-64,14,-58,-18,-76,-11,-58,-47,-16,-61,33,-58,64,-26,36,-31,42,-16,15,-29,10,-11,-20,-29,-36,9],D)
// Sunlit orange cap, swept fringe and the channel's star pin.
p([-70,-27,-63,-61,-35,-84,20,-83,53,-62,61,-32],grad(-88,-25,'#ffd067','#ff6a32','#b63331'),D,3)
p([-66,-29,-61,-59,-38,-80,-12,-81,-25,-67,-28,-32],'#ad2a32',null)
line([-33,-35,-31,-61,-12,-82,22,-80,53,-60],G,2)
p([-71,-42,52,-46,62,-32,89,-20,81,-16,43,-22,-28,-23,-69,-20],'#ff6a2f',D,3)
p([9,-33,61,-32,89,-20,56,-23,29,-26],'#ffb94d',null)
line([-70,-35,47,-39],G,1.7)
p([13,-73,18,-65,29,-63,21,-56,21,-48,12,-53,4,-48,5,-58,-2,-64,8,-65],G,'#862e40',1.7)
oval(-8,-84,7,3,'#ff8346',D,2)
}
function stance(k,run){
 const phase=t*[12.8,13.8,15][k]+k*.81
 const breath=sin(t*(2.66+k*.35)+k)+.18*sin(t*6+k)
 return {phase,breath,lift:run*(1-cos(phase*2))*4+breath*(1-run)*1.6}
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
function heroGeometry(args){
 const k=2,[x,y,s,r,run,a,b]=args
 const H=103,L=78,A=38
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
  const vertices=[[-w,-10],[w*.7,-10],[w,0],[w*1.65,5],[w*1.6,12],[-w,12]]
  const points=()=>vertices.map(([px,py])=>world(ankle+px*cos(angle)-py*sin(angle),depth+px*sin(angle)+py*cos(angle)))
  let sole=points(),point=sole.reduce((a,b)=>a[1]>=b[1]?a:b)
  if(abs(s)>.001&&abs(r)<.78){
   // Both stance soles share one floor plane, independent of x and torso
   // tilt; the other sole follows the same plane minus its swing height.
   // This removes the support switching/jump caused by rotating both legs
   // around a raised shoulder. Large intentional falls stay uncorrected.
   const baseline=y+abs(s)*(H+L*.94+12-run*L*.1)*cos(r)
   const desired=baseline-abs(s)*run*L*.43*up
   depth+=(desired-point[1])/(abs(s)*cos(r))
   sole=points();point=sole.reduce((a,b)=>a[1]>=b[1]?a:b)
  }
  const [kx,ky]=poseHinge(hip,H,ankle,depth,L*(.483+.023*run),i*(1-run)+run)
  legs.push({side:i,hip,ankle,depth,kx,ky,angle,w,sole,point,contact:run<.05||cycle<.5})
 }
 for(let i of [-1,1]){
  const d=i<0?a:b,l=46,w=15
  const sx=i*A,sy=14,angle=-i*(.25+d*.81+v*.04)-run*i*cos(phase-.12)*.66
  const fore=angle-i*(.28+.09*sin(t*4)+d*.33)-run*.32
  let ex=sx-l*sin(angle),ey=sy+l*cos(angle),wx=ex-l*sin(fore),wy=ey+l*cos(fore)
  let handAngle=fore+i*.13
  const grip=world(wx-12*sin(handAngle),wy+12*cos(handAngle))
  arms.push({side:i,d,l,w,sx,sy,ex,ey,wx,wy,handAngle,grip})
 }
 return {root:[x,y],x,y,s,r,run,H,L,A,lift,v,sway,legs,feet:legs,arms}
}
// Root at the soles. Keep all anchors, including the screen, in this coordinate space.
function hero(x,y,s,emotion='fear',run=0,phone=false,r=0,arms=.25){
 const h=103+78*.94+12-run*78*.1
 const ox=x+abs(s)*sin(r)*h,oy=y-abs(s)*cos(r)*h
 const g=heroGeometry([ox,oy,s,r,run,arms,arms])
 const {H,A,v,lift,sway}=g,F='#223458',E='#95cfff'
 const world=(px,py)=>posePoint(ox,oy,s,r,lift,px,py)
 const phoneTilt=.09+sin(t*3)*.05,hand=g.arms[1]
 if(phone){
  hand.wx=78+3*sin(2.7*t)
  hand.wy=15+3*v-7*0
  ;[hand.ex,hand.ey]=poseHinge(hand.sx,hand.sy,hand.wx,hand.wy,hand.l,-1)
  hand.handAngle=phoneTilt+pi
  hand.grip=world(hand.wx-12*sin(hand.handAngle),hand.wy+12*cos(hand.handAngle))
 }
 at(ox,oy-abs(s)*lift,s,r,abs(s))
 function segment(x1,y1,x2,y2,w,f,detail=false){
  const length=Math.hypot(x2-x1,y2-y1)
  at(x1,y1,1,Math.atan2(x1-x2,y2-y1))
  p([-w,0,-w*.75,length,0,length+w*.38,w*.8,length,w,0,0,-w*.7],f,D,3)
  line([-w,0,-w*.75,length],E,1.8)
  p([0,-w*.5,w,0,w*.8,length,2,length],'#090c2455',null)
  if(detail)for(let j=0;j<3;j++)line([-w*.72,length-6-j*6,w*.78,length-6-j*6],E,2)
  end()
 }
 for(const {side:i,hip,ankle,depth,kx,ky,angle,w} of g.legs){
  segment(hip,H,kx,ky,A*.37,i<0?'#171630':F)
  segment(kx,ky,ankle,depth,A*.32,i<0?'#241631':F,true)
  at(ankle,depth,1,angle)
   p([-w,-10,w*.7,-10,w,0,w*1.65,5,w*1.6,12,-w,12],D,E,1.5)
   line([-w,9,w*1.5,9],'#a0bed1',2)
  end()
 }
 // Hood billows behind the shoulders. Drawstrings lag the body's stride.
 p([-34,35,-59,9,-57,-14,-29,-36,22,-30,52,-9,45,21],grad(-33,32,'#ffaa3e','#d73831','#601837'))
 p([-A,2,0,-23,A,4,A*.76,H*.56,A,H+6,0,H+12,-A,H+5,-A*.77,H*.57],grad(0,H,'#ffbd47','#ff632c','#bc2431'),D,3)
 p([-A,1,-14,29,-18,62,-8,95,-30,103,-34,65],'#96243988',null)
 p([-19,-34,20,-34,15,11,-15,11],'#bf755d')
 p([-49,-10,-16,-4,5,12,26,-7,45,-6,33,15,7,25,-30,13],'#ea4127',D,2)
 line([-39,0,4,19,34,4],G,2)
 for(const i of [-1,1]){
  const tip=6+i*11+6*sway+3*sin(t*4.5+i)
  line([6+i*10,17,tip,44+i*3],W,2.4)
  rect(tip-2,41+i*3,4,7,D)
 }
 p([-17,61,22,61,32,82,24,94,-20,94,-29,84],'#cd3f2a','#9f2431')
 line([-28,80,-17,62,22,62,31,79],G,2)
 line([-36,102,2,106,36,101],D,5)
 const nod=.036*v+(phone?.14:emotion==='confused'?-.19:emotion==='shock'?-.1:0)-sway*.05
 at(0,-44+v*2,.73,nod)
 heroFace(emotion,phone)
 end()
 for(const arm of g.arms){
  const {side:i,w,sx,sy,ex,ey,wx,wy,handAngle}=arm
  segment(sx,sy,ex,ey,w,'#ff6c28')
  segment(ex,ey,wx,wy,w*.86,'#df4323')
  at(wx,wy,1,Math.atan2(ex-wx,wy-ey))
  p([-12,-10,11,-10,11,1,-11,1],D,D,2)
  line([-11,-6,11,-6],G,2)
  end()
  if(phone&&i===1){
   at(wx,wy,1,phoneTilt)
   p([-10,4,-15,-5,-11,-22,10,-23,15,-6,7,5],'#e99168',D)
   p([-14,-40,-10,-44,11,-44,15,-40,15,-3,11,1,-12,1,-15,-3],D,E,1.6)
   rect(-11,-39,22,34,grad(-40,-4,'#43f6f6','#2b4e92','#141a3b'))
   rect(-3,-42,7,1,W)
   oval(0,-26,6,6,'#222947',W,1.4)
   line([0,-30,0,-26,4,-24],W,1.2)
   rect(-7,-13,14,4,'#ff6030')
   for(let j=0;j<3;j++)oval(13,-6-j*5,5,3,'#ffbf88',D,1)
   line([-12,-3,-5,-10-4*sin(14*t)*0],D,9)
   line([-12,-3,-5,-10-4*sin(14*t)*0],'#ffbf88',6)
   glow(0,-25,23,'#4cfcff40')
   end()
  }else{
   at(wx,wy,i,handAngle,1)
   p([-10,-2,10,-2,13,11,8,17,-9,16,-13,9],'#f7a373',D,2)
   for(let j=0;j<4;j++){
    let a=j*5-8,b=(arms>.75?11:6)-abs(j-1.5)*2+sin(t*5+j)
    p([a-3,12,a+3,12,a+3,12+b,a,15+b,a-3,13+b],'#ffc48d',D,1.2)
   }
   p([-8,3,-16,4,-19,12,-15,15,-10,10],'#ffc48d',D,1.6)
   end()
  }
 }
 end()
 return {hand:hand.grip,eyes:world(.73*(15*cos(nod)-6*sin(nod)),-44+v*2+.73*(15*sin(nod)+6*cos(nod))),
  phone:phone?world(hand.wx+22*sin(phoneTilt),hand.wy-22*cos(phoneTilt)):null,feet:g.legs.map(l=>l.point)}
}
