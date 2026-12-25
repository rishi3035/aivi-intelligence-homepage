(()=>{
 const board=document.querySelector('.jobs'), detail=board.querySelector('.job-content')
 const roles=[...detail.querySelectorAll('article')],buttons=[...board.querySelectorAll('.job-list button')]
 const overlay=board.querySelector('.job-apply'),form=overlay.querySelector('form')
 const mobile=matchMedia('(max-width:760px)')
 const answers=new Map()
 let active=0
 function pick(index){
   if(!overlay.hidden)close()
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
   detail.inert=false
   roles[active].querySelector('button').focus({preventScroll:true})
 }
 roles.forEach((role,i)=>role.querySelector('button').onclick=()=>{
   form.querySelector('[data-edit]')?.click()
   if(form.dataset.job!==String(i)){
     answers.set(form.dataset.job,form.elements.Answer.value)
     form.elements.Answer.value=answers.get(String(i))||''
     form.dataset.job=String(i)
   }
   form.elements.Role.value=form.querySelector('.chosen-role').textContent=role.querySelector('h3').textContent
   const prompt=role.dataset.question
   form.querySelector('#role-question').textContent=prompt
   let question=form.elements.Question
   if(!question){question=document.createElement('input');question.type='hidden';question.name='Question';form.elements.Answer.before(question)}
   question.value=prompt
   overlay.hidden=false
   detail.inert=true
   form.querySelector('h3').focus({preventScroll:true});overlay.scrollTop=0
 })
 board.querySelector('.cancel-apply').onclick=close
 board.addEventListener('keydown',ev=>{
   if(ev.key!=='Escape')return
   if(!overlay.hidden)close()
   else if(mobile.matches)board.querySelector('.show-jobs').click()
 })
})()

;(()=>{
 const wrap=document.querySelector('.career-office')
 const house=wrap.querySelector('img'),canvas=wrap.querySelector('canvas'),button=wrap.querySelector('button')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=reduced.matches,visible=false,frame=0,previous=0,t=0
 Promise.all([...wrap.querySelectorAll('img'),document.querySelector('.brand img')].map(img=>img.decode())).then(()=>{
   const ctx=canvas.getContext('2d'),studio=makeStudio(ctx),front=architecture(house)
   const layer=document.createElement('canvas')
   layer.width=1122;layer.height=350
   const room=officeStudio(layer.getContext('2d'),document.getElementById('office'))
   const bays=[[247,249,556,172],[1365,249,560,172],[247,442,556,173],[1365,442,560,173]]
   function draw(){
     ctx.clearRect(0,0,2172,724)
     front.draw(ctx,t,false)
     bays.forEach((rect,i)=>{
       room(i,t,t+i*1.8,'small',false)
       ctx.drawImage(layer,...rect)
     })
     street(t,ctx,studio,false)
   }
   function tick(now){
     if(now-previous>=50){
       t+=Math.min(.1,(now-previous)/1000);previous=now;draw()
     }
     frame=requestAnimationFrame(tick)
   }
   function sync(){
     cancelAnimationFrame(frame)
     button.setAttribute('aria-label',paused?'Play animation':'Pause animation')
     button.querySelector('use').setAttribute('href',paused?'#play':'#pause')
     if(visible&&!paused&&!document.hidden)frame=requestAnimationFrame(tick)
   }
   draw()
   house.hidden=true;canvas.hidden=button.hidden=false
   button.onclick=()=>{paused=!paused;sync()}
   reduced.addEventListener('change',()=>{paused=reduced.matches;sync()})
   document.addEventListener('visibilitychange',sync)
   new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)
 }).catch(()=>{house.hidden=false;canvas.hidden=button.hidden=true})
})()
