// Original Plynote silhouettes. All pieces share a baseline at y=57.
const bodies={
 p:'M14 51Q14 46 20 43Q26 39 26 30A11 11 0 1 1 38 30Q38 39 44 43Q50 46 50 51Z',
 r:'M14 51L14 46L19 42L20 27L13 22V10H23V16H28V10H36V16H41V10H51V22L44 27L45 42L50 46V51Z',
 b:'M13 51Q12 45 21 43L25 39C9 32 19 22 28 14A5 5 0 1 1 36 14L39 17L30 28L33 30L42 21Q54 33 39 39L43 43Q52 45 51 51Z',
 n:'M14 51Q14 43 23 37Q31 32 31 26L26 30L19 32L15 37Q12 39 8 34Q5 31 8 27L19 15L18 7L26 11L33 6L34 11C49 13 54 28 52 50Z',
 q:'M15 50Q17 46 20 44L10 19L23 31L24 15L32 29L40 15L41 31L54 19L44 44Q47 46 49 50Z',
 k:'M15 50L19 44C-2 21 17 13 29 24V16H23V10H29V4H35V10H41V16H35V24C47 13 66 21 45 44L49 50Z'
}
const accents={
 p:'M20 44Q32 42 44 44',
 r:'M19 26H45M19 42H45',
 b:'M24 39H40M21 44H43',
 n:'M34 15Q48 21 44 40M17 46H46',
 q:'M19 41Q32 37 45 41M20 45Q32 42 44 45',
 k:'M32 25V35M18 42Q32 37 46 42'
}
const jewels=[[10,18],[24,13],[40,13],[54,18]]
import artwork from './art.js'
export const sets={original:'Plynote',cburnett:'Burnett',merida:'Merida',chessnut:'Chessnut',rhosgfx:'Rhos'}
let current='original'
export function changePieces(set){
 if(current===set)return
 current=set
 for(const svg of document.querySelectorAll('svg[data-piece]')){
  if(svg.closest('#appearance'))continue
  const [color,type]=svg.dataset.piece
  svg.outerHTML=renderPiece({color,type})
 }
}
export function renderPiece({type,color},set=current){
 const key=color+type
 // Isolate each artist's SVG styles and gradient IDs from the page.
 if(set!=='original'){
  const src=encodeURIComponent(artwork[set][key])
  return `<svg data-piece="${key}" viewBox="0 0 64 64"><image width="64" height="64" href="data:image/svg+xml;charset=utf-8,${src}"/></svg>`
 }

 const light=color==='w'
 const fill=light?'#fffef9':'#363433',edge='#211f20'
 const ink=light?'#302e2e':'#171617'
 const shadow=light?'#d6d4cd':'#242222'
 const base=type==='p'?12:8
 const crown=type==='q'?jewels.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.7"/>`).join(''):''
 const eye=type==='n'?`<path d="M20 21L27 17Q26 23 20 21M10 31L14 28Q14 32 10 31" fill="${light?edge:'#fffaf0'}" stroke="none"/>`:''
 return `<svg data-piece="${key}" viewBox="0 0 64 64" fill="${fill}" stroke="${edge}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
 <path d="${bodies[type]}"/>${crown}
 <path d="${accents[type]}" stroke="${ink}" stroke-width="2.2" fill="none"/>${eye}
 <path d="M${base} 54Q${base} 49 ${base+6} 49H${58-base}Q${64-base} 49 ${64-base} 54V57H${base}Z"/>
 <path d="M${base+1.4} 53H${62.6-base}V55.6H${base+1.4}Z" stroke="none" fill="${shadow}"/>
 </svg>`
}
