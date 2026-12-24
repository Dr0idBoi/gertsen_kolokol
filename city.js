// Draw at the resolution of the pixel grid.
export function city(canvas,phase=0){
const c=canvas.getContext('2d')
let seed=91
const random=()=> (seed=seed*16807%2147483647)/2147483647
const rand=n=>Math.floor(random()*n)
const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)}
const ink='#242325', black='#19191b',red='#b63728'
function line(x,y,X,Y,color,w=1){
 const n=Math.max(Math.abs(X-x),Math.abs(Y-y))
 for(let i=0;i<=n;i++)box(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,color)
}
function cable(x,y,X,Y,sag,color=black){
 for(let i=x;i<X;i++){let t=(i-x)/(X-x);box(i,y+(Y-y)*t+4*t*(1-t)*sag,1,1,color)}
}
box(0,0,540,290,'#dec8a4')
const sky=c.createLinearGradient(0,0,0,195)
sky.addColorStop(0,'#baab95');sky.addColorStop(.52,'#e6c6a0');sky.addColorStop(1,'#edc290')
box(0,0,540,200,sky)
for(let i=0;i<64;i++){
 let x=rand(540),y=rand(162),w=rand(65)
 for(let j=0;j<7;j++)box(x+rand(40),y+rand(7),rand(w)+6,rand(3)+1,'#fff0c848')
}
for(let j=0;j<20;j++){
 const rad=42+j*3
 for(let y=-rad;y<=rad;y+=2){
  let dx=Math.round(Math.sqrt(rad*rad-y*y))
  box(324-dx,99+y,dx*2,2,'#ffde9805')
 }
}
for(let y=-34;y<=34;y++){
 let dx=Math.round(Math.sqrt(1156-y*y))
 box(324-dx,99+y,dx*2,1,'#fff1bf')
}
for(let i=0;i<32;i++)box(280+rand(85),110+rand(40),rand(55),1,'#d7bd99')
function town(y,col,shade,lit){
 for(let x=0;x<540;){
 let w=9+rand(25),t=y-rand(35)
 box(x,t,w,290-t,col);box(x,t,w,2,shade);box(x+2,t-4,rand(w-4),5,col)
 if(rand(3)==0){box(x+5,t-15,1,16,shade);box(x+2,t-11,7,1,shade)}
 for(let j=t+5;j<287;j+=6)for(let k=x+2;k<x+w-2;k+=4)if(rand(4))box(k,j,2,3,rand(8)?shade:lit)
 x+=w
 }
}
town(204,'#bdab90','#b39f85','#cfb99a')
function stack(x,y,w,col){
 box(x,y,w,225-y,col);box(x-1,y,w+2,2,col)
 for(let i=0;i<3;i++)box(x,y+4+i*8,w,4,'#c7af91')
 for(let i=0;i<65;i++)box(x-2-i*.78,y-4-Math.sqrt(i)*3-rand(7),rand(17)+4,rand(6)+2,'#b7a48a')
}
stack(305,149,7,'#8e8171');stack(322,135,9,'#8e8171');stack(510,116,8,'#887b6c')
town(228,'#84796a','#70685e','#bcaa8c')
function block(x,y,w,h,side){
 box(x,y,w,h,'#736b5e');box(x+w-side,y,side,h,'#393735')
 box(x-2,y-2,w+4,4,ink);box(x-2,y-3,w-side,1,'#a49478')
 box(x,y+2,w,3,'#48443f')
 for(let i=x+3;i<x+w-side-2;i+=8){
 box(i,y+7,5,h-7,'#4e4b46');box(i-1,y+7,1,h-7,'#948670')
 for(let j=y+9;j<y+h-2;j+=9)box(i+1,j,3,6,rand(14)?ink:'#cead76')
 }
 for(let i=x+1;i<x+w-side-2;i+=8){
 box(i,y+6,1,h-6,'#e9b47064')
 for(let j=y+9;j<y+h-2;j+=9){box(i+3,j+2,3,1,'#271b1996');box(i+2,j+6,5,1,'#b397681e')}
}
box(x,y,1,h,'#ebbc80')
box(x+w-side-1,y,1,h,'#272022')
for(let i=x+w-side+3;i<x+w-2;i+=6)box(i,y+7,3,h-7,ink)
}
function flag(x,y){
 box(x,y,1,35,ink)
 for(let i=1;i<33;i++){
 let f=Math.round(Math.sin(i/5+phase)*2+i*.13)
 box(x+i,y+f,1,14-rand(i>27?6:1),i>12&&i<20?'#902b22':red)
 }
}
flag(409,9)
block(393,44,43,60,14)
block(376,67,77,145,22)
block(351,110,128,150,29)
block(337,169,159,120,33)
for(let [x,y,w] of [[393,40,43],[352,106,22],[455,106,24],[480,165,14]]){
 box(x,y-2,w,1,ink)
 for(let j=0;j<w;j+=5)box(x+j,y-2,1,5,ink)
}
for(let [x,y,h] of [[386,63,29],[447,63,42],[466,106,24]]){
 line(x,y,x,y-h,ink);line(x-6,y,x,y-h+5,ink);line(x+6,y,x,y-h+5,ink)
 for(let j=6;j<h;j+=5)box(x-3,y-j,7,1,ink)
 box(x-1,y-h-2,3,2,'#ba3222')
}
for(let x of [362,431]){
 box(x-2,115,19,51,ink);box(x,115,15,45,red)
 for(let i=0;i<8;i++)box(x+i,160,15-i*2,8-i,'#922b23')
 box(x+3,115,2,44,'#c74630')
}
box(382,72,44,121,ink);box(384,73,40,116,'#822b24');box(385,73,36,116,red)
for(let i=0;i<20;i++)box(384+i,189,40-i*2,20-i,red)
for(let i=0;i<100;i++)box(385+rand(37),73+rand(117),1,rand(14),'#aa3326')
for(let x of [385,389,418,421]){
 box(x,74,1,114,x<400?'#f68d4c85':'#761822')
}
for(let j=0;j<9;j++){
 box(387+j*2,185+j,2,1,'#e5834b')
 box(419-j*2,185+j,2,1,'#e5834b')
}
for(let i=-1;i<=1;i++)box(402+i*5,143,2,23-Math.abs(i)*7,'#822622')
box(380,71,48,3,black)
// A brass bell on the press banner.
box(400,87,8,7,ink);box(402,89,4,4,red)
for(let j=0;j<20;j++){
 const w=j<3?5+j*2:j<15?10+Math.floor(j/6):12+Math.floor((j-15)*.7)
 box(404-w,93+j,2*w,1,ink)
 if(j>2&&j<16)box(406-w,93+j,2,1,'#c7442d')
}
box(388,114,32,3,ink);box(400,118,8,3,ink);box(402,121,4,1,ink)
for(let i=-1;i<=1;i++)line(403+i*6,125,403+i*10,132,ink,2)
for(let i=0;i<7;i++){
 let x=285+rand(66)+Math.round(Math.sin(phase/2)*5),y=25+rand(47)
 const dy=Math.round(2*Math.cos(phase+i));line(x,y,x+3,y+dy,ink);line(x+3,y+dy,x+6,y-1,ink)
}
town(262,'#474540','#343332','#d8b27b')
function pole(x,y){
 box(x,y,5,290-y,black)
 for(let j of [6,15]){box(x-11,y+j,27,2,black);for(let i of [-9,-3,6,12])box(x+i,y+j-3,2,4,black)}
}
pole(495,81);pole(290,190);pole(22,203)
for(let [x,y,X,Y,d] of [[-5,199,22,208,3],[22,208,290,195,24],[290,195,495,86,52],[495,86,550,99,10]]){
 cable(x,y,X,Y,d);cable(x,y+9,X,Y+9,d+4);cable(x-9,y,X-9,Y,d-4)
}
for(let x=0;x<540;x+=30){
 let y=255+rand(16)
 box(x,y,31,40,black);box(x-1,y-2,33,3,black)
 for(let j=0;j<5;j++)box(x+3+j*5,y+5,3,5,rand(6)?'#343130':'#b38b58')
}
// Fence and barbed wire
for(let x=0;x<540;x+=31){
 box(x,244,2,46,black);line(x,245,x-5,237,black,2)
}
for(let y of [239,244,250]){box(0,y,540,1,black);for(let x=0;x<540;x+=9)line(x,y-1,x+2,y+1,black)}
// Side-lit posters and an illuminated newspaper kiosk.
for(let [x,w] of [[46,21],[70,16],[88,15],[228,19],[250,13]]){
 box(x-1,252,w+2,28,ink);box(x,253,w,24,'#7c715d')
 box(x+2,255,w-4,4,x===70?red:ink)
 for(let i=0;i<6;i++)box(x+2,261+i*2,w-5-i%3,1,'#463c34')
}
for(let j=0;j<3;j++){
 box(348+j*3,229-j*3,95-j*6,5,black)
}
box(352,233,86,52,black);box(355,234,80,2,'#815c3b')
box(355,238,80,25,'#a56b3d')
for(let i=0;i<7;i++){
 const x=357+i*11
 box(x,238,10,24,'#f1bc72')
 box(x+1,242,8,2,i%3?ink:'#922b23')
 for(let j=0;j<6;j++)box(x+1,246+j*2,6+j%2,1,'#9b6239')
 box(x,238,10,2,'#ffe9a6')
}
box(350,263,91,2,'#604536')
box(367,221,56,11,ink)
const glyph={П:[31,17,17,17,17,17,17],Р:[30,17,17,30,16,16,16],Е:[31,16,16,30,16,16,31],С:[15,16,16,16,16,16,15],А:[14,17,17,31,17,17,17]}
;[...'ПРЕССА'].forEach((letter,n)=>glyph[letter].forEach((row,j)=>{
 for(let i=0;i<5;i++)if(row&(16>>i))box(375+7*n+i,223+j,1,1,'#f9c880')
}))
for(let x of [321,450]){
 box(x,219,3,62,black);box(x-2,215,7,6,black)
 box(x-1,216,5,3,'#ffca73');box(x-4,213,11,2,black)
 line(x-4,213,x+1,209);line(x+6,213,x+1,209)
}
for(let i=0;i<25000;i++)box(rand(540),rand(290),1,1,rand(2)?'#2a17100a':'#ffe6b509')
}
