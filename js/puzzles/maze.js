/* puzzle "maze": מבוך.
   Level 0 (little kids): a picture maze that ends at the hiding place.
   Level 1+: a letter maze. Grid grows with the level, the letters lying on the one true path spell the
   keyword of the hiding place, and decoy letters sit in dead ends, so guessing the path does not work. */
(function(TH){
const {esc}=TH.util;
const SIZE=[5,7,9,12,14];
// grid side per age (3..18) and for adults (19): grows a little every year
const BY_TIER={6:6,7:7,8:8,9:9,10:10,11:11,12:11,13:12,14:12,15:13,16:13,17:14,18:14,19:15,20:16};

/* recursive-backtracker maze, entrance top-right (cell n-1), exit bottom-left (cell n*(n-1)). walls: [t,r,b,l] */
function gen(n,r){
 const wall=[];for(let i=0;i<n*n;i++)wall.push([1,1,1,1]);
 const seen=new Array(n*n).fill(false);const stack=[n-1];seen[n-1]=true;
 while(stack.length){
  const cur=stack[stack.length-1],x=cur%n,y=Math.floor(cur/n);const nb=[];
  if(y>0&&!seen[cur-n])nb.push([cur-n,0,2]);
  if(x<n-1&&!seen[cur+1])nb.push([cur+1,1,3]);
  if(y<n-1&&!seen[cur+n])nb.push([cur+n,2,0]);
  if(x>0&&!seen[cur-1])nb.push([cur-1,3,1]);
  if(!nb.length){stack.pop();continue}
  const [nx,a,b]=nb[Math.floor(r()*nb.length)];wall[cur][a]=0;wall[nx][b]=0;seen[nx]=true;stack.push(nx);
 }
 wall[n-1][1]=0;wall[n*(n-1)][3]=0;
 return wall;
}
function path(n,wall){
 const from=new Array(n*n).fill(-1),q=[n-1];from[n-1]=n-1;const D=[[-n,0],[1,1],[n,2],[-1,3]];
 while(q.length){const c=q.shift();for(const [d,w] of D){const nx=c+d;if(wall[c][w]||nx<0||nx>=n*n||from[nx]>=0)continue;if(w===1&&c%n===n-1||w===3&&c%n===0)continue;from[nx]=c;q.push(nx)}}
 const p=[];let c=n*(n-1);while(c!==n-1){p.push(c);c=from[c]}p.push(n-1);return p.reverse();
}

function build(word,lv,seed,ctx){
 const tier=ctx&&ctx.tier,df=ctx&&ctx.df!=null?ctx.df:.5;
 const n=BY_TIER[tier]||SIZE[Math.min(4,lv)];const L=TH.data.he.letters(word);
 for(let k=0;k<30;k++){
  const r=TH.util.rngFrom(seed+k*7919);const wall=gen(n,r);const pth=path(n,wall);
  if(pth.length<L.length+3)continue;
  const marks={};
  // spread the letters along the path, never on the first or the last cell
  L.forEach((l,j)=>{marks[pth[Math.round((j+1)*(pth.length-1)/(L.length+1))]]=l});
  // decoys off the path: more of them as the level rises
  const on=new Set(pth);const off=[...Array(n*n).keys()].filter(i=>!on.has(i));
  const AB=TH.data.he.AB;let dec=Math.min(off.length,Math.round(L.length*(0.6+lv*0.35+df*.6+(ctx&&ctx.adult?1:0))));
  while(dec-->0&&off.length){const i=off.splice(Math.floor(r()*off.length),1)[0];marks[i]=r()<.6?L[Math.floor(r()*L.length)]:AB[Math.floor(r()*AB.length)]}
  return {n,seed:seed+k*7919,marks,L};
 }
 return null;
}

function pMaze(p,lv,r,ctx){
 const seed=r?Math.floor(r()*1e9):0;
 if(lv===0)return {html:`<p>עזרו לי להגיע לסוף המבוך! בסוף מחכה המקום של הפתק הבא.</p><div class="maze-wrap"><div class="st"><span class="emo">🙂</span>התחלה</div><canvas data-maze="0" data-ms="${seed}" width="760" height="760" style="width:230px;height:230px"></canvas><div class="en"><span class="emo">${p.emo||'⭐'}</span>${esc(p.text)}</div></div>`,maze:true};
 const word=p.kw||p.text;const m=build(word,lv,seed,ctx)||build(word,lv,seed,null);
 if(!m)return pMaze(p,0,r);
 const px=m.n<=8?240:m.n<=11?258:272;
 const boxes=m.L.map(()=>'<span class="box"></span>').join('');
 return {html:`<p>${lv<=1?'עברו את המבוך עם העיפרון. אספו בדרך את האותיות שעל השביל, לפי הסדר.':'רק שביל אחד יוצא מהמבוך. האותיות שעליו, לפי הסדר, הן המחבוא הבא. היזהרו: בסמטאות הסגורות מחכות אותיות מטעות.'}</p><div class="maze-wrap"><div class="st"><span class="emo">🙂</span>התחלה</div><canvas data-maze="${lv}" data-ms="${m.seed}" data-mn="${m.n}" data-marks='${JSON.stringify(m.marks)}' width="780" height="780" style="width:${px}px;height:${px}px"></canvas><div class="en"><span class="emo">🚪</span>יציאה</div></div><div class="boxes">${boxes}</div>`,maze:true,extra:m.L.join('')};
}

TH.puzzles.register({
 id:"maze", name:"מבוך", levels:[0,1,2,3,4],
 intro:"מבוך עומד בדרך. מצאו את השביל!",
 fits(p,lv,ctx){return lv===0||TH.data.he.letters(p.kw||p.text).length<=[0,5,7,9,10][lv];},
 make(p,lv,r,ctx){return pMaze(p,lv,r,ctx);},
 solution:n=>n.level===0?`<b>${esc(n.place.text)}</b>`:`אותיות השביל: ${esc(n.puzzle.extra)} ← <b>${esc(n.place.text)}</b>`
});
TH.maze={gen,path,SIZE};
})(window.TH);
