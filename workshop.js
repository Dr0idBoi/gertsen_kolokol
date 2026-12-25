import {collection} from './collection.js'
import {play} from './sound.js'

const pages={
 bell:[
  [30,1,40,11,'Название','Крупные буквы занимают почти всю высоту шапки. Как звон колокола собирает людей, так газета зовёт читателей к публичному разговору.'],
  [15,12,70,5,'Связь с альманахом','«Прибавочные листы к Полярной звезде». Оба издания выступали за свободу слова и освобождение крестьян. Пока собирали толстую книгу альманаха, газета успевала откликнуться на свежие известия.'],
  [37,17,26,5,'Девиз','Vivos voco! По-латыни это значит «Зову живых!». Короткий призыв под названием сразу задаёт тон разговора с читателем.'],
  [33,22,32,9,'Первый лист','1 июля 1857 года. Редакторы называли номер листом. Поначалу «Колокол» выходил ежемесячно, а с февраля 1858 года уже дважды в месяц.'],
  [1,22,31,9,'Лондонский адрес','Слева напечатан адрес издателя в Лондоне. В России газету приходилось прятать, а здесь можно было открыто указать, куда обращаться за изданием.'],
  [67,22,32,9,'Цена номера','Под адресами книгопродавцев стоит английская строка «Price six-pence». Один лист стоил шесть пенсов. Сравните с левой частью шапки, где указана периодичность издания.'],
  [6,32,38,53,'Стихи перед статьёй','Предисловие открывается стихами. Короткие строки сразу выделяются на фоне плотной прозы справа. Так литература, привычная читателю «Полярной звезды», вошла и в политическую газету.'],
  [50,52,49,7,'Программа редакции','Три строки начинаются словом «освобождение». Речь идёт о свободе слова от цензуры, крестьян от помещиков и податного населения от побоев. Повтор превращает перечень в призыв.'],
  [50,74,49,12,'Зачем нужна газета','В правой колонке редакторы объясняют, почему одной «Полярной звезды» мало. События сменяют друг друга слишком быстро, чтобы ждать следующей книги.'],
  [1,86,48,13,'Как читать полосу','Начало предисловия стоит под стихами. Дочитав левую колонку до конца, переведите взгляд наверх вправо. Там продолжается та же фраза о праве говорить.']
 ],
 court:[
  [2,1,96,7,'Помета над заголовком','Английские строки называют лист приложением к The Bell и указывают, что он предназначен для отправки за границу.'],
  [16,8,68,13,'«Под суд!»','Название звучит как требование. Герцен и Огарёв выносили жалобы на суд общественного мнения. Само появление имени на странице ещё не доказывало вину.'],
  [29,22,42,12,'Лист первый','1 октября 1859 года. У приложения была своя нумерация. Всего вышло 13 листов, последний датирован 22 апреля 1862 года.'],
  [2,35,48,9,'Заголовок обвинения','«Дело о преступном сообществе» — так редакция представляет конфликт. Обратите внимание, как оценка в заголовке предшествует самому документу.'],
  [2,44,48,5,'Голос редакции','Словами «Мы помещаем здесь» издатели обращаются к читателю. Дальше начинается публикация документа.'],
  [2,49,48,5,'Дата прошения','26 февраля 1858 года. Сравните с датой наверху. Между подачей прошения и его публикацией прошло больше полутора лет.'],
  [2,54,48,44,'Кто подал жалобу','В первой строке указаны город и занятие просителя. О петербургском купце и портном Егоре Малкове здесь пишут в третьем лице. Сравните с редакционным «мы» выше.'],
  [51,35,48,63,'Документ в двух колонках','Справа продолжается прошение. Суммы, даты и ссылки на законы позволяют проверить конкретные утверждения. Для полной картины нужен и ответ другой стороны.']
 ]
}

export function workshop(){
 const desk=document.createElement('section')
 desk.id='issues'
 desk.innerHTML=`<div class="issueHead">Архив • Читальный зал</div>
 <h2>Первые листы</h2>
 <p>Красные точки отмечают заголовки, даты и строки газеты. Нажмите на фрагмент. Карандаш обведёт его, а на полях появится пояснение.</p>
 <div class="sheets"><div class="facsimile"></div>
 <div class="marginNote">
 <div class="switches"><button data-page="bell">Колокол</button><button data-page="court">Под суд!</button></div>
 <div class="comment" aria-live="polite"></div>
 <button class="erase">Стереть пометки</button></div></div>`
 document.querySelector('#story').append(desk)
 const sheet=desk.querySelector('.facsimile'),note=desk.querySelector('.comment'),erase=desk.querySelector('.erase')
 const tabs=desk.querySelectorAll('[data-page]')
 function open(key){
  tabs.forEach(b=>b.ariaPressed=String(b.dataset.page===key))
  const [title,date]=collection[key]
  sheet.innerHTML=`<img src="./public/archive/${key}.jpg" alt="${title} · ${date}">`
  function explain(title,text){
   note.scrollTop=0
   note.innerHTML=`<strong>${title}</strong> <span>${text}</span>`
  }
  erase.onclick=()=>open(key)
  erase.disabled=true
  explain(title,date)
  pages[key].forEach(([x,y,w,h,label,info])=>{
   const b=document.createElement('button')
   b.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%`
   b.setAttribute('aria-label',label)
   b.ariaPressed='false'
   b.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M75 6 C32 -6 1 11 2 53 S41 104 70 93 S111 23 78 9 Q65 1 45 4"/></svg>'
   b.onclick=()=>{
    sheet.querySelector('.current')?.classList.remove('current')
    b.classList.add('current')
    b.ariaPressed='true'
    erase.disabled=false
    explain(label,info)
    play('key')
   }
   sheet.append(b)
  })
 }
 tabs.forEach(b=>b.onclick=()=>open(b.dataset.page))
 open('bell')
}

function manuscript(){
 const refs=document.querySelector('#chapter1 .refs')
 refs.insertAdjacentHTML('beforebegin',`<aside id="task1853"><small>Редакционная практика · 1853</small>
 <h3>Вы принимаете рукопись</h3><div class="help">Нажмите на штамп или перетащите его на письмо.</div>
 <div class="document" id="permit"><small>Вымышленное письмо · Россия</small><h3>О крепостном праве</h3>Прошу напечатать мои записки о жизни в имении. В России их не пропустили. Прошу не называть моего имени.<div class="stampSpace"><span>Место для печати</span><b></b></div></div>
 <div class="tools"><button class="tool allow">В печать</button><button class="tool deny">Отложить</button></div><output aria-live="polite"></output></aside>`)
 const seal=document.querySelector('#task1853 output')
 const permit=document.querySelector('#permit')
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
  const decision=allow?'Рукопись о крепостном праве принята без подписи.':'Редакция отложила рукопись о крепостном праве.'
  seal.textContent=decision+(allow?' Печатать можно. Осталось безопасно доставить листки в Россию.':' Даже свободная типография решает, что печатать. Издатель может сначала запросить подробности.')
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
}

export function exhibits(){
 manuscript()
 const press=document.querySelector('#chapter3 .reading')
 press.children[1].insertAdjacentHTML('afterend',`<aside class="press">
 <h3>Оттиск первого номера</h3>
 <div class="help">Проведите валиком вправо до края листа. Под ним появится шапка «Колокола».</div>
 <div class="platen"><img src="./public/archive/bell.jpg" alt="Шапка первого листа «Колокола»">
 <i></i><input aria-label="Положение печатного валика" type="range" min="0" max="100" value="15"></div>
 <output aria-live="polite"></output></aside>`)
 const roller=press.querySelector('input'),caption=press.querySelector('output')
 function print(){
  const n=+roller.value
  roller.parentElement.style.setProperty('--inked',n+'%')
  const text=n<48?'Слева указано, как часто выходит газета. В июле 1857 года редакция обещала один выпуск в месяц.':
   n<88?'Под названием видно «Прибавочные листы к Полярной звезде». Газета продолжала программу альманаха, но позволяла быстрее отвечать на письма.':
   'Лондон, 1 июля 1857 года. Справа напечатана цена одного листа — шесть пенсов. В середине стоит латинский призыв Vivos voco! — «Зову живых!»'
  if(caption.textContent!==text)caption.textContent=text
 }
 roller.oninput=print
 roller.onchange=()=>{if(+roller.value===100)play('seal')}
 print()

 const records=[
  ['26.02.1858','Петербург','Прошение Егора Малкова','Купец и портной Егор Малков подал прошение в Сенат. Дата сохранилась в заголовке документа, который позднее напечатали в Лондоне.','Дата составления документа не говорит о том, когда его получили издатели.'],
  ['01.08.1859','«Колокол» · № 49','Объявление в отделе «Смесь»','Искандер и Николай Огарёв объявили о новом приложении для частных дел. Они обещали напечатать возражение, если корреспондент ошибётся.','Объявление объясняет правила будущего приложения. Имя Искандер — псевдоним Герцена.'],
  ['01.10.1859','«Под суд!» · № 1','Жалоба выходит в печать','В первом листе приложения читатели увидели прошение Малкова. Между подачей жалобы и публикацией прошло больше полутора лет.','Заголовок уже говорит о «преступном сообществе». Сам документ передаёт позицию заявителя. Чтобы оценить обвинение, нужен и ответ другой стороны.']
 ]
 document.querySelector('#chapter5 .reading').children[2].insertAdjacentHTML('afterend',`<aside class="casebook">
 <h3>Дело Малкова</h3><div class="help">Откройте закладки по датам и проследите, как частная жалоба стала газетным материалом.</div>
 <div class="slips">${records.map(([day])=>'<button>'+day+'</button>').join('')}</div>
 <div class="fileLeaf" aria-live="polite"></div></aside>`)
 const leaf=document.querySelector('.fileLeaf'),tabs=document.querySelectorAll('.slips button')
 function show(i){
  const [,source,title,body,note]=records[i]
  tabs.forEach((b,j)=>b.ariaPressed=String(i===j))
  leaf.innerHTML=`<small>Лист 0${i+1} / ${source}</small><h4>${title}</h4>${body}<div>${note}</div>`
  if(!document.documentElement.classList.contains('still'))leaf.animate([{transform:'translateY(8px) rotate(-1deg)',opacity:.6},{transform:'none',opacity:1}],{duration:270})
 }
 tabs.forEach((b,i)=>b.onclick=()=>{show(i);play('key')})
 show(0)
}
