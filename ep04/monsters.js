// Local axes: floor at zero, positive X toward the opponent. Mirror only the root.
function ep4Joint(a,b,r,pole){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1
 const h=pole*Math.sqrt(max(0,r*r-d*d/4))/d
 return [(a[0]+b[0])/2+dy*h,(a[1]+b[1])/2-dx*h]
}
function ep4Segment(a,b,u,v,base,rim,shade){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)
 at(...a,1,Math.atan2(-dx,dy))
 p([-u,2,-u*.55,-u*.55,u*.56,-u*.6,u,0,v,d,-v*.2,d+v*.7,-v,d],base,D,2.5)
 p([u*.6,-u*.3,u-1,1,v-1,d,0,d+v*.5,-u*.26,d*.43],shade,null)
 line([-u+1,0,-v+1,d*.86],rim,2)
 end()
}
function ep4Jaws(open){
 const tooth='#fff5c2',flesh='#ff7b62'
 at(0,0,1,.54*open)
 p([-11,-3,92,-1,101,11,92,22,49,29,8,30,-20,12],grad(6,31,'#ed3b43','#731533'),D,3)
 p([0,2,91,2,84,10,25,20,6,15],D,null)
 for(let i=0;i<10;i++){
  let x=10+i*8.7,y=16-i*.66
  p([x-4,y,x+1,y-9-i%3*3,x+4,y-1],tooth,D,1.1)
 }
 line([21,21,65,16,87,14],flesh,2)
 end()
 p([-24,-18,0,5,26,17+32*open,6,22,-24,12],'#681432')
 p([-32,-9,-44,-44,-17,-35,-4,-48,39,-40,81,-27,100,-12,102,-5,96,0,33,9,15,4,1,10,-18,11],grad(-45,12,'#fb533d','#cd1732','#650d30'),D,3)
 p([-19,-33,-3,-45,47,-36,85,-21,50,-26,7,-28],flesh,null)
 p([-11,-23,41,-22,78,-13,52,-11,22,-14,-2,-4],'#970d2b',null)
 for(let i=0;i<4;i++)line([-25+i*10,-29,-10+i*9,-16,-8+i*9,-7],'#ff715e',2)
 p([4,1,35,-4,88,-6,99,-2,95,5,59,10,24,11],D,null)
 for(let i=0;i<11;i++){
  let x=7+8.4*i,y=2-i*.44
  p([x-3,y,x+5,y,x+2,y+11+(i===2||i===9?10:i%3*2)],tooth,D,1.2)
 }
 line([11,0,32,-4,91,-6],flesh,2)
 line([71,-20,87,-15,96,-10],'#ffc287',2)
}
function beast(x,y,s,run=0,jaw=0,fall=0){
 const l=abs(s),f=cl(fall),m=1-f,r=run*m,phase=t*14.5
 const lift=98*f+(3*sin(t*4)+6*run*sin(2*phase))*m
 at(x,y,s,0,l)
 function legs(side){
  for(let front of [-1,1]){
   let a=phase+front*1.15+(side<0?pi:0)
   let u=(a/(2*pi)+2)%1,stride=u<.5?1-4*u:-cos(2*pi*(u-.5))
   let shin=[front*75+side*17+stride*52*r+front*45*f,-11-r*40*(u>.5?sin(2*pi*u)**2:0)]
   let root=[front*66+side*7,-123+lift+(front<0?11:0)]
   let joint=ep4Joint(root,shin,67,-front)
   joint[0]+=front*8*f;joint[1]=min(-15,joint[1])
   let base=side<0?'#801134':'#e13036',rim=side<0?'#b2253c':'#ff8261',shade=side<0?'#3c102b':'#89102e'
   ep4Segment(root,joint,front===1?20:23,13,base,rim,shade)
   ep4Segment(joint,shin,13,8,base,rim,shade)
   at(...shin)
   p([-9,10,-8,-6,7,-7,26,1,29,10],base)
   for(let i=0;i<3;i++){let a=i*7;p([a,4,a+10,3,a+14,11,a+5,8],'#ffe4a2',D,1.4)}
   end()
  }
 }
 legs(-1)
 // Fold the ribs toward the spine as the splayed limbs stop carrying weight.
 at(0,lift-60*f,1,0,1-.4*f)
 let prev=[-74,-129]
 for(let i=1;i<=12;i++){
  let next=[-74-i*10,-129+5*i+sin(i*.34-t*3)*i*1.5*m-7*i*f]
  let w=21-i*1.54
  ep4Segment(prev,next,w+2,w,'#bb1334','#ff7450','#651232')
  prev=next
 }
 for(let i=0;i<8;i++){
  let X=-75+20*i,Y=-134-41*sin(i*.38),h=20+33*sin(i*.4)
  p([X-9,Y+8,X-23-h*.28,Y-h,X+12,Y+4],grad(Y-h,Y,'#ffd488','#fa5236','#78152e'))
  line([X-1,Y,X-19-h*.26,Y-h*.68],'#73223a',2)
 }
 p([-99,-119,-84,-151,-34,-176,13,-184,55,-180,98,-157,106,-126,58,-70,7,-88,-52,-76,-93,-90],grad(-186,-83,'#fe573e','#c71930','#601235'),D,3)
 p([-80,-145,-32,-171,19,-179,65,-172,15,-157,-27,-159], '#ff8d5c',null)
 for(let i=0;i<6;i++){
  let X=-47+16*i,Y=-149-9*sin(i*.61)
  p([X,Y,X+15,Y+19,X+9,Y+53,X+27,Y+21,X+7,Y], '#720e30',null)
  line([X+2,Y+2,X+18,Y+20,X+12,Y+39],'#fd6250',2)
 }
 end()
 legs(1)
 // Snout remains fixed while the lower jaw rotates.
 let drop=115*f
 at(89,-149+drop);ep4Jaws(cl(jaw)*m+.09*f);end()
 end()
 return [x+190*s,y+(-154+drop)*l]
}
function ep4Mask(){
 const brass='#bc8037',cream='#fff6d1'
 p([-43,23,-41,-14,-25,-40,21,-44,44,-26,51,2,37,45,-27,44],grad(-33,45,'#2d3453','#101124'),D,3)
 p([-23,-6,-12,-30,29,-32,44,-15,51,9,76,39,79,53,62,43,23,30,6,39,-16,26],grad(-18,44,cream,'#e0c6a1','#8f7d70'),D,3)
 p([24,10,39,9,75,44,56,33,33,27],cream,null)
 p([25,11,31,26,67,43,40,35,19,30],'#9e856a',null)
 line([31,16,52,27,73,45],'#6f5243',1.5)
 for(let i=0;i<4;i++)oval(38+5*i,24+i*2,1.5,1.5,D)
 p([-40,-6,13,-10,17,5,-42,8],'#79412b')
 for(let [x,w] of [[40,10],[7,17]]){
  oval(x,-5,w+3,19,brass,D,3)
  oval(x,-5,w,16,D,G,1.8)
  oval(x,-6,w*.77,12,grad(-16,6,'#55d8f9','#114367','#07091c'))
  line([x-w*.57,-5,x,-14],W,3)
  line([x-w*.36,0,x+w*.18,-10],B,1.5)
 }
 p([-62,-24,-35,-34,-30,-64,-17,-70,26,-70,34,-65,40,-35,68,-27,57,-20,-5,-19,-55,-18],grad(-70,-18,'#3d4566','#161628',D),D,3)
 p([-35,-45,38,-48,40,-36,-36,-34],'#87452c')
 line([-34,-34,37,-36],G,2)
 line([-59,-25,-8,-30,65,-27],B,2.4)
 line([-30,-49,-28,-63,-15,-67,19,-67],'#8892b4',3)
 p([-9,-49,9,-50,10,-33,-9,-33],G);rect(-5,-46,11,9,D)
}
function doctor(x,y,s,run=0,reach=0,target=null){
 const l=abs(s),r=cl(run),q=cl(reach),phase=t*11
 const dy=2.5*sin(t*3)+6*r*cos(phase*2),sway=3*sin(t*4)-18*r
 const ink='#282c4b',rim='#7a9dbc',dark='#111126'
 at(x,y,s,0,l)
 function arm(i){
  let root=[i*38,-204+dy],a=i*r*cos(phase)
  let tx=target&&l?(target[0]-x)/s:170,ty=target&&l?(target[1]-y)/l:-174
  let k=i===1?q:0
  let palm=[(i*60-57*a)*(1-k)+tx*k,(-89+dy-abs(a)*37+3*sin(t*3+i))*(1-k)+ty*k]
  let angle=Math.atan2(palm[1]-root[1],palm[0]-root[0])
  let d=Math.hypot(palm[1]-root[1],palm[0]-root[0])
  if(d>146){palm=[root[0]+146*cos(angle),root[1]+146*sin(angle)]}
  let elbow=ep4Joint(root,palm,73,i<0?1:-1)
  ep4Segment(root,elbow,21,15,ink,rim,dark)
  ep4Segment(elbow,palm,15,19,ink,rim,dark)
  at(...palm,1,Math.atan2(palm[0]-elbow[0],elbow[1]-palm[1])*-1)
  rect(-17,-21,34,9,'#9d612f');line([-17,-11,17,-11],G,2)
  p([-12,-9,12,-9,15,9,8,16,-11,14,-15,5],dark,rim,2)
  for(let j=0;j<4;j++){
   let x=j*7-10,h=21+6*k-2*abs(j-1.5)
   line([x,9,x+j-2,h,x-2,h+4],D,7);line([x,9,x+j-2,h,x-2,h+4],rim,1.6)
  }
  line([-11,1,-21,9,-20,17],D,8);line([-11,1,-21,9,-20,17],rim,2)
  end()
  return [x+s*palm[0],y+l*palm[1]]
 }
 arm(-1)
 for(let i of [-1,1]){
  let u=((phase/(2*pi)+(i>0?.5:0))%1+1)%1
  let stride=u<.5?1-4*u:-cos(2*pi*(u-.5))
  let foot=[i*24+54*stride*r,-12-r*36*(u>.5?sin(2*pi*u)**2:0)]
  let hip=[i*20,-129+dy],knee=ep4Joint(hip,foot,66,1)
  ep4Segment(hip,knee,18,14,ink,rim,dark)
  ep4Segment(knee,foot,14,12,ink,rim,dark)
  at(...foot)
  p([-13,12,-13,-17,12,-17,15,-3,33,4,34,12],dark,D,3)
  line([-11,-12,12,-12],G,2);line([-10,9,29,9],rim,2)
  end()
 }
 at(0,dy)
 p([-49,-213,-21,-229,26,-230,51,-202,39,-142,71+sway,-40,33,-27,3,-42,-30,-28,-83+sway,-43,-43,-149],grad(-219,-24,'#444967','#161631','#302b45'),D,3)
 p([-45,-148,-18,-172,-29,-52,-70+sway,-44],ink,null)
 p([-11,-159,10,-148,-2,-49,-28,-34],dark,null)
 line([-43,-179,-54,-112,-81+sway,-44],B,2)
 line([13,-183,14,-137,25,-46],rim,2)
 for(let i=0;i<5;i++)oval(6+i,-157+16*i,3,3,G,D)
 p([-44,-152,41,-156,43,-138,-46,-133],'#673e35')
 rect(-6,-155,22,20,G);rect(-3,-152,16,14,D)
 p([-51,-150,-19,-148,-17,-112,-54,-107,-61,-118],'#6f4137',D,3)
 p([-55,-148,-19,-148,-24,-132,-43,-127,-57,-134],'#9f603b')
 rect(-42,-138,7,11,G)
 p([-21,-242,31,-234,56,-209,69,-177,18,-171,-4,-180,-55,-163,-70,-181,-53,-218],grad(-225,-162,'#3a4561','#101023'),D,3)
 line([-67,-182,-54,-166,-4,-183,19,-174,64,-178],G,2)
 oval(-2,-183,11,12,G,D,2);oval(-2,-183,6,8,'#54cade',D,2)
 at(0,-255,1,.052*sin(t*2.1)-.09*q);ep4Mask();end()
 end()
 let palm=arm(1)
 end()
 return palm
}
function anomalyPortrait(old){
 if(old){
  p([-68,76,-54,38,-24,27,27,28,61,42,74,75],grad(26,72,'#4c5471',D))
  line([-57,46,0,61,59,44],G,3)
  at(-8,0,.99,-.07);ep4Mask();end()
 }else{
  p([-97,61,-82,-52,-53,-31,-80,-83,-26,-42,-55,-81,3,-30,-9,57],grad(-72,61,'#ff8847','#c51432','#6c1332'))
  at(-38,-9,1.13,-.21);ep4Jaws(.79+.07*sin(t*5));end()
 }
}
