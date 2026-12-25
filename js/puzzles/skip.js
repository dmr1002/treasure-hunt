/* puzzle "skip": כתב דילוג. The place's letters hide among extra letters; read every second (or third) letter */
(function(TH){
const {esc}=TH.util, {AB,norm,isL}=TH.data.he, {encWords,encAns}=TH.pz;
function pSkip(p,lv,r){
 const k=lv>=4?3:2;const rnd=()=>AB[Math.floor(r()*22)];
 const words=encWords(p).map(w=>[...w].filter(isL).map(c=>{let s=norm(c);for(let j=1;j<k;j++)s+=rnd();return s}).join(''));
 const show=w=>lv<=2?w.match(/../g).join(' '):w;
 const rule=lv<=2?'בכל זוג אותיות, רק האות הימנית אמיתית. קראו אותה וכתבו בריבוע.':k===2?'קראו רק כל אות שנייה, החל מהאות הראשונה בכל מילה.':'קראו רק כל אות שלישית, החל מהאות הראשונה בכל מילה.';
 return {html:`<p>מישהו הסתיר את המחבוא בין אותיות מבלבלות. ${rule}</p><div class="scramble skip">${words.map(w=>`<span>${esc(show(w))}</span>`).join('<span class="sep">/</span>')}</div>${encAns(p)}`};
}
TH.puzzles.register({
 id:"skip", name:"כתב דילוג", levels:[2,3,4], family:"letters",
 intro:"האותיות האמיתיות מסתתרות בין אותיות מזויפות.",
 fits(p,lv,ctx){const {n,k}=TH.pz.measure(p);return (p.kw?k:n)<=(lv>=4?9:12);},
 make(p,lv,r,ctx){return pSkip(p,lv,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
