import {skill,searchLimit} from './strength.js'
import {sacrificeReply} from './review.js'
import {puzzleReaction,brilliantLanding} from './rooky.js'
import {Chess} from './chess.js'
import {paint} from './board.js'
import {installDrag} from './drag.js'
import {playMove} from './sounds.js'
import {animateMove,tipKing} from './motion.js'
import {arrowLayer} from './arrows.js'
import {promote} from './promotion.js'

const $=id=>document.getElementById(id)
const trainer=$('trainer'),board=$('pboard')
const stages=['easy','medium','hard']
let stage='easy',rows=[],current,line=[],game,last,black,selected,ply=0
let state='loading',timer,request=0,hint=0,engine,progress
function save(){
 try{
  localStorage.setItem('puzzleStage',stage)
  localStorage.setItem('training-'+stage,JSON.stringify(progress))
 }catch{}
}
function message(text){$('pmsg').textContent=text}
function stop(){
 board.setAttribute('aria-busy','false')
 clearTimeout(timer)
 engine?.terminate()
 engine=null
}
// Continue on the same Chess instance to retain turn, castling, and draw history.
let practice=null
function playable(){return state==='turn'||state==='practiceTurn'}
function practiceTurn(){
 const end=game.isGameOver()
 const human=game.turn()===(black?'b':'w')
 state=end?'practiceEnd':human?'practiceTurn':'practiceBot'
 const status=game.isCheckmate()?'Checkmate · '+(game.turn()==='w'?'Black':'White')+' wins':
  end?(game.isStalemate()?'Stalemate':'Draw'):human?(black?'Black':'White')+' to move'+(game.inCheck()?' · Check':''):'Stockfish is thinking…'
 message('Level '+practice.level+' · '+status)
 controls()
 if(end||human)return
 const problem=()=>{
  stop()
  state='practiceError'
  message('Stockfish unavailable. Restart to retry.')
 }
 try{
  const w=engine??=new Worker('stockfish-17.1-lite-single-03e3232.js')
  w.onerror=()=>{if(engine===w)problem()}
  w.onmessage=({data})=>{
   if(engine!==w||!trainer.open||state!=='practiceBot'||!data.startsWith('bestmove '))return
   const reply=game.moves({verbose:true}).find(m=>m.lan===data.split(' ')[1])
   if(!reply)return problem()
   move(reply)
   practiceTurn()
  }
  w.postMessage('setoption name Skill Level value '+skill(practice.level))
  w.postMessage('position fen '+current[1]+' moves '+game.history({verbose:true}).map(m=>m.lan).join(' '))
  w.postMessage(searchLimit(practice.level))
 }catch{problem()}
}
function backToPuzzle(){
 stop()
 while(ply>practice.ply){game.undo();ply--}
 last=practice.last
 selected=null
 $('pmsg').replaceChildren(...practice.message)
 practice=null
 state='done'
 puzzleReaction('cool')
 draw();controls()
}
$('pContinue').onclick=()=>{
 if(practice)return backToPuzzle()
 if(state!=='done'||game.isGameOver())return
 $('pSide').textContent=black?'You play Black':'You play White'
 $('pLevel').oninput()
 $('practiceOptions').showModal()
}
$('pLevel').oninput=()=>$('pLevelLabel').textContent='Level '+$('pLevel').value
$('pCancel').onclick=()=>$('practiceOptions').close()
$('pStart').onclick=()=>{
 $('practiceOptions').close()
 stop()
 practice={level:Number($('pLevel').value),ply,last,message:Array.from($('pmsg').childNodes)}
 puzzleReaction('think')
 practiceTurn()
}
function controls(){
 const available=state==='done'&&!game.isGameOver()
 $('pContinue').hidden=!practice&&!available
 $('pContinue').textContent=practice?'Back to puzzle':'Continue vs Stockfish'
 $('pHint').hidden=$('pSolve').hidden=!!practice||available
 $('pRetry').textContent=practice?'Restart':'Retry'

 const ready=state==='turn'
 $('pRetry').classList.toggle('retryNow',state==='mistake')
 $('pHint').disabled=!ready
 $('pSolve').disabled=!ready
 $('pSkip').textContent=practice||state==='done'?'Next unsolved':'Skip'
 $('pCount').textContent=progress.solved.length.toLocaleString()+' / '+rows.length.toLocaleString()+' solved'
 $('pStreak').textContent='Streak '+progress.streak
 $('pLine').textContent=game.history().join('  ·  ')
 $('pLine').scrollLeft=$('pLine').scrollWidth
}
function draw(){
 paint(board,game,last||{},black)
 if(selected){
  board.querySelector('[data-square="'+selected+'"]').classList.add('picked')
  for(const m of game.moves({square:selected,verbose:true}))board.querySelector('[data-square="'+m.to+'"]').classList.add('target')
 }
 if(hint&&state==='turn'){
  const uci=line[ply]
  board.querySelector('[data-square="'+uci.slice(0,2)+'"]').classList.add('picked')
  if(hint>1){
   const {svg,arrow}=arrowLayer(black)
   arrow(uci,'#35e982','Solution hint')
   board.append(svg)
  }
 }
}
function pieces(){
 return new Map(Array.from(board.children,c=>[c.dataset.square,c.querySelector('span')]))
}
function move(uci,dragged=false){
 const old=pieces()
 selected=null;hint=0
 last=game.move(uci);ply++
 draw()
 if(!dragged)animateMove(board,old,last,false)
 tipKing(board,!dragged)
 playMove(last)
}
function opponent(){
 if($('pRooky').dataset.mood==='hype')puzzleReaction('cool','',true)
 move(line[ply])
 state='turn'
 message((black?'Black':'White')+' to move'+(game.inCheck()?' · In check':''))
 controls()
}
let restarted=false
function start(retry=false){
 practice=null
 restarted=retry
 puzzleReaction('think')
 stop()
 current=rows[progress.index]
 const [id,fen,moves,rating]=current
 game=new Chess(fen);line=moves.split(' ');ply=0;last=selected=null;hint=0
 black=game.turn()==='w'
 state='intro'
 $('pMeta').textContent='#'+id+' · Rating '+rating
 $('pActions').hidden=false
 message('Watch the opening move…')
 draw();controls()
 timer=setTimeout(opponent,450)
}
function skipSolved(){
 const solved=new Set(progress.solved)
 for(let n=0;n<rows.length;n++){
  if(!solved.has(rows[progress.index][0]))break
  progress.index=(progress.index+1)%rows.length
 }
}
async function load(name){
 practice=null
 puzzleReaction('think')
 stop()
 const id=++request
 stage=name
 state='loading'
 for(const b of trainer.querySelectorAll('[data-stage]'))b.setAttribute('aria-pressed',String(b.dataset.stage===name))
 $('pActions').hidden=true
 $('pMeta').textContent='Loading…'
 message('Opening puzzle bank…')
 board.replaceChildren()
 try{
  const data=await fetch(name+'.json').then(r=>r.json())
  if(request!==id||!trainer.open)return
  rows=data
  progress={index:0,solved:[],streak:0,assisted:false}
  try{Object.assign(progress,JSON.parse(localStorage.getItem('training-'+name)))}catch{}
  // Keep hint use attached to the puzzle, including saves from older versions.
  progress.helped??=[]
  if(progress.assisted&&!progress.helped.includes(rows[progress.index][0]))progress.helped.push(rows[progress.index][0])
  skipSolved();openPuzzle()
 }catch{message('Could not load puzzles. Tap a stage to retry.')}
}
function assist(){
 if(!progress.helped.includes(current[0]))progress.helped.push(current[0])
 progress.assisted=true
 progress.streak=0
 save()
}
const cheers=[
 'Congratulations!', 'Great job!', 'Well done!', 'Nicely played!',
 'Sharp thinking!', 'You nailed it!', 'Good job!', 'Beautiful work!',
 'Puzzle cracked!', 'Excellent!', 'Way to go!', 'You got it!'
]
let cheerIndex=Math.floor(Math.random()*cheers.length)
try{
 const saved=Number(localStorage.getItem('nextCheer')??NaN)
 if(Number.isInteger(saved)&&cheers[saved])cheerIndex=saved
}catch{}
function nextCheer(){
 const text=cheers[cheerIndex]
 cheerIndex=(cheerIndex+1)%cheers.length
 try{localStorage.setItem('nextCheer',String(cheerIndex))}catch{}
 return text
}
const hypeLine='What a sacrifice!'
function complete(revealed,brilliant=false){
 state='done'
 const id=current[0]
 if(!revealed&&!progress.solved.includes(id)){
  progress.solved.push(id)
  if(!progress.assisted)progress.streak++
 }
 save()
 const tags=current[4].split(' ').filter(t=>!['short','long','veryLong','oneMove'].includes(t)).slice(0,3)
 const themes=tags.join(', ').replace(/([a-z])([A-Z0-9])/g,'$1 $2').toLowerCase()
 if(revealed)message(['Solution',themes].filter(Boolean).join(' · '))
 else{
  const title=document.createElement('span')
  title.className='praise'
  title.textContent=nextCheer()
  const perfect=!progress.assisted&&!restarted
  if(brilliant)puzzleReaction('hype',perfect?hypeLine+'\n'+title.textContent:hypeLine)
  else puzzleReaction(perfect?'win':'cool',perfect?title.textContent:'')
  const detail=[progress.assisted?'Solved with practice':'Solved',themes].filter(Boolean).join(' · ')
  $('pmsg').replaceChildren(title,document.createElement('br'),detail)
 }
 controls()
}
function explain(trial,san){
 board.setAttribute('aria-busy','true')
 const w=engine=new Worker('stockfish-17.1-lite-single-03e3232.js')
 w.onerror=()=>{if(engine===w)stop()}
 w.onmessage=({data})=>{
  if(engine!==w||!data.startsWith('bestmove '))return
  try{
   const reply=trial.move(data.split(' ')[1])
   message(san+' is outside the puzzle line. Stockfish replies '+reply.san+'. Tap Retry.')
  }catch{}
  stop()
 }
 w.postMessage('position fen '+trial.fen())
 w.postMessage('go depth 10')
}
function attempt(m,dragged){
 if(state==='practiceTurn'){move(m,dragged);practiceTurn();return}
 stop()
 const trial=new Chess(game.fen())
 trial.move(m)
 if(m.lan!==line[ply]&&!trial.isCheckmate()){
  assist()
  state='mistake'
  puzzleReaction(hint||ply>1?'sad':'shock')
  move(m,dragged)
  const square=board.querySelector('[data-square="'+m.to+'"]')
  square.classList.add('mistake')
  if(!dragged)square.classList.add('afterSlide')
  controls()
  message(m.san+' is outside the puzzle line. Tap Retry.')
  if(!trial.isGameOver())explain(trial,m.san)
  return
 }
 move(m,dragged)
 const brilliant=!!sacrificeReply(last)
 if(brilliant){
  brilliantLanding(board,last)
  const badge=document.createElement('b')
  badge.className='rating'
  badge.textContent='!!'
  badge.style.backgroundColor='#53e5dc'
  badge.setAttribute('aria-label','Brilliant')
  board.querySelector('[data-square="'+last.to+'"]').append(badge)
 }
 if(ply===line.length||game.isCheckmate())return complete(false,brilliant)
 puzzleReaction(brilliant?'hype':'cool',brilliant?hypeLine:'')
 state='reply';message(brilliant?hypeLine:'Correct · Opponent to move');controls()
 timer=setTimeout(opponent,brilliant?1450:650)
}
function drop(to,dragged){
 const choices=game.moves({square:selected,verbose:true}).filter(m=>m.to===to)
 if(!choices.length){selected=null;draw();return}
 if(choices.length===1)return attempt(choices[0],dragged)
 promote(choices,m=>attempt(m,dragged))
}
board.onclick=e=>{
 const sq=e.target.closest('[data-square]')?.dataset.square
 if(!playable()||!sq)return
 if(game.get(sq)?.color===game.turn()){
  selected=selected===sq?null:sq
  draw()
 }else if(selected)drop(sq,false)
}
installDrag(trainer,board,from=>{
 if(playable()&&from&&game.get(from)?.color===game.turn())return game.get(from)
},d=>{selected=d.from;draw()},(d,to)=>{
 if(playable()&&selected===d.from)drop(to,true)
})
$('pHint').onclick=()=>{
 puzzleReaction('think')
 stop();assist();selected=null;hint=Math.min(2,hint+1)
 draw();controls()
 const uci=line[ply]
 message(hint===1?'Try the piece on '+uci.slice(0,2)+'. Tap Hint again for the move.':'Try '+new Chess(game.fen()).move(uci).san+'.')
}
$('pSolve').onclick=()=>{
 puzzleReaction('think')
 stop();assist();state='solution';message('Playing the solution…');controls()
 function step(){
  move(line[ply]);controls()
  if(ply===line.length)complete(true)
  else timer=setTimeout(step,900)
 }
 step()
}
$('pRetry').onclick=()=>{
 if(practice){
  const level=practice.level
  backToPuzzle()
  $('pLevel').value=level
  $('pContinue').click()
  return
 }
 if(state!=='mistake')return start(true)
 puzzleReaction('think')
 stop()
 const old=pieces()
 const wrong=game.undo()
 ply--
 last=game.history({verbose:true}).pop()
 state='turn'
 draw()
 animateMove(board,old,wrong,true)
 playMove(wrong)
 message((black?'Black':'White')+' to move · Try a different move.')
 controls()
}
function openPuzzle(){
 progress.assisted=progress.helped.includes(rows[progress.index][0])
 save();start()
}
function browse(step,skip=false){
 if(state==='loading'||state==='closed'||!rows?.length)return
 if(skip&&!progress.solved.includes(current[0]))progress.streak=0
 progress.index=(progress.index+step+rows.length)%rows.length
 if(skip)skipSolved()
 openPuzzle()
}
$('pPrev').onclick=()=>browse(-1)
$('pNext').onclick=()=>browse(1)
$('pSkip').onclick=()=>browse(1,true)
for(const b of trainer.querySelectorAll('[data-stage]'))b.onclick=()=>load(b.dataset.stage)
$('pMenu').onclick=()=>$('brand').click()
export function setupTrainer(enter,leave){
 $('training').onclick=$('trainForm').onclick=()=>{
  $('drawer').close()
  if(trainer.open)return
  if($('lab').open)$('lab').close()
  enter()
  trainer.showModal()
  try{const last=localStorage.getItem('puzzleStage');if(stages.includes(last))stage=last}catch{}
  load(stage)
 }
 for(const id of ['analysis','launch','match','openGame'])$(id).addEventListener('click',()=>{
  if(trainer.open)trainer.close()
 },true)
 trainer.onclose=()=>{puzzleReaction(null);request++;stop();state='closed';leave()}
}
