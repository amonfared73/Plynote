import './appearance.js'
import "./language.js"
import {setupCoach,narrate,speaking} from './rooky.js'
import {busy} from './activity.js'
import {setupTrainer} from './trainer.js'
import {balance} from './evaluation.js'
import './settings.js'
import {material} from './material.js'
import {playMove} from './sounds.js'
import {arrows} from './arrows.js'
import {paint} from './board.js'
import {setupLab} from './lab.js'
import {animateMove,tipKing} from './motion.js'
import {openings,grade} from './review.js'
import {Chess} from './chess.js'
const $=id=>document.getElementById(id), say=s=>$('note').textContent=s
let positions=[{fen:new Chess().fen()}],index=0,reverse=false,engine,job,token=0,failed=false
$('month').value=new Date().toISOString().slice(0,7)
$('openGame').onclick=()=>{
 $('drawer').close()
 if($('lab').open)$('lab').close()
 $('form').showModal();$('source').focus()}
$('pastePGN').onclick=async()=>{
 $('openGame').click()
 const field=$('source')
 field.select()
 const previous=field.value
 try{
  const text=window.Phone?.pastePGN?Phone.pastePGN():await navigator.clipboard.readText()
  if(!$('form').open||field.value!==previous)return
  if(!text?.trim())throw Error()
  field.value=text.trim()
  field.oninput()
  say('Pasted. Tap Analyze game to review.')
 }catch{say('Paste your PGN into the field above.')}
}
$('closeForm').onclick=()=>$('form').close()
$('info').onclick=()=>$('about').showModal()
$('closeAbout').onclick=()=>$('about').close()
$('flip').onclick=()=>{reverse=!reverse;draw()}
$('first').onclick=()=>show(0)
$('prev').onclick=()=>show(index-1)
$('next').onclick=()=>show(index+1)
$('end').onclick=()=>show(positions.length-1)
function badge(r){
 const icon=document.createElement('b')
 icon.className='rating'
 if(r){
  icon.textContent=r.mark
  icon.style.backgroundColor=r.color
  icon.title=r.title
  icon.setAttribute('aria-label',r.title)
 }
 return icon
}
let enabled=true
$('toggle').onclick=()=>{
 enabled=!enabled
 $('toggle').setAttribute('aria-pressed',String(enabled))
 report()
}
function showBadge(){
 arrows($('board'),positions[index],positions[index-1],reverse,enabled)
 const p=positions[index]
 if(!p.review||$('board').querySelector('.rating'))return
 $('board').querySelector('[data-square="'+p.to+'"]').append(badge(p.review))
}
function draw(){
 material($('material'),positions,index,saved,reverse)
 const p=positions[index],game=new Chess(p.fen)
 balance(p.fen,reverse,p,!!saved,game.isDraw())
 paint($('board'),game,p,reverse)
 showBadge()
}
let saved=null,timer=null
function pause(){
 clearTimeout(timer)
 timer=null
 if(saved)report()
}
setupCoach(pause)
function run(delay=3000){
 timer=setTimeout(function advance(){
  if(speaking()){timer=setTimeout(advance,150);return}
  timer=null
  show(index+1,true)
  if(saved&&index<positions.length-1)run()
 },delay)
 report()
}
$('play').onclick=()=>{
 if(timer)return pause()
 if(index===positions.length-1)show(0)
 run(350)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
for(const id of ['form','about','drawer'])$(id).addEventListener('focusin',pause)
$('sequence').onclick=()=>{
 if(saved){
  clearTimeout(timer);timer=null
  positions=saved.positions
  index=saved.index
  $('moves').replaceChildren(...saved.cards)
  saved=null
  show(index)
  return
 }
 const root=positions[Math.max(0,index-1)]
 if(!root.done||!root.bestSan)return
 const game=new Chess(root.fen),line=[{fen:root.fen}]
 const pv=root.pv?.[0]===root.best?root.pv:[root.best]
 for(const uci of pv){
  try{
   const move=game.move(uci)
   line.push({...move,fen:move.after})
  }catch{break}
 }
 if(line.length<2)return
 saved={positions,index,cards:Array.from($('moves').children),root,played:positions[index].san}
 positions=line
 index=0
 makeCards()
 show(0)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)run(1300)
}
function sequenceReport(){
 const p=positions[index],next=positions[index+1]
 $('grade').style.color='#acf0bd'
 $('grade').textContent='Stockfish sequence · '+(p.san||'Start')
 $('why').textContent=(saved.played?'Played '+saved.played+' · ':'')+'Stockfish chose '+saved.root.bestSan+'. '+(p.san?.endsWith('#')?'Checkmate.':next?'Next: '+next.san:'End of line.')
 narrate(p,positions[index-1],true,next,$('why').textContent)
 $('play').textContent=timer?'Pause':next?'Play':'Replay'
 $('line').textContent='Starting evaluation · '+saved.root.score+'  |  '+index+' of '+(positions.length-1)
 $('progress').textContent='Sequence'
}
function show(i,automatic=false){
 if(saved&&!automatic)pause()
 const previous=index
 const board=$('board')
 const old=new Map(Array.from(board.children,c=>[c.dataset.square,c.querySelector('span')]))
 index=Math.max(0,Math.min(i,positions.length-1));draw()
 if(Math.abs(previous-index)===1)animateMove(board,old,positions[Math.max(index,previous)],index<previous)
 if(index!==previous)playMove(positions[Math.max(index,previous)])
 if(index>previous)tipKing(board,index===previous+1)
 $('count').textContent=index+' / '+(positions.length-1)
 const m=$('moves');Array.from(m.children).forEach((b,k)=>b.className=k===index?'on':'')
 fitMoves()
 report();search()
}
function fitMoves(){
 const m=$('moves'),buttons=Array.from(m.children)
 if(!buttons.length)return
 const size=Math.max(1,Math.min(buttons.length,Math.floor(m.clientWidth/118)))
 const start=Math.max(0,Math.min(index-Math.floor(size/2),buttons.length-size))
 buttons.forEach((b,k)=>b.hidden=k<start||k>=start+size)
}
window.addEventListener('resize',fitMoves)
function report(){
 busy('review',!failed&&!saved&&!$('lab').open&&!$('trainer').open&&positions.length>1&&positions.some(p=>!p.done))
 if($('lab').open||$('trainer').open)return
 if(positions.length===1)return
 const current=positions[index]
 $('sequence').textContent=saved?'Back to game':'Show sequence'
 const root=positions[Math.max(index-1,0)]
 $('sequence').disabled=!saved&&!(root.done&&root.bestSan)
 $('play').hidden=!saved
 if(saved)return sequenceReport()
 for(let i=1;i<positions.length;i++){
  const a=positions[i-1],p=positions[i]
  if(!a?.done||!p?.done||p.review||!a.bestSan||p.cp==null)continue
  const r=p.review=grade(a,p)
  const button=$('moves').children[i]
  button.lastElementChild.replaceWith(badge(r))
  button.style.borderBottom='3px solid '+r.color
  button.setAttribute('aria-label',p.san+' '+r.title)
 }
 showBadge()
 const r=current.review

 $('grade').textContent=!index?'Starting position':r?current.san+'  '+r.mark+'  '+r.title:current.san+' · Reviewing…'
 const before=positions[index-1]
 if(enabled&&before?.bestSan&&before.best!==current.lan&&!current.san.endsWith('#')){
  const hint=document.createElement('b')
  hint.textContent=' · Best '+before.bestSan
  hint.style.color='#56ef98'
  $('grade').append(hint)
 }
 $('grade').style.color=r?.color||''
 $('why').textContent=!index?'Blue shows the move played, green the alternative and red a tactical reply.':r?.reason||''

 narrate(current,before,false,null,$('why').textContent)
 const p=positions[index]
 balance(p.fen,reverse,p)
 $('line').textContent=p.line||(failed?'Engine failed. Update Android System WebView.':'Analyzing…')
 $('progress').textContent='Stockfish · '+positions.filter(x=>x.done).length+' / '+positions.length
}
function search(){
 if($('trainer').open||$('lab').open||saved||job||failed||positions.length===1)return
 const p=!positions[index].done?positions[index]:(index&&!positions[index-1].done?positions[index-1]:positions.find(x=>!x.done))
 if(!p)return
 const g=new Chess(p.fen)
 if(g.isCheckmate()||g.isDraw()){p.cp=g.isCheckmate()?(g.turn()==="w"?-100000:100000):0;p.done=true;p.line=g.isCheckmate()?'Checkmate':'Draw';p.score=g.isCheckmate()?(g.turn()==='w'?'0–1':'1–0'):'½–½';report();return search()}
 if(!engine){
  engine=new Worker('stockfish-17.1-lite-single-03e3232.js')
  engine.onerror=()=>{failed=true;report()}
  engine.onmessage=({data})=>{
   if(!job)return
   if(data.startsWith('bestmove')){job.best=data.split(' ')[1]
    try{
     const reply=new Chess(job.fen).move(job.best)
     job.bestSan=reply.san
     job.threat=!!(reply.captured||reply.promotion||/[+#]$/.test(reply.san))
    }catch{}
    job.done=true;job=null;report();search();return}
   const r=data.match(/score (cp|mate) (-?\d+).* pv (.+)/)
   if(!r)return
   const c=new Chess(job.fen),v=Number(r[2])*(c.turn()==='w'?1:-1)
   job.cp=r[1]==='mate'?Math.sign(v)*100000:v
   job.score=(v>0?'+':'')+(r[1]==='mate'?'M'+v:(v/100).toFixed(2))
   job.pv=r[3].trim().split(/\s+/)
   try{job.line='Best line  ·  '+r[3].trim().split(' ').slice(0,4).map(s=>c.move(s).san).join('  ')}catch{}
   report()
  }
 }
 job=p
 engine.postMessage('position fen '+p.fen)
 engine.postMessage('go depth 12')
}
function accept(game){
 const h=game.getHeaders(),moves=game.history({verbose:true})
 if(!moves.length)throw Error()
 clearTimeout(timer);timer=null;saved=null
 positions=[{fen:moves[0].before},...moves.map(m=>({...m,fen:m.after}))]
 openings(positions)
 $('names').textContent=(h.White==='?'?'White':h.White||'White')+'  vs  '+(h.Black==='?'?'Black':h.Black||'Black')
 makeCards()
 $('form').close();say('');index=0;show(0)
}
function makeCards(){
 $('moves').replaceChildren()
 positions.forEach((p,i)=>{
  let b=document.createElement('button')
  b.textContent=i?(p.color==='w'?p.before.split(' ')[5]+'. ':'')+p.san:'Start'
  if(i&&!saved)b.append(badge())
  b.onclick=()=>show(i);$('moves').append(b)
 })
}
function pgn(s){const c=new Chess();c.loadPgn(s);accept(c)}
function decode(data){
 const g=data.game||data,h=g.pgnHeaders||{}
 if(typeof g.pgn==='string')return pgn(g.pgn)
 const c=new Chess(h.FEN||undefined),alphabet='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?{~}(^)[_]@#$'
 const sq=n=>'abcdefgh'[n%8]+(1+(n>>3))
 for(const key of ['White','Black'])if(h[key])c.setHeader(key,h[key])
 for(let i=0;i<g.moveList.length;i+=2){
  let a=alphabet.indexOf(g.moveList[i]),b=alphabet.indexOf(g.moveList[i+1]),promotion
  if(a<0||a>=64||b<0)throw Error()
  if(b>=64){promotion='qnrb'[Math.floor((b-64)/3)];b=a+(c.turn()==='w'?8:-8)+(b-64)%3-1}
  c.move({from:sq(a),to:sq(b),promotion})
 }
 accept(c)
}
let link,archive
function load(){
 token++
 const s=$('source').value.trim()
 link=s.match(/https?:\/\/(?:www\.)?chess\.com\/(?:analysis\/)?(?:game\/(live|daily)|(live|daily)\/game)\/(\d{1,18})\b/i)
 if(!link||/^\[/.test(s)){
  try{pgn(s)}catch{say('Paste a Chess.com live or daily game URL, or standard chess PGN.')}
  return
 }
 const name=$('player').value.trim(),date=$('month').value
 archive=!$('fallback').hidden && !!name
 if(archive&&(!/^[\w-]{1,50}$/.test(name)||!/^\d{4}-\d{2}$/.test(date)))return say('Check the username and month.')
 say('Looking up game…')
 Phone.request(archive?'/pub/player/'+name.toLowerCase()+'/games/'+date.replace('-','/'):'/callback/'+(link[1]||link[2]).toLowerCase()+'/game/'+link[3],token)
}
window.receive=(id,s)=>{
 if(id!==token)return
 try{
  const data=JSON.parse(s)
  if(archive)pgn(data.games.find(g=>g.url.split('/').pop()===link[3]).pgn)
  else decode(data)
 }catch{
  $('fallback').hidden=false
  say(archive?'Game unavailable. Check the month or paste exported PGN.':'Direct import failed. Try the public archive below or paste PGN.')
 }
}
$('source').oninput=()=>{token++;$('fallback').hidden=true;say('')}
$('loadGame').onclick=load
$('demo').onclick=()=>{token++;pgn('[White "Sample"]\n[Black "Opera Game"]\n\n1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8#')}
$('sampleStart').onclick=()=>$('demo').click()
setupTrainer(()=>{busy('review',false);pause();token++;$('form').close()},()=>{report();search()})
setupLab(()=>{
 busy('review',false)
 pause()
 token++
 $('form').close()
 return positions[index].fen
},record=>{if(record)pgn(record);else{draw();report();search()}})
draw()
if(window.Phone&&Phone.shared()){
 $('source').value=Phone.shared()
 $('form').showModal()
 load()
}
Promise.all(['art-LICENSE','GPL-3','chess-LICENSE','font-license'].map(f=>fetch(f).then(r=>r.text()))).then(a=>$('legal').textContent=a.join('\n'))
