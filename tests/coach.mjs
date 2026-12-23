import assert from 'node:assert/strict'
import {Chess} from '../assets/chess.js'
import {coach,spoken} from '../assets/coach.js'
for(const [fen,move,pattern] of [
 ['q3k3/8/8/3N4/8/8/8/4K3 w - - 0 1','d5c7',/Fork.*queen on a8/],
 ['4k3/8/8/8/8/8/8/4K2R w K - 0 1','e1g1',/rook.*f1/],
 ['7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','e5d6',/en passant.*d5/],
 ['7k/P7/8/8/8/8/8/K7 w - - 0 1','a7a8q',/promotes to a queen/]
])assert.match(coach(new Chess(fen).move(move),{},false).text,pattern)
const game=new Chess()
game.move('f3');game.move('e5')
const p={...game.move('g4'),fen:game.fen(),done:true,bestSan:'Qh4#',best:'d8h4',review:{title:'Best'}}
assert.match(coach(p,{},false).text,/Black can now deliver mate/)
assert.match(coach(game.move('Qh4#'),p,true).text,/mate/)
assert.equal(spoken('Nf3 → Qxh4#'),'knight to f 3, then queen takes on h 4, checkmate')
import {grade} from '../assets/review.js'
const sacrifice=new Chess('5r1k/6pp/7N/8/8/1Q6/8/7K w - - 0 1')
const before={best:'b3g8',cp:100000}
const queen={...sacrifice.move('Qg8+'),fen:sacrifice.fen(),cp:100000}
queen.review=grade(before,queen)
assert.equal(queen.review.title,'Brilliant')
assert.equal(coach(queen,before,false).mood,'hype')
assert.match(coach(queen,before,false).text,/What a sacrifice!/)
assert.notEqual(coach(queen,before,true).mood,'hype')
import {sacrificeReply} from '../assets/review.js'
assert.equal(sacrificeReply(queen).san,'Rxg8')
assert.equal(sacrificeReply(new Chess().move('e4')),undefined)
