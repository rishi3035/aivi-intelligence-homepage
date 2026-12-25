const nav=document.querySelector('#nav'), toggle=document.querySelector('.toggle')
function menu(open){
 nav.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
 toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')
}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{
 if(!e.target.closest('nav,.toggle')||e.target.closest('a'))menu(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && nav.classList.contains('open')){menu(false);toggle.focus()}
})
document.querySelectorAll('#nav a,.right a').forEach(a=>{if(a.pathname===location.pathname)a.setAttribute('aria-current','page')})
