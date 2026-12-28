// Standing model sheet. Same coat, belt and proportions as the moving side rig.
window.turnaround=function(c,view='front',opts={}){
  const b=view==='back', q=view==='three', ink='#0c1420',hi='#7392a5',blue='#344f65'
  function at(x,y,k=1,v=1){c.save();c.translate(x,y);c.scale(k,v)}
  function end(){c.restore()}
  function p(d,col,w=0,stroke=ink){const a=new Path2D(d);if(col){c.fillStyle=col;c.fill(a)}if(w){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(a)}}
  function g(x,u,...a){const v=c.createLinearGradient(x,0,u,0);a.forEach((t,i)=>v.addColorStop(i/(a.length-1),t));return v}
  function button(x,y,r=5){at(x,y,r/5,r/5);p('M-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0',ink,1.6,'#4d5d68');p('M-4 0Q-3 -5 2 -3L-2 -1Z',hi);end()}
  at(270,100);c.lineJoin='round';c.lineCap='round'
  c.fillStyle='#0c142061';c.beginPath();c.ellipse(0,746,145,14,0,0,7);c.fill()
  function leg(k){
    at(k*(q?43:53),q&&k===1?-16:0,k*(q&&k===1?.83:1),1)
    const toe=b?37:q?k===1?77:39:55
    if(q&&k===-1)c.transform(1,0,-.29,1,202,0)
    p(`M-29 682L28 685L31 712Q${toe} 733 ${toe} 738L${toe} 750Q18 763 -31 750L-33 738Z`,g(-33,35,'#15161c','#524445','#201d24'),3)
    p(`M-33 736 Q-8 752 ${toe} 737L${toe} 750Q15 764 -31 750Z`,ink)
    if(q&&k===-1)c.transform(1,0,.29,1,-202,0)
    if(b)p('M-20 721Q0 711 22 721L22 727Q0 716 -20 727Z','#776560')
    else p('M-15 735Q-1 720 13 730L1 730L-20 738M-11 720L10 718L2 721M-12 713L10 711L1 714','#a69382')
    p('M-48 350L37 348L38 479L29 542L35 560L32 648L38 687L32 706L-31 708L-36 693L-30 676L-38 571L-34 549Z',g(-46,39,'#131b2c','#384355','#272e40','#111725'),3)
    p('M-35 502L-8 539L-35 525L-29 561L-7 550L-35 584L-30 664L-10 678L-34 675L-35 693L8 706L-29 707M32 535L12 545L29 546L10 564L34 558L18 660L33 647L34 676L-2 689L31 687',ink)
    p('M1 490L-4 536L7 549L-2 557L3 671M-27 695L12 701',null,1.4,'#657281')
    end()
  }
  function arm(k){if(opts.hideArm===k)return;
    at(k*(q?k===1?82:74:93),0,k*(q&&k===1?.84:1))
    at(22,380)
    p('M-13 0L11 0Q25 19 21 38L18 58L13 63L10 68L5 68Q0 76 -6 70L-12 56L-16 31Z',g(-14,23,'#8a493b','#de996e','#a5604a'),2.4,'#281e24')
    if(!b)p('M-14 9L-24 33L-21 54Q-16 59 -14 49L-12 42L-5 31', '#d69470',2,'#281e24')
    p('M-7 43L1 60L5 68M4 42L10 56L10 66M13 41L16 52L13 62M-8 28L-10 17',null,1.5,'#552f2c')
    if(!b)p('M-20 36L-15 17L-11 17L-17 34M-11 47L-2 63L-7 60','#ffd6a0')
    end()
    p('M-2 370L45 370L42 391L2 390Z','#d7d9d1',2)
    p('M-20 144Q21 113 32 172L42 248L39 260L48 286L44 298L51 376L-5 382L-9 312L-19 295L-13 277L-28 214Z',g(-17,48,'#101827','#273a4f',k>0?'#213143':'#39576c','#162232'),3)
    p('M-10 214L4 263L31 253L2 275L25 284L-2 281L18 309L-10 300M41 264L27 276L44 270L31 296L45 290M-3 329L18 335L-4 342',ink)
    p('M-6 350L45 342L48 363L-5 371Z',blue,2)
    p('M10 146Q26 146 29 174L38 247M41 301L46 370M-3 353L43 345',null,k>0?1.4:2.2,hi)
    button(25,357)
    end()
  }
  leg(1);leg(-1);arm(1);if(!q)arm(-1)
  at(0,0,1,b?1:1.16)
  p('M-30 74L31 74L35 147L-35 147Z','#9a614b',2)
  p('M-30 88L33 78L29 130L-27 117Z','#5f3731')
  end()
  p('M-49 110L-92 136Q-110 156 -87 254L-78 318L-99 482L-12 487L0 471L7 488L98 480L80 318L94 239L94 150L79 132L47 111Z',g(-96,96,blue,'#1c2d41','#2a4056','#152132'),3.2)
  p('M-96 167L-62 321L-89 438L-81 368L-96 476L-59 469L-43 331L-27 478L-18 335L-81 270L-54 279L-80 238M91 186L68 264L77 256L36 304L73 285L61 324L75 473L94 478L77 314', '#0e182782')
  p('M-95 165L-77 318L-97 478M-84 138L-47 116M88 149L84 226',null,2,hi)
  if(b){
    p('M0 123L0 466M-79 252L-28 306M75 237L16 306',null,2,ink)
    p('M-87 140L-42 110L42 110L88 140L84 211L0 232L-85 211Z',g(-88,88,blue,'#1b2c3e'),2)
    p('M-48 114Q0 91 48 114L55 145Q0 135 -55 145Z',blue,2)
    p('M-47 115Q0 96 47 115M-83 207L0 229L81 208',null,1.5,hi)
    button(0,218)
  }else{
    at(q?25:0,0,q?.88:1)
    p('M-45 128L-32 102L0 137L30 108L42 132L2 272Z','#d6dada',2)
    p('M-13 144L1 132L15 144L6 159L17 223L0 272L-16 224L-6 159Z','#872c3e',2)
    p('M-10 144L6 146L-3 155L-11 221L-6 178','#cf5450')
    p('M-38 101L0 136L-22 162L-45 123ZM36 101L0 136L21 161L41 131Z','#fff7e2',2)
    for(const k of [-1,1]){
      at(0,0,k*(q&&k===1?.8:1))
      p('M40 99L59 114L73 154L51 161L69 174L0 274L34 144Z',g(5,73,'#172434',blue,'#24354a'),2.5)
      p('M41 103L58 116L71 152L53 159M65 175L7 260',null,1.6,hi)
      p('M40 103L36 142L51 159L44 147Z',ink)
      end()
    }
    p('M5 261L-12 483',null,2.5,ink)
    for(let j=0;j<4;j++)button(12-j*2,281+j*47,6)
    end()
    for(const k of [-1,1]){
      at(q?18:0,0,k*(q&&k===1?.73:1))
      p('M31 345L80 366L76 383L25 360Z',blue,2)
      p('M34 348L76 366',null,1.4,hi)
      end()
    }
  }
  p('M-81 304Q0 312 81 304L82 325Q0 334 -81 325Z','#162334',2)
  at(q?31:0,0)
  if(!b)p('M-18 305L18 305L18 332L-18 332ZM-12 310L-12 326L12 326L12 310Z','#a5967e',1.5)
  for(let k of [-1,1])p(`M${k*43} 301h10v33h-10Z`,blue,2)
  end()
  if(q)arm(-1)
  window.head(c,q?8:0,0,b?124:117,view,opts)
  end()
}
