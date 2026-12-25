/* puzzle "rebus": תמונות ואות ראשונה */
(function(TH){
const {SND}=TH.data.he, {kwBoxes,kwL}=TH.pz;

function pRebus(p,ctx){
 const kl=kwL(p);const wk=ctx&&ctx.st?TH.themes.alias(ctx.st).theme:'';const TB=(TH.data.he.SND_T||{})[wk]||[];const used=new Set();
 const pic=(l,j)=>{const t=TB.find(x=>x[0][0]===l&&!used.has(x[0]));if(t){used.add(t[0]);return [t[0],t[1]]}return SND[l][j%SND[l].length]};const ps=kl.map(pic);
 return {html:`<p>מה יש בכל תמונה? כתבו בריבוע את האות הראשונה של כל שם, לפי הסדר:</p><div class="pics">${kl.map((l,j)=>`<span class="opt cnt"><span class="emo">${ps[j][1]}</span><span class="box"></span></span>`).join('')}</div>${kwBoxes(p)}`,extra:ps.map(x=>x[0]).join(', ')};
}

TH.puzzles.register({
 id:"rebus", name:"תמונות ואות ראשונה", levels:[1,2],
 intro:"התמונות מסתירות אותיות.",
 fits(p,lv,ctx){const {k,kwl}=TH.pz.measure(p);return !!p.kw&&k<=4&&kwl.every(c=>SND[c]);},
 make(p,lv,r,ctx){return pRebus(p,ctx);},
 solution:TH.pz.solKeyword
});
})(window.TH);
