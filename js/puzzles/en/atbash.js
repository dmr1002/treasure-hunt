/* English puzzle "atbash": the mirror alphabet, A<->Z, B<->Y. Adults get the rule and no key. */
(function(TH){
const {esc}=TH.util, {boxesFor}=TH.pz;
function pAtbash(text,lv,r,grade,ctx){
 const {AB,norm,isL,wordsOf}=TH.data.en;
 const m=c=>AB[25-AB.indexOf(norm(c))];
 const enc=wordsOf(text).map(w=>[...w].filter(isL).map(m).join('')).join('  ');
 const half=AB.slice(0,13);const noKey=ctx&&ctx.adult;
 return {html:`<p>The alphabet folded in half: A swaps with Z, B with Y, C with X, and so on all the way to the middle. Unfold this:</p><div class="scramble">${esc(enc)}</div>${noKey?'':`<table class="key"><tr>${half.map(l=>`<td>${l}</td>`).join('')}</tr><tr>${half.map(l=>`<td>${AB[25-AB.indexOf(l)]}</td>`).join('')}</tr></table>`}<div class="boxes">${boxesFor(text)}</div>`,extra:text};
}
TH.puzzles.register({
 id:"atbash", lang:'en', name:"Mirror alphabet", levels:[4], family:"cipher",
 intro:"This is one of the oldest codes in the world, older than the Romans.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return n<=18;},
 make(p,lv,r,ctx){return pAtbash(p.text,lv,r,0,ctx);},
 text:pAtbash
});
})(window.TH);
