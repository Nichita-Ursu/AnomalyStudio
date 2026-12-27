// Last visit. Camera in Zuev's entry, warm light from the room and cold stairwell bounce.
(()=>{
let c
const {sin,cos,PI,abs}=Math,ink='#101524',brown='#542e2b',gold='#d9b782'
const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
function p(d,f,l=ink,w=2){const q=new Path2D(d);if(f){c.fillStyle=f;c.fill(q)}if(l){c.lineWidth=w;c.strokeStyle=l;c.stroke(q)}}
function line(d,l,w=1.3){p(d,null,l,w)}
function el(x,y,w,h,f,l,n=1.3){c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fillStyle=f;c.fill();if(l){c.lineWidth=n;c.strokeStyle=l;c.stroke()}}
function g(x,y,a,b,...cols){const brush=c.createLinearGradient(x,y,a,b);cols.forEach((q,i)=>brush.addColorStop(i/(cols.length-1),q));return brush}
const v=(y,h,...q)=>g(0,y,0,y+h,...q)
function lit(x,y,r,hue){let b=c.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,hue);b.addColorStop(1,hue.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,b)}
function tr(x,y,s,a=0,sy=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,sy)}
const end=()=>c.restore(),sat=x=>Math.min(1,Math.max(0,x)),S=(x,a=0,b=1)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)}
function text(t,x,y,h,col){c.font='bold '+h+'px Arial';c.fillStyle=col;c.textAlign='center';c.fillText(t,x,y)}
// Four expression controls. Filing portrait uses neutral gaze, longer fringe and a clean jaw.
function face(x,y,h,young,stress=0,dx=0,dy=0,blink=0,tilt=0){
 tr(x,y+h*.79,h/300,tilt);c.translate(0,-237)
 for(let d of [-1,1]){
 tr(d*82,139,d,0,1)
 p('M-4 6Q8 -10 21 -3Q31 6 21 31L12 56Q2 68 -6 54Z',v(-5,63,'#ecb286','#95534a'))
 p('M3 9Q29 -10 13 27L8 43L1 42L5 29L1 19Z','#814639',null)
 line('M4 10Q23 -4 17 18L7 24L10 31','#ffc491',2.2);end()
 }
 p('M-91 91C-90 -5 88 -13 91 83L87 151L91 174L79 227L62 252L27 290Q17 302 -16 298L-35 288L-73 244L-87 201L-87 165L-94 134Z',g(-90,160,86,126,'#a35e4e','#e3a979','#eec08e','#bf7d60'),ink,3)
 p('M-90 84L-44 47L61 54L88 87L87 118L56 74L-54 66L-72 116L-70 153L-57 182L-23 193L-40 209L-50 246L-19 276L11 275L40 257L74 198L88 166L82 221L61 254L27 290L-14 297L-36 285L-75 239L-86 198Z','#7a423e75',null)
 p('M-88 105L-86 159L-81 171L-85 182L-75 233L-59 252L-70 227L-77 182L-72 169Z','#81b3c4ab',null)
 p('M48 185L83 170L73 193L41 216L52 192Z','#ffe0a467',null)
 if(!young){
 p('M-81 196L-57 219L-49 245L-31 229L-7 225L6 225L32 231L45 246L58 218L84 192L77 228L58 255L27 290L14 297L-15 297L-36 286L-70 244Z','#55373a65',null)
 for(let i=0;i<158;i++){let x=(i*79)%147-73,y=282-abs(x)*.92+21*sin(i*5);if(y<235&&abs(x)<33)continue;line('M'+x+' '+y+'l'+(-x/40)+' 3','#34283383',.92)}
 line('M-40 96Q-16 90 16 95M-9 83Q12 80 35 84','#86403270')
 }
 for(let d of [1,-1]){
 tr(d*44,154,d,0,1)
 p('M-29 2L-37 -20L-9 -33L34 -20L36 6L19 16L-11 18Z','#78353870',null)
 p('M-23 8Q0 24 25 7Q10 30 -17 19Z','#753a3e91',null)
 line('M-12 20Q0 24 17 18M18 12L30 10','#76473b')
 const a=9+stress*5
 tr(0,0,1,0,1-.94*blink)
 let eye='M-24 4Q-9 '+(-2*a)+' 13 '+(-a+1)+'Q22 -5 28 2Q8 '+(a+7)+' -24 4Z'
 p(eye,'#f5e6d2','#4a2728',1.2)
 c.save();c.clip(new Path2D(eye))
 let ex=dx*d*9-2,ey=-1+dy*5
 el(ex,ey,9,10,'#628e9a',ink,1.8);el(ex,ey+2,7,6,'#98bec4');el(ex,ey,4.9,6,ink);el(ex+d*3,ey-3,2.6,2.6,'#ffffff');el(ex-d*4,ey+3,1,1,'#fff');end()
 line('M-24 3Q-3 '+(-2*a-4)+' 17 '+(-a+2)+'L29 2','#261b20',3);end()
 line('M-25 -5Q-12 -23 17 -15','#80432e',1.6)
 tr(-2,-23-stress*8,1,.12+stress*.24)
 p('M-30 -1L-21 -10L15 -12L34 -4L14 -5L33 0L17 -2L-18 3L-27 6Z','#573327','#452622',1.2)
 line('M-19 -8L13 -9L25 -5','#a17043');end()
 if(stress>.35)line('M-40 -24L-36 -10','#a05745',1.2);end()
 }
 p('M-10 153L-18 194L-23 200L-6 211L13 209L23 204L13 198L2 154Z','#b76f4c',null)
 p('M3 155L-5 195L6 199L14 194Z','#ffda9c',null)
 line('M-12 180L-19 193L-22 201L-14 205M-14 201L-5 206Q0 211 7 206L14 202L19 203','#6b332e',1.7)
 p('M-28 237Q-7 233 0 235Q8 232 29 237Q13 '+(246+stress*6)+' -28 237Z','#a55d4b',null)
 p('M-29 237Q-3 '+(233-4*stress)+' 29 237Q2 '+(235+12*stress)+' -29 237Z','#44222a',brown,1.3)
 line('M-13 250Q3 253 15 248','#603434',1.5)
 let hair=g(-82,64,81,54,'#342832','#644331','#896345','#654331')
 p('M-88 145L-93 111L-100 108L-96 92L-103 77L-99 48L-89 54L-88 39L-65 19L-69 8L-52 12L-18 3L-22 11L14 1L44 5L41 10L65 11L89 39L94 62L102 70L94 115L85 143L78 101L58 66L28 62L15 68L-13 60L-37 65L-58 57L-74 94L-78 136Z',hair,ink,2.4)
 for(let i=0;i<27;i++){let X=i*6-78,Y=48+10*sin(i*1.9);line('M'+X+' '+Y+'l'+(X/10-3)+' '+(-13-10*cos(i)),i%3===0?'#cfad6e88':'#35263580',2)}
 if(young){
 p('M-98 115Q-127 48 -76 19Q-42 -5 24 4C83 4 113 46 95 126L68 66L68 80L43 46Q2 95 -31 99L-13 75L-56 99L-42 72L-78 93L-91 134Z',hair)
 for(let i=0;i<6;i++)line('M'+(-79+i*11)+' '+(79-i*2)+'Q-68 49 '+(23+i*5)+' '+(10+i*5),'#dfaa6f80',2)
 }
 line('M-95 91L-95 52L-81 42L-68 24L-42 14','#99b5c2',3)
 end()
}
window.maxim=(ctx,x,y,h,young=false)=>{c=ctx;c.save();c.lineCap=c.lineJoin='round';face(x,y,h,young);end()}

// Hall. Deep perspective, carpet and opaque recess at the right.
function apartment(t,shadow=0){
 box(-100,-100,740,1200,v(0,960,'#182332','#756555','#1b2432'))
 p('M-40 0L151 199H401L570 0Z','#101b29',null)
 box(143,190,267,460,v(190,460,'#655038','#cb9759','#674834'))
 for(let j=0;j<18;j++)box(152+j*14,190,4,455,'#351f242a')
 for(let d of [1,-1]){
 tr(270,0,d,0,1)
 p('M126 199L346 -57V1011L126 647Z',g(119,0,333,0,'#665848','#162d40','#132333'))
 for(let i=0;i<12;i++){
 let x=130+i*16;box(x,199-(x-125)*1.15,2,449+(x-130)*2.8,'#08192649')
 }
 p('M122 195L346 -85V-57L128 206Z','#5b5143')
 p('M120 628L336 906V971L120 651Z','#231d1f')
 line('M127 633L343 921','#95745b',3)
 p('M130 260L217 199V766L130 652Z','#261e20',ink,4)
 p('M138 272L203 229V731L138 645Z','#141924')
 line('M138 278L203 234V727','#856851',4)
 end()
 }
 p('M145 645L394 645L648 987H-130Z',v(645,328,'#9f7047','#4c3430','#181a28'))
 for(let i=-5;i<=5;i++)line('M'+(270+29*i)+' 645L'+(270+96*i)+' 978','#191825ab',1.3)
 for(let i=1;i<8;i++){let y=644+i*i*6;line('M-22 '+y+'H562','#170f1b96')}
 p('M198 658H338L459 983H63Z','#51262b','#c39754',3)
 line('M84 967L207 666H330L430 968','#94633b',3)
 box(179,251,178,388,'#362321');box(188,260,160,375,v(260,380,'#23384b','#5a7685','#243a51'))
 for(let j=0;j<5;j++){box(188+32*j,441-j*13,34,194+j*13,'#1c3247');for(let k=0;k<8;k++)box(194+31*j,451+k*19-j*13,8,11,(j+k)%3?'#172135':'#c19e63')}
 box(256,257,17,379,'#18232b');box(187,369,156,9,'#22222b')
 p('M186 258H221L207 526L231 633H183ZM347 258H303L324 519L302 630H353Z','#82604b')
 line('M194 265L194 610M205 265L199 610M337 269L339 604','#e4a65e',2)
 box(270,0,3,211,ink)
 p('M266 168L246 198L214 219L217 226H324L326 218L288 197L276 167Z','#523f33')
 el(270,222,53,6,'#ffdf8a');el(270,226,14,11,'#fff7be')
 p('M218 223L73 739L491 744L324 223Z',v(226,533,'#ffd98c50','#ffc65e0a'),null)
 lit(270,228,173,'#ffc261b0')
 if(shadow>0){
 c.save();c.globalAlpha=shadow*.88
 tr(515-214*shadow,572-shadow*21,.93+shadow*.31)
 p('M-84 56L-104 -112L-44 -161L-48 -218Q-50 -282 6 -280Q55 -281 48 -203L43 -164L103 -129L119 83Z','#10131c',null)
 end();end()
 }
 for(let i=0;i<57;i++){let x=181+((t*7+43*i)%157);el(x,246+((t*13+i*79)%289),1,1,'#ffffd057')}
}
function opening(u,t){
 const a=.16+.83*S(u)
 tr(270,493,1+.2*u);c.translate(-270,-493);apartment(t)
 for(let d of [-1,1]){tr(270,0,d,0,1);box(222,-31,70,1100,'#192938');box(209,-11,20,1044,'#2b1e25');box(205,-18,6,1031,'#9f7950');end()}
 let left=62+401*a
 box(left-9,-20,35,1030,'#120e18')
 box(left-5,-28,6,1022,'#926e43')
 tr(left,0,1-a*.88,0,1)
 box(0,-81,515,1100,g(3,0,492,13,'#44352d','#76503a','#32262a'))
 for(let i=0;i<98;i++)box(i*5,0,1,990,'#190f1c27')
 for(let y of [61,624]){
 box(65,y,365,316,'#2c1e21');box(69,y+6,355,302,'#99704d');box(79,y+13,337,284,'#553d33')
 }
 el(244,443,17,17,ink,gold,3);el(244,443,8,8,'#6499a9')
 box(38,416,105,195,'#221d23');box(45,422,90,180,'#796549')
 el(84,537,20,20,ink,gold);box(80,540,8,21,ink)
 el(84,470,30,30,'#806844',ink,3);el(84,470,23,23,gold)
 p('M79 457L210 454Q231 466 215 483L78 480Z',v(454,31,'#ead39f','#c6955f','#473a30'))
 end();end()
}
function phone(ring,t){
 box(-87,-135,217,360,'#170e2080')
 c.beginPath();c.roundRect(-91,-169,182,338,19);c.fillStyle='#121a26';c.fill();c.strokeStyle='#8b846c';c.lineWidth=3;c.stroke()
 box(-82,-143,164,279,ring?v(-143,279,'#337288','#142537'):'#17212e')
 box(-16,-159,32,5,'#555668');el(0,151,10,10,ink,'#575764')
 if(ring){
 text('ВХОДЯЩИЙ',0,-110,14,'#d2e8eb');text('+7 ••• •••-12-17',0,-77,18,'#ffffff')
 el(0,-12,38,38,'#91baca5e');el(0,-22,13,13,'#c5dfe3')
 p('M-22 8Q0 -21 22 8L21 11Q0 28 -21 11Z','#c5dfe3',null)
 for(let d of [-1,1]){
 el(42*d,84,22+4*cos(t*14),22+4*cos(t*14),'#acfffd3d')
 tr(42*d,84,1,d>0?.33:2.3)
 el(0,0,21,21,d>0?'#2baf87':'#bf4b44');p('M-10 -13L-4 -9L-7 -3Q-3 4 4 6L9 3L14 10Q11 18 0 12Q-17 4 -10 -13Z','#fff',null);end()
 }
 }else p('M-82 -143H82V-69L-82 93Z','#354458',null)
}
function floor(u,t,ring){
 const a=S(u),z=ring?1.63+.13*a:1+.19*a
 tr(270,452,z);c.translate(ring?-148:-270,ring?-341:-422-71*a)
 box(-200,-220,1190,1600,v(0,1050,'#253041','#9a6b43','#3e2d2e','#142335'))
 for(let i=-6;i<16;i++){
 let x=i*87
 box(x,-170,3,1660,'#251e2699');box(x+4,-170,2,1660,'#d1996555')
 for(let j=0;j<20;j++){
 let y=(j*57+i*145)%1020;line('M'+(x+9+(13*j)%70)+' '+y+'q-7 78 1 197',j%2?'#ebba7026':'#180e2226',1+j%2)
 }
 for(let k=0;k<4;k++)box(x,130*(i%3)+k*427,87,2,'#191a1c94')
 }
 lit(319,418,382,'#ffbf5761')
 if(ring)lit(119,352,203,'#5fa6d687')
 tr(114+(ring?sin(t*86):0),301,.79,-.15+(ring?.012*cos(t*97):0));phone(ring,t);end()
 tr(300,551,1,.112);box(-193,-141,399,299,'#241824ad');end()
 window.print17(c,290,539,399,3,.112)
 end()
}

function palm(d,t,short=false){
 tr(0,0,d,0,1)
 p('M-28 28L-36 -23L-40 -79Q-37 -91 -29 -83L-24 -52L-24 -102Q-18 -115 -10 -105L-7 -55L-3 -115Q3 -127 11 -115L10 -51L19 -98Q25 -107 33 -98L29 -31L41 -55Q54 -71 60 -57L40 -8L23 24L23 49H-27Z',g(-40,-83,44,-31,'#be7752','#ebb086','#a0624d'),ink,2.7)
 p('M-28 28L-35 -31L-22 -4L-9 7L5 19L23 15L20 44L-27 44Z','#793f35a3',null)
 line('M-28 -30L2 -26M-30 -23Q-4 -8 5 11M22 -32Q0 -20 13 1M15 -64L26 -62M-1 -74L10 -72M-19 -70L-11 -69M-36 -55L-29 -54','#66362f',1.5)
 p(d>0?'M-16 -37L-6 -31L8 -59L6 -38L15 -42L7 -16L-3 -2L-4 -18L-19 -23ZM20 -86L28 -89L27 -71L20 -64ZM-21 -85L-14 -78L-15 -70L-20 -73Z':'M-22 -65L-17 -73L-3 -26L8 -32L1 -9L-7 -16L-11 0L-15 -21L-21 -18ZM26 -16L35 -33L37 -23L23 -7ZM2 -95L8 -87L4 -77Z','#882e2a',null)
 p('M-45 31L39 30L53 92L-58 92Z','#393136',ink)
 for(let j=0;j<9;j++)box(j*9-39,35,2,33,'#79554a')
 if(short){end();return}
 p('M-48 65L49 62L84 261H-77Z',g(-52,75,59,75,'#492e2b','#91513a','#562f29'))
 line('M-39 73H42M-57 131L-28 139L-58 140','#ce8053',3)
 end()
}
// Each foot remains on its own world-space mark through the stance.
function walking(x,y,h,u){
 const k=h/300,phi=u*3.8
 for(let j of [-1,1]){
 let odd=j<0?1:0
 let n=2*Math.floor((phi+odd)/2)-odd
 function anchor(a){return [270+j*(27+7*a)+Math.max(0,1-a/2)*35,701+56*a+13*a*a]}
 let [ax,ay]=anchor(n),[bx,by]=anchor(n+2)
 let swing=sat(phi-n-1),lift=sin(swing*PI)**2,w=S(swing)
 let tx=(ax+(bx-ax)*w-x)/k,foot=(ay+(by-ay)*w-y)/k
 let ankle=foot-88-127*lift
 let hip=93*j,kx=(hip+tx)*.5+j*(14+28*lift),ky=861+.52*(ankle-861)-57*lift
 el(tx,foot,118-27*lift,22,'#0809127d')
 function link(a,b,X,Y,r,R,lower){
 let len=Math.hypot(X-a,Y-b)
 tr(a,b,1,Math.atan2(a-X,Y-b));c.scale(1,len/400)
 p('M-'+r+' 0Q0 -88 '+r+' 0L'+(R+4)+' 272L'+R+' 400Q0 449 -'+R+' 400L-'+(R+4)+' 278Z',g(-r,0,r,0,'#131b27','#384658','#182335'),ink,3)
 line('M-52 40L-45 322','#526279',3)
 p(lower?'M-61 273L42 328L-5 306L-54 335L29 363L-65 349Z':'M-71 193L58 278L-12 250L31 291L-68 248ZM-60 347L40 319L-24 372Z','#101825',null)
 end()
 }
 link(hip,815,kx,ky,91,71,false);link(kx,ky,tx,ankle,68,61,true)
 tr(tx,ankle,j,.08*j*lift,1)
 p('M-53 -17L57 -17L69 19Q128 44 120 79Q93 99 -56 84L-66 42Z',v(0,84,'#413437','#261f26','#111523'),ink,4)
 line('M-57 69Q64 84 119 66M-29 5L48 3M-24 16L58 13','#826959',4)
 p('M1 32Q56 21 92 50L46 44Z','#54474a',null);end()
 }
}
function arms(u,t,reveal){
 for(let side of [-1,1]){
 const lift=S(reveal,0,1)
 const sx=side*177,sy=394+side*8*sin(12*u)
 const ex=side*(244+27*lift+12*sin(12*u)*side),ey=709-35*lift+7*sin(11*u)
 const wx=side*(148+22*lift),wy=678-221*lift+7*sin(t*3+side)
 function sleeve(a,b,X,Y,r,q,lower){
 let len=Math.hypot(X-a,Y-b)
 tr(a,b,1,Math.atan2(a-X,Y-b));c.scale(1,len/304)
 p('M-'+r+' 0 Q-'+r+' -89 0 -92Q'+r+' -90 '+r+' 0L'+(q+9)+' 198L'+q+' 209L'+(q+6)+' 224L'+q+' 306Q0 341 -'+q+' 306L-'+(q+6)+' 192Z',g(-r,0,r,0,'#492b2f','#99523c','#6d352d','#38222b'),ink,4)
 p('M-57 138L41 188L-29 169L-10 194L-54 176ZM-38 227L43 185L39 215Z','#3d2228b0',null)
 line('M-48 15L-42 125M-41 176L-20 185','#d28658',3)
 if(lower){p('M-48 251H48V313H-48Z','#392c30',ink,3);for(let m=-40;m<=40;m+=10)line('M'+m+' 256v48','#83614e',2)}
 end()
 }
 sleeve(sx,sy,ex,ey,73,66,false)
 sleeve(ex,ey,wx,wy,68,45,true)
 tr(wx,wy,1.02,side*(-.32+.52*lift))
 c.translate(0,-37);palm(side,t,true);end()
 }
}

function figure(x,y,h,u,t,reveal,shock){
 tr(x,y,h/300)
 if(!shock)walking(x,y,h,u)
 p('M-239 880L-210 386Q-209 323 -91 284L-47 249H49L84 281Q198 306 210 358L241 890Z',g(-195,324,220,391,'#503136','#904e39','#69362c','#3e272c'),ink,4)
 p('M-53 245L-72 318L-13 449L71 317L49 234Z','#8c5141')
 p('M-67 305Q5 378 68 301L87 819H-102Z','#273039',ink)
 for(let j of [-1,1]){
 tr(0,0,j,0,1)
 p('M66 261L134 274L116 331L146 345L76 447L58 770L24 865L39 407Z','#9c5840',ink,3)
 line('M118 295L132 281L107 335L128 351L66 439L47 763','#e59b63',2)
 p('M197 369L126 424L167 408L144 438L188 420L153 476L224 458Z','#2b1f2b66',null)
 p('M74 495L181 482L183 520L128 541L76 526Z','#7d402f',ink,3)
 el(126,520,6,6,gold,ink);end()
 }
 face(0,0,300,false,.95,-.2+S(u,.3,.5)*.35,.72-.84*S(u,.07,.55),Math.max(0,1-abs(u-.36)*19),.07-.105*S(u))
 if(!shock){
 arms(u,t,reveal)
 }
 end()
}
function victim(){
 tr(430,423,1.14,.34)
 el(-62,115,278,65,'#130f1870')
 p('M-477 113L-322 23L-244 39L-235 165L-398 214L-483 189Z','#262737',ink,3)
 p('M-324 22Q-209 8 -105 -25Q-35 -33 -17 4L-37 119L-274 153Z',v(-25,188,'#987052','#462924','#261d27'),ink,3)
 p('M-47 -25Q-2 -52 36 -19L37 46L-2 68L-33 53L-55 23Z','#bb7858',ink,2)
 p('M-35 -19Q20 -80 58 -25L66 15L50 54L28 63L33 17L2 16L-2 -9Z','#a69b89',ink)
 for(let i=0;i<6;i++)line('M'+(i*4)+' -23q27 6 27 31','#605955',1.5)
 el(15,21,9,13,'#9e5d49',brown)
 line('M-44 2Q-32 11 -22 5M-31 34L-18 39',ink,3)
 p('M-113 44Q-72 41 -70 83L-103 147L-234 265L-270 229L-176 134Z','#76503e',ink,3)


 p('M-262 231L-238 259L-279 292L-287 291L-311 315L-359 315L-362 307L-339 294L-313 263Z','#b36f54')
 line('M-349 312L-319 304M-342 302L-316 294M-326 288L-307 278',brown,1.8)
 end()
}
window.hall=(ctx,shot,u,t)=>{
 c=ctx;c.save();c.lineJoin=c.lineCap='round'
 let q=S(u)
 if(shot==='door')opening(u,t)
 else if(shot==='ring'||shot==='floor'||shot==='final')floor(shot==='final'?.65+.35*u:shot==='floor'?.65*u:u,t,shot==='ring')
 else if(shot==='dark'){apartment(t,S(u,.38,1));box(0,0,540,960,'#07101e39')}
 else if(shot==='behind'){
 apartment(t)
 box(0,419,540,550,v(419,551,'#614037','#916246','#2e252e'))
 for(let i=0;i<15;i++)line('M'+(i*40)+' 419l'+(i-6)*37+' 559','#201c29a9',2)
 victim()
 tr(-87-176*q,205,1.75);figure(0,0,300,u,t,1,false);end()
 }else{
 apartment(t,.89)
 if(shot==='hands'){
 tr(270,425,2.14);figure(0,-508,300,u,t,.9+.1*q,true)
 for(let d of [-1,1]){tr(d*66,62-15*q+2*sin(6*t+d),1.06,d*(.28-.17*q));palm(d,t);end()}
 end()
 }else if(shot==='recognize')figure(270,148-25*q,490+32*q,u,t,1,true)
 else{
 let x=305-35*S(u,0,.69)+8*sin(12*u),y=236-54*q+6*cos(24*u)
 figure(x,y,78+28*u+39*u*u,u,t,S(u,.18,.92),false)
 box(0,0,540,960,'rgba(11,19,33,'+(.56*(1-q))+')')
 }
 }
 end()
}
})();




