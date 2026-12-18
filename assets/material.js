import {renderPiece} from './pieces.js'

const points={q:9,r:5,b:3,n:3,p:1}
const names={q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'}

// Count captures from the recorded moves. A promotion alone costs no material.
export function material(bar,positions,index,saved,reverse){
 const lost={w:[],b:[]}
 function collect(history,end){
  for(let i=1;i<=end;i++){
   const m=history[i]
   if(m.captured)lost[m.color==='w'?'b':'w'].push(m.captured)
  }
 }
 if(saved)collect(saved.positions,Math.max(0,saved.index-1))
 collect(positions,index)
 bar.replaceChildren()
 for(const color of reverse?['w','b']:['b','w']){
  const side=color==='w'?'White':'Black'
  const row=document.createElement('div')
  row.dataset.color=color
  const total=lost[color].reduce((sum,type)=>sum+points[type],0)
  const icons=document.createElement('div')
  icons.className='lost-icons'
  const labels=[]
  for(const type of Object.keys(points)){
   const count=lost[color].filter(v=>v===type).length
   if(!count)continue
   labels.push(count+' '+names[type]+(count>1?'s':''))
   const group=document.createElement('div')
   group.innerHTML=renderPiece({type,color}).repeat(count)
   icons.append(group)
  }
  row.setAttribute('role','img')
  row.setAttribute('aria-label',side+' lost '+total+' points. '+labels.join(', '))
  row.innerHTML='<small>'+side+' lost</small><strong>'+total+' pt'+(total===1?'':'s')+'</strong>'
  row.insertBefore(icons,row.lastChild)
  bar.append(row)
 }
}
