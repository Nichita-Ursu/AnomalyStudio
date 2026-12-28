// Ground-anchored rig. The caller can draw ripples from the returned lip position.
function silbonFace(q){
 const edge='#754535',rim='#f8c767'
 // Long, hollow cheeks and a pinched mouth below the cast shadow.
 p([-28,-21,19,-22,31,-9,29,4,23,14,23,24,11,33,-6,31,-22,16,-27,5],grad(-16,32,'#333045','#8b7a66','#c4a981'),D,3)
 p([-25,-7,-4,-6,-10,8,2,17,6,29,-8,25,-21,13],'#423748',null)
 p([28,-3,20,8,24,13,28,7],'#edc792',null)
 for(let i of [-1,1]){
  at(5,0,i,0,1)
  p([1,-6,21,-13,21,-2,12,5,4,4],D,null)
  line([6,-3,16,-6,12,-2],G,2.5);glow(12,-4,9,'#ffbf2c86')
  line([17,6,10,10,13,14],'#352633',1.6)
  end()
 }
 p([7,0,12,10,5,12,3,10],'#312435',D,1)
 oval(10,20,6.2-q*2,2.8+q*2,D,'#ddad7c',1.3)
 line([6,27,13,27,17,25],'#6c544c',1.6)
 // Crown, woven brim and red leather band.
 p([-74,-12,-34,-28,-22,-56,-1,-63,24,-57,37,-28,74,-13,48,-7,-21,-9],grad(-63,-10,'#ffdb79','#b37030','#623833'),D,3)
 p([-33,-29,-20,-54,-1,-59,10,-57,2,-29],'#efb34b',null)
 line([-19,-53,0,-47,19,-53],edge,2)
 p([-31,-34,-9,-29,33,-35,37,-24,5,-19,-38,-24],'#9f3725',D,2)
 p([-28,-28,-21,-37,-15,-28,-21,-21],rim,D,1.8)
 p([-74,-12,-41,-24,0,-20,36,-25,74,-13,37,-9,-25,-10],grad(-25,-9,'#c88442','#fbd77b'),D,2)
 for(let i=-5;i<=5;i++)line([i*10-3,-16,i*10,-12],edge,1.2)
 line([-69,-12,12,-10,69,-13],rim,2)
}
function silbonPortrait(){
 p([-83,75,-57,34,-8,19,47,27,81,63],grad(20,65,'#3bb6ab','#104c62'),D,3)
 line([-43,34,4,62,50,35],G,5)
 at(1,1,1.03,.045);silbonFace(.95);end()
}
function silbon(x,y,s,run=0,whistle=0,reach=0){
 const r=cl(run),q=cl(whistle),h=cl(reach),a=t*11.2,v=sin(t*3.7)
 const b=2*v+r*(5*cos(a*2)+6),dx=10*r+5*h,tail=5*sin(t*3.2)-16*r
 const trim='#ffce72',blue='#46718a',cloth='#12334c',skin='#b3916d'
 function segment(A,Z,w,color){
  const d=Z[0]-A[0],e=Z[1]-A[1],l=Math.hypot(d,e)
  at(...A,1,Math.atan2(-d,e))
  p([-w,-3,0,-w*.65,w,-3,w*.84,l*.38,w*.64,l+4,-w*.5,l+4,-w*.94,l*.68],color,D,2.7)
  p([-w+2,1,-2,5,-w*.45,l*.68,-w*.73,l*.46],blue,null)
  line([w*.8,3,w*.6,l-5],'#70b9bb',1.2);end()
 }
 function hinge(A,Z,len,sign){
  const d=Z[0]-A[0],e=Z[1]-A[1],l=Math.hypot(d,e)||1
  const f=sign*Math.sqrt(max(0,len*len-l*l*.25))/l
  return [(A[0]+Z[0])*.5+e*f,(A[1]+Z[1])*.5-d*f]
 }
 at(x,y,s,0,abs(s))
 for(let i of [-1,1]){
  let u=(a/(2*pi)+(i===1?.5:0))%1
  let lift=u>.5?sin(2*pi*u)**2*r:0,step=r*(u<.5?1-4*u:-cos(2*pi*u))
  let hip=[i*16,-158+b],foot=[i*23+step*52,-11-53*lift],knee=hinge(hip,foot,78,.23+.77*r)
  segment(hip,knee,13,cloth);segment(knee,foot,10,'#17283b')
  at(...knee);p([-8,0,1,-8,9,-2,6,6,-3,8],'#31415c',D,1.5);line([-6,0,1,-6,7,-2],trim,1.4);end()
  at(...foot,1,.51*lift)
  p([-10,-15,7,-13,10,0,27,5,30,11,-11,11],'#271e2e',D,2.7)
  line([-9,7,25,7],'#a8754e',2);line([-9,-10,7,-8],trim,1.8);end()
 }
 // Rear arm and the swinging sack are behind the poncho.
 let strap=[dx-49,-244+b]
 let shoulder=[dx-30,-251+b]
 let wrist=[strap[0]-12,strap[1]+25]
 let joint=hinge(shoulder,wrist,46,-1)
 segment(shoulder,joint,12,cloth);segment(joint,wrist,10,cloth)
 at(...strap,1,-.2+.09*sin(3.4*t)+.19*r*sin(a))
 for(let i=-1;i<=1;i++){
  at(i*6,0,1,.33*i)
  line([0,9,0,-52+i*6],D,10);line([0,8,0,-52+i*6],'#f8e0b6',5)
  for(let j of [-1,1])oval(j*3.5,-53+i*6,5,5,'#fff2ce',D,1.5)
  end()
 }
 p([-12,-7,10,-8,14,17,29,48,30,86,12,106,-21,108,-36,92,-40,58,-22,24],grad(0,106,'#bc8048','#a06437','#64322c'),D,3)
 p([-12,8,-25,58,-18,96,-29,83,-30,47],'#e89f51',null)
 line([-9,14,-3,44,18,82],'#67332e',2)
 for(let i=0;i<6;i++)line([-8+i*3,24+i*8,-2+i*3,21+i*8],trim,1.6)
 for(let i=0;i<3;i++)line([-16,i*4,12,i*4-2],trim,3)
 end()
 at(...wrist);oval(0,0,10,12,skin,D,2);for(let j=-1;j<=1;j++)line([-7,j*5,4,j*5-1],D,1.6);end()
 at(dx,-254+b)
 p([-31,-8,13,-16,38,1,43,61,41,110,9,93,-7,116,-22,96,-54+tail,112,-45,35],grad(0,111,'#28747c','#185c6c','#0a2943'),D,3)
 p([-26,14,7,26,-18,89,-49+tail,105],'#0b384f',null)
 p([12,27,34,15,38,98,26,76],'#359097',null)
 p([-46,1,-14,-12,23,-9,50,8,42,37,3,56,-51,29],'#175267',D,2.6)
 line([-48,20,3,44,44,27],trim,4);line([-44,11,3,34,42,19],'#5de0d3',2)
 for(let i=-3;i<=3;i++){let u=i*12,V=42-abs(u)*.42;line([u,V,u+tail*.25,V+10],trim,2)}
 line([-41,-6,29,83],D,14);line([-41,-6,29,83],'#b2733d',9);line([-42,-3,27,83],trim,2)
 p([-26,-10,22,-16,28,4,9,21,-29,6],'#963737');line([-23,0,7,10,24,-1],'#ff7750',3)
 end()
 let X=dx+5+q*5,Y=-306+b-2*q,rot=.04*v-.15*q+.09*r
 at(X,Y,1,rot);silbonFace(q);end()
 let A=[dx+32,-243+b],P=[A[0]+(1-h)*(21+43*r*sin(a))+h*111,A[1]+(1-h)*(108-32*r+v*4)-12*h]
 let E=hinge(A,P,57,-1)
 segment(A,E,13,'#19536b');segment(E,P,10,cloth)
 at(...P,1,-h*1.66-.16+.26*r*sin(a)*(1-h))
 rect(-10,-8,20,5,trim)
 p([-8,0,9,0,12,12,6,19,-7,17,-12,8],skin,D,2)
 for(let j=-1;j<3;j++){
  let u=j*5-3,l=j===2?11+13*h:13-9*h
  line([u,13,u+j,13+l,u+j-3,16+l],D,6)
  line([u,13,u+j,13+l,u+j-3,16+l],skin,3)
 }
 end();end()
 return [x+s*(X+10*cos(rot)-20*sin(rot)),y+abs(s)*(Y+10*sin(rot)+20*cos(rot))]
}
