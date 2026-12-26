/* English puzzle "skip": the place hides among filler letters; read every second (or third) letter */
(function(TH){
const {esc}=TH.util, {encWords,encAns}=TH.pz;
function pSkip(p,lv,r){
 const {AB,norm,isL}=TH.data.en;
 const k=lv>=4?3:2;const rnd=()=>AB[Math.floor(r()*26)];
 const words=encWords(p).map(w=>[...w].filter(isL).map(c=>{let s=norm(c);for(let j=1;j<k;j++)s+=rnd();return s}).join(''));
 const show=w=>lv<=2?w.match(/../g).join(' '):w;
 const rule=lv<=2?'In each pair, only the left-hand letter is real. Copy it into the box.':k===2?'Read every second letter, starting with the first letter of each word.':'Read every third letter, starting with the first letter of each word.';
 return {html:`<p>The hiding place is buried in padding. ${rule}</p><div class="scramble skip">${words.map(w=>`<span>${esc(show(w))}</span>`).join('<span class="sep">/</span>')}</div>${encAns(p)}`};
}
TH.puzzles.register({
 id:"skip", lang:'en', name:"Skip reading", levels:[2,3,4], family:"letters",
 intro:"",
 fits(p,lv,ctx){const {n,k}=TH.pz.measure(p);return (p.kw?k:n)<=(lv>=4?9:12);},
 make(p,lv,r,ctx){return pSkip(p,lv,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
