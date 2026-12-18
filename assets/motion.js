const moveDuration=245
export function animateMove(board, old, move, back){
 if(!Element.prototype.animate || matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const cells=new Map(Array.from(board.children,c=>[c.dataset.square,c]))
 const timing={duration:moveDuration,easing:'cubic-bezier(.25,.65,.3,1)'}
 function ghost(square,target){
  const piece=old.get(square).cloneNode(true)
  piece.classList.add('ghost')
  cells.get(target).append(piece)
  return piece
 }
 function slide(from,to,promotion){
  if(back)[from,to]=[to,from]
  const piece=cells.get(to).querySelector('span')
  const dir=reverseDirection()
  const x=dir*(from.charCodeAt(0)-to.charCodeAt(0))*100
  const y=dir*(to[1]-from[1])*100
  const start='translate('+x+'%,'+y+'%)'
  piece.style.zIndex='3'
  if(promotion){
   const pawn=ghost(from,to)
   pawn.style.zIndex='4'
   pawn.animate([{transform:start,opacity:1},{transform:'none',opacity:1,offset:.77},{transform:'none',opacity:0}],timing).onfinish=()=>pawn.remove()
   piece.animate([{opacity:0},{opacity:0,offset:.77},{opacity:1}],timing)
  }else piece.animate([{transform:start},{transform:'none'}],timing)
 }
 function reverseDirection(){return board.firstElementChild.dataset.square==='a8'?1:-1}
 slide(move.from,move.to,move.promotion)
 const rank=move.from[1]
 if(move.flags.includes('k'))slide('h'+rank,'f'+rank)
 if(move.flags.includes('q'))slide('a'+rank,'d'+rank)
 if(move.captured){
  const sq=move.flags.includes('e')?move.to[0]+rank:move.to
  const victim=back?cells.get(sq).querySelector('span'):ghost(sq,sq)
  const fade=victim.animate([{opacity:1},{opacity:1,offset:.4},{opacity:0}],{duration:210,direction:back?'reverse':'normal'})
  if(!back)fade.onfinish=()=>victim.remove()
 }
}

export function tipKing(board,afterMove){
 const king=board.querySelector('.defeated span svg')
 if(!king?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches)return
 king.animate([{transform:'rotate(0deg)'},{transform:'rotate(90deg)'}],{
  delay:afterMove?moveDuration:0,
  duration:360,
  easing:'cubic-bezier(.37,0,.24,1)',
  fill:'backwards'
 })
}
