/* puzzle "trivia": שאלות ידע */
(function(TH){
const {pick,esc}=TH.util, {norm,triviaFor}=TH.data.he, {kwBoxes}=TH.pz;

function pTrivia(p,lv,r){
 const used=new Set();
 const items=[...p.kw].map(c=>{const l=norm(c);let opts=triviaFor(l,lv).filter(t=>!used.has(t[1]));if(!opts.length)opts=triviaFor(l,lv);const t=pick(r,opts);used.add(t[1]);
  const al=[...t[1]];const idx=al.findIndex(x=>norm(x)===l);return {q:t[2],a:t[1],al,idx}});
 const rows=items.map((it,j)=>`<li><div>${esc(it.q)}</div><div class="trow">${it.al.map((x,k)=>`<span class="tb${k===it.idx?' hi':''}"></span>`).join('')}</div></li>`).join('');
 return {html:`<p>ענו על כל שאלה, אות אחת בכל ריבוע. האותיות ב<b>ריבועים המודגשים</b> יגלו לאן ללכת:</p><ol class="triv">${rows}</ol>${kwBoxes(p)}`,extra:items.map(i=>i.a).join(', ')};
}

TH.puzzles.register({
 id:"trivia", name:"שאלות ידע", levels:[1,2,3,4], family:"trivia",
 intro:"מישהו בטוח שאתם לא יודעים מספיק. הוכיחו לו שהוא טועה!",
 fits(p,lv,ctx){const {k,kwl}=TH.pz.measure(p);return !!p.kw&&k<=(lv===1?3:6)&&kwl.every(c=>triviaFor(c,Math.min(lv,3)).length);},
 make(p,lv,r,ctx){return pTrivia(p,Math.min(lv,3),r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
