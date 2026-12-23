const departments=[
 {slug:'cybersecurity',name:'Cybersecurity',color:'blue',icon:'shield',title:'Inside Hackverse',focus:560,
  notes:[
   [425,'Aditi · Security lead','Is the client’s site ready to go live?'],
   [704,'Rohan · Engineer','We verified the fixes in Hack My Website.'],
   [425,'Aditi · Security lead','Can you send the updated report?'],
   [704,'Rohan · Engineer','Yes, I’ll include the before and after scores.']
  ]},
 {slug:'campus-os',name:'Campus OS',color:'orange',icon:'cap',title:'A campus placement demo',focus:558,
  notes:[
   [724,'Vikram · Placement officer','How do we know who needs more practice?'],
   [352,'Neha · Product specialist','Campus OS shows interview and résumé progress.'],
   [724,'Vikram · Placement officer','Can students practise in Hindi?'],
   [352,'Neha · Product specialist','Yes. They can choose Hindi or English.']
  ]},
 {slug:'sales',name:'Sales',color:'green',icon:'users',title:'Planning a client demo',focus:734,
  notes:[
   [647,'Arjun · Account manager','The agency wants a report for every client.'],
   [803,'Meera · Sales lead','Let’s walk them through a monthly review.'],
   [647,'Arjun · Account manager','I’ll bring a sample report to the call.'],
   [803,'Meera · Sales lead','Great. I’ll send out the invite.']
  ]},
 {slug:'development',name:'Development',color:'violet',icon:'globe',title:'A feature comes together',focus:566,
  notes:[
   [460,'Kavya · Designer','Can students see their feedback on mobile?'],
   [664,'Dev · Engineer','Yes. The interview summary now fits on one screen.'],
   [460,'Kavya · Designer','Let’s check the Hindi version too.'],
   [664,'Dev · Engineer','I’ll test both before we release it.']
  ]}
];
const beat=4.15;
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
 function draw(n,t,local,mode='detail'){
   const turn=Math.floor(local/beat)%4,part=local%beat;
   const talking=part<3.91;
   const [sy,h]=cuts[n];
   c.lineJoin='round';c.lineCap='round';
   c.save();c.beginPath();c.rect(0,0,1122,350);c.clip();c.drawImage(plate,0,sy,1122,h,0,0,1122,350);
   board(n,local,turn);
   function person(id,x,y,dir,size,pose,index=-1,seated=false,look=0){
     const saying=talking&&index===turn%2;
     const gesture=saying?min(1,part/.44,max(0,(3.9-part)/.45)):0;
     const point=min(1,max(0,(part-1.23)/.65));
     human({id,x,y,facing:dir,size,time:t,pose:typeof pose==='function'?pose(saying):pose,say:saying,seated,look,gesture,point})
   }
   function seat(id,x,y,d,pose='type',size=.49,index=-1){
     person(id,x,y,d,size,pose,index,true)
   }
   function walk(id,delay,dir,y,s,period){
     const f=(local+delay)%period;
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
     person(1,420,321,1,.503,present,0);
     person(0,706,324,-1,.522,'tablet',1);
     if(mode==='detail')walk(19,.28,1,341,.545,18)
   }else if(n===1){
     seat(6,836,303,-1,'idle',.47);seat(11,982,303,-1,'type',.472);
     table(671,1000,241,305);laptop(919,241,-1);mug(793,241);
     person(3,352,328,1,.529,present,1);
     person(4,742,332,-1,.518,arm,0,true,-.035);
     seat(15,889,335,-1,'type',.52);seat(9,1031,333,-1,'idle',.53);
     table(650,1001,264,333);mug(694,264);laptop(829,264,-1);pot(901,264);laptop(967,264,-1);
     person(5,187,313,1,.47,'tablet');
     if(mode==='detail')walk(18,21.9,-1,342,.537,23)
   }else if(n===2){
     seat(3,128,283,1,'type',.38);seat(4,394,283,-1,'idle',.378);
     table(149,371,235,284);laptop(184,235);pot(289,235);
     box(58,88,393,201,0,'#9cc6ed19');
     seat(8,185,323,1,'type',.51);seat(11,346,324,1,'type',.499);seat(6,553,324,-1,'type',.49);
     table(213,531,257,323);monitor(248,257,t,1);pot(316,257);monitor(408,257,t,0);laptop(488,257,-1);mug(508,257);
     person(9,647,320,1,.526,arm,0);
     person(10,803,324,-1,.504,'tablet',1);
     person(0,965,311,-1,.485,'phone');
     if(mode==='detail')walk(17,7.7,-1,339,.54,16)
   }else{
     seat(7,87,315,1);seat(6,307,315,-1);
     seat(14,820,320,1);seat(2,1038,320,-1);
     table(117,280,251,315);table(850,1010,256,320);
     monitor(156,251,t,2);monitor(245,251,t,2);pot(202,251);
     monitor(895,256,t,2);monitor(966,256,t,1);mug(865,256);
     person(12,460,325,1,.516,'tablet',0);
     person(13,664,322,-1,.53,present,1);
     person(15,766,309,1,.46,'tablet');
     if(mode==='detail')walk(16,17.5,1,339,.539,18)
   }
   const shade=gradient(0,0,0,350,'#1015340d','#17112600','#fff0','#21202a09');
   box(0,0,1122,350,0,shade);
   if(mode==='small'){
     for(const x of [68,1046]){box(x,4,4,339,0,'#222431a6');box(x+4,4,1,339,0,'#fffd')}
     box(0,1,1122,10,0,'#25233254')
   }
   c.restore()
 }
 return draw
}
