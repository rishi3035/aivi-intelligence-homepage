/* The people are drawn as articulated figures, in a common 1400 x 560 stage.
   Each actor has independent head, gaze, hand, speech and gait clocks. */
function makeStudio(c){
const {sin,cos,PI,abs,min,max,sqrt,atan2}=Math, tau=2*PI;
const cachedPaths=new Map();
function path(d,col,stroke,width=1){
  let p=cachedPaths.get(d);
  if(!p){p=new Path2D(d);if(cachedPaths.size<256)cachedPaths.set(d,p)}
  if(col){c.fillStyle=col;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
}
function oval(x,y,a,b,fill,r=0){
  c.beginPath();c.ellipse(x,y,a,b,r,0,tau);c.fillStyle=fill;c.fill()
}
function box(x,y,w,h,r,fill){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
}
function line(x,y,u,v,tone,w){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=tone;c.stroke()
}
function gradient(x,y,u,v,...colors){
  const g=c.createLinearGradient(x,y,u,v);
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
}
function depth(x,y,rx,ry,opacity=.5){
  c.save();c.translate(x,y);c.scale(rx,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(39,19,13,'+opacity+')');g.addColorStop(1,'rgba(39,19,13,0)');
  oval(0,0,1,1,g);c.restore()
}
function at(x,y,r=0,sx=1,sy=1){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(sx,sy)}
const end=()=>c.restore();
function limb(a,b,ra,rb,colors){
  const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);
  at(...a,atan2(-x,y));
  c.beginPath();c.moveTo(-ra,0);c.bezierCurveTo(-ra,l*.45,-rb-1,l*.74,-rb,l);
  c.arc(0,l,rb,PI,0,true);c.lineTo(ra,0);c.arc(0,0,ra,0,PI,true);
  c.fillStyle=gradient(-ra,0,ra,0,...colors);c.fill();end()
}
function joint(a,b,upper,lower,sign){
  const u=b[0]-a[0],v=b[1]-a[1],d=max(.1,Math.hypot(u,v));
  const m=min(upper,(upper*upper-lower*lower+d*d)/(2*d)),n=sign*sqrt(max(0,upper*upper-m*m));
  return [a[0]+(u*m+v*n)/d,a[1]+(v*m-u*n)/d]
}
const navy=['#121724','#243249','#3f5879','#1e2c42'], denim=['#112233','#34506d','#476483','#192a3e'],
ink=['#13141a','#242331','#41414c','#21212c'],clay=['#573d31','#92715a','#be9b7c','#745642'],
snow=['#817e7c','#c7c5c0','#fffcf1','#cbc6be'],orange=['#9a380f','#a55537','#d78557','#c54a09'],
gold=['#905014','#ab8651','#daba7a','#d28213'],blue=['#203768','#3259a0','#7392bb','#2b559c'],
ocean=['#1c4b53','#24727e','#4ea6a3','#225862'],lilac=['#412e67','#776a88','#a99dbf','#66449a'],
aqua=['#597287','#93adc7','#d0e9fa','#91a1b2'],red=['#71252a','#ac3c39','#ed6857','#8f3035'];
const skinTones=[
 ['#733921','#b76034','#eea779','#ffbc83'],
 ['#522b20','#824127','#bd7144','#e59359'],
 ['#73361e','#b06239','#d78957','#ffb171'],
 ['#6a3022','#a85637','#f2a671','#ffd299']
];
// coat colour, trousers, complexion, haircut, accessories
const clothes=[
 [navy,ink,1,'wave','beard glasses id'],[orange,ink,2,'bun','gold id'],
 [aqua,denim,0,'crop','glasses'],[ocean,ink,3,'long','gold'],
 [navy,clay,2,'wave','beard id'],[gold,ink,0,'long','glasses gold'],
 [snow,navy,1,'bun','gold'],[lilac,denim,2,'crop','beard'],
 [blue,navy,3,'long','headset'],[snow,ink,0,'wave','beard id'],
 [red,ink,1,'bun','glasses gold'],[ocean,clay,2,'crop','headset'],
 [lilac,ink,1,'bun','gold'],[navy,denim,2,'crop','glasses'],
 [orange,ink,0,'wave','beard'],[aqua,ink,3,'long','glasses'],
 [gold,navy,2,'wave','bag'],[snow,denim,1,'long','bag'],
 [red,navy,1,'crop','bag'],[blue,clay,2,'wave','bag glasses']
];
function face(i,t,speak,gaze,tilt){
  const [shirt,pants,k,style,acc]=clothes[i], skin=skinTones[k];
  const hair=gradient(-23,-30,12,34,'#47352c','#241d1c','#120f15','#28201e');
  const lady=style==='bun'||style==='long';
  at(3,-132,tilt, lady?.67:.72,.72);
  if(style==='bun'){oval(-22,-23,15,16,hair);oval(-21,-24,10,11,'#ffffff08');line(-23,-11,-13,-21,shirt[2],3)}
  if(style==='long'){path('M-24 -11 Q-39 44 -28 50 Q-11 59 6 40 L4 -5Z',hair)}
  oval(-3,-4,28,32,hair);
  path('M-16 -20 Q4 -37 21 -19 Q27 -13 25 -2 L30 6 Q31 9 25 10 L24 20 Q24 31 11 31 Q-15 29 -18 12Z',gradient(-18,12,26,0,...skin));
  oval(17,11,7,4,'#e4513125');
  if(style==='crop')path('M-26 7 Q-47 -38 4 -37 Q29 -36 27 -18 Q24 -12 9 -16 Q-2 -18 -6 -8 L-9 8Z',hair);
  else if(style==='wave'){
    path('M-23 14 Q-41 -2 -32 -18 Q-22 -40 -7 -35 Q11 -47 30 -26 Q37 -14 22 -15 Q7 -16 -4 -10 L-8 6Z',hair);
    path('M-27 -22 Q-16 -35 -5 -31 M-11 -32Q3 -38 14 -32',null,'#ffffff14',2.5)
  }else{
    path('M-20 9 Q-38 -1 -26 -24 Q-14 -41 8 -34 Q28 -30 26 -15 Q14 -15 7 -24 Q1 -8 -16 0 L-15 9Z',hair);
    path('M-23 -9 Q-6 -12 3 -29 M1 -31Q-16 -32 -24 -19',null,'#ffffff17',1.7)
  }
  if(acc.includes('beard'))path('M-9 1 Q-3 14 7 13 Q16 5 26 12 L25 22 Q26 34 13 34 Q-10 35 -12 9Z',hair);
  oval(-12,6,6.8,8,skin[2]);oval(-12,6,3.7,4.5,skin[1]);
  if(acc.includes('gold'))oval(-13,14,2.7,3.4,'#ffd27d');
  const blink=(t+i*.748)%3.47, lift=speak?1.5+sin(t*8):0;
  const ex=12+gaze*2.2;
  at(ex,-.4);
  at(0,-6-lift,.04+.12*sin(t*1.3));
  path('M-6 0 Q0 -3 7 -.4',null,'#271915',2.7);end();
  if(blink>.135){
    oval(1,2,3.75,2.7,'#ddbb9a');oval(2.5+gaze*1.3,2.1,2.65,2.65,'#292021');oval(3.6+gaze,0,1.3,1.5,'#fff');
    if(lady)path('M-7 -3 L-4 0Q0 -4 6 0',null,'#292021',1.3)
  }else path('M-4 2Q1 5 6 2',null,'#331813',2);
  end();
  if(acc.includes('glasses')){
    line(-10,1,2,0,'#302720',2.2);
    path('M1 -3Q2 -7 19 -5 L22 -3Q24 11 13 11Q1 11 1 -3Z','#79daff15','#29252a',2.1);
    line(23,-2,27,-2,'#29252a',2);line(5,0,9,-3,'#fff9',1.3)
  }
  const open=speak?(1+sin(34*t+1.3*sin(t*11)))*2.3+.5:0;
  at(17,17);
  c.beginPath();c.moveTo(-6,-1);c.quadraticCurveTo(-2,1,6,-1);c.quadraticCurveTo(3,4+open*2,-6,-1);c.fillStyle='#522520';c.fill();
  if(open>1.7){line(-3,.7,4,.8,'#fff7eb',1.9);oval(1,open+.35,2.9,1,'#de8267')}
  end();
  if(acc.includes('headset')){
    path('M-14 5 Q-18 -24 1 -35',null,'#151721',6);
    oval(-14,6,11,13,'#171820');oval(-15,5,8,10,'#414553');
    path('M-12 9 Q-5 23 8 20',null,'#20212b',2.3);oval(8,20,4,2.7,'#13151d')
  }
  end()
}
function leg(foot,knee,shoe,pants,back){
  const b=back?['#12151b',pants[0],pants[1],pants[0]]:pants;
  limb([0,-3],knee,22,14,b);
  limb(knee,foot,14.5,10,b);
  at(...foot,shoe);
  path('M-10 -4 L9 -5 L14 4 L28 9 Q35 11 32 16 L-13 16Z',gradient(0,0,0,16,'#343135','#16151b','#302825'));
  path('M-13 13 Q10 16 33 12 L32 17 Q10 19 -13 17Z',back?'#9e9a8d':'#e6e2d9');
  line(10,2,15,3,'#fff9',1.3);line(10,5,15,6,'#fff9',1.3);end()
}
function arm(target,shirt,skin,back,pose,clock){
  const start=back?[7,-87]:[-7,-86],elbow=joint(start,target,54,48,-1);
  const cloth=back?[shirt[0],shirt[0],shirt[1]]:shirt;
  limb(start,elbow,14,11.7,cloth);
  const mid=[elbow[0]*.26+target[0]*.74,elbow[1]*.26+target[1]*.74];
  limb(elbow,target,9.8,6.3,skin);limb(elbow,mid,12,9.3,cloth);
  at(...mid,atan2(elbow[0]-target[0],target[1]-elbow[1]));
  box(-10,-5,20,8,2,gradient(-10,0,10,0,...cloth));
  if(!back&&pose!=='walk'){box(-7,6,14,5,1,'#2b2a31');box(-1,4,8,9,2,'#111521');box(1,5,5,6,1,'#506076')}
  end();
  const r=pose==='talk'?-.22+sin(clock*5)*.14:pose==='point'?-.52:pose==='type'?.13:pose==='phone'?-1.17:atan2(target[1]-elbow[1],target[0]-elbow[0]);
  at(...target,r);
  oval(6,0,11,7,gradient(-2,6,10,-5,skin[1],skin[2],skin[3]));
  if(pose==='talk'||pose==='point'){
    for(let j=0;j<4;j++)line(8,j*2-3,pose==='point'&&j?15:25-j*2,j*2-3-(3-j),skin[j===0?3:2],3.25);
    line(4,-3,11,-10,skin[2],4)
  }else if(pose==='type'){
    for(let j=0;j<3;j++)line(9,-1+j*3,21-j*2,j*2+sin(clock*30+j)*3,skin[2],3.7)
  }else line(7,-3,15,-5,skin[2],4.2);
  end()
}
function chair(){
  depth(-12,104,86,13);
  for(const width of [-58,-32,36,56]){
    line(-5,80,width,94,'#20202a',7);
    oval(width,98,7.4,7,'#16161a');oval(width,98,3.5,3.5,'#525055')
  }
  box(-11,34,12,54,4,'#282834');box(-12,57,15,24,3,'#25252a');
  line(-46,26,-57,-46,'#25262a',10);
  box(-67,-83,24,95,12,gradient(-67,0,-43,0,'#151921','#575a61','#272931'));
  box(-57,17,105,19,9,gradient(0,17,0,36,'#4e535a','#212129','#18191e'))
}
function human({x,y,size=1,id=0,facing=1,time=0,pose='idle',say=false,phase=0,look=0,seated=false,gesture=1,point=0}){
 const t=time+id*.613,[shirt,pants,tone,cut,acc]=clothes[id],skin=skinTones[tone],walking=pose==='walk';
 const swing=cos((phase-.044)*tau),bob=walking?-3.3*cos(2*phase*tau):.75*sin(t*2.8);
 const hip=seated?106:walking?161+bob:157;
 at(x,y,0,size*facing*.88,size);
 c.lineCap='round';c.lineJoin='round';
 depth(0,-1,seated?96:75,10,.42);c.translate(0,-hip);
 if(seated)chair();
 for(let j=0;j<2;j++){
   let foot,knee,shoe=0;
   if(walking){
     const q=(phase+j*.5)%1;
     // Feet remain planted during the stance phase. The rear heel lifts first.
     const progress=(q-.58)/.42;
     const sx=q<.58?54-108*q/.58:-54*cos(progress*PI)-9*sin(progress*tau);
     const up=q<.45?0:q<.58?(q-.45)*100:13*(1-progress)+13*sin(progress*PI);
     shoe=q<.45?-.14*max(0,1-q*8):q<.58?(q-.45)*4:.34*cos(progress*PI)+.17+.13*sin(progress*PI);
     foot=[sx,hip-17-up];knee=joint([0,-3],foot,76,75,1)
   }else if(seated){
     foot=[j?49:94,hip-17];knee=[j?62:76,9]
   }else{
     foot=[j?-23:26,hip-17];knee=[j?-6:20,65]
   }
   leg(foot,knee,shoe,pants,!j)
 }
 if(seated){line(-46,-1,-25,-23,'#24232a',7);box(-48,-28,55,8,4,'#17181d')}
 const typing=pose==='type',pointing=pose==='point',reading=pose==='tablet',phone=pose==='phone';
 const gesturing=pose==='talk'||(gesture>0&&say&&!typing&&!phone);
 const lean=walking?.045+sin(phase*tau)*.014:typing?.097+.035*sin(t*3.3):seated?.035+.032*sin(t*2):.015*sin(t*2.3);
 at(0,0,lean);
 const far=walking?[swing*32+9,7-abs(swing)*8]:typing?[82,-47+sin(t*22)*2.8]:seated?[77,-41]:reading?[64,-64]:[24,5];
 arm(far,shirt,skin,true,typing?'type':'rest',t);
 if(cut==='long'){oval(-20,-99,26,50,'#261c1c')}
 box(-10,-131,23,47,6,gradient(-10,0,10,0,...skin));
 path('M-9 -103 Q-33 -99 -29 -64 Q-26 -34 -32 1 Q-34 12 -16 10 L33 8 Q31 -13 29 -30 Q36 -93 15 -100 L11 -104 Q0 -96 -9 -103Z',gradient(-31,-58,32,-58,...shirt));
 path('M-30 -12 Q-5 -4 19 -22 Q-5 -10 -30 -22Z M-26 -48 Q-12 -28 6 -34 Q-14 -29 -26 -36Z','#14121c19');
 if(acc.includes('id')){
    path('M-11 -106 L8 -89 L1 -81 L-18 -99Z M12 -104 L22 -94 L17 -86 L8 -90Z',shirt[2]);
    path('M-9 -103 L19 -52 L18 -99',null,'#1d2029',3);box(11,-54,20,27,2,'#fff');box(11,-54,20,6,1,'#2972c6');box(14,-45,8,8,2,'#92a6ba');box(14,-34,14,2,1,'#ccc')
 }
 if(acc.includes('bag')){
   box(-58,-94,37,89,14,gradient(-58,0,-24,0,'#1b1e23','#424854','#1e2733'));
   box(-64,-53,15,36,5,'#181e25');
   path('M-42 -80 Q5 -135 8 -68 Q12 -33 -33 -24',null,'#171b25',9)
 }
 if(reading){
   at(65,-70,.23);box(-19,-26,43,61,4,'#41434d');box(-19,-26,4,61,2,'#a5a4a7');oval(0,4,4,5,'#888a8d');end()
 }
 if(phone){
   at(2,-133,-.15);box(-7,-20,18,45,4,'#18191f');box(-5,-19,4,40,2,'#61626a');end()
 }
 const nod=(say?.071*sin(t*6)+.018*cos(t*14):.035*sin(t*2.1)+.052*max(0,sin(t*1.62))*sin(t*7))+look+(typing?.13+.04*sin(t*5):reading?(say?.04:.18):0);
 face(id,t,say,sin(t*2)*.5,nod);
 const near=walking?[-swing*32+5,4-abs(swing)*6]:typing?[76,-45+sin(t*27)*2.9]:phone?[-4,-128]:reading?[53,-57]:seated?[70,-42+sin(t*2)*2]:[4+2*cos(t),9];
 const weight=(pose==='talk'||pointing||say)?gesture:0;
 if(weight>0){
   const handX=72+7*sin(t*3), handY=-69+18*sin(t*3.4)+13*cos(t*2);
   const aim=pointing?point:0;
   near[0]+=(handX+(85-handX)*aim-near[0])*weight;
   near[1]+=(handY+(-128+12*sin(t*2.3)-handY)*aim-near[1])*weight;
 }
 arm(near,shirt,skin,false,weight>.37?(pointing&&point>.65?'point':'talk'):pose,t);
 end();end()
}
return {human,oval,box,line,gradient,depth,at,end,path};
}
