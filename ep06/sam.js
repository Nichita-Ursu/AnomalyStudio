// Sam. Unit height 355, facing +X. No state carried between frames.
function samStars(x,y,w,h,n,k){
 for(let j=0;j<n;j++){
  let v=sin((j+3)*23.91+k)*.5+.5,u=cos(j*17.31+6.41*k)*.5+.5
  let X=x+u*w,Y=y+v*h,r=.36+.44*(1+cos(t*2.6+5*j+k))
  if(j%8)rect(X,Y,r,r*1.3,j%3?'#9fc0fe':'#ede2ff')
  else p([X,Y-r*3,X+r*.45,Y-r*.54,X+r*2.1,Y,X+r*.45,Y+r*.54,X,Y+r*3,X-r*.45,Y+r*.54,X-r*2.1,Y,X-r*.45,Y-r*.54],W,null)
 }
}
function samFace(turn,power){
 let a=turn,u=power,ice='#e4cfff',rim='#b0e8ff'
 let r=.1*sin(t*1.71)-.22*a
 at(0,-12,1,r)
 oval(0,0,61,12,null,'#ceb8ffa3',1.7)
 let z=t*1.6
 if(sin(z)<0)oval(61*cos(z),12*sin(z),3,3,ice)
 end()
 p([-32,-2,-37,-8,-42,-3,-38,11,-31,15,31,15,38,10,39,-5,34,-6,33,-2],D,ice,1.4)
 p([-34,-9,-31,-25,-21,-39,-6,-44,12,-43,25,-33,34,-18,34,6,30,20,15,33,3,37,-10,34,-28,20],grad(-42,36,'#100d2e','#2a194f','#090c23'),ice,2.3)
 p([-32,-14,-29,-25,-19,-38,2,-43,-15,-31,-24,-7,-22,21,-28,16],'#453773',null)
 p([29,-21,33,-11,32,4,29,15,18,29,7,33,23,16],'#4664a0',null)
 samStars(-19,-33,36,51,16,9)
 at(5*a,0)
 p([-3,4,1,0,5,10,-3,11],D,null)
 line([-7,21,1,19-1.2*a,8,21],ice,1.4)
 for(let i of [-1,1]){
  at(i*14,0,i*(1-(i>0?.16*a:0)),0,1)
  glow(1,0,22+u*9,'#ab79ffdd')
  glow(1,0,11+u*6,'#f5dfffde')
  p([-11,1,-4,-1,12,-7-a*2,8,2,-2,5],W,null)
  p([-1,-13-8*u,1,-2,13,0,1,2,-1,13+6*u,-2,2,-12,1,-2,-2],W,null)
  line([-11,-4,4,-10-a*2,10,-13-a*2],rim,1.1)
  end()
 }
 end()
 at(0,-12,1,r)
 c.beginPath();c.ellipse(0,0,61,12,0,0,pi);c.strokeStyle='#d5c0ff91';c.lineWidth=1.3;c.stroke()
 if(sin(z)>=0){oval(61*cos(z),12*sin(z),3,3,W);glow(61*cos(z),12*sin(z),10,'#b6e9ffca')}
 end()
}
function samPortrait(){
 glow(0,0,96,'#cd86ffc0')
 p([-74,81,-67,54,-28,32,25,32,67,55,74,81],D,'#c0d7ff',2)
 line([-42,45,1,68,38,44],B,2)
 at(1,-8,1.21,-.055);samFace(.22,.95);end()
}
function sam(x,y,s,attack=0,power=0){
 const q=cl(attack),u=cl(power),l=abs(s),pulse=sin(t*2.73),bob=5*pulse*(1-q)
 const ink='#101026',ice='#d5cafa',aqua='#a9f4ff',edge='#7165aa'
 at(x,y+bob,s,0,l)
 glow(1,-210,146+66*u,'#8059fa6b')
 // Layered plane edges peel apart at the shoulder.
 for(let j=0;j<3;j++){
  let k=(t*.47+j/3)%1
  at(-24-45*k,-224-37*k,.71+.74*k,-.2+.34*k)
  c.globalAlpha*=u*(1-k)
  p([-64,-78,-23,-107,66,-76,68,92,7,112,-68,83],'#57319350',j%2?B:ice,2)
  line([-62,-67,-23,-98,56,-72],W,1);end()
 }
 for(let j=0;j<15;j++){
  let k=(j*.618+t*(.21+.013*(j%7)))%1,X=sin(j*21.84+t*.61)*(86+64*u),Y=-7-339*k
  at(X,Y,(.34+u)*sin(pi*k),t+j*1.12);p([0,-6,3,1,-1,7,-3,0],j%4?ice:B,null);end()
 }
 function limb(A,Z,w,h,k){
  let a=Math.atan2(A[0]-Z[0],Z[1]-A[1]),d=Math.hypot(Z[0]-A[0],Z[1]-A[1])
  at(...A,1,a)
  p([-w,-2,-w*.54,-w*.68,w*.46,-w*.68,w,-1,h,d,-h,d],grad(0,d,'#2a1f51',ink,'#161633'),ice,1.75)
  p([-w+1,0,-w*.45,-2,-h*.62,d,-h+1,d],'#3e3773',null)
  samStars(-h*.74,1,h*1.3,d-5,6,k)
  line([w,-1,h,d-3],aqua,1.25);end()
 }
 for(let i of [-1,1]){
  let drift=sin(t*2.1+i)*3
  let knee=[i*(24+6*q)+drift,-78-(i>0?21*q:0)]
  let foot=[i*22+drift-(i<0?32*q:6*q),-18-(i>0?19*q:0)]
  limb([i*20,-153],knee,18,13,4+i);limb(knee,foot,14,11,8+i)
  at(...foot,1,i<0?.15*q:-.12)
  p([-12,-4,11,-4,16,3,24,9,24,14,17,17,-10,16,-14,11],ink,ice)
  line([-9,12,19,12],edge,2);end()
 }
 function arm(i){
  let k=i>0?q:0,r=sin(t*2.13+i)*4,root=[i*40+8*q,-238]
  let H=[i*(55+r)*(1-k)+165*k,(-126+r-19*q)*(1-k)-247*k]
  let dx=H[0]-root[0],dy=H[1]-root[1],d=Math.hypot(dx,dy)
  let bend=Math.sqrt(max(0,61*61-d*d*.25))
  let elbow=[root[0]+dx*.5-dy/d*bend,root[1]+dy*.5+dx/d*bend]
  limb(root,elbow,16,13,27+i);limb(elbow,H,14,9,34+i)
  at(...H,1,-k*1.42-i*.1)
  p([-12,-5,11,-4,14,7,10,15,-10,15,-14,5],ink,ice,1.6)
  for(let j=0;j<4;j++){
   let a=(j-1.5)*6,b=a*(1+k*.98),e=20+6*k-abs(j-1.5)*3
   line([a,8,b,e,b-1,e+4],ice,5.7);line([a,8,b,e,b-1,e+4],ink,3.3)
  }
  line([-10,0,-18,6,-19,12],ice,6);line([-10,0,-18,6,-19,12],ink,3.5)
  end()
  if(k>.08){
   glow(...H,23+16*u,'#79e7ff91')
   at(...H,.54+.46*k,.08*sin(t*3))
   for(let j=0;j<3;j++)oval(j*10,0,9,27+j*6,null,j===1?W:B,1.6)
   end()
  }
  return H
 }
 arm(-1)
 p([-45,-244,-21,-262,-16,-280,19,-280,24,-262,48,-244,35,-193,41,-145,-41,-145,-30,-195],grad(-270,-145,'#302151','#100d29','#080d20'),ice,2)
 p([-44,-241,-27,-249,-16,-181,-37,-149,-30,-194],'#463675',null)
 line([-34,-151,-9,-190,-8,-229,-26,-258],edge,2)
 samStars(-27,-239,52,85,32,13)
 let X=6+6*q
 line([-33,-251,X,-225,34,-248],ice,1.5)
 glow(X,-222,22+7*u,'#657effad')
 p([X,-236,X+5,-226,X+18,-222,X+5,-218,X,-197,X-4,-218,X-13,-222,X-4,-226],W,B,1)
 at(X,-308+.55*pulse,1,.047*sin(t*1.6)+q*.08);samFace(.35+q*.65,u);end()
 let H=arm(1)
 end()
 return [x+s*H[0],y+bob+l*H[1]]
}
