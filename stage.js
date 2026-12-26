function cabin(){
 rect(-100,-100,750,1200,grad(0,950,'#191429','#713837','#160e21'))
 for(let i=0;i<19;i++){rect(-100,i*49,750,6,'#180e2177');line([0,i*49+7,550,i*49+7],'#bc665637',2)}
 rect(34,165,220,310,D);rect(46,180,195,270,grad(180,450,'#1e204a','#815875'));oval(177,250,39,39,'#ffdbb3')
 fir(87,458,.87,1);rect(138,175,12,290,D);rect(39,311,211,12,D)
 for(let i=0;i<30;i++)oval(52+(i*47)%184,185+(i*97+t*12)%254,1,1,W)
 rect(325,284,158,330,D);rect(336,296,136,318,'#512a33')
 for(let i=0;i<2;i++){rect(348,309+i*143,112,126,'#381d31');rect(354,316+i*143,100,112,'#492333')}
 oval(356,462,9,9,G);glow(10,405,452,'#ff902b98');rect(-100,614,750,456,grad(614,930,'#854637',D))
 for(let i=0;i<10;i++)line([270+(i-5)*39,614,270+(i-5)*143,974],D,3)
 for(let j=0;j<5;j++)oval(275,674,227-j*12,37-j*3,j%2?'#a95639':'#572c3d')
 rect(11,461,235,16,D);rect(10,477,210,122,'#482639')
 for(let j=0;j<2;j++){rect(18,485+j*53,190,46,'#673143');oval(107,507+j*53,6,4,G)}
 glow(43,420,107,'#ff9a3588');rect(35,414,16,46,'#ffc470');oval(43,405,5,10+2*sin(t*6),'#ffeb92')
}
function bed(d){
 at(126,655,.78,0,.48);c.translate(-126,-655)
 oval(126,649,193,16,'#110b2075');rect(-60,456,352,180,'#0b0819')
 rect(-100,377,409,110,'#412032');rect(-10,483,35,175,D);rect(273,483,29,171,D)
 p([-70,300,236,300,302,354,302,450,240,430,201,457,-70,442],grad(300,457,'#bb4540','#6e1833'))
 for(let j=0;j<5;j++)line([-13,333+j*20,227,333+j*20,293,376+j*13],G,2)
 p([18,303,33,251,158,258,186,303],grad(248,304,'#f2c4a1','#9d5a62'))
 end()
 const x=126+.78*(123+68*d+hit(97.8)*12-126)
 const y=617
 bag(x,y,.62,-.4)
 if(t>100){wave(x,y-14,100);for(let i of [-14,14]){glow(x+i,y-14,22,'#66ffffaa');oval(x+i,y-14,3.5,6,B)}}
}
function getGroundY(k,args){
 const [x,y,s,r=0]=args
 const y0=t>=91?614:580
 const height=[210,317,188,35][k]
 return min(t>=91?690:684,max(y0+12,y+abs(s)*height*(k===3?1:cos(r))))
}
function getFeet(k,args){return k===3?dogGeometry(args).feet:actorGeometry(k,args).feet}
function groundActor(k,args,groundY){
 const feet=getFeet(k,args)
 // Correct the actual sole (not approximate hip/ankle depth). Taking the
 // lowest point also prevents a bent/rotated second boot penetrating snow.
 const support=max(...feet.map(f=>f.point[1]))
 args[1]+=groundY-support
 return args
}
function drawContactShadow(k,args,groundY){
 const feet=getFeet(k,args),s=abs(args[2]),support=max(...feet.map(f=>f.point[1]))
 const feetX=feet.reduce((sum,f)=>sum+f.point[0],0)/feet.length
 const gap=max(0,groundY-support),alpha=.40-.24*cl(gap/130)
 oval(feetX,groundY,s*(k===3?65:68)+gap*.12,s*9+gap*.08,'rgba(12,11,33,'+alpha+')')
 if(gap<10)for(const f of feet.filter(f=>abs(f.point[1]-groundY)<7))
  oval(f.point[0],groundY,12*s,3.5*s,'#111026a0')
}
function hoofprints(){
 // Furthest marks lie just beyond the snow horizon, then widen toward
 // the camera. Clip both toes (not just their center) to the snow plane.
 c.save();c.beginPath();c.rect(-100,580,760,505);c.clip()
 for(let i=0;i<8;i++){
  const d=(i+1)/8,y=590+145*d*d,x=245-64*d+(i%2?13:-13)*d
  c.save();c.globalAlpha=.42+.56*d
  at(x,y,.31+.67*d,.12, .16+.32*d)
  mirror(()=>oval(9,0,7,17,'#30355f'));end();c.restore()
 }
 c.restore()
}
function stage(){
 const cuts=[12.3,15,17.2,19,21,24.5,28,30.6,33.9,38.3,41,46.6,54.5,59,62.3,67,71,76,80.6,83.7,85.4,91,94.3,103,105]
 let i=cuts.findLastIndex(x=>x<=t),a=cuts[i],q=t-a,progress=cl(q/(cuts[i+1]-a||2)),u=sin(t*4)
 let h=hit(25.6,.28)+hit(52.65,.35)+hit(85.65,.26)
 let z=1+.025*gsap.parseEase('sine.inOut')(progress)
 at(270+sin(115*t)*h*5,455+cos(t*91)*h*5,z,h*.009);c.translate(-270,-455)
 let chase=t>=54.5&&t<76
 if(t<91)forest(chase?(t-54.5)*197:30+q*8)
 else cabin()
 let cast=[]
 function put(k,args,opts={}){
  const ground=opts.ground??getGroundY(k,args)
  if(!opts.air)groundActor(k,args,ground)
  const entry={k,args,ground}
  cast.push(entry);return args
 }
 function K(...a){return put(0,a)}function S(...a){return put(1,a)}function Y(...a){return put(2,a)}function pup(...a){return put(3,a)}
 let back=()=>{},front=()=>{}
 if(t<15){
   K(117,415,.70,-.07,0,.02,.16);S(413,383,-.70,.03,0,.18,.1);Y(263,508,.78,.04*u,0,.37,.46,1)
 }else if(t<17.2){
   Y(262,411,1.22,.03*u,0,1.4,.8,.8)
   front=()=>{p([0,624,170,607,245,626,367,611,540,623,540,678,0,678],grad(616,677,'#a09cca','#50537e'),null)}
 }else if(t<19){
   house(377,586,.96);Y(115+q*78,485,.86,.13,1)
 }else if(t<21){
   hoofprints()
   Y(371,491,.92,-.08)
 }else if(t<24.5){
   let e=ease(21,1.2);const kr=K(355,416-13*e,.94,0,0,.08,.12);Y(110,492,.78,-.12,0,.48,.56,1)
   if(t>=23.6)front=()=>{const [x,y]=getHandPosition(0,kr,-1);glow(x,y,90,'#ff9a2877');bell(x,y+13,2.0);gripOverlay(0,kr,-1)}
 }else if(t<28){
   let e=ease(25.15,.56),d=ease(25.53,1.2),duck=ease(24.58,.53)
   rect(445,432,21,210,D);fir(456+116*d,441+d*225,.78,0,2*d)
   const kr=K(109,443,.69,-.09,0,0,.9+.42*e);Y(321,481+44*duck,.72,.12-duck*.79,0,.4,.55,1)
   const throwOut=ease(25.15,.38),follow=ease(25.53,.7)
   front=()=>{const [x,y]=getHandPosition(0,kr,1);chain(x,y,248+208*throwOut+34*follow,212+18*throwOut+190*follow,48*(1-throwOut)+18*follow);gripOverlay(0,kr,1);if(t>25.53)burst(456,230,t-25.53)}
 }else if(t<33.9){
   let close=t>=30.6;Y(close?259:250,close?420:456,close?1.32:1.03,.04*u,0,1.25,1.2,.9);wave(close?68:447,412,28)
 }else if(t<38.3){
   let e=ease(33.9,1.8);S(307+64*e,369+87*e,.94-.55*e,.03*u);wave(340,425,33.9)
   Y(116,555-60*e,.63+.28*e,-.07)
 }else if(t<41){
   Y(251,415,1.31,-.09,0,1.1,.4,1);glow(50,464,147,'#43fdff88')
 }else if(t<46.6){
   let e=ease(41,2)
   const kr=K(375,412,.81,.07,0,.35,.08)
   const hero=[105+17*e,501-80*e,.72,-.21,1,.55,.68,1]
   // At the end of this deliberate lift, the hero's legs disappear into
   // the basket opening rather than showing beneath its opaque base.
   put(2,hero,{air:true,ground:648})
   back=()=>basket(118,591,1.17,0,'back')
   front=()=>{
    const from=getHandPosition(0,kr,-1),to=getHandPosition(2,hero,1)
    chain(...from,...to,22*(1-e)+12);gripOverlay(0,kr,-1)
    basket(118,591,1.17,0,'front');gripOverlay(2,hero,1)
    if(t>43.7){glow(379,301,128,'#6ffeff44');wave(388,275,43.7)}
   }
 }else if(t<54.5){
   let reach=ease(46.65,3.82),prep=ease(50.65,1.32),d=ease(52.12,.52),settle=ease(52.65,.7)
   let pose=[186+6*prep-21*d,471-17*prep+54*d+5*settle,.70,.07*prep-1.32*d+.07*settle,0,.21-d*.14,.27-d*.22,1]
   put(0,pose,{air:true,ground:625})
   let sx=357-32*reach+40*d,sy=354-33*reach+59*d
   let tips=hornPoints(...pose.slice(0,5)).map(([x,y],j)=>[sx+(j?60:-38)+(x-sx-(j?60:-38))*reach,sy+131+(y-sy-131)*reach])
   let release=ease(52.64,.42)
   tips=tips.map(([x,y],j)=>[x+(sx-82+121*j-x)*release,y+(sy+77+j*63-y)*release])
   const sl=S(sx,sy,.83,-.13-.29*d+.3*release,0,0,0,.4,tips)
   front=()=>{
    if(reach>.95&&release<.35)for(const i of [-1,1])gripOverlay(1,sl,i)
    if(t>=52.58){p([38,617,86,590,110,604,157,577,183,591,230,584,284,621],grad(575,621,"#dbe9ff","#666894"),null);burst(146,580,t-52.58)}
   }
 }else if(t<59){
   let e=ease(56.55,1.1)
   house(414,590,.73);Y(138+43*ease(54.5,2.5),483,.83,.14-.29*e,1-e,.21,.3,1)
   if(t>=56)put(3,[411-47*e,599-94*sin(pi*e),-.79-.16*e],{air:true,ground:633})
 }else if(t<62.3){
   let e=ease(60.6,1.22);S(236,368,.84+.03*e,-.09,0,1.26,1.52,1);pup(422,609,-.94,false,0)
 }else if(t<67){
   S(311+q*8,388,.74,.17,1,.75,.22);pup(99+q*11,610,1.01)
 }else if(t<71){
   const kr=K(232,403,1.09,.04*u,0,.08,.58,.9)
   if(t>=69)front=()=>{const [x,y]=getHandPosition(0,kr,1);glow(x,y,97,'#ffb73677');bell(x,y+16,2.1);gripOverlay(0,kr,1)}
 }else if(t<76){
   let e=ease(71.8,2.3);S(420,415,.49,.12,1,.2,.28);const kr=K(236+q*4,452,.62,.13,1,.36,.3);pup(80+q*9,620,.72)
   front=()=>{const from=getHandPosition(0,kr,-1),[x,y]=getHandPosition(0,kr,1);bell(x,y+10,1.22);chain(...from,17,489,16+12*e);gripOverlay(0,kr,-1);gripOverlay(0,kr,1)}
 }else if(t<80.6){
   let e=ease(78.1,.86);Y(251,455-45*e,1.05+.29*e,-.065,0,.25,1.3,.3);if(t>=78.3)wave(282,429,78.3)
 }else if(t<83.7){
   let e=ease(81,2.4),turn=ease(80.7,.54);Y(144,478,.83,.06,0,.5,.66)
   put(3,[411-62*e,586-47*sin(pi*e),(turn<.5?1:-1)*(.96-.39*sin(pi*turn))],{air:true,ground:620})
 }else if(t<85.4){
   let pull=ease(84,.64);const sl=S(298+47*pull,357,.85,.15+.2*pull,0,1.28,.1)
   front=()=>{chain(...getHandPosition(1,sl,-1),6,586,96*(1-pull));gripOverlay(1,sl,-1)}
 }else if(t<91){
   let e=ease(85.42,1.22),d=ease(88.57,2.4),x=263+11*sin(q*3),y=565-152*e-182*d,scale=.78-.64*d
   if(t>=86.8){S(100,442,.54,0,0,.05,.29);Y(427,528,.63,0,0,.65,.21)}
   front=()=>{
    oval(x,635,67*scale,10*scale,'#11102650')
    at(x,y,scale,.07*u+d*6.28)
    basket(0,68,1.6,0,'back')
    const kr=[0,-142+97*e,.81,.06*u,0,.53,.53,1]
    const natural=[getHandPosition(0,kr,-1),getHandPosition(0,kr,1)]
    const contact=ease(85.7,.75),rim=[[-70,-18],[70,-18]]
    kr[8]=natural.map(([x,y],j)=>[x+(rim[j][0]-x)*contact,y+(rim[j][1]-y)*contact])
    // Mask legs and lower torso below the basket opening, then cap the
    // cavity with its front wall and place the fingers across the rim.
    c.save();c.beginPath();c.rect(-500,-500,1000,486);c.clip()
    actor(0,...kr);c.restore()
    basket(0,68,1.6,0,'front')
    if(contact>.6)for(const i of [-1,1])gripOverlay(0,kr,i)
    end();if(t<86.8)burst(272,598,q)
   }
 }else if(t<94.3){
   Y(139,464,.97,.04,0,.36,.14,.1);pup(366,613,-1.10,true)
 }else if(t<103){
   let d=ease(94.3,2.9);bed(d);Y(414,461+30*d,.92-.08*d,-.23*d,0,.35,.17,1)
 }else{pup(269,540,-2.4,true);glow(515,380,150,'#21e0ff44')}
 // Painter's order follows the same ground plane used for contact.
 cast.sort((a,b)=>a.ground-b.ground)
 for(const {k,args,ground} of cast)drawContactShadow(k,args,ground)
 back()
 for(const {k,args} of cast)k===3?dog(...args):actor(k,...args)
 front();end()
}
