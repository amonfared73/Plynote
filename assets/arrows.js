const ns='http://www.w3.org/2000/svg'
export function arrows(board,p,before,reverse,enabled){
 const old=board.querySelector('.arrows')
 const alt=before?.bestSan && before.best!==p.lan && !p.san.endsWith('#') ? before.best : null
 const danger=p.threat
 const key=[p.lan,alt,reverse,danger,enabled].join(':')
 if((!enabled&&!danger)||!p.lan){old?.remove();return}
 if(old?.dataset.key===key)return
 old?.remove()
 const {svg,arrow}=arrowLayer(reverse)
 svg.dataset.key=key
 if(enabled&&(!alt||alt.slice(0,4)!==p.lan.slice(0,4)))arrow(p.lan,'#409cff','Played '+p.san)
 if(enabled&&alt)arrow(alt,'#35e982','Stockfish preferred '+before.bestSan)
 if(danger)arrow(p.best,'#ff485a','Threat '+p.bestSan)
 board.append(svg)
}

export function arrowLayer(reverse){
 const svg=document.createElementNS(ns,'svg')
 svg.setAttribute('viewBox','0 0 800 800')
 svg.classList.add('arrows')
 const point=s=>{
  const x=(s.charCodeAt(0)-97)*100+50,y=850-100*Number(s[1])
  return reverse?[800-x,800-y]:[x,y]
 }
 function arrow(move,color,label){
  const [x,y]=point(move),[u,v]=point(move.slice(2))
  const angle=Math.atan2(v-y,u-x)*180/Math.PI
  const tip=Math.hypot(u-x,v-y)-10,neck=tip-33
  const path=document.createElementNS(ns,'path')
  path.dataset.move=move
  path.setAttribute('aria-label',label)
  path.setAttribute('fill',color)
  const dx=u-x,dy=v-y
  // Only legal knight moves have a 2-by-1 displacement. Mirror the
  // long-leg-first outline to handle all eight jumps in either orientation.
  if(Math.max(Math.abs(dx),Math.abs(dy))===200 && Math.min(Math.abs(dx),Math.abs(dy))===100){
   const sx=Math.sign(dx),sy=Math.sign(dy)
   const axes=Math.abs(dx)===200?[sx,0,0,sy]:[0,sy,sx,0]
   path.setAttribute('transform',`matrix(${axes.join(' ')} ${x} ${y})`)
   path.setAttribute('d','M18 -9 H191 Q209 -9 209 9 V57 H223 L200 90 L177 57 H191 V15 Q191 9 185 9 H18 A9 9 0 0 1 18 -9Z')
  }else{
   path.setAttribute('transform','translate('+x+' '+y+') rotate('+angle+')')
   path.setAttribute('d',`M18 -9 H${neck} V-23 L${tip} 0 L${neck} 23 V9 H18 A9 9 0 0 1 18 -9Z`)
  }
  svg.append(path)
 }
 return {svg,arrow}
}
