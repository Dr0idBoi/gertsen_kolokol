const stops=[
 ['Лондон','У причала на Темзе','Из лондонской типографии первые издания отправляются к русским читателям.'],
 ['Петербург','Зимняя Нева','Название «Полярная звезда» возвращает читателей к декабристам.'],
 ['Балтика','Через море','В багаже среди обычных вещей спрятаны тонкие листы «Колокола».'],
 ['Россия','Письма из глубинки','В обратную сторону едут жалобы, свидетельства и копии документов.'],
 ['Женева','У подножия Альп','В 1865 году издание «Колокола» переезжает в Женеву.']
]
export function passage(i){
 const [place,scene,text]=stops[i]
 return `<section class="passage" id="passage${i+1}" aria-label="${scene}"><div class="vista">
 <canvas aria-hidden="true"></canvas>
 <div class="location">${place}</div><a href="#chapter${i+2}">К главе ↓</a>
 <div class="legend"><strong>${scene}</strong><p>${text}</p></div><div class="trackbar"></div></div></section>`
}
export function panoramas(paused){
 const views=[...document.querySelectorAll('.passage')]
 function render(){
  views.forEach((section,i)=>{
   const {top,height}=section.getBoundingClientRect()
   if(top>innerHeight||top+height<0)return
   const frame=section.firstElementChild,canvas=frame.firstElementChild
   const w=frame.clientWidth,h=frame.clientHeight
   if(!w||!h)return
   const progress=paused() ? .5 : Math.max(0,Math.min(1,-top/Math.max(1,height-h)))
   const state=[w,h,Math.round(progress*450)].join('/')
   if(canvas.dataset.frame===state)return
   canvas.dataset.frame=state
   const scale=Math.min(w/200,h/260)
   canvas.width=Math.round(w/scale)
   canvas.height=Math.round(h/scale)
   frame.style.setProperty('--travel',progress)
   paint(canvas,i,progress)
  })
 }
 return render
}

function paint(canvas,id,t){
 const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height
 const [sky,haze,sun,far,mid,shadow,ink,water]=[
 ['#695d72','#f8ae73','#ffe0a2','#b77a65','#805650','#45363d','#211f2b','#875657'],
 ['#6b8ca3','#efcfb3','#fff2c8','#a6a4ab','#817a76','#384359','#182437','#bbc5ca'],
 ['#28435a','#d2b998','#fce0ac','#918b81','#666969','#354052','#17212d','#375364'],
 ['#986049','#fabe71','#ffe39d','#be7847','#7f5040','#483032','#221e28','#70513d'],
 ['#637e8a','#f7b380','#ffeda9','#b07470','#855b60','#473849','#241e30','#765f77']
 ][id]
 let seed=154+id
 const r=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
 const {sin,cos,round,floor}=Math
 const horizon=round(H*.56),dx=round(34*t)
 function box(x,y,w,h,col=ink){c.fillStyle=col;c.fillRect(floor(x),floor(y),round(w),round(h))}
 function line(x,y,X,Y,col=ink,b=1){
  const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
  for(let j=0;j<=n;j++)box(x+(X-x)*j/n,y+(Y-y)*j/n,b,b,col)
 }
 function disc(x,y,d,col){
  for(let j=-d;j<=d;j++){
   const a=round(Math.sqrt(d*d-j*j))
   box(x-a,y+j,2*a+1,1,col)
  }
 }
 function wash(y,h,a,b){
  const g=c.createLinearGradient(0,y,0,y+h)
  g.addColorStop(0,a);g.addColorStop(1,b);box(0,y,W,h,g)
 }
 const light=W*(id%2?.28:.72)-dx*.4
 wash(0,horizon,sky,haze)
 const sy=horizon-57+round(9*t)
 for(let j=5;j>=1;j--)disc(light,sy,29+j*7,'#ffd89108')
 disc(light,sy,27,sun)
 for(let i=0;i<42;i++){
  const x=r(W+140)-70-dx,y=r(horizon-25),w=r(52)+14
  for(let j=0;j<7;j++)box(x+r(w),y+r(8),r(w)+5,1+r(4),id===2?'#25354635':'#fff0c52d')
 }
 function mountains(y,col,high){
  for(let i=0;i<W+50;i++){
   const peak=Math.abs(sin(i*.026)+.46*sin(i*.074)+.14*sin(i*.17))
   const rise=round(high*(.27+peak*.46))+r(3)
   const x=i-dx*.4
   box(x,y-rise,1,rise,col)
   if(id===4&&rise>high*.62)box(x,y-rise,1,(rise-high*.62)*.58+r(3),'#eed5bd')
  }
 }
 function houses(y,col,dark,pan){
  for(let i=-20;i<W+90;){
   const x=i-pan,h=9+r(19),w=12+r(20)
   box(x,y-h,w,h,col);box(x+3,y-h-5,3,6,dark)
   for(let j=0;j<5;j++)box(x+j-1,y-h-j,w-2*j+2,1,dark)
   for(let j=0;j<w-3;j+=5)for(let k=4;k<h-1;k+=6)box(x+j+2,y-h+k,2,3,r(9)?dark:sun)
   i+=w
  }
 }
 function church(x,y,d){
  box(x-d-2,y-22,d*2+5,23,shadow)
  box(x-d,y-36,d*2,16,mid)
  for(let i=-d;i<d;i+=4)box(x+i,y-36,2,15,shadow)
  disc(x,y-38,d,shadow)
  for(let j=0;j<d;j++)box(x-Math.sqrt(d*d-j*j),y-38-j,3,1,haze)
  box(x-d-2,y-38,d*2+5,3,shadow)
  box(x-3,y-39-d-7,6,9,shadow)
  line(x,y-60-d,x,y-46-d);line(x-3,y-56-d,x+3,y-56-d)
 }
 function spire(x,y,h,col){
  box(x-6,y-h,12,h,col);box(x-8,y-h,16,3,shadow)
  for(let j=0;j<8;j++)box(x-7+j,y-h-j*3,15-2*j,3,col)
  box(x,y-h-33,1,16,col);box(x-3,y-h+5,6,8,haze);box(x,y-h+5,1,8,col)
 }
 function smoke(x,y,col){
  for(let i=0;i<23;i++){
   const n=(i*4+t*64)%92
   disc(x-n,y-3-Math.sqrt(n)*3+sin(i*4)*2,round(3+n*.09),col)
  }
 }
 if(id===4||id===3)mountains(horizon,far,id===4?92:39)
 if(id!==2)houses(horizon,far,mid,dx*.5)
 if(id===0){
  church(.66*W-dx,horizon,16)
  for(let j=0;j<4;j++){
   const x=W*(.1+j*.21)-dx
   box(x,horizon-38,5,39,mid);box(x-1,horizon-40,7,3,shadow)
   smoke(x,horizon-40,'#45354138')
  }
  houses(horizon,mid,shadow,dx)
  for(let j=0;j<5;j++){
   const x=W*.8+j*14-dx
   line(x,horizon,x,horizon-50+j*4,shadow)
   line(x-10,horizon-41+j*4,x+10,horizon-41+j*4,shadow)
   line(x-11,horizon,x,horizon-48+j*4,shadow)
  }
 }else if(id===1){
  const x=W*.62-dx
  spire(W*.26-dx,horizon,52,mid)
  church(x,horizon-12,22)
  for(let k of [-32,32])church(x+k,horizon+6,8)
  for(let j=-80;j<W+100;j+=54){
   const l=j-dx
   box(l,horizon-26,54,26,mid);box(l,horizon-27,54,3,shadow);box(l,horizon-28,54,1,sun)
   for(let k=0;k<8;k++){
    box(l+k*7,horizon-22,4,17,shadow);box(l+k*7+1,horizon-19,2,4,haze);box(l+k*7+5,horizon-23,1,19,haze)
   }
  }
  for(let j=0;j<12;j++)box(x-41+j*3,horizon-27-j,83-j*6,1,haze)
  for(let j=0;j<9;j++){box(x-33+j*8,horizon-26,5,25,haze);box(x-32+j*8,horizon-25,1,23,mid)}
 }else if(id===2){
  const x=W*.83-dx
  for(let i=0;i<36;i++)box(x-6+i*.1,horizon-i,13-i*.2,1,i>14&&i<24?'#9c4635':sun)
  box(x-6,horizon-40,13,7,shadow);box(x-3,horizon-39,7,4,sun)
  for(let j=0;j<5;j++)box(x-7+j,horizon-40-j,15-2*j,1,shadow)
  for(let i=0;i<42;i++)box(x-26+r(50),horizon-r(6),12,8,shadow)
 }else if(id===3){
  for(let j=0;j<3;j++)church(W*.73-dx+j*17,horizon-5,j===1?10:6)
  houses(horizon,mid,shadow,dx)
 }else{
  houses(horizon,mid,shadow,dx)
  for(let j of [0,14])spire(W*.38+j-dx,horizon,40,shadow)
 }
 for(let j=0;j<9;j++){
  const x=W*(.06+j*.062)+t*57,y=sy-13+sin(j*3)*11-t*16
  const wing=round(2.4*sin(j+30*t))
  line(x-4,y-wing,x,y,shadow);line(x,y,x+4,y-wing,shadow)
 }
 wash(horizon,H-horizon,water,ink)
 for(let j=0;j<W*2;j++){
  const x=r(W),y=horizon+r(H-horizon)
  box(x+sin(t*16+j)*3,y,r(10)+2,1,Math.abs(x-light)<r(32)?'#ffe1a875':j%2?'#eee6da25':'#15152945')
 }
 function vessel(x,y,steam){
  const sail=steam?'#d4c5a5':'#e2b87f'
  const m=steam?45:61
  for(let a of [-28,22]){
   const h=m+(a>0?13:0)
   box(x+a,y-h,2,h,ink)
   for(const dir of [-1,1])line(x+a,y-h+4,x+a+dir*25,y-3,shadow)
   for(let i=0;i<3;i++){
    const top=y-h+10+i*13
    line(x+a-19,top,x+a+19,top,ink)
    if(!steam||a===22)for(let k=0;k<11;k++){
     const inset=round(2*sin(k*.28))
     box(x+a-16-inset,top+1+k,32+inset,1,k<2?haze:sail)
     box(x+a-12-inset,top+1+k,1,1,'#a27156')
    }
   }
   for(let i=0;i<16;i++)box(x+a-i,y-h+sin(t*33+i*.52),1,6,'#a33125')
  }
  if(steam){
   box(x-11,y-39,10,36);box(x-11,y-35,10,9,'#a74327')
   smoke(x-8,y-40,'#24303c55')
  }
  box(x-43,y-14,55,11,sail);box(x-45,y-15,60,2)
  for(let j=0;j<8;j++)box(x-39+j*6,y-11,4,5)
  for(let j=0;j<14;j++)box(x-55+j*.7,y-4+j,113-2*j,1,j===9?'#9d412c':ink)
  for(let j=0;j<15;j++)box(x-46+j*6,y,2,2,haze)
  line(x+35,y,x+71,y-13)
  for(let j=0;j<80;j++)box(x-85+r(146)+t*6,y+10+r(5),r(7),1,'#ffefe579')
  for(let j=0;j<45;j++)box(x-42+r(76),y+14+r(16),r(20),1,'#17152066')
 }
 if(id===0||id===2)vessel(W*(.12+t*.8),horizon+25+sin(t*18)*2,id===2)
 if(id===4){
  const x=W*(.78-.6*t),y=horizon+16
  line(x,y-50,x,y);for(let j=0;j<42;j++)box(x+2,y-47+j,1+j*.64,1,sun)
  for(let j=0;j<6;j++)box(x-18+j,y-4+j,50-j*2,1)
 }
 if(id===3){
  const x=W*(1.15-1.6*t),y=horizon+15
  box(0,y+18,W,4,shadow)
  for(let j=0;j<5;j++){
   const a=x+j*55
   box(a,y-14,53,24);box(a+2,y-12,49,17,'#803c2e')
   for(let k=0;k<6;k++)box(a+5+k*7,y-10,5,8,k%3?sun:shadow)
   for(let k of [10,40]){disc(a+k,y+12,6,ink);disc(a+k,y+12,2,mid)}
  }
  box(x-65,y,65,11);box(x-55,y-14,8,17);box(x-57,y-16,12,4);box(x-20,y-12,18,14)
  for(let k=0;k<4;k++)disc(x-55+k*14,y+12,6,ink)
  smoke(x-51,y-16,'#60484272')
  box(0,y+24,W,H-y,shadow)
 }
 // Quay, lamps and foreground silhouettes pass faster than the skyline.
 const bank=H*.78
 if(id!==2){
  box(0,bank+9,W,H-bank,ink)
  for(let x=-t*108;x<W;x+=21){box(x,bank-8,2,20);box(x-1,bank-10,4,3)}
  box(0,bank-7,W,2)
  if(id===0){
   for(let i=0;i<5;i++){
    const x=round(W*.43)-110*t+(i%3)*29,y=bank-11-floor(i/3)*21
    box(x,y,28,21);box(x+2,y+2,24,17,shadow)
    for(let k=0;k<4;k++)box(x+3,y+3+k*4,22,1,ink)
    line(x+3,y+3,x+25,y+18,mid,2);line(x+25,y+3,x+3,y+18,ink,2)
   }
  }
  if(id===3){
   for(let i=0;i<6;i++){
    const x=i*150-140*t
    box(x,bank-75,4,91);box(x-11,bank-69,26,3)
    for(let k=0;k<150;k++)box(x+k,bank-70+sin(k*Math.PI/150)*13,1,1)
   }
  }
  if(id===4){
   for(let j=0;j<2;j++){
    const x=j===0?22-54*t:W+32-t*54
    box(x-6,bank-70,12,93)
    for(let k=0;k<120;k++)disc(x+r(76)-38,bank-65-r(48),3+r(10),r(4)?ink:shadow)
   }
  }
  if(id<2)for(let x=W*.14-t*84;x<W+30;x+=Math.max(180,W*.76)){
   box(x,bank-58,4,72);box(x-3,bank-19,10,34)
   box(x-6,bank-70,16,16);box(x-4,bank-68,12,11,sun);box(x+1,bank-68,2,11)
   for(let j=0;j<9;j++)box(x-8+j,bank-71-j,20-j*2,1)
   box(x+1,bank-83,2,6)
   for(let j=1;j<=6;j++)disc(x+2,bank-62,6+j*3,'#ffb5600b')
  }
  if(id===1){
   for(let j=0;j<10;j++){
    const x=(j*53+t*94)%W,y=horizon+10+j%4*6
    line(x-10,y+2,x+7,y+2,'#37405c55')
    box(x-1,y-7,3,7,shadow);box(x-1,y-10,2,3,ink)
    line(x,y,x+3*sin(j+24*t),y+3,ink)
   }
  }
  if(id===0||id===1)for(let j=0;j<(id===0?2:4);j++){
   const x=W*.74+21*j-105*t,y=bank-18
   box(x-5,y-8,10,9);box(x-8,y-6,16,2);box(x-4,y-12,8,6)
   for(let k=0;k<23;k++)box(x-6-k*.17,y+k,12+k*.34,1)
   box(x-4,y,11,2,j%2?'#80342c':shadow);box(x-3,y+6,9,12,shadow)
  }
 }
 if(id===1)for(let j=0;j<390;j++)box((r(W)+t*80)%W,(r(H)+t*(95+j%4*36))%H,1+j%2,1+j%2,'#fff9e4ad')
}

