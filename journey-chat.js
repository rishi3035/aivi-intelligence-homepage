(()=>{
'use strict'
const $=s=>document.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)')
const contact='https://aiviintelligence.com/contact/',team='https://aiviintelligence.com/team/'
const scenes={
 india:[
 [418,137,836,'','Meet the team ↗',team],
 [142,163,280,'We started in eastern Uttar Pradesh. Gorakhpur is still our headquarters.','Meet the team ↗',team],
 [439,126,287,'Our New Delhi team works with agencies and colleges on day-to-day operations.','Contact us ↗',contact],
 [713,105,242,'Our ambition is to bring tools built for India to teams around the world.','Partner with us ↗',contact]
 ]
}
for(const id of Object.keys(scenes)){
 const section=$('#'+id),stage=section.querySelector('.stage'),lens=section.querySelector('.lens'),model=section.querySelector('.model'),bar=section.querySelector('.stops'),info=section.querySelector('.change')
 const stops=scenes[id],n=stops.length-1
 let current=-1,scheduled=false
 const position=()=>parseFloat(getComputedStyle(stage).top)-section.getBoundingClientRect().top
 const stride=()=>Math.max(1,(section.offsetHeight-stage.offsetHeight-1)/n)
 function jump(i){
   window.scrollTo({top:window.scrollY-position()+stride()*i,behavior:reduced.matches?'instant':'smooth'})
 }
 Array.from(bar.children).forEach((b,i)=>b.onclick=()=>jump(i+1))
 // Move one stop per wheel gesture while the stage is pinned. Let the
 // browser handle touch scrolling, fine trackpad deltas and both exits.
 let lastJump=-Infinity, lastWheel=-Infinity
 section.addEventListener('wheel',e=>{
   if(e.ctrlKey||reduced.matches||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return
   const y=position(),step=stride()
   if(y < -2 || y>n*step+2)return
   const dir=Math.sign(e.deltaY),now=performance.now(),gap=now-lastWheel
   lastWheel=now
   if(now-lastJump<700 || (gap<80&&now-lastJump<1050)){e.preventDefault();return}
   if((e.deltaMode===0 && Math.abs(e.deltaY)<28)||current+dir<0||current+dir>n)return
   e.preventDefault();lastJump=now;jump(current+dir)
 },{passive:false})
 function draw(force){
   scheduled=false
   const i=Math.max(0,Math.min(n,Math.floor(position()/stride()+.5)))
   if(!force&&current===i)return
   const [x,y,span,copy,title,href]=stops[i]
   const w=lens.clientWidth,h=lens.clientHeight,H=274
   const scale=i?Math.min(w/span,h/165):Math.min(w/836,h/H)
   const effectiveW=Math.min(w,scale*span),effectiveH=Math.min(h,scale*H)
   const cx=Math.min(836-effectiveW/(scale*2),Math.max(x,effectiveW/(scale*2)))
   const cy=Math.min(H-effectiveH/(scale*2),Math.max(y,effectiveH/(scale*2)))
   model.style.transform='translate3d('+(w/2-cx*scale)+'px,'+(h/2-cy*scale)+'px,0) scale('+(scale*836/w)+')'
   lens.style.clipPath='inset('+Math.max(0,(h-effectiveH)/2-1)+'px '+Math.max(0,(w-effectiveW)/2-1)+'px round '+(i?22:0)+'px)'
   if(current===i)return
   current=i
   Array.from(bar.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j+1===i)))
   bar.style.setProperty('--progress',Math.max(0,(i-1)/(n-1)*100)+'%')
   info.replaceChildren()
   if(copy){
     const caption=document.createElement('span');caption.textContent=copy;info.append(caption)
     const reset=document.createElement('button');reset.textContent='Overview';reset.onclick=()=>jump(0);info.append(reset)
   }
   const a=document.createElement('a');a.href=href;a.textContent=title;info.append(a)
 }
 draw(true)
 new ResizeObserver(()=>draw(true)).observe(lens)
 window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>draw(false))}},{passive:true})
}
const support='mailto:support@aiviintelligence.com', web='#hack-my-website',college='#campus'
let topic=""
function answer(raw){
 const s=raw.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\u0900-\u097f]+/g,' ').trim()
 const has=r=>r.test(s)
 const campus=has(/campus|college|student|university|school|placement|interview|resume|cohort|educat|higher ed|naac|nirf|tpo|hindi|english/)
 const security=has(/hack|website|site security|cyber|web agency|agencies|agency|domain|hmw|audit|launch trust|security review/)
 if(campus!==security)topic=campus?'campus':'web'
 if(has(/privacy|personal data|store.*data|data.*(stor|handl|safe|secure|retention|protect)|confidential|gdpr|how is my data/))return ['Our privacy policy explains how AIVI collects and uses information. For questions about storage, access or retention, email support@aiviintelligence.com.','Privacy policy','https://aiviintelligence.com/privacy/']
 if(has(/contact|support team|customer support|^support$|person\b|human|phone|call me|help desk|email|sales team|talk to|speak to/))return ['You can reach our team at support@aiviintelligence.com or +91 70113 30427. This chat gives automated answers and doesn’t forward messages.','Contact AIVI',contact]
 if(has(/partner|collaborat/))return ['Tell us about your organisation, who you work with and what you’d like to build together.','Email our team',support]
 if(has(/headquarter|where.*(based|office|located|from|aivi)|location|gorakhpur|delhi|address/))return ['AIVI started in Gorakhpur, Uttar Pradesh. Our headquarters are there and our operations team works from New Delhi.','See our story','#india']
 if(has(/hiring|vacanc|internship|work (at|for|with) aivi|career|jobs? at aivi/))return ['Visit our careers page to explore opportunities at AIVI.','Careers','https://aiviintelligence.com/careers/']
 if(has(/pricing|prices?|cost|charge|fees?|paid|plan|subscription|free|kitna|how much|discount/)){
   if(topic==='campus')return ['Campus OS pricing depends on your college’s requirements. Share your student count and placement calendar with our team for a quote.','Ask about Campus OS',contact]
   return ['Hack My Website starts at ₹1,999 per month.'+(topic==='web'?' Contact us for current plan details.':' For Campus OS, ask our team for a college quote.'),'Ask about pricing',contact]
 }
 if(has(/hindi|english|languages?|हिंदी|हिन्दी|अंग्रेजी/)){topic='campus';return ['Yes. Campus OS offers voice mock interviews in Hindi and English, with feedback after practice.','Explore Campus OS',college]}
 if(has(/demo|book|trial|pilot|\btry\b|sign up|register|start using|get started|onboard/)){
   if(topic==='campus')return ['Your placement team can request a Campus OS pilot. Include your cohort size, placement calendar and what you’d like to try first.','Request a pilot',contact]
   if(topic==='web')return ['Visit Hack My Website to get started. Use a website you own or have permission to review.','Visit Hack My Website','https://aiviintelligence.com/products/hack-my-website/']
   return ['Tell our team which product you’d like to see and what you want to achieve. They can arrange a walkthrough.','Request a demo',contact]
 }
 if(has(/naac|nirf|accredit/))return ['Campus OS helps placement teams organise placement records and export evidence for NAAC and NIRF reporting.','Campus OS',college]
 if(has(/resume|\bcv\b/))return ['Campus OS compares a resume with a role and gives students feedback on areas to improve before applying.','See Campus OS',college]
 if(has(/mock|interview|practi[cs]/))return ['Students can practise interview answers in Hindi or English and use feedback to improve their next attempt.','See Campus OS',college]
 if(has(/score|report|pdf/)&&topic!=='campus')return ['Hack My Website gives teams a Launch Trust Score from 0 to 100. A PDF report shows what changed and what still needs attention.','Explore reports',web]
 if((security&&campus)||has(/both products|what.*(offer|build|make|products)|which products|what (is|does) aivi( intelligence)?( do)?$|about aivi|your products|who are you/)){topic='';return ['AIVI builds Hack My Website for website security reviews and Campus OS for mock interviews, resume feedback and college placements.','Explore our products',web]}
 if(security||topic==='web'&&has(/who|how does it|what is it|features/))return ['Agencies and software teams use Hack My Website to review their own or authorised client projects before launch and during maintenance. They can share a report with clients.','Explore Hack My Website',web]
 if(campus||topic==='campus'&&has(/who|how does it|what is it|features/))return ['Campus OS helps students practise interviews and improve their resumes. Placement teams can plan drives and compare readiness across departments.','Explore Campus OS',college]
 if(has(/^(hey|hello|hi|namaste|hii+|नमस्ते)\b/))return ['Hello! I can answer questions about our products, pricing, college pilots and support.']
 if(has(/^thank|^thanks|^ok\b/))return ['You’re welcome. I’m here if you have another question.']
 return ['I don’t have a saved answer for that yet. Try one of the suggested questions, or contact our team for a specific answer.','Contact the team',contact]
}
const log=$('.messages'),form=$('#composer'),field=form.querySelector('textarea'),send=form.querySelector('[type=submit]')
const pad=$('.ipad'),rows=$('.inboxRows'),list=$('#inbox'),search=$('.topicSearch input'),tabs=$('#show-topics'),pane=$('.chatpane'),chips=$('.starters'),identity=$('.chatIdentity'),info=$('#chat-info'),extra=$('#extras'),more=$('#show-extras'),smile=$('#show-emoji'),expand=$('.expandTablet')
const narrow=matchMedia('(max-width:890px)')
const svg=path=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>'
const icons=[
  '<img src="assets/aivi.svg" alt="">',
  '<i class="mini blue"></i>','<i class="mini orange"></i>',
  svg('M5 4h14M5 9h14M11 4c7 0 7 10 0 10H6l9 7'),
  svg('M3 8h18v12H3zM8 8V5h8v3M3 12q9 4 18 0M12 13v3'),
  svg('M9 13l6-6M8 9l4-4a5 5 0 0 1 7 7l-3 3M16 15l-4 4a5 5 0 0 1-7-7l3-3'),
  svg('M4 10h16v11H4zM7 10V7a5 5 0 0 1 10 0v3M12 14v3')
]
const profiles=[
  ['AIVI Assistant','Explore AIVI products','',0,[
    'Who is Hack My Website for?', 'Can I try Campus OS?', 'Where is AIVI based?', 'What does AIVI build?', 'How can I book a demo?', 'Talk to a person'
  ]],
  ['Hack My Website','Reviews and reports','web',1,[
    'Who is it for?', 'What is a Launch Trust Score?', 'How much does it cost?', 'Can I share a PDF report?', 'How do I get started?'
  ]],
  ['AIVI Campus OS','Interviews and placements','campus',2,[
    'How do mock interviews work?', 'Can I practise in Hindi?', 'Request a pilot', 'What about resume feedback?', 'How does it help with NAAC?'
  ]],
  ['Pricing & plans','Plans, pricing and demos','',3,[
    'Hack My Website pricing', 'Campus OS pricing', 'Book a demo', 'Talk to a person'
  ]],
  ['Careers','Jobs and internships','',4,[
    'Are you hiring?', 'What about internships?', 'Where are your offices?', 'How do I contact AIVI?'
  ]],
  ['Partnerships','Work with our team','',5,[
    'How can we partner?', 'How do I book a demo?', 'Talk to a person', 'Where is AIVI based?'
  ]],
  ['Privacy & data','How we handle your data','',6,[
    'How is my data handled?', 'Who can I contact?', 'Read the privacy policy'
  ]]
]
const colors=['white','white','white','linear-gradient(#48cf94,#13a767)','linear-gradient(#62acff,#3b73ec)','linear-gradient(#c08afd,#8055dc)','linear-gradient(#9baabb,#586477)']
function badge(i){return '<span aria-hidden="true" class="badge" style="background:'+colors[i]+'">'+icons[i]+'</span>'}
function clock(){
 const now=new Date()
 $('#tablet-clock').textContent=now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})+'　'+now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})
}
clock();setInterval(clock,30000)
const threads=profiles.map(([name,subtitle,focus,icon,list])=>({
 name,subtitle,focus,icon,list,draft:'',unread:false,used:new Set(),data:[],pending:0,queue:Promise.resolve(),started:new Date()
}))
const seed=(text,user=false)=>({text,user})
threads[0].data=[seed('Hi! I’m the AIVI assistant. How can I help?'),seed('What does AIVI build?',true),seed('We build two AI products. Hack My Website helps teams review website security, and Campus OS helps students prepare for placements.')]
for(const [i,greeting] of [
 [1,'Ask me about website reviews, client reports or pricing.'],
 [2,'I can help with interview practice, resume feedback and campus placements.'],
 [3,'Which product would you like pricing for?'],
 [4,'Looking for a role at AIVI? Ask me about careers or internships.'],
 [5,'Want to work with AIVI? I can help you reach the right team.'],
 [6,'Ask me how AIVI handles information or where to find our privacy policy.']
])threads[i].data=[seed(greeting)]
let current=threads[0],composing=false,menu='',newCount=0
function button(text,fn){
 const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;return b
}
function runMotion(el,frames,ms,easing='cubic-bezier(.2,.8,.18,1)'){
 if(reduced.matches||!el.animate)return
 return el.animate(frames,{duration:ms,easing})
}
function renderList(){
 const query=search.value.toLowerCase().trim()
 rows.replaceChildren()
 for(const t of threads){
   const found=t.list.find(x=>x.toLowerCase().includes(query))
   const match=t.data.find(x=>x.text.toLowerCase().includes(query))
   if(query&&!found&&!match&&!(t.name+' '+t.subtitle).toLowerCase().includes(query))continue
   const item=button('',()=>{select(t);if(query&&found){field.value=found;resize();field.focus({preventScroll:true})}})
   item.className='thread'+(t.unread?' unread':'')
   item.setAttribute('aria-pressed',String(t===current))
   item.setAttribute('aria-label',t.name+(t.unread?', unread reply':''))
   item.innerHTML=badge(t.icon)+'<span class="snippet"><b></b><small></small></span>'+svg('M9 5l7 7-7 7')
   item.querySelector('b').textContent=t.name
   item.querySelector('small').textContent=query&&(found||match?.text)|| (t.pending?'Typing…':t.sent?t.data.at(-1).text:t.subtitle)
   rows.append(item)
 }
 if(!rows.children.length){
   const p=document.createElement('p');p.className='emptyList';p.textContent='No matching topics. Try “pricing” or “college”.';rows.append(p)
 }
}
function toggleList(show){
 pad.classList.toggle('hideList',!show)
 tabs.setAttribute('aria-expanded',String(show))
 list.inert=!show
 pane.inert=narrow.matches&&show
}
function toggleMenu(name){
 menu=menu===name?'':name
 info.hidden=menu!=='details';identity.setAttribute('aria-expanded',String(!info.hidden))
 more.setAttribute('aria-expanded',String(menu==='questions'))
 smile.setAttribute('aria-expanded',String(menu==='emoji'))
 extra.hidden=!['questions','emoji'].includes(menu)
 extra.replaceChildren();extra.classList.toggle('faces',menu==='emoji')
 if(menu==='questions')for(const q of current.list){
   extra.append(button(q,e=>ask(q,e.currentTarget)))
 }
 if(menu==='emoji')for(const emoji of ['👋','🙂','😀','👍','🙏','🤔','❤️','🎓','👏','🎉']){
   extra.append(button(emoji,()=>{
     if(field.value.length+emoji.length<=field.maxLength)field.setRangeText(emoji,field.selectionStart,field.selectionEnd,'end')
     toggleMenu('');field.focus({preventScroll:true});resize()
   }))
 }
}
function suggestions(){
 chips.replaceChildren()
 const list=current.list.filter(x=>!current.used.has(x)).concat(current.list.filter(x=>current.used.has(x)))
 for(const q of list.slice(0,3))chips.append(button(q,e=>ask(q,e.currentTarget)))
 chips.scrollLeft=0
}
function atEnd(){log.scrollTop=log.scrollHeight}
function resize(){
 const bottom=log.scrollHeight-log.clientHeight-log.scrollTop<32
 field.style.height='auto';field.style.height=Math.min(field.scrollHeight,95)+'px'
 send.disabled=!field.value.trim()
 if(bottom)atEnd()
}
function bubble(m){
 const el=document.createElement('div')
 el.className='bubble '+(m.user?'user':'reply')
 const sr=document.createElement('span');sr.className='sr';sr.textContent=m.user?'You: ':'AIVI: '
 el.append(sr,document.createTextNode(m.text))
 if(m.label){const a=document.createElement('a');a.textContent=m.label+' ↗';a.href=m.url;el.append(a)}
 log.append(el)
 return el
}
function receipt(){
 log.querySelector('.receipt')?.remove()
 const read=document.createElement('span');read.className='receipt';read.textContent='Delivered'
 const last=log.querySelectorAll('.user')
 if(last.length)last[last.length-1].after(read)
}
function typing(){
 if(log.querySelector('.typing'))return
 const dots=document.createElement('div');dots.className='typing'
 dots.setAttribute('aria-label','AIVI is typing')
 dots.innerHTML='<i></i><i></i><i></i>';log.append(dots);atEnd()
}
function select(t){
 pane.querySelectorAll('.inflight').forEach(el=>el.remove())
 current.draft=field.value;current=t;t.unread=false
 toggleMenu('');toggleList(!narrow.matches&&!pad.classList.contains('hideList'))
 $('#contact-badge').innerHTML=badge(t.icon);identity.querySelector('b span').textContent=t.name
 field.value=t.draft;resize();log.replaceChildren()
 const stamp=document.createElement('span');stamp.className='stamp'
 stamp.textContent='Automated FAQ · Today '+t.started.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})
 log.append(stamp);t.data.forEach(bubble);receipt()
 suggestions();renderList();atEnd()
 if(t.typing)typing()
 runMotion(log,[{opacity:.13,transform:'translateX(10px)'},{opacity:1,transform:'none'}],270)
}
const delay=ms=>new Promise(resolve=>setTimeout(resolve,reduced.matches?0:ms))
function ask(raw,origin){
 const text=raw.trim()
 if(!text)return
 const start=origin.getBoundingClientRect(),t=current
 topic=t.focus
 let result
 if(/^(thanks?|thank you|👍|🙏|❤️|👏|🎉)/i.test(text))result=['You’re welcome! Let me know if you have another question.']
 else if(/^(👋|🙂|😀|hi\b|hello\b|hey\b)/i.test(text)&&text.length<=10)result=['Hi! Ask about AIVI, our products or how to get started.']
 else result=answer(text)
 const [reply,label,url]=result
 t.focus=topic;t.sent=true;t.used.add(text)
 if(origin===field){field.value='';resize();field.focus({preventScroll:true})}
 toggleMenu('');suggestions()
 const m=seed(text,true);t.data.push(m)
 log.querySelector('.typing')?.remove();log.querySelector('.receipt')?.remove()
 const msg=bubble(m);atEnd()
 // Animate on a layer above both the input and scrollable history.
 const end=msg.getBoundingClientRect(),box=pane.getBoundingClientRect()
 if(!reduced.matches&&msg.animate&&end.height<log.clientHeight*.75){
   const ghost=msg.cloneNode(true)
   ghost.setAttribute('aria-hidden','true')
   ghost.classList.add('inflight')
   Object.assign(ghost.style,{left:(end.left-box.left)+'px',top:(end.top-box.top)+'px',width:end.width+'px'})
   pane.append(ghost)
   msg.style.opacity='0'
   const x=start.left+start.width*.54-end.right+end.width*.34
   const y=start.top+start.height*.5-end.bottom+end.height*.29
   const flight=runMotion(ghost,[
     {transform:'translate('+x+'px,'+y+'px) scale(.68,.58)',opacity:.46},
     {transform:'translate(0,-3px) scale(1.035,1.055)',opacity:1,offset:.68},
     {transform:'translate(0,1px) scale(.994,.99)',opacity:1,offset:.88},
     {transform:'none',opacity:1}
   ],450,'cubic-bezier(.23,.66,.29,1)')
   const finish=()=>{msg.style.removeProperty('opacity');ghost.remove()}
   flight.onfinish=flight.oncancel=finish
 }
 t.pending++;renderList()
 t.queue=t.queue.then(async()=>{
   await delay(455)
   if(current===t){receipt();atEnd()}
   await delay(95)
   t.typing=true
   if(current===t)typing()
   await delay(Math.min(1450,620+reply.length*4))
   const response={text:reply,label,url}
   t.data.push(response);t.typing=false;t.pending--
   if(current===t){
     log.querySelector('.typing')?.remove()
     const el=bubble(response);atEnd()
     runMotion(el,[
       {opacity:.38,transform:'translateY(4px) scale('+Math.min(.8,56/el.offsetWidth)+','+Math.min(.96,34/el.offsetHeight)+')'},
       {opacity:1,transform:'translateY(-2px) scale(1.021,1.035)',offset:.66},
       {opacity:1,transform:'none'}
     ],440,'cubic-bezier(.16,.72,.25,1)')
   }else t.unread=true
   renderList()
 })
}
field.oninput=resize
field.addEventListener('compositionstart',()=>composing=true)
field.addEventListener('compositionend',()=>composing=false)
field.onkeydown=e=>{
 if(e.key==='Enter'&&!e.shiftKey&&!composing&&!e.isComposing){e.preventDefault();ask(field.value,field)}
}
form.onsubmit=e=>{e.preventDefault();ask(field.value,field)}
tabs.onclick=()=>toggleList(pad.classList.contains('hideList'))
$('.drawerShade').onclick=()=>toggleList(false)
search.oninput=renderList
search.onkeydown=e=>{if(e.key==='Enter')rows.querySelector('button')?.click()}
more.onclick=()=>toggleMenu('questions')
smile.onclick=()=>toggleMenu('emoji')
identity.onclick=()=>toggleMenu('details')
$('#compose-new').onclick=()=>{
 search.value=''
 const t={...threads.find(t=>t.name==='AIVI Assistant'),name:'New chat '+(++newCount),data:[seed('Hi! What would you like to ask AIVI?')],sent:false,subtitle:'Ask a question',draft:'',used:new Set(),focus:'',unread:false,pending:0,typing:false,queue:Promise.resolve(),started:new Date()}
 threads.unshift(t);select(t);rows.scrollTop=0;field.focus({preventScroll:true})
}
function expandChat(on){
 if(on)pad.parentElement.style.minHeight=pad.parentElement.offsetHeight+'px'
 else pad.parentElement.style.removeProperty('min-height')
 pad.classList.toggle('expanded',on)
 const title=on?'Collapse chat':'Expand chat'
 expand.title=title;expand.setAttribute('aria-label',title);expand.setAttribute('aria-pressed',String(on))
 expand.querySelector('path').setAttribute('d',on?'M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3':'M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5')
 document.querySelectorAll('body>.mast,main>section:not(#faqs),footer,#faqs>.chatFoot').forEach(el=>el.inert=on)
 requestAnimationFrame(atEnd)
}
expand.onclick=()=>expandChat(!pad.classList.contains('expanded'))
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('.popover,#show-extras,#show-emoji,.chatIdentity'))toggleMenu('')
 if(pad.classList.contains('expanded')&&!pad.contains(e.target))expandChat(false)
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 if(menu)toggleMenu('')
 else if(narrow.matches&&!pad.classList.contains('hideList'))toggleList(false)
 else if(pad.classList.contains('expanded'))expandChat(false)
})
narrow.addEventListener('change',()=>toggleList(!narrow.matches))
select(current)

pad.addEventListener('click',e=>{
 if(e.target.closest('a[href^="#"]')&&pad.classList.contains('expanded'))expandChat(false)
})

})()
