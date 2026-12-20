/* puzzle "weave": מילים שזורות */
(function(TH){
const {pick,shuffle}=TH.util, {AB,letters,WS_W}=TH.data.he, {kwBoxes,kwL}=TH.pz;

function pWeave(p,r){
 const kl=kwL(p);const dec=shuffle(r,WS_W.filter(w=>letters(w).length===kl.length&&w!==p.kw))[0];const dl=dec?letters(dec):kl.map(()=>pick(r,AB));
 const mix=kl.flatMap((l,j)=>[l,dl[j]]);
 return {html:`<p>שתי מילים נשזרו זו בזו! קראו רק את האותיות במקומות האי-זוגיים: הראשונה, השלישית, החמישית... (מימין).</p><div class="tiles">${mix.map(l=>`<span>${l}</span>`).join('')}</div>${kwBoxes(p)}`,extra:dec?`מילת ההסוואה: ${dec}`:''};
}

TH.puzzles.register({
 id:"weave", name:"מילים שזורות", levels:[2,3,4], family:"letters",
 intro:"שתי מילים מסתתרות זו בתוך זו.",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k>=3&&k<=5;},
 make(p,lv,r,ctx){return pWeave(p,r);},
 noNikud:true
});
})(window.TH);
