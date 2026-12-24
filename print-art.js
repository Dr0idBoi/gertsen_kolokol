import {illustrate} from './scenes.js'

// Simulate the dots of a two-colour newsprint screen.
export function pressPhoto(){
 const headline=document.querySelector('.edition h3')
 const years=['1853','1855','1857','1858','1859','1867']
 const picker=document.createElement('label')
 picker.className='photoPicker'
 picker.textContent='Иллюстрация на первой полосе'
 const select=document.createElement('select')
 for(const [i,el] of [...document.querySelectorAll('figure canvas')].entries()){
  select.add(new Option(years[i]+' · '+el.getAttribute('aria-label').split(' · ').at(-1),years[i]))
 }
 picker.append(select)
 headline.parentElement.before(picker)
 const photo=document.createElement('canvas')
 photo.width=480;photo.height=192
 photo.className='halftone'
 photo.setAttribute('role','img')
 headline.after(photo)
 const c=photo.getContext('2d',{willReadFrequently:true})
 const matrix=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
 function print(){
  illustrate(photo,select.value,8)
  const sheet=c.getImageData(0,0,480,192)
  const a=sheet.data
  for(let i=0;i<a.length;i+=4){
   const pixel=i/4
   const light=.299*a[i]+.587*a[i+1]+.114*a[i+2]
   const mask=matrix[(pixel%4)+4*(Math.floor(pixel/480)%4)]
   const paper=light>45+mask*10
   a[i]=paper?246:47
   a[i+1]=paper?231:42
   a[i+2]=paper?196:39
  }
  c.putImageData(sheet,0,0)
  photo.setAttribute('aria-label',select.selectedOptions[0].textContent)
 }
 select.onchange=()=>{
  print()
  if(!document.documentElement.classList.contains('still'))photo.animate([{clipPath:'inset(0 0 100%)'},{clipPath:'inset(0)'}],{duration:380,easing:'steps(14)'})
 }
 document.fonts.ready.then(print)
}
