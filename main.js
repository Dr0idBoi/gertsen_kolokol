import {passage,panoramas} from './panorama.js'
import {installGallery,credits} from './collection.js'
import {routeSources,routeMap} from './routes.js'
import {references,chapters} from './report.js'
import './sound.js'
import {motion} from './motion.js'
import {workshop} from './workshop.js'
const $=s=>document.querySelector(s)
const k=[102,108,120,112,120,108,102,102,102]
const o=[60,126,102,102,102,102,102,126,60]
const l=[30,62,54,54,54,54,54,102,102]
const letters=[k,o,l,o,k,o,l]
letters.forEach((rows,i)=>rows.forEach((bits,y)=>{
 for(let x=0;x<7;x++)if(bits & (64>>x))$('#title').innerHTML+='<rect x="'+(i*8+x)+'" y="'+y+'" width="1" height="1"/>'
}))
const sources=[
...references,...routeSources,
['А. И. Герцен · собрание сочинений, том XVII','О предложении Огарёва выпускать «Колокол» · PDF','https://imwerden.de/pdf/herzen_ss_v_30_tt_tom_17_1959_text.pdf#page=86'],
['Библиотека имени Горького','Первый номер «Полярной звезды» и его оформление','https://www.gorkilib.ru/events/165-let-nazad-vyshel-pervyy-nomer-almanakha-polyarnaya-zvezda'],
['Российская национальная библиотека','Французское издание и русское прибавление','https://nlr.ru/res/inv/ukazat55/cat_show.php?rid=16970'],
...credits,
['yottasounds · CC0','Клавиша пишущей машинки','https://freesound.org/people/yottasounds/sounds/380138/'],
['eddies2000 · CC0','Штамп, фрагмент записи','https://freesound.org/people/eddies2000/sounds/448474/'],
['Papers, Please · Lucas Pope','Визуальные референсы проекта','https://papersplea.se/']]
const ref=i=>`<a href="${sources[i][2]}" target="_blank" rel="noopener">${sources[i][0]} ↗</a>`
chapters.forEach(([date,place,title,body,refs],i)=>{
 const id='chapter'+(i+1)
 $('.timeline').innerHTML+=`<a href="#${id}">${date}</a>`
 $('#story').insertAdjacentHTML('beforeend',`<article id="${id}"><div class="paper"><div class="folio">
 <div class="meta">Дело № 0${i+1} / ${place}<strong>${date}</strong></div>
 <h2>${title}</h2>
 <figure><figcaption></figcaption></figure></div><div class="reading">
 <p>${body.split('\n\n').join('</p><p>')}</p>
 ${i===3?'<details id="delivery"><summary>Карта доставки «Колокола»</summary></details>':''}
 <div class="refs">${refs.map(ref).join('')}</div>
 ${i<5?`<a class="next" href="#passage${i+1}"><span>Следующее дело · ${chapters[i+1][0]}<br><b>${chapters[i+1][2]}</b></span> ➜</a>`:'<a class="next" href="#issues">Разобрать первые листы ↓</a>'}
 </div></div></article>${i<5?passage(i):''}`)
})
workshop()
routeMap(document.querySelector('#delivery'))
const viewer=document.createElement('dialog')
viewer.className='viewer'
viewer.innerHTML='<div class="bar"><strong></strong><button aria-label="Закрыть">×</button></div>'
document.body.append(viewer)
viewer.onclick=e=>{if(e.target===viewer||e.target.closest('.bar button'))viewer.close()}
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const paused=motion(chapters,reduced)
installGallery(viewer)
const animate=panoramas(paused)
document.querySelector('#pause').addEventListener('click',animate)
const observer=new IntersectionObserver(entries=>{
 for(const item of entries)if(item.isIntersecting){
  item.target.classList.add('arrived')
  observer.unobserve(item.target)
 }
},{threshold:0.12})
document.querySelectorAll('.folio,figure,aside,.reading,.next').forEach(el=>observer.observe(el))
addEventListener('resize',animate)
reduced.addEventListener('change',animate)
document.fonts.ready.then(animate)
const modal=$('dialog')
document.querySelectorAll('[data-show]').forEach(btn=>btn.onclick=()=>{
 const menu=btn.dataset.show==='menu'
 $('.bar strong').textContent=btn.textContent
 $('#list').innerHTML=menu?chapters.map(([year,,title],i)=>`<a href="#chapter${i+1}"><b>${year}</b>${title}</a>`).join('')+'<a href="#issues">Разбор первых листов ↓</a>':sources.map((s,i)=>`<div>${ref(i)}<small>${s[1]}</small></div>`).join('')
 modal.showModal()
})
modal.onclick=e=>{if(e.target===modal||e.target.closest('button,a'))modal.close()}
const links=[...document.querySelectorAll('.timeline a')]
function update(){
 animate()
 const distance=document.documentElement.scrollHeight-innerHeight
 $('progress').value=distance>0?scrollY/distance:0
 if(matchMedia('print').matches)return
 let active=-1
 links.forEach((a,i)=>{if($(a.hash).getBoundingClientRect().top<innerHeight*.45)active=i})
 links.forEach((a,i)=>{
  a.classList.toggle('active',active===i)
  a.classList.toggle('passed',i<active)
 })
 $('.timeline').style.setProperty('--along',Math.max(0,active)*20+'%')
}
addEventListener('scroll',update)
update()
