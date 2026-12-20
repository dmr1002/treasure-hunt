/* puzzle "mathword": בעיות מילוליות (lesson mode, subject math). One short story problem per keyword letter. */
(function(TH){
const {esc}=TH.util, {AB,norm,isL,wordProblem}=TH.data.he, {abcTable,kwBoxes}=TH.pz;

function pWord(p,grade,r){
 const L=[...p.kw].filter(isL).map(norm);
 const items=L.map(c=>{const v=AB.indexOf(c)+1;return {v,q:wordProblem(v,grade,r)}});
 if(items.some(x=>!x.q))return null;
 const rows=items.map(x=>`<li>${esc(x.q)} <span class="wpa"><span class="a"></span><span>←</span><span class="l"></span></span></li>`).join('');
 return {html:`<p>פתרו כל בעיה. כל תשובה היא מספר, והטבלה הופכת אותו לאות:</p><ol class="wps">${rows}</ol>${abcTable()}${kwBoxes(p)}`,extra:items.map(x=>x.v).join(', ')};
}

TH.puzzles.register({
 id:"mathword", name:"בעיות מילוליות", levels:[1,2,3,4], family:"words", subject:"math", special:true,
 intro:"כל סיפור קטן מסתיר מספר, וכל מספר הוא אות.",
 fits(p,lv,ctx){if(!p.kw)return false;const {k}=TH.pz.measure(p);if(k>(lv<=1?2:4))return false;const g=(ctx&&ctx.grade)||3;return [...p.kw].filter(isL).every(c=>!!wordProblem(AB.indexOf(norm(c))+1,g,()=>.5));},
 make(p,lv,r,ctx){return pWord(p,(ctx&&ctx.grade)||3,r)||TH.puzzles.get('mathgrade').make(p,lv,r,ctx);},
 solution:TH.pz.solKeyword
});
})(window.TH);
