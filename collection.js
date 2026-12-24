import {play} from './sound.js'
export const collection={
 herzen:['Александр Герцен','Фотограф Сергей Левицкий · 1860-е','Gertsen_1860x_by_Levitsky.jpg'],
 nikolay:['Николай Огарёв','Портрет молодого Огарёва · автор неизвестен','Nikolay_Ogarev.jpg'],
 star:['«Полярная звезда»','Первая книжка · Лондон, 1855','PolarStar(Hertzen)_title_page_1855.jpg'],
 bell:['«Колокол»','Лист № 1 · Лондон, 1 июля 1857','Колокол_N1.jpeg'],
 editors:['Герцен и Огарёв','Совместная фотография · лето 1861','NP_Ogarev_and_AI_Herzen_1861.jpg'],
 court:['«Под суд!»','Лист № 1 · 1 октября 1859 · скан факсимиле 1964 года','Под_суд_N1.jpeg'],
 ge:['Портрет Герцена','Николай Ге · 1867 · Третьяковская галерея','Nikolai_Ge,_Alexander_Herzen,_1867,_Tretyakov_Gallery_2615;_from_goskatalog.ru.jpg']
}
export const credits=Object.values(collection).map(([title,note,file])=>[title,note+' · Wikimedia Commons','https://commons.wikimedia.org/wiki/File:'+file])
const albums=[['herzen','nikolay'],['star'],['bell','editors','nikolay'],['editors'],['court'],['ge','herzen']]
export function installGallery(viewer,scenes,enlarged,animate){
 const bar=viewer.querySelector('.bar')
 viewer.insertAdjacentHTML('beforeend','<div class="scanPane"><img alt=""></div><div class="scanActions"><button>Увеличить +</button><a target="_blank" rel="noopener">Первоисточник ↗</a></div>')
 const pane=viewer.querySelector('.scanPane'),full=pane.querySelector('img')
 const scale=viewer.querySelector('.scanActions button')
 function magnify(wide){
  pane.classList.toggle('large',wide)
  scale.textContent=wide?'Вписать −':'Увеличить +'
  pane.scrollTo(0,0)
 }
 full.onclick=scale.onclick=()=>magnify(!pane.classList.contains('large'))
 const source=viewer.querySelector('a')
 function open(key){
  const [title,note,file]=collection[key]
  viewer.classList.add('scanning')
  bar.querySelector('strong').textContent=title+' · '+note
  full.src=new URL(`./public/archive/${key}.jpg`,import.meta.url).href
  full.alt=title
  source.href='https://commons.wikimedia.org/wiki/File:'+file
  viewer.showModal()
  magnify(false)
 }
 scenes.forEach((canvas,i)=>{
  const frame=canvas.parentElement,caption=frame.querySelector('figcaption')
  const original=caption.textContent
  const picker=document.createElement('div')
  picker.className='album'
  const img=document.createElement('img')
  img.className='archival'
  img.loading='lazy'
  canvas.before(img)
  const zoom=document.createElement('button')
  zoom.className='zoom'
  zoom.textContent='⛶'
  frame.append(zoom)
  frame.after(picker)
  let current
  function select(key){
   current=key
   const item=collection[key]
   canvas.hidden=!!item
   img.hidden=!item
   if(item){
    img.src=new URL(`./public/archive/${key}.jpg`,import.meta.url).href
    img.alt=item[0]
    img.dataset.key=key
   }
   caption.textContent=item?item[1]:original
   zoom.setAttribute('aria-label','Увеличить · '+(item?item[0]:original))
   for(const b of picker.children)b.ariaPressed=String(b.dataset.key===key)
   animate()
  }
  for(const key of [...albums[i],'scene']){
   const b=document.createElement('button')
   b.dataset.key=key
   b.textContent=({herzen:'Герцен',nikolay:'Огарёв',editors:'Вдвоём',ge:'Н. Ге',scene:'Сцена'})[key]||'Скан'
   b.onclick=()=>{select(key);play('paper')}
   picker.append(b)
  }
  select(albums[i][0])
  img.onclick=canvas.onclick=zoom.onclick=()=>{
   if(!canvas.hidden){
    viewer.classList.remove('scanning')
    enlarged.dataset.year=canvas.dataset.year
    enlarged.frame=null
    bar.querySelector('strong').textContent=original
    viewer.showModal()
    animate()
   }else open(current)
  }
 })
 const cover=document.querySelector('.cover')
 const change=document.querySelector('.changeCover')
 function swap(mode){
  cover.classList.toggle('collage',mode)
  change.textContent=mode?'Обложка 1/2 · Город →':'Обложка 2/2 · Архив →'
 }
 let first=true
 try{first=localStorage.getItem('cover')!=='city'}catch{}
 swap(first)
 change.onclick=()=>{
  const mode=!cover.classList.contains('collage')
  swap(mode)
  try{localStorage.setItem('cover',mode?'archive':'city')}catch{}
  play('paper')
 }
 document.querySelectorAll('.cuttings button').forEach(b=>b.onclick=()=>open(b.dataset.key))
}
