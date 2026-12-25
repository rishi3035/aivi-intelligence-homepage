(()=>{
 const board=document.querySelector('.jobs'), detail=board.querySelector('.job-content')
 const roles=[...detail.querySelectorAll('article')],buttons=[...board.querySelectorAll('.job-list button')]
 const overlay=board.querySelector('.job-apply'),form=overlay.querySelector('form')
 const mobile=matchMedia('(max-width:760px)')
 let active=0
 function pick(index){
   active=index
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
   roles.forEach((r,i)=>r.hidden=i!==index)
   board.classList.add('show-detail')
   detail.scrollTop=0
   roles[index].querySelector('h3').focus({preventScroll:true})
 }
 buttons.forEach((b,i)=>b.onclick=()=>pick(i))
 board.querySelector('.show-jobs').onclick=()=>{
   board.classList.remove('show-detail')
   buttons[active].focus({preventScroll:true})
 }
 function close(){
   overlay.hidden=true
   board.querySelector('aside').inert=detail.inert=false
   roles[active].querySelector('button').focus({preventScroll:true})
 }
 roles.forEach((role,i)=>role.querySelector('button').onclick=()=>{
   form.querySelector('[data-edit]')?.click()
   if(form.dataset.job!==String(i)){
     form.elements.Answer.value=''
     form.dataset.job=String(i)
   }
   form.elements.Role.value=form.querySelector('.chosen-role').textContent=role.querySelector('h3').textContent
   const prompt=role.dataset.question
   form.querySelector('#role-question').textContent=prompt
   let question=form.elements.Question
   if(!question){question=document.createElement('input');question.type='hidden';question.name='Question';form.elements.Answer.before(question)}
   question.value=prompt
   overlay.hidden=false
   board.querySelector('aside').inert=detail.inert=true
   form.querySelector('h3').focus({preventScroll:true});overlay.scrollTop=0
 })
 board.querySelector('.cancel-apply').onclick=close
 board.addEventListener('keydown',ev=>{
   if(ev.key!=='Escape')return
   if(!overlay.hidden)close()
   else if(mobile.matches)board.querySelector('.show-jobs').click()
 })
})()
