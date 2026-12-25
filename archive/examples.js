(() => {
  const one = selector => document.querySelector(selector);
  const choices = [...document.querySelectorAll('[data-demo]')];
  const languages = [...document.querySelectorAll('[data-lang]')];
  const section=one('#sample'), steps=one('#sequence'), next=one('#advance');
  const video=one('#demo-film'), drawing=one('#demo-drawing'), screen=one('.screen');
  const play=one('#play-demo'), track=one('#timeline'), timing=one('#elapsed');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const length=18, chapterLength=6;
  const scripts=[
    {name:'Hack My Website',film:'handover',title:'Hand over a client website',steps:[
      ['Review the release','The agency’s first review gives the storefront a Launch Trust Score of 78 out of 100. Three items need attention.'],
      ['Compare the results','The team verifies two fixes. The score rises to 87, with one item left to discuss with the client.'],
      ['Prepare the handover','The PDF report shows the new score, the two verified fixes and the remaining open item.']
    ]},
    {name:'AIVI Campus OS',film:'campus-demo',title:'Prepare for a placement drive',steps:[
      ['Review a résumé','A student lists a timetable app on their résumé. Campus OS asks which part of the project they built.'],
      ['Try an interview question','The interviewer asks what problem the timetable app solved. Switch between Hindi and English to practise.'],
      ['Read the feedback','The student describes a timetable clash warning. Campus OS asks how they tested it.']
    ]}
  ];
  let demo=0,hindi=false,chapter=-1,position=0,visible=false;
  let paused=reduced.matches,loaded=false,fallback=false,frame=0,previous=0;
  const running=()=>visible&&!document.hidden&&!paused;
  function update() {
    const index=Math.min(2,Math.floor(position/chapterLength));
    if(index!==chapter){
      chapter=index;
      Array.from(steps.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      next.textContent=index===2?'Start again':'Next step';
      one('#frame-description').textContent=scripts[demo].steps[index].join('. ');
    }
    track.value=position;
    const readout='0:'+String(Math.floor(position)).padStart(2,'0');
    timing.textContent=readout+' / 0:18';
    track.setAttribute('aria-valuetext',readout+' of 0:18');
  }
  function paint(){
    drawDemo(drawing.getContext('2d'),demo,position,hindi)
  }
  function tick(time){
    frame=0;
    if(!running())return;
    if(fallback){
      if(!previous||time-previous>=39){
        position=(position+(previous?Math.min(.1,(time-previous)/1000):0))%length;
        previous=time;paint()
      }
    }else if(video.readyState>=2)position=video.currentTime;
    update();frame=requestAnimationFrame(tick)
  }
  function useDrawing(){
    if(fallback)return;
    fallback=true;video.pause();video.hidden=true;drawing.hidden=false;paint();
    sync()
  }
  function sync(){
    const active=running(), label=active?'Pause demo':'Play demo';
    play.setAttribute('aria-label',label);
    screen.setAttribute('aria-label',label);
    play.querySelector('use').setAttribute('href',active?'#pause':'#play');
    if(!active){
      video.pause();cancelAnimationFrame(frame);frame=0;previous=0;return
    }
    if(!loaded){loadFilm();return}
    if(!fallback&&video.paused){
      video.play().catch(err=>{
        if(err.name==='AbortError'||!running())return;
        if(err.name==='NotSupportedError')useDrawing();
        else {paused=true;sync()}
      })
    }
    if(!frame)frame=requestAnimationFrame(tick);
  }
  function jump(seconds){
    position=Math.min(length-.05,Math.max(0,seconds));
    if(fallback)paint();
    else if(loaded)video.currentTime=position;
    update()
  }
  function loadFilm(){
    loaded=true;fallback=false;video.hidden=false;drawing.hidden=true;
    video.pause();video.muted=true;video.loop=true;
    if(!video.canPlayType('video/mp4; codecs="avc1.64001f"')){useDrawing();return}
    video.src='assets/'+scripts[demo].film+(demo&&hindi?'-hi':'')+'.mp4';
    video.load();video.currentTime=position;sync()
  }
  function selectProduct(i){
    demo=i;chapter=-1;
    const data=scripts[i];
    choices.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
    one('#scenario').textContent=data.title;
    one('.film-head strong').textContent=data.name;
    one('.film-head .mini').className='mini '+(demo?'orange':'blue');
    one('.languages').hidden=!demo;
    one('.sample-label').hidden=!!demo;
    video.poster='assets/'+data.film+'.webp';
    steps.innerHTML=data.steps.map(([title,detail],j)=>
      '<button type="button" data-step="'+j+'"><span>'+ (j+1)+'</span><div><strong>'+title+'</strong><p>'+detail+'</p></div></button>').join('');
    position=paused?3:.4;
    update();if(loaded)loadFilm()
  }
  video.addEventListener('error',useDrawing);
  choices.forEach((button,i)=>button.onclick=()=>{if(i!==demo)selectProduct(i)});
  languages.forEach(button=>button.onclick=()=>{
    const selected=button.dataset.lang==='hi';
    if(selected===hindi&&chapter!==0)return;
    hindi=selected;
    languages.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    // Land on the interview if the language changes during the résumé review.
    position=Math.max(1,chapter)*chapterLength+(paused?3:.5);
    chapter=-1;update();loadFilm()
  });
  function selectStep(i){jump(i*chapterLength+(paused?3:.32))}
  steps.onclick=e=>{
    const button=e.target.closest('[data-step]');
    if(button)selectStep(Number(button.dataset.step))
  };
  next.onclick=()=>selectStep((chapter+1)%3);
  play.onclick=screen.onclick=()=>{paused=!paused;sync()};
  track.oninput=()=>jump(Number(track.value));
  window.addEventListener('tourmotion',e=>{paused=e.detail.paused;sync()});
  document.addEventListener('visibilitychange',sync);
  selectProduct(0);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting&&entry.intersectionRatio>=.25;
    if(visible&&!loaded)loadFilm();else sync()
  },{threshold:[0,.25]}).observe(screen)
})();
