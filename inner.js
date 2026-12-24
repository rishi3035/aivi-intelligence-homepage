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
const form=document.querySelector('#enquiry')
if(form){
 const field=form.elements.category, params=new URLSearchParams(location.search)
 const value=params.get('topic')||params.get('category')
 const choice=value==='Campus OS'?'AIVI Campus OS':value==='Careers'?'Internships':value
 if([...field.options].some(o=>o.value===choice))field.value=choice
 const box=form.elements.Message,copy=document.querySelector('#fallback button')
 function suggest(){
   box.placeholder=field.value==='AIVI Campus OS'?'Tell us about your college, batch size and next drive.':field.value==='Hack My Website'?'What are you launching, and when is the handover?':'What would you like to discuss?'
 }
 suggest()
 field.onchange=suggest
 copy.onclick=async()=>{
  try{
   await navigator.clipboard.writeText([...new FormData(form)].map(([key,value])=>key+': '+value).join('\n'))
   copy.textContent='Copied'
  }catch{box.select();copy.textContent='Select and copy your message'}
 }
 form.oninput=()=>{copy.textContent='Copy enquiry'}
 form.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(form), body=[...data].map(([k,v])=>k+': '+v).join('\n')
 document.querySelector('#fallback').hidden=false
 location.href='mailto:support@aiviintelligence.com?subject='+encodeURIComponent('AIVI enquiry · '+field.value)+'&body='+encodeURIComponent(body)
 }
}
