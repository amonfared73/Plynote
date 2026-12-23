const root=document.documentElement
const drawer=document.getElementById('drawer')
const theme=document.getElementById('theme')
function syncTheme(){
 theme.setAttribute('aria-pressed',String(!root.classList.contains('light')))
}
syncTheme()
theme.onclick=()=>{
 const light=root.classList.toggle('light')
 syncTheme()
 try{localStorage.setItem('theme',light?'light':'dark')}catch{}
}
document.getElementById('brand').onclick=()=>{
 const puzzle=document.getElementById('trainer').open
 document.getElementById('training').setAttribute('aria-current',String(puzzle))
 const lab=document.getElementById('lab').open
 document.getElementById('analysis').setAttribute('aria-current',String(!lab&&!puzzle))
 const match=lab&&document.getElementById('lab').dataset.mode==='match'
 document.getElementById('match').setAttribute('aria-current',String(match))
 document.getElementById('launch').setAttribute('aria-current',String(lab&&!match))
 drawer.showModal()
}
document.getElementById('dismiss').onclick=()=>drawer.close()
drawer.onclick=e=>{
 if(e.target===drawer&&(root.dir==="rtl"?e.clientX<drawer.getBoundingClientRect().left:e.clientX>=drawer.getBoundingClientRect().right))drawer.close()
}
window.closePlynoteDialog=()=>{
 for(const id of ['appearance','coachDialog','about','drawer','form','promotion','practiceOptions','trainer','options','lab']){
  const dialog=document.getElementById(id)
  if(dialog?.open){dialog.close();return true}
 }
 return false
}
