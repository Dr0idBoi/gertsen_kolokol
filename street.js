// Independent foreground; keep masonry, sky and grain on the static canvas.
export function street(base){
 const layer=document.createElement('canvas')
 layer.width=base.width;layer.height=base.height
 layer.ariaHidden='true'
 base.after(layer)
 const ctx=layer.getContext('2d')
 const ink='#16161a'
 function box(x,y,w,h,color=ink){
  ctx.fillStyle=color;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)
 }
 function glow(x,y,r,size,color){
  const light=ctx.createRadialGradient(x,y,0,x,y,r)
  light.addColorStop(0,color);light.addColorStop(1,'#ffb25a00')
  box(x-r,y-r,2*r,size,light)
 }
 function reader(x,y,i,step){
  const coat=['#282529','#343234','#2e2827','#231f22'][i%4]
  const rise=step>0&&step%4<2?1:0
  y-=rise
  box(x-4,y-29,8,9)
  box(x+1,y-26,3,6,'#704833')
  box(x+4,y-25,1,3,'#c1824f')
  if(i%3===0){
   box(x-6,y-30,10,5);box(x-5,y-33,9,5);box(x-7,y-28,14,2)
  }else if(i%3===1){
   box(x-4,y-31,7,3);box(x-5,y-29,11,2);box(x-4,y-30,7,1,coat)
  }else{box(x-3,y-31,5,4);box(x-6,y-27,4,8)}
  box(x-5,y-21,10,4)
  box(x-7,y-18,14,14)
  box(x-8,y-15,16,11)
  box(x-5,y-18,10,13,coat)
  box(x-7,y-9,15,4,coat)
  box(x-5,y-18,10,1,'#514239')
  box(x-3,y-19,9,2,i%5===1?'#8f3227':'#53392d')
  box(x+5,y-17,1,8,'#945b39')
  box(x-5,y-15,3,9)
  const stride=step?Math.round(3*Math.sin(step*.85)):0
  for(let j=0;j<7;j++){
   box(x-5-stride*j/7,y-5+j,4,1)
   box(x+1+stride*j/7,y-5+j,4,1)
  }
  if(i%4===0){
   box(x+3,y-16,9,10,'#94795b')
   box(x+4,y-15,7,2)
   for(let j=0;j<3;j++)box(x+4,y-12+j*2,5,1,'#544337')
  }
 }
 return t=>{
  ctx.clearRect(0,0,540,290)
  for(const [x,y] of [[386,32],[447,19],[466,80]])if((t+x)%34<12){
   glow(x,y,6,12,'#fc301985');box(x-1,y,3,2,'#ff6c38')
  }
  for(const [x,y] of [[305,149],[322,135],[510,116]]){
   for(let i=0;i<16;i++){
    const d=(t+i*4)%64
    const l=4+Math.floor(d/5)
    box(x+3-d*.7,y-3-Math.sqrt(d)*3+Math.sin(d*.5)*2,l,2+d/10,'#77665715')
   }
  }
  for(let i=0;i<35;i++){
   const x=(i*163+307)%540,y=192+i*17%46
   if((t+i*17)%90<25)box(x,y,1,2,'#ffca773d')
  }
  for(let x of [322,451])glow(x,217,16,32,'#ffb35268')
  glow(393,247,52,98,'#ffb04530')
  box(0,281,540,9)
  for(let i=0;i<9;i++)reader(170+i*21+Math.round(Math.sin(t*.06+i)),283-i%3,7+i,0)
  for(let i=0;i<3;i++)reader(361+i*28,284,i*3,0)
  for(let i=0;i<4;i++)reader(449+i*23,285,i+14,0)
  for(let j=0;j<3;j++)reader((t*1.25+j*194)%578-16,289,17+j,t)
  for(let i=0;i<16;i++){
   const x=(t*2+73*i)%586-20
   const y=215+(i*19+t/2)%65+Math.cos(t/5+i)*4
   box(x,y,2+i%3,1,'#e5cb9866')
  }
 }
}
