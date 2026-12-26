/* English puzzle "riddles": solve each riddle, keep its first letter */
(function(TH){
const {esc}=TH.util, {kwBoxes}=TH.pz, {RID}=TH.pzEn;
const norm=c=>String(c).toUpperCase();
function pRiddles(p,lv,r){
 const used={};
 const items=[...p.kw].map(c=>{const l=norm(c);const k=(used[l]=(used[l]??Math.floor(r()*2))+1)%2;return RID[l][k]});
 const ins=lv===1?'Solve each riddle. Write the first letter of the answer in the box.':'Every answer gives you one letter: <u>its first letter</u>. Put them together, in order.';
 return {html:`<p>${ins}</p><ol class="riddles">${items.map(([a,q])=>`<li>${esc(q)}<span class="ln"></span></li>`).join('')}</ol>${kwBoxes(p)}`,extra:items.map(i=>i[0]).join(', ')};
}
TH.puzzles.register({
 id:"riddles", lang:'en', name:"Riddles", levels:[1,2],
 intro:"Riddles this time. Each answer is worth one letter.",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k<=(lv===1?3:5)&&[...p.kw].every(c=>RID[norm(c)]);},
 make(p,lv,r,ctx){return pRiddles(p,lv,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
