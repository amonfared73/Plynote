import {renderPiece,changePieces,sets} from './pieces.js'
const $=id=>document.getElementById(id)
const root=document.documentElement,dialog=$('appearance'),preview=$('stylePreview')
const boards={classic:'Classic',walnut:'Walnut',glass:'Glass',steel:'Steel',midnight:'Midnight'}
let board='classic',pieces='original'
try{
 const saved=JSON.parse(localStorage.getItem('appearance')||'{}')
 if(Object.keys(boards).includes(saved.board)&&Object.keys(sets).includes(saved.pieces))({board,pieces}=saved)
}catch{}

// A seamless, deterministic grain drawn once for each material.
function texture(wood){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=192
 const ctx=canvas.getContext('2d'),img=ctx.createImageData(192,192)
 let seed=361
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let y=0;y<192;y++){
  const noise=random()-.5
  for(let x=0;x<192;x++){
   const k=(y*192+x)*4,u=x*Math.PI/96,v=y*Math.PI/96
   const wave=v+Math.sin(2*u+Math.sin(v*3))*.055+.031*Math.sin(u+v*5)
   const intensity=wood?Math.sin(13*wave)*.25+Math.sin(31*wave)*.18+Math.sin(64*wave)*.09+noise*.18+(random()-.5)*.24:noise*.6+(random()-.5)*.54
   img.data.fill(intensity>0?255:0,k,k+3)
   img.data[k+3]=Math.abs(intensity)*(wood?70:52)
  }
 }
 ctx.putImageData(img,0,0)
 return 'url('+canvas.toDataURL()+')'
}
root.style.setProperty('--grain',texture(true))
root.style.setProperty('--brush',texture(false))
function apply(){
 root.dataset.board=board
 changePieces(pieces)
}
apply()
function refresh(){
 preview.dataset.board=board
 preview.innerHTML=['br','bn','bb','bq','bk','wk','wq','wb','wn','wr'].map(([color,type])=>renderPiece({type,color},pieces)).join('')
 $('boardName').textContent=boards[board]
 $('pieceName').textContent=sets[pieces]
 for(const b of dialog.querySelectorAll('[data-choice]'))
  b.setAttribute('aria-pressed',String(b.dataset.choice===(b.parentNode.id==='boards'?board:pieces)))
}
for(const [group,list] of [['boards',boards],['sets',sets]]){
 for(const [id,name] of Object.entries(list)){
  const b=document.createElement('button')
  b.dataset.choice=id;b.title=name;b.setAttribute('aria-label',name)
  if(group==='boards')b.dataset.board=id
  else b.innerHTML=renderPiece({type:'n',color:'w'},id)
  b.onclick=()=>{if(group==='boards')board=id;else pieces=id;refresh()}
  $(group).append(b)
 }
}
let initial
$('styleMenu').onclick=()=>{
 $('drawer').close()
 initial={board,pieces}
 refresh()
 dialog.showModal()
}
$('cancelStyle').onclick=()=>dialog.close()
dialog.onclose=()=>{({board,pieces}=initial)}
$('applyStyle').onclick=()=>{
 initial={board,pieces}
 apply()
 try{localStorage.setItem('appearance',JSON.stringify(initial))}catch{}
 dialog.close()
}
