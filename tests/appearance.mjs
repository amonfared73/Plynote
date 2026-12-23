import assert from 'node:assert/strict'
import {sets,renderPiece} from '../assets/pieces.js'
assert.equal(Object.keys(sets).length,5)
for(const set of Object.keys(sets)){
 const images=new Set()
 for(const color of 'wb')for(const type of 'kqrbnp'){
  const svg=renderPiece({type,color},set)
  assert.ok(svg.includes(`data-piece="${color+type}"`))
  if(set!=='original'){
   const src=decodeURIComponent(svg.split('utf-8,')[1].split('"')[0])
   assert.match(src,/<svg\b/)
   images.add(src)
  }
 }
 if(set!=='original')assert.equal(images.size,12)
}
