export const routeSources=[
 ['История русской журналистики XVIII–XIX веков','Способы доставки и распространители · с. 246','https://www.bsu.ru/content/page/1415/hec/ff/zapadov.pdf#page=246'],
 ['Natural Earth · Land 1:50m','Береговая линия карты · общественное достояние','https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/']
]
const cities=[
 ['Лондон',110,252,'Вольная русская типография печатала газету на тонкой бумаге. Номера складывали и передавали тем, кто отправлялся в Россию.'],
 ['Петербург',536,49,'В доставке участвовали моряки и агенты английских торговых фирм, у которых были отделения в Петербурге. Точное место высадки отдельного тиража неизвестно.'],
 ['Москва',639,150,'Студенты из кружка Петра Зайчневского наладили литографическое воспроизведение газеты. Один привезённый лист мог стать образцом для новых копий.'],
 ['Воронеж',661,247,'Воронежские семинаристы переписывали «Колокол» от руки и добавляли местные новости. Так у лондонской газеты появлялись местные версии.']
]
const routes=[
 ['Балтика','M110 252 L148 234 Q191 169 213 99 L241 95 L264 103 L277 129 L289 150 L294 166 L327 179 L369 158 L389 113 L399 69 L439 57 L478 51 L536 49','Моряки везли газету в порты Балтики. Путь на схеме огибает Данию и ведёт к Финскому заливу. В России принять посылку помогали связи торговых фирм.'],
 ['По суше','M110 252 Q170 300 267 249 T444 235 Q570 197 639 150','Экземпляры прятали в багаже, в том числе в ящиках с двойным дном. На западной границе помогали связи польских эмигрантов. Москва показана как один из центров распространения.'],
 ['В России','M536 49 Q623 67 639 150 Q630 210 661 247','Номера переходили из рук в руки. В Москве их размножали, в Воронеже переписывали. Линия соединяет известные места чтения, порядок передачи между ними условный.'],
 ['Ответ','M639 150 C510 88 336 327 110 252','В обратную сторону шли письма и документы. Например, 9 мая 1858 года Юрий Самарин написал Герцену из Москвы. Сведения и возражения снова попадали к редакторам.']
]
export function routeMap(details){
 details.insertAdjacentHTML('beforeend',`<aside><h3>Карта доставки «Колокола»</h3><p>Нажмите на город или путь. Линии показывают возможные направления доставки и переписки, а не маршрут одного номера.</p>
 <div class="paths">${routes.map(([name])=>'<button>'+name+'</button>').join('')}</div>
 <div class="atlas"><svg viewBox="0 0 798 456" aria-hidden="true">
 <defs><marker id="arrow" markerWidth="5" markerHeight="5" refX="5" refY="2.5" orient="auto"><path fill="#99251e" d="M0 0L5 2.5L0 5Z"/></marker></defs>
 <path class="track" marker-end="url(#arrow)"/><text x="312" y="130">Балтика</text><text x="286" y="379">ЕВРОПА</text></svg>
 ${cities.map(([name,x,y])=>`<button style="left:${x/7.98}%;top:${y/4.56}%"><span>${name}</span></button>`).join('')}</div>
 <label>Этап пути <b id="step"></b><input type="range" min="0" max="3" value="0"></label><output></output></aside>`)
 const output=details.querySelector("output")
 const root=output.parentElement
 output.setAttribute('aria-live','polite')
 const slider=root.querySelector('input'),line=root.querySelector('.track')
 const pins=root.querySelectorAll('.atlas button'),tabs=root.querySelectorAll('.paths button')
 function show(index,pin=-1){
  const [name,d,info]=routes[index]
  slider.value=index
  slider.setAttribute('aria-valuetext',name)
  root.querySelector('#step').textContent=(+index+1)+' / 4'
  line.setAttribute('d',d)
  tabs.forEach((b,j)=>b.ariaPressed=String(j===+index))
  pins.forEach((b,j)=>b.ariaPressed=String(j===pin))
  output.textContent=pin<0?info:cities[pin][3]
  if(!document.documentElement.classList.contains('still'))line.animate([{strokeDashoffset:64},{strokeDashoffset:0}],{duration:760})
 }
 slider.oninput=()=>show(slider.value)
 tabs.forEach((b,i)=>b.onclick=()=>show(i))
 pins.forEach((b,i)=>b.onclick=()=>show(slider.value,i))
 show(0)
}
