const icons=[
 ['....####....','...######...','....####....','.....##.....','.....##.....','..########..','.##########.','............','.##########.'],
 ['.........##.','........###.','.......###..','......###...','.....###....','....###.....','...###......','...##.......','..#..######.'],
 ['.##########.','............','.######.###.','............','############','############','............','.###.######.'],
 ['..########..','..#......#..','..#.####.#..','..########..','.##########.','##.#.#.#.###','###.#.#.#.##','##..####..##','############'],
 ['.####.......','######......','############','#..........#','#..######..#','#..........#','#..........#','#..........#','############'],
 ['..##########','..#........#','###.######.#','#.#........#','#.#.##.###.#','#.#.##.....#','#.#....###.#','#.#........#','############']
]
export function motion(chapters,reduced){
 const pause=document.querySelector('#pause')
 const root=document.documentElement
 let stopped=false
 try{stopped=localStorage.getItem('bureau-motion')==='off'}catch{}
 function sync(){
  root.classList.toggle('still',stopped||reduced.matches)
  pause.hidden=reduced.matches
  pause.setAttribute('aria-pressed',String(stopped))
  pause.title=stopped?'Включить анимацию':'Приостановить анимацию'
  pause.setAttribute('aria-label',pause.title)
 }
 sync()
 pause.onclick=()=>{
  stopped=!stopped
  try{localStorage.setItem('bureau-motion',stopped?'off':'on')}catch{}
  sync()
 }
 reduced.addEventListener('change',sync)
 document.querySelectorAll('.job').forEach((a,i)=>{
  const canvas=document.createElement('canvas')
  canvas.width=12;canvas.height=9;canvas.ariaHidden='true'
  const pen=canvas.getContext('2d')
  pen.fillStyle='#ffedc8'
  icons[i].forEach((row,y)=>[...row].forEach((p,x)=>{if(p==='#')pen.fillRect(x,y,1,1)}))
  a.prepend(canvas)
 })
 const curtain=document.createElement('div')
 curtain.className='shutter'
 curtain.ariaHidden='true'
 curtain.innerHTML='<div><small></small><strong></strong></div>'
 document.body.append(curtain)
 let turn
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#chapter"]')
  if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||root.classList.contains('still'))return
  const i=Number(a.hash.slice(8))-1
  const target=document.getElementById(a.hash.slice(1))
  if(!target||!chapters[i])return
  e.preventDefault()
  clearTimeout(turn)
  curtain.classList.remove('closing')
  curtain.querySelector('small').textContent='Бюро печати  /  Дело № 0'+(i+1)
  curtain.querySelector('strong').textContent=chapters[i][0]
  void curtain.offsetWidth
  curtain.classList.add('closing')
  turn=setTimeout(()=>{
   if(location.hash!==a.hash)history.pushState(null,'',a.hash)
   target.scrollIntoView({behavior:'instant'})
   target.tabIndex=-1
   target.focus({preventScroll:true})
  },235)
 })
 curtain.onanimationend=e=>{if(e.target===curtain)curtain.classList.remove('closing')}
 return ()=>stopped||reduced.matches
}
