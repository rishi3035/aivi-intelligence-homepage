(()=>{
'use strict'
const root=document.querySelector('.journey')
const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
const shell=$('.story-shell'),pin=$('.story-pin'),canvas=$('.action'),pan=$('.pan'),house=$('.base-view')
const chapters=all('.chapter'),tabs=all('.room-key'),pause=$('.pause')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const short=matchMedia('(max-height:585px),(max-width:340px) and (max-height:670px)')
const voices=$('.voices-now')
const {min,max,round,floor}=Math,limit=(v,end=1)=>max(0,min(end,v))
const ease=v=>v*v*(3-2*v)
let step=-1,room=-1,solved=false,paused=reduced.matches,clock=0,entered=0
let painter,frame=0,last=0,onstage=true,renderRoom=-1,transition
let speech=-1
shell.classList.add('loading')
const rooms=new Image()
rooms.src='/assets/'+root.dataset.kind+'-rooms.webp'
const storyHead=$('.story-head')
function sizeExterior(){
 if(room>=0||!shell.classList.contains('ready'))return
 const w=pin.clientWidth,h=pin.clientHeight,small=w<=630
 const free=h-storyHead.offsetHeight
 const gap=small?limit(h*.115,96):max(15,min(h*.05,56))
 const width=min(w*(small?1.26:w<980?.98:.945),2172,max(115,free-gap-(small?60:18))*(h<510?2.8:2.91))
 const top=max(0,min(h*.10,free-gap-width/3-6))
 pin.style.setProperty('--office-width',width+'px')
 pin.style.setProperty('--office-gap',gap+'px')
 pin.style.setProperty('--office-top',top+'px')
}
function fit(){
 sizeExterior()
 const d=min(2,window.devicePixelRatio||1)
 const w=round(pan.clientWidth*d),h=round(pan.clientHeight*d)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;request()}
}
function jump(target){
 if(target>8){$('#preview').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});return}
 const dest=limit(target,8)
 if(!short.matches){
   const travel=(shell.offsetHeight-pin.offsetHeight)/8.45
   const offset=shell.getBoundingClientRect().top-parseFloat(getComputedStyle(pin).top)
   window.scrollTo({top:scrollY+offset+dest*travel,behavior:'instant'})
 }else shell.scrollIntoView({block:'start'})
 select(dest)
}
function scroll(){
 if(short.matches)return
 const distance=parseFloat(getComputedStyle(pin).top)-shell.getBoundingClientRect().top
 const stride=(shell.offsetHeight-pin.offsetHeight)/8.45
 if(stride>0)select(limit(floor(distance/stride+.58),8))
}
// Keep the scrollbar and deep links native, but resolve a wheel burst to a single stop.
function bindGestures(){
 let total=0,lastWheel=-Infinity,accepted=-Infinity,touch=null
 function pinned(){
   const top=parseFloat(getComputedStyle(pin).top)
   return !short.matches && !reduced.matches && onstage && Math.abs(pin.getBoundingClientRect().top-top)<2
 }
 function advance(direction){
   if(transition)return
   jump(step+direction)
 }
 window.addEventListener('wheel',event=>{
   if(event.ctrlKey||event.metaKey||event.defaultPrevented||!event.cancelable||
      Math.abs(event.deltaY)<=Math.abs(event.deltaX)||!pinned())return
   const now=performance.now(),gap=now-lastWheel
   lastWheel=now
   if(!step&&event.deltaY<0)return
   event.preventDefault()
   if(transition||now-accepted<780||(gap<90&&now-accepted<1320))return
   if(gap>240||total*event.deltaY<0)total=0
   total+=event.deltaY*(event.deltaMode===1?22:event.deltaMode===2?400:1)
   if(Math.abs(total)<24)return
   accepted=now
   advance(Math.sign(total))
   total=0
 },{passive:false})
 pin.addEventListener('touchstart',e=>{
   touch=e.touches.length===1&&pinned()?e.touches[0]:null
 },{passive:true})
 pin.addEventListener('touchmove',e=>{
   if(e.touches.length!==1||!e.cancelable){touch=null;return}
   if(touch&&Math.abs(touch.clientY-e.touches[0].clientY)>Math.abs(touch.clientX-e.touches[0].clientX))e.preventDefault()
 },{passive:false})
 pin.addEventListener('touchcancel',()=>{touch=null})
 pin.addEventListener('touchend',e=>{
   if(!touch)return
   const dy=touch.clientY-e.changedTouches[0].clientY,dx=touch.clientX-e.changedTouches[0].clientX
   touch=null
   if(Math.abs(dy)>36&&Math.abs(dy)>Math.abs(dx))advance(Math.sign(dy))
 },{passive:true})
}
let panMotion
function select(next){
 if(step===next)return
 const before=pan.getBoundingClientRect()
 const previous=room
 step=next;room=step?floor((step-1)/2):-1;solved=step>0&&!(step%2)
 const ch=chapters[room]
 shell.classList.toggle('indoors',room>=0)
 shell.classList.toggle('solved',solved)
 chapters.forEach((el,i)=>el.classList.toggle('active',i===room))
 tabs.forEach((el,i)=>{
   if(i===room)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')
   el.style.setProperty('--played',i<room||i===room&&solved?'100%':i===room?'50%':'0%')
 })
 $('.progress').textContent=step+' / 8'
 $('[data-move="1"]').textContent=step===8?'Finish':'Next'
 $('.announcement').textContent=ch?ch.querySelector(solved?'.answer h2':'.problem h2').textContent:$('h1').textContent
 voices.replaceChildren()
 if(ch){
   const rows=ch.querySelector('template').content.children
   const start=solved?2:0
   voices.append(rows[start].cloneNode(true),rows[start+1].cloneNode(true))
 }
 if(previous!==room){
   transition=paused||reduced.matches?null:{start:clock,from:previous,to:room}
   if(transition&&previous>=0&&room>=0)transition.between=true
 }else if(transition&&transition.to!==room)transition=null
 renderRoom=room
 entered=clock
 speech=-1
 fit()
 // Animate from the actual outgoing frame instead of snapping to the indoor layout.
 panMotion?.cancel()
 if(transition&&previous!==room&&before.width&&pan.clientWidth&&pan.clientHeight&&pan.animate){
   const after=pan.getBoundingClientRect()
   const dx=before.left+before.width/2-after.left-after.width/2
   const dy=before.top+before.height/2-after.top-after.height/2
   const scale=Math.min(before.width/after.width,before.height/after.height)
   panMotion=pan.animate([{transform:`translate(${dx}px,${dy}px) scale(${scale})`},{transform:'none'}],
     {duration:940,easing:'cubic-bezier(.42,0,.58,1)'})
 }
 request()
}
function motion(){
 pause.setAttribute('aria-label',paused?'Play motion':'Pause motion')
 pause.title=pause.getAttribute('aria-label')
 pause.querySelector('use').setAttribute('href',paused?'#play':'#pause')
 shell.classList.toggle('paused',paused)
 if(paused){transition=null;panMotion?.cancel()}
 last=0;speech=-1;request()
}
function request(){if(!frame&&onstage&&painter)frame=requestAnimationFrame(tick)}
function tick(now){
 frame=0
 if(!onstage)return
 if(last&&!paused&&now-last<(transition?15:32)){request();return}
 if(last&&!paused)clock+=min(.085,(now-last)/1000)
 last=now
 let zoom=room<0?0:1
 renderRoom=room
 if(transition){
   const {start,from,to,between}=transition
   const v=limit((clock-start)/.94)
   if(between){renderRoom=v<.5?from:to;zoom=ease(Math.abs(2*v-1))}
   else if(to<0){renderRoom=from;zoom=1-ease(v)}
   else zoom=ease(v)
   if(v>=1)transition=null
 }
 const age=max(0,clock-entered)
 painter(clock,renderRoom,solved,zoom,age)
 if(room>=0){
   voices.style.visibility=transition?'hidden':'visible'
   const turn=floor(age/3.8)%2
   if(turn!==speech){
     speech=turn
     Array.from(voices.children).forEach((el,i)=>{
       el.classList.toggle('speaking',i===turn)
       el.setAttribute('aria-hidden',i!==turn)
     })
   }
 }
 if(!paused)request()
}
function init(){
 painter=theatre(canvas,house,rooms,root.dataset.kind==='college')
 shell.classList.remove('loading')
 shell.classList.add('ready')
 house.style.visibility='hidden'
 // A deep link may have been resolved before the pinned tour acquired its height.
 if(['#preview','#faqs','#product-answers','#workflow'].includes(location.hash)){
   const target=document.querySelector(location.hash)
   if(target)target.scrollIntoView({behavior:'instant',block:'start'})
 }
 if(short.matches)select(0);else scroll()
 motion()
 bindGestures()
 const sizing=new ResizeObserver(fit)
 for(const el of [pin,storyHead,pan])sizing.observe(el)
 new IntersectionObserver(entries=>{
   onstage=entries[0].isIntersecting
   if(onstage){last=0;request()}
 }).observe(pin)
 window.addEventListener('scroll',scroll,{passive:true})
 window.addEventListener('resize',()=>{fit();scroll()})
 reduced.addEventListener('change',()=>{paused=reduced.matches;motion()})
 pause.onclick=()=>{paused=!paused;motion()}
 all('[data-go]').forEach(el=>el.onclick=()=>jump(+el.dataset.go))
 all('[data-move]').forEach(el=>el.onclick=()=>jump(step+Number(el.dataset.move)))
 window.addEventListener('keydown',e=>{
   if(!onstage||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('header,footer,form,.selector,#faqs'))return
   if(!['ArrowLeft','ArrowRight'].includes(e.key)||pin.getBoundingClientRect().bottom<innerHeight*.6)return
   e.preventDefault();jump(step+(e.key==='ArrowRight'?1:-1))
 })
}
const prompts=['Why did you choose aluminium for the frame? How did you test it?','आपने फ्रेम के लिए एल्युमिनियम क्यों चुना? आपने इसे कैसे परखा?','Frame ke liye aluminium kyun chuna? Aapne usse kaise test kiya?']
all('.selector').forEach(group=>{
 const buttons=Array.from(group.children)
 const panels=group.parentElement.querySelectorAll('.stage-list article')
 const quote=group.parentElement.querySelector('blockquote')
 function choose(i){
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
   panels.forEach((panel,j)=>panel.hidden=i!==j)
   if(quote){quote.lang=['en','hi','hi-Latn'][i];quote.textContent=prompts[i]}
 }
 buttons.forEach((b,i)=>b.onclick=()=>choose(i))
 choose(0)
})
Promise.all([rooms.decode(),house.decode()]).then(init).catch(()=>{
 shell.classList.remove('loading','ready')
 house.style.visibility='visible'
})
})()
