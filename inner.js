const nav=document.querySelector('#nav'), toggle=document.querySelector('.toggle'), product=document.querySelector('#product'), links=document.querySelector('#links')
function menu(open){
 nav.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
 toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')
 if(!open) drop(false)
}
function drop(open){links.hidden=!open;product.setAttribute('aria-expanded',open)}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
product.onclick=()=>drop(links.hidden)
document.addEventListener('click',e=>{
 if(!e.target.closest('.dropdown'))drop(false)
 if(!e.target.closest('nav,.toggle')||e.target.closest('a'))menu(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 if(!links.hidden){drop(false);product.focus()}
 else if(nav.classList.contains('open')){menu(false);toggle.focus()}
 }
})
document.querySelectorAll('.mast a').forEach(a=>{if(a.pathname===location.pathname)a.setAttribute('aria-current','page')})
