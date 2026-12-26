/* English puzzle "diff": spot the difference */
(function(TH){
const {pick,shuffle}=TH.util, {encAns}=TH.pz;
function pDiff(p,r){
 const {AB,letters}=TH.data.en;
 const kl=letters(p.kw||p.text);const W=5,H=4;if(kl.length>8)return null;
 const a=[...Array(W*H)].map(()=>pick(r,AB));const b=a.slice();const cells=shuffle(r,[...Array(W*H).keys()]).slice(0,kl.length).sort((x,y)=>x-y);
 cells.forEach((c,j)=>{b[c]=kl[j];if(a[c]===kl[j])a[c]=AB[(AB.indexOf(kl[j])+5)%26]});
 const t=g=>`<table class="grid5">${[...Array(H).keys()].map(y=>`<tr>${[...Array(W).keys()].map(x=>`<td>${g[y*W+x]}</td>`).join('')}</tr>`).join('')}</table>`;
 return {html:`<p>Compare the two boards. On the second one, ${kl.length} letters have changed. Write down the new letters, reading like a book: left to right, top row first.</p><div class="diffs"><div><small>Board one</small>${t(a)}</div><div><small>Board two</small>${t(b)}</div></div>${encAns(p)}`};
}
TH.puzzles.register({
 id:"diff", lang:'en', name:"Spot the difference", levels:[2,3,4], family:"grid",
 intro:"Someone swapped a few letters on this board. Who'll notice?",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=8;},
 make(p,lv,r,ctx){return pDiff(p,r)||TH.puzzles.getStrict('mirror','en').text(p.text,lv,ctx);}
});
})(window.TH);
