import {Chess} from '../assets/chess.js'
import {readFileSync} from 'node:fs'
const seen=new Set()
for(const stage of ['easy','medium','hard']){
 const rows=JSON.parse(readFileSync('assets/'+stage+'.json'))
 let count=0
 for(const [id,fen,line,rating] of rows){
  if(seen.has(id)||stage!==(rating<1200?'easy':rating<1800?'medium':'hard'))throw Error(id)
  seen.add(id)
  const game=new Chess(fen)
  for(const uci of line.split(' ')){
   if(game.move(uci).lan!==uci)throw Error(id)
   count++
  }
 }
 console.log(stage,rows.length,count)
}
if(seen.size!==50000)throw Error('Incorrect total')
