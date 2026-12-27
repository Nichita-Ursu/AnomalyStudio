// Сцена 01. Координаты постановки 540 × 960, время в секундах.
(() => {
  const {PI,sin,cos,sqrt,atan2,hypot,acos} = Math, tau=PI*2;
  const ink='#0e1622', rim='#96c3ce';
  let c,seed,scale;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
  const ellipse=(x,y,w,h,f)=>{
    c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fillStyle=f;c.fill();
  };
  function path(d,f,s,w=1) {
    const p=new Path2D(d);
    if(f){c.fillStyle=f;c.fill(p)}
    if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}
  }
  function line(x,y,u,v,f,w=1){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke();
  }
  function at(x,y,a=0){c.save();c.translate(x,y);c.rotate(a)}
  const end=()=>c.restore();
  function grad(x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v);
    colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));return g;
  }
  function glow(x,y,w,h,col) {
    at(x,y);c.scale(w,h);
    const g=c.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
    rect(-1,-1,2,2,g);end();
  }
  const cache=new Map();
  function layer(draw,w,h,scroll,y=0){
    let item=cache.get(draw);
    if(!item||item.scale!==scale){
      const canvas=document.createElement('canvas');
      canvas.width=w*scale;canvas.height=h*scale;
      const main=c;c=canvas.getContext('2d');c.scale(scale,scale);
      c.lineJoin=c.lineCap='round';seed=31;draw();c=main;
      cache.set(draw,item={scale,canvas});
    }
    for(let x=-(scroll%w);x<540;x+=w)c.drawImage(item.canvas,x,y,w,h);
  }
  function windowPane(x,y,w,h,on){
    rect(x-2,y-2,w+4,h+5,'#526474');
    rect(x-2,y-2,w+3,h+4,'#132132');
    const color=on?(rand()<.6?'#ffdc9a':'#edac6c'):(rand()<.2?'#7799ad':'#385268');
    rect(x,y,w,h,grad(x,y,x,y+h,on?'#ad633c':'#172938',color));
    if(rand()<.42)rect(x,y,w,rand()*h*.8,'#141d2a99');
    rect(x+w*.6,y,1.6,h,'#1b2b3b');rect(x,y+h*.33,w,1.4,'#18212b');
    if(on){
      if(rand()<.55)path(`M${x} ${y}l${w*.28} 0l-3 ${h}H${x}Z`,'#985a3d99');
      glow(x+w*.5,y+h*.5,w*1.3,h*1.4,'#ffac453b');
    }
    rect(x-3,y+h+1,w+6,1.4,'#8195a3');
  }
  function tower(x,y,w,n){
    at(x,y);
    for(let i=0;i<4;i++){
      const u=rand()*(w-50),a=rand()*38;
      rect(u,-a,30,a,'#142132');rect(u-1,-a,32,2,'#658198');
      line(u+10,-a,u+10,-a-34,ink,1.2);
      for(let j=0;j<3;j++)line(u,-a-16-j*6,u+20,-a-16-j*6,ink);
    }
    rect(0,0,w,560,grad(0,0,w,0,'#293d51','#3d5368','#273d50'));
    path(`M${w} 0l38 22v550h-38Z`,'#192b3c');
    rect(-3,-3,w+6,10,'#0f1e2c');rect(-4,-3,w+7,2,'#7596ab');
    for(let i=0;i<1200;i++)rect(rand()*w,rand()*520,rand()*5,rand()*6,'#0b132213');
    const step=w/n;
    for(let i=0;i<n;i++){
      rect(step*i,8,1,540,'#182938');
      for(let j=0;j<10;j++){
        const u=step*i+11,v=22+j*57;
        rect(u-10,v-15,step-1,1,'#192c3e');
        windowPane(u,v,step-23,30,rand()<.27);
        if(i===1||i===n-2){
          rect(u-15,v+16,step+6,22,'#1a2d40');
          rect(u-14,v+18,step+4,16,grad(0,v+18,0,v+34,'#486175','#263f53'));
          for(let k=0;k<step;k+=6)rect(u+k-12,v+18,1,16,'#21354a');
          rect(u-15,v+16,step+6,1.4,'#8c9ca5');
        }
      }
    }
    end();
  }
  function city(){
    rect(0,0,1060,570,grad(0,0,0,490,'#0e1a2e','#3e607d','#7196a1'));
    glow(467,182,255,255,'#add8ec55');
    for(let i=0;i<100;i++)glow(rand()*1060,rand()*300,80+rand()*120,14+rand()*22,'#10263a2b');
    for(let i=0;i<15;i++){
      const x=i*75,y=210+rand()*130;
      rect(x,y,78,370,'#344e65');
      rect(x+4,y-24,37,30,'#344e65');
      for(let j=0;j<110;j++)rect(x+6+(j%6)*12,y+10+Math.floor(j/6)*17,6,9,rand()<.15?'#eabd87':'#263e55');
    }
    tower(-34,90,345,6);tower(564,142,267,5);tower(823,35,265,5);
    rect(0,0,1060,570,grad(0,240,0,560,'#18324500','#507a9044','#6793a3ae'));
    for(let i=0;i<3;i++)path(`M-5 ${85+i*10} Q478 ${300+i*13} 1065 ${75+i*10}`,null,'#102234cd',1.5);
    for(let i=0;i<21;i++){
      const x=i*54;
      rect(x,474,3,84,ink);rect(x+1,474,1,84,'#708895');
      for(let j=1;j<6;j++)rect(x+j*9,483,1,70,'#1d3445');
    }
    rect(0,481,1060,3,ink);rect(0,482,1060,1,rim);
    rect(0,530,1060,3,ink);
    rect(0,549,1060,18,'#243444');
  }
  function branch(x,y,len,a,d){
    const X=x+sin(a)*len,Y=y-cos(a)*len;
    line(x,y,X,Y,'#172839',.4+d*d*.49);
    if(d>0){
      branch(X,Y,len*(.7+rand()*.2),a+rand()*.5-.25,d-1);
      branch(X,Y,len*(.5+rand()*.26),a+(rand()>.5?1:-1)*(.35+rand()*.65),d-1);
    }
  }
  function car(x,y,k,body){
    at(x,y);c.scale(k,Math.abs(k));
    ellipse(11,0,240,11,'#0d1926df');
    path('M-201 -31L-206 -80L-155 -88L-92 -131Q-61 -144 41 -139Q68 -138 138 -90L208 -77Q225 -72 225 -34L210 -20L-183 -19Z',
       grad(0,-141,0,-17,'#b2d5de',body,body,'#182538','#0c1623'),ink,2);
    path('M-152 -86L-86 -128Q-58 -137 39 -133Q58 -133 125 -87Z','#0e1927','#83a5bb',1.6);
    path('M-125 -91L-80 -124L-32 -128L-34 -91ZM-21 -128L39 -127Q67 -120 108 -91L-21 -91Z',grad(0,-125,0,-90,'#52738d','#132536'));
    path('M-42 -127L-75 -91L-85 -91L-53 -127ZM7 -127L-18 -99L-18 -128ZM92 -98L74 -92L68 -92L85 -103Z','#a4d2e72c');
    path('M-199 -80L125 -84L203 -76M-183 -50H198',null,'#b3cad578',2);
    path('M-116 -84Q-122 -60 -96 -30H96L101 -84M-28 -84L-26 -30',null,'#101d2e',1.5);
    for(const j of [-102,-11]){
      rect(j,-74,21,5,ink);rect(j,-74,19,2,rim);
    }
    ellipse(93,-87,14,7,ink);ellipse(92,-90,12,3,body);
    path('M-205 -78h34l-10 16h-23Z','#ed5246');rect(-204,-75,21,3,'#ffb382');
    path('M183 -74l34 5l4 14h-22Z','#d0d1bd');rect(204,-64,13,4,'#f8c579');
    for(const u of [-134,144]){
      ellipse(u,-33,41,40,'#0a111d');
      ellipse(u,-32,32,32,'#172331');
      ellipse(u,-32,21,21,grad(u,-53,u,-11,'#8197a4','#2b3b4a'));
      for(let j=0;j<7;j++){
        at(u,-32,j*tau/7);path('M-2 -6L-5 -17H5L2 -6Z','#16212f');end();
      }
      ellipse(u,-32,4,4,'#849dad');
      path(`M${u-42} -34a42 42 0 0 1 84 0`,null,'#b1d1de83',2);
    }
    glow(-191,-70,36,30,'#fd553d64');
    end();
  }
  function road(){
    c.translate(0,50);
    for(const x of [180,790,980])branch(x,548,143,rand()*.4-.2,7);
    rect(0,550,1250,125,grad(0,550,0,675,'#233749','#537088','#213749'));
    for(let i=0;i<1300;i++)rect(rand()*1250,550+rand()*115,2+rand()*68,rand()*2,'#94cee52b');
    for(let i=0;i<5;i++)rect(265*i,628,147,4,'#cbccb598');
    car(242,611,1.05,'#506579');car(730,606,-.94,'#863f40');car(1076,585,.75,'#526675');
    for(const x of [37,910,933]){
      for(let i=0;i<50;i++)rect(x+rand()*55-26,610+rand()*50,rand()*35,rand()*2,'#f4654d5c');
    }
  }
  function sidewalk(){
    rect(0,0,800,310,grad(0,0,0,310,'#718fa0','#436377','#223847','#0f1f30'));
    rect(0,0,800,5,'#1c2d40');rect(0,5,800,2,'#8eafbd');
    for(let y of [32,105,219]){
      rect(0,y,800,3,'#162b409e');rect(0,y+3,800,1,'#9cc4d785');
    }
    for(let i=0;i<4;i++){
      line(i*200+113,0,i*200+58,105,'#1426389c',2);
      line(i*200+158,105,i*200+91,219,'#132438c0',2.5);
      line(i*200+80,219,i*200+12,310,'#132438bc',3);
    }
    for(let i=0;i<2500;i++){
      const x=rand()*800,y=rand()*310;
      rect(x,y,rand()*rand()*73,.4+rand()*1.6,rand()<.6?'#a0dbee32':'#11253656');
    }
    for(let i=0;i<15;i++){
      const x=rand()*800,y=rand()*300;
      ellipse(x,y,rand()*97,rand()*8,'#162b4080');
      rect(x-47,y,73,1.3,'#c3e8f389');
    }
  }
  function lamp(x){
    at(x,650);ellipse(0,0,36,6,'#182c3f');
    path('M-12 0L-10 -56L-6 -69L-4 -405Q-4 -440 27 -440L93 -440',null,'#11202f',7);
    path('M-13 0L-9 -66L-6 -74L-6 -413Q-4 -446 26 -444H91V-437H26Q1 -438 1 -410L4 -74L9 -65L12 0Z',
      grad(-10,0,10,0,'#111e2a','#20344a','#84a2ad'),ink,2);
    for(let y of [-76,-66,-13,-6])rect(-13,y,26,4,ink);
    rect(-5,-126,10,20,'#c7c3ae');rect(-5,-122,10,6,'#984240');
    path('M56 -429Q61 -455 95 -457Q134 -457 139 -429Z','#273741',ink,2);
    rect(60,-429,76,6,'#fff7ce');
    path('M60 -423H135L298 75H-113Z',grad(0,-423,0,64,'#ffdda475','#ffda8a22','#ffb85509'));
    glow(98,-424,129,144,'#f7b866a6');glow(98,-425,65,25,'#ffefbcd9');
    glow(95,24,280,54,'#ffda934a');
    for(let i=0;i<132;i++){
      const y=rand()*304;
      rect(79+(rand()-.5)*(67+.31*y),y,rand()*48,rand()*2.7,'#ffc68060');
    }
    end();
  }
  // World-space stance, cubic swing with matching velocity at toe-off and heel strike.
  function leg(p,y,near){
    const u=Math.max(0,2*p-1), lift=sin(PI*u)**2;
    const dx=75-300*p+300*u*u*(3-2*u);
    const roll=lift*(.95-1.28*u);
    const dy=685-y-lift*(56-43*u);
    const angle=atan2(-dx,dy),bend=acos(Math.min(1,hypot(dx,dy)/219));
    const thigh=angle-bend,shin=angle+bend;
    const kx=-109.5*sin(thigh),ky=109.5*cos(thigh);
    const edge=near?'#68839b':'#2d4151';
    at(dx,dy,roll);
    path('M-16 -18L13 -17Q15 0 33 3L49 6Q57 8 55 17L48 20H18L4 16L2 20H-18Q-21 11 -16 -18Z',
      grad(0,-10,0,18,'#10121b','#453e40','#171724'),ink,2);
    path('M-18 15H4L17 18H50L55 16M10 -5L19 -8M13 -2L22 -5M17 1L26 -2',null,'#090f16',2);
    path('M34 5L47 7M-16 4L-15 -3M17 17L45 17',null,edge,1.4);
    end();
    at(kx,ky,shin);
    path('M-20 -5L18 -9Q22 8 17 27L15 92L21 102L18 110L-20 107L-16 96Q-22 52 -23 35L-17 13Z',
      grad(-21,0,20,0,ink,near?'#334554':'#1a2836',near?'#273441':'#101825'),ink,2);
    path('M-17 9L8 16L-18 15M-18 23L3 18L-17 28M-17 94L13 101L-12 99L-17 105M15 88L4 98L17 95',ink);
    path('M17 15L13 78M17 102L-4 100',null,edge,1.2);end();
    at(0,0,thigh);
    path('M-27 -12Q-32 33 -23 68L-19 104L-12 112L10 121L18 115Q26 102 21 84Q32 20 22 -10Z',
      grad(-31,0,23,0,'#151f2b',near?'#394958':'#202f40',near?'#263744':'#192331'),ink,1.8);
    path('M-21 91L-5 100L-20 99L4 109L-18 106M20 88L3 94L22 92',ink);
    path('M24 58L20 86M19 97L18 109L10 116',null,edge,1.5);
    end();
  }
  function arm(p,near){
    const phase=p*tau, swing=cos(phase-.24);
    at(near?-6+5*swing:19+5*swing,-133+2*sin(phase),.14+swing*.42);
    const cloth=grad(-30,0,24,0,near?'#436177':'#243349',near?'#25374c':'#1c293b',ink);
    path('M-26 6Q-27 -22 -6 -24Q13 -26 19 -7L23 22L18 61L19 84Q9 100 -17 96L-24 80L-21 72L-26 53Z',cloth,ink,2);
    path('M-25 14Q-26 -17 -7 -22L7 -20M-23 30L-20 54M-20 71L-12 75',null,near?rim:'#5a7a89',1.6);
    path('M17 48L1 61L19 55M16 65L-5 78L16 73M-22 61L-6 72L-21 67',ink);
    at(0,83,-.31+.09*sin(phase)-.12*(1-swing));
    // Loose fist and cuff share a wrist pivot.
    at(0,73,.08+.11*sin(phase-.5));
    path('M-12 -6L10 -8L12 5L19 19Q21 25 16 26L14 33Q13 38 8 36Q6 42 1 39Q-2 42 -6 38Q-11 37 -11 31L-14 19Z',
      grad(-14,0,17,0,'#8c5d50','#d09975','#edbc89'),ink,1.8);
    path('M13 11L9 19Q6 25 12 26L17 23M8 36L10 28L8 26M1 39L3 30L1 27M-6 38L-5 31L-7 28',null,'#693e37',1.35);
    path('M-11 10L-8 20L-4 24L-7 14M-2 9L1 20L2 11','#a06b58');
    path('M-15 -10H15L14 5L-14 4Z','#c1ccd1',ink,1.5);end();
    path('M-21 -7L-22 6L-17 15L-18 26L-16 73L17 72L20 21L17 8L18 -3L4 1Z',cloth,ink,1.8);
    path('M-20 2L-3 9L-17 8M18 6L-5 17L17 12M-17 19L2 24L-17 24',ink);
    path('M-16 61L16 60M-14 65L-13 71',null,ink,1.5);
    path('M-20 0L-21 6L-15 14M-16 27L-14 60',null,near?'#7999af':'#4a6171',1.4);
    for(let j=0;j<3;j++)ellipse(-9,53-7*j,2.5,2.5,'#101726');
    end();end();
  }
  function investigator(t,x,p,lit){
    const a=p*tau,y=477+7*cos(2*a-.4),tail=-66+6*sin(a*2-1);
    ellipse(x,707,118,9,'#0a162574');glow(x,711,162,18,'#102033ee');
    const contact=p%.5,foot=x+75-contact*300;
    ellipse(foot+16,705,42,3,'#0a1422ab');
    if(contact<.16){
      const f=contact/.16;
      c.strokeStyle=`rgba(181,219,237,${(1-f)*.52})`;c.lineWidth=.9;
      c.beginPath();c.ellipse(foot,705,13+f*51,2+f*5,0,0,tau);c.stroke();
      for(let i=0;i<5;i++){
        const u=foot-16-(i*5+9)*f,v=705-(9+i%3*4)*4*f*(1-f);
        line(u,v,u-2,v+2*f-1,c.strokeStyle,1.35);
      }
    }
    at(x,y);
    arm((p+.5)%1,false);
    path(`M-35 -10L${tail-4} 66L58 67L35 -14Z`,ink);
    leg((p+.5)%1,y,false);leg(p,y,true);
    // Neck, shirt, tie and separate turned-up lapels.
    path('M-12 -192L16 -190L21 -151L-19 -146Z','#956a58',ink,2);
    path('M-19 -173L19 -160L43 -121L30 -96L-23 -138Z','#cdd6d7',ink,1.6);
    path('M25 -148L35 -143L33 -135L47 -119L42 -101L30 -129Z','#90303a',ink,1.7);
    path('M-14 -174L25 -151L19 -133L-18 -154Z','#ecede2',ink,1.4);
    path(`M-43 -4L-39 -87Q-42 -132 -26 -153L-28 -174L-7 -170L26 -136L37 -146Q51 -117 45 -90L42 -32L${60+9*cos(a)} 54L12 68L-27 63L-28 48L-35 65L${tail} 59Q-48 24 -43 -4Z`,
      grad(-54,0,50,0,'#354f66','#1b2c41','#24374a','#101c2a'),ink,2.3);
    path(`M${tail+3} 57L-46 1L-37 -11L-46 53L-30 25L-39 60ZM-28 58L-22 -13L-15 62M16 64L23 -16L27 60`,'#111d2b');
    path('M-28 -174L-1 -171L31 -128L40 -76L1 -123L10 -130L-24 -147Z','#344d63',ink,1.7);
    path('M-26 -172L-4 -168L20 -138M10 -130L1 -123L32 -88',null,'#83a4b8',1.4);
    path('M44 -128L40 -76L34 -132L37 -145Z','#4c5b68',ink,1.6);
    path('M-41 -63L-21 -45L-42 -52M39 -57L18 -43L42 -49M-34 -25L-16 -14L-39 -15',ink);
    path('M-42 -39L39 -34L41 -22L-43 -25Z','#162333',ink,1.7);
    rect(31,-34,10,12,'#8d8172');rect(33,-32,6,8,ink);
    path('M-29 7L8 -3L12 8L-26 18Z','#30465a',ink,1.7);
    path('M39 -72L37 -25L47 56',null,'#607688',1);
    for(let j=0;j<4;j++){
      const u=31+j*2,v=-61+j*29;ellipse(u,v,3.7,3.7,ink);ellipse(u-1,v-1,1.5,1.5,'#69808e');
    }
    path(`M${tail+2} 57L-44 -9L-39 -79M-39 -118Q-38 -145 -26 -152L-28 -173L-9 -169`,null,rim,2);
    path(`M41 -136Q50 -111 44 -86L41 -35L${59+9*cos(a)} 53`,null,`rgba(255,212,143,${.24+.72*lit})`,2.2);
    arm(p,true);
    window.head(c,9+1.6*sin(2*a),-240-1.8*cos(2*a-.98),78,'profile',{
      cool:1-.54*lit,blink:Math.max(0,1-Math.abs(t-2.44)*15),tilt:.083+.018*cos(2*a)+.042*sin(2*t)
    });
    end();
  }
  function water(t,d){
    for(let i=0;i<79;i++){
      const u=(rand()+t*1.45)%1, x=(rand()*800+2400-d%800)%800,y=654+rand()*300;
      c.strokeStyle=`rgba(186,221,232,${(1-u)*.42})`;c.lineWidth=.9;
      c.beginPath();c.ellipse(x,y,1+u*17,.4+u*2.2,0,0,tau);c.stroke();
      if(u<.2)line(x,y,x+1,y-4,'#c9dce2a0',1);
    }
  }
  function rain(t,n,s){
    c.lineWidth=s*.93;c.strokeStyle=s<1?'#b6e6f139':'#c8eaf259';
    c.beginPath();
    for(let i=0;i<n;i++){
      const r=.55+rand()*.85,m=t*r*s*839;
      const x=(rand()*680+5440-m*.28)%680-65,y=(rand()*1040+m)%1040-53;
      c.moveTo(x,y);c.lineTo(x-5*r*s,y+21*r*s);
    }
    c.stroke();
  }
  window.street=(ctx,t)=>{
    c=ctx;scale=ctx.canvas.width>=1080?2:1;
    const stride=t/1.12,x=211+42*(.5-.5*cos(t*PI/5)),d=stride*300+211-x;
    c.save();c.lineCap=c.lineJoin='round';
    layer(city,1060,570,d*.26);
    layer(road,1250,715,d*.66,-50);
    layer(sidewalk,800,310,d,650);
    seed=8181;
    let lit=0;
    for(let i=0;i<3;i++){
      const u=342+i*825-d*.92;
      if(u<-365||u>774)continue;
      lamp(u);lit=Math.max(lit,Math.exp(-(((u+96-x)/133)**2)));
    }
    seed=849;rain(t,490,.86);
    water(t,d);
    glow(x,822,90,197,'#08121ede');
    investigator(t,x,stride%1,lit);
    seed=84;rain(t,129,1.55);
    c.restore();
  };
})();
