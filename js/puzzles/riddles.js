/* puzzle "riddles": חידות ואות ראשונה */
(function(TH){
const {esc}=TH.util, {norm,RID}=TH.data.he, {kwBoxes}=TH.pz;

function pRiddles(p,lv,r){
 const used={};
 const items=[...p.kw].map(c=>{const l=norm(c);const opts=RID[l];const k=(used[l]=(used[l]??Math.floor(r()*2))+1)%2;return opts[k]});
 const ins = lv===1?'פתרו כל חידה, וכתבו בריבוע את האות הראשונה של התשובה:':'פתרו כל חידה, וכתבו בריבוע את <u>האות הראשונה</u> של התשובה:';
 return {html:`<p>${ins}</p><ol class="riddles">${items.map(([a,q])=>`<li>${esc(q)}<span class="ln"></span></li>`).join('')}</ol>${kwBoxes(p)}`,extra:items.map(i=>i[0]).join(', ')};
}

TH.puzzles.register({
 id:"riddles", name:"חידות ואות ראשונה", levels:[1,2,3],
 intro:"הפעם מחכות לכם חידות. כל תשובה נותנת אות אחת.",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k<=(lv===1?3:5);},
 make(p,lv,r,ctx){return pRiddles(p,lv,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
