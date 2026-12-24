// Local CC0 recordings. No network request is needed after loading the page.
const toggle=document.querySelector('#sound')
const playing=new Set()
let enabled=true, ready=false, flip=0
try{enabled=localStorage.getItem('bureau-audio')!=='off'}catch{}
const samples={}
for(const [id,file,volume] of [
 ['key','key.mp3',.28],['seal','seal.mp3',.65],
 ['paper0','paper1.ogg',.14],['paper1','paper2.ogg',.26]
]){
 const pool=Array.from({length:id==='key'?4:1},()=>{
  const sound=new Audio(new URL(`./public/sounds/${file}`,import.meta.url).href)
  sound.volume=volume
  sound.onended=()=>playing.delete(sound)
  return sound
 })
 samples[id]=pool
}
function sync(){
 toggle.ariaPressed=String(enabled)
 toggle.title=enabled?'Выключить звук':'Включить звук'
 toggle.setAttribute('aria-label',toggle.title)
}
sync()
export function play(id){
 if(!enabled||!ready||document.hidden)return
 if(id==='paper')id+=flip++%2
 const pool=samples[id]
 const sound=pool.shift()
 pool.push(sound)
 sound.currentTime=0
 playing.add(sound)
 sound.play().catch(()=>playing.delete(sound))
}
function silence(){
 for(const sound of playing)sound.pause()
 playing.clear()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()})
for(const event of ['pointerdown','keydown','click'])document.addEventListener(event,()=>ready=true,{capture:true,once:true})
toggle.onclick=()=>{
 enabled=!enabled
 try{localStorage.setItem('bureau-audio',enabled?'on':'off')}catch{}
 sync()
 if(enabled)play('key')
 else silence()
}
document.addEventListener('input',e=>{
 if(e.target.matches('textarea,input[type=text]'))play('key')
})
document.addEventListener('animationstart',e=>{
 if(e.animationName==='land')setTimeout(()=>{
  const rect=e.target.getBoundingClientRect()
  if(rect.top>95&&rect.top<innerHeight)play('seal')
 },260)
})
