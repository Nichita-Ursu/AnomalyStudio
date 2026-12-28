// Twin opposed horns, rusted skin and exposed cables. Model coordinates in logical units.
function shTower(x,y,alarm){
 const a=cl(alarm),w=sin(t*3.4)*3+a*2*sin(48*t)
 at(x,y)
 p([-15,100,-5,56,-9,-38,-4,-49,4,-50,9,-42,6,53,15,93,3,111],'#4c2932',D,3)
 p([-8,-41,-4,-47,0,-46,2,53,-8,87,-2,20],'#b36949',null)
 line([6,-42,9,-17,4,10,6,59,15,81],'#fb9762',2)
 for(let i=0;i<6;i++)line([-6,15+i*7,6,11+i*7],'#261727',3)
 for(let j of [-1,1]){
  let z=j>0?-20:1
  let wire=[j*29,z,j*(26+w),z+28,j*(15+w),53,0,74,-j*11,80]
  line(wire,D,4);line(wire,'#996153',1)
  at(0,z,j,-j*(.06+a*.032*sin(t*54)),1)
  p([-1,-8,18,-10,36,-18,55,-26,57,26,37,19,20,10,-1,9],grad(-26,25,'#ffc477','#aa583b','#502737','#251829'),D,3)
  line([11,-10,12,10,18,10,17,-10],D,3)
  p([20,-3,49,-17,48,-8,26,-2],'#ed8b55',null)
  line([21,5,40,10,50,19],'#341d2b',2)
  for(let i=0;i<4;i++)oval(25+i*6,-4-i*2,1.4,1.4,D)
  oval(55,0,13,26,'#8a4339',D,3)
  oval(56,0,11,24,grad(-24,24,'#16111e','#090817','#421321'),'#ffab68',2)
  oval(54,1,6,14,'#8f2627',D,2)
  oval(54,1,3+a*2,11, a>.22?'#ffe99d':'#ed6240')
  if(a){c.save();c.globalAlpha=a;glow(59,0,47+8*cos(48*t),'#ff3911ec');oval(57,0,5,17,'#ffdc72');oval(59,1,3,10,W);end()}
  end()
 }
 end()
}
function sirenPortrait(){
 p([-72,78,-52,56,-19,41,12,39,54,52,72,78],grad(45,76,'#ac5e3e','#321928'),D,3)
 line([-49,59,-24,51,-4,59,25,50,49,57],'#f7a05c',3)
 shTower(0,-29,.79)
}
function siren(x,y,s,walk=0,alarm=0,reach=0){
 let r=cl(walk),q=cl(reach),u=(t*.72)%1,k=cos(2*pi*u)*r,b=sin(t*2.71)
 const l=abs(s),hip=-257+10*r+6*r*cos(4*pi*u),chest=hip-158+b*3+6*q,hx=k*4+15*r+q*17,hy=chest-95
 const world=(X,Y)=>[x+X*s,y+Y*l]
 const shade='#311928',skin='#74352f',rim='#f69461',highlight='#d17747'
 at(x,y,s,0,l)
 function link(X,Y,U,V,h,w,near){
  const d=Math.hypot(U-X,V-Y)
  at(X,Y,1,Math.atan2(X-U,V-Y))
  p([-h*.7,-4,-h,d*.16,-w*.63,d*.68,-w,d-4,-w*.5,d+5,w*.6,d+5,w,d-4,w*.62,d*.8,h,d*.19,h*.6,-5],near?skin:shade,D,2.7)
  p([-h*.78,-2,h*.19,4,-w*.36,d*.61,-h*.79,d*.22],near?highlight:'#8b4637',null)
  p([h*.16,d*.22,h*.85,d*.15,w*.47,d*.73,w*.72,d,-w*.16,d],near?shade:'#211526',null)
  line([-h*.72,0,-h,d*.16,-w*.63,d*.68,-w,d-5],near?rim:'#a06050',1.8)
  for(let j=0;j<3;j++)line([-w*.64,d-8-j*6,w*.43,d-12-j*6],D,1.2)
  end()
 }
 for(let i of [-1,1]){
  let a=(u+(i<0?.5:0))%1,step=a<.5?1-4*a:-cos((a-.5)*2*pi),lift=a<.5?0:r*sin((a-.5)*pi*2)**2
  let fx=i*(25-14*r)+66*step*r,fy=-10-49*lift,kx=(fx+i*15)*.5+7+lift*40,ky=(fy+hip)*.5-lift*9
  link(i*14,hip,kx,ky,14,9,i>0);link(kx,ky,fx,fy,10,8,i>0)
  oval(kx,ky,8,9,shade,D,2);line([kx+1,ky-6,kx+6,ky-2,kx+5,ky+4],highlight,2)
  at(fx,fy,1,lift*.36)
  p([-8,-2,6,-3,13,3,24,6,26,10,-9,10],skin,D,2)
  line([-7,0,-9,9,24,9],highlight,1.5)
  for(let j=0;j<3;j++)line([12+j*4,5,13+j*4,9],D,1.4)
  end()
 }
 shTower(hx,hy,alarm)
 at(0,hip)
 let h=chest-hip
 p([-25,14,-29,-12,-16,-52,hx-23,h+67,hx-39,h+39,hx-49,h+11,hx-37,h-4,hx-14,h-13,hx+12,h-16,hx+43,h-3,hx+49,h+19,hx+37,h+49,hx+18,h+82,20,-44,29,-8,23,14,8,1,0,-5,-9,1],grad(h-15,14,'#b06544','#602f33','#3a1c2c','#7a3b32'),D,3)
 p([hx-34,h+5,hx-8,h+17,hx-7,h+59,-14,-50,hx-26,h+50],skin,null)
 p([hx+10,h+69,hx+35,h+34,hx+15,h+88,14,-38,26,-13,11,-25,1,-42],shade,null)
 line([-24,2,-28,-13,-16,-51,hx-20,h+72,hx-37,h+42,hx-45,h+12,hx-36,h-2,hx-12,h-13],rim,2.3)
 line([hx-41,h+7,hx-18,h+5,hx,h+14,hx+22,h+4,hx+39,h+10],shade,6)
 line([hx-39,h+5,hx-16,h+3,hx,h+12,hx+22,h+2,hx+39,h+8],rim,2)
 for(let j=0;j<7;j++){
  let X=hx*(1-j*.056),Y=h+18+j*9,w=36-j*2.5
  for(let i of [-1,1]){
   let a=[X+4*i,Y+9,X+w*.67*i,Y-1,X+w*i,Y+5]
   line(a,shade,6);line(a, i<0?highlight:'#a15a3e',2.4)
  }
 }
 line([hx,h+16,hx*.64,h+76,0,-41],D,2)
 for(let i of [-1,1])line([24*i,-17,13*i,-15,0,-6],highlight,2)
 end()
 let hand
 for(let i of [-1,1]){
  let reachAmt=i>0?q:0,sx=hx+i*40,sy=chest+9
  let X=(hx+i*(84+3*b)-k*89*i)*(1-reachAmt)+310*reachAmt,Y=(sy+278-18*r+6*b)*(1-reachAmt)-320*reachAmt
  let dx=X-sx,dy=Y-sy,d=Math.hypot(dx,dy),h=Math.sqrt(max(0,144*144-d*d*.25))
  let ex=(sx+X)*.5+i*dy*h/d,ey=(sy+Y)*.5-i*dx*h/d
  link(sx,sy,ex,ey,12,7,i>0);link(ex,ey,X,Y,8,11,i>0)
  oval(ex,ey,6,7,shade,D,1.8)
  let angle=Math.atan2(ex-X,Y-ey)*(1-reachAmt)-1.51*reachAmt
  at(X,Y,1,angle)
  p([-9,-7,-12,12,-14,24,-6,31,10,29,14,17,8,-8],skin,D,2.6)
  for(let j=0;j<4;j++){
   let a=j-1.5,F=a*6,L=39-abs(a)*6+sin(t*4+j)*3
   let tip=F+a*4-6+8*q
   let path=[F,12,F+2*a,26,F+6*a,26+.62*L,tip,27+L]
   line(path,D,6);line(path,j<2?highlight:skin,3.2)
   p([tip-2,L+26,tip+2,L+26,tip-3,L+34],rim,D,1)
  }
  line([-9,6,-21,22,-19,38],D,7);line([-9,6,-21,22,-19,38],highlight,3)
  end()
  if(i>0)hand=world(X,Y)
 }
 end()
 return {hand,left:world(hx-55,hy+1),right:world(hx+57,hy-20)}
}
