/* A cached architectural lighting pass and a moving, pole-anchored flag.
   Both canvases share the same world coordinates as the cutaway. */
function architecture(image, branded=true) {
  const W=2172,H=724, {sin,cos,min,max,PI}=Math;
  let evening;
  function light(c,x,y,rx,ry,rgb,power){
    c.save(); c.translate(x,y);c.scale(rx,ry);
    const g=c.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,'rgba('+rgb+','+power+')');
    g.addColorStop(.42,'rgba('+rgb+','+(power*.42)+')');
    g.addColorStop(1,'rgba('+rgb+',0)');
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
  }
  function facade(night){
    const surface=document.createElement('canvas');surface.width=W;surface.height=H;
    const c=surface.getContext('2d');
    c.drawImage(image,0,0,W,H);
    c.clearRect(1255,37,76,81);
    // Match the daylight wordmark on both office facades.
    const logo=document.querySelector(".brand img");
    const stone=c.createLinearGradient(0,152,0,222);
    stone.addColorStop(0,"#d5c4b6");stone.addColorStop(.55,"#e8d8cb");stone.addColorStop(1,"#dac8b8");
    c.fillStyle=stone;c.fillRect(930,153,306,69);
    if(branded){
    c.save();c.shadowColor="#52331888";c.shadowBlur=6;c.shadowOffsetY=4;
    c.filter="url(#day-logo)";c.drawImage(logo,0,0,1313,444,1004,159,158,54);c.restore();
    }else{
      // Continue the stone courses across the unlettered parapet.
      c.drawImage(surface,943,153,19,69,930,153,306,69)
      c.fillStyle='#79583b23'
      for(const x of [1002,1083,1164])c.fillRect(x,153,1,69)
    }
    if(!night) return surface;
    const pixels=c.getImageData(0,0,W,H), data=pixels.data;
    // Outside the masonry, expose the page's night sky between the railings and leaves.
    for(let y=0;y<H;y++){
      for(let x=0;x<W;x++){
        const i=(y*W+x)*4,r=data[i],g=data[i+1],b=data[i+2];
        const sky=y<230 && !(y>=150 && x>=924 && x<1239) ||
          y>650 || y<627&&(x<133||x>2040);
        if(sky){
          const coverage=min(1,max(0,(248-min(r,g,b))/54));
          data[i+3]*=coverage;
          if(!data[i+3])continue
        }
        const atrium=x>=848&&x<=1310&&y>=241&&y<=617;
        const brick=((x>165&&x<239)||(x>806&&x<846)||(x>1312&&x<1353)||(x>1936&&x<2007))&&y>242&&y<617;
        const sign=x>923&&x<1239&&y>149&&y<224;
        const walk=y>=616&&y<641;
        let warmth=atrium?1:brick?.58:sign?.52:walk?.43:0;
        if(y<149&&x>=1249&&x<=1255)warmth=.75;
        if(sign&&r>171&&g<145&&b<83)warmth=1;
        // Downward falloff on the foliage removes the hard boundary where
        // the trees cross the illuminated brick facade.
        const leaf=g>r*.85&&g>b*1.25;
        if(sky&&leaf)warmth=.055;
        const root=x<240?90:x>1950?2113:null;
        if(root!==null&&y>244&&y<606){
          const dx=x-root, rise=570-y;
          const spread=22+max(0,rise)*.41;
          const beam=Math.exp(-.86*(dx/spread)**2-max(0,rise-58)**2/36500);
          if(leaf)warmth=.075+.80*beam;
          else if(y>435&&Math.abs(dx)<58&&y<587)warmth+=.94*beam;
        }
        if(y<216&&y>75&&leaf){
          for(const tx of [259,564,748,852,1518,1888]){
            const distance=(x-tx)**2/5450+(y-195)**2/3250;
            if(distance<6)warmth+=.51*Math.exp(-distance)
          }
        }
        data[i]=r*(.21+warmth*.92)+2;
        data[i+1]=g*(.29+warmth*.71)+5;
        data[i+2]=b*(.46+warmth*.34)+13;
      }
    }
    c.putImageData(pixels,0,0);
    c.globalCompositeOperation='screen';
    const amber='255,162,56';
    light(c,1084,315,305,218,amber,.27);
    light(c,1080,592,256,66,amber,.31);
    light(c,1081,211,180,84,amber,.33);
    for(const [x,y] of [[1023,312],[1047,321],[1067,332],[1067,297],[1032,345],[1105,321],[1277,521]]) {
      light(c,x,y,35,35,'255,195,78',.8)
    }
    for(const x of [191,825,1334,1975]){
      light(c,x,557,58,142,amber,.51);
      light(c,x,322,53,113,amber,.35)
    }
    for(let x=219;x<2000;x+=122){
      if(x>837&&x<1320)continue;
      light(c,x,246,57,12,amber,.5);
      light(c,x,247,12,3,'255,225,150',.88);
    }
    for(const x of [259,564,748,852,1518,1888]){
      light(c,x,207,74,51,'255,170,68',.37);
      light(c,x,206,13,4,'255,208,137',.64)
    }
    // Low, recessed spotlights in the planters, with a faint wash on the paving.
    for(const x of [90,2113]){
      light(c,x,468,92,159,'255,154,47',.25);
      light(c,x,547,49,100,'255,174,67',.41);
      light(c,x,599,65,44,'255,168,64',.37);
      light(c,x,630,97,11,'255,183,98',.55);
      for(const offset of [-19,19]){
        light(c,x+offset,579,24,34,'255,148,38',.74);
        light(c,x+offset,581,10,3,'255,236,177',.95)
      }
    }
    for(const x of [510,1086,1640]){
      light(c,x,625,297,16,'255,174,95',.38)
    }
    c.globalCompositeOperation='source-over';
    c.fillStyle='#aaaeb7';c.fillRect(1252,52,2.4,121);
    c.fillStyle='#f8d396';c.beginPath();c.arc(1253,50,2.9,0,PI*2);c.fill();
    return surface
  }
  const day=facade(false);
  function flag(c,t) {
    const wind=t*4.95+.48*sin(1.47*t), breeze=.76+.24*cos(1.6*t);
    const width=65+1.8*sin(wind-.44),height=43;
    function fabric(u,v){
      const f=wind-u*7.65+v*.42;
      const lift=u*(6*sin(f)*breeze+1.7*sin(f*2+.7)+3*sin(wind*.4));
      const x=u*width+1.7*u*sin(f+.6)+v*u*1.05*sin(f);
      const y=v*height+lift+3.6*u+1.2*u*v*sin(f-1);
      return [x,y]
    }
    c.save();c.translate(1254,55);
    for(let k=0;k<3;k++){
      c.beginPath();
      for(let i=0;i<=34;i++)c.lineTo(...fabric(i/34,k/3));
      for(let i=34;i>=0;i--)c.lineTo(...fabric(i/34,(k+1)/3));
      c.closePath();c.fillStyle=['#ff912e','#fff','#10833e'][k];c.fill()
    }
    const hub=fabric(.5,.5),a=fabric(.45,.5),b=fabric(.55,.5);
    c.save();c.translate(...hub);c.transform(1,(b[1]-a[1])/(b[0]-a[0]),0,1,0,0);
    c.strokeStyle='#142b76';c.lineWidth=1.28;c.beginPath();c.arc(0,0,6.34,0,PI*2);c.stroke();
    c.lineWidth=.45;c.beginPath();
    for(let j=0;j<24;j++){c.moveTo(0,0);c.lineTo(6*cos(j*PI/12),6*sin(j*PI/12))}c.stroke();c.restore();
    c.beginPath();for(let i=0;i<=34;i++)c.lineTo(...fabric(i/34,0));
    for(let i=34;i>=0;i--)c.lineTo(...fabric(i/34,1));
    c.closePath();const g=c.createLinearGradient(0,0,width,3);
    for(let i=0;i<=14;i++){
      const f=cos(wind-i*7.65/14);
      g.addColorStop(i/14,f>0?'rgba(36,17,16,'+(.18*f)+')':'rgba(255,255,255,'+(-.24*f)+')')
    }
    c.fillStyle=g;c.fill();c.restore()
  }
  // Use fixed positions and staggered cycles so a few stars catch the eye
  // at a time. Camera movement, pause and reduced motion use the same clock.
  function sky(c,t,x,y,w,h,unit=1){
    c.save();c.translate(x,y);
    const seed=n=>{const a=sin(n*135.31+71.42)*17831.09;return a-Math.floor(a)};
    const count=min(86,max(24,Math.floor(w/(unit*18))));
    for(let i=0;i<count;i++){
      const u=(i+.12+.76*seed(i))/count;
      const v=.04+.91*seed(i+102);
      const sx=w*u,sy=h*v;
      const period=6+7*seed(i+211);
      const phase=((t/period+seed(i+63))%1-.5)*period;
      const flash=Math.exp(-phase*phase*7);
      const radius=unit*(.53+.56*seed(i+316)+flash*.57);
      c.fillStyle='rgba(255,255,255,'+(.21+.33*seed(i+137)+flash*.6)+')';
      c.beginPath();c.arc(sx,sy,radius,0,PI*2);c.fill();
      if(flash>.08&&i%2===0){
        const length=unit*(1.5+flash*3.2);
        light(c,sx,sy,length*2.1,length*2.1,'255,255,255',.26*flash);
        c.fillStyle='rgba(255,255,255,'+flash*.9+')';
        c.beginPath();c.moveTo(sx,sy-length*1.2);
        for(const [ax,ay] of [[.17,-.17],[1,0],[.17,.17],[0,1.2],[-.17,.17],[-1,0],[-.17,-.17]])
          c.lineTo(sx+length*ax,sy+length*ay);
        c.closePath();c.fill()
      }
    }
    c.restore()
  }
  function draw(c,t,night){
    if(night&&!evening)evening=facade(true);
    if(night){
      light(c,1086,638,1270,87,'223,145,78',.19);
    }
    c.drawImage(night?evening:day,0,0);
    flag(c,t)
  }
  return {draw,sky}
}
