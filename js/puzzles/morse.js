/* puzzle "morse": צופן מורס */
(function(TH){
const {AB,MORSE}=TH.data.he, {encAns,encGroups}=TH.pz;

function pMorse(p){
 const code=c=>MORSE[c].replace(/\./g,'•').replace(/-/g,'—');
 const key=AB.map(l=>`<span><b>${l}</b> <i dir="ltr">${code(l)}</i></span>`).join('');
 return {html:`<p>הודעה בצופן מורס! כל קבוצה של נקודות וקווים היא אות. (אפשר גם לשדר אותה עם פנס!)</p><div class="mkey">${key}</div>${encGroups(p,c=>`<span class="mc" dir="ltr">${code(c)}</span>`,'mcs')}${encAns(p)}`};
}

TH.puzzles.register({
 id:"morse", name:"צופן מורס", levels:[3,4], family:"cipher",
 intro:"מישהו שידר הודעה בנקודות וקווים.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=8;},
 make(p,lv,r,ctx){return pMorse(p);}
});
})(window.TH);
