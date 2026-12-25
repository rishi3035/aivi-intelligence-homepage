(()=>{
 const menu=document.querySelector('.resources')
 const products=document.querySelector('#product')
 menu.addEventListener('toggle',()=>{
   if(menu.open&&products.getAttribute('aria-expanded')==='true')products.click()
 })
 document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
 document.addEventListener('focusin',e=>{if(!menu.contains(e.target))menu.open=false})
 document.addEventListener('keydown',e=>{
   if(menu.open&&e.key==='Escape'){
     e.stopImmediatePropagation()
     menu.open=false
     menu.querySelector('summary').focus()
   }
 },true)
})()
