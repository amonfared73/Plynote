// The review and lab share one board. A finished search must not hide another.
const jobs=new Set()
export function busy(name,active){
 if(active)jobs.add(name)
 else jobs.delete(name)
 const board=document.getElementById('board')
 board.classList.toggle('analyzing',jobs.has('review'))
 board.setAttribute('aria-busy',String(jobs.size>0))
}
