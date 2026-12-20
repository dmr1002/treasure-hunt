/* puzzle "count": סופרים נקודות */
(function(TH){
const {shuffle}=TH.util, {emoOpts,dots}=TH.pz;

function pCount(p,r){
 const N=2+Math.floor(r()*4);const others=shuffle(r,[1,2,3,4,5,6].filter(x=>x!==N)).slice(0,2);
 const opts=shuffle(r,[[p.emo,N],...emoOpts(p,r,2).map((e,j)=>[e,others[j]])]);
 return {html:`<p>ספרו את הנקודות בריבוע:</p><div class="cntbox">${dots(N)}</div><p>ליד איזו תמונה יש בדיוק אותו מספר של כוכבים? לשם רצים!</p><div class="pics opts">${opts.map(([e,k])=>`<span class="opt cnt"><span class="emo">${e}</span><span class="stars">${'★'.repeat(k)}</span></span>`).join('')}</div>`,extra:`${N} נקודות`};
}

TH.puzzles.register({
 id:"count", name:"סופרים נקודות", levels:[0],
 intro:"ספרו טוב, והמספר יגלה את הדרך.",
 fits(p,lv,ctx){const {emoOK}=TH.pz.measure(p);return emoOK;},
 make(p,lv,r,ctx){return pCount(p,r);}
});
})(window.TH);
