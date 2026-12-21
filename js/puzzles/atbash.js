/* puzzle "atbash": צופן אתב"ש */
(function(TH){
const {esc}=TH.util, {AB,norm,isL,wordsOf}=TH.data.he, {boxesFor}=TH.pz;

function pAtbash(text){
 const m=c=>AB[21-AB.indexOf(norm(c))];
 const enc=wordsOf(text).map(w=>[...w].filter(isL).map(m).join('')).join('  ');
 const half=AB.slice(0,11);
 return {html:`<p>צופן אתב"ש: האות הראשונה מתחלפת באחרונה, השנייה בלפני האחרונה, וכך הלאה. פענחו:</p><div class="scramble">${esc(enc)}</div><table class="key"><tr>${half.map(l=>`<td>${l}</td>`).join('')}</tr><tr>${half.map(l=>`<td>${AB[21-AB.indexOf(l)]}</td>`).join('')}</tr></table><div class="boxes">${boxesFor(text)}</div>`,extra:text};
}

TH.puzzles.register({
 id:"atbash", name:"צופן אתב\"ש", levels:[4], family:"cipher",
 intro:"זה צופן עתיק מאוד, וכבר השתמשו בו בתנ\"ך!",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return n<=18;},
 make(p,lv,r,ctx){return pAtbash(p.text);},
 text:pAtbash
});
})(window.TH);
