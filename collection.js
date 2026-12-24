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
export function installGallery(viewer){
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
 document.querySelectorAll('figure').forEach((frame,i)=>{
  const caption=frame.querySelector('figcaption')
  const picker=document.createElement('div')
  picker.className='album'
  const img=document.createElement('img')
  img.className='archival'
  img.loading='lazy'
  caption.before(img)
  const zoom=document.createElement('button')
  zoom.className='zoom'
  zoom.textContent='⛶'
  frame.append(zoom)
  if(albums[i].length>1)frame.after(picker)
  let current
  function select(key){
   current=key
   const item=collection[key]
   img.src=new URL(`./public/archive/${key}.jpg`,import.meta.url).href
   img.alt=item[0]
   img.dataset.key=key
   caption.textContent=item[1]
   zoom.setAttribute('aria-label','Увеличить · '+item[0])
   for(const b of picker.children)b.ariaPressed=String(b.dataset.key===key)

  }
  for(const key of albums[i]){
   const b=document.createElement('button')
   b.dataset.key=key
   b.textContent=({herzen:'Герцен',nikolay:'Огарёв',editors:'Вдвоём',ge:'Н. Ге'})[key]||'Скан'
   b.onclick=()=>{select(key);play('paper')}
   picker.append(b)
  }
  select(albums[i][0])
  img.onclick=zoom.onclick=()=>open(current)
 })
 document.querySelectorAll('.cuttings button').forEach(b=>b.onclick=()=>open(b.dataset.key))
}
