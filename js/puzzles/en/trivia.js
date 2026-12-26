/* English puzzle "trivia": quiz questions; the highlighted squares spell the keyword */
(function(TH){
const {pick,esc}=TH.util, {kwBoxes}=TH.pz, {triviaFor}=TH.pzEn;
const norm=c=>String(c).toUpperCase();
function pTrivia(p,lv,r){
 const used=new Set();
 const items=[...p.kw].map(c=>{const l=norm(c);let opts=triviaFor(l,lv).filter(t=>!used.has(t[1]));if(lv>=3){const ex=opts.filter(t=>t[0]>=lv);if(ex.length)opts=ex}if(!opts.length)opts=triviaFor(l,lv);const t=pick(r,opts);used.add(t[1]);
  const al=[...t[1]];const idx=al.findIndex(x=>norm(x)===l);return {q:t[2],a:t[1],al,idx}});
 const rows=items.map(it=>`<li><div>${esc(it.q)}</div><div class="trow">${it.al.map((x,k)=>`<span class="tb${k===it.idx?' hi':''}"></span>`).join('')}</div></li>`).join('');
 return {html:`<p>Answer each question, one letter per square. The letters in the <b>bold squares</b> tell you where to go:</p><ol class="triv">${rows}</ol>${kwBoxes(p)}`,extra:items.map(i=>i.a).join(', ')};
}
const all=(kw,q)=>[...kw].every(c=>triviaFor(norm(c),q).length);
TH.puzzles.register({
 id:"trivia", lang:'en', name:"Quiz", levels:[1,2,3,4], family:"trivia",
 intro:"Every right answer uncovers one more letter of the way.",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k<=(lv===1?3:6)&&all(p.kw,Math.min(lv,3));},
 make(p,lv,r,ctx){const df=ctx&&ctx.df;let q=Math.min(lv,3);
  if(ctx&&(ctx.ktier!=null?ctx.ktier:ctx.tier)>=12&&[...p.kw].every(c=>triviaFor(norm(c),4).some(t=>t[0]===4)))return pTrivia(p,4,r);
  if(df!=null&&df<.3&&q>1&&all(p.kw,q-1))q--;else if(df!=null&&df>.7&&q<3&&all(p.kw,q+1))q++;return pTrivia(p,q,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
