import {details} from './details.js'
// Each frame is drawn on a 240 by 96 pixel grid. Scroll advances the scene.
export function illustrate(canvas,year,frame){
 const ctx=canvas.getContext('2d')
 ctx.setTransform(2,0,0,2,0,0)
 let seed=+year
 const r=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
 const dark='#211d21', cream='#f7e3b2', red='#b23c2e', brown='#694434', wood='#ac7547', gold='#f5b652'
 const rect=(x,y,w,h,c=dark)=>{ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)}
 function line(x,y,X,Y,c=dark,size=1){
  const n=Math.max(Math.abs(x-X),Math.abs(y-Y),1)
  for(let i=0;i<=n;i++)rect(x+(X-x)*i/n,y+(Y-y)*i/n,size,size,c)
 }
 function disc(x,y,d,c){
  for(let j=-d;j<=d;j++){const w=Math.round(Math.sqrt(d*d-j*j));rect(x-w,y+j,2*w+1,1,c)}
 }
 function sky(a,b){
  rect(0,0,240,96,a)
  for(let i=0;i<30;i++){
   let x=(r(240)+frame/5+40)%280-40,y=r(55)
   rect(x,y,r(45),2,b);rect(x+6,y-2,r(20),2,b)
  }
 }
 function buildings(y,color,shadow,light){
  for(let x=-3;x<240;){
   const w=10+r(22),t=y-r(18)
   rect(x,t,w,y-t+12,color);rect(x,t,w,2,shadow);rect(x+3,t-3,3,4,shadow)
   for(let j=t+4;j<y+10;j+=5)for(let k=x+2;k<x+w-2;k+=4)rect(k,j,2,3,r(5)?shadow:light)
   x+=w
  }
 }
 function sheets(x,y,w,h){
  rect(x-1,y+1,w+3,h+2);rect(x,y,w,h,cream)
  rect(x+2,y+2,w-4,2,brown)
  for(let i=6;i<h-1;i+=2)rect(x+2,y+i,w-4-r(5),1,'#99846a')
 }
 function desk(y){
  rect(0,y,240,96-y,brown)
  for(let i=0;i<85;i++)rect(r(240),y+r(96-y),r(40),1,r(2)?wood:dark)
  rect(0,92,240,4);rect(0,91,240,1,wood)
 }
 function books(x,y,n){
  for(let j=0;j<n;j++){
   let w=26+r(12),a=x+r(6)
   rect(a,y-6,w,7);rect(a+1,y-5,w-2,5,[red,'#535844',brown][j%3]);rect(a+5,y-4,w-6,3,'#c7a670');rect(a+2,y-5,1,5,gold)
   y-=7
  }
 }
 function lamp(x,y){
  rect(x-4,y,8,2);rect(x-6,y+2,12,2);rect(x-1,y+3,3,42);rect(x-3,y+35,7,9)
  rect(x-5,y-10,10,10);rect(x-3,y-9,6,8,gold);rect(x-1,y-8,2,7,cream)
  for(let i=0;i<5;i++)rect(x-6+i,y-11-i,13-i*2,1)
  rect(x,y-18,1,4)
 }
 function citizen(x,y,coat,reading=false){
  const skin='#d5a071'
  rect(x-4,y-30,8,9)
  rect(x-2,y-28,6,6,skin);rect(x+4,y-26,1,2,skin)
  rect(x+2,y-27,1,1);rect(x-5,y-32,10,4);rect(x-6,y-29,13,2)
  rect(x-4,y-22,9,3,red)
  rect(x-5,y-19,10,17);rect(x-6,y-17,12,12)
  rect(x-4,y-19,8,14,coat)
  rect(x-3,y-17,2,9,'#ffffff25')
  for(let i=0;i<3;i++)rect(x+2,y-17+i*3,1,1,wood)
  rect(x-5,y-5,4,6);rect(x+1,y-5,4,6);rect(x-5,y,6,2);rect(x+2,y,6,2)
  if(reading){
   sheets(x+4,y-21,13,12)
   line(x-3,y-17,x+5,y-12,coat,3);rect(x+5,y-14,3,3,skin)
  }else rect(x-6,y-9,2,3,skin)
 }
 function birds(x,y){
  for(let i=0;i<4;i++){
   let a=(x+i*9+frame/3)%275-20,b=y+r(8),wing=Math.round(Math.sin(frame/3+i)*2)
   line(a,b,a-3,b+wing);line(a,b,a+3,b+wing)
  }
 }
 if(year==='1853'){
  sky('#e0ae6b','#edc789')
  disc(53,26,10,cream);buildings(57,'#93634b','#674439',gold)
  rect(0,55,92,20,'#b67d50')
  for(let j=0;j<90;j++)rect(r(90),55+r(14),r(8),1,'#efbd76')
  const ship=42+Math.round(12*Math.sin(frame*.025))
  rect(ship,23,1,34);rect(ship-8,31,20,1)
  for(let j=0;j<15;j++){rect(ship+2,32+j,11+j/4,1,cream);rect(ship-2-j*.6,34+j,j*.6,1,brown)}
  for(let j=0;j<5;j++)rect(ship-14+j,53+j,30-2*j,1)
  rect(0,0,13,80);rect(0,0,240,7);rect(81,0,159,83,brown)
  for(let x=86;x<240;x+=13){rect(x,0,3,80);rect(x+3,0,1,80,wood)}
  rect(15,0,3,72);rect(65,0,3,72);rect(0,19,88,3);rect(0,61,88,5)
  desk(72)
  for(let x of [104,177]){
   rect(x,5,14,81);rect(x+2,6,7,77,wood);rect(x+4,7,4,75,brown);rect(x-4,82,21,5)
  }
  rect(99,13,98,14);rect(99,15,96,7,wood);rect(102,18,91,4,brown)
  for(let k=0;k<8;k++){rect(141,25+3*k,12,3);line(141,27+3*k,152,25+3*k,wood)}
  const press=Math.round(8*Math.sin(frame*.2)**2)
  rect(116,47+press,61,9);rect(116,48+press,60,3,wood)
  rect(115,66,63,12);rect(116,69,60,4,brown);rect(122,64,49,3,cream)
  line(144,36,207,25+press*2,dark,4);disc(208,27+press*2,4,dark)
  books(6,84,3);sheets(53,70,37,18)
  // Type case and quill beside the press
  rect(4,38,27,19);rect(6,40,23,15,wood)
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){
   rect(7+i*4,41+j*5,3,4,brown);rect(7+i*4,42+j*5,2,1,r(2)?dark:cream)
  }
  rect(93,78,9,8);rect(94,76,7,3);rect(94,80,2,4,wood)
  for(let i=0;i<18;i++)rect(81+i*.8,53+i,Math.min(i+1,6),2,'#d7c49a')
  line(83,56,98,78,brown)
  for(let j=0;j<6;j++)disc(218,52,5+j,'#ffb04a0d')
  rect(216,55,6,25,cream);rect(213,79,13,3)
  disc(219,51,3,gold);line(219,51,218+frame%3,45,cream,2)
 }else if(year==='1855'){
  sky('#94a5aa','#c1c4be');disc(162,25,15,'#fce5b3')
  buildings(56,'#828487','#676975',cream)
  for(let j=0;j<17;j++)rect(76-j,25+j,2*j+1,1,'#495451')
  rect(74,17,5,11,wood);line(76,4,76,21);line(73,10,79,10)
  rect(0,46,177,22,'#bea47c');rect(0,42,177,4,'#65564c');rect(0,41,177,2,cream)
  for(let x=2;x<177;x+=8){rect(x,50,4,13,'#49474b');rect(x+5,48,2,17,'#e1cda5')}
  rect(62,41,30,26,'#d7c499')
  for(let x=64;x<=89;x+=5)rect(x,45,3,20,'#675c54')
  for(let j=0;j<8;j++)rect(58+j*2,42-j,37-4*j,1,'#e9d8b8')
  rect(0,66,240,30,'#dcdcd1')
  for(let j=0;j<100;j++)rect(r(240),68+r(28),r(24),1,'#a2acaf')
  rect(0,77,240,3);for(let x=0;x<240;x+=10)rect(x,80,2,16)
  lamp(22,46);lamp(145,46)
  rect(177,38,63,58,brown);rect(181,42,57,51,wood)
  for(let i=0;i<15;i++)rect(169+i,37-i,80-2*i,1)
  rect(171,36,69,2,cream);rect(182,26,53,6,red)
  for(let x=184;x<232;x+=17){sheets(x,47,14,18);sheets(x,69,14,19)}
  citizen(111,86,'#463635',true)
  citizen(161,90,'#514c46')
  birds(95,13)
  for(let i=0;i<130;i++)rect((r(240)+frame/2)%240,(r(96)+frame)%96,1,1,'#fff6de')
 }else if(year==='1858'){
  sky('#d68257','#edaa68');disc(64,36,26,'#f8cc78')
  buildings(64,'#ac5840','#863f33',gold)
  for(let x of [113,141,169]){
   rect(x,23,10,51,brown);rect(x,23,4,44,red);rect(x-1,21,12,3)
   for(let i=0;i<40;i++)disc(x+5+i*2+frame%3,19-Math.sqrt(i)*3+r(4),3+r(5),'#654441')
   for(let j=0;j<2;j++)rect(x,27+j*7,10,3,'#dfae76')
  }
  for(let x=60;x<240;x+=33){
   for(let i=0;i<33;i++)rect(x+i,46+i/2,1,34,'#442e2e')
   for(let j=0;j<6;j++)rect(x+3+j*5,64,3,9,r(3)?wood:gold)
  }
  rect(0,77,240,19)
  for(let x=0;x<240;x+=5)rect(x,90,3,1,wood)
  const X=100-(frame+354)%454+354
  for(let j=0;j<2;j++){
   const car=X+87+j*49
   rect(car,63,47,19);rect(car+2,65,43,13,brown)
   for(let k=0;k<8;k++)rect(car+3+k*5,66,4,11,'#54342e')
   for(let k of [6,38]){disc(car+k,84,4,dark);disc(car+k,84,2,brown)}
   rect(car+17,68,11,7,'#b9855a')
   rect(car+19,70,7,1,dark)
  }
  for(let i=0;i<7;i++){disc(X+8+i*12,83,5,brown);disc(X+8+i*12,83,3,dark)}
  rect(X,68,85,13);rect(X+53,55,26,18);rect(X+51,54,30,3)
  rect(X+57,59,8,8,gold);rect(X+68,59,7,8,wood);rect(X+9,56,7,15);rect(X+7,54,11,4)
  rect(X,78,85,2,red);disc(X+2,72,2,cream)
  for(let i=0;i<19;i++)disc(X+13+i*3,50-Math.sqrt(i)*4+r(4),2+r(4),'#c4a486')
  rect(20,12,4,70)
  for(let i=0;i<37;i++)rect(24+i,13+Math.sin((i+frame)/6)*2,1,20,i<19?red:'#902519')
  for(let j=0;j<3;j++){
   rect(193+j*12,32,1,45);rect(189+j*12,36,9,1)
  }
  for(let i=0;i<7;i++)rect(X+7+i*6,71,3,1,'#716054')
  line(X+6,84,X+75,84+Math.round(2*Math.sin(frame)),wood)
  citizen(210,91,'#605043')
  citizen(228,92,'#463638')
  for(let i=0;i<4;i++)line(0,45+i*6,63,74+i*6,dark,2)
 }else if(year==='1857'){
  sky('#283644','#394755');disc(162,19,10,cream);disc(158,16,9,'#283644')
  buildings(53,'#24232b','#34353d',gold)
  rect(0,0,90,65,'#54433c');rect(178,0,62,69,'#51453e')
  for(let x of [86,132,177])rect(x,0,5,57)
  rect(85,29,95,3);rect(0,53,240,14)
  desk(64);books(188,82,5)
  line(25,77,47,30,dark,4);line(45,30,26,12,dark,4)
  rect(12,77,34,4);disc(30,18,12,'#40564c');rect(14,18,34,7,'#40564c');rect(16,25,30,2,gold)
  for(let i=0;i<52;i++)rect(15-i*.45,27+i,32+i,1,'#ffb94229')
  // Wall clock, pencil cup, and two spools
  disc(207,20,13,dark);disc(207,20,11,'#ccbd95')
  for(let i=0;i<12;i++)rect(207+9*Math.sin(i*Math.PI/6),20-9*Math.cos(i*Math.PI/6),1,1)
  line(207,20,204,15);line(207,20,213,14);line(207,20,207+8*Math.sin(frame*.01),20-8*Math.cos(frame*.01),red)
  rect(174,70,12,14,dark)
  for(let j=0;j<4;j++)line(175+j*3,69,171+j*5,56+r(7),j===1?red:wood,2)
  sheets(38,68,36,19)
  sheets(92,19,66,69);sheets(97,16,66,69)
  rect(98,17,64,18,cream)
  rect(101,33,58,1)
  rect(104,37,2,41,cream);rect(131,37,3,42,cream)
  rect(78,75,12,11);rect(80,72,8,3);rect(79,78,2,6,wood)
  for(let i=0;i<32;i++)rect(64+i*.55,29+i,Math.min(7,1+Math.floor(i/2)),2,cream)
  line(65,30,85,73,brown)
  for(let i=0;i<6;i++)rect(136,68+i*2,18-r(7),1,brown)
 }else if(year==='1859'){
  rect(0,0,240,96,'#553c32')
  for(let i=0;i<60;i++)rect(r(240),r(96),r(70),1,r(2)?brown:'#49322c')
  for(let j=0;j<4;j++)rect(0,j*26,240,2,dark)
  books(0,32,5);books(194,87,5)
  function envelope(x,y){
   rect(x+1,y+2,49,26);rect(x,y,49,26,'#d7b785')
   line(x,y,x+24,y+16,brown);line(x+24,y+16,x+48,y,brown)
   line(x,y+25,x+16,y+11,brown);line(x+32,y+11,x+48,y+25,brown)
   disc(x+24,y+15,4,red);disc(x+23,y+14,2,'#d95536')
  }
  envelope(13,46);envelope(35,25)
  sheets(80,10,85,80);sheets(85,7,85,80)
  rect(86,8,83,27,cream)
  for(let j=0;j<10;j++)rect(87,35+j*5,80,2,cream)
  for(let j=0;j<2;j++)rect(90,27+j*2,74,1)
  rect(156,51,9,10,red)
  rect(182,9,6,30,cream);rect(178,39,14,2)
  disc(185,8,3,gold);line(185,9,185+Math.round(Math.sin(frame)*2),2,cream)
  envelope(154,64)
  line(28,85,83,59,dark,3);line(28,85,83,59,wood)
  rect(9,73,16,14);rect(12,69,10,5);rect(11,76,3,7,wood)
 }else{
  sky('#b58d81','#dbab89')
  disc(157,27,20,'#ffe0a6')
  for(let j=0;j<240;j++){
   const h=Math.round(36+7*Math.sin(j/11)+5*Math.sin(j/6))+r(3)
   rect(j,h,1,55,'#886d75')
   if(h<34)rect(j,h,1,34-h,'#e3cfb2')
  }
  buildings(64,'#795c54','#42393e',gold)
  for(let x of [51,61,195]){
   rect(x,33,8,30,brown)
   for(let j=0;j<6;j++)rect(x-2+j,33-j*3,12-j*2,3,dark)
   rect(x+3,23,1,12)
   rect(x+2,36,2,4,cream)
  }
  rect(0,66,240,30,'#706c70')
  for(let i=0;i<170;i++){
   const x=r(240),y=66+r(30)
   rect(x+Math.sin(frame*.2+i)*3,y,r(10)+1,1,Math.abs(x-157)<r(22)?gold:'#a69888')
  }
  const boat=165+Math.round(Math.sin(frame*.03)*22)
  rect(boat,41,1,36)
  for(let i=0;i<26;i++)rect(boat+2,45+i,1+Math.floor(i*.55),1,cream)
  for(let j=0;j<4;j++)rect(boat-10+j,74+j,33-j*2,1)
  birds(103,14)
  rect(0,84,240,12);rect(0,82,240,2,wood)
  for(let x=0;x<240;x+=18)rect(x,72,2,12)
  rect(0,71,240,2)
  citizen(38,89,'#493935',true);citizen(67,89,'#43444b')
  lamp(13,46);lamp(214,46)
  books(94,90,2)
 }
 details(ctx,year,frame)
 ctx.setTransform(2,0,0,2,0,0)
 for(let i=0;i<2200;i++)rect(r(240),r(96),1,1,r(2)?'#20102514':'#fff0c714')
}
