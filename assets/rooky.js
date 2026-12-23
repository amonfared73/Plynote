import {speakFa} from "./fa.js"
import {coach,spoken} from './coach.js'
const $=id=>document.getElementById(id)
const dialog=$('coachDialog'),avatar=$('rooky')
avatar.innerHTML=`<svg viewBox="-5 -9 100 110" aria-hidden="true">
<defs>
 <linearGradient id="enamel"><stop stop-color="#053929"/><stop offset=".18" stop-color="#72efae"/><stop offset=".35" stop-color="#0aab6d"/><stop offset=".75" stop-color="#006441"/><stop offset="1" stop-color="#00281e"/></linearGradient>
 <linearGradient id="shades" x2=".6" y2="1"><stop stop-color="#656564"/><stop offset=".36" stop-color="#111"/><stop offset=".55" stop-color="#383839"/><stop offset=".56" stop-color="#080808"/></linearGradient>
</defs>
<g id="breath"><g id="gesture"><g id="pose" transform="rotate(-7 45 50)">
 <path fill="url(#enamel)" stroke="#82f7be" stroke-width="1.5" d="M12 9Q12 6 28 6V18H37V5H54V18H63V6Q78 6 78 9V30L68 38Q62 65 74 77L78 86Q46 96 12 86L16 77Q28 65 22 38L12 30Z"/>
 <path d="M13 30Q45 26 77 30M16 78Q45 86 74 78" stroke="#014532" stroke-width="4" fill="none"/>
 <path fill="url(#enamel)" stroke="#84eeb3" d="M12 84Q45 93 78 84L83 91Q45 101 7 91Z"/>
 <g id="eyes" fill="#fcfffa">
  <ellipse cx="28" cy="45" rx="9" ry="10"/><ellipse cx="62" cy="45" rx="9" ry="10"/>
  <g fill="#092b24"><ellipse cx="30" cy="46" rx="5" ry="7"/><ellipse cx="64" cy="46" rx="5" ry="7"/></g>
  <circle cx="32" cy="43" r="2"/><circle cx="66" cy="43" r="2"/>
 </g>
 <g id="glasses">
 <g id="specs" stroke="#142925" stroke-width="3.5" fill="none">
  <path d="M7 41L14 42M41 44Q45 40 49 44M76 42L83 41"/>
  <g fill="#ddffff" fill-opacity=".12">
   <circle cx="27" cy="45" r="14"/><circle cx="63" cy="45" r="14"/>
  </g>
  <path d="M17 42Q18 36 24 35M53 42Q54 36 60 35" stroke="white" stroke-opacity=".8" stroke-linecap="round" stroke-width="2"/>
 </g>
 <g id="sunglasses">
 <path d="M39 42Q45 38 51 42" stroke="#ffcd69" stroke-width="5"/>
 <path fill="url(#shades)" stroke="#0a0c0b" stroke-width="3" d="M10 37Q24 33 41 37Q42 55 31 56Q14 59 10 37ZM49 37Q64 33 80 37Q76 59 59 56Q48 55 49 37Z"/>
 <path d="M14 39h4M72 39h4" stroke="#ffda86" stroke-width="2.5"/>
 <path id="glint" fill="#fffde1" d="M69 30L71 39 80 41 71 43 69 52 67 43 58 41 67 39Z"/>
 </g>
 </g>
 <path id="smirk" fill="#031e17" stroke="#031e17" stroke-width="2" stroke-linecap="round"/>
</g></g></g></svg>Rooky`
const mouths={hype:'M28 61Q47 67 65 57Q52 92 28 61',sad:'M32 71Q45 50 61 71Q45 61 32 71',cool:'M39 66Q52 70 61 61Q54 73 39 66',think:'M43 69Q48 63 55 67',shock:'M47 64a4 5 0 1 0 8 0a4 5 0 1 0 -8 0',win:'M35 62Q48 67 61 60Q53 84 35 62'}
const face=avatar.querySelector('svg'),puzzleAvatar=$('pRooky')
export function puzzleReaction(mood,cheer='',keepSpeaking=false){
 if(!keepSpeaking)silence()
 if(!mood){
  avatar.prepend(face)
  react(model?.mood||'cool',false)
  return
 }
 if(face.parentNode!==puzzleAvatar)puzzleAvatar.append(face)
 puzzleAvatar.dataset.mood=mood
 react(mood,true)
 if(cheer&&enabled&&voice&&!document.hidden&&!$('drawer').open)
  read(cheer,mood==='hype'?'hype':'win',170)
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
// Wait until the drawer is gone so the change is visible, even on narrow screens.
const specs=$('specs'),shades=$('sunglasses')
let worn
function changeGlasses(){
 const next=document.documentElement.classList.contains('light')?shades:specs
 if(next===worn)return
 const old=worn
 worn=next
 for(const pair of [specs,shades]){
  pair.getAnimations().forEach(a=>a.cancel())
  pair.style.opacity=pair===next?'1':'0'
 }
 if(!old||reduced.matches||!face.getClientRects().length)return
 old.animate([
  {opacity:1,transform:'none'},
  {opacity:1,transform:'translateY(3px) rotate(4deg)'},
  {opacity:0,transform:'translateY(-21px) rotate(-12deg)'}
 ],{delay:160,duration:320,fill:'backwards',easing:'ease-in'})
 next.animate([
  {opacity:0,transform:'translateY(-21px) rotate(10deg)'},
  {opacity:1,transform:'translateY(4px) rotate(-3deg)',offset:.7},
  {opacity:1,transform:'none'}
 ],{delay:440,duration:400,fill:'backwards',easing:'ease-out'})
}
changeGlasses()
$('drawer').addEventListener('close',changeGlasses)
reduced.addListener(()=>[specs,shades].forEach(pair=>pair.getAnimations().forEach(a=>a.cancel())))
const reactions={
 sad:['scaleY(.9) rotate(-5deg)','scaleY(.94) rotate(3deg)'],
 cool:['scaleY(.91)','scaleY(1.025)'],
 think:['rotate(-6deg)','rotate(-4deg)','rotate(2deg)'],
 shock:['translateY(-3px) rotate(6deg)','rotate(-4deg)','rotate(2deg)'],
 hype:['scale(1.08,.81)','translateY(-8px) rotate(-11deg) scale(1.04)','rotate(9deg) scale(1.03,.96)','translateY(-6px) rotate(-7deg)','rotate(5deg)','rotate(-4deg)'],
 win:['scaleY(.88)','translateY(-7px) rotate(5deg)','scaleY(.94)','translateY(-2px)']
}
let active=[]
function settle(){
 active.forEach(a=>a.cancel())
 active=[]
}
reduced.addListener(settle)
function react(mood,play){
 settle()
 face.parentNode.classList.toggle('hype',mood==='hype')
 $('smirk').setAttribute('d',mouths[mood])
 $('pose').setAttribute('transform','rotate('+(mood==='think'?-10:mood==='shock'?6:-5)+' 45 50)')
 if(!play||!enabled||reduced.matches||document.hidden)return
 const duration={hype:1390,sad:680,cool:380,think:770,win:720,shock:490}[mood]
 function motion(id,frames,delay=0){
  active.push($(id).animate({transform:['none',...frames,'none']},
   {duration,delay,easing:'ease-in-out'}))
 }
 motion('gesture',reactions[mood])
 motion('glasses',mood==='hype'?['translateY(4px)','translateY(-8px) rotate(-9deg)','translateY(4px) rotate(5deg)','translateY(-3px)','translateY(2px)']:mood==='think'?['translateY(5px) rotate(3deg)','translateY(4px)']:
  ['translateY(-3px)','translateY(2px)'],55)
 motion('smirk',[mood==='shock'?'scale(1.45)':'scale(.8,.55)','scale(1.06,1.14)'])
}
let previous,model,review,sequence,enabled=true
try{enabled=localStorage.getItem('coach')!=='off'}catch{}
let voice=false,serial=0,activeVoice=0,waiting,watchdog
try{voice=localStorage.getItem('rookyVoice')==='on'}catch{}
const switchVoice=$('voiceSwitch')
export const speaking=()=>!!activeVoice
function syncVoice(){
 switchVoice.disabled=!enabled
 switchVoice.setAttribute('aria-pressed',String(enabled&&voice))
}
function silence(){
 clearTimeout(waiting);clearTimeout(watchdog)
 if(activeVoice)window.Phone?.stopVoice?.()
 activeVoice=0
 face.classList.remove('talking')
}
function voiceError(){
 const message=window.Phone?.speak?'Install an offline English voice in Android speech settings.':'Offline speech is available in the Android app.'
 if($('trainer').open)$('pmsg').append(document.createTextNode(' '+message))
 else if(dialog.open)$('voiceNote').textContent=message
 else{
  $('speechNotice').textContent=message
  setTimeout(()=>$('speechNotice').textContent='',5000)
 }
}
window.rookySpeech=(id,state)=>{
 if(id!==activeVoice)return
 if(state==='start'){face.classList.add('talking');return}
 activeVoice=0
 silence()
 if(state==='error')voiceError()
}
function read(text,mood,delay=0){
 silence()
 const id=activeVoice=++serial
 waiting=setTimeout(()=>{
  if(document.hidden)return silence()
  if(!window.Phone?.speak){silence();voiceError();return}
  watchdog=setTimeout(silence,delay?16000:90000)
  const lang=document.documentElement.lang
  Phone.speak(lang==='fa'?speakFa(text):spoken(text),mood,id,lang)
 },delay)
}
switchVoice.onclick=()=>{
 voice=!voice
 try{localStorage.setItem('rookyVoice',voice?'on':'off')}catch{}
 syncVoice()
}
$('drawer').addEventListener('close',()=>{
 if(enabled&&voice&&switchVoice.dataset.preview==='yes'&&!document.querySelector('dialog[open]'))
  read(model?.text||'I’m Rooky. Let’s take a look.',model?.mood||'cool',180)
 delete switchVoice.dataset.preview
})
switchVoice.addEventListener('click',()=>{switchVoice.dataset.preview='yes'})
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()})
new MutationObserver(()=>{
 if(document.querySelector('dialog[open]:not(#trainer)'))silence()
}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
function toggle(){
 syncVoice()
 $('feedback').classList.toggle('coaching',enabled)
 $('coachSwitch').setAttribute('aria-pressed',String(enabled))
 avatar.hidden=!enabled
 puzzleAvatar.hidden=!enabled
}
toggle()
react('cool',false)
let fallback=''
$('coachSwitch').onclick=()=>{
 enabled=!enabled;toggle()
 try{localStorage.setItem('coach',enabled?'on':'off')}catch{}
 $('why').textContent=enabled?model?.text||fallback:fallback
}
export function narrate(p,before,inLine,next,original){
 fallback=original
 if(p!==previous||review!==p.review||sequence!==inLine){
  silence()
  previous=p;review=p.review;sequence=inLine
  model=coach(p,before,inLine,next)
  if(voice&&enabled&&before&&(inLine||review)&&!document.hidden&&!document.querySelector("dialog[open]"))read(model.text,model.mood,240)
  // Engine reports can repeat for a position. Celebrate only on a fresh verdict or revisit.
  if(!inLine&&review?.title==='Brilliant')brilliantLanding($('board'),p)
  react(model.mood,!!before&&(inLine||!!review))
 }
 $('why').textContent=enabled?model.text:fallback
}
export function setupCoach(pause){
 avatar.onclick=()=>{
  pause()
  $('coachTitle').textContent='Rooky · '+(previous?.san||'Game Analysis')
  $('coachNotes').replaceChildren()
  const notes=model?.details||[model?.text||'Load a game and pick a move. Tap me for a closer look or to listen.']
  for(const text of new Set([...notes,sequence?'':fallback].filter(Boolean))){
   const el=document.createElement('p');el.textContent=text;$('coachNotes').append(el)
  }
  $('voiceNote').textContent=''
  dialog.showModal()
 }
 $('coachClose').onclick=()=>dialog.close()
 $('listen').onclick=()=>read($('coachNotes').innerText,model?.mood||'cool')
 dialog.onclose=silence
}

export function brilliantLanding(board,move){
 const square=board.querySelector('[data-square="'+move.to+'"]')
 const piece=square?.querySelector('span:not(.ghost)')
 if(piece){
  const flight=piece.getAnimations?.()[0]
  const remaining=flight?flight.effect.getComputedTiming().endTime-(flight.currentTime||0):0
  square.style.setProperty('--arrival',Math.max(0,remaining-125)+'ms')
  square.classList.add('brilliance')
 }
}
