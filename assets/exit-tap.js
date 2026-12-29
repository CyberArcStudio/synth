// Touch and small screens use a first tap to reveal the destination.
(()=>{
 const link=document.querySelector('.exit-mark')
 const small=matchMedia('(max-width:760px), (hover:none)')
 let touch=false
 function close(){
   link.classList.remove('exit-open')
   link.removeAttribute('aria-expanded')
 }
 window.addEventListener('pointerdown',e=>{
   touch=e.pointerType==='touch'
   if(!link.contains(e.target))close()
 },true)
 window.addEventListener('pageshow',close)
 window.addEventListener('resize',close)
 window.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
 link.addEventListener('blur',close)
 link.addEventListener('click',e=>{
   if(!e.detail||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   if(!small.matches&&!touch&&e.pointerType!=='touch')return
   if(link.classList.contains('exit-open'))return
   e.preventDefault()
   e.stopImmediatePropagation()
   link.classList.add('exit-open')
   link.setAttribute('aria-expanded','true')
 },true)
})()
