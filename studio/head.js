// Investigator. Units are 1/400 head height, pivot at the base of the skull.
window.head = function head(c,x,y,h,view='three',opts={}){
  const side=view==='profile', three=view==='three', back=view==='back'
  const {gazeX=0,gazeY=0,blink=0,stress:s=0,tilt=0,cool=0}=opts
  const dark='#181922', ink='#251c20', brown='#61352f', warm='#f4c394', rim='#9acad3'
  const line=(d,col,w=1)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d))}
  function p(d,col,edge,w=2){const a=new Path2D(d);c.fillStyle=col;c.fill(a)
    if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(a)}return a}
  function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function grad(x,y,u,v,...colors){const g=c.createLinearGradient(x,y,u,v)
    colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
  function place(x,y,sx=1,sy=1){c.save();c.translate(x,y);c.scale(sx,sy)}
  function end(){c.restore()}
  let seed=234
  function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  place(x,y,h/400,h/400);c.translate(0,312);c.rotate(tilt);c.translate(0,-312)
  c.lineJoin='round';c.lineCap='round'
  function ear(u,v,k){
    place(u,v,k,1)
    p('M12 17 Q-13 -18 -31 0 C-46 17 -24 45 -20 63 C-15 87 12 86 14 63Z',grad(-32,2,8,70,warm,'#c07c5d','#935340'),ink,2.3)
    p('M6 32 Q-10 -10 -25 6 Q-33 14 -22 33 Q-26 11 -16 14 L-9 27 Q-22 31 -10 51 L-12 65 Q-8 55 -2 59 Q-14 43 6 32',brown)
    p('M-16 21 Q-10 29 -19 34 L-12 48 Q-14 35 -7 33Z','#ffbb85')
    line('M-26 0 Q-10 -7 0 13 M-17 66 Q-15 78 -7 76','#ffdaab',1.7)
    end()
  }
  // Eye local axis points from the inner to the outer corner.
  function eye(u,v,scale,shadow=false){
    place(u,v,scale,1)
    const lid=1-blink, top=6-(19+4*s)*lid, low=6+5*lid, b=-28-s*7
    p('M-42 -24 Q-13 -50 45 -26 L32 0 Q9 28 -25 19 L-40 -2Z',grad(0,-39,0,24,'#663736','#914e39aa','#a4694d33'))
    p('M-31 6 Q0 20 33 1 Q5 37 -16 22 L-32 12Z','#74352c51')
    p('M-29 12 Q-13 24 13 18 Q-12 27 -29 12 M19 11 L45 6 L30 10 M33 1 L46 -2 L36 2','#713c32')
    const upper=`M-30 6 Q-15 ${top-2} 5 ${top} Q21 ${top} 33 0`
    if(lid>.04){
      c.save()
      c.clip(p(upper+` Q14 ${low+3} 0 ${low} Q-17 ${low+1} -30 6Z`,grad(0,top,0,low,'#947a72',shadow?'#d5c8b6':'#fff3d9'),brown,1.5))
      const a=(Math.sign(scale)*gazeX*13)-2, z=gazeY*6
      dot(a,z,12,'#141920');dot(a,z,10,grad(a,z-8,a,z+10,'#17282e','#487373','#b5b680'))
      for(let j=0;j<15;j++){const f=j*.419
        line(`M${a+7*Math.cos(f)} ${z+7*Math.sin(f)} l${2*Math.cos(f)} ${2*Math.sin(f)}`,'#20242b99',.9)}
      dot(a,z,6.8,'#0c1118');dot(a-3.5*Math.sign(scale),z-4,2.6,'#fffdf5');dot(a+5,z+3,1,'#d7eff4')
      end()
    }
    p(upper+` L39 -4 Q21 ${top-5} 4 ${top-4} Q-16 ${top-4} -30 6Z`,ink)
    line(upper,ink,1.7)
    p(`M-31 ${top+8} Q-11 ${top-17} 25 ${top-3} Q-10 ${top-13} -31 ${top+8}`,brown)
    line(`M-21 ${top-1} Q-10 ${top-8} 6 ${top-6}`,'#ffd4a870',1.6)
    place(0,b)
    p(`M-43 ${-1+s*9} L-37 -7 Q-3 -15 14 -14 Q32 -14 47 2 L27 -4 Q7 -4 -27 ${6+s*6} L-41 ${5+s*7} L-32 -1Z`,ink)
    p('M-38 -3 Q4 -18 27 -10 Q14 -13 -3 -9 L10 -9 L-27 -1 L-15 -6Z','#57433c')
    line('M-31 2 L-40 -8 M-23 2 L-35 -10 M12 -7 Q28 -10 43 2',dark,1.3)
    end();end()
  }
  function beard(d){
    c.save();c.clip(new Path2D(d),'evenodd')
    c.fillStyle=grad(0,254,0,402,'#52414344','#2b2e3677','#20202ac9')
    c.fillRect(-160,205,320,210)
    c.beginPath()
    for(let i=0;i<1320;i++){
      const a=rnd()*280-140,b=rnd()*170+229
      c.moveTo(a,b);c.lineTo(a+(a-20)/44+1.4*rnd()-1,b+1+4*rnd())
    }
    c.strokeStyle='#231e23a3';c.lineWidth=1;c.stroke();end()
  }
  function lips(x,y,scale){
    place(x,y,scale,1)
    p('M-11 -23 Q-10 -7 -16 -5 L-5 -10 L5 -7 L9 -22Z','#8d503c80')
    p('M-47 4 Q-17 -3 -9 -7 L0 -5 L9 -7 Q22 -3 44 4 L16 9 L-14 10Z','#995f52')
    p('M-33 4 Q0 21 31 4 L6 3 L-13 3Z','#cf8c6d')
    p(`M-48 ${6+s*3} Q-39 0 -12 -1 L4 1 L15 -1 Q39 0 46 ${6+s*3} Q33 3 16 3 Q2 ${3+s*5} -14 3 Q-29 2 -48 ${6+s*3}`,ink)
    p('M-24 13 L25 13 L12 22 Q-4 18 -16 22Z','#563336ae')
    line('M-14 7 L-3 8 M1 8 L5 8','#f4bd92',1.7)
    end()
  }
  function face(){
    if(!three)ear(115,201,-.9)
    ear(three?-100:-115,201,1)
    const outline=three?
      'M-111 203 Q-141 62 -42 40 Q94 12 119 124 L123 164 L113 193 L121 222 L113 272 L106 330 L71 385 Q61 401 21 397 Q9 396 -11 382 L-83 333 Q-97 313 -100 263Z':
      'M-115 212 Q-135 35 0 38 Q135 35 115 212 L117 229 L103 319 L53 379 Q37 399 0 398 Q-37 399 -53 379 L-103 319 L-117 229Z'
    c.save();c.clip(p(outline,grad(-108,143,122,227,'#ab674c','#e6a879','#f0ba8a','#d49770','#8b5141')))
    p('M-137 239 L-85 245 L-62 279 L-39 351 L46 390 L3 415 L-119 347Z','#8f513eaa')
    p(three?'M69 77 L102 150 L82 176 L102 226 L78 264 L97 300 L70 363 L34 411 L124 366 L136 31Z':
      'M9 77 L92 147 L55 179 L105 229 L66 260 L52 295 L74 329 L18 400 L143 355 L139 39Z','#65373a75')
    p(three?'M-79 226 L-30 235 L12 229 L-42 255 L-67 249Z':'M-110 223 L-61 236 L-23 230 L-80 255 L-102 246Z','#ffdaa154')
    p('M-119 222 L-76 169 L-91 134 L-46 100 L35 108 L92 94 L128 159 L130 49 L-122 45Z','#672e2e65')
    p(three?'M-103 223 L-84 257 L-49 287 L-13 307 Q28 276 78 297 L105 271 L114 237 L121 409 L-121 413Z':'M-118 222 L-86 274 L-54 309 Q-11 281 0 297 Q22 279 54 309 L88 271 L119 227 L119 408 L-119 410Z','#774b4066')
    beard(three?'M-103 221 L-76 268 L-36 303 L-10 311 Q15 283 43 295 Q72 284 88 307 L112 254 L116 410 L-126 410Z M0 321 Q40 301 81 318 L61 347 L44 339 L17 345Z':'M-118 223 L-92 269 L-50 309 Q-26 284 0 297 Q27 284 50 309 L92 268 L119 222 L120 410 L-130 410Z M-43 321 Q-1 303 43 321 L24 346 L1 339 L-24 346Z')
    const m=three?45:0
    place(m,0,three?.81:1)
    p('M-42 126 Q6 118 47 127 Q0 122 -42 126 M-62 140 Q-24 132 -8 137 Q-28 135 -62 140 M-14 144 Q13 139 41 145 Q9 141 -14 144','#80473593')
    p('M-13 161 Q-2 174 -5 188 Q-5 176 -13 161 M5 180 Q4 163 11 160 L7 167Z','#854738')
    p('M-37 273 L-54 294 L-60 318 L-58 293Z M34 273 L54 293 L56 316 L51 297Z','#824632a6')
    p('M-22 350 Q-5 342 21 353 L9 367 L-23 361Z','#ffcf9c44')
    end()
    eye(three?87:54,205,three?.65:.93,true)
    eye(three?-14:-54,205,three?-1:-.94)
    place(m,0)
    if(three){
      p('M7 191 L13 218 L35 266 L20 278 L5 285 L-22 276 L-8 248Z','#995643')
      p('M-2 189 L7 201 L10 225 L31 264 L13 272 L-11 266Z','#e7a778')
      p('M12 212 L36 266 L19 278 L32 264Z M-20 274 Q-15 265 0 278Z',ink)
      p('M1 216 L3 256 L21 263 L-6 265Z','#ffd39c')
    }else{
      p('M7 190 L18 245 L31 269 L6 284 L-10 282 L-27 272 L-12 245 L-6 198Z','#af684e')
      p('M-6 188 L6 204 L12 255 L2 269 L-19 263Z','#f2b583')
      p('M-8 232 L0 258 L-14 263Z','#ffda9d')
      p('M-24 275 Q-18 264 -5 278Z M8 278 Q18 264 24 274Z',ink)
      line('M22 253 Q35 267 27 273',brown,1.8)
    }
    line('M-21 254 Q-35 267 -24 274 M-8 280 Q-1 285 7 282',brown,1.7)
    end()
    lips(m-2,317,three?.86:1)
    line(three?'M119 140 L120 167 L111 194 L118 220 L105 324 L72 377':'M115 135 L112 201 L114 228 L101 317 L59 366','#a7d0d8a8',6)
    end();line(outline,ink,3)
  }
  function profile(){
    const outline='M-103 274 Q-159 179 -101 89 Q-61 6 57 52 Q106 68 116 152 L119 174 L104 199 Q106 213 149 257 Q156 267 141 270 L119 275 L115 294 L125 308 L114 315 Q126 323 114 332 L106 342 L113 365 Q109 397 75 395 L30 378 L-47 335 L-73 301Z'
    c.save();c.clip(p(outline,grad(-75,168,113,218,'#73413a','#bd7858','#edb685')))
    p('M-115 84 L113 74 L111 147 L88 109 L31 116 L11 171 L31 198 L9 235 L-17 253 L7 309 L50 377 L-105 335Z','#6b343885')
    p('M0 234 L56 222 L88 238 L39 264 L16 261Z','#ffcc8d81')
    p('M104 197 L103 237 L144 259 L130 267 L93 260 L86 273 L120 283 L127 291 L162 259Z','#a76147')
    p('M109 244 L118 260 L149 263Z',warm)
    p('M95 269 Q104 260 115 271Z',ink)
    line('M88 257 Q77 271 95 277 M80 278 L65 303 M50 142 L104 136 M74 154 L106 150',brown,1.35)
    beard('M-88 202 L-23 211 L-12 264 L44 303 L70 307 L105 285 L126 287 L129 309 L79 319 L92 335 L124 334 L122 405 L-84 398Z')
    p('M66 315 L114 300 L126 307 L112 316 L124 323 L86 325Z','#a25748')
    p('M62 317 L91 310 L121 310 L112 316 L92 313Z M86 330 L119 329 L103 342Z',ink)
    line('M108 321 L117 322',warm,2)
    eye(76,205,-.75)
    line('M110 119 L116 174 L101 198 Q111 222 150 259 M108 348 L110 368 L104 381',rim,5)
    end();line(outline,ink,3)
  }
  function hair(){
    const base=back?'M-125 218 C-149 110 -111 14 0 13 Q143 13 121 229 L89 321 L80 311 L71 333 L59 326 L45 338 Q-8 326 -63 340 L-70 323 L-82 332 L-92 311 L-104 319Z':
    side?'M-104 300 C-120 260 -153 198 -139 130 Q-132 59 -68 42 Q-38 6 36 5 Q22 8 9 20 Q89 -5 125 36 L106 33 Q140 61 107 104 Q47 83 16 133 L25 156 L-5 192 L-10 236 L-30 229 L-51 203 L-80 221 L-88 267 L-99 256Z':
    three?'M-109 227 Q-137 172 -125 105 Q-113 55 -74 53 Q-44 6 40 3 L13 17 Q107 -5 132 47 L116 41 Q139 90 102 128 L88 91 Q57 100 27 90 Q-25 74 -55 114 L-61 102 L-84 137 L-76 168 L-93 197 L-90 237 L-103 229Z':
    'M-117 219 Q-141 164 -119 94 Q-106 51 -73 53 Q-61 20 17 4 L-4 16 Q73 -2 99 34 L83 30 Q147 57 117 218 L102 232 L99 181 L88 152 L94 123 L64 88 Q24 81 -9 99 Q-36 87 -64 97 L-91 133 L-85 161 L-100 179 L-104 232Z'
    c.save();c.clip(p(base,grad(-39,-5,6,219,'#493938','#221f26','#101620')))
    if(back){
      for(let j=-11;j<=11;j++){
        const u=j*12
        p(`M0 54 Q${u*1.3} 137 ${u} 343 Q${u-7} 136 0 54`,j%2?'#54616b80':'#131921')
        line(`M0 70 Q${u*1.36} 143 ${u+6} 301`,'#8e877a4d',1.4)
      }
    }else{
      place(side?10:three?4:-18,0)
      p('M-92 99 Q-5 -31 116 44 Q67 15 17 49 L34 35 L-18 64 L-10 52 Q-49 65 -92 99','#63534b')
      p('M-80 98 Q-8 34 73 39 Q7 41 -14 69 Q20 45 68 49 Q7 57 -36 89 L-20 71Z','#10131b')
      p('M-120 125 Q-107 63 -63 66 L-87 75 L-75 73Z','#6b6056')
      for(let i=0;i<23;i++){
        const d=i*3
        line(`M${-84+d*.72} ${81+d*.41} Q${15-d*.34} ${-26+d*1.65} ${130-d*.45} ${39+d*.91}`,['#101520','#96877988','#181922','#7e665985'][i%4],.9+rnd()*1.5)
      }
      end()
    }
    const silver='M-83 123 Q-98 153 -139 161 Q-111 159 -102 151 L-135 178 L-111 171 L-126 207 L-101 190 L-103 238 L-82 248Z'
    function temple(x,k){
      place(x,0,k,1)
      p(silver,grad(-120,137,-96,226,'#505056','#ada598','#485160'))
      for(let j=0;j<15;j++){
        line(`M-84 ${112+j*5} Q-92 ${144+j*4} -139 ${155+j*7}`,j%3?'#191e279e':'#eadcbaab',1+rnd())
      }
      end()
    }
    temple(side?60:three?10:0,1)
    if(!side&&!three)temple(0,-1)
    line(base,'#80b3c999',7)
    end();line(base,'#131826',3)
    if(!back){
      place(side?50:three?30:0,0)
      p('M19 72 Q-34 86 -52 118 Q-44 91 -26 84 Q-68 100 -72 133 Q-76 81 19 72',dark)
      line('M-68 123 Q-64 97 -21 86','#72594b',1.3)
      end()
    }
  }
  if(side)profile()
  else if(!back)face()
  else {ear(-109,198,.82);ear(109,198,-.82)}
  hair()
  if(side)ear(-39,201,1.15)
  if(cool){
    // A translucent fill clipped to the head, preserving the transparent surround.
    const shape=side?'M-100 162 L15 61 L109 130 L104 198 L150 262 L118 274 L115 330 L106 344 L110 370 L90 392 L72 392 L-51 330 L-100 263Z':'M-111 133 L0 51 L111 133 L103 311 L43 387 L0 368 L-91 313Z'
    if(!back){c.globalAlpha*=cool*.34;p(shape,'#245384')}
  }
  end()
}
