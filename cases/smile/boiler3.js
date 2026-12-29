// Boiler room. Stair contacts run along the same sequence of treads in both directions.
window.boiler23=function(c,n,u,t){
 const {PI,sin,cos,hypot,atan2}=Math,I='#0c1422',rim='#9dcae0',skin='#dda077'
 const S=(a=0,b=1,x=u)=>{let v=Math.min(1,Math.max(0,(x-a)/(b-a)));return v*v*(3-2*v)}
 function at(x,y,z=1,a=0,k=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,k)}
 const end=()=>c.restore()
 function p(d,f,l=I,w=2){const b=new Path2D(d);if(f){c.fillStyle=f;c.fill(b)}if(l){c.lineWidth=w;c.strokeStyle=l;c.stroke(b)}}
 const l=(d,k,w=2)=>p(d,null,k,w)
 function g(x,y,X,Y,...s){let q=c.createLinearGradient(x,y,X,Y);s.forEach((h,i)=>q.addColorStop(i/(s.length-1),h));return q}
 function r(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function oval(x,y,w,h,k){c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
 function halo(x,y,b,h,color){at(x,y,b,0,h);let a=c.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,color);a.addColorStop(1,color.slice(0,7)+'00');r(-1,-1,2,2,a);end()}
 function pipe(d,w){
  l(d,'#101929',w+6);l(d,'#5b3831',w);l(d,'#94614f',w*.68)
  at(-w*.23,-w*.23);l(d,'#ddab7f',w*.115);end()
 }
 function basement(){
 r(-420,-410,1430,1860,g(0,-40,0,780,'#15202c','#364b54','#192633'))
 for(let j=-3;j<15;j++)for(let i=-3;i<8;i++){let x=i*128+j%2*64,y=j*54
 r(x,y,125,51,['#bac3b009','#0c1c2e45','#00000029','#95857630'][(j*j+i*i+3*j+5)%4]);r(x+3,y+48,117,3,'#baddd715');r(x,y,124,2,'#0a101e99')}
 for(let j=0;j<135;j++)r((j*183)%1061-359,j*351%759,1.2,7+j%44,'#9bbecc14')
 r(-450,758,1440,475,g(0,756,0,1014,'#101d26','#4b5361','#18202c'))
 for(let j=0;j<125;j++)r((j*73)%750-106,772+j*59%234,7+j*5%40,1+j%3,'#101b2b62')
 for(let i of [0,1])pipe('M'+(-89+i*51)+' 298V'+(44+i*42)+'H'+(412+i*82)+'V759',23)
 for(let x of [412,494])for(let y of [183,473,683]){r(x-16,y,32,14,I);r(x-16,y+2,32,8,g(x-15,y,x+15,y,'#513b38','#b19879','#432a2d'))}
 l('M230 -320V71',I,6);p('M207 48H252L262 102H197Z','#141b23');oval(230,105,27,9,'#ffebbd')
 halo(230,112,189,205,'#ffc88186')
 p('M212 109L-89 850H602L248 109Z',g(0,108,0,840,'#e5bd7e21','#ffbb6900'),null)
 for(let j=0;j<80;j++)oval(205+sin(t*.43+j)*169,110+(j*51+t*(6+j%9))%606,.5+j%3*.4,1.2,'#ffeabf65')
 }
 function tank(X=7){
 at(X,0)
 oval(-22,769,215,31,'#070f19be')
 r(-134,701,218,72,I);r(-20,644,23,141,'#302b30')
 p('M-168 691V292Q-151 223 -28 221Q85 227 104 285V695Q-28 747 -168 691Z',g(-160,0,110,0,'#2e2530','#975748','#734135','#472d31','#160f1b'),I,4)
 for(let y of [301,653]){at(0,y);p('M-168 -12Q-50 11 106 -8V23Q-50 43 -168 19Z',g(-152,0,101,0,'#28333f','#817b73','#303842','#171b28'))
 for(let x=-151;x<91;x+=36){oval(x,16-.0006*x*x,5,5,I);oval(x-1,14-.0006*x*x,2,2,'#bcb8a8')}end()}
 for(let j=0;j<70;j++)r(j*23%220-131,j*97%270+349,2+j%5,j*3%46+5,'#2a13292c')
 oval(4,428,60,58,I);oval(4,424,52,51,'#ac9466');oval(4,424,47,46,'#dad2b4')
 at(4,424);for(let j=0;j<19;j++){at(0,0,1,-2.2+j*.245);r(-1,-43,3,j%3?6:12,j>15?'#a01b21':I);end()}
 l('M0 0L28 -21','#a22a2c',3);oval(0,0,5,5,I);end()
 r(-118,535,168,92,I);r(-113,540,158,81,'#272d3b');for(let i=0;i<6;i++)r(-105,544+i*12,144,6,'#080e16')
 pipe('M-68 243V177H143V386',26)
 oval(144,233,35,35,'#9f3e2a');oval(144,233,27,27,'#1c2d39');l('M114 233H174M144 201V264','#a33c28',6);oval(144,233,10,10,'#ae7444')
 end()
 }
 function stairs(){
 for(let j=0;j<11;j++){at(50+j*80,798-46*j);r(-43,0,91,58,'#332125');r(-42,3,85,45,'#624333');r(-53,-1,100,12,I);r(-52,-2,98,10,'#926347');r(-52,-2,97,3,'#c49b73')
 for(let h=0;h<5;h++)r(-25+h*8,20+h*5,39,1,'#2f1e22');l('M40 -3V-144',I,9);end()}
 l('M6 703L791 252',I,17);l('M6 697L791 246','#64717c',4)
 }
 function segment(x,y,X,Y,w,col,high,shirt=false){
 at(x,y,w,atan2(x-X,Y-y),hypot(X-x,Y-y)/100)
 p('M-.92 0Q0 -27 .94 0L1 38L.87 67L.94 93L.8 101H-.84L-.89 95L-.72 87L-.91 55Z',g(-1,0,1,0,high,col,col,I),null)
 p('M-.94 45L.51 53L-.95 49M.86 63L-.55 77L.86 69M-1 92L.2 89L-.86 96','#050a176e',null)
 if(shirt){r(-.74,98,1.49,5,'#d4d1bb');oval(.37,90,.115,2,I);oval(.36,83,.115,2,I)}
 end()
 }
 const coat=['#283e55','#56728c'],black=['#172032','#36445b'],pants=['#1d2530','#3a485a']
 function knuckle(x,y,z,a,glove=false){
 at(x,y,z,a)
 let edge=glove?I:'#6c3631'
 p('M-28 -13L-12 -26L16 -30L25 12L10 23L-21 16Z',glove?'#182234':skin,edge)
 for(let i=3;i>=0;i--){at(0,-23+12*i,1-i*.07,.045*i)
 p('M0 -6L22 -8Q39 -7 36 3Q35 15 20 12L2 9',g(0,-7,0,13,...(glove?['#4c5360','#202533','#111723']:['#f6c798','#e1a877','#ae5543'])),edge,1.5)
 l('M19 -5L20 3',edge,1.2);end()}
 p('M-18 -9L9 -36Q20 -43 22 -29L14 -12L1 -7',glove?'#212939':'#f0b88a',edge)
 end()
 }
 function rig(run){
 // Feet are locked in world coordinates from one landing to the next.
 let F=4*u,root=run?.25+F:4.25-F,X=50+80*root,Y=798-46*root-235+5*cos(F*2*PI),z=.79
 let rot=run?.31:.1+.045*sin(F*PI)
 at(X,Y,z*(run?1:-1),0,z)
 function leg(j){
 let j0=Math.floor((F-j)/2)*2+j,q=F-j0,d=S(.05,.93,q),offset=(run?-.25:.25)+j0+2*d-F
 let fx=80*offset/z,fy=(235-5*cos(F*2*PI)+(run?-46:46)*offset-37*sin(PI*d))/z-22
 let a=atan2(fy,fx)-Math.acos(Math.min(1,hypot(fx,fy)/326)),kx=163*cos(a),ky=163*sin(a)
 at(fx,fy,1,.14*sin(PI*d));p('M-25 -19H21L33 -4Q73 2 73 20L-29 22Z',g(0,-21,0,20,'#2e2f37','#534034','#131421'));l('M-27 17L70 14M23 -4L43 3','#948574',2);end()
 segment(0,0,kx,ky,41,...pants);segment(kx,ky,fx,fy,32,...pants)
 }
 leg(0);leg(1);c.rotate(rot)
 let swing=sin(F*PI)
 segment(3,-203,-55+49*swing,-95,32,...black);segment(-55+49*swing,-95,13+42*swing,-33,23,...black)
 knuckle(19+42*swing,-31,.77,.71,run)
 torso(run)
 if(run){hood(0,-296,.46,0)}
 else head(c,9,-373,121,'profile',{stress:.72,gazeY:.68,cool:.75,tilt:.08+.09*sin(F)})
 let ex=run?-85*swing:8,ey=-101,wx=run?ex+76:115,wy=run?-133-66*swing:-157+13*sin(F*1.8)
 segment(0,-201,ex,ey,37,...(run?black:coat));segment(ex,ey,wx,wy,29,...(run?black:coat),!run)
 if(!run){
 at(wx,wy,1,.12+.19*sin(F*1.4))
 p('M50 -22L671 -101L673 207L51 27Z',g(47,0,590,0,'#ffffde63','#fcffdc00'),null)
 r(-46,-14,96,28,I);r(-41,-14,94,5,'#5b6f84')
 p('M34 -16L58 -24L73 -22L74 22L57 24L34 14Z','#152231');oval(70,0,5,21,'#fffed7');halo(75,0,105,95,'#ecfaff92');end()}
 knuckle(wx,wy,.82,.05,run);end()
 }
 function torso(back){
 p('M-26 -278L-36 -202H36L30 -279Z','#a26554')
 p('M-69 -178L-64 -224L-33 -250H26L75 -214L54 -67L93 87L14 81L-18 100L-144 62L-66 -58Z',g(-76,0,66,0,back?'#283550':'#38506a',back?'#111927':'#25364c','#101727'))
 p('M-48 -251L-6 -264L62 -183L14 -202L50 -135Z',back?'#1c273d':'#53647b')
 l('M-115 55L-57 -76L-55 -203M-33 -251L-13 -252L18 -228',back?'#45506a':'#7295ac',3)
 r(-67,-63,125,14,I)
 if(!back&&n!=='blow'){p('M34 -218H62L57 -185L26 -187Z','#151b24');oval(46,-207,8,8,'#496178');oval(46,-207,6,6,I);oval(38,-193,2,2,'#e3463b')}
 }

 function hood(x,y,z,show,radians=0){
 at(x,y,z,radians)
 p('M-164 175L-134 88Q-112 43 -132 -20Q-138 -182 -10 -181Q131 -183 128 -25Q119 70 181 175L67 223L-69 214Z',g(-137,-86,121,43,'#4c5d75','#162038','#121627','#2d394c'),I,5)
 p('M-127 -36Q-124 -165 -9 -174Q-100 -164 -127 -36M-117 120Q-39 69 63 99L-22 100L-97 142ZM-75 148L-12 140L66 153L-56 158Z','#40526c',null)
 l('M-132 15Q-146 -160 -34 -177M77 -147Q138 -98 124 -28L132 41','#839db7',3)
 if(show>.005){
 at(111*(1-show),0,Math.max(.025,show),-.04*(1-show),1)
 p('M-116 46Q-141 -135 -12 -143Q104 -146 111 -33Q116 122 0 158Q-64 148 -116 46Z','#060911')
 porcelain21(c,0,0,1);end()
 }else l('M-15 -171Q-57 -92 -21 21L-62 93M-125 12L-106 77L-152 140M-51 132L49 103M93 53L144 132','#405573',3)
 if(show<.96){
 let b=109-222*show
 p('M-120 86Q-119 -147 -37 -157Q'+b+' -144 '+b+' -45Q'+(b+40)+' 33 '+(b-14)+' 125L-137 151Z',g(-110,-16,72,0,'#29334e','#151b2f','#0c1420'),null)
 l('M'+b+' -69Q'+(b+42)+' 35 '+(b-14)+' 125L-137 151','#53667b',3)
 }
 p('M92 99L128 66L149 123L56 172L-103 167L39 152Z','#1c2739',null)
 end()
 }
 function lawyer(){
 oval(198,742,194,27,'#040914af')
 p('M-21 653Q77 614 151 663L218 688L210 744H121L-8 710Z',g(95,641,104,739,'#56667e','#353d50','#1b2035'),I,3)
 l('M88 709L173 726L188 711M100 692L164 718M174 672L209 697','#858493',2)
 for(let i=0;i<3;i++)oval(135+i*18,691+i*6,5,5,I)
 p('M205 682L239 692L232 744L202 746Z','#d2c9b5')
 at(219,715,1,-.03)
 p('M-3 -25L45 -20L93 -32Q111 -32 121 -13L116 21L81 32L38 26L-3 25Z',g(38,-30,38,34,'#efc49e','#be8160','#6f4340'),'#502831',2.1)
 for(let j=0;j<4;j++){
 at(99,-21+13*j,1,.04+.093*j)
 let m=[37,48,46,39][j]
 p('M-6 -8L'+m+' -7Q'+(m+16)+' -5 '+(m+5)+' 7L-5 9',g(0,-7,0,8,'#edbd96','#cc8d66','#9f5944'),'#7f453b',1.6)
 l('M14 -5L12 0M21 -4L18 -1','#985847',1)
 p('M'+(m-8)+' -4h9q10 2 1 7h-10Z','#f4c5a3','#a5644e',.7);end()}
 p('M42 -20Q66 -31 85 -43L114 -44Q127 -39 110 -30L93 -28L78 -8',g(66,-45,85,-9,'#edbc93','#ba7357'),'#7f4338',1.7)
 l('M10 -12L8 12M17 -16L16 -3M88 -10L79 -3M49 -13L70 -6M51 11L78 5','#a36451',1.1)
 end()
 }
 function lean(){
 // Pelvis and planted knee remain fixed while the shoulder moves toward the wrist.
 let down=n==='pulse'?S(.01,.59):1
 let shock=n==='blow'?S(.27,.49)-.3*S(.58,.86):0
 let f=.71+.36*down+.25*shock
 let x=580-51*down-32*shock,y=610+7*down+62*shock
 if(n==='blow'){
 let q=S(.04,.29)-S(.34,.72)
 let X=565-361*q,Y=109+272*q
 segment(675,76,462,177+62*q,61,...black);segment(462,177+62*q,X,Y,54,...black)
 knuckle(X,Y,1.72,2.58,true)
 }
 oval(486,786,147,22,'#04091399')
 segment(437,748,623,738,39,...pants)
 segment(435,748,x,y,54,...pants)
 at(x,y,-1.25,0,1.25)
 c.rotate(f)
 torso(false)
 head(c,15,-375,123,'profile',{stress:.94,blink:shock,gazeY:.81,cool:.62,tilt:-.16+.14*shock})
 end()
 // The junction between wrist and fingertips is in floor coordinates, not in lens coordinates.
 let sx=x-252*sin(f),sy=y-252*cos(f),wx=351-39*down-36*shock,wy=574+84*down+12*shock
 segment(sx,sy,wx+112,wy-73,45,...coat);segment(wx+112,wy-73,wx,wy,39,...coat,true)
 at(wx,wy,1,.018)
 p('M20 -31Q-15 -37 -41 -21L-74 24L-63 50Q-52 56 -39 35L-27 25Q-17 38 -4 27L21 23Z',g(0,-27,0,45,'#f2bd92','#b77257'),'#66332c')
 p('M-16 14L-33 59Q-45 72 -52 56L-47 32','#dc946b','#723833')
 for(let j=1;j>=0;j--){
 at(-14*j,4*j,1,-.02)
 p('M-38 -17Q-59 -16 -67 6L-78 32Q-84 51 -69 48L-49 19L-34 7',g(-65,-12,-47,43,'#f7cda1','#d98e6b'),'#874437',1.8)
 l('M-64 9L-53 13M-59 7L-54 10M-73 28L-64 31','#965944',1.25)
 p('M-72 31L-65 35Q-70 50 -77 44Z','#f7c7ad','#ac7660',.8);end()}
 end()
 if(n==='blow'){
 let a=Math.max(0,Math.min(1,(u-.29)/.42)),hop=sin(PI*S(.71,.96))
 at(276-139*a-32*S(.71,.96),541+210*a*a-69*hop,.77,-1.07+4.13*a+.16*hop)
 r(-37,-43,74,86,I);r(-32,-36,65,68,'#282f3a');r(-25,12,50,15,I);oval(0,-13,20,20,I);oval(0,-13,14,14,'#4c627d');oval(0,-13,10,10,'#172036');oval(-6,-17,4,4,'#92bbce');oval(25,-31,3,3,'#ff433c');end()
 }
 }
 function grab(turning){
 let q=turning?1:S(.04,.51),yank=turning?1:S(.47,.97),reveal=turning?S(.02,.91):0
 let X=356-73*yank+47*reveal,Y=352+48*yank-37*reveal+sin(6*t)*2
 let f=.05+.17*yank-.43*reveal
 at(X,Y,1,f)
 p('M-419 729L-292 266Q-244 188 -125 146L107 109Q279 144 308 251L367 728Z',g(-196,170,231,180,'#4e637a','#182433','#122032','#0d131f','#374c66'),I,7)
 l('M-280 416L-223 242L-104 154M-253 478L-211 283L-77 191M222 516L198 301L147 262','#445572',4)
 hood(0,0,1.41,reveal)
 // Cloth pulled away from the shoulders under tension.
 let hx=-136-52*yank+43*reveal,hy=71+33*q
 p('M-113 31L'+(hx-9)+' '+(hy+6)+'L-172 230L-88 228L-29 198Z','#19263a',I,3)
 l('M-114 23L'+hx+' '+hy+'L-108 199M'+hx+' '+hy+'L-62 188M'+hx+' '+hy+'L-155 210','#536580',4)
 let px=hx-166*(1-q),py=hy+159*(1-q)
 segment(-411,457,px-6,py,64,...coat,true)
 knuckle(px,py,1.75,-.51)
 end()
 }
 c.save();c.lineCap=c.lineJoin='round'
 if(n==='descend'||n==='flee'){
 let run=n==='flee'
 at(run?65-164*u:227*u-97,run?100*u:99-110*u,1.04)
 basement();stairs();rig(run)
 at(0,0,1.16);tank(-69);end()
 end()
 }else if(n==='hand'||n==='pulse'||n==='blow'){
 let a=n==='hand',b=n==='blow'
 let X=a?119+141*S():b?322:292,Y=a?641:b?454:515+16*S(),z=a?1.21+.72*S():b?1.1:1.24
 let kick=b?S(.245,.31)-S(.32,.52):0
 at(270-17*kick,420+13*kick,z,.103*kick)
 c.translate(-X,-Y);basement();lawyer();tank()
 if(a){
 let x=31+320*S(.01,.78)
 halo(x,680,308,187,'#ffe7b953')
 p('M640 177L'+(x-115)+' 659Q'+(x-25)+' 760 '+(x+92)+' 730Z',g(558,193,306,738,'#ffdfa614','#ffe2b031'),null)
 }else lean()
 end()
 if(kick)r(0,0,540,960,'rgba(205,233,254,'+.39*kick+')')
 }else{
 basement();tank(-100)
 if(n==='mask'){
 let q=S(),x=269+36*q,y=405+76*q
 at(x,y,1.93+.65*q,-.16+.22*q)
 hood(0,0,1,1);end()
 halo(170+125*q,198+102*q,228,116,'#fff7cf25')
 }else grab(n==='turn')
 }
 r(0,0,540,960,'#2860990d');end()
}



