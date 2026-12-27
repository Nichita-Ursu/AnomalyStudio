// Октябрь. Вид со стороны отдела. Часы меняются для снимка и живого плана.
(() => {
  const ink='#182531', sun='#ffe3ad',tau=Math.PI*2;
  let c,seed,back,scale;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function p(d,f,s,w=1){
    const a=new Path2D(d);
    if(f){c.fillStyle=f;c.fill(a)}
    if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(a)}
  }
  function l(x,y,u,v,s,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=s;c.stroke()}
  function o(x,y,w,h,f,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=f;c.fill()}
  function g(x,y,u,v,...cols){const a=c.createLinearGradient(x,y,u,v);cols.forEach((col,i)=>a.addColorStop(i/(cols.length-1),col));return a}
  function glow(x,y,w,h,col){
    c.save();c.translate(x,y);c.scale(w,h);const a=c.createRadialGradient(0,0,0,0,0,1);
    a.addColorStop(0,col);a.addColorStop(1,col.slice(0,7)+'00');r(-1,-1,2,2,a);c.restore()
  }
  function label(x,y,str,size,f){c.font='bold '+size+'px Arial, sans-serif';c.fillStyle=f;c.textAlign='center';c.fillText(str,x,y)}
  const leaves=['#6a4236','#9b5940','#b76e39','#d69040','#78502d','#c26e35','#663f34'];
  function branch(x,y,a,size,n){
    const u=x+Math.cos(a)*size,v=y+Math.sin(a)*size;
    l(x,y,u,v,'#372f35',n*n*.48+.7);
    if(n>2)l(x,y+2,u,v+2,'#875849',n*.43);
    if(n>0){
      branch(u,v,a+rand()*.94,size*(.59+rand()*.36),n-1);
      branch(u,v,a-rand()*.78,size*(.63+rand()*.23),n-1)
    }
    if(n<=2)for(let j=0;j<13;j++){
      const b=rand()*tau,d=rand()*23;
      o(u+Math.cos(b)*d,v+Math.sin(b)*d,3+rand()*4,1+rand()*2,leaves[Math.floor(rand()*7)],b+.5);
    }
  }
  function town(){
    r(0,0,540,600,g(0,0,0,354,'#66849c','#ccbbb1','#ffd499'));
    for(let i=0;i<44;i++)o(rand()*540,rand()*160,rand()*160,rand()*4,'#ffdbb630');
    for(let i=0;i<10;i++){
      const x=i*60,h=105+rand()*125;
      r(x,h,63,400,'#7c8790');r(x+32,h-11,20,12,'#829299');r(x+20,h-35,1,42,'#69798a');
      for(let j=0;j<7;j++)for(let k=0;k<4;k++)r(x+5+k*14,h+9+j*24,8,14,rand()<.12?'#eec189':'#536b7e')
    }
    glow(357,189,196,200,'#ffdb9ed9');
    for(const [edge,dir] of [[189,-1],[430,1]]){
      c.save();c.translate(edge,0);c.scale(dir,1);c.transform(1,-.24,0,1,0,0);
      r(0,63,240,574,g(0,63,0,570,'#977167','#675555','#273940'));
      for(let i=0;i<540;i++){const y=62+Math.floor(rand()*55)*7;r(Math.floor(rand()*14)*16+((y%2)*8),y,14,6,rand()<.5?'#260d181c':'#ffdfb213')}
      for(let j=0;j<4;j++){
        const y=61+j*112;
        r(-7,y,249,9,ink);r(-8,y,250,4,'#bb9982');r(-6,y+9,246,7,'#33272759');
        for(let k=0;k<3;k++){
          const x=17+k*72;
          r(x,y+24,49,76,'#b39681');r(x+3,y+27,43,72,ink);
          r(x+6,y+29,36,66,rand()<.2?g(0,y+28,0,y+95,'#ffc882','#875438'):g(0,y+30,0,y+95,'#2a3542','#657b88'));
          r(x+23,y+29,3,66,ink);r(x+6,y+46,37,4,ink);
          r(x-3,y+98,56,6,'#423a39');r(x-3,y+98,56,2,'#dcc5a4')
        }
      }
      r(2,65,8,552,ink);r(3,66,2,551,'#c4aa86');c.restore()
    }
    p('M0 32 Q305 159 540 2 M0 48 Q276 185 540 8 M37 0 Q267 206 540 160',null,'#2b3340',1.4);
    r(0,420,540,226,g(0,420,0,640,'#46585e','#253440'));
    for(let i=0;i<7;i++){
      r(i*88+3,445,82,153,ink);r(i*88+9,452,70,140,g(0,452,0,600,'#986d50','#f1b56d','#744937'));
      for(let j=0;j<20;j++)r(i*88+10+rand()*66,515+rand()*45,4,36,'#222e3a8c');
      r(i*88+8,503,76,3,ink);r(i*88+8,554,76,4,ink)
    }
    p('M554 622 Q479 571 517 331 Q531 255 489 157 L507 170 Q548 256 548 358 L561 620Z','#342e31');
    branch(552,250,-2.12,106,5);branch(559,18,3.14,90,5);branch(-10,150,-1.12,93,5);
    glow(334,160,237,210,'#ffbc686e');
    r(0,612,540,158,g(0,610,0,770,'#43545e','#747d82','#9b9184'));
    for(let i=0;i<6;i++){let y=615+i*i*5;r(0,y,540,1.7,'#2b3745aa');r(0,y+2,540,.8,'#f2d7b469')}
    for(let i=-6;i<7;i++)l(258+i*56,612,252+i*147,760,'#24314388',2);
    o(245,666,299,29,'#17283780');
  }
  function shelter(){
    // Laqué horizontal roof and rain-streaked safety glass.
    r(19,305,440,335,g(15,305,390,640,'#172233e6','#496b79db','#81959d99'));
    for(let i=0;i<105;i++)r(rand()*430+22,310+rand()*225,.7,rand()*101,'#e7edf22a');
    p('M222 322H280L142 635H84Z M294 322H310L172 635H156Z M420 322H455L321 635H286Z','#d9eff723');
    r(20,474,430,5,'#a7cbd1a0');r(20,485,430,1,'#c2d9da');
    for(const x of [24,163,354,442]){
      r(x,311,14,355,ink);r(x+2,314,8,349,g(x,0,x+10,0,'#788e96','#283944'));r(x-4,661,21,8,ink)
    }
    r(117,280,337,28,ink);
    p('M-12 280L448 280L470 302V321H-12Z',g(0,280,0,321,'#546b73','#172832','#223745'),ink,2);
    r(0,284,451,3,'#9a9a8a');r(0,315,471,5,'#101d28');
    for(const x of [58,262]){
      r(x,320,133,4,'#fff0bc');glow(x+66,325,114,34,'#ffd79673')
    }
    // Route board
    r(43,348,112,183,ink);r(47,352,104,174,'#d1cabc');r(47,352,104,24,'#235078');label(98,369,'МАРШРУТЫ',12,'#e9e7d7');
    for(let i=0;i<3;i++){
      const y=381+i*25;r(51,y,27,19,['#a44939','#3e7566','#2c506c'][i]);label(64,y+14,['7','24','36'][i],12,'#fff3e4');
      for(let j=0;j<4;j++)r(82,y+j*5,34+rand()*29,1.4,'#645d56')
    }
    p('M54 461H79L98 479V515M65 514V494L94 473H145M119 457V513',null,'#456770',2.6);
    p('M54 479H78L89 491H141',null,'#ae5036',2.3);o(89,491,4,4,'#a13624');
    for(const x of [65,310]){r(x,580,12,77,ink);r(x-12,651,39,6,ink);l(x+9,631,x+37,582,ink,6)}
    for(let i=0;i<4;i++){r(49,536+i*13,286,12,'#3f2926');r(50,536+i*13,285,9,'#91543d');r(51,536+i*13,285,2,'#c58c62')}
    p('M46 587H343L358 599H32Z','#bd8157',ink,2);r(33,600,326,9,'#482f2a');
    for(let x of [70,315])for(let y=540;y<587;y+=13)o(x,y,2,2,'#4a3332');
    // Street pole and bus pictogram
    r(474,217,13,474,ink);r(476,217,4,464,'#93a6a9');r(468,663,24,30,ink);
    r(434,180,94,104,'#182942');r(436,182,90,100,'#d2dbd6');r(439,185,84,94,'#24517f');r(448,195,66,65,'#deded5');
    r(455,211,51,33,ink);r(458,214,45,16,'#e6e0cf');
    for(let i=0;i<4;i++)r(464+i*11,213,2,17,ink);
    for(let x of [464,497]){o(x,243,6,6,ink);o(x,243,2,2,'#b7b7b4')}
    r(426,306,105,24,ink);label(478,322,'ОКТЯБРЬСКАЯ',11,'#ebe5d7');
    r(209,225,142,58,ink);r(212,228,136,52,'#526368');r(215,231,130,46,'#101a23');
  }
  function asphalt(){
    r(0,744,540,216,g(0,744,0,960,'#424550','#71695f','#425569','#222c3b'));
    for(let i=0;i<47;i++){
      const x=rand()*540,w=8+rand()*50;
      r(x,766,w,194,g(0,766,0,960,rand()<.33?'#f3b5603d':'#05162850','#14354c00'));
    }
    p('M-20 794H57L34 809H-20ZM-20 832H7L-20 853ZM115 960L272 850H320L206 960ZM318 960L400 850H446L414 960ZM507 960L523 850H570V960Z','#cac5b37d');
    for(let i=0;i<1400;i++)r(rand()*540,766+rand()*192,rand()*40,rand()*1.8,rand()<.3?'#ffe4ad4a':'#0e23344a');
    r(0,747,540,19,ink);r(0,744,540,15,'#686968');r(0,743,540,3,'#c9c2a9');
    for(let x=22;x<540;x+=129)r(x,744,3,14,ink);
    for(let i=0;i<216;i++){
      const y=665+rand()*112,x=rand()*540;if(x>196&&x<390&&rand()<.92)continue;
      o(x,y+2,7,2,'#171e266d');o(x,y,3+rand()*6,2+rand(),leaves[i%7],.5-rand())
    }
    for(let i=0;i<1780;i++)r(rand()*540,rand()*960,1.3,1.2,rand()<.5?'#161b2126':'#ffe4bd2e');
  }
  window.drawStop=(ctx,t=0,minute=6)=>{
    const q=Math.max(1,Math.min(2,Math.ceil(ctx.canvas.width/540)));
    if(!back||q!==scale){
      scale=q;seed=741;back=document.createElement('canvas');back.width=540*q;back.height=960*q;
      c=back.getContext('2d');c.scale(q,q);c.lineJoin='round';town();shelter();asphalt();
    }
    c=ctx;c.save();c.drawImage(back,0,0,540,960);
    glow(280,255,70,33,'#ff9d3725');c.font='bold 36px monospace';c.textAlign='center';c.fillStyle='#ffd081';
    c.fillText('08:'+String(minute).padStart(2,'0'),280,266);
    const crack='M345 232L332 240L327 238L320 246L314 246L300 259M332 240L335 249L332 255L339 276M332 240L323 234L319 231M320 246L319 256L313 260M335 249L345 252M332 240L345 241';
    p(crack,null,'#142232c2',3.4);p(crack,null,'#e5f3f9',1.35);
    p('M345 232L332 240L345 241Z M332 240L335 249L345 252L345 241Z','#d5e9f672');
    for(let i=0;i<13;i++){
      const y=((t*(21+i*1.7)+i*137)%808)-60,x=506-((i*221+t*21)%570)+Math.sin(i+t*1.9)*17;
      o(x,y,5,1.9+Math.cos(i+t*3),leaves[i%7],i+t*1.8)
    }
    for(let i=0;i<26;i++){
      const b=(i*.731+t*.85)%1;
      c.strokeStyle='rgba(193,210,218,'+(.31*(1-b))+')';c.lineWidth=.86;c.beginPath();c.ellipse(i*157%540,775+(i*133)%184,20*b,3*b,0,0,tau);c.stroke()
    }
    c.restore();c=null
  }
})();
