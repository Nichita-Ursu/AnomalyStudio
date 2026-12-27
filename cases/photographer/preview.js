const canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),select=document.querySelector('select')
if(location.search.includes('half')||!location.search){canvas.width=540;canvas.height=960}
const labels=['Ветров','Лида','Антон','Начальник','Ящик отдела','Остановка','Коридор','Гостиница','Ветров · лицо','Лида · лицо','Антон · лицо','Начальник · лицо','Кресло у двери','Кресло у окна','Фотография','Печать']
const tl=gsap.timeline({paused:true}).to({i:0},{i:16,duration:16,ease:'none'})
function vet(x,y,h,v='three'){c.save();c.translate(x,y);c.scale(h/755,h/755);c.translate(-270,-853);turnaround(c,v);c.restore()}
function cast(id,x,y,h,t,p='idle'){c.save();c.fillStyle='#08112062';c.beginPath();c.ellipse(x,y,h*.16,h*.018,0,0,7);c.fill();drawCast(c,id,x,y,h,t,p);c.restore()}
function draw(time){
const i=Math.floor(time),t=time-i+1.12,k=canvas.width/540
c.setTransform(k,0,0,k,0,0);c.save();c.lineCap=c.lineJoin='round'
let g=c.createRadialGradient(240,342,4,265,430,595);g.addColorStop(0,'#9ba7a8');g.addColorStop(1,'#283747');c.fillStyle=g;c.fillRect(0,0,540,960)
if(i<4||i>=8&&i<12){
let j=i%4,h=i<4?772:2460,y=h+(i<4?88:146)
if(!j)vet(270,y,h)
else cast(['','lida','anton','chief'][j],270,y,h,t)
}else if(i===4)mailbox(c,.44)
else if(i===5){drawStop(c,t,12);cast('lida',288,724,390,t)}
else if(i===6){station(c);cast('lida',106,829,564,t,'fear');vet(236,894,696);cast('anton',437,917,696,t,'reach')}
else if(i===14){drawHotel(c,t,'photo',1,{foreground:false});drawCast(c,'lida',273,941,746,t,'sit');drawHotelEdge(c)}
else if(i===15){station(c);c.fillStyle='#08101bb5';c.fillRect(0,0,540,960);caseLetter(c,270,441,473,-.14)}
else{drawHotel(c,t,'wide',i===12?0:1);if(i===7){vet(123,834,605);cast('lida',344,872,561,t,'fear')}}
g=c.createRadialGradient(270,430,240,270,470,596);g.addColorStop(0,'#00000000');g.addColorStop(1,'#02041265');c.fillStyle=g;c.fillRect(0,0,540,960);c.restore()
}
labels.forEach((s,i)=>select.add(new Option(s,i)));select.onchange=()=>draw(+select.value);window.__timelines={preview:tl};draw(0)
