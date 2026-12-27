// Front pose of the gallery guard. lift controls reach (0–.4) then removal (.4–1).
window.guard=function(c,t,lift=0,stress=0){
 const ink='#131a23',brown='#532e2d',light='#f9c68e',gold='#edbd66',cool='#83b7c3'
 const {cos,sin,PI}=Math
 const g=(x,y,u,v,...colors)=>{const a=c.createLinearGradient(x,y,u,v);colors.forEach((col,i)=>a.addColorStop(i/(colors.length-1),col));return a}
 function p(d,f,s,w=2){let a=new Path2D(d);if(f){c.fillStyle=f;c.fill(a)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(a)}return a}
 function l(d,s,w=1){p(d,null,s,w)}
 function e(x,y,w,h,f,s,d=1){c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=d;c.stroke()}}
 function at(x,y,r=0,sx=1,sy=1){c.save();c.translate(x,y);c.rotate(r);c.scale(sx,sy)}
 const end=()=>c.restore(),sat=x=>Math.min(1,Math.max(0,x)),sm=x=>sat(x)**2*(3-2*sat(x))
 const reach=sm(lift/.4),up=sm((lift-.4)/.6),breath=2.2*sin(t*3.8)
 const lean=3.3*sin(t*3)-6*up,bob=breath+1.9*sin(5*t)+4*up
 const capX=lean+67*up**2,capY=bob-180*up,tilt=.025*sin(t*3)+up*.195
 const blink=Math.max(0,1-Math.abs((t+.45)%2.27-1.12)*12)
 const look=-4.7+8*sm((sin(t*4.6)-.63)*6)+2*up
 function stud(x,y,r){
 e(x,y,r,r,g(x,y-r,x,y+r,'#ffed9e','#ba8444','#725335'),ink,1.7)
 e(x,y,r*.59,r*.59,'#edbc6433','#815937');l('M'+(x-r*.7)+' '+y+'q1 '+(-r*.77)+' '+r*.8+' '+(-r*.66),'#fff2aa',1.2)
 }
 at(270,300);c.lineJoin=c.lineCap='round'
 // Tailored tunic, brass insignia, shoulder tabs.
 at(0,breath)
 p('M-252 563L-236 406Q-229 344 -208 306L-93 257L-60 228H62L97 258L208 305Q238 325 245 405L257 561Z',g(-238,350,229,416,'#416368','#264850','#193440','#182432'),ink,3)
 p('M-157 343L-138 379L-156 501L-110 561H-250L-209 449L-235 459L-218 426L-234 432L-184 397L-215 402Z M166 352L146 454L190 405L172 525L232 500L203 462L239 475Z','#0b192672')
 p('M-60 203L-64 267L0 328L67 263L60 199Z','#804838',ink)
 p('M-67 210L65 210L60 240L28 273L-15 286L-66 249Z','#45222b')
 p('M-77 261L0 442L77 262L2 302Z',g(-71,266,47,350,'#e7d7ba','#bdb9aa','#7c8b95'),ink)
 p('M-20 304L-9 325L-23 412L-2 458L19 406L9 326L20 304L0 291Z','#18222e',ink)
 p('M-8 330L8 326L-13 364Z M-16 305L9 304L-5 317Z','#39444d')
 for(let side of [-1,1]){
 at(0,0,0,side)
 p('M0 296L41 331L82 265L67 239Z',side>0?'#a3a8a7':'#e8dfc9',ink)
 p('M73 245L142 282L107 307L140 320L-5 477Z',side<0?'#375761':'#203d49',ink)
 l('M75 251L134 282L99 307L132 322L9 454','#799092',1.35)
 p('M119 277L201 298L221 320L193 327L113 291Z','#13232f',ink)
 l('M127 283L199 303L209 314L194 322L125 291',gold,1.8)
 l('M174 296L161 308M183 299L170 312','#c09c5f',5)
 stud(125,288,5)
 p('M48 417L158 404L160 494L104 518L54 500Z','#203f49',ink,1.5)
 p('M44 412L155 401L160 428L104 447L46 437Z','#33535a',ink,1.5)
 l('M48 415L152 405','#67898a',1.3)
 stud(103,431,6)
 end()
 }
 p('M-10 478L-5 562H26L26 435Z','#142b37',ink,1.5);stud(9,484,9);stud(10,538,9)
 at(-103,381,-.045)
 p('M-54 -12H54V12H-54Z','#111e27','#b29154')
 c.textAlign='center';c.font='bold 15px Arial';c.fillStyle='#ffe6a6';c.fillText('ОХРАНА',0,5,93);end()
 l('M-232 386Q-226 338 -210 314L-187 304','#e4b571',3)
 l('M184 295L206 303Q231 327 236 356',cool,3)
 end()
 at(lean,bob)
 // Heavy, rounded face with a receding hairline.
 for(let s of [-1,1]){
 at(94*s,102,0,s)
 p('M-5 13Q9 -16 24 -6Q37 3 24 31L14 55Q6 65 -4 58Z',g(4,0,21,47,'#efaf7f','#955041'),ink)
 p('M2 32Q9 -7 21 2Q28 7 20 22L19 8Q11 8 10 18Q25 24 9 42L11 32Z',brown)
 l('M4 52Q11 58 14 50',light,1.5);end()
 }
 p('M-96 109C-108 31 -76 0 0 0Q103 -1 97 93L94 118Q103 157 95 188L74 219Q49 249 19 253L-19 253Q-56 249 -84 211Q-109 186 -95 127Z',g(-100,103,100,132,'#bd7452','#efb47f','#d79567','#995744'),ink,2.6)
 p('M-55 29Q-22 1 24 14L53 27L22 24L28 29L-32 27L-73 57Z','#ffda9f90')
 p('M59 16Q104 38 93 116L98 158L84 188L48 233L14 246L-26 247L-74 218L-94 188L-62 212L-11 223L32 215L70 184L47 147L70 127L70 94L52 77L72 72Z','#652f2f64')
 p('M-82 124L-92 159L-71 182L-49 145Z M-72 69L-52 57L-7 62L-50 62Z','#ffd095')
 p('M-39 204L-20 222L18 223L37 210L20 236L-16 237Z','#995844')
 l('M-37 212Q-20 221 13 217M-27 226Q-6 232 13 228','#754234',1.3)
 for(let i=0;i<3;i++){
 at(0,46+i*11)
 l('M-52 0 Q-25 -6 -2 -3 T47 -2','#86463399',1.3)
 l('M-45 1 Q-18 -3 1 -1','#ffe3b38a',1.3)
 end()
 }
 for(let s of [-1,1]){
 at(0,0,0,s)
 p('M76 42L67 68L83 91L84 139L93 128L98 71L94 40Z','#474043',ink)
 l('M77 58L89 86L89 119M86 61L94 88M81 81L86 99','#adada3',2)
 l('M78 55Q86 75 95 79',cool,1.4)
 end()
 }
 c.save();c.globalAlpha=.46*(1-up)
 p('M-93 54Q0 61 96 45L86 95L24 88L-68 98L-94 88Z','#45252c');end()
 for(let s of [-1,1]){
 at(42*s,111,0,s)
 let lid=1-blink,h=lid*(13+stress*4)
 p('M-31 -10Q-23 -30 30 -19L43 -2L24 17Q3 29 -21 13Z','#78443583')
 p('M-23 5Q0 14 27 5Q9 26 -15 19Z','#895041')
 l('M-23 14Q-7 29 17 19M27 5L40 3M24 9L38 14','#753e34',1.25)
 l('M-20 13Q-1 23 18 14','#f8b878',1.6)
 at(0,4,0,1,Math.max(.01,lid))
 let top='M-25 1Q-3 '+(-h*1.65)+' 25 0'
 c.save();c.clip(p(top+'Q7 13 -11 8Z',g(0,-11,0,11,'#9f7d6b','#fff1d6'),brown,1.3))
 let x=look*s-1.7,y=-.8-4*up
 e(x,y,10,10,'#211d1d');e(x,y,8.6,8.6,g(0,-7,0,8,'#392f26','#988455'));e(x,y,5.6,5.6,ink)
 e(x-3*s,y-3,2,2,'#fffef2');e(x+3*s,y+3,1,1,'#e4cf95');end()
 l(top,ink,2.8);end()
 l('M-20 -4Q-4 -23 27 -8','#774136',1.2)
 at(0,-21-stress*6+sin(t*4+s)*1.4,.18*stress)
 p('M-33 4L-29 -5L-30 -9L-23 -7L-21 -12Q7 -13 23 -6L38 7L22 2L26 6Q9 0 -33 4Z','#393037',ink,1.5)
 l('M-27 -4L-10 -7L-16 -4Q7 -10 22 -1M-23 0L2 -4','#aa9281',1.4);end()
 p('M-15 44Q18 50 23 88L10 68Z','#743a344f')
 l('M-12 45Q13 54 18 78','#824034',1.4)
 end()
 }
 l('M-5 80L-2 94M8 78L4 88','#8b4d3d',1.2)
 const gap=1+stress*3+Math.max(0,sin(t*14))*3*(1-up)
 p('M-26 192Q-2 181 28 192Q2 '+(191+gap*1.8)+' -26 192','#46232b',brown)
 l('M-16 202Q0 206 16 202','#eca378',2)
 for(let s of [-1,1]){
 at(0,0,0,s)
 p('M0 158C30 150 52 171 54 202L46 195L47 203L34 193L37 197Q23 185 0 184Z',g(0,157,0,201,'#332526','#69514a','#392d2c'),ink,1.4)
 for(let j=0;j<6;j++)l('M'+(j*4+2)+' '+(169-j)+'q'+(15+j)+' 4 28 '+(18+j*2),j%2?'#ab9380':'#392a2c',1.4)
 end()
 }
 p('M-10 100L-17 140Q-32 144 -28 157L-9 163Q-2 170 12 163L28 158Q32 144 16 141L11 115L10 146L17 152L-12 155Z','#b16650')
 p('M-12 102L-17 143L-11 153L8 153L12 142L8 110Z','#edac76')
 p('M-10 113L-12 142L-5 148L4 145L-4 141Z','#ffce94')
 l('M-19 140Q-31 145 -27 155M23 143Q31 149 26 157M-12 163Q0 170 11 163',brown,1.6)
 p('M-22 157Q-20 149 -10 160ZM12 160Q20 151 23 157Z',brown)
 l('M94 137Q101 167 91 191L73 217','#e8d9be80',2)
 end()
 // The brim and hand share a rotating contact point.
 at(capX,capY,tilt)
 p('M-96 29L-137 -21Q-152 -42 -130 -57Q-55 -103 40 -87Q114 -78 138 -43Q149 -25 99 25L85 46L-86 45Z',g(-118,-75,120,-5,'#5c8583','#315661','#152832'),ink,3)
 p('M-136 -28Q-124 -61 -28 -77L-77 -55L-71 -61L-111 -40L-112 -6Z','#90b3a638')
 p('M-133 -13L-91 -23L-53 0L-23 5L49 1L123 -33L99 21L-95 25Z','#152a36')
 l('M-134 -50Q-72 -95 17 -88Q115 -82 137 -43',gold,2)
 p('M-102 7Q-11 -13 103 5L99 54Q0 71 -99 55Z',g(-101,0,102,0,'#2d3943','#0c1723','#253741'),ink,2)
 p('M-95 45Q-2 23 97 43L74 70Q2 76 -75 69Z',g(0,37,0,75,'#4e5b66','#182431','#080f18'),ink,2.5)
 l('M-84 49Q5 35 74 47M-79 54L-33 52','#919da166',2)
 l('M-93 38Q0 16 93 38',gold,5);l('M-92 36Q0 13 93 36','#ffe2a7',1)
 stud(-94,38,7);stud(94,38,7)
 p('M-21 -31L0 -38L21 -31L19 -9Q16 4 0 13Q-18 4 -19 -9Z',g(-14,-38,13,7,'#fff2ac','#b4803c','#f7d781'),ink,2)
 p('M-16 -27L0 -32L16 -27L13 -8L0 6L-14 -8Z','#263743')
 p('M-12 -18L0 -27L12 -18ZM-9 -15H-6V-6H-9ZM-2 -15H2V-6H-2ZM6 -15H9V-6H6ZM-11 -5H11V-3H-11Z',gold)
 end()
 const gripX=capX+76*cos(tilt)-57*sin(tilt),gripY=capY+76*sin(tilt)+57*cos(tilt)
 const x=149+(gripX-149)*reach+74*sin(reach*PI),y=649+(gripY-649)*reach
 const a=tilt*reach+1.1*(1-reach)
 const wx=x+58*cos(a)-46*sin(a),wy=y+58*sin(a)+46*cos(a)
 const ex=228+56*reach+34*up,ey=480-147*reach-184*up
 function segment(x0,y0,x1,y1,w,r,fore){
 let h=Math.hypot(x1-x0,y1-y0)
 at(x0,y0,Math.atan2(y1-y0,x1-x0)-PI/2)
 p('M'+(-w)+' 0Q0 '+(-w*1.75)+' '+w+' 0L'+(r+3)+' '+(h*.57)+'l-4 8 4 6L'+r+' '+h+'Q0 '+(h+8)+' '+(-r)+' '+h+'L'+(-r-3)+' '+(h*.72)+'l4 -9 -4 -6Z',g(-w,0,w,0,'#11222e','#284856','#375859'),ink,2.6)
 at(0,h)
 p('M-28 -72L14 -38L-13 -47L9 -26L-31 -39Z','#101e2d')
 l('M-30 -24L18 -16M-24 -68L4 -48','#527179',1.5)
 if(fore){
 p('M-31 -7L31 -7L27 14H-28Z','#b5b7ae',ink)
 p('M-38 -39L37 -39L34 4L-33 4Z','#213845',ink)
 l('M-36 -33H35',gold,2)
 stud(-21,-13,5)
 }
 end();end()
 }
 segment(191,345+breath,ex,ey,51,49,false)
 segment(ex,ey,wx,wy,48,34,true)
 at(x,y,a)
 p('M45 51L19 18L3 17Q-8 14 -7 6L-3 0L19 -24Q26 -31 38 -25L60 -15Q68 -10 73 9L81 39L71 52Z',g(42,-24,51,52,'#eca36d','#ce855e','#804034'),ink,2)
 p('M25 12L44 20L54 34L74 37L72 49L46 43Z','#8d483a')
 for(let i=3;i>=0;i--){
 at(i*10,i*5,-.06,1-i*.046,1)
 p('M32 -23Q27 -32 18 -25L-3 -10Q-10 -5 -8 1L-4 10Q1 14 6 9L8 0L22 -6',g(-10,-16,11,13,'#ffd298','#d78c61','#a76047'),brown,1.45)
 p('M-5 3Q-4 -1 4 -2L4 6Q2 10 -3 8Z','#efb88f','#995949',.9)
 l('M-3 -9L5 -8M9 -17L15 -12','#975341',1)
 end()
 }
 l('M54 2L64 14L69 29',light,1.3);end()
 end()
}
