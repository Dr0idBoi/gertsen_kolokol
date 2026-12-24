// Small ink portraits in the margins of the six practice sheets.
const roles=['Печатник','Издатель','Корректор','Читательница','Корреспондент','Редактор']
export function portraits(){
 const faces=[]
 document.querySelectorAll('aside .help').forEach((help,i)=>{
  const photo=document.createElement('canvas')
  photo.width=42;photo.height=46;photo.ariaHidden='true'
  const text=document.createElement('div')
  const name=document.createElement('strong')
  name.textContent=roles[i]
  text.append(name,help.textContent)
  help.replaceChildren(photo,text)
  faces.push({photo,i})
 })
 return t=>{
  for(const {photo,i} of faces){
   const {top,bottom}=photo.getBoundingClientRect()
   if(t!==0&&(bottom<0||top>innerHeight))continue
   const c=photo.getContext('2d')
   const ink='#282328',skin=['#cb9364','#c48b63','#d49573','#e1aa7d','#aa6e51','#dfa074'][i]
   const hair=['#55372f','#807364','#39373b','#833f2b','#373138','#bda78d'][i]
   const coat=['#704536','#454044','#53594b','#505857','#494555','#733831'][i]
   const lit='#f1c98d',shadow='#97573d',white='#e5cfa5'
   function b(x,y,w,h,color=ink){c.fillStyle=color;c.fillRect(x,y,w,h)}
   b(0,0,42,46,['#a5855f','#979186','#ad684a','#80877a','#a59b85','#b39568'][i])
   for(let y=0;y<46;y++)for(let x=y%3;x<42;x+=3)b(x,y,1,1,'#36292920')
   const bob=t>0&&(t+i*6)%46>36?1:0
   c.save();c.translate(0,bob)
   if(i===3||i===5){b(7,11,26,23);b(5,17,29,14,hair);b(4,21,6,9)}
   b(14,26,13,12);b(16,26,10,9,shadow)
   for(let j=0;j<7;j++)b(11-j*2,33+j,18+j*4,9)
   b(0,40,42,7)
   for(let j=0;j<7;j++)b(12-j*2,34+j,16+j*4,8,coat)
   b(18,34,8,10,white)
   for(let j=0;j<10;j++){b(10+j,34+j,7,2);b(26-j,34+j,5,2)}
   b(21,37,2,9,i===5?'#b83322':ink)
   if(i===0){b(10,33,23,4,white);b(13,36,17,3,white);b(17,39,9,2,white)}
   b(10,8,21,20);b(13,21,17,10);b(16,29,11,4)
   b(11,10,18,16,shadow);b(15,9,14,18,skin);b(17,22,10,9,skin)
   b(10,18,5,6,skin);b(11,20,2,3,shadow)
   b(28,12,2,9,lit);b(25,19,3,6,shadow);b(27,22,3,2,skin)
   b(17,22,4,2,lit);b(23,23,2,2,shadow)
   b(16,16,7,2);b(26,16,4,2)
   const blink=(t+i*11)%49===17
   b(18,19,5,blink?1:2,blink?ink:white);b(26,19,4,blink?1:2,blink?ink:white)
   if(!blink){b(20,19,2,2);b(27,19,2,2)}
   b(21,26,6,1);b(22,27,4,1,shadow);b(22,29,3,1,lit)
   b(9,8,6,11,hair);b(10,6,19,6,hair);b(13,4,14,4,hair)
   b(12,7,12,2,'#ffffff28');b(13,11,4,3,hair)
   if(i===0||i===1){
    b(14,23,4,6,hair);b(16,27,13,5,hair);b(18,31,9,i?3:5,hair)
    b(19,24,10,3,hair);b(21,26,6,1)
    for(let j=0;j<4;j++)b(18+j*2,28,1,4,'#ffffff2e')
   }
   if(i===0){b(8,7,23,4);b(10,3,18,5);b(12,2,14,3);b(11,6,16,2,coat);b(7,10,25,2)}
   if(i===1){b(8,7,5,12);b(14,8,15,4,skin);b(14,8,4,2,hair)}
   if(i===2){b(7,6,26,6);b(10,4,20,4,coat);b(9,8,22,3,coat);b(13,12,22,2);b(20,7,3,3,'#da9a56');b(20,25,9,2)}
   if(i===3||i===5){
    b(8,10,5,18,hair);b(27,7,4,6,hair);b(14,10,5,5,hair);b(17,10,6,3,hair)
    b(11,23,2,3,lit);b(21,26,6,2,'#923e33')
    if(i===3){b(6,5,10,9,hair);b(9,7,2,9,'#b7673d')}
   }
   if(i===4){b(9,6,21,6);b(8,9,5,9);b(15,4,12,1,shadow);b(19,25,10,2)}
   if([1,3,4].includes(i)){
    for(let x of [15,25]){b(x,17,8,1);b(x,18,1,4);b(x+7,18,1,4);b(x+1,22,6,1);b(x+1,18,2,1,lit)}
    b(23,18,2,1);b(12,17,3,1)
   }
   c.restore()
  }
 }
}
