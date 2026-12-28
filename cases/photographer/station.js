// Police corridor and letterbox. Coordinates in 540×960.
(function(){
function kit(c){
const r=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},p=(s,f,l,w=1)=>{let a=new Path2D(s);if(f){c.fillStyle=f;c.fill(a)}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(a)}},g=(x,y,X,Y,...s)=>{let a=c.createLinearGradient(x,y,X,Y);s.forEach((v,i)=>a.addColorStop(i/(s.length-1),v));return a},txt=(s,x,y,z,f)=>{c.fillStyle=f;c.font='bold '+z+'px Arial';c.textAlign='center';c.fillText(s,x,y)},light=(x,y,z,v)=>{let a=c.createRadialGradient(x,y,0,x,y,z);a.addColorStop(0,v);a.addColorStop(1,v.slice(0,7)+'00');r(x-z,y-z,2*z,2*z,a)}
return {r,p,g,txt,light}}
window.station=function(c){
c.save()
let {r,p,g,txt,light}=kit(c)
r(0,0,540,960,g(0,0,0,960,'#1c2b37','#859298','#849ca0','#4c5e64','#242c39'))
p('M0 0L184 244H360L540 0V960L360 620H184L0 960Z',g(0,0,0,900,'#354451','#a6b5b0','#596a71','#89918e'))
for(let i=-4;i<6;i++)p('M'+(260+i*46)+' 620L'+(260+i*152)+' 960',null,'#30445280',2)
for(let i of [620,649,694,766,874])r(0,i,540,2,'#27353b88')
for(let i of [0,1]){
c.save();if(i){c.translate(540,0);c.scale(-1,1)}
p('M0 0L185 245V620L0 960Z',g(0,0,185,0,'#38424b','#b4b7a9','#8a9995'))
p('M0 464L185 470V620L0 960Z',g(0,0,185,0,'#23323c','#43656d','#384f56'))
p('M0 464L185 470M0 942L185 614',null,'#2b2525',10)
for(let [x,y,w,h] of [[9,62,84,866],[117,180,41,532],[165,226,16,425]]){
c.save();c.translate(x,y);c.transform(w/84,.97,0,h/866,0,0)
p('M0 0H84V'+(866-2.45*84*866/h)+'L0 866Z',g(0,0,84,0,'#291e20','#644b40','#86604b','#433032'),'#1a1c23',5)
c.restore()}
c.restore()}
r(185,244,175,373,'#566970');r(198,261,148,286,'#263744')
for(let i=0;i<3;i++)r(204+i*47,267,41,270,g(0,267,0,536,'#d0e9e4','#9cbfcc','#426185'))
for(let j=0;j<25;j++)r(201,268+j*10,142,3,'#38506784')
r(195,546,154,7,'#d3dfd5');r(212,566,120,42,'#3b4950')
for(let j=0;j<14;j++)r(217+j*8,566,5,41,'#a9b8b3')
for(let [y,w] of [[24,210],[151,116],[218,62]]){
r(270-w/2,y,w,w*.22,'#3a464a');r(275-w/2,y+2,w-10,w*.17,'#fff7d1');light(270,y,w,'#ffeab457')}
r(17,255,67,49,'#162330');r(19,257,63,45,'#35526a');txt('214',50,289,25,'#f1e2b4')
r(454,291,72,108,'#352f2a');r(458,296,64,99,'#ae9166')
for(let j=0;j<3;j++){c.save();c.translate(464+j%2*24,302+j*23);c.rotate(j*.14-.12);r(0,0,31,41,'#e1d9be');for(let k=0;k<5;k++)r(3,9+k*5,23,1,'#797363');r(12,2,4,4,'#852828');c.restore()}
light(264,342,275,'#a6edff55');c.restore()}
window.caseLetter=function(c,x,y,w,a=0){
let {p,g,light}=kit(c);c.save();c.translate(x,y);c.rotate(a);c.scale(w/400,w/400)
c.shadowColor='#060609bd';c.shadowBlur=17;c.shadowOffsetY=13
p('M-200 -110H200V110H-200Z',g(-145,-80,120,130,'#313039','#0f1016','#292936'),'#080a10',3)
c.shadowColor='transparent'
p('M-199 109L0 -25L199 109M-199 -110L0 37L199 -110',null,'#55505b',2)
p('M-199 -110L-12 34Q0 43 12 34L199 -110Z',g(0,-110,0,34,'#35343e','#17171f'),'#09090f',3)
c.translate(0,22)
for(let i=0;i<8;i++){c.rotate(Math.PI/4);p('M-11 -24Q-1 -32 12 -25L19 -16L-2 -12L-12 3Z',g(0,-28,0,0,'#fb6852','#c22d26','#751521'),'#400f19',1.3)}
light(-10,-18,21,'#ff856138');c.restore()}
window.mailbox=function(c,t){
let {p,r,txt,light,g}=kit(c);c.save()
r(0,0,540,960,g(0,0,540,960,'#12202c','#85898a','#1c2c3a'))
for(let j=0;j<14;j++){r(0,72*j,540,4,'#202d39');r(j%2*130,72*j,4,72,'#1c2d3888')}
r(27,160,486,635,'#13202a');r(34,164,472,609,g(0,148,0,770,'#6d8694','#2d4458','#233242','#546578'))
r(41,167,460,5,'#aec5cb');r(56,222,428,98,'#112135');txt('ДЕЖУРНАЯ ЧАСТЬ',270,282,34,'#eee2be')
r(51,367,438,76,'#10111a');r(44,351,452,20,g(0,350,0,371,'#95b2bb','#425069'))
for(let j of [53,487])for(let y of [184,744]){r(j-4,y,9,10,'#a3a9a7');r(j-4,y+4,9,2,'#252e39')}
r(232,685,76,42,'#202938');r(244,689,52,32,'#0f1822')
light(111,205,300,'#c8effd40')
c.beginPath();c.rect(0,379,540,620);c.clip();let y=590-330*Math.min(1,t/1.7)
caseLetter(c,273,y,385,-.035)
c.translate(267,y+60+600*Math.max(0,t-1.28)**2)
p('M20 490L-64 152Q-106 110 -90 44L-75 9Q-71 2 -63 12L-57 44L-45 -42Q-40 -55 -30 -44L-25 7L-14 -57Q-9 -72 1 -58L6 4L14 -46Q24 -56 30 -43L34 19L46 -16Q58 -28 60 -6L59 51L80 119L184 490Z',g(-81,0,75,0,'#10121a','#414554','#191924','#383946','#101321'),'#080b12',3)
p('M-60 49L-43 70L-54 27M-25 8L-22 41M6 5L9 39M34 19L34 55M-54 91L24 104L-15 86M-49 116L60 106',null,'#070d18',4)
p('M-77 142L89 114L200 450H-20Z',g(-68,180,132,150,'#3c424e','#141722','#292634'),'#090d17',4)
p('M-64 157L86 133M-49 169L44 181L-31 187',null,'#5b6070',2)
c.restore()}
})();
