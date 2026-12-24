import {collection} from './collection.js'

export function pressPhoto(){
 const headline=document.querySelector('.edition h3')
 const picker=document.createElement('label')
 picker.className='photoPicker'
 picker.textContent='Изображение на первой полосе'
 const select=document.createElement('select')
 for(const [key,[title]] of Object.entries(collection))select.add(new Option(title,key))
 picker.append(select)
 headline.parentElement.before(picker)
 const photo=document.createElement('img')
 photo.className='halftone'
 headline.after(photo)
 select.onchange=()=>{
  const key=select.value
  photo.src=new URL(`./public/archive/${key}.jpg`,import.meta.url).href
  photo.alt=collection[key][0]
 }
 select.onchange()
}
