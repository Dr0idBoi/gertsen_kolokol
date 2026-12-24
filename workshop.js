import {routeMap} from './routes.js'
import {play} from './sound.js'
export function workshop(){
 const $=s=>document.querySelector(s)
 function task(year,title,help,html){
  const el=$('#task'+year)
  el.innerHTML=`<small>Редакционная практика · ${year}</small><h3>${title}</h3><div class="help">${help}</div>${html}<output></output>`
  return el.querySelector('output')
 }
 const seal=task(1853,'Вы принимаете рукопись','Нажмите на зелёный или красный штамп под письмом. Можно и перетащить штамп прямо на лист.',
 `<div class="document" id="permit"><small>Вымышленное письмо · Россия</small><h3>О крепостном праве</h3>Прошу напечатать мои записки о жизни в имении. В России их не пропустили. Прошу не называть моего имени.<div class="stampSpace"><span>Место для печати</span><b></b></div></div>
 <div class="tools"><button class="tool allow">В печать</button><button class="tool deny">Отложить</button></div>`)
 let decision='Рукопись ждёт решения издателя.'
 const permit=$('#permit')
 function stamp(btn,x,y){
  play('seal')
  const ink=permit.querySelector('b')
  const allow=btn.classList.contains('allow')
  ink.className=allow?'allow':'deny'
  ink.textContent=btn.textContent
  const area=permit.getBoundingClientRect()
  const clamp=(n,limit,margin)=>Math.max(margin,Math.min(limit-margin,n))
  ink.style.left=clamp(x-area.left,area.width,ink.offsetWidth/2+8)/area.width*100+'%'
  ink.style.top=clamp(y-area.top,area.height,35)/area.height*100+'%'
  void ink.offsetWidth
  ink.classList.add('impact')
  decision=allow?'Рукопись о крепостном праве принята без подписи.':'Редакция отложила рукопись о крепостном праве.'
  seal.textContent=decision+(allow?' Печатать можно. Осталось безопасно доставить листки в Россию.':' Даже свободная типография решает, что печатать. Издатель может сначала запросить подробности.')
  compose()
 }
 for(const btn of document.querySelectorAll('.tool')){
  let start,ghost
  btn.onpointerdown=e=>{
   if(e.button!==0)return
   start=[e.clientX,e.clientY]
   btn.setPointerCapture(e.pointerId)
  }
  btn.onpointermove=e=>{
   if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])<5)return
   if(!ghost){
    ghost=btn.cloneNode(true)
    ghost.classList.add('ghost')
    ghost.tabIndex=-1
    btn.parentElement.append(ghost)
   }
   ghost.style.left=e.clientX+'px'
   ghost.style.top=e.clientY+'px'
  }
  btn.onpointerup=e=>{
   if(!start)return
   start=null
   if(ghost){
    ghost.remove();ghost=null
    if(permit.contains(document.elementFromPoint(e.clientX,e.clientY)))stamp(btn,e.clientX,e.clientY)
   }else btn.click()
  }
  btn.onpointercancel=()=>{ghost?.remove();ghost=null;start=null}
  btn.onclick=e=>{
   if(e.detail)return
   const box=permit.getBoundingClientRect()
   stamp(btn,box.left+box.width*.6,box.bottom-40)
  }
 }
 const original='Пять профилей на обложке «Полярной звезды»'
 const edit=task(1855,'Подпись к обложке','Напишите для современного читателя подпись к альманаху. Почему Герцен выбрал старое название? Можно взять за основу один из вариантов.',
 `<div class="document"><small>Лондон · 1855 · реконструкция</small><h3>Полярная звезда</h3>Пестель · Рылеев · Муравьёв-Апостол · Бестужев-Рюмин · Каховский</div><label>Ваша подпись<textarea rows="3" maxlength="120">${original}</textarea></label><button>О пяти профилях</button><button class="short">О названии</button>`)
 const headline=$('#task1855 textarea')
 function revise(){
  edit.textContent=headline.value.length+' / 120 · Подпись попадёт в итоговый спецвыпуск.'
  compose()
 }
 headline.oninput=revise
 $('#task1855 button').onclick=()=>{headline.value='На обложке «Полярной звезды» — пять казнённых декабристов.';revise()}
 $('.short').onclick=()=>{headline.value='Герцен возродил название альманаха Рылеева и Бестужева в память о декабристах.';revise()}
 const words='Наш корреспондент Иван Петров из Углича сообщает, что помещик приказал высечь дворового человека.'.split(' ')
 const cuts=task(1857,'Сохраните источник в тайне','Проведите по имени, фамилии и городу корреспондента. Нажмите повторно, чтобы открыть слово. Оставьте читателю суть сообщения.',
 `<div class="document"><small>Вымышленная заметка</small><h3>Письмо в «Колокол»</h3><div class="words">${words.map((w,i)=>`<button data-index="${i}" aria-pressed="false">${w}</button>`).join(' ')}</div></div>
 <button class="example">Показать пример</button><button class="clear">Восстановить</button>`)
 const tokens=[...document.querySelectorAll('.words button')]
 function redact(){
  const count=tokens.filter(b=>b.ariaPressed==='true').length
  cuts.textContent=[2,3,4,5].some(i=>tokens[i].ariaPressed!=='true')?'Проверьте, остались ли в тексте имя, фамилия или место жительства.':tokens.slice(6).some(b=>b.ariaPressed==='true')?'Данные скрыты. Проверьте, сохранился ли смысл жалобы.':'Имя и город скрыты. Проверьте, что смысл жалобы сохранился.'
  if(count){
   const visible=document.createElement('div')
   visible.className='proof'
   visible.textContent=tokens.filter(b=>b.ariaPressed!=='true').map(b=>b.textContent).join(' ')
   if(visible.textContent)cuts.append(visible)
  }
  compose()
 }
 const pad=$('.words')
 let paint,last
 function draw(e){
  const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-index]')
  if(!b||paint==null)return
  const n=+b.dataset.index
  for(let i=Math.min(last,n);i<=Math.max(last,n);i++)tokens[i].ariaPressed=paint
  last=n;redact()
 }
 pad.onpointerdown=e=>{
  if(!e.target.dataset.index||e.button!==0)return
  pad.setPointerCapture(e.pointerId)
  paint=String(e.target.ariaPressed!=='true')
  last=+e.target.dataset.index
  draw(e)
 }
 pad.onpointermove=draw
 pad.onlostpointercapture=()=>paint=null
 tokens.forEach(b=>b.onclick=e=>{if(!e.detail){b.ariaPressed=String(b.ariaPressed!=='true');redact()}})
 function preset(example){
  tokens.forEach((b,i)=>b.ariaPressed=String(example&&i>=2&&i<=5))
  redact()
 }
 $('.example').onclick=()=>preset(true)
 $('.clear').onclick=()=>preset(false)
 routeMap(task)
 const file=task(1859,'Прочитайте обе стороны','Откройте жалобу, документ и ответ. Затем напишите заголовок. Как сообщить о жалобе, не выдав обвинение за доказанный факт?',
 `<div class="events"><button>Жалоба</button><button>Документ</button><button>Ответ</button></div><div class="document"><small>Вымышленное дело · учебный разбор</small><h3></h3><div id="testimony"></div></div><label>Ваш заголовок для «Под суд!»<textarea rows="3" maxlength="110" placeholder="Крестьяне сообщают…"></textarea></label>`)
 const papers=[
 ['Письмо из деревни','Мы собрали деньги на починку моста и передали их старосте. Прошло полгода, мост разрушен. Думаем, староста оставил деньги себе.','В письме есть обвинение. Какие сведения можно проверить по бумагам?'],
 ['Расписка старосты','Получено от сельского общества на покупку леса для моста 35 рублей. Подпись старосты.','Расписка подтверждает получение денег. Она не показывает, куда они потрачены.'],
 ['Возражение старосты','Лес заказан у купца, деньги отданы ему вперёд. Сплав отложили до весны. Обещаю представить счёт.','Ответ оспаривает обвинение. Счёта пока нет. В заголовке можно сообщить о споре, а для проверки запросить подтверждение у купца.']]
 const tabs=[...document.querySelectorAll('#task1859 button')]
 function read(i){
  tabs.forEach((b,j)=>b.ariaPressed=String(i===j))
  $('#task1859 .document h3').textContent=papers[i][0]
  $('#testimony').textContent=papers[i][1]
  file.textContent=papers[i][2]
 }
 tabs.forEach((b,i)=>b.onclick=()=>{read(i);play('paper')})
 read(0)
 const verdict=$('#task1859 textarea')
 verdict.oninput=compose
 task(1867,'Выпустите свою газету','Это учебный спецвыпуск по мотивам шести глав. Дайте газете название. Если вернуться к заданиям и изменить правки, полоса обновится.',
 `<label>Название издания<input type="text" value="Герцен и «Колокол»" maxlength="36"></label>
 <div class="document edition"><small>Учебный спецвыпуск · 1853–1867</small><h3></h3><div class="columns"></div></div><button>Печать / PDF</button>`)
 const name=$('#task1867 input')
 function compose(){
  $('.edition h3').textContent=name.value.trim()||'Без названия'
  const columns=$('.columns')
  columns.replaceChildren()
  const texts=['Герцен открыл в Лондоне Вольную русскую типографию. '+decision,headline.value.trim()||'Заголовок снят.',tokens.map(b=>b.ariaPressed==='true'?'█'.repeat(Math.min(7,b.textContent.length)):b.textContent).join(' '),'Письма из России → лондонская типография → тайный ввоз → читатели в России.','«Под суд!» печатает частные жалобы и даёт место возражениям. '+verdict.value.trim(),'В Женеве завершился выпуск русскоязычного «Колокола». Присланные из России письма за десять лет стали основой публичного разговора.']
  texts.forEach((t,i)=>{
   const section=document.createElement('section')
   const year=document.createElement('a')
   year.href='#chapter'+(i+1)
   year.textContent=['1853','1855','1857','1858','1859','1867'][i]
   section.append(year,t)
   columns.append(section)
  })
 }
 name.oninput=compose
 $('#task1867 button').onclick=()=>window.print()
 revise();preset(false)
}
