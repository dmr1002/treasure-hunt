/* English puzzle "size": smallest to biggest */
(function(TH){
const {shuffle}=TH.util, {kwBoxes,kwL}=TH.pz, {SIZE_A}=TH.pzEn;
function pSize(p,r){
 const kl=kwL(p);const n=kl.length;const an=shuffle(r,SIZE_A.slice()).slice(0,n);const ord=an.slice().sort((a,b)=>SIZE_A.indexOf(a)-SIZE_A.indexOf(b));
 const lab=new Map(ord.map((a,j)=>[a,kl[j]]));
 return {html:`<p>Line the animals up from the smallest to the biggest. Read their letters in that order and you'll know where to go!</p><div class="pics opts">${an.map(a=>`<span class="opt cnt"><span class="emo">${a[0]}</span><b class="lt">${lab.get(a)}</b></span>`).join('')}</div>${kwBoxes(p)}`,extra:ord.map(a=>a[1]).join(' < ')};
}
TH.puzzles.register({
 id:"size", lang:'en', name:"Smallest to biggest", levels:[1,2],
 intro:"The animals are queuing up, but who goes first?",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k>=2&&k<=5;},
 make(p,lv,r,ctx){return pSize(p,r);}
});
})(window.TH);
