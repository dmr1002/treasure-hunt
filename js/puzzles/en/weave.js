/* English puzzle "weave": two words woven together, letter by letter */
(function(TH){
const {pick,shuffle}=TH.util, {kwBoxes,kwL}=TH.pz, {WS_W}=TH.pzEn;
function pWeave(p,r){
 const {AB,letters}=TH.data.en;
 const kl=kwL(p);const dec=shuffle(r,WS_W.filter(w=>letters(w).length===kl.length&&w.toLowerCase()!==String(p.kw).toLowerCase()))[0];const dl=dec?letters(dec):kl.map(()=>pick(r,AB));
 const mix=kl.flatMap((l,j)=>[l,dl[j]]);
 return {html:`<p>Two words have been woven together: one letter from this word, one from that. Read only the letters in the odd places, starting from the left: the 1st, the 3rd, the 5th…</p><div class="tiles">${mix.map(l=>`<span>${l}</span>`).join('')}</div>${kwBoxes(p)}`,extra:dec?`decoy word: ${dec.toUpperCase()}`:''};
}
TH.puzzles.register({
 id:"weave", lang:'en', name:"Woven words", levels:[2,3,4], family:"letters",
 intro:"",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k>=3&&k<=5;},
 make(p,lv,r,ctx){return pWeave(p,r);},
 noNikud:true
});
})(window.TH);
