// Фотограф. Профиль Ветрова на основе studio/street.js, бег и удержание двери.
(() => {
  const {PI,sin,cos,sqrt,atan2,hypot,acos} = Math, tau=PI*2;
  const ink='#0e1622', rim='#96c3ce';
  let c,run=false,standing=false,door=0,offer=0;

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
  // World-space stance, cubic swing with matching velocity at toe-off and heel strike.
  function leg(p,y,near){
    const u=Math.max(0,run?(p-.31)/.69:2*p-1),lift=sin(PI*u)**2;
    const dx=standing?(near?-29:34):run?77.5-500*p+500*u*u*(3-2*u):75-300*p+300*u*u*(3-2*u);
    const roll=standing?0:run?lift*(2.34-3.1*u):lift*(.95-1.28*u);
    const dy=685-y-(standing?0:run?sin(PI*u)**1.17*(168-125*u):lift*(56-43*u));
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
    const f=near?offer:door;
    const ax=near?-6:19,ay=-133;
    let angle=.14+swing*.42,bend=-.31+.09*sin(phase)-.12*(1-swing);
    if(run){angle=.49+swing*.85;bend=-1.37+.2*sin(phase)}
    if(standing){
      const tx=near?34+77*f:44+48*f,ty=near?-7-94*f:1-114*f;
      const dx=tx-ax,dy=ty-ay;
      bend=-acos(Math.max(-1,Math.min(1,(dx*dx+dy*dy-83*83-73*73)/(2*83*73))));
      angle=atan2(-dx,dy)-atan2(73*sin(bend),83+73*cos(bend));
    }
    at(standing?ax:ax+5*swing,standing?ay:ay+2*sin(phase),angle);
    const cloth=grad(-30,0,24,0,near?'#436177':'#243349',near?'#25374c':'#1c293b',ink);
    path('M-26 6Q-27 -22 -6 -24Q13 -26 19 -7L23 22L18 61L19 84Q9 100 -17 96L-24 80L-21 72L-26 53Z',cloth,ink,2);
    path('M-25 14Q-26 -17 -7 -22L7 -20M-23 30L-20 54M-20 71L-12 75',null,near?rim:'#5a7a89',1.6);
    path('M17 48L1 61L19 55M16 65L-5 78L16 73M-22 61L-6 72L-21 67',ink);
    at(0,83,bend);
    // Loose fist and cuff share a wrist pivot.
    at(0,73,standing?(-angle-bend-1.23-.24*f):.08+.11*sin(phase-.5));
    if(standing&&near){
      at(3,30,1.23+.24*f+.27-.44*f);
      c.scale(.72,1);
      window.stopPhoto(c,18,-31,59);
      end();
    }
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
    const a=p*tau,y=standing?474:run?490+12*cos(2*a-1.91):477+7*cos(2*a-.4),tail=run?-108+14*sin(a*2-1):-66+6*sin(a*2-1);
    ellipse(x,707,118,9,'#0a162574');glow(x,711,162,18,'#102033ee');
    const contact=p%.5,foot=x+(run?77.5:75)-contact*(run?500:300);
    if(!standing&&(!run||contact<.31))ellipse(foot+16,705,42,3,'#0a1422ab');
    if(!standing&&contact<.16){
      const f=contact/.16;
      c.strokeStyle=`rgba(181,219,237,${(1-f)*.52})`;c.lineWidth=.9;
      c.beginPath();c.ellipse(foot,705,13+f*51,2+f*5,0,0,tau);c.stroke();
      for(let i=0;i<5;i++){
        const u=foot-16-(i*5+9)*f,v=705-(9+i%3*4)*4*f*(1-f);
        line(u,v,u-2,v+2*f-1,c.strokeStyle,1.35);
      }
    }
    at(x,y);
    if(run)c.rotate(.205);arm((p+.5)%1,false);if(run)c.rotate(-.205);
    path(`M-35 -10L${tail-4} 66L58 67L35 -14Z`,ink);
    leg((p+.5)%1,y,false);leg(p,y,true);if(run)c.rotate(.205);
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
      gazeY:standing?.14*offer:0,cool:1-.54*lit,blink:Math.max(0,1-Math.abs(t-2.44)*15),tilt:.083+.018*cos(2*a)+.042*sin(2*t)
    });
    end();
  }


  function rig(ctx,x,y,h,phase,t){
    const prev=c;c=ctx;at(x,y);c.scale(h/468,h/468);c.translate(0,-705);
    c.lineCap=c.lineJoin='round';
    investigator(t,0,((phase/tau)%1+1)%1,.86);
    end();c=prev;
  }
  window.walk20=(ctx,x,y,h,phase)=>rig(ctx,x,y,h,phase,phase/tau*1.12);
  function S(u,a=0,b=1){const v=Math.max(0,Math.min(1,(u-a)/(b-a)));return v*v*(3-2*v)}
  function type(x,y,str,size,f){c.font='bold '+size+'px Arial, sans-serif';c.fillStyle=f;c.textAlign='center';c.fillText(str,x,y)}
  function throughWindow(u,t){
    const reveal=S(u,.29,1),shift=S(u,0,.44);
    const z=1.07+reveal*.6;
    at(0,0);c.translate(360+39*shift-120*reveal,493);c.scale(z,z);c.translate(-288,-497);
    // Keep the street below the upper transom.
    rect(-300,-200,1230,1300,'#344954');
    drawStop(c,t,12);
    ellipse(288,724,64,4,'#11172985');
    drawCast(c,'lida',288,724,390,t);
    end();
    at(-155*reveal,0);
    rect(-40,0,610,960,grad(81,0,518,0,'#172433b0','#aeccd119','#c8e7ec0a','#50718e2e'));
    path('M50 0H112L410 960H345ZM128 0H142L440 960H426Z','#d6eaee16');
    rect(-20,0,247,960,grad(0,0,247,0,'#171d29','#6c7475','#383f46'));
    rect(213,0,39,960,grad(213,0,252,0,'#2a3540','#bb9772','#654633','#342c2a'));
    rect(231,0,3,960,'#caab8e');rect(251,0,7,960,ink);
    rect(253,0,501,117,'#1c2228');rect(253,119,501,11,'#735a49');rect(253,131,501,4,'#d1b597');
    for(let j=0;j<3;j++){rect(253,61*j,501,24,'#655b53');rect(253,61*j,501,4,'#b9a390')}
    rect(228,841,590,136,'#423730');rect(222,827,591,16,'#af9b85');rect(224,847,590,6,ink);
    path('M229 825L262 798H770V826Z','#9a8c7e');
    glow(284,202,273,305,'#fac7823d');
    end();
    // Camera clears Vetrov's shoulder as he stops at the sash.
    const x=-102+239*shift-261*reveal;
    at(x,224+sin(shift*PI*4)*8+5*sin(t*3));c.scale(2.55,2.55);c.translate(-270,-100);
    turnaround(c,'back');end();
    for(let i=0;i<8;i++){
      const dx=304+i*83%225-150*reveal, y=(i*263+26*t)%550+201;
      ellipse(dx,y,1.2,2.5,'#e1f5ff45')
    }
  }
  function roadRun(u,t){
    // Three full cycles. The foreground travels with the planted foot.
    const h=541,k=h/468,x=90+203*u,travel=1500*k*u-(x-90);
    rect(0,0,540,960,grad(0,0,0,800,'#849da8','#f5d6ab','#d3a377','#394957'));
    for(let j=0;j<6;j++){
      const X=j*182-travel*.23-32,Y=24+j*93%124;
      rect(X,Y,181,600,j%2?'#80685c':'#655e5b');rect(X,Y-8,186,10,'#383a41');
      for(let q=0;q<6;q++)for(let w=0;w<3;w++){
        const a=X+8+w*58,b=Y+12+q*77;
        rect(a,b,45,62,'#b09c89');rect(a+3,b+3,39,56,'#34434e');rect(a+6,b+6,33,50,(q*w+j)%6?'#58717d':'#f7cb81');
        rect(a+22,b+4,3,54,'#32343a');rect(a+1,b+17,42,3,'#303d49');rect(a-3,b+61,51,4,ink)
      }
      rect(X,526,182,112,'#1e3341');rect(X,521,182,6,'#8f4c32');
      for(let v=0;v<4;v++)rect(X+6+v*43,540,38,83,grad(0,540,0,623,'#c39266','#f9c57b','#5d4f47'));
    }
    path('M-10 45Q280 150 565 51M-20 65Q320 168 555 74',null,ink,1.6);
    glow(308,233,320,408,'#ffd2988a');
    rect(0,636,540,324,grad(0,636,0,960,'#314354','#6a737a','#4a555f','#182c3f'));
    for(let j=0;j<18;j++){
      const X=151*j-travel*.78-145;
      rect(X,509,8,140,ink);rect(X+1,511,2,129,'#a1b2b4');
      for(let q=0;q<10;q++)rect(X+q*15,514,2,119,'#25343d')
    }
    rect(0,506,540,7,ink);rect(0,554,540,5,ink);rect(0,621,540,5,ink);
    rect(0,637,540,5,'#9ea6a2');
    for(let j=0;j<19;j++){
      let X=j*134-travel-160;
      at(X,691);
      path('M0 0H70L11 228H-59Z','#ded3b595');
      for(let q=0;q<61;q++){
        const Y=(q*189+j*29)%260;
        rect((q*71+j*37)%154-36,Y,14+q%34,q%3+.5,q%3?'#263a485e':'#ffe9b75f')
      }
      end()
    }
    glow(251,776,222,46,'#ffe8b338');
    const busX=1660-travel;
    if(busX<580){
      at(busX,90);c.scale(.86,.86);vehicle(260);end()
    }
    run=true;rig(c,x,792,h,tau*3*u,t);run=false;
    for(let j=0;j<9;j++){
      let X=1160+j*222-travel*1.17;
      if(X>600||X< -50)continue;
      rect(X,845,29,180,'#0e1824');rect(X+2,852,24,24,'#ad4830');rect(X+3,848,4,142,'#f2c49760')
    }
  }
  function vehicle(edge){
    const metal=grad(0,44,0,800,'#f7f2ce','#c7c4af','#92a7a4','#3c525c');
    const steel=grad(0,80,0,740,'#566e73','#1d3a48','#171d28');
    ellipse(255,836,433,84,'#192431ae');
    path('M-275 779V86Q-275 36 -238 36H815V771L-243 795Z',metal,ink,4);
    rect(-264,59,1055,8,'#a7a593');rect(-260,74,1050,4,'#fff8df');rect(-252,83,1042,426,ink);
    rect(-245,98,369,392,steel);rect(-236,104,349,373,grad(0,103,0,481,'#b0c1c4','#3b586a','#253546'));
    rect(-124,96,7,391,ink);rect(-243,191,359,9,'#273038');rect(-243,192,359,2,'#c3d0c9');
    path('M-240 120L-164 103L-20 479H-99ZM-130 103H-112L29 479H11Z','#bcd8e02b');
    rect(-248,503,385,214,'#507a7c');rect(-247,516,380,16,'#e9d4ad');rect(-248,717,386,9,'#1b3442');
    for(let i=0;i<3;i++)rect(-243,740+i*8,331,3,ink);
    ellipse(-144,733,94,94,ink);ellipse(-144,733,68,68,'#31323b');ellipse(-144,733,47,47,steel);
    rect(131,80,505,655,ink);rect(145,95,483,628,grad(0,99,0,690,'#355461','#151d2a','#363844','#131925'));
    rect(152,94,480,41,'#222930');rect(161,115,450,7,'#ffecaf');glow(424,142,304,124,'#ffce8760');
    for(let j=0;j<4;j++){
      let X=172+j*108;
      rect(X,170,96,269,'#192632');rect(X+3,173,90,255,grad(0,169,0,430,'#8fa7ae','#496376','#323f51'));
      rect(X,230,96,6,ink);rect(X+8,409,93,171,'#384c5a');rect(X+13,418,84,134,'#4c6975')
    }
    rect(170,574,434,147,'#222936');
    for(let j=0;j<3;j++){
      const y=588+j*64;rect(159,y,456,16,'#67757b');rect(158,y+12,459,6,'#e6b051');
      for(let i=0;i<5;i++)rect(163,y+22+i*7,453,2,'#131922')
    }
    for(let x of [310,516]){
      rect(x-5,138,15,474,'#18202b');rect(x-3,141,10,466,grad(x-3,0,x+7,0,'#8b4f20','#f0bf59','#d68835'));
      for(let y of [185,284,510])rect(x-6,y,16,7,'#484044')
    }
    rect(135,738,491,40,steel);rect(132,779,493,20,ink);rect(136,780,487,4,'#a7a590');
    // Folding door. The black seal stops against Vetrov's fingers.
    const D=edge-115;
    rect(D,90,115,651,ink);rect(D+5,96,102,635,metal);rect(D+14,105,85,411,ink);
    rect(D+21,112,71,392,grad(0,119,0,511,'#9faeaf','#3d5a66','#203341'));
    path('M'+(D+23)+' 131l26 0 41 222v90Z','#acced938');
    rect(D+19,524,76,192,ink);rect(D+24,530,66,176,'#254252');
    rect(D+103,100,8,625,'#3a4346');rect(D+108,98,3,632,'#181820');
    rect(D+30,155,53,56,'#141e28');type(D+57,196,'24',34,'#ffe197');
    rect(D+32,367,51,18,'#e2d7bf');type(D+57,380,'ВХОД',12,ink);
    for(let y of [149,364,523]){rect(D-8,y,18,40,ink);rect(D-6,y,13,32,'#73868a')}
  }


  function boarding(u,t){
    const lift=S(u,.05,.29),hind=S(u,.155,.345),settle=S(u,.34,.44),X=396+11*lift,Y=810-91*lift;
    const scale=510/750;
    for(let side of [-1,1]){
      const q=side===1?S(u,0,.114):hind;
      const x=407+side*21+(side===-1?-26:0)*(1-q),foot=810-91*q-19*sin(PI*q);
      const knee=X+side*21-26*sin(q*PI),top=Y-206;
      const bend=top+(foot-top)*.46;
      ellipse(x,foot+1,27,4,'#131a2485');
      at(x,foot);
      c.scale(side,1);
      path('M-13 -32L14 -30L16 -20Q17 -15 29 -10Q33 -7 32 -1Q17 2 -14 0Z',grad(0,-25,0,0,'#201e28','#4c3d38','#161722'),ink,1.5);
      path('M-14 -6Q0 -2 32 -6V0H-14Z',ink);line(10,-12,20,-16,'#c29868',1.4);
      end();
      at(knee,bend);let a=x-knee,h=foot-bend;
      path('M-16 0L-15 -'+(bend-top)+'H14L16 0Z',grad(-16,0,16,0,'#181925','#373848','#151420'),ink,1.4);
      c.transform(1,0,a/h,h/106,0,0);
      path('M-15 -13L14 -15L16 13L11 89L-12 88L-16 21Z',grad(-15,0,16,0,'#151925','#3b4050','#1b1b25'),ink,1.25);
      path('M-15 9L12 13L-13 14M-15 -6L10 7L-15 -1',ink);
      path('M-16 18Q-3 16 16 18L13 81L15 89L-15 92L-16 84L-12 79Z',grad(-15,0,16,0,'#2a1d25','#604234','#301e22'),ink,1.3);
      path('M-15 23L15 24M-12 73L13 69M-12 80L13 78',null,'#c38558',1.4);
      ellipse(8*side,74,2.1,2.1,'#dbad65');end()
    }
    at(X,Y-510);c.scale(scale,scale);
    c.beginPath();c.rect(-190,-26,380,514);c.clip();
    drawCast(c,'lida',0,750,750,t,'idle');
    end();
  }
  function meeting(u,t){
    door=S(u,.207,.401);offer=S(u,.51,.791);
    const zoom=1+.47*S(u,.53,.97);
    at(270,414);c.scale(zoom,zoom);c.translate(-270,-414);
    rect(-10,0,560,960,grad(0,0,0,960,'#9eabb0','#efc790','#9ca3a1','#3c505c','#293440'));
    for(let i=0;i<68;i++)rect(i*119%513,813+i*177%145,i%67,1.5,i%2?'#e7ce9940':'#131e3580');
    vehicle(239+53*S(u,.206,.397)-3*S(u,.402,.43));
    boarding(u,t);
    standing=true;
    rig(c,140,822,615,1.52+.17*sin(2.67*t),t);standing=false;
    glow(414,141,222,118,'#ffd77d34');
    end()
  }
  function compare(u,t){
    const v=S(u,.065,.38),z=1.65+.72*S(u,.57,.97);
    at(263,211);c.scale(z,z);c.translate(-280,-254);
    drawStop(c,t,12);end();
    const w=366,h=w*1.33;
    at(270+10*sin(t*2.4)+53*(1-v),556+612*(1-v)+sin(3*t)*2.5,.17-.222*v+sin(t*3.6)*.012);
    rect(-w/2+5,-h/2+11,w,h,'#080e204d');
    window.stopPhoto(c,0,0,w);
    at(-w/2+5,82);
    path('M-106 387L-79 156Q-69 42 -48 1L-24 -45Q-15 -57 -4 -62L-4 2Q28 -27 45 -14Q60 3 36 33L21 67Q12 103 -5 127L-6 220L21 405Z',grad(-55,0,40,0,'#874a3b','#d08865','#ffd49c'),'#35202a',2.8);
    path('M-26 22L-5 -2M-9 33L7 39M-38 82L-11 58M-8 88L9 82',null,'#894633',2.5);
    path('M17 -4Q39 -20 46 -7Q51 0 36 23L17 15Z','#f4bd9f','#a56751',1.7);
    path('M-103 148L13 169L9 202L-111 175Z','#d8d9ce',ink,3);
    path('M-121 165L25 197L13 410H-129Z',grad(-120,0,30,0,'#192332','#35465a','#11192a'),ink,3);
    end();end()
  }
  window.bus20=(ctx,shot,u,t)=>{
    c=ctx;c.save();c.lineJoin=c.lineCap='round';
    if(shot==='window')throughWindow(u,t);
    else if(shot==='run')roadRun(u,t);
    else if(shot==='bus')meeting(u,t);
    else if(shot==='clock')compare(u,t);
    c.restore();c=null
  }
})();
