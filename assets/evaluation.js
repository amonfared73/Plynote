import {busy} from './activity.js'
const meter=document.getElementById('balance')
const white=document.getElementById('whiteShare')
const label=document.getElementById('score')
const start='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
let worker,pending,last
function render(cp,text){
 // Compress pawn scores into a display ratio, reserving the ends for mate.
 const fraction=Math.abs(cp)>=100000?(cp>0?1:0):.5+.47*Math.tanh(cp/550)
 white.style.height=(fraction*100)+'%'
 label.textContent=text
 meter.setAttribute('aria-valuenow',String(Math.round(100*fraction)))
 meter.setAttribute('aria-valuetext',text)
}
function cancel(){
 busy('eval',false)
 clearTimeout(pending)
 worker?.terminate()
 worker=null
}
export function balance(fen,flip,score,search=false,draw=false){
 meter.classList.toggle('flipped',flip)
 const key=fen+':'+search+':'+draw
 if(key!==last){cancel();last=key}
 else if(search)return
 if(!fen||fen===start||draw)return render(0,'0.00')
 if(!search){
  if(score?.cp!=null)render(score.cp,score.score)
  else label.textContent='…'
  return
 }
 label.textContent='…'
 busy('eval',true)
 pending=setTimeout(()=>{
  const w=worker=new Worker('stockfish-17.1-lite-single-03e3232.js')
  w.onerror=()=>{if(w===worker)cancel()}
  const sign=fen.split(' ')[1]==='w'?1:-1
  w.onmessage=({data})=>{
   if(w!==worker)return
   const match=data.match(/score (cp|mate) (-?\d+)/)
   if(match){
    const value=Number(match[2])*sign
    if(match[1]==='mate'){
     const winner=value===0?-sign:Math.sign(value)
     render(winner*100000,value===0?(winner>0?'1–0':'0–1'):(winner>0?'+':'−')+'M'+Math.abs(value))
    }else render(value,(value>0?'+':'')+(value/100).toFixed(2))
   }
   if(data.startsWith('bestmove'))cancel()
  }
  w.postMessage('position fen '+fen)
  w.postMessage('go depth 10')
 },100)
}
