(()=>{
'use strict';
const $=s=>document.querySelector(s);
const tour=$('#tour'),world=$('#world'),ctx=world.getContext('2d');
const plate=$('#office'),building=$('#house'),copy=$('#copy'),heading=$('#heading'),controls=$('#controls'),steps=$('#steps'),zones=$('#zones'),caption=$('#caption'),motion=$('#motion');
const nav=$('nav'),trigger=$('.toggle'),transcript=$('.transcript'),status=$('#state');
const {min,max,sin,cos,PI,abs}=Math;
const clamp=(value,low=0,high=1)=>max(low,min(high,value));
const mix=(a,b,v)=>a+(b-a)*v, smooth=p=>p*p*(3-2*p);
const px=n=>n+'px';
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let paused=reduced.matches, screen=0, before=0, journey=1, duration=.86, now=0, elapsed=0, last=0, ready=false, lastLine=-1, frameId, dirty=true;
let W,H,dpr,home,inside,small,short,skyTop;
const dims=[[247,249,556,172],[1365,249,560,172],[247,442,556,173],[1365,442,560,173]];
const anchors=['top',...departments.map(d=>d.slug)];
const studio=makeStudio(ctx);
let architectureView;
const dark=()=>document.documentElement.dataset.theme==='dark';
const closing=$('#evening'),lab=$('#lab');
const eveningContext=closing.getContext('2d'),labContext=lab.getContext('2d');
const outside=makeStudio(eveningContext);
let labVisible=false,endingVisible=false,extrasAt=-10;
const layers=departments.map((dept,i)=>{
 const layer=document.createElement('canvas');layer.width=1122;layer.height=350;
 const context=layer.getContext('2d');const draw=officeStudio(context,plate);
 return {layer,draw,stamp:-10,mode:''}
});
function rect(node,x,y,w,h){Object.assign(node.style,{left:px(x),top:px(y),width:px(w),height:px(h)})}
function measure(){
 W=tour.clientWidth;H=tour.clientHeight;small=W<=630;short=innerHeight<=580;
 dpr=min(2,window.devicePixelRatio||1,2700/W);
 world.width=Math.round(W*dpr);world.height=Math.round(H*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 const textHeight=copy.offsetHeight;
 let gap=small?(short?24:clamp(H*.115,75,96)):clamp(H*.066,15,69);
 const available=max(115,H-textHeight-gap-(small?60:18));
 // Scale the complete scene and its hit zones together without stretching actors.
 const bw=min(small?W*1.26:W<980?W*.98:W*.945,2172,available*(short?2.8:2.91));
 const bh=bw/3;
 const offset=max(3,(H-textHeight-gap-bh)*(short?.54:small?.47:.60));
 copy.style.top=px(offset);
 skyTop=offset+textHeight+gap*.22;
 home={x:(W-bw)/2,y:offset+textHeight+gap,w:bw,h:bh};
 rect(zones,home.x,home.y,bw,bh);
 // Keep the headline, room, captions and controls in separate bands. The
 // captions occupy the height of the longest line, so the room never jumps.
 const headerH=heading.offsetHeight;
 const titleGap=short?7:clamp(H*.035,12,29);
 const captionGap=short?8:clamp(H*.032,14,26);
 const captionH=caption.offsetHeight;
 const controlsGap=short?8:clamp(H*.03,14,28);
 const controlsH=short?32:small?34:38;
 const reserve=headerH+titleGap+captionGap+captionH+controlsGap+controlsH;
 const maxHeight=max(60,H-reserve-(short?10:32));
 let iw=min(W*(small?.95:.91),1550,maxHeight*1122/350);
 let ih=iw*350/1122;
 if(small&&!short){iw=W*.95;ih=max(iw*350/1122,min(W*.68,maxHeight,370))}
 const cy=max(2,(H-reserve-ih)/2);
 heading.style.top=px(cy);
 inside={x:(W-iw)/2,y:cy+headerH+titleGap,w:iw,h:ih};
 const captionY=inside.y+ih+captionGap;
 caption.style.top=px(captionY);
 const controlsY=screen?captionY+captionH+controlsGap+controlsH/2:min(H-24,home.y+bh*.89+(small?36:32));
 controls.style.top=px(controlsY);controls.style.bottom='auto';controls.style.height='0px';
 dirty=true;run()
}
function calcView(i){
 if(!i)return {x:home.x,y:home.y,w:home.w,h:home.h,rx:0,ry:0,zoom:0};
 const [x,y,w,h]=dims[i-1];const fullWidth=inside.h*1122/350;
 const focus=departments[i-1].focus/1122;
 const shift=clamp(fullWidth*focus-inside.w*.5,0,max(0,fullWidth-inside.w));
 const scaleX=fullWidth/w,scaleY=inside.h/h;
 return {x:inside.x-shift-x*scaleX,y:inside.y-y*scaleY,w:2172*scaleX,h:724*scaleY,rx:shift,ry:0,zoom:1}
}
function camera(){
 const a=calcView(before),b=calcView(screen),p=smooth(journey);
 if(journey>=1)return b;
 let pull=screen&&before?1-.51*sin(PI*p):1;
 const w=mix(a.w,b.w,p)*pull,h=mix(a.h,b.h,p)*pull;
 const cx=mix((W/2-a.x)/a.w,(W/2-b.x)/b.w,p);
 const cy=mix((H/2-a.y)/a.h,(H/2-b.y)/b.h,p);
 return {x:W/2-cx*w,y:H/2-cy*h,w,h,zoom:screen&&before?1-.92*sin(PI*p):mix(a.zoom,b.zoom,p)}
}
function shot(i,t,mode,target=ctx,night=dark(),auxiliary=false){
 const l=layers[i];
 if(l.mode!==mode||l.night!==night||abs(l.stamp-t)>(mode==='detail'?.015:.047)||dirty){
   l.draw(i,t,!auxiliary&&screen===i+1?elapsed:t+i*1.8,mode,night);l.night=night;l.stamp=t;l.mode=mode
 }
 const [x,y,w,h]=dims[i];if(target)target.drawImage(l.layer,x,y,w,h)
}
function street(t,ctx,studio,night){
 const {human,line,box,oval,at,end}=studio;
 function walker(i,dir,start,speed,s,base){
   const p=(speed*t+start)%2260;
   const x=dir===1?p-44:2217-p;
   ctx.save();ctx.globalAlpha=clamp(min(x,2172-x)/85);
   human({x,y:base,id:i,size:s,facing:dir,time:t,pose:'walk',phase:p/(204*s*.88)});
   ctx.restore()
 }
 human({x:949,y:619,id:4,size:.335,facing:1,time:t,pose:t%7<3.8?'talk':'idle',say:t%7<3.8,gesture:clamp(min(t%7,3.8-t%7)*2.7)});
 human({x:1017,y:621,id:6,size:.319,facing:-1,time:t,pose:'tablet',say:t%7>=3.8,gesture:clamp(min(t%7-3.8,7-t%7)*2.7)});
 walker(17,-1,443,67,.335,624);walker(19,1,315,72,.355,627);
 walker(16,1,1310,63,.33,626);walker(18,-1,1580,76,.37,632);
 if(night)return;
 // Small birds alternate a few wing beats and a glide over the roof.
 for(let i=0;i<3;i++){
  const q=(t*86+142+i*54)%2440;
  at(q-65,74+i*9+sin(t*1.6+i*.64)*9,.055,1-i*.13,1-i*.13);
  let f=sin(t*11+i*2.8)*max(.23,cos(.91*t+i*.4));
  oval(0,0,5,1.75,'#53545b');line(-.5,0,-9,-4+7*f,'#474751',2);line(-9,-4+7*f,-16,-4+11*f,'#474751',1.15);
  line(1,0,7,-5+7*f,'#54545c',1.8);line(7,-5+7*f,12,-5+9*f,'#54545c',1.1);
  end()
 }
}
function render(){
 if(!ready)return;
 const v=camera();
 ctx.clearRect(0,0,W,H);
 if(dark()&&(!screen||!before)&&v.zoom<.7){
   ctx.save();ctx.globalAlpha=1-clamp(v.zoom/.7);
   architectureView.sky(ctx,now,W*.055,skyTop,W*.89,home.y+home.h*.222-skyTop,small?.86:1);
   ctx.restore()
 }
 const crop=smooth(clamp((v.zoom-.77)/.23));
 ctx.save();
 if(crop>.0001){
   ctx.beginPath();ctx.roundRect(inside.x*crop,inside.y*crop,mix(W,inside.w,crop),mix(H,inside.h,crop),18*crop);ctx.clip()
 }
 ctx.translate(v.x,v.y);ctx.scale(v.w/2172,v.h/724);
 if(journey<1||!screen)architectureView.draw(ctx,now,dark());
 for(let i=0;i<4;i++){
   const [x,y,w,h]=dims[i];
   if(v.x+(x+w)*v.w/2172<0||v.x+x*v.w/2172>W||v.y+(y+h)*v.h/724<0||v.y+y*v.h/724>H)continue;
   if(journey===1&&screen&&i!==screen-1)continue;
   shot(i,now,v.zoom>.64?'detail':'small');
 }
 if((!screen||journey<1)&&v.zoom<.94)street(now,ctx,studio,dark());
 ctx.restore();
 const intro=1-clamp(v.zoom*3.4);
 copy.style.opacity=screen&&before?0:intro;
 copy.style.transform='translateY('+px(-28*(1-intro))+')';
 if(screen)heading.style.opacity=clamp((journey-.57)/.37);
 if(screen){
   const turn=conversationTurn(departments[screen-1],elapsed);
   if(turn!==lastLine){
     for(const [i,line] of Array.from(caption.children).entries())line.classList.toggle('active',i===turn);
     lastLine=turn
   }
   caption.style.opacity=clamp((journey-.85)/.15)
 }
 dirty=false
}
function dialogue(room){
 return room.notes.map((text,i)=>{
   const {name,role,portrait}=room.speakers[i%room.speakers.length];
   const position=(portrait%4)*100/3+'% '+Math.floor(portrait/4)*100+'%';
   return '<p class="line"><span class="portrait" aria-hidden="true" style="background-position:'+position+'"></span>'+
     '<span><strong>'+name+'</strong><span class="role"> · '+role+'</span><span class="said">'+text+'</span></span></p>'
 }).join('')
}
function extraScenes(){
 if(!dirty&&now-extrasAt<.054)return;
 extrasAt=now;
 if(labVisible){
   shot(3,now,'detail',null,dark(),true);
   labContext.drawImage(layers[3].layer,262,0,607,350,0,0,lab.width,lab.height);
 }
 if(endingVisible){
   const c=eveningContext;
   c.clearRect(0,0,2172,724);
   architectureView.sky(c,now,44,2,2084,123,1.8);
   architectureView.draw(c,now,true);
   for(let i=0;i<4;i++)shot(i,now,'small',c,true,true);
   street(now,c,outside,true);
 }
}
const observe=new IntersectionObserver(entries=>{
 for(const e of entries){
   if(e.target===lab)labVisible=e.isIntersecting;
   else endingVisible=e.isIntersecting;
 }
 dirty=true;run()
});
observe.observe(closing);observe.observe(lab);
window.addEventListener('lightingchange',()=>{dirty=true;extrasAt=-10;run()});
function tick(time){
 frameId=0;
 const dt=last?min((time-last)/1000,.1):0;
 if(dt<(screen||journey<1?.015:.027)&&!dirty&&last){run();return}
 last=time;
 if(!paused)now+=dt;
 if(journey<1){journey=min(1,journey+dt/duration);if(journey>=1){before=screen;lastLine=-1;dirty=true}}
 else if(!paused)elapsed+=dt;
 if(endingVisible||labVisible)extraScenes();
 if(scrollY<H+4)render();else dirty=false;
 if(!paused||journey<1)run()
}
function run(){if(ready&&!frameId&&!document.hidden&&(scrollY<H+4||labVisible||endingVisible))frameId=requestAnimationFrame(tick)}
function setPaused(value){
 paused=value;const label=value?'Play animation':'Pause animation';
 motion.setAttribute('aria-label',label);motion.title=label;
 motion.querySelector('use').setAttribute('href',value?'#play':'#pause');
 document.body.classList.toggle('paused',paused);
 window.dispatchEvent(new CustomEvent('tourmotion',{detail:{paused}}));
 for(const control of document.querySelectorAll('.extra-pause')){
   control.setAttribute('aria-label',label);
   control.querySelector('use').setAttribute('href',value?'#play':'#pause')
 }
 if(value&&screen)elapsed=Math.floor(elapsed/beat)*beat+clamp(elapsed%beat,.4,3.8);
 dirty=true;run()
}
const product=$('#product'),links=$('#links');
function drop(show){links.hidden=!show;product.setAttribute('aria-expanded',String(show))}
product.onclick=()=>drop(links.hidden);
document.addEventListener('focusin',e=>{if(!e.target.closest('.dropdown'))drop(false)});
function menu(show){
 drop(false);
 nav.classList.toggle('open',show);trigger.setAttribute('aria-expanded',String(show));
 trigger.setAttribute('aria-label',show?'Close navigation':'Open navigation')
}
function go(dest,push=true){
 if(window.scrollY>0)window.scrollTo(0,0);
 menu(false);dest=clamp(dest,0,4);
 if(dest===screen&&ready){dirty=true;run();if(push&&location.hash!=='#'+anchors[screen])history.pushState(null,'','#'+anchors[screen]);return}
 before=screen;screen=dest;elapsed=.38;lastLine=-1;
 journey=paused||reduced.matches||!ready?1:0;
 duration=screen&&before?1.1:.94;
 if(journey===1)before=screen;
 if(!ready)copy.style.opacity=screen?0:1;
 copy.inert=!!screen;copy.setAttribute('aria-hidden',String(!!screen));
 zones.hidden=!!screen;
 heading.hidden=!screen;steps.hidden=!screen;
 caption.hidden=!screen;
 caption.replaceChildren();caption.style.opacity=0;
 if(screen){
   const d=departments[screen-1];
   caption.innerHTML=dialogue(d);
   heading.querySelector('.eyebrow span').textContent=d.name;
   heading.querySelector('use').setAttribute('href','#'+d.icon);
   heading.querySelector('h2').textContent=d.title;
   $('#next').setAttribute('aria-label',screen===4?'Continue to AIVI overview':'Next room');$('#next').classList.toggle('restart',screen===4);
 }
 document.querySelectorAll('nav a,.dots a').forEach(a=>{
   if(a.hash==='#'+anchors[screen])a.setAttribute('aria-current','step');
   else a.removeAttribute('aria-current')
 });
 status.textContent=screen?'Room '+screen+' of 4, '+departments[screen-1].name:'Office overview';
 if(push)history.pushState(null,'','#'+anchors[screen]);
 measure()
}
function products(id){
 menu(false);history.pushState(null,'','#'+id);document.getElementById(id).scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
}
function move(d){if(journey>=1){if(screen===4&&d>0)products('recognition');else go(screen+d)}}
window.addEventListener('scroll',()=>{
 const reading=scrollY>20;
 document.body.classList.toggle('reading',reading);
 if(scrollY<H+4||labVisible||endingVisible)run()
},{passive:true});
let wheelTime=-2000,total=0,lastWheel=-2000,touchX=0,touchY=0;
window.addEventListener('wheel',e=>{
 if(scrollY>0||e.ctrlKey||e.target.closest('.transcript'))return;
 if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
 e.preventDefault();
 const time=performance.now(),gap=time-lastWheel;lastWheel=time;
 if(journey<1||time-wheelTime<780||(gap<90&&time-wheelTime<1320))return;
 if(gap>240)total=0;
 total+=e.deltaY*(e.deltaMode===1?22:e.deltaMode===2?400:1);
 if(abs(total)<24)return;
 move(Math.sign(total));total=0;wheelTime=time
},{passive:false});
tour.addEventListener('touchstart',e=>{if(scrollY>0){touchY=-1;return}if(e.touches.length===1){touchY=e.touches[0].clientY;touchX=e.touches[0].clientX}},{passive:true});
tour.addEventListener('touchend',e=>{
 if(touchY<0||scrollY>0||e.target.closest('.transcript')||e.touches.length)return;
 const dy=touchY-e.changedTouches[0].clientY,dx=touchX-e.changedTouches[0].clientX;
 if(abs(dy)>36&&abs(dy)>abs(dx))move(Math.sign(dy))
},{passive:true});
document.addEventListener('click',e=>{
 if(!e.target.closest('.dropdown'))drop(false);
 const link=e.target.closest('a[href^="#"]');
 if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
   if(link.hash&&!anchors.includes(link.hash.slice(1))&&document.getElementById(link.hash.slice(1))){e.preventDefault();products(link.hash.slice(1));return}
   const index=anchors.indexOf(link.hash.slice(1));
   if(index!==-1){e.preventDefault();go(index)}
 }else if(!e.target.closest('.toggle,nav'))menu(false)
});
trigger.onclick=()=>menu(!nav.classList.contains('open'));
motion.onclick=()=>setPaused(!paused);
for(const b of document.querySelectorAll('.extra-pause'))b.onclick=motion.onclick;
$('#exit').onclick=()=>go(0);
$('#next').onclick=()=>move(1);
$('#prev').onclick=()=>go(screen-1);
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='Escape'){
   if(!links.hidden){drop(false);product.focus()}else if(transcript.open)transcript.open=false;
   else if(nav.classList.contains('open'))menu(false);
   else if(scrollY===0)go(0);return
 }
 if(scrollY>0||e.target.closest('.transcript,nav,#theme'))return;
 if(e.key==='Home'){e.preventDefault();go(0);return}
 if(e.key===' '&&e.target.closest('button,a'))return;
 const direction={ArrowUp:-1,ArrowLeft:-1,PageUp:-1,ArrowDown:1,ArrowRight:1,PageDown:1,' ':e.shiftKey?-1:1}[e.key];
 if(direction){e.preventDefault();if(!e.repeat)move(direction)}
});
history.scrollRestoration='manual';
window.addEventListener('popstate',()=>{const id=location.hash.slice(1);if(anchors.includes(id)||!id)go(max(0,anchors.indexOf(id)),false);else document.getElementById(id)?.scrollIntoView()});
window.addEventListener('resize',measure);
document.addEventListener('visibilitychange',()=>{last=0;run()});
reduced.addEventListener('change',e=>setPaused(e.matches));
transcript.querySelector('div').innerHTML=departments.map(d=>'<h3>'+d.name+'</h3>'+dialogue(d)).join('');
go(max(0,anchors.indexOf(location.hash.slice(1))),false);
setPaused(paused);
Promise.all([building.decode(),plate.decode(),$('#securityLogo').decode(),$('#campusLogo').decode(),document.fonts.ready]).then(()=>{
 architectureView=architecture(building);ready=true;measure();render();building.hidden=true;tour.classList.add('ready');const initial=location.hash.slice(1);if(initial&&!anchors.includes(initial))document.getElementById(initial)?.scrollIntoView();run()
});
})();
