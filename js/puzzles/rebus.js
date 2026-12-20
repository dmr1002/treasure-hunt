/* puzzle "rebus": תמונות ואות ראשונה */
(function(TH){
const {SND}=TH.data.he, {kwBoxes,kwL}=TH.pz;

function pRebus(p){
 const kl=kwL(p);
 return {html:`<p>מה יש בכל תמונה? כתבו בריבוע את האות הראשונה של כל שם, לפי הסדר:</p><div class="pics">${kl.map((l,j)=>`<span class="opt cnt"><span class="emo">${SND[l][j%SND[l].length][1]}</span><span class="box"></span></span>`).join('')}</div>${kwBoxes(p)}`,extra:kl.map((l,j)=>SND[l][j%SND[l].length][0]).join(', ')};
}

TH.puzzles.register({
 id:"rebus", name:"תמונות ואות ראשונה", levels:[1,2],
 intro:"התמונות מסתירות אותיות.",
 fits(p,lv,ctx){const {k,kwl}=TH.pz.measure(p);return !!p.kw&&k<=4&&kwl.every(c=>SND[c]);},
 make(p,lv,r,ctx){return pRebus(p);},
 solution:TH.pz.solKeyword
});
})(window.TH);
