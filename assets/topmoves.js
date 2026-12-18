// Use a separate full-strength search so the opponent keeps its skill settings.
export function topMoves(game,base,done){
 const w=new Worker('stockfish-17.1-lite-single-03e3232.js')
 const moves=game.moves({verbose:true})
 const count=Math.min(3,moves.length)
 const lines=new Map()
 let last=[],active=true
 function cancel(){active=false;w.terminate()}
 function finish(){
  if(!active)return
  cancel()
  done(last)
 }
 w.onerror=finish
 w.onmessage=({data})=>{
  if(!active)return
  if(data.startsWith('bestmove '))return finish()
  const match=data.match(/^info depth (\d+).*? multipv (\d+).*? pv (\S+)/)
  if(!match)return
  const [,depth,rank,uci]=match
  const m=moves.find(move=>move.lan===uci)
  if(!m)return
  if(!lines.has(depth))lines.set(depth,new Map())
  const batch=lines.get(depth)
  batch.set(+rank,m)
  if(batch.size===count)last=Array.from({length:count},(_,i)=>batch.get(i+1))
 }
 w.postMessage('setoption name MultiPV value '+count)
 w.postMessage('position fen '+base+' moves '+game.history({verbose:true}).map(m=>m.lan).join(' '))
 w.postMessage('go depth 11')
 return cancel
}
