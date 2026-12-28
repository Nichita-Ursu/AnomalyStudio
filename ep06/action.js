// Stage coordinates are in half-resolution logical pixels.
function cam(x,y,z,r=0){at(270,437,z,r);c.translate(-x,-y)}
function roof(x,y,w){
 at(x,y)
 rect(0,0,w,1600,grad(0,620,'#3b3258','#15162e'))
 for(let i=0;i<floor(w/49);i++)for(let j=0;j<7;j++){
 rect(i*49+8,j*70+47,34,53,D);rect(i*49+11,j*70+50,26,32,(i+j*7)%3?'#36426a':'#ffac68')}
 rect(-4,0,w+8,27,D);rect(-4,0,w+8,7,'#ffba77')
 for(let i=0;i<w-30;i+=41)rect(i+3,11,34,9,'#63668d')
 end()
}
function debris(x,y,d,col=G,n=32){
 if(d<0||d>1.8)return
 seed=812
 for(let i=0;i<n;i++){
 let f=rand()*659,a=rand()*6.28,w=rand()*18+2
 at(x+cos(a)*f*d,y+sin(a)*f*d+387*d*d,1,d*19+i)
 p([-w,3,w,-w,9,w],i%3?col:'#524f89',D,1);end()}
}
function halo(x,y,d,f=B){
 if(d<0||d>.79)return
 at(x,y);c.globalAlpha=cl(1-d/.79)
 glow(0,0,261,f+'a0')
 for(let i=0;i<3;i++)oval(0,0,d*(450+132*i),d*(450+132*i),null,f,7-i*3)
 for(let i=0;i<24;i++){c.rotate(pi/12);let r=d*442+rand()*36;p([-6,r,6,r,1,r+184*rand()],f,null)}
 end()
}
function chase(){
 let land=hit(21,.29),distance=(t-14.4)*378
 if(t>=16.4&&t<18.16){
 let q=ease(16.48,1.14),h=hit(17.62,.51)
 world('city',distance*.3)
 cam(305,361,1.18+.22*q,-.074*q)
 seal(396,317,162,-t*.9,'#ffd59b')
 let tip=fea(407,675,-1.22,q,1)
 line([532,499,tip[0],tip[1]],'#461035',25);line([532,499,tip[0],tip[1]],R,12)
 line([532,499,tip[0],tip[1]],W,3)
 glow(...tip,135,'#fc429caa')
 if(h)debris(...tip,t-17.62,R,24)
 end()
 }else if(t<19.3){
 let x=255+33*sin(t*4)+63*ease(17,2)
 cam(270,427,1.04,.018*sin(t*10))
 world('city',distance)
 for(let i=-1;i<6;i++){
 let u=154*i-distance%154,drop=cl((38-u)/132)
 at(u,612+drop*253,1,drop*.6);roof(0,0,149);end()
 }
 for(let a of [14.47,16.56,18.16]){
 let d=t-a
 if(d>0&&d<1.38){
 let X=106-218*d
 line([X+229,0,X,611,X-110,931],'#36122e',39)
 line([X+229,0,X,611,X-110,931],'#ff396d',16)
 line([X+229,0,X,611,X-110,931],W,4)
 debris(X,602,d,R)}}
 hero(x,610,1.05,'shock',1,false,.17,.5)
 end()
 }else if(t<22.5){
 let u=cl((t-19.3)/1.7)
 cam(223+96*u,366+56*land+47*ease(20.25,.73),1.06+.36*ease(21.2,1.3),-.053*sin(pi*u))
 world('city',1852+226*u)
 roof(-586,620,711);roof(334,620,652)
 hero(86+305*u,620-153*sin(pi*u),1.02,u===1?'relief':'fear',u===1?0:.83,false,.21*sin(pi*u),.41+.65*sin(pi*u))
 if(u===1)debris(371,617,t-21,G,9)
 end()
 }else{
 let erase=ease(23.41,1.16)
 world('city',2078);roof(-586,620,711);roof(334+450*erase,620,652)
 hero(391-115*erase,620+.6*erase,1.03,erase>.15?'shock':'relief',0,false,-.13*erase,.26+erase*.89)
 at(258,235,1,-.08)
 rect(-221,-67,442,112,'#ffe8bc');txt('ДОЛЕТЕЛ',0,18,73,D,390,0)
 rect(-204,-38,409*erase,52,'#ff3860')
 line([-202,4,-202+410*erase,-24],D,9)
 end();debris(362,618,t-24.3,R)
 }
}
function fall(){
 let grab=ease(26.44,1.05),cut=ease(29.24,.22),stop=ease(32.98,.62)
 let rush=(t-24.88)*772-772*max(0,min(1.76,t-27.5))
 let x=260+62*sin(t*4)*grab*(1-cut),y=534+39*sin(3*t)*(1-stop)
 cam(270,422,1+.21*grab-.18*cut,.076*sin(t*4)*(1-stop))
 world('abyss',min(rush,5290))
 let u=ease(32.75,.74)
 if(u>0){let X=79-319*(1-u)
 sam(X,660,1.07,1,.95)}
 let a=hero(x,y-52*u,.93-.26*u,'shock',.62*(1-u),false,.39*sin(5*t)*(1-grab+cut)*(1-u),1)
 let [X,Y]=a.hand
 if(t>=26.2&&t<30.24){
 let xx=X+172*(1-grab)+237*cut,yy=Y-552*cut
 line([438,-135,xx,yy],D,13);line([438,-135,xx,yy],G,6)
 if(t>=28.88&&t<29.37){
 let v=cl((t-28.88)/.48)
 let x=X+390-446*v,y=Y-239+148*v
 line([788,Y-239,x,y],R,13);line([788,Y-239,x,y],W,3)
 feaQuill(x,y,-1.49,-.43)}
 if(t>=29.25){line([X,Y,X+62*cut,Y-61],G,6);debris(X,Y-61,t-29.25,R)}
 }
 halo(257,393,t-33.44);end()
}
function rescue(){
 let u=ease(36.64,2.61)
 world('city',2400);at(270,457,1+u,u*pi)
 if(u>.001){c.translate(-270,-457);world('city',2400+u*850)}
 end()
 for(let i=0;i<12;i++){
 let f=(t*.42+i*.67)%1
 at((i*137)%620-34,1040-1287*f,(.21+i%3*.1),t*(i%2?1:-1))
 c.beginPath();c.rect(-44,-5,88,231);c.clip();roof(-39,0,78);end()
 }
 let k=hit(35.18,.43)
 at(270,437,1+.1*k)
 let h=sam(-124,194,1.15,1,1)
 hero(h[0],h[1]+95,.69,'hope',0,false,-.33,.55)
 end()
 halo(270,409,t-35.18);halo(270,433,t-37.7,G)
}
