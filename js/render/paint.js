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
 ctx.save();ctx.translate(W,0);ctx.scale(-1,1);
 ctx.fillStyle='#000';ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
 const even=!!cv.dataset.even;lines.forEach((l,i)=>{ctx.font=`${i&&!even?500:700} ${i&&!even?Math.round(fs*.7):fs}px Rubik, Arial, sans-serif`;ctx.fillText(l,W/2,20+fs*.72+i*fs*1.45)});
 ctx.restore();
 cv.style.width='560px';cv.style.height=Math.round(560*cv.height/W)+'px';
}
function drawShadow(cv){
 const x=cv.getContext('2d'),W=cv.width;x.clearRect(0,0,W,W);x.font=`${Math.round(W*.78)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';
 x.fillText(cv.dataset.shadow,W/2,W/2+W*.04);const d=x.getImageData(0,0,W,W),a=d.data;
 for(let i=0;i<a.length;i+=4){if(a[i+3]>40){a[i]=a[i+1]=a[i+2]=95;a[i+3]=255}else a[i+3]=0}x.putImageData(d,0,0);
}
function drawMaze(cv,seed){
 const lv=+cv.dataset.maze;const n=lv===0?5:7;
 const r=rngFrom(seed);
 const W=cv.width,c=W/n,ctx=cv.getContext('2d');
 const wall=[];for(let i=0;i<n*n;i++)wall.push([1,1,1,1]);// t r b l
 const seen=new Array(n*n).fill(false);const stack=[0];seen[0]=true;
 // start at top-right (cell n-1), carve from there
 stack[0]=n-1;seen.fill(false);seen[n-1]=true;
 while(stack.length){
  const cur=stack[stack.length-1],x=cur%n,y=Math.floor(cur/n);
  const nb=[];
  if(y>0&&!seen[cur-n])nb.push([cur-n,0,2]);
  if(x<n-1&&!seen[cur+1])nb.push([cur+1,1,3]);
  if(y<n-1&&!seen[cur+n])nb.push([cur+n,2,0]);
  if(x>0&&!seen[cur-1])nb.push([cur-1,3,1]);
  if(!nb.length){stack.pop();continue}
  const [nx,a,b]=pick(r,nb);wall[cur][a]=0;wall[nx][b]=0;seen[nx]=true;stack.push(nx);
 }
 wall[n-1][1]=0; // entrance right side top row
 wall[n*(n-1)][3]=0; // exit left side bottom row
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,W);
 ctx.strokeStyle=getComputedStyle(cv).getPropertyValue('--c').trim()||'#000';ctx.lineWidth=lv===0?14:11;ctx.lineCap='round';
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
 const st=cv.parentElement.querySelector('.st'), en=cv.parentElement.querySelector('.en');
 st.style.alignSelf='flex-start';st.style.marginTop='0';en.style.alignSelf='flex-end';
}
function fit(root){
 root.querySelectorAll('.note').forEach(note=>{
  const frame=note.querySelector('.frame'),body=note.querySelector('.body');
  let fs=(+note.dataset.age&&+note.dataset.age<=7)?23:20;body.style.setProperty('--fs',fs+'px');
  while(fs>12&&frame.scrollHeight>frame.clientHeight+1){fs-=1;body.style.setProperty('--fs',fs+'px');
   note.querySelectorAll('.box').forEach(b=>{b.style.width=Math.round(fs*2)+'px';b.style.height=Math.round(fs*2.2)+'px'});
   note.querySelectorAll('.ex').forEach(b=>{b.style.width=Math.round(fs*2.6)+'px'});
  }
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
