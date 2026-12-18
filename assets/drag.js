import {renderPiece} from './pieces.js'

// Defer capture until the drag threshold so taps keep their normal click target.
export function installDrag(lab,board,source,begin,finish){
 let drag=null,blockClick=false
 const hit=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-square]')
 lab.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||drag)return
  blockClick=false
  const from=e.target.closest('[data-square]')?.dataset.square
  const brush=e.target.closest('#palette button')?.dataset.brush
  if(!from&&!brush)return
  const piece=source(from,brush)
  if(piece)drag={id:e.pointerId,x:e.clientX,y:e.clientY,from,brush,piece}
 })
 lab.addEventListener('pointermove',e=>{
  const d=drag
  if(!d||d.id!==e.pointerId)return
  if(!d.icon){
   if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return
   lab.setPointerCapture(d.id)
   blockClick=true
   begin(d)
   d.icon=document.createElement('div')
   d.icon.id='heldPiece'
   d.icon.style.width=board.getBoundingClientRect().width/8+'px'
   d.icon.innerHTML=renderPiece(d.piece)
   lab.append(d.icon)
   if(d.from)board.querySelector('[data-square="'+d.from+'"]').classList.add('lifted')
  }
  d.icon.style.left=e.clientX+'px'
  d.icon.style.top=e.clientY+'px'
  d.hover?.classList.remove('dropHere')
  d.hover=hit(e)
  d.hover?.classList.add('dropHere')
 })
 function end(e){
  if(e.type==='lostpointercapture'&&e.target!==lab)return
  const d=drag
  if(!d||e.pointerId!=null&&e.pointerId!==d.id)return
  drag=null
  if(!d.icon)return
  d.icon.remove()
  d.hover?.classList.remove('dropHere')
  board.querySelector('.lifted')?.classList.remove('lifted')
  if(lab.hasPointerCapture(d.id))lab.releasePointerCapture(d.id)
  finish(d,e.type==='pointerup'?hit(e)?.dataset.square:null)
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture','close'])lab.addEventListener(type,end)
 window.addEventListener('blur',end)
 lab.addEventListener('click',e=>{
  if(blockClick&&e.detail){e.preventDefault();e.stopImmediatePropagation();blockClick=false}
 },true)
}
