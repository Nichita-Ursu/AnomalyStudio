// The portrait is a drawing. The physical print is the only trigger.
function skull(old,cry=0,hide=0){
 const ink='#0b0d1d',bone=old?'#c4b465':'#fcf6de',mid=old?'#716233':'#c7cee2',edge=old?'#ebbf5c':'#c8f4ff'
 if(old){
  p([-53,-6,-49,-37,-21,-61,17,-57,47,-31,51,-7,43,31,14,51,-16,48,-48,22],grad(-60,51,'#bb974b','#464126','#150e1b'),edge,2)
  p([-44,-29,-22,-52,16,-53,25,-40,-8,-43,-27,-21],bone,null)
  for(let i=0;i<3;i++)line([-27,-29-i*5,-9,-35-i*4,14,-32-i*4,30,-25-i*4],'#271928',2)
  mirror(()=>{p([35,-12,55,-17,51,4,43,16,31,18],'#564427');p([2,-14,21,-23,45,-14,38,4,10,6],ink)
   line([3,-14,21,-25,41,-19],bone,3)
   oval(22,-8,10,9,'#080d15');oval(22,-8,5,5,'#b9ff91');glow(22,-8,18,'#a3ff8090')
   line([39,3,31,9,47,18],'#a69043',2);line([12,4,8,9,28,15],'#15131e',2)})
  p([-40,9,-12,16,13,16,42,7,31,31,8,40,-14,38,-33,29],ink)
  for(let i=-5;i<=5;i++){
   let x=6*i,y=18-abs(i)*1.3
   p([x-2,y,x+3,y-1,x+1,y+7+(i%2)*2,x-2,y+5],bone,null)
   p([x-2,34-abs(i)*1.7,x+2,33-abs(i)*1.6,x,28-abs(i)*2],G,null)
  }
  p([-7,8,1,-9,8,7,0,5],ink,null);line([-15,42,4,45,25,36],mid,2)
  for(let i=0;i<4;i++)line([-34+i*21,35-abs(i-1)*4,-35+i*21,46+9*sin(t*3+i)],ink,3)
 }else{
  let low=42+cry*44
  p([-45,-8,-41,-40,-20,-60,12,-64,37,-48,47,-18,37,19,24,low-6,0,low,-24,low-6,-38,14],grad(-65,low,bone,'#e2e6f5','#8a8bb7'),D,3)
  p([-40,-27,-24,-50,7,-59,21,-53,-14,-44,-24,-23],'#ffffff',null)
  mirror(()=>{p([3,-10,16,-23,39,-17,33,3,16,9,7,3],'#9597b3',null)
   p([5,-7,13,-17,34,-13,36,0,26,8,11,3],ink)
   line([6,-19,26,-31,36,-29],'#625978',2)
   oval(22,-4,4,3.5-2.5*hide,W)
   for(let i=0;i<3;i++)line([17+i*6,1,19+i*6,9,21+i*4,14+8*i],ink,1.8)
   p([35,13,41,-4,37,24,24,low-8,25,29],'#78749a',null)})
  p([-5,11,0,5,5,11,0,10],ink,null)
  let h=4+cry*29,w=14+cry*9,y=17+h*.83
  oval(0,y,w,h,ink,'#5c3e56',3)
  if(cry>.12)for(let i=-3;i<=3;i++)for(let k of [-1,1]){
   let x=i*w/4,z=y+k*h*(.9-i*i*.029)
   p([x-2,z,x+2,z,x,z-k*min(h*.56,5+abs(i))],W,null)
  }
 }
}
function claw(old,x,y,r,s=1,bend=0){
 at(x,y,s,r)
 let f=old?'#69633c':'#dce3f0',edge=old?'#c59644':'#919cc0'
 p([-11,-8,11,-7,16,8,12,18,-10,18,-16,4],f,D,2)
 for(let j=0;j<4;j++){
  let a=j-1.5,X=a*7,L=(old?24:35)-abs(a)*5
  let pts=[X,11,X+a*4,13+L*.54,X+a*5-bend*8,13+L,X+a*5-5-bend*9,18+L]
  line(pts,D,7);line(pts,f,4);line([X,12,X+a*4,13+L*.54],edge,1)
 }
 line([-10,2,-25,7,-26,19],D,10);line([-10,2,-25,7,-26,19],f,6);end()
}
function anomalyPortrait(old){
 at(0,5,old?1.1:1)
 p([-69,73,-61,33,-16,16,19,16,59,35,71,74],old?'#3f3e27':'#aab7cf')
 skull(old,.24,1)
 if(!old)for(let i of [-1,1])claw(false,20*i,13,pi+.2*i,1.13)
 end()
}
// Y is the support plane. The far arm and near arm share the shoulder frame.
function creature(old,x,y,s,run=0,reach=0,cry=0,hide=0,lean=0,target=null){
 const u=t*(old?7:16),l=abs(s),step=cos(u)*run,heave=sin(t*(old?2.3:4.5))
 const color=old?'#393b29':'#ccd5e9',light=old?'#a59c53':'#f4fbff',shade=old?'#1c1820':'#8388aa'
 const hip=old?-141:-170,top=(old?-245:-295)+5*heave+run*8*cos(2*u)+hide*23
 function bone(a,b,w,f=color){
  let [x,y]=a,[X,Y]=b
  at(x,y,1,Math.atan2(x-X,Y-y))
  let h=Math.hypot(X-x,Y-y)
  p([-w,0,-w*.68,h-7,-w*.78,h+3,0,h+6,w*.71,h,w*.9,6,w*.51,-7,0,-10],f,D,2.5)
  p([0,0,w*.78,2,w*.6,h,-1,h,w*.25,h*.31],shade,null)
  line([-w*.86,4,-w*.58,h-5],light,2);end()
 }
 at(x,y,s,0,l)
 for(let i of [-1,1]){
  let foot=34*i+step*64*i,bend=max(0,-i*sin(u))*run,ankle=[foot,-11-bend*58],knee=[i*39+run*(22+35*bend)+step*i*31,hip*.51-bend*27]
  bone([i*18,hip],knee,17);bone(knee,ankle,12)
  at(...ankle,1,bend*.4)
  p([-12,9,-10,-7,9,-7,17,0,30,6,29,11,-12,11],color)
  for(let j=0;j<4;j++)line([10+j*5,6,11+j*5,10],shade,2)
  end()
 }
 let dx=lean*56+run*23+reach*14
 let neck=[dx,top-12],face=[dx+8+hide*12,top-43]
 p([-30,hip+11,-21,hip-35,dx-53,top+37,dx-59,top,dx-9,top-22,dx+51,top-5,dx+49,top+37,22,hip-34,28,hip+8,0,hip+24],grad(top,hip,light,color,shade),D,3)
 for(let j=0;j<6;j++){
  let Y=top+18+j*10,V=dx*(1-j*.085),w=42-j*3.6
  line([V-w,Y-4,V-w*.54,Y+6,V,Y+10,V+w*.56,Y+5,V+w,Y-4],shade,5)
  line([V-w,Y-6,V,Y+7,V+w,Y-6],light,1.6)
 }
 line([0,hip-9,dx,top+11],shade,3)
 p([-29,hip-2,2,hip+4,30,hip-7,25,hip+29,8,hip+21,-4,hip+36,-26,hip+20],old?'#211d1e':'#5c617c',D)
 if(old)for(let i=-2;i<=2;i++){let a=i*13;line([a,hip-6,a+2,hip+32+11*sin(t*3+i)],'#17131c',5)}
 bone(neck,face,18)
 at(...face,old?.84:.78,.07*heave-.13*cry+.13*hide);skull(old,cry,hide);end()
 let palm=[]
 for(let i of [-1,1]){
  let sx=dx+i*49,sy=top+14,arm=old?76:108,active=i===1?reach:0
  let wx=sx+i*18-run*i*62*cos(u)+active*(arm*1.66-18),wy=sy+arm*(1.8-active*1.67)-run*48+heave*6
  if(target&&i===1){wx=(target[0]-x)/s-11;wy=(target[1]-y)/l}
  if(hide){wx+=(face[0]+i*18-wx)*hide;wy+=(face[1]+17-wy)*hide}
  let vx=wx-sx,vy=wy-sy,dist=Math.max(1,Math.hypot(vx,vy)),h=Math.sqrt(max(0,arm*arm-dist*dist*.25))
  let pole=i<0?-1:1
  let ex=(sx+wx)/2+pole*vy*h/dist,ey=(sy+wy)/2-pole*vx*h/dist
  if(target&&i===1){ex=(sx+wx)/2;ey=(sy+wy)/2+min(42,h)}
  if(hide){ex+=(sx+i*17-ex)*hide;ey+=(sy+74-ey)*hide}
  bone([sx,sy],[ex,ey],old?17:13);bone([ex,ey],[wx,wy],old?13:10)
  claw(old,wx,wy,hide*pi-(1-hide)*active*1.42,.87,.36+.22*heave)
  if(i===1)palm=[x+s*wx,y+l*wy]
 }
 end()
 return palm
}
