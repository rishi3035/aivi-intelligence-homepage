(()=>{
'use strict'
const root=document.querySelector('.journey')
const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
const shell=$('.story-shell'),pin=$('.story-pin'),canvas=$('.action'),pan=$('.pan'),house=$('.base-view')
const chapters=all('.chapter'),tabs=all('.room-key'),switches=all('.switch button'),pause=$('.pause')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const short=matchMedia('(max-height:585px),(max-width:340px) and (max-height:670px)')
const notes=$('.note'),notify=all('.note span'),screen=$('.zoom-screen img'),dialog=$('dialog')
const {min,max,round,floor}=Math,limit=(v,end=1)=>max(0,min(end,v))
const ease=v=>v*v*(3-2*v)
let step=-1,room=-1,solved=false,paused=reduced.matches,clock=0,entered=0
let painter,frame=0,last=0,onstage=true,renderRoom=-1,transition,overlay
let speech=-1,lastNotice=-1
shell.classList.add('loading')
const rooms=new Image()
rooms.src='/assets/'+root.dataset.kind+'-rooms.webp'
function fit(){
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
function select(next){
 if(step===next)return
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
 switches.forEach(el=>el.setAttribute('aria-pressed',+el.dataset.go===step))
 $('.progress').textContent=step+' / 8'
 $('[data-move="1"]').textContent=step===8?'View product':solved?'Next room':'See solution'
 $('.announcement').textContent=ch?ch.querySelector(solved?'.answer h2':'.problem h2').textContent:$('h1').textContent
 if(overlay){chapters[+overlay.dataset.owner].append(overlay);overlay=null}
 if(ch){
   overlay=ch.querySelector(solved?'.receipt-demo':'.dialogue')
   overlay.dataset.owner=room
   pan.append(overlay)
 }
 if(previous!==room){
   transition=paused||reduced.matches?null:{start:clock,from:previous,to:room}
   if(transition&&previous>=0&&room>=0)transition.between=true
 }else transition=null
 renderRoom=room
 entered=clock
 lastNotice=speech=-1
 notes.classList.remove('show')
 fit()
 request()
}
function motion(){
 pause.setAttribute('aria-label',paused?'Play motion':'Pause motion')
 pause.title=pause.getAttribute('aria-label')
 pause.querySelector('use').setAttribute('href',paused?'#play':'#pause')
 shell.classList.toggle('paused',paused)
 if(paused)transition=null
 last=0;speech=-1;lastNotice=-1;request()
}
function request(){if(!frame&&onstage&&painter)frame=requestAnimationFrame(tick)}
function tick(now){
 frame=0
 if(!onstage)return
 if(last&&!paused&&now-last<32){request();return}
 if(last&&!paused)clock+=min(.085,(now-last)/1000)
 last=now
 let zoom=room<0?0:1
 renderRoom=room
 if(transition){
   const {start,from,to,between}=transition
   const v=limit((clock-start)/(between?.94:.68))
   if(between){renderRoom=v<.5?from:to;zoom=ease(Math.abs(2*v-1))}
   else if(to<0){renderRoom=from;zoom=1-ease(v)}
   else zoom=ease(v)
   if(v>=1)transition=null
 }
 const age=max(0,clock-entered)
 painter(clock,renderRoom,solved,zoom,age)
 if(overlay){
   overlay.style.visibility=transition?'hidden':'visible'
   if(!solved){
     const turn=floor(age/3.8)%2
     if(turn!==speech){
       speech=turn
       Array.from(overlay.children).forEach((s,i)=>s.classList.toggle('talking',paused||i===turn))
     }
   }
 }else{
   const n=floor(age/4.8)%2
   if(n!==lastNotice){
     lastNotice=n;notes.classList.toggle('side',!!n)
     notify.forEach((s,i)=>s.hidden=i!==n)
   }
   notes.classList.toggle('show',!transition&&(paused||age%4.8<4.27))
 }
 if(!paused)request()
}
function init(){
 painter=theatre(canvas,house,rooms,root.dataset.kind==='college')
 shell.classList.remove('loading')
 shell.classList.add('ready')
 house.style.visibility='hidden'
 if(short.matches)select(0);else scroll()
 motion()
 new ResizeObserver(fit).observe(pan)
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
   if(!onstage||dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('header,footer,.preview'))return
   if(!['ArrowLeft','ArrowRight'].includes(e.key)||pin.getBoundingClientRect().bottom<innerHeight*.6)return
   e.preventDefault();jump(step+(e.key==='ArrowRight'?1:-1))
 })
}
all('[data-screen]').forEach(tab=>tab.onclick=()=>{
 all('[data-screen]').forEach(x=>x.setAttribute('aria-pressed',x===tab))
 screen.src='/assets/'+tab.dataset.screen+'.jpg'
 screen.alt=tab.textContent
})
$('.zoom-screen').onclick=()=>{
 const large=dialog.querySelector('img')
 large.src=screen.src;large.alt=screen.alt
 dialog.showModal()
}
dialog.onclick=e=>{if(e.target.tagName!=='IMG')dialog.close()}
Promise.all([rooms.decode(),house.decode()]).then(init).catch(()=>{
 shell.classList.remove('loading','ready')
 house.style.visibility='visible'
})
})()
