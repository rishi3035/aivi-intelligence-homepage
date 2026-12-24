(() => {
  const root=document.documentElement;
  const button=document.querySelector('#theme');
  const dark=()=>root.dataset.theme==='dark';
  function choose(night){
    root.dataset.theme=night?'dark':'light';
    button.setAttribute('aria-checked',String(night));
    button.title=night?'Switch to light mode':'Switch to dark mode';
    try{localStorage.setItem('aivi-theme',root.dataset.theme)}catch{}
    window.dispatchEvent(new Event('lightingchange'));
  }
  choose(dark());
  let start=null,dragged=false;
  button.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    start=e.clientY;dragged=false;button.setPointerCapture(e.pointerId)
  });
  button.addEventListener('pointermove',e=>{
    if(start===null)return;
    if(Math.abs(e.clientY-start)>5)dragged=true;
    if(dragged){
      const bounds=button.getBoundingClientRect(),night=e.clientY>bounds.top+bounds.height/2;
      if(night!==dark())choose(night)
    }
  });
  button.addEventListener('lostpointercapture',()=>{start=null});
  button.addEventListener('click',e=>{if(!dragged||!e.detail)choose(!dark());dragged=false});
  button.addEventListener('keydown',e=>{
    if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();e.stopPropagation();choose(e.key==='ArrowDown')}
  });
})();
