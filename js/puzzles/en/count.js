/* English puzzle "count": count the dots (level 0) */
(function(TH){
const {shuffle}=TH.util, {emoOpts,dots}=TH.pz;
function pCount(p,r){
 const N=2+Math.floor(r()*4);const others=shuffle(r,[1,2,3,4,5,6].filter(x=>x!==N)).slice(0,2);
 const opts=shuffle(r,[[p.emo,N],...emoOpts(p,r,2).map((e,j)=>[e,others[j]])]);
 return {html:`<p>Count the dots in the box. Touch each one as you count!</p><div class="cntbox">${dots(N)}</div><p>Which picture has the same number of stars? That's where you run!</p><div class="pics opts">${opts.map(([e,k])=>`<span class="opt cnt"><span class="emo">${e}</span><span class="stars">${'★'.repeat(k)}</span></span>`).join('')}</div>`,extra:`${N} dots`};
}
TH.puzzles.register({
 id:"count", lang:'en', name:"Count the dots", levels:[0],
 intro:"Count carefully. The number knows the way.",
 fits(p,lv,ctx){return TH.pz.measure(p).emoOK;},
 make(p,lv,r,ctx){return pCount(p,r);}
});
})(window.TH);
