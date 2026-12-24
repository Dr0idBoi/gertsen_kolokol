import {installGallery,credits} from './collection'
import {routeSources} from './routes'
import {references,chapters,captions,jobs} from './report'
import {pressPhoto} from './print-art'
import {portraits} from './portraits'
import {motion} from './motion'
import {street} from './street'
import {play} from './sound'
import {illustrate} from './scenes'
import {workshop} from './workshop'
import './archive.css'
import './desk.css'
import './motion.css'
import './collection.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/ibm-plex-mono/700.css'
import '@fontsource/ibm-plex-serif/400.css'
import '@fontsource/press-start-2p/400.css'
import {city} from './city'
const $=s=>document.querySelector(s)
city($('canvas'))
const k=[102,108,120,112,120,108,102,102,102]
const o=[60,126,102,102,102,102,102,126,60]
const l=[30,62,54,54,54,54,54,102,102]
const letters=[k,o,l,o,k,o,l]
letters.forEach((rows,i)=>rows.forEach((bits,y)=>{
 for(let x=0;x<7;x++)if(bits & (64>>x))$('#title').innerHTML+='<rect x="'+(i*8+x)+'" y="'+y+'" width="1" height="1"/>'
}))
const sources=[
...references,...routeSources,...credits,
['yottasounds · CC0','Клавиша пишущей машинки','https://freesound.org/people/yottasounds/sounds/380138/'],
['eddies2000 · CC0','Штамп, фрагмент записи','https://freesound.org/people/eddies2000/sounds/448474/'],
['Kenney RPG Audio · CC0','Шелест страниц, Book Flip 1 и 2','https://github.com/Boyquotes/kenney-rpg-audio-for-godot'],
['Papers, Please · Lucas Pope','Визуальные референсы проекта','https://papersplea.se/']]
const ref=i=>`<a href="${sources[i][2]}" target="_blank" rel="noopener">${sources[i][0]} ↗</a>`
chapters.forEach(([date,place,title,body,refs],i)=>{
 const id='chapter'+(i+1)
 $('.timeline').innerHTML+=`<a href="#${id}">${date}</a>`
 $('#story').insertAdjacentHTML('beforeend',`<article id="${id}"><div class="paper"><div class="folio">
 <div class="meta">Дело № 0${i+1} / ${place}<strong>${date}</strong></div>
 <h2>${title}</h2>
 <figure><canvas width="480" height="192" data-year="${date}" aria-label="${captions[i]}" role="img"></canvas><figcaption>${captions[i]}</figcaption></figure><a class="job" href="#task${date}">${jobs[i]} ↓</a></div><div class="reading">
 <p>${body.split('\n\n').join('</p><p>')}</p>
 <aside id="task${date}"></aside>
 <div class="refs">${refs.map(ref).join('')}</div>
 ${i<5?`<a class="next" href="#chapter${i+2}"><span>Следующее дело · ${chapters[i+1][0]}<br><b>${chapters[i+1][2]}</b></span> ➜</a>`:'<a class="next" href="#top">Вернуться на обложку ↑</a>'}
 </div></div></article>`)
})
workshop()
pressPhoto()
const faces=portraits()
faces(0)
const viewer=document.createElement('dialog')
viewer.className='viewer'
viewer.innerHTML='<div class="bar"><strong></strong><button aria-label="Закрыть">×</button></div><canvas width="480" height="192"></canvas>'
document.body.append(viewer)
viewer.onclick=e=>{if(e.target===viewer||e.target.closest('.bar button'))viewer.close()}
const enlarged=viewer.querySelector('canvas')
const scenes=[...document.querySelectorAll('figure canvas')]

const cover=$('.cover canvas')
const streets=street(cover)
streets(0)
const cache=new Map()
function coverMotion(){
 if(cover.parentElement.classList.contains("collage")||cover.getBoundingClientRect().bottom<0||viewer.open)return
 streets(reduced.matches?0:tick)
 const index=reduced.matches?0:Math.floor(tick/2)%24
 if(!cache.has(index)){
  const scratch=document.createElement('canvas')
  scratch.width=540;scratch.height=290
  city(scratch,index*Math.PI/6)
  cache.set(index,scratch.getContext('2d').getImageData(276,0,175,82))
 }
 cover.getContext('2d').putImageData(cache.get(index),276,0)
}
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const paused=motion(chapters,reduced)
let tick=0
installGallery(viewer,scenes,enlarged,animate)
scenes.push(enlarged)
function animate(){
 for(const canvas of scenes){
  if(viewer.open&&canvas!==enlarged)continue
  const {top,height}=canvas.getBoundingClientRect()
  if(!height||top>innerHeight || top+height<0)continue
  const frame=reduced.matches?0:tick
  if(canvas.frame!==frame){
   illustrate(canvas,canvas.dataset.year,frame)
   canvas.frame=frame
  }
 }
}
setInterval(()=>{
 if(!document.hidden&&!paused()){tick++;coverMotion();animate();faces(tick)}
},100)
const observer=new IntersectionObserver(entries=>{
 for(const item of entries)if(item.isIntersecting){
  item.target.classList.add('arrived')
  observer.unobserve(item.target)
 }
},{threshold:0.12})
document.querySelectorAll('.folio,figure,aside,.reading,.next').forEach(el=>observer.observe(el))
addEventListener('resize',animate)
reduced.addEventListener('change',()=>{coverMotion();animate()})
document.fonts.ready.then(animate)
const modal=$('dialog')
document.querySelectorAll('[data-show]').forEach(btn=>btn.onclick=()=>{
 const menu=btn.dataset.show==='menu'
 $('.bar strong').textContent=btn.textContent
 $('#list').innerHTML=menu?chapters.map(([year,,title],i)=>`<a href="#chapter${i+1}"><b>${year}</b>${title}</a>`).join(''):sources.map((s,i)=>`<div>${ref(i)}<small>${s[1]}</small></div>`).join('')
 modal.showModal()
})
modal.onclick=e=>{if(e.target===modal||e.target.closest('button,a'))modal.close()}
const links=[...document.querySelectorAll('.timeline a')]
let previous=-1, pageTimer
function update(){
 animate()
 const distance=document.documentElement.scrollHeight-innerHeight
 $('progress').value=distance>0?scrollY/distance:0
 if(matchMedia('print').matches)return
 let active=-1
 links.forEach((a,i)=>{if($(a.hash).getBoundingClientRect().top<innerHeight*.45)active=i})
 if(active!==previous){
  previous=active
  clearTimeout(pageTimer)
  if(active>=0)pageTimer=setTimeout(()=>play('paper'),160)
 }
 links.forEach((a,i)=>{
  a.classList.toggle('active',active===i)
  a.classList.toggle('passed',i<active)
 })
 $('.timeline').style.setProperty('--along',Math.max(0,active)*20+'%')
}
addEventListener('scroll',update)
update()
