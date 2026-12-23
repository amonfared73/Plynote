import {Chess} from './chess.js'
const name={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'}
const side=m=>m.color==='w'?'White':'Black'
const cap=s=>s[0].toUpperCase()+s.slice(1)
const targets=(game,m)=>game.board().flat().filter(p=>p&&p.color!==m.color&&
 'qrbn'.includes(p.type)&&game.attackers(p.square,m.color).includes(m.to))
 .sort((a,b)=>'qrbn'.indexOf(a.type)-'qrbn'.indexOf(b.type))
const describe=p=>'the '+name[p.type]+' on '+p.square
function explain(m){
 const g=new Chess(m.after)
 const who=side(m),piece=name[m.promotion||m.piece]
 if(g.isCheckmate())return who+' delivers mate. The king has no legal escape.'
 if(g.isStalemate())return 'Stalemate. No legal moves, but no check. That’s a draw.'
 if(m.promotion)return who+' promotes to a '+piece+(g.inCheck()?' with check.':'.')
 if(m.san.startsWith('O-O'))return who+' castles '+(m.san.startsWith('O-O-O')?'queenside':'kingside')+'. The rook joins the action on '+(m.san.startsWith('O-O-O')?'d':'f')+m.to[1]+'.'
 if(m.flags.includes('e'))return who+' captures en passant. The pawn on '+m.to[0]+m.from[1]+' comes off.'
 const hits=targets(g,m)
 if(g.inCheck()){
  const king=g.board().flat().find(p=>p?.type==='k'&&p.color===g.turn())
  const checks=g.attackers(king.square,m.color)
  if(checks.length>1)return 'Double check! Only a king move can answer both attacks.'
  if(!checks.includes(m.to))return 'Discovered check! The '+piece+' clears the line for '+describe(g.board().flat().find(p=>p?.square===checks[0]))+'.'
  if(hits.length)return 'Fork! The '+piece+' checks the king and attacks '+describe(hits[0])+'.'
  const replies=g.moves()
  return who+(m.captured?' takes the '+name[m.captured]+' with check.':' gives check.')+(replies.length===1?' Only '+replies[0]+' answers it.':' The king needs an answer.')
 }
 if(m.captured)return who+' takes the '+name[m.captured]+' on '+m.to+'.'+(hits.length?' Now the '+piece+' attacks '+describe(hits[0])+'.':'')
 if(hits.length>1)return 'Double attack! The '+piece+' targets '+hits[0].square+' and '+hits[1].square+'.'
 if(hits.length)return 'Notice the '+piece+' on '+m.to+'. It attacks '+describe(hits[0])+'.'
 const center=['e4','d4','e5','d5'].filter(s=>g.attackers(s,m.color).includes(m.to))
 if(center.length)return 'The '+piece+' on '+m.to+' controls '+center.join(' and ')+'. Keep an eye on the center.'
 if('nb'.includes(m.piece)&&m.from[1]===(m.color==='w'?'1':'8')&&m.to[1]!==m.from[1])return who+' brings the '+piece+' off the back rank and into play.'
 return who+' moves the '+piece+' from '+m.from+' to '+m.to+'.'
}
// Replay only the legal prefix of the engine line, anchored to its final best move.
function line(p){
 if(!p?.done||!p.bestSan)return []
 const game=new Chess(p.fen),moves=[]
 for(const uci of (p.pv?.[0]===p.best?p.pv:[p.best]).slice(0,4)){
  try{moves.push(game.move(uci))}catch{break}
 }
 return moves
}
export function coach(p,before,sequence,next){
 if(!before)return {text:sequence?'Let’s follow Stockfish’s idea, one move at a time.':'I’m Rooky. Pick a move and I’ll walk you through it.',mood:'cool'}
 const r=p.review?.title
 const error=['Blunder','Mistake','Inaccuracy'].includes(r)
 let mood=p.san.endsWith('#')||r==='Brilliant'?'win':error?'shock':sequence||r==='Book'?'think':'cool'
 let text=explain(p)
 const details=[text]
 if(sequence){
  if(next)details.push('Next in this line, '+next.san+'. '+explain(next))
  return {text,details,mood}
 }
 const reply=line(p),best=line(before)[0]
 if(r==='Brilliant'){
  mood='hype'
  text='What a sacrifice! '+text
 }else if(reply[0]?.san.endsWith('#')){
  mood='shock'
  text=side(reply[0])+' can now deliver mate with '+reply[0].san+'.'
  details.push(text)
 }else if(error&&reply.length){
  const first=reply[0]
  text=first.captured?'Now '+side(first)+' can take the '+name[first.captured]+' with '+first.san+'.':
   'Watch the reply '+first.san+'. '+explain(first)
  details.push(text)
 }else if(r==='Book')text='Straight from the book. '+text
 else if(r==='Best'&&!p.san.endsWith('#')&&Math.abs(p.cp)<100000)text='Spot on. '+text
 if(p.opening)details.unshift(p.opening)
 if(best&&best.lan!==p.lan&&!p.san.endsWith('#'))details.push('Stockfish prefers '+best.san+'. '+explain(best))
 if(reply.length)details.push('One continuation after '+p.san+' is '+reply.map(m=>m.san).join(' → ')+'.')
 return {text,details,mood}
}

// Expand notation before handing the explanation to a system voice.
export function spoken(text){
 return text.replace(/O-O-O|O-O/g,m=>m==='O-O'?'castle kingside':'castle queenside')
 .replace(/\b([KQRBN])?([a-h1-8]?)(x?)([a-h])([1-8])(?:=([QRBN]))?([+#]?)/g,
  (_,piece,from,takes,file,rank,promote,end)=>{
   const mover=piece?name[piece.toLowerCase()]:takes?'pawn':''
   return mover+(from?' from '+from:'')+(takes?' takes on ':piece?' to ':'')+file+' '+rank+
    (promote?' promotes to '+name[promote.toLowerCase()]:'')+(end==='#'?', checkmate':end==='+'?', check':'')
  }).replaceAll(' → ',', then ')
}
