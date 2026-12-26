// The seven spires, split visor and inverted seal recur at every scale.
function kingFace(heat=.25,hurt=0){
 const ink='#10091c',fire='#ff542a',rim='#ff9560',gold='#ffe299'
 const pulse=.5+.5*sin(6*t)
 glow(0,-25,81+15*heat,'#f219315f')
 p([-32,-25,0,-47,32,-25,31,18,15,41,0,51,-15,41,-31,18],grad(-48,45,'#5b102a',ink,'#220f29'),ink,3)
 for(let i of [-1,1]){
  at(0,0,i,0,1)
  // Sickle-shaped guards frame the crown.
  p([24,-17,43,-34,56,-75,62,-47,55,-12,35,15,24,28],grad(-76,29,'#e44935','#4b0b26','#140f22'),ink,3)
  p([34,9,53,-14,61,-48,57,-73,51,-29],i>0?'#ff643b':'#932036',null)
  line([56,-71,46,-25,33,-11],rim,1.5)
  for(let j=0;j<3;j++)line([39+j*4,-17-j*8,47+j*4,-13-j*9],ink,2)
  p([4,-31,18,-84,29,-36,37,-60,43,-25,23,-2],grad(-84,0,'#ff9b46','#d7192f','#330826'),ink,2)
  p([18,-79,20,-35,10,-25,24,-17,28,-36],'#58102a',null)
  line([37,-56,35,-27,19,-13],gold,1.6)
  p([0,-22,24,-37,41,-21,30,-10,39,-11,28,7,10,15,0,8],'#290d25',ink)
  p([0,-15,27,-34,36,-24,26,-27,5,-4],i<0?'#a6223c':'#e2372d',null)
  line([3,-15,24,-34,35,-24],rim,1.8)
  p([2,-3,32,-17,22,1,7,8],ink,ink)
  let blink=1-.76*hurt
  p([4,-2,29,-13*blink,20,1,9,6*blink],fire,null)
  p([6,-2,25,-9*blink,16,1,9,3*blink],gold,null)
  glow(15,-2,14+9*heat+pulse*3,'#ff4a00b3')
  p([13,12,34,-3,27,23,11,37,22,16],grad(0,39,'#d82926','#4a0d2c'),ink)
  line([34,0,26,22,13,35],rim,1.7)
  p([38,-4,49,-10,32,22,29,32,27,24],'#8e1832',ink)
  line([2,18,23,9,12,23,3,26],fire,2)
  p([7,16,14,13,10,21],gold,null)
  p([16,12,21,10,15,16],gold,null)
  line([18,29,8,37,2,32],rim,1.6)
  end()
 }
 at(0,-22+1.5*sin(3.7*t),1)
 p([0,-77,14,-20,5,0,0,21,-5,0,-14,-20],grad(-77,21,'#ffb448','#c61725','#410d29'),ink,2.5)
 p([0,-76,1,-23,-11,-18],rim,null)
 p([0,-42,8,-19,0,-7,-8,-19],ink,rim,1)
 p([0,-34,4,-19,0,-12,-4,-19],gold,null)
 glow(0,-19,13+heat*16+pulse*4,'#ff5726a6')
 end()
 if(hurt>.05){
  c.save();c.globalAlpha*=hurt
  line([25,-33,17,-15,22,-3,13,6,23,8,14,22],'#fff6bc',2)
  line([22,-3,31,-7],gold,1.5)
  end()
 }
}

function kingPortrait(){
 at(0,16,.755)
 p([-92,55,-80,11,-39,22,0,11,41,20,86,8,93,54],grad(10,57,'#ff5140','#5c0b2c'),D,3)
 kingFace(.8)
 end()
}

// The root is at the soles. Positive scale faces right, rotation pivots at the feet.
function king(x,y,s,pose='idle',power=0,r=0){
 const ink='#10091c',dark='#300e27',red='#a71836',hot='#ff4830',gold='#ffbd64'
 const f=cl(power),attack=pose==='attack'?f:0,threat=pose==='threat'?f:0
 const guard=pose==='block'?f:0,rage=pose==='rage'?f:0,hurt=pose==='hurt'?f:0
 const heat=.16+.73*attack+.47*threat+.84*rage+.24*guard
 const breath=sin(2.7*t)+.15*sin(6.1*t),flutter=sin(4.8*t)
 const torsoX=9*attack-14*hurt-4*guard,torsoY=-158+8*guard+11*hurt+2*breath
 const lean=.16*attack-.21*hurt-.08*threat+.11*guard+.04*rage*sin(8*t)
 const rotate=(x,y,r)=>[x*cos(r)-y*sin(r),y*cos(r)+x*sin(r)]
 function upperPoint(u,v){
  const [xx,yy]=rotate(u,v,lean)
  return [xx+torsoX,yy+torsoY]
 }
 function locate(u,v){
  let [xx,yy]=rotate(s*u,abs(s)*v,r)
  return [x+xx,y+yy]
 }
 const eyes=[4+4*attack,-161+3*breath+5*guard]
 let hand=[0,0]
 at(x,y,s,r,abs(s))
 // Deep cloth, wind at the hem trails torso acceleration.
 let [ax,ay]=upperPoint(0,-102),wind=7*sin(2.1*t)+8*flutter-32*attack+14*hurt
 p([ax-58,ay-13,ax+56,ay-19,76+wind*.5,-113,99+wind,-26,67+wind,-39,46+wind,-11,15+wind,-24,-41+wind,-10,-80+wind,-23,-106+wind,-8,-85+wind*.7,-126],grad(-275,-12,'#720d31','#420b28','#170c21'),ink,4)
 for(let i=-3;i<=3;i++){
  let u=i*27+wind+sin(t*4+i)*7,b=-23+sin(i*6.6+t*3)*8
  p([ax+i*14,ay,u+5,-103,u+11,b-7,u,b-16,u-12,b+4],grad(-240,0,'#220b20','#891331','#380c2b'),null)
  line([u-9,b,u,b-14,u+8,b-6],red,2)
 }
 // Feet stay planted as the body shifts over the knee joints.
 for(let i of [-1,1]){
  const hipX=torsoX+23*i,ankleX=i*46,ankleY=-22
  const kneeX=34*i+6+14*guard+8*hurt,kneeY=(torsoY-20)*.5
  segment(hipX,torsoY,kneeX,kneeY,21,false)
  segment(kneeX,kneeY,ankleX,ankleY,18,true)
  at(kneeX,kneeY,1)
  p([-22,-7,-11,-22,17,-13,23,5,4,19,-16,11],grad(-20,20,hot,red,ink),ink,3)
  line([-14,-11,0,-2,18,-8],gold,1.7)
  end()
  at(ankleX,-17,1)
  p([-17,-8,16,-11,23,0,38,9,39,16,-19,16],grad(-9,15,'#94122c','#170d21'),ink,2)
  p([-7,0,17,-6,32,9,14,4],red,null)
  line([-16,12,34,12],hot,2)
  end()
 }
 at(torsoX,torsoY,1,lean)
 p([-58,-125,-23,-144,26,-143,62,-117,37,-56,43,9,0,26,-46,11,-36,-52],grad(-144,25,'#77152b',ink,'#681225'),ink,3)
 p([-25,-115,-20,-155,22,-155,26,-115],dark,ink)
 for(let i of [-1,1]){
  at(0,0,i,0,1)
  p([21,-113,61,-154,54,-119,73,-128,53,-78,18,-70],grad(-150,-74,hot,dark),ink,3)
  for(let j=0;j<4;j++){
   let v=-106+j*24,b=54-5*j
   p([0,v+2,b,v-23,b-3,v+10,0,v+31],grad(v-20,v+28,j?red:hot,'#620b25',ink),ink,2)
   p([3,v+7,b-3,v-19,b-6,v-8,23,v+10],i<0?'#a1203a':'#de2a28',null)
   line([1,v+25,b-5,v+5],j===0?gold:hot,1.8)
   if(j<3){
    c.save();c.globalAlpha*=.24+.55*heat+.16*sin(7*t+j*4+i)
    line([b-2,v-12,b-16,v+3,b-9,v+2,b-22,v+12],gold,1.55)
    end()
   }
  }
  p([17,7,43,-6,61,44,24,30,9,41],grad(-5,43,red,ink),ink,3)
  line([25,8,42,18,54,36],hot,1.6)
  end()
 }
 p([-42,-11,0,-6,42,-11,46,2,0,13,-44,2],ink,red,2)
 p([-15,0,0,-15,15,0,0,16],dark,gold,2)
 line([-7,-1,0,7,7,-1],hot,3)
 p([0,-116,21,-85,0,-48,-21,-85],dark,ink,3)
 line([-12,-97,-9,-76,0,-67,10,-78,13,-98,4,-85,0,-103,-5,-85,-12,-97],gold,2)
 glow(0,-83,22+19*heat,'#ff30168c')
 for(let i of [-1,1])arm(i)
 at(eyes[0],eyes[1],1,.033*breath-.18*threat+.3*hurt-.13*attack-.1*rage)
 kingFace(heat,hurt)
 end()
 end()
 end()
 return {hand:locate(...upperPoint(...hand)),eyes:locate(...upperPoint(...eyes))}

 function segment(x1,y1,x2,y2,w,bracer){
  const l=Math.hypot(x2-x1,y2-y1)
  at(x1,y1,1,Math.atan2(x1-x2,y2-y1))
  p([-w,-3,0,-w*.77,w,-2,.69*w,l,-.69*w,l],grad(-10,l,'#89122d',ink,red),ink,3)
  p([0,-9,w-2,0,.6*w,l-1,2,l*.67],dark,null)
  line([-w+2,0,-w*.67,l*.91],red,2)
  if(bracer){
   for(let j=0;j<3;j++){
    let h=l*(.18+j*.22),a=w*(1.19-j*.11)
    p([-a,h-10,0,h+1,a,h-10,a*.8,h+10,2,h+19,-a*.85,h+10],grad(h-10,h+16,'#d52231',dark),ink,2)
    line([-a+2,h-8,1,h+2,a-1,h-9],j===1?gold:hot,1.6)
   }
  }
  end()
 }
 function arm(i){
  const active=i===1,fx=active?attack:0
  const shoulderX=i*54,shoulderY=-103-6*rage-5*fx+hurt*5
  const a=.36+.045*sin(3*t+i)+fx*1.21+rage*1.25+guard*.26+threat*(active?.64:.09)+hurt*.45
  const b=-.12+.04*sin(2.43*t+i)+fx*1.88+rage*2.63+guard*(active?-2.05:-1.9)+threat*(active?2.16:.22)-hurt*.35
  const ex=shoulderX+i*61*sin(a),ey=shoulderY+61*cos(a)
  const wx=ex+i*57*sin(b),wy=ey+57*cos(b)
  segment(shoulderX,shoulderY,ex,ey,18,false)
  segment(ex,ey,wx,wy,15,true)
  at(shoulderX,shoulderY,i,-i*(.08*breath+.26*fx+.21*rage),1)
  p([-21,-18,4,-39,11,-30,37,-60,34,-27,54,-34,43,-8,62,8,29,15,22,29,-9,5],grad(-54,29,'#fc4728',red,'#300d26'),ink,3)
  p([-14,-11,19,-26,47,-1,19,8],ink,red,2)
  line([-14,-11,19,-26,48,-1],gold,2)
  p([11,-18,22,-16,33,-6,16,-9],hot,null)
  line([37,-56,31,-26,45,-29],hot,2)
  end()
  const angle=b+.12+.07*flutter+.18*rage
  at(wx,wy,i,-i*angle,1)
  p([-11,-5,12,-4,17,12,10,26,-13,24,-17,11],grad(0,26,red,ink),ink,2)
  line([-12,1,0,7,12,1],gold,2)
  for(let j=0;j<4;j++){
   let v=j-1.5,k=17-abs(v)*2,spread=.12+heat*.13
   at(v*7,20,1,-v*spread+.07*sin(t*6+j))
   p([-4,0,4,-1,4,k-5,0,k+5,-4,k-2],red,ink,1.6)
   p([-3,k-3,3,k-5,1,k+4,-3,k+9],gold,ink,1)
   end()
  }
  p([-10,4,-23,10,-24,22,-20,28,-17,17,-9,14],red,ink,2)
  p([-24,21,-20,19,-19,30],gold,ink,1)
  if(active){
   hand=[wx+i*14*sin(angle),wy+14*cos(angle)]
   if(heat>.2)glow(0,14,13+heat*26,'#ff40179f')
  }
  end()
 }
}
