/* puzzle "trivia": שאלות ידע */
(function(TH){
const {pick,esc}=TH.util, {norm,triviaFor}=TH.data.he, {kwBoxes}=TH.pz;

function pTrivia(p,lv,r){
 const used=new Set();
 const items=[...p.kw].map(c=>{const l=norm(c);let opts=triviaFor(l,lv).filter(t=>!used.has(t[1]));if(lv>=3){const ex=opts.filter(t=>t[0]>=lv);if(ex.length)opts=ex}if(!opts.length)opts=triviaFor(l,lv);const t=pick(r,opts);used.add(t[1]);
  const al=[...t[1]];const idx=al.findIndex(x=>norm(x)===l);return {q:t[2],a:t[1],al,idx}});
 const rows=items.map((it,j)=>`<li><div>${esc(it.q)}</div><div class="trow">${it.al.map((x,k)=>`<span class="tb${k===it.idx?' hi':''}"></span>`).join('')}</div></li>`).join('');
 return {html:`<p>ענו על כל שאלה, אות אחת בכל ריבוע. האותיות ב<b>ריבועים המודגשים</b> יגלו לאן ללכת:</p><ol class="triv">${rows}</ol>${kwBoxes(p)}`,extra:items.map(i=>i.a).join(', ')};
}

TH.puzzles.register({
 id:"trivia", name:"שאלות ידע", levels:[1,2,3,4], family:"trivia",
 intro:"כל תשובה נכונה חושפת עוד אות מהדרך.",
 fits(p,lv,ctx){const {k,kwl}=TH.pz.measure(p);return !!p.kw&&k<=(lv===1?3:6)&&kwl.every(c=>triviaFor(c,Math.min(lv,3)).length);},
 make(p,lv,r,ctx){const df=ctx&&ctx.df;let q=Math.min(lv,3);
  // from 15 and for adults: the hard bank (tier 4), when it covers every letter
  if(ctx&&(ctx.ktier!=null?ctx.ktier:ctx.tier)>=12&&[...p.kw].every(c=>triviaFor(TH.data.he.norm(c),4).some(t=>t[0]===4)))return pTrivia(p,4,r);if(df!=null&&df<.3&&q>1&&p.kw&&[...p.kw].every(c=>triviaFor(TH.data.he.norm(c),q-1).length))q--;else if(df!=null&&df>.7&&q<3&&[...p.kw].every(c=>triviaFor(TH.data.he.norm(c),q+1).length))q++;return pTrivia(p,q,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
