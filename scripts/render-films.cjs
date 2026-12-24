// Re-render the silent, chaptered demo files with Node, @napi-rs/canvas,
// FFmpeg with libx264, and the Inter and Noto Sans Devanagari fonts.
const fs=require('node:fs'), path=require('node:path');
const {spawn}=require('node:child_process'),{once}=require('node:events');
const {createCanvas}=require('@napi-rs/canvas');
const root=fs.existsSync(path.join(__dirname,'../film.js'))?path.join(__dirname,'..'):path.join(__dirname,'../dist');
const render=require(path.join(root,'film.js'));
const out=path.join(root,'assets');
const width=960,height=660,fps=24;
async function film(name) {
  const product=name.startsWith('campus'),hindi=name.endsWith('-hi');
  const canvas=createCanvas(width,height),ctx=canvas.getContext('2d');
  const proc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',width+'x'+height,'-r',String(fps),'-i','-','-an','-c:v','libx264','-threads','3','-crf','21','-preset','medium','-pix_fmt','yuv420p','-g',String(fps*2),'-movflags','+faststart',path.join(out,name+'.mp4')],{stdio:['pipe','ignore','inherit']});
  const done=once(proc,'close');
  for(let i=0;i<18*fps;i++){
    render(ctx,product,i/fps,hindi);
    if(i===fps*3&&!hindi)fs.writeFileSync(path.join(out,name+'.webp'),canvas.toBuffer('image/webp',90));
    if(!proc.stdin.write(Buffer.from(canvas.data())))await once(proc.stdin,'drain');
  }
  proc.stdin.end();
  if((await done)[0]!==0)throw Error(name+' failed');
  console.log(name+' ready');
}
(async()=>{for(const name of ['handover','campus-demo','campus-demo-hi'])await film(name)})().catch(e=>{console.error(e);process.exitCode=1});
