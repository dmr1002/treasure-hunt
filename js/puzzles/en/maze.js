/* English puzzle "maze". Same grid, sizes and letter placement as the Hebrew maze (it reuses TH.maze,
   which paint.js draws from the seed). The maze opens top-right and exits bottom-left, so the wrapper
   is laid out right-to-left to keep "Start" beside the opening; the labels themselves read left-to-right. */
(function(TH){
const {esc}=TH.util;
const SIZE=[5,7,9,12,14];
const BY_TIER={6:6,7:7,8:8,9:9,10:10,11:11,12:11,13:12,14:12,15:13,16:13,17:14,18:14,19:15,20:16};
const L_=w=>TH.data.en.letters(w);

function build(word,lv,seed,ctx){
 const tier=ctx&&ctx.tier,df=ctx&&ctx.df!=null?ctx.df:.5;
 const n=BY_TIER[tier]||SIZE[Math.min(4,lv)];const L=L_(word);
 for(let k=0;k<30;k++){
  const r=TH.util.rngFrom(seed+k*7919);const wall=TH.maze.gen(n,r);const pth=TH.maze.path(n,wall);
  if(pth.length<L.length+3)continue;
  const marks={};
  L.forEach((l,j)=>{marks[pth[Math.round((j+1)*(pth.length-1)/(L.length+1))]]=l});
  const on=new Set(pth);const off=[...Array(n*n).keys()].filter(i=>!on.has(i));
  const AB=TH.data.en.AB;let dec=Math.min(off.length,Math.round(L.length*(0.6+lv*0.35+df*.6+(ctx&&ctx.adult?1:0))));
  while(dec-->0&&off.length){const i=off.splice(Math.floor(r()*off.length),1)[0];marks[i]=r()<.6?L[Math.floor(r()*L.length)]:AB[Math.floor(r()*AB.length)]}
  return {n,seed:seed+k*7919,marks,L};
 }
 return null;
}
const lab=(cls,emo,t)=>`<div class="${cls}" dir="ltr"><span class="emo">${emo}</span>${t}</div>`;
function pMaze(p,lv,r,ctx){
 const seed=r?Math.floor(r()*1e9):0;
 if(lv===0)return {html:`<p>Help the little face find the way out. The way out leads to the next note!</p><div class="maze-wrap" dir="rtl">${lab('st','🙂','Start')}<canvas data-maze="0" data-ms="${seed}" width="760" height="760" style="width:230px;height:230px"></canvas>${lab('en',p.emo||'⭐',esc(p.text))}</div>`,maze:true};
 const word=p.kw||p.text;const m=build(word,lv,seed,ctx)||build(word,lv,seed,null);
 if(!m)return pMaze(p,0,r);
 const px=m.n<=8?240:m.n<=11?258:272;
 const boxes=m.L.map(()=>'<span class="box"></span>').join('');
 const ins=lv<=1?'Draw your way through the maze with a pencil. Pick up the letters you pass on the way, in order.':ctx&&ctx.adult?'One path, and only one, gets you out. Its letters, in the order you meet them, name the hiding place. The dead ends are stocked with liars.':'There is only one way out. The letters on that path, in order, spell the next hiding place. Careful: the dead ends are full of decoy letters.';
 return {html:`<p>${ins}</p><div class="maze-wrap" dir="rtl">${lab('st','🙂','Start')}<canvas data-maze="${lv}" data-ms="${m.seed}" data-mn="${m.n}" data-marks='${JSON.stringify(m.marks)}' width="780" height="780" style="width:${px}px;height:${px}px"></canvas>${lab('en','🚪','Exit')}</div><div class="boxes">${boxes}</div>`,maze:true,extra:m.L.join('')};
}
TH.puzzles.register({
 id:"maze", lang:'en', name:"Maze", levels:[0,1,2,3,4],
 intro:"",
 fits(p,lv,ctx){return lv===0||L_(p.kw||p.text).length<=[0,5,7,9,10][lv];},
 make(p,lv,r,ctx){return pMaze(p,lv,r,ctx);},
 solution:n=>n.level===0?`<b>${esc(n.place.text)}</b>`:`Letters on the path: ${esc(n.puzzle.extra)} → <b>${esc(n.place.text)}</b>`
});
})(window.TH);
