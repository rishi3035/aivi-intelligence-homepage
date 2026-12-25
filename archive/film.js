/* Shared motion artwork for the pre-rendered films and the canvas fallback.
   Times are in seconds. Each chapter lasts six seconds. */
function drawDemo(c, product, seconds, hindi=false) {
  const {sin,cos,PI,min,max,abs}=Math, tau=2*PI;
  const ink='#121926',sub='#566071', muted='#e7ebf1',good='#087d59';
  const blue='#245bdd',orange='#d65b1b',tint=product?orange:blue;
  const clamp=x=>min(1,max(0,x)),ease=x=>1-(1-clamp(x))**3;
  const chapter=min(2,Math.floor(seconds/6)), t=seconds-chapter*6;
  const anim=(start,length=.62)=>ease((t-start)/length);
  const move=(x,y,scale=1,angle=0,alpha=1)=>{
    c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(angle);c.globalAlpha*=clamp(alpha)
  };
  const end=()=>c.restore();
  const gradient=(x,y,x2,y2,...colors)=>{
    const g=c.createLinearGradient(x,y,x2,y2);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
  };
  function glow(x,y,r,col) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
  }
  function rect(x,y,w,h,r,col,border='',width=1.5){
    c.beginPath();c.roundRect(x,y,w,h,r);
    if(col){c.fillStyle=col;c.fill()}
    if(border){c.lineWidth=width;c.strokeStyle=border;c.stroke()}
  }
  function arc(x,y,r,col,width=0,from=0,to=tau){
    c.beginPath();c.arc(x,y,r,from,to);
    if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
  }
  function line(x,y,u,v,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  function txt(text,x,y,size,weight=400,color=ink,align='left',maxW=880){
    c.font=weight+' '+size+'px '+(/[\u0900-\u097f]/.test(text)?'"Noto Sans Devanagari"':'Inter')+',sans-serif';
    c.textAlign=align;c.textBaseline='alphabetic';c.fillStyle=color;
    c.fillText(text,x,y,maxW)
  }
  function paper(x,y,w,h,rad=34,fill='#fff',shade=1){
    c.save();c.shadowColor=product?'#ad511832':'#0b378332';c.shadowOffsetY=20*shade;c.shadowBlur=48*shade;
    rect(x,y,w,h,rad,fill);c.restore();rect(x,y,w,h,rad,'','#ffffffde',2.5)
  }
  function tick(x,y,r,p=1){
    if(p<=0)return;
    move(x,y,p);arc(0,0,r,'#d8f6eb');line(-r*.45,0,-r*.1,r*.31,good,r*.16);
    line(-r*.1,r*.31,r*.48,-r*.31,good,r*.16);end()
  }
  function gauge(x,y,r,value){
    arc(x,y,r,muted,17);
    arc(x,y,r,gradient(x-r,y-r,x+r,y+r,'#8cc4ff',blue,'#2338a5'),17,-PI/2,-PI/2+tau*value/100);
    const a=-PI/2+tau*value/100;
    arc(x+r*cos(a),y+r*sin(a),5,'#fff');
    txt(String(Math.round(value)),x,y+16,Math.round(.77*r),700,ink,'center');
    txt('out of 100',x,y+r*.49,Math.round(.218*r),400,sub,'center')
  }
  function badge(x,y,w,text,color=tint,bg=product?'#fff0e5':'#edf3ff'){
    rect(x,y,w,53,26,bg);
    txt(text,x+w/2,y+36,25,700,color,'center',w-24)
  }
  function stage(start,render){
    const q=anim(start,.56);
    if(!q)return;
    move(0,(1-q)*34,1,0,q);render(q);end()
  }
  function report(){
    paper(119,99,722,462,38);
    txt('Launch Trust Score',170,174,39,700);
    txt('Agency storefront',170,216,28,400,sub);
    badge(593,144,199,'First review');
    line(170,252,790,252,muted);
    gauge(289,401,101,78*anim(.22,2.5));
    const labels=['Website review','Code review','3 items to review'];
    for(let i=0;i<3;i++) stage(.65+i*.84,q=>{
      const y=337+i*76;
      if(i<2) tick(465,y-10,21,q);
      else {arc(465,y-10,21,'#fff0db');txt('!',465,y-1,27,700,'#bb630e','center')}
      txt(labels[i],504,y,29,i===2?700:400,ink)
    });
    const p=(t-.12)/2.36;
    if(p>0&&p<1){
      move(0,270+243*p,1,0,sin(PI*p));
      rect(136,-60,688,61,1,gradient(0,-60,0,0,'#4c98ff00','#468dff24'));
      line(145,0,814,0,'#66a7ff',3);end()
    }
  }
  function progress(){
    paper(112,89,736,482,40);
    txt('Follow-up review',164,164,40,700);
    const p=anim(.45,3.1);
    txt(String(Math.round(78+p*9)),165,267,82,700);
    txt('/ 100',282,264,30,400,sub);
    stage(2.3,()=>badge(572,200,223,'+9 points',good,'#dbf7ed'));
    for(let i=0;i<3;i++)line(170,311+59*i,784,311+59*i,muted,1.6);
    const points=[[176,427],[262,427],[327,397],[387,394],[491,394],[573,344],[647,344],[778,294]];
    const path=()=>{c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y))};
    const x=176+602*p;
    c.save();c.beginPath();c.rect(156,275,x-155,195);c.clip();
    path();c.lineTo(778,455);c.lineTo(176,455);c.closePath();
    c.fillStyle=gradient(0,290,0,455,'#3579fb48','#3579fb01');c.fill();
    path();c.strokeStyle=blue;c.lineWidth=8;c.stroke();c.restore();
    const j=points.findIndex(a=>a[0]>=x),a=points[max(0,j-1)],b=points[max(0,j)];
    const y=a[1]+(b[1]-a[1])*(x-a[0])/max(1,b[0]-a[0]);
    arc(x,y,22+4*sin(t*4),'#4276fb26');arc(x,y,11,blue);arc(x,y,5,'#fff');
    stage(1,()=>{tick(186,506,20);txt('2 fixes verified',220,515,27,700)});
    stage(2.45,()=>txt('1 item open',784,515,27,400,sub,'right'))
  }
  function handover(){
    for(let i=2;i>0;i--){
      move(472,332,1,(-.14+i*.1)*anim(.03,.98)*i);
      paper(-276,-253,552,500,32,i===1?'#e4edff':'#c7daff',.7);end()
    }
    paper(202,65,556,530,33);
    badge(248,111,102,'PDF');
    txt('Client handover',248,229,43,700);
    txt('Agency storefront',248,272,28,400,sub);
    for(let i=0;i<3;i++)stage(.41+i*.54,()=>{
      const y=342+64*i;
      line(248,y-45,706,y-45,muted);
      txt(['Launch Trust Score','Verified fixes','Open items'][i],248,y,27,400,sub);
      txt(['87 / 100','2','1'][i],706,y,29,700,ink,'right')
    });
    stage(2.48,q=>{
      const r=1+.055*sin(t*4)*(1-q);
      move(634,555,r);
      paper(-148,-46,296,92,45,blue,.63);
      arc(-96,0,20,'#fff');line(-105,0,-98,6,blue,4);line(-98,6,-87,-7,blue,4);
      txt('Ready to share',-60,9,26,700,'#fff');end()
    })
  }
  function resume(){
    move(456,325,1,-.09*anim(.08));
    paper(-295,-237,590,500,29,'#ffe1c4',.7);end();
    paper(172,67,604,516,30);
    txt('Student résumé',219,147,41,700);
    txt('Software engineer',219,190,28,400,sub);
    line(219,222,728,222,muted);
    txt('Projects',219,283,28,700,sub);
    rect(211,307,440*anim(.55,1.35),50,6,'#ffe4c7');
    txt('Campus timetable app',219,344,33,700);
    for(let i=0;i<3;i++)rect(219,390+i*34,[464,394,255][i]*anim(.18*i+.26),13,6,muted);
    stage(1.89,q=>{
      move(0,-sin(t*1.8)*4);
      paper(316,432,554,126,27,'#fff',.72);
      arc(374,494,31,orange);
      for(const [dx,dy,r] of [[-4,2,16],[10,-10,6]]){
        const x=374+dx,y=494+dy;
        c.beginPath();c.moveTo(x-r,y);
        for(const [u,v] of [[0,-1],[1,0],[0,1],[-1,0]])c.quadraticCurveTo(x,y,x+u*r,y+v*r);
        c.fillStyle='#fff';c.fill()
      }
      txt('Add your contribution',426,485,31,700);
      txt('What did you build?',426,526,28,400,sub);end()
    })
  }
  function interview(){
    const x=480,y=179;
    for(let i=0;i<3;i++){
      const p=(t*.53+i/3)%1;
      arc(x,y,79+p*89,'rgba(218,94,24,'+((1-p)*.33)+')',3)
    }
    glow(x,y,130,'#ff87335e');
    arc(x,y,78,gradient(x-45,y-76,x+23,y+83,'#ffaf58','#f77a2c','#db470b'));
    rect(x-14,y-38,28,52,14,'','#fff',6);
    arc(x,y-1,28,'#fff',6,0,PI);line(x,y+28,x,y+39,'#fff',6);line(x-12,y+40,x+12,y+40,'#fff',6);
    txt(hindi?'मॉक इंटरव्यू':'Mock interview',480,342,31,700,orange,'center');
    const question=hindi?['आपने टाइमटेबल ऐप में','कौन-सी समस्या हल की?']:['What problem did you solve','in the timetable app?'];
    question.forEach((s,i)=>stage(.35+i*.32,()=>txt(s,480,410+53*i,43,700,ink,'center',816)));
    for(let i=0;i<59;i++){
      const w=abs(sin(t*4.95+i*.32)+cos(i*.83+t*3.5))*.46;
      const height=8+anim(.1)*108*w*sin(PI*i/58)**1.45;
      rect(131+12*i,553-height/2,7.5,height,3.75,gradient(0,493,0,609,'#ffb05e','#e96420','#ffb05e'))
    }
  }
  function feedback(){
    paper(100,107,760,443,40);
    txt(hindi?'इंटरव्यू पर सुझाव':'Interview feedback',154,192,42,700);
    const answer=hindi?['“मैंने ऐसा फ़ीचर बनाया जो दो कक्षाओं का','समय टकराने पर चेतावनी देता है।”']:['“I built a warning that tells students','when two classes overlap.”'];
    answer.forEach((v,i)=>stage(.4+.49*i,()=>txt(v,154,269+i*45,34,400,ink,'left',661)));
    stage(1.76,()=>{
      rect(150,365,661,129,24,'#fff1e6');
      tick(204,428,27,anim(2.2));
      txt(hindi?'उदाहरण जोड़ें':'Add an example',253,418,31,700);
      txt(hindi?'आपने चेतावनी की जाँच कैसे की?':'How did you test the warning?',253,459,28,400,sub,'left',528)
    })
  }
  c.save();c.scale(c.canvas.width/960,c.canvas.height/660);
  c.lineJoin='round';c.lineCap='round';
  c.fillStyle=product?'#fff5ee':'#edf4ff';c.fillRect(0,0,960,660);
  glow(60,614,795,product?'#ffc8aaf0':'#b0cdfff0');
  glow(918,43,660,product?'#ffe2b7ff':'#cdcaffd9');
  glow(420,222,483,'#ffffffca');
  for(let i=0;i<6;i++){
    c.beginPath();c.ellipse(464,388,620+i*25,228+i*25,-.52,0,tau);
    c.strokeStyle='#ffffff66';c.lineWidth=1.65;c.stroke()
  }
  const enter=anim(0,.71),leave=1-anim(5.58,.42);
  const scale=(.94+.06*enter)*(1+.006*sin(t*.85))*(.95+.05*leave);
  move(480+(1-enter)*65-(1-leave)*35,330+4*cos(t*1.32),scale,.05*(1-enter)-.04*(1-leave),.2+.8*enter*leave);
  c.translate(-480,-330);
  (product?[resume,interview,feedback]:[report,progress,handover])[chapter]();
  end();c.restore()
}
if(typeof module!=='undefined')module.exports=drawDemo;
