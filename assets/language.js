import {fa} from './fa.js'
const root=document.documentElement,button=document.getElementById('language')
const records=new WeakMap()
const attrs=['title','aria-label','placeholder']
const watching={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs}
const observer=new MutationObserver(changes=>{
 for(const change of changes){
  if(change.type==='childList'){
   for(const node of change.addedNodes)if(node.isConnected)visit(node)
  }else if(change.target.isConnected)render(change.target,change.attributeName)
 }
})
// Keep the source on the node so a language change never resets game state.
function render(node,key){
 const text=node.nodeType===3
 const raw=text?node.data:node.getAttribute(key)
 if(!raw?.trim())return
 if(root.lang==='en'&&!records.has(node))return
 const cache=records.get(node)||{}
 const original=cache[key]?.shown===raw?cache[key].source:raw
 if(root.lang==='en'){
  if(raw!==original){
   if(text)node.data=original
   else node.setAttribute(key,original)
  }
  return
 }
 const source=original.trim()
 let value=fa(source)
 if(node.parentElement?.id==='names'&&source.includes('  vs  ')){
  const sample=source==='Sample  vs  Opera Game'
  value=source.split('  vs  ').map(x=>sample||['White','Black','You'].includes(x)?fa(x):x.replace(/^Stockfish Level /,'استاک‌فیش سطح ')).join(' مقابل ')
 }
 if(value===source)return
 const shown=original.replace(source,()=>value)
 cache[key]={shown,source:original}
 records.set(node,cache)
 if(raw!==shown){
  if(text)node.data=shown
  else node.setAttribute(key,shown)
 }
}
function visit(node){
 if(node.nodeType===3){render(node,null);return}
 if(node.nodeType!==1||node.matches('script,style,pre,textarea,#language'))return
 for(const key of attrs)if(node.hasAttribute(key))render(node,key)
 if(!node.matches('svg'))for(const child of node.childNodes)visit(child)
 else for(const arrow of node.querySelectorAll('[aria-label]'))render(arrow,'aria-label')
}
function apply(lang){
 observer.disconnect()
 root.lang=lang
 root.dir=lang==='fa'?'rtl':'ltr'
 button.textContent=lang==='fa'?'زبان  ·  English':'Language  ·  فارسی'
 visit(document.body)
 observer.observe(document.body,watching)
}
button.onclick=()=>{
 apply(root.lang==='fa'?'en':'fa')
 try{localStorage.setItem('language',root.lang)}catch{}
}
apply(root.lang==='fa'?'fa':'en')
