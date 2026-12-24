// Each room is staged in floor coordinates. The exterior uses the same
// actor rig at street scale, so a walk cycle advances by its foot stride.
function theatre(canvas,house,rooms,college){
 const c=canvas.getContext('2d'), studio=makeStudio(c)
 const {human,at,end,box,path,depth,oval,line,gradient}=studio
 const {min,max,abs,sin,cos,PI}=Math
 const clamp=v=>min(1,max(0,v)),mix=(a,b,u)=>a+(b-a)*u
 const cast=college?[[9,3],[2,5],[15,5],[5,0]]:[[9,3],[0,4],[3,2],[4,9]]
 const points=college?[[548,370],[1460,370],[1460,609],[548,609]]:[[560,345],[1450,345],[1450,595],[560,595]]
 let t=0,roomId=-1
 function walk(id,from,to,base,s,offset,speed){
   const d=abs(to-from),p=(t*speed+offset)%d
   c.save()
   c.globalAlpha*=clamp(min(p,d-p)/min(42,d*.14))
   human({x:mix(from,to,p/d),y:base,id,time:t,pose:'walk',phase:p/(204*.88*s),size:s,facing:Math.sign(to-from)})
   c.restore()
 }
 function still(id,x,y,dir,size,action,speaking=false,seat=false){
   human({x,y,id,size,facing:dir,pose:action,time:t,say:speaking,seated:seat,gesture:speaking?.7+.3*sin(t*3):0,point:.66})
 }
 function exterior(){
   c.drawImage(house,0,0,2022,778)
   const upper=college?456:438, lower=college?718:708
   // Corridors are independent of the walkway at the front.
   walk(college?3:2,238,825,upper,.365,134,64)
   walk(college?16:13,1782,1182,upper,.36,114,71)
   walk(college?5:1,1155,1790,lower,.385,260,70)
   walk(college?9:4,824,219,lower,.37,262,69)
   const left=sin(t*1.44)>0
   still(college?2:6,952,727,1,.422,'talk',left)
   still(college?15:9,1038,727,-1,.412,'tablet',!left)
   walk(college?19:13,96,1948,743,.444,440,87)
   walk(college?17:8,1940,88,752,.46,497,93)
   if(college)walk(18,92,1946,752,.46,365,87)
 }
 function table(x,right,top,base){
   const length=right-x;
   depth((x+right)/2,base,length*.71,9,.35);
   for(const leg of [x+10,right-15]){
     box(leg,top,6,base-top,1,gradient(leg,0,leg+6,0,'#25252e','#56515a','#1b2027'));
     line(leg-5,base,leg+10,base,'#2c292a',2)
   }
   box(x,top-2,length,5,1,gradient(x,0,right,0,'#ad8062','#d7b997','#a06e4d','#ad8560'));
   box(x-1,top-3,length+1,1.8,.7,'#ffdbb5');
   box(x+10,top+3,length-20,6,.5,'#37281c88')
   box(x+1,top+2,length-2,7,1,gradient(x,0,right,0,'#805031','#a97045','#805031'))
   if(college && roomId===0){
     box(x+15,top+9,length-30,80,3,gradient(x,0,right,0,'#67381e','#b97b50','#90522e'))
     for(let k=x+19;k<right-15;k+=10)box(k,top+9,1.4,80,1,'#381d1366')
   }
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
 function inside(i,solved,w,h,age){
   const sx=i===1||i===2?839:3,sy=i>=2?473:3
   const ratio=w/h, W=max(705,min(1140,450*ratio)),H=W/ratio
   const y=H*.91
   at(0,0,0,w/W,h/H)
   const target=W/H
   const sw=min(830,464*target),sh=min(464,830/target)
   c.drawImage(rooms,sx+(830-sw)/2,sy+(464-sh)*.78,sw,sh,0,0,W,H)
   const [a,b]=cast[i],first=age%7.6<3.8
   const actorscale=min(H/420,1.07)
   const seatLeft=i!==1||!college,seatRight=i===3||i===2
   const s=min(.86,actorscale*.9), xa=W*.22,xb=W*.78
   // Background activity, partially occluded by the two people at the desk.
   if(i===2&&college){
     for(const f of [0,1]){
       const x=W*(f?.75:.26), z=y-44*s
       still(f?6:16,x,z,f?-1:1,.61*s,'type',false,true)
       table(x-86*s,x+86*s,z-80*s,z)
       at(x+(f?-39:39)*s,z-80*s,0,s*1.25,s*1.25);laptop(0,0,f?-1:1);end()
     }
   }
   if(i===1||i===2||i===0)walk(college?17:13,W+80,-80,H*.795,.58*s,i===2?W*.67:W*.1,98*s)
   if(i===3&&college){
      still(6,W*.87,y-24*s,-1,s*.86,'tablet',false,true)
   }
   // 1:1s, a presentation, typing, then two people in the interview room.
   const leftAction=i===1?(college?'phone':'type'):i===2?'type':first?'talk':'idle'
   const rightAction=i===0?'tablet':i===1?'tablet':i===2&&college?'type':!first?'talk':'idle'
   still(a,xa,y,1,s,leftAction,first&&!solved,seatLeft)
   still(b,xb,y,-1,s*.985,rightAction,!first&&!solved,seatRight)
   const deskY=y-s*132
   at(W*.5,deskY,0,s,s)
   const edge=(W*.28-40*s)/s
   table(-edge,edge,0,132)
   const spread=W*.28/s
   if(i===1&&!college||i===2&&!college){
     monitor(-spread+125,0,t,2,1,2.25)
     monitor(spread-125,0,t,0,-1,2.25)
   }else{
     at(-spread+85,0,0,2.05,2.05);laptop(0,0);end()
     if(i===2||i===3){at(spread-85,0,0,2.05,2.05);laptop(0,0,-1);end()}
     else if(!solved){
      for(let j=0;j<6;j++){let dx=spread-180+sin(j)*6
        box(dx,-10-j*8,75,7,1,j%2?'#e6e1d4':'#c9ba92')
        box(dx,-12-j*8,74,2,1,'#fdf9ed')
      }
     }
   }
   at(0,0,0,2.3,2.3);pot(0,0);end()
   at(-edge+15,0,0,1.64,1.64);mug(0,0,'#bf6134');end()
   end();end()
 }
 function draw(time,room,solved,zoom,age){
   t=time;roomId=room
   const w=canvas.width,h=canvas.height
   c.clearRect(0,0,w,h)
   c.save()
   if(zoom<1){
     const point=points[max(0,room)],mag=1+zoom*2.25
     const scale=min(w/2022,h/778)*mag
     c.translate(w/2,h/2);c.scale(scale,scale)
     c.translate(-mix(1011,point[0],zoom),-mix(389,point[1],zoom))
     exterior()
   }
   c.restore()
   if(room>=0&&zoom>.55){
     c.save();c.globalAlpha=clamp((zoom-.55)/.45)
     inside(room,solved,w,h,age)
     c.restore()
   }
 }
 return draw
}
