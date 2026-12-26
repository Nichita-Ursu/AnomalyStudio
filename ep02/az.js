// A living astrolabe. All motions are sampled in composition time, even when seeking.
function az(x,y,s,activity=0,r=0){
 const a=cl(activity), tau=pi*2, pulse=.5+.5*sin(3.9*t+.53*sin(t*2.2))
 const voidInk='#060719',turq='#52ffec',gold='#ffd174',ice='#e4fff9'
 at(x,y,s,r,abs(s))
 const diamond=(x,y,w,h,f)=>p([x-w,y,x,y-h,x+w,y,x,y+h],f,null)
 const ray=(u,d)=>[d*cos(u),d*sin(u)]
 glow(0,0,203,'#8532ff77')
 glow(-8,11,152+24*pulse,'#1acbdf63')
 // The far ring recedes behind the mass. Its broken segments precess independently.
 at(0,0,1,-.56+.12*sin(t*.55),.71+.1*sin(.65*t))
 oval(0,0,181,181,null,'#9bd7fa8c',1.4)
 for(let i=0;i<12;i++){
  let u=i*tau/12+t*.19
  at(0,0,1,u)
  line([164,0,161,33,151,64],i%3?'#f9bc6699':gold,2.1)
  line([170,5,168,24],'#eeabfc90',1.6)
  diamond(181,0,7,4,i%3?turq:gold)
  end()
 }
 end()
 // Segmented fins bend about their own moving centre lines. Reverse the lower
 // edge to form one closed silhouette with an unbroken taper to the tip.
 function ribbon(i,front){
  const phase=i*2.39996, angle=phase+.13*sin(1.3*t+4*i)+a*.18
  const n=15, left=[],right=[],spine=[]
  const len=front?138+15*sin(phase):172+19*cos(phase*3)
  const width=(front?13:18)+3*sin(i*3)
  for(let j=0;j<=n;j++){
   const q=j/n,delay=t*(1.25+.22*sin(phase))-4.6*q+phase
   const d=53+(len-53)*q+q*(6*sin(delay)+6*a*cos(2*delay))
   const u=angle+q*(.41*sin(delay)+.17*sin(phase-delay*.5)+.27*sin(phase*4))+.06*a*sin(7*t-6*q+i)
   const w=width*(1-q)**.88*(1+.14*cos(j*1.5-t*3+i))
   const b=ray(u,d),nx=-sin(u)*w,ny=cos(u)*w
   left.push(b[0]-nx,b[1]-ny);right.unshift(b[0]+nx,b[1]+ny)
   spine.push(...b)
  }
  p(left.concat(right),front?'#352064':'#180e41',i%3===1?'#955fd9':'#3c66a3',1.6)
  p(spine.concat(right),front?'#110e39':'#080b28',null)
  line(left.slice(6),i%3===1?'#ffb977':'#58d8e6',1.8)
  for(let j=4;j<12;j+=3){
   const k=2*j,rx=2*(n-j)
   p([left[k],left[k+1],spine[k+4],spine[k+5],right[rx],right[rx+1],spine[k+2],spine[k+3]],front?'#a885e8':'#6952c3',null)
  }
 }
 for(let i=0;i<13;i++)ribbon(i,false)
 // The silhouette contracts in uneven lobes around a negative-space throat.
 const wall=[]
 for(let j=0;j<56;j++){
  const u=j*tau/56+.033*sin(t*.7)
  const d=96+13*sin(u*5-t)+12*cos(u*8+t*1.24)+6*sin(u*17-t*2)+7*a
  wall.push(...ray(u,d))
 }
 p(wall,grad(-105,100,'#7020a7','#190b36','#08091a','#331256'),'#b282fe',2)
 for(let j=0;j<56;j+=2){
  const k=2*j,u=j*tau/56
  p([wall[k],wall[k+1],wall[k+2],wall[k+3],...ray(u+.31,59+7*sin(j+t))],j%6?'#382465':'#754ab0',null)
  if(j%4===2)line([wall[k],wall[k+1],...ray(u+.13,89),...ray(u+.29,70)],'#0b113a',4)
 }
 for(let i of [14,16,18,19,20])ribbon(i,true)
 // Eyes belong to different folds, not a pair on a face.
 for(let [j,u,d,size] of [[0,-2.36,97,1.04],[1,-1.79,87,.47],[2,-.5,95,.86],[3,.45,87,.5],[4,1.21,98,.95],[5,2.79,95,.68]]){
  u+=.075*sin(t*1.6+j);d+=4*sin(t*2.41-j)
  const open=.16+.84*cl(6*abs(sin(.88*t+j*1.09))+.7*a)
  at(...ray(u,d),size,u+pi/2)
  p([-32,3,-16,-14,3,-20,25,-11,34,1,17,11,-5,17,-26,10],voidInk,'#864ac4',2)
  line([-27,-5,-7,-18,9,-18,25,-10],gold,2)
  at(0,0,1,0,open)
  p([-24,1,-9,-9,8,-10,24,-1,8,9,-6,10],j%2?gold:turq,null)
  diamond(5*sin(t*1.7+j),0,5,11,voidInk)
  oval(4*sin(t*1.7+j)-2,-4,2,2,ice)
  end();end()
 }
 // The tidal teeth rotate against the accretion spiral.
 at(0,0,1+.034*pulse+.053*a,.12*sin(t*1.2))
 oval(0,0,72,69,voidInk,'#c492ed',3)
 for(let j=0;j<29;j++){
  const u=j*tau/29-t*.24,tip=52-7*cos(3*u-t*2)-5*sin(j*4+t*1.7)+6*a
  p([...ray(u,73),...ray(u+.153,71),...ray(u+.22,tip)],j%3?'#e9a152':'#fce1a7',null)
  line([...ray(u,73),...ray(u+.22,tip)],'#874669',1.4)
 }
 glow(0,0,75+12*a,'#5841ffcc')
 for(let j=0;j<4;j++){
  const strip=[]
  for(let k=0;k<=18;k++){
   const u=j*pi/2+t*.78+k*.143+a*.85
   strip.push(...ray(u,51-k*2.24+2.8*sin(u*3+t)))
  }
  line(strip,j%2?'#9470ff':'#29b8df',5)
  line(strip.slice(4),j%2?'#ddbdff':turq,1.6)
 }
 glow(0,0,36+16*pulse+26*a,'#54fffedd')
 at(0,0,1+.12*pulse+.18*a,.15*sin(t*1.8))
 diamond(0,0,15,34,ice);diamond(0,0,31,7,ice);diamond(0,0,9,22,voidInk)
 diamond(0,0,3,10,turq)
 end();end()
 // Front arc only, kept below the centre so it never slices through the core.
 at(0,0,1,.37+.18*cos(.9*t))
 const arc=[]
 for(let j=0;j<=32;j++)arc.push(188*cos(j*pi/32),66*sin(j*pi/32))
 line(arc,'#2f184e',5);line(arc,gold,2.2)
 for(let j=0;j<5;j++){
  const u=(j*pi/5+t*.31)%pi
  at(188*cos(u),66*sin(u),sin(u),u)
  p([-7,0,0,-14,7,0,0,14],voidInk,turq,2)
  diamond(0,0,3,7,gold)
  end()
 }
 end()
 for(let j=0;j<43;j++){
  const d=122+(j*43)%77,u=j*2.39996+t*(.18+.14*cos(j))+.25*a
  const k=1+.67*sin(j+t*3.4)
  diamond(...ray(u,d),1.6*k,(j%4?1.3:4)*k,j%3?ice:gold)
 }
 end()
}

function azPortrait(){
 at(0,0,.54,0,.46)
 az(0,0,1,.52)
 end()
}

// A hooded wind-player with a split beak and two floating tails.
function piper(x,y,s,r=0){
 const ink='#090b29',aqua='#61ffe0',brass='#ffcd71',violet='#503d99'
 const drift=sin(1.83*t+x*.003),breath=sin(4.17*t+.2)
 at(x,y+2.4*drift*abs(s),s,r+.034*drift,abs(s))
 glow(0,-10,66,'#704dff82')
 for(let i of [-1,1]){
  at(i*8,8,i,.1*i,1)
  const w=8*sin(2*t+i)
  p([-8,-3,13,-7,22,24,14+w,38,26+w,60,5+w,45,3,30,-6,39],grad(0,56,violet,ink),'#8271cc')
  line([8,5,14,21,10+w,39,21+w,55],brass,1.5)
  end()
 }
 p([-22,-14,0,-26,20,-12,12,17,0,47,-13,18],grad(-18,40,'#12526c',ink),'#6cc8da')
 for(let j=0;j<3;j++)line([-15+j*2,3+j*7,0,16+j*7,14-j*2,2+j*7],brass,1.6)
 at(0,-30+.8*breath,1,-.08+.033*breath)
 for(let i of [-1,1]){
  at(0,0,i,0,1)
  p([4,-13,23,-26,28,-41,30,-18,22,6,11,16],violet,brass)
  p([17,-6,26,-22,21,2,15,12],ink,null)
  end()
 }
 p([-25,7,-18,-22,0,-38,20,-21,24,3,12,17,0,24,-17,21],grad(-34,23,'#5b4998','#181037'),aqua)
 p([-17,-16,0,-35,16,-17,4,-24,0,-16,-4,-24],'#af88de',null)
 p([0,-35,4,-29,0,-23,-4,-29],brass,ink,1)
 p([-17,3,0,-23,18,-2,14,14,0,24,-14,16],ink,brass,1.5)
 for(let i of [-1,1])for(let j of [0,1])oval(i*(7-j*2),-3+7*j,3,2+.8*sin(t*3+i+j),aqua)
 p([-4,10,3,7,12,21,5,18,1,22],brass,ink,1)
 end()
 // The flute and both wrists share a breath-driven transform.
 at(5,-10+.8*breath,1,.18+.034*breath)
 for(let i of [-1,1]){
  const hand=i<0?9:34,arm=[-6+17*i,5-4*i,-3+23*i,24-4*i,hand,4]
  line(arm,ink,12);line(arm,violet,8);line(arm,aqua,1.6)
  oval(hand,3,7,6,'#82bbd5',ink,2)
 }
 line([-7,0,54,0],ink,8);line([-7,0,54,0],brass,5)
 p([47,-2,58,-8,58,8,47,2],brass,ink,1.4)
 line([54,-5,54,5],'#b56d38',2)
 for(let j of [9,34])for(let k of [-1,0,1]){
  let dx=j+4*k,tip=-3-5*max(0,sin(t*13+j+2*k))
  line([dx,4,dx-1,tip],ink,4);line([dx,4,dx-1,tip],aqua,2.4)
 }
 end();end()
}
