// Each note specifies start offset, initial Hz, final Hz, duration and peak gain.
const cues={
 move:[[0,680,345,.075,.085],[0,1320,890,.034,.025]],
 capture:[[0,760,455,.048,.075],[.047,460,210,.096,.098],[.047,985,620,.05,.034]],
 check:[[0,740,740,.126,.055],[.058,988,988,.15,.046]],
 mate:[[0,784,784,.14,.05],[.083,587,587,.16,.055],[.17,392,392,.24,.065]]
}
const button=document.getElementById('sound')
let enabled=true,context
const active=new Set()
try{enabled=localStorage.getItem('sound')!=='off'}catch{}
function update(){
 button.setAttribute('aria-pressed',String(enabled))
 button.title=enabled?'Mute sounds':'Enable sounds'
}
function stop(){
 for(const note of active)note.stop()
 active.clear()
}
button.onclick=()=>{
 enabled=!enabled
 update()
 try{localStorage.setItem('sound',enabled?'on':'off')}catch{}
 if(enabled)playMove({san:''})
 else stop()
}
update()
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
export function playMove(move){
 stop()
 if(!enabled||!move||!window.AudioContext)return
 const cue=move.san.endsWith('#')?'mate':move.san.endsWith('+')?'check':move.captured?'capture':'move'
 try{
  context??=new AudioContext()
  if(context.state==='suspended')context.resume().catch(()=>{})
  const now=context.currentTime
  for(const [offset,hz,end,length,peak] of cues[cue]){
   const note=context.createOscillator(),gain=context.createGain(),t=now+offset
   note.frequency.setValueAtTime(hz,t)
   note.frequency.exponentialRampToValueAtTime(end,t+length)
   gain.gain.setValueAtTime(0,t)
   gain.gain.linearRampToValueAtTime(peak,t+.004)
   gain.gain.exponentialRampToValueAtTime(.0001,t+length)
   note.connect(gain).connect(context.destination)
   active.add(note)
   note.onended=()=>{active.delete(note);note.disconnect();gain.disconnect()}
   note.start(t)
   note.stop(t+length)
  }
 }catch{stop()}
}
