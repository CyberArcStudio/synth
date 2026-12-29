(()=>{
 const link=document.querySelector('.exit-mark')
 let cover
 window.addEventListener('pageshow',()=>{cover?.remove();cover=null})
 link.addEventListener('click',async e=>{
   if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   e.stopPropagation()
   if(cover)return
   cover=document.createElement('div')
   cover.className='exit-white'
   document.body.append(cover)
   const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1000
   await cover.animate([{opacity:0},{opacity:1}],{duration,fill:'both',easing:'ease-in-out'}).finished
   const dest=new URL(link.href)
   dest.searchParams.set('white',Date.now())
   location.assign(dest)
 })
})()
