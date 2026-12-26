/* After the notes HTML is in the DOM: draw the canvases (mirror text, shadows, mazes) and shrink
   the font of notes that overflow. Used by the preview and by the PDF export. */
(function(TH){
const {rngFrom,pick}=TH.util;
function drawMirror(cv){
 const lines=JSON.parse(cv.dataset.mirror);
 const ctx=cv.getContext('2d');
 const W=cv.width;let fs=92;
 ctx.font=`700 ${fs}px Rubik, Arial, sans-serif`;
 while(fs>40&&Math.max(...lines.map(l=>ctx.measureText(l).width))>W-40){fs-=4;ctx.font=`700 ${fs}px Rubik, Arial, sans-serif`}
 cv.height=Math.round(lines.length*fs*1.45+30);
 ctx.font=`700 ${fs}px Rubik, Arial, sans-serif`;
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,cv.height);
 // modes per line: m = mirrored, u = upside down (mirrored the other way), b = both (turned 180°)
 const modes=(cv.dataset.modes||'').split('');
 const even=!!cv.dataset.even;lines.forEach((l,i)=>{const md=modes[i]||'m',y=20+fs*.72+i*fs*1.45;
  ctx.save();ctx.translate(W/2,y);ctx.scale(md==='u'?1:-1,md==='m'?1:-1);
  ctx.fillStyle='#000';ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction=cv.dataset.dir||'rtl';
  ctx.font=`${i&&!even?500:700} ${i&&!even?Math.round(fs*.7):fs}px Rubik, Arial, sans-serif`;ctx.fillText(l,0,0);ctx.restore()});
 cv.style.width='560px';cv.style.height=Math.round(560*cv.height/W)+'px';
}
function drawShadow(cv){
 const x=cv.getContext('2d'),W=cv.width;x.clearRect(0,0,W,W);x.font=`${Math.round(W*.86)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';
 x.fillText(cv.dataset.shadow,W/2,W/2+W*.04);const d=x.getImageData(0,0,W,W),a=d.data;
 for(let i=0;i<a.length;i+=4){if(a[i+3]>40){a[i]=a[i+1]=a[i+2]=95;a[i+3]=255}else a[i+3]=0}x.putImageData(d,0,0);
}
function drawMaze(cv,seed){
 const lv=+cv.dataset.maze;const n=+cv.dataset.mn||(lv===0?5:7);
 const wall=TH.maze.gen(n,rngFrom(seed));
 const W=cv.width,ctx=cv.getContext('2d');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,W);
 const col=getComputedStyle(cv).getPropertyValue('--c').trim()||'#000';
 ctx.strokeStyle=col;ctx.lineWidth=n<=5?14:n<=9?9:7;ctx.lineCap='round';
 const m=ctx.lineWidth/2+2, s=(W-2*m)/n;
 ctx.beginPath();
 for(let i=0;i<n*n;i++){
  const x=m+(i%n)*s,y=m+Math.floor(i/n)*s,w=wall[i];
  if(w[0]){ctx.moveTo(x,y);ctx.lineTo(x+s,y)}
  if(w[1]){ctx.moveTo(x+s,y);ctx.lineTo(x+s,y+s)}
  if(w[2]){ctx.moveTo(x,y+s);ctx.lineTo(x+s,y+s)}
  if(w[3]){ctx.moveTo(x,y);ctx.lineTo(x,y+s)}
 }
 ctx.stroke();
 if(cv.dataset.marks){const mk=JSON.parse(cv.dataset.marks);ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${Math.round(s*0.62)}px Rubik, Arial, sans-serif`;
  for(const k in mk){const i=+k;ctx.fillText(mk[k],m+(i%n)*s+s/2,m+Math.floor(i/n)*s+s/2+s*0.04)}}
 const st=cv.parentElement.querySelector('.st'), en=cv.parentElement.querySelector('.en');
 st.style.alignSelf='flex-start';st.style.marginTop='0';en.style.alignSelf='flex-end';
}
function fit(root){
 // start large (the puzzle should fill the note) and step down until the note fits; boxes, keys and
 // tables are sized in em, so they scale with the text
 root.querySelectorAll('.note').forEach(note=>{
  const frame=note.querySelector('.frame'),body=note.querySelector('.body');if(!frame||!body)return;
  const age=+note.dataset.age||0;
  let fs=(age&&age<=7?27:age&&age<=12?24:23)+(note.closest('.page.one')?8:0);const fs0=fs;body.style.setProperty('--fs',fs+'px');
  note.querySelectorAll('.box,.ex').forEach(b=>{b.style.width='';b.style.height=''});
  while(fs>12&&frame.scrollHeight>frame.clientHeight+1){fs-=1;body.style.setProperty('--fs',fs+'px')}
  // a crowded note drops the final-letters reminder, then the arrival line, before the text gets small
  for(const sel of ['.fin-hint','.body>.arrive'])if(frame.scrollHeight>frame.clientHeight+1&&note.querySelector(sel)){note.querySelectorAll(sel).forEach(h=>h.remove());while(fs<fs0&&frame.scrollHeight<=frame.clientHeight+1){fs+=1;body.style.setProperty('--fs',fs+'px')}while(fs>12&&frame.scrollHeight>frame.clientHeight+1){fs-=1;body.style.setProperty('--fs',fs+'px')}}
  // still too tall (a long story line above a maze or a mirror message): shrink the drawings a little at a time
  const cvs=[...note.querySelectorAll('canvas')].filter(c=>c.style.width);
  for(let k=0;k<8&&cvs.length&&frame.scrollHeight>frame.clientHeight+1;k++)cvs.forEach(c=>{['width','height'].forEach(d=>{const v=parseFloat(c.style[d]);if(v)c.style[d]=Math.round(v*.9)+'px'})});
 });
}
function paint(root,seed){
 root.querySelectorAll('canvas[data-mirror]').forEach(drawMirror);
 root.querySelectorAll('canvas[data-shadow]').forEach(drawShadow);
 root.querySelectorAll('canvas[data-maze]').forEach((cv,i)=>drawMaze(cv,+cv.dataset.ms||seed+i*97));
 fit(root);
}
TH.render=Object.assign(TH.render||{},{paint,fit,drawMirror,drawShadow,drawMaze});
})(window.TH);
