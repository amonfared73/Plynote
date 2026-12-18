import {renderPiece} from './pieces.js'
export function paint(board,game,p,reverse){
 const mate=game.isCheckmate()
 board.replaceChildren()
 for(let n=0;n<64;n++){
  let k=reverse?63-n:n,x=k%8,y=k>>3,s='abcdefgh'[x]+(8-y),a=game.get(s),el=document.createElement('i')
  el.className=((x+y)%2?'dark ':'')+([p.from,p.to].includes(s)?'last ':'')
  el.dataset.square=s
  if(a){const piece=document.createElement('span');el.append(piece);piece.innerHTML=renderPiece(a)}
  if(mate && a?.type==='k'){
   const lost=a.color===game.turn()
   const result=document.createElement('b')
   result.className='outcome '+(lost?'loss':'win')
   result.title=(a.color==='w'?'White':'Black')+(lost?' loses by checkmate':' wins by checkmate')
   result.setAttribute('role','img')
   result.setAttribute('aria-label',result.title)
   result.innerHTML=lost
    ? '<svg viewBox="0 0 24 24"><path d="M6 6L18 18M6 18L18 6" stroke="white" stroke-width="4" stroke-linecap="round"/></svg>'
    : '<svg viewBox="0 0 24 24"><path fill="white" d="M2 6L8 10L12 3L16 10L22 6L19 16H5ZM5 18H19V21H5Z"/></svg>'
   if(lost)el.classList.add('defeated')
   el.append(result)
  }
  if(!(n%8)||n>=56){let t=document.createElement('em');t.textContent=(!(n%8)?s[1]:'')+(n>=56?s[0]:'');el.append(t)}
  board.append(el)
 }
}
