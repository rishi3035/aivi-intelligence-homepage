// Cast members share the same identity in the room and the caption below it.
// The portrait index follows the two rows of the portrait sheet.
const departments=[
 {slug:'cybersecurity',name:'Cybersecurity',icon:'shield',title:'Inside Hackverse',focus:560,
  speakers:[
    {name:'Aditi',role:'Security lead',actor:1,portrait:0},
    {name:'Rohan',role:'Engineer',actor:0,portrait:1}
  ],
  notes:['Is the client’s site ready to go live?', 'We verified the fixes in Hack My Website.',
         'Can you send the updated report?', 'Yes, I’ll include the before and after scores.']},
 {slug:'campus-os',name:'Campus OS',icon:'cap',title:'A campus placement demo',focus:558,
  speakers:[
    {name:'Vikram',role:'Placement officer',actor:4,portrait:2},
    {name:'Neha',role:'Product specialist',actor:3,portrait:3}
  ],
  notes:['How do we know who needs more practice?', 'Campus OS shows interview and resume progress.',
         'Can students practise in Hindi?', 'Yes. They can choose Hindi or English.']},
 {slug:'sales',name:'Sales',icon:'users',title:'Planning a client demo',focus:734,
  speakers:[
    {name:'Arjun',role:'Account manager',actor:9,portrait:4},
    {name:'Meera',role:'Sales lead',actor:10,portrait:5}
  ],
  notes:['The agency wants a report for every client.', 'Let’s walk them through a monthly review.',
         'I’ll bring a sample report to the call.', 'Great. I’ll send out the invite.']},
 {slug:'development',name:'Development',icon:'globe',title:'A feature comes together',focus:566,
  speakers:[
    {name:'Kavya',role:'Designer',actor:12,portrait:6},
    {name:'Dev',role:'Engineer',actor:13,portrait:7}
  ],
  notes:['Can students see their feedback on mobile?', 'Yes. The interview summary now fits on one screen.',
         'Let’s check the Hindi version too.', 'I’ll test both before we release it.']}
];
const beat=4.15;
const conversationTurn=(room,seconds)=>Math.floor(seconds/beat)%room.notes.length;
function officeStudio(c,plate){
 const {sin,cos,PI,min,max,abs}=Math;
 const {human,oval,box,line,gradient,depth,at,end,path}=makeStudio(c);
 const datext=(str,x,y,size,color,bold=false)=>{
   c.fillStyle=color;c.font=(bold?'700 ':'400 ')+size+'px Inter, sans-serif';c.fillText(str,x,y)
 };
 function table(x,right,top,base){
   const length=right-x;
   depth((x+right)/2,base,length*.71,9,.35);
   for(const leg of [x+10,right-15]){
     box(leg,top,6,base-top,1,gradient(leg,0,leg+6,0,'#25252e','#56515a','#1b2027'));
     line(leg-5,base,leg+10,base,'#2c292a',2)
   }
   box(x,top-2,length,5,1,gradient(x,0,right,0,'#ad8062','#d7b997','#a06e4d','#ad8560'));
   box(x-1,top-3,length+1,1.8,.7,'#ffdbb5');
   box(x+10,top+3,length-20,3,.5,'#37281c66')
 }
 function monitor(x,y,t,variant=0,dir=1,sz=1){
   at(x,y,0,sz*dir,sz);
   depth(0,-1,25,2);box(-13,-4,26,2,1,'#66666e');
   box(-2,-19,4,16,1,'#4b4b57');
   box(-26,-43,52,33,1.6,'#242530');box(-24.7,-41.6,49.4,29.7,.5,variant===1?'#e4e8ec':'#142336');
   if(variant===0){
    box(-23,-40,46,3,0,'#254568');
    for(let i=0;i<7;i++){
     let h=5+10*abs(sin(i*2.34+t*.65));box(-20+i*4,-15-h,2.6,h,.25,i%2?'#589fc0':'#537ad5')
    }
    oval(15,-26,6,6,'#5fc1d5');oval(15,-26,4,4,'#182f4a')
   }else if(variant===1){
     box(-24,-41,9,29,0,'#7d89a5');box(-12,-39,14,3,0,'#9ba9c2');
     for(let i=0;i<4;i++){
       box(-11,-33+5*i,31,2,0,'#c0c8d8');box(13,-33+5*i,6,2,0,i%2?'#539a8f':'#5082cb')
     }
   }else{
    for(let i=0;i<8;i++){
     const w=i===7?1+(t*12)%24:10+(i*17%23);
     box(-20+(i%3)*2,-39+i*3.15,w,1,0,['#d28869','#91bcd5','#7fa58f'][i%3])
    }
   }
   box(21,-11,1,1,0,'#badbff');end()
 }
 function laptop(x,y,dir=1){
    at(x,y,0,dir,1);
    box(-19,-4,37,2,1,'#8d8c92');path('M1 -4L-3 -28L30 -28L35 -4Z',gradient(0,-30,0,0,'#888b93','#545966'));
    oval(16,-15,2.4,2.4,'#bec4ca');end()
 }
 function mug(x,y,col='#fbf6f0'){
   oval(x+6,y-10,3.8,4,col);oval(x+6,y-10,2.5,2.7,'#544841');
   box(x-5,y-16,11,13,1.6,gradient(x-5,0,x+5,0,'#0003',col,'#bab3aa'));
   oval(x+.5,y-16,5.5,1.2,col);oval(x+.5,y-16,4.3,.8,'#664433')
 }
 function pot(x,y){
   for(let i=-3;i<=3;i++){
     const j=x+i*2;
     line(x,y-6,j,y-25+abs(i)*2,'#475a35',.7);
     oval(j+i,y-22+abs(i)*2,3,8,['#677443','#748752','#4d6134'][i%3+1]||'#445429',i*.36)
   }
   box(x-7,y-15,14,12,2,gradient(x-7,0,x+7,0,'#a79a87','#fff9ec','#cec3ae'))
 }
 function board(n,t,turn){
   if(n===0){
     at(447,115);
     const step=(t%beat)/beat;
     const val=turn===0?78:87;
     // Paint the whole presentation surface, leaving the thin physical bezel.
     box(0,0,239,112,1,'#fff');
     c.drawImage(document.getElementById('securityLogo'),12,13,119,41.5);
     for(let j=0;j<3;j++){
       box(14,66+j*10,110,4,2,'#e7edf7');
       box(14,66+j*10,(61+j*16)*(.96+.04*cos(j+step*PI*2)),4,2,j===0?'#8dbbfa':'#3969e5')
     }
     c.beginPath();c.arc(183,49,31,-PI/2,PI*1.5);c.lineWidth=6;c.strokeStyle='#e2eaf8';c.stroke();
     c.beginPath();c.arc(183,49,31,-PI/2,-PI/2+PI*2*(val/100));c.strokeStyle='#2b60e7';c.stroke();
     datext(''+val,169,57,22,'#0b1c33',true);
     datext('Launch score',151,99,10,'#465773');end();
     for(let i=0;i<17;i++){
       let x=880+(i%3)*70;let y=175+(i*11)%94;
       oval(x,y,1.3,1,'rgba(115,208,255,'+(.55+.45*sin(i+t*5))+')')
     }
   }
   if(n===1){
     at(386,94);
     box(6,2,360,137,1,gradient(6,0,366,140,'#ffffff','#f0f4f9'));
     c.drawImage(document.getElementById('campusLogo'),100,229,1575,425,24,4,151,41);
     datext(turn<2?'Placement readiness':'Mock interviews',25,60,14,'#5d626c');
     for(let k=0;k<3;k++){
       box(25,74+k*12,130,5,2,'#c8cbd1');
       box(25,74+k*12,102-k*15+8*sin(t+k),5,2,['#e17e45','#83ab97','#7487b1'][k])
     }
     if(turn<2){
       for(let j=0;j<6;j++){let h=23+8*j+5*sin(t+j);box(201+j*20,106-h,12,h,2,j===5?'#ea7530':'#8197bd')}
     }else{
       for(let j=0;j<23;j++){let h=5+30*abs(sin(j*.56+t*4)*sin(j*.91+t));box(195+j*5,58-h/2,2.5,h,1,'#df7037')}
       datext('Hindi / English',205,102,14,'#313c50',true)
     }
     end()
   }
   if(n===3){
     box(474,140,191,93,1,'#242838');box(477,143,185,87,0,'#1b2332');
     datext('Interview review',485,161,11,'#fff',true);
     for(let k=0;k<4;k++){
       box(488,172+k*11,67,4,.5,'#3a5066');box(488,172+k*11,42+12*sin(t+k*1.8),4,.5,k%2?'#67c7a4':'#73aceb')
     }
     box(589,148,35,76,5,'#8896a7');box(590,149,33,74,5,'#e6ecf4');box(599,150,14,2,1,'#182536');
     oval(606,166,7,7,'#5975a6');
     for(let k=0;k<5;k++)box(595,180+k*6,k===4?14:23,2,.5,k%2?'#768fb8':'#c5cdd9')
   }
 }
 const cuts=[[14,349],[371,348],[722,345],[1075,327]];
 function draw(n,t,local,mode='detail',night=false){
   const room=departments[n],turn=conversationTurn(room,local),part=local%beat;
   const [first,second]=room.speakers;
   const talking=part<3.91;
   const [sy,h]=cuts[n];
   c.lineJoin='round';c.lineCap='round';
   c.save();c.beginPath();c.rect(0,0,1122,350);c.clip();c.drawImage(plate,0,sy,1122,h,0,0,1122,350);
   if(night){
     // Darker walls preserve depth around pools of warm task lighting.
     box(0,0,1122,350,0,gradient(0,0,0,350,'#10153273','#32232970','#34233780','#13264891'));
     c.save();c.globalCompositeOperation='screen';
     for(const x of [176,553,944]){
       at(x,37,0,1,.93);
       const cone=c.createRadialGradient(0,0,0,0,0,253);
       cone.addColorStop(0,'#ffdb91a3');cone.addColorStop(.39,'#ffa13342');cone.addColorStop(1,'#f2964300');
       box(-254,-54,508,315,0,cone);
       c.shadowColor='#ffc565';c.shadowBlur=14;
       box(-85,-2,170,4,2,'#fff3d3');end()
     }
     c.restore()
   }
   board(n,local,turn);
   function person(id,x,y,dir,size,pose,index=-1,seated=false,look=0){
     const saying=talking&&index===turn%2;
     const gesture=saying?min(1,part/.44,max(0,(3.9-part)/.45)):0;
     const reach=min(1,max(0,(part-.76)/.64),max(0,(3.5-part)/.65));
     const point=reach*reach*(3-2*reach);
     // The second person acknowledges the speaker just before each reply.
     if(!saying&&index!==-1&&part>2.72)look+=.096*sin((part-2.72)*6.3)*max(0,1-(part-2.72)*.72);
     human({id,x,y,facing:dir,size,time:t,pose:typeof pose==='function'?pose(saying):pose,say:saying,seated,look,gesture,point})
   }
   function seat(id,x,y,d,pose='type',size=.49,index=-1){
     person(id,x,y,d,size,pose,index,true)
   }
   function walk(id,delay,dir,y,s,period){
     const f=(t+delay)%period;
     const x=f*125-70;
     if(x>1186)return;
     human({id,x:dir===1?x:1122-x,y,size:s,time:t,phase:(x+70)/(204*s*.88),pose:'walk',facing:dir})
   }
   const arm=s=>s?'talk':'idle';
   const present=s=>s?'point':'idle';
   if(n===0){
     seat(2,137,315,1);seat(5,316,315,-1);
     seat(3,807,315,1);seat(13,1000,315,-1);
     table(165,285,251,315);table(837,969,251,315);
     monitor(208,251,t,0);monitor(260,251,t,2);mug(177,251);
     monitor(856,251,t,2);monitor(927,251,t,0);pot(961,251);
     person(first.actor,420,321,1,.503,present,0);
     person(second.actor,706,324,-1,.522,'tablet',1);
     walk(19,12.3,1,341,.545,18)
   }else if(n===1){
     seat(6,836,303,-1,'idle',.47);seat(11,982,303,-1,'type',.472);
     table(671,1000,241,305);laptop(919,241,-1);mug(793,241);
     person(second.actor,352,328,1,.529,present,1);
     person(first.actor,742,332,-1,.518,arm,0,true,-.035);
     seat(15,889,335,-1,'type',.52);seat(9,1031,333,-1,'idle',.53);
     table(650,1001,264,333);mug(694,264);laptop(829,264,-1);pot(901,264);laptop(967,264,-1);
     person(5,187,313,1,.47,'tablet');
     walk(18,1.65,-1,342,.537,23)
   }else if(n===2){
     seat(3,128,283,1,'type',.38);seat(4,394,283,-1,'idle',.378);
     table(149,371,235,284);laptop(184,235);pot(289,235);
     box(58,88,393,201,0,'#9cc6ed19');
     seat(8,185,323,1,'type',.51);seat(11,346,324,1,'type',.499);seat(6,553,324,-1,'type',.49);
     table(213,531,257,323);monitor(248,257,t,1);pot(316,257);monitor(408,257,t,0);laptop(488,257,-1);mug(508,257);
     person(first.actor,647,320,1,.526,arm,0);
     person(second.actor,803,324,-1,.504,'tablet',1);
     person(0,965,311,-1,.485,'phone',-1,false,.042*sin(t*2));
     walk(17,12.45,-1,339,.54,16)
   }else{
     seat(7,87,315,1);seat(6,307,315,-1);
     seat(14,820,320,1);seat(2,1038,320,-1);
     table(117,280,251,315);table(850,1010,256,320);
     monitor(156,251,t,2);monitor(245,251,t,2);pot(202,251);
     monitor(895,256,t,2);monitor(966,256,t,1);mug(865,256);
     person(first.actor,460,325,1,.516,'tablet',0);
     person(second.actor,664,322,-1,.53,present,1);
     person(15,766,309,1,.46,'tablet');
     walk(16,6.28,1,339,.539,18)
   }
   const shade=gradient(0,0,0,350,'#1015340d','#17112600','#fff0','#21202a09');
   box(0,0,1122,350,0,shade);
   if(night){
     box(0,0,1122,350,0,gradient(0,0,1122,0,'#22234664','#ffb4520a','#ff9b4612','#ffb45409','#19295761'));
     c.save();c.globalCompositeOperation='screen';c.shadowBlur=12;c.shadowColor='#ffd593';
     box(38,11,1046,2,1,'#ffffedb3');c.restore()
   }
   if(mode==='small'){
     for(const x of [68,1046]){box(x,4,4,339,0,'#222431a6');box(x+4,4,1,339,0,'#fffd')}
     box(0,1,1122,10,0,'#25233254')
   }
   c.restore()
 }
 return draw
}

function street(t,ctx,studio,night){
 const {min,max,sin,cos}=Math,clamp=v=>max(0,min(1,v));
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
