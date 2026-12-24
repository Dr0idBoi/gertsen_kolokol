// Fine foreground details and light on a half-size pixel grid.
export function details(c,year,t){
 c.setTransform(1,0,0,1,0,0)
 let seed=Number(year)
 const rnd=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
 const dark='#211d22',cream='#ffe8b7',rust='#a3402e',brass='#e1aa67'
 function p(x,y,w,h,color=dark){
  c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)
 }
 function line(x,y,x1,y1,color=dark){
  const n=Math.max(Math.abs(x1-x),Math.abs(y1-y),1)
  for(let i=0;i<=n;i++)p(x+(x1-x)*i/n,y+(y1-y)*i/n,1,1,color)
 }
 function glow(x,y,r,color){
  const grad=c.createRadialGradient(x,y,0,x,y,r)
  grad.addColorStop(0,color);grad.addColorStop(1,'#ffb57000')
  p(x-r,y-r,2*r,2*r,grad)
 }
 function type(x,y,text,color,size=8){
  c.fillStyle=color;c.font='bold '+size+'px "IBM Plex Mono", monospace';c.fillText(text,x,y)
 }
 function brick(x,y,w,h){
  for(let j=0;j<h-4;j+=5){
   for(let i=0;i<w-14;i+=13){
    const l=x+i+(j%2)*5
    p(l,y+j,11,1,'#20172439');p(l,y+j,1,5,'#20172430')
    p(l+1,y+j+1,rnd(10),1,'#ffe3bd29')
   }
  }
 }
 function leaves(x,y,n){
  for(let i=0;i<n;i++){
   const k=x+rnd(58),l=y+rnd(40)
   p(k,l,3+rnd(7),2,['#37392b','#5b6040','#787749','#252d24'][rnd(4)])
   p(k,l-1,2,1,'#a7a05f')
  }
 }
 function folded(x,y,w,h){
  p(x,y,w,h,cream)
  p(x,y,w,1,brass);p(x+2,y+2,w-4,2,dark)
  for(let j=6;j<h-2;j+=3){
   p(x+2,y+j,Math.floor(w/2)-3,1,'#6d5645')
   p(x+w/2+1,y+j,Math.floor(w/2)-4,1,'#685243')
  }
  p(x+3,y+6,Math.floor(w/2)-5,6,rnd(2)?rust:'#8c7c63')
 }
 if(year==='1853'){
  for(let j=0;j<75;j++){
   const x=rnd(135),y=rnd(144)
   if(x>30&&x<130&&y>45&&y<120)p(x,y,1,3,'#fff6bb75')
  }
  for(const x of [214,361]){
   for(let j=0;j<40;j++)p(x+rnd(10),rnd(152),1,3+rnd(15),'#ffbd6238')
   for(const y of [37,126,150]){
    p(x-3,y-3,18,6,dark);p(x-3,y-3,17,1,'#9b7955')
    p(x+3,y-1,3,3,'#b4844e');p(x+3,y-1,2,1,cream)
   }
  }
  for(let j=0;j<26;j++)p(249+rnd(84),129,1+rnd(4),1,dark)
  for(let j=0;j<54;j++)p(205+rnd(156),31+rnd(12),rnd(15),1,'#f3bf6536')
  for(let j=0;j<6;j++)line(283,55+j*6,304,51+j*6,'#ebaf69')
  p(269,33,49,13,dark);type(277,43,'LONDON',brass,9)
  folded(109,141,68,31)
  glow(438,101,50+Math.floor(6*Math.sin(t*.8)),'#ff982384')
  glow(101,48,107,'#ffc46063')
  for(let i=0;i<42;i++)p((i*93+t*.25)%480,(i*43-t*.3%160+160)%160,1,1,'#ffdf926e')
 }else if(year==='1855'){
  for(let x=4;x<354;x+=16){
   if(x>=122&&x<=185)continue
   p(x,110,8,1,brass);p(x+4,101,1,23,brass)
   p(x-1,97,11,2,'#ede2c2');p(x-1,126,11,2,'#967348')
  }
  for(let x=135;x<=171;x+=6)line(x,81,151,53,'#90886e')
  for(let i=0;i<9;i++)p(131+i*5,82,3,2,'#685344')
  type(372,62,'ВѢДОМОСТИ',cream,12)
  for(let x=368;x<460;x+=34)for(let y of [94,138])folded(x,y,28,36)
  for(let x of [44,290]){
   glow(x,83,42,'#ffba5899');p(x-6,74,2,14,cream)
   for(let k=0;k<4;k++)p(x-3,110+k*8,6,2,'#81634d')
  }
  // Frozen branches across the edge of the embankment.
  for(let i=0;i<8;i++){
   const x=8+rnd(60),y=14+rnd(65)
   line(0,116,x,y,'#504c49')
   for(let j=0;j<4;j++)line(x,y,x-13+rnd(29),y-rnd(21),'#58514d')
  }
  for(let i=0;i<115;i++){
   const x=(rnd(480)+t*.65)%480,y=(rnd(192)+t*(.9+i%3*.55))%192
   p(x,y,1+i%2,1+i%2,'#fffef2c0')
  }
 }else if(year==='1858'){
  for(let x of [226,282,338]){
   for(let j=0;j<5;j++){p(x,52+j*7,20,1,'#45211e85');p(x+4+j%2*8,52+j*7,1,6,'#45211e53')}
   p(x,46,2,46,'#ffce7545')
   for(let j=0;j<60;j++){
    const a=(j*3+t)%142
    p(x+6+a,37-Math.sqrt(a)*3+rnd(8),rnd(14),1+rnd(3),'#2d232835')
   }
  }
  for(let x=120;x<480;x+=66){
   brick(x,124,64,5)
   for(let j=0;j<6;j++){p(x+6+j*10,136,6,1);p(x+8+j*10,128,1,16)}
  }
  const x=2*(454-(t+354)%454)
  p(x+8,137,94,1,brass)
  for(let i=0;i<4;i++){p(x+36+i*16,136,3,19);p(x+37+i*16,137,1,15,'#655046')}
  p(x+118,138,29,13,rust);type(x+122,148,'№ 22',cream)
  for(let j=0;j<7;j++){
   const l=x+16+j*24
   for(let i=0;i<4;i++)line(l,166,l+Math.cos(i*Math.PI/2-t*.5)*7,166+Math.sin(i*Math.PI/2-t*.5)*7,'#94704b')
   p(l-1,164,3,3,brass)
  }
  if(x>0)for(let i=0;i<60;i++)p(x-i,143-i*.22,1,2+i*.45,'#ffd56d29')
  glow(x+4,144,26,'#ffbc486d')
  for(let j=0;j<38;j++)p((j*13+t)%480,190-(j*41+t*.6)%78,2,1,'#f89d4896')
 }else if(year==='1857'){
  for(let x of [4,114,366,456])for(let i=0;i<9;i++){
   line(x+6,12*i,x+11,12*i+6,'#d7ad7242');line(x+11,12*i+6,x+6,12*i+12,'#d7ad7242')
   line(x+6,12*i,x+1,12*i+6,'#d7ad7242');line(x+1,12*i+6,x+6,12*i+12,'#d7ad7242')
  }
  for(let j=0;j<34;j++)p(277+rnd(77),rnd(55),1,1,'#ede9bc')
  type(203,57,'КОЛОКОЛЪ',dark,21)
  type(232,64,'VIVOS VOCO',rust,7)
  p(269,77,46,6,dark)
  for(let j=0;j<28;j++)p(200+rnd(112),83+rnd(76),2,2,cream)
  glow(56,52,105,'#ffb02c56')
  glow(323,38,38,'#b1daff35')
  for(let i=0;i<24;i++)p(24+(i*19+t/4)%114,64+(i*23+t/3)%80,1,1,'#ffe8b799')
 }else if(year==='1859'){
  type(192,45,'ПОДЪ СУДЪ!',dark,21)
  type(193,66,'ПРИБАВЛЕНИЕ К КОЛОКОЛУ',dark,9)
  for(let j=0;j<42;j++)p(182+rnd(133),70+rnd(87),3,3,cream)
  glow(370,16,112+Math.round(6*Math.cos(t)),'#ffb64b95')
  for(let j=0;j<24;j++)p((17*j+t/4)%480,192-(t*.4+31*j)%192,2,1,'#fad89380')
 }else{
  for(let x of [26,428])glow(x,83,38,'#ffba5899')
  glow(314,52,72,'#ffb14954')
  for(let x of [102,122,390]){brick(x,83,16,32);p(x+1,67,13,2,brass)}
  folded(232,142,69,44)
  p(235,143,64,12,cream)
  type(238,153,'КОЛОКОЛЪ',dark,11)
 }
 const vignette=c.createRadialGradient(232,87,64,232,87,270)
 vignette.addColorStop(0,'#1b142000');vignette.addColorStop(1,'#110e1b5b')
 p(0,0,480,192,vignette)
}
