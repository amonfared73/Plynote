import {Chess} from './chess.js'
import book from './book.js'
const value={p:1,n:3,b:3,r:5,q:9}
const names={n:'knight',b:'bishop',r:'rook',q:'queen'}
export function openings(list){
 if(list[0].fen!==new Chess().fen())return
 let path=''
 for(const p of list.slice(1)){
  path+=(path?' ':'')+p.san
  if(!book[path])break
  p.opening=book[path]
 }
}
export function grade(a,p){
 const side=p.color==='w'?1:-1
 const chance=x=>1/(1+Math.exp(-side*x/270))
 const loss=chance(a.cp)-chance(p.cp)
 const best=p.lan===a.best
 const label=(title,mark,color,reason)=>({title,mark,color,reason})
 if(p.san.endsWith('#'))return label('Best','★','#aff2b9','Checkmate ends the game.')
 if(!best&&loss>=.08){
  const why='Stockfish preferred '+a.bestSan+'. Evaluation changed from '+a.score+' to '+p.score+'.'
  if(loss>=.25)return label('Blunder','??','#ff807b',why)
  if(loss>=.15)return label('Mistake','?','#ffad69',why)
  return label('Inaccuracy','?!','#f8d572',why)
 }
 if(p.opening)return label('Book','◆','#dac2ff',p.opening)
 if(best&&p.cp*side>=-50){
  const reply=sacrificeReply(p)
  if(reply)return label('Brilliant','!!','#53e5dc','Stockfish’s top move offers a '+names[p.piece]+' to '+reply.san+' while keeping a sound position.')
 }
 if(best)return label('Best','★','#aff2b9','Stockfish’s first choice.')
 if(loss<.025)return label('Excellent','!','#92dafa','Close to the engine’s choice of '+a.bestSan+'.')
 return label('Good','✓','#c5dc96','Playable. Stockfish preferred '+a.bestSan+'.')
}

// Puzzle solutions supply the best line. Analysis also checks the engine score.
export function sacrificeReply(p){
 if(!value[p.piece]||value[p.piece]-(value[p.captured]||0)<2)return
 return new Chess(p.after||p.fen).moves({verbose:true}).find(m=>
  m.to===p.to&&m.captured&&value[m.piece]<value[p.piece])
}
