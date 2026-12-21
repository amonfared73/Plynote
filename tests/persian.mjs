import assert from 'node:assert/strict'
import {fa,speakFa} from '../assets/fa.js'
import {coach} from '../assets/coach.js'
import {Chess} from '../assets/chess.js'
import {readFileSync} from 'node:fs'
for(const stage of ['easy','medium','hard']){
 const rows=JSON.parse(readFileSync(new URL('../assets/'+stage+'.json',import.meta.url)))
 const themes=new Set(rows.flatMap(r=>r[4].split(' ')))
 for(const theme of themes){
  if(['oneMove','short','long','veryLong'].includes(theme))continue
  const label=theme.replace(/([a-z])([A-Z0-9])/g,'$1 $2').toLowerCase()
  assert.match(fa(label),/[آ-ی]/,label)
 }
}
const game=new Chess()
for(const san of ['e4','e5','Nf3','Nc6','Bc4','Nf6','O-O']){
 const line=coach(game.move(san),{},false).text
 assert.match(fa(line),/[آ-ی]/,line)
 assert.doesNotMatch(speakFa(line),/[A-Za-z]{3}/)
}
assert.equal(fa('Sharp thinking!'),'چه فکر دقیقی!')
assert.match(fa('Starting evaluation · +M1  |  1 of 2'),/\u2066\+M1\u2069/)
assert.match(fa('Nf3  ★  Best'),/Nf3.*بهترین/)
assert.equal(fa('Nxe4+'),'Nxe4+')
