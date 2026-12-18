import {renderPiece} from './pieces.js'
const dialog=document.getElementById('promotion')
const names={q:'Queen',r:'Rook',b:'Bishop',n:'Knight'}
export function promote(choices,commit){
 const first=choices[0]
 document.getElementById('promoSide').textContent=(first.color==='w'?'White':'Black')+' pawn · '+first.to
 const grid=document.getElementById('promoChoices')
 grid.replaceChildren()
 for(const type of 'qrbn'){
  const move=choices.find(m=>m.promotion===type)
  if(!move)continue
  const b=document.createElement('button')
  b.innerHTML=renderPiece({type,color:move.color})+'<span>'+names[type]+'</span>'
  b.onclick=()=>{dialog.close();commit(move)}
  grid.append(b)
 }
 dialog.showModal()
}
