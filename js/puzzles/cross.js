/* puzzle "cross": תשבץ קטן */
(function(TH){
const {pick,esc}=TH.util, {norm,triviaFor}=TH.data.he, {kwBoxes}=TH.pz;

function pCross(p,lv,r){
 const used=new Set();
 const items=[...p.kw].map(c=>{const l=norm(c);const L=TH.pz.crossTier>=12&&triviaFor(l,4).some(t=>t[0]===4)?4:Math.min(lv,3);let o=triviaFor(l,L).filter(t=>!used.has(t[1]));if(L>=3){const ex=o.filter(t=>t[0]>=L);if(ex.length)o=ex}if(!o.length)o=triviaFor(l,Math.min(lv,3));const t=pick(r,o);used.add(t[1]);const al=[...t[1]];return {q:t[2],a:t[1],al,idx:al.findIndex(x=>norm(x)===l)}});
 const mx=Math.max(...items.map(i=>i.idx));
 const rows=items.map((it,j)=>`<div class="xrow"><span class="xn">${j+1}</span>${'<span class="tb sp"></span>'.repeat(mx-it.idx)}${it.al.map((x,k)=>`<span class="tb${k===it.idx?' hi':''}"></span>`).join('')}</div>`).join('');
 return {html:`<p>תשבץ קטן! ענו על ההגדרות. הטור המודגש, מלמעלה למטה, יגלה לאן ללכת.</p><div class="xwrap"><div class="xgrid">${rows}</div><ol class="xclues">${items.map(i=>`<li>${esc(i.q)}</li>`).join('')}</ol></div>${kwBoxes(p)}`,extra:items.map(i=>i.a).join(', ')};
}

TH.puzzles.register({
 id:"cross", name:"תשבץ קטן", levels:[3,4], family:"trivia",
 intro:"תשבץ קטן שומר על הסוד.",
 fits(p,lv,ctx){const {k,kwl}=TH.pz.measure(p);return !!p.kw&&k>=3&&k<=6&&kwl.every(c=>triviaFor(c,Math.min(lv,3)).length);},
 make(p,lv,r,ctx){return pCross(p,lv,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
