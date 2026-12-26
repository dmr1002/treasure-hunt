/* English puzzle "grid": the Polybius square (I and J share a cell, as in the original), or prison
   tap code from level 4: knocks for the row, then knocks for the column. */
(function(TH){
const {esc}=TH.util, {encWords,encAns}=TH.pz;
const G='ABCDEFGHIKLMNOPQRSTUVWXYZ'.split('');
function pGrid(p,lv,r){
 const {norm,isL}=TH.data.en;
 const pos=c=>{let l=norm(c);if(l==='J')l='I';const i=G.indexOf(l),a=Math.floor(i/5)+1,b=i%5+1;return lv>=4?`${'●'.repeat(a)} ${'●'.repeat(b)}`:`${a}${b}`};
 const code=lv>=4?encWords(p).map(w=>`<span class="kn-w">${[...w].filter(isL).map(c=>`<span class="kn">${pos(c)}</span>`).join('')}</span>`).join(''):esc(encWords(p).map(w=>[...w].filter(isL).map(pos).join(' · ')).join('  /  '));
 const txt=lv>=4?'Tap code, the way prisoners talked through cell walls. Each letter is two bursts of knocks: the first burst gives the row, the second the column. (I and J share a square.)':'Each letter is two digits: row first, then column. Look them up in the square. (I and J share a home.)';
 const tbl=`<table class="key gridkey"><tr><th></th>${[1,2,3,4,5].map(c=>`<th>${c}</th>`).join('')}</tr>${[0,1,2,3,4].map(rw=>`<tr><th>${rw+1}</th>${[0,1,2,3,4].map(c=>`<td>${G[rw*5+c]==='I'?'I/J':G[rw*5+c]}</td>`).join('')}</tr>`).join('')}</table>`;
 return {html:`<p>${txt}</p><div class="scramble${lv>=4?' knocks':''}" dir="ltr">${code}</div>${tbl}${encAns(p)}`};
}
TH.puzzles.register({
 id:"grid", lang:'en', name:"Tap code square", levels:[3,4], family:"cipher",
 intro:"This message was sent without a single word spoken.",
 fits(p,lv,ctx){const {n,k}=TH.pz.measure(p);return (p.kw?k:n)<=(lv>=4?7:10);},
 make(p,lv,r,ctx){return pGrid(p,lv,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
