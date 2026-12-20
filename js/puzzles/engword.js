/* puzzle "engword": English words (lesson mode, subject english). Translate; the bold boxes spell the place. */
(function(TH){
const {pick,esc}=TH.util, {norm,isL,enFor,enLevel}=TH.data.he, {kwBoxes}=TH.pz;

function pEngWord(p,grade,r){
 const used=new Set();const pic=enLevel(grade)===1;
 const items=[...p.kw].filter(isL).map(c=>{const l=norm(c);let o=enFor(l,grade).filter(x=>!used.has(x[1]));if(!o.length)o=enFor(l,grade);const w=pick(r,o);used.add(w[1]);
  const al=[...w[2]];return {en:w[1],he:w[2],emo:w[3],al,idx:al.findIndex(x=>norm(x)===l)}});
 const rows=items.map(it=>`<li><div class="enw" dir="ltr">${pic?`<span class="emo">${it.emo}</span> `:''}<b>${esc(it.en)}</b></div><div class="trow">${it.al.map((x,k)=>`<span class="tb${k===it.idx?' hi':''}"></span>`).join('')}</div></li>`).join('');
 return {html:`<p>תרגמו כל מילה לעברית, אות בכל ריבוע. האותיות ב<b>ריבועים המודגשים</b> יגלו לאן ללכת:</p><ol class="triv engl">${rows}</ol>${kwBoxes(p)}`,extra:items.map(i=>i.en+'='+i.he).join(', ')};
}

TH.puzzles.register({
 id:"engword", name:"מילים באנגלית", levels:[1,2,3,4], family:"trivia", subject:"english", special:true,
 intro:"הרמז נכתב באנגלית! רק מי שמבין את המילים ימצא את הדרך.",
 fits(p,lv,ctx){if(!p.kw)return false;const {k,kwl}=TH.pz.measure(p);const g=(ctx&&ctx.grade)||3;return k<=(lv<=1?3:5)&&kwl.every(c=>enFor(c,g).length);},
 make(p,lv,r,ctx){return pEngWord(p,(ctx&&ctx.grade)||3,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
