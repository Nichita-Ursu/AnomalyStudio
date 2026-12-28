function sphere(x,y,r,index=0,crack=0){
 const f=['#ff755e','#ffb94e','#8a60ff'][index],b=['#742158','#84411c','#341161'][index]
 if(r<1)return
 at(x,y,r/100)
 glow(0,0,182,f+'93')
 for(let k of [-1,1]){
 at(k*crack*92,crack*k*58,1,k*crack*.89)
 c.beginPath();c.moveTo(0,-117);for(let j=0;j<11;j++)c.lineTo(j%2?13:-11,-98+j*20)
 c.lineTo(0,113);c.lineTo(k*118,113);c.lineTo(k*118,-117);c.clip()
 let g=c.createRadialGradient(-44,-53,2,0,0,102)
 g.addColorStop(0,W);g.addColorStop(.26,f);g.addColorStop(.67,b);g.addColorStop(1,D)
 oval(0,0,100,100,g,f,4);c.clip()
 for(let j=0;j<11;j++){
 let h=(j*21+t*22)%228-114
 line([-102,h+4,-68,h+16,2,h+23,64,h+14,101,h],j%3?'#ffffff33':'#140e383a',3+j%5)
 }
 for(let j=0;j<66;j++){let v=sin(j*73.2)*98,u=cos(j*42.83+t*.28)*97;oval(u,v,1,1.4,W)}
 end()}
 if(crack<.2){at(0,0,1,-.29)
 c.beginPath();c.ellipse(0,0,151,33,0,0,pi);c.strokeStyle=G;c.lineWidth=6;c.stroke();end()}
 end()
}
function vortex(x,y,s){
 if(s<=0)return
 at(x,y,s,t*.39)
 glow(0,0,305,'#f523abbb')
 for(let i=0;i<40;i++){
 c.rotate(.76);let v=1-(t*.8+i/40)%1
 p([89,0,130+134*v,10*v,105,8,76,32],i%4?'#ffab924a':'#ff6deaac',null)
 }
 for(let i=0;i<6;i++)oval(0,0,78+i*9,78+i*9,null,i%2?'#ffd0a3':'#b4478b',4)
 oval(0,0,77,77,'#040011',W,3)
 at(0,0,1,-t*.39-.26)
 oval(0,0,194,25,null,'#ff854f',8);oval(0,0,194,22,null,W,3);end();end()
}
function battle(){
 let d=t-47
 world('cosmos')
 if(t<49.4){
 let a=ease(47,.8),q=ease(47.8,1.27),h=hit(47.81,.5)
 cam(270,426,1+.18*h,.058*sin(71*t)*h)
 let H=sam(87+70*a,615,1.01,a,1)
 sphere(546-125*a,367,115,0,q)
 if(q>0){line([H[0],H[1],423,366,495,183],B,9);debris(392,360,d-.81,G)}
 halo(329,368,d-.81);end()
 }else if(t<52){
 let q=ease(49.4,1.21),u=cl((t-50.6)/1.4)
 if(!u)sphere(262,846-261*q,109,1)
 if(u){glow(258,584,413*(1-u),'#ff7733fc');debris(262,585,u,G,81);halo(262,579,u,G)}
 at(253+134*u,402-117*sin(u*pi),1,-u*4.1)
 hero(0,141,.9,'shock',.79,false,.13,1);end()
 }else{
 let q=ease(52,2.84),u=ease(54.7,1.12),z=ease(55.84,1.46)
 let x=338,y=375
 vortex(x,y,(.44+.81*q)*(1-z))
 let a=1.4*q
 at(x-216*(1-q)*cos(a)-72*q+104*z,y+136*(1-q)-80*sin(a)+161*z,1-.54*q+.52*z,4*q-4*z)
 hero(0,135,.93,'shock',.8,false,0,1);end()
 if(u>0){
 let H=sam(-142+275*u,674,1.16,u,1)
 if(u>.6){
 line([...H,338,375,550,12],'#5c66ff',31*u)
 line([...H,338,375,550,12],W,9*u)}
 halo(x,y,t-55.84);debris(x,y,t-55.84,B,46)
 }
 }
}
