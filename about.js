(()=>{
'use strict'
const $=s=>document.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)')
const contact='/contact/',team='/team/'
const scenes={
 india:[
 [418,137,836,'','Meet the team',team],
 [142,163,280,'We started in eastern Uttar Pradesh. Gorakhpur is still our headquarters.','Meet the team',team],
 [439,126,287,'Our New Delhi team works with agencies and colleges on day-to-day operations.','Contact us',contact],
 [713,105,242,'Our ambition is to bring tools built for India to teams around the world.','Partner with us',contact]
 ]
}
for(const id of Object.keys(scenes)){if(!document.getElementById(id))continue;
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
})()
