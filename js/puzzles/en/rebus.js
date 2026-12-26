/* English puzzle "rebus": the first letters of the pictures spell the keyword */
(function(TH){
const {kwBoxes,kwL}=TH.pz, {SND}=TH.pzEn;
function pRebus(p){
 const kl=kwL(p);const ps=kl.map((l,j)=>SND[l][j%SND[l].length]);
 return {html:`<p>Name each picture. Write the <b>first letter</b> of its name in the box below it, from left to right:</p><div class="pics">${ps.map(x=>`<span class="opt cnt"><span class="emo">${x[1]}</span><span class="box"></span></span>`).join('')}</div>${kwBoxes(p)}`,extra:ps.map(x=>x[0]).join(', ')};
}
TH.puzzles.register({
 id:"rebus", lang:'en', name:"Picture letters", levels:[1,2],
 intro:"These pictures are hiding letters.",
 fits(p,lv,ctx){const {k,kwl}=TH.pz.measure(p);return !!p.kw&&k<=4&&kwl.every(c=>SND[c]);},
 make(p,lv,r,ctx){return pRebus(p);},
 solution:TH.pz.solKeyword
});
})(window.TH);
