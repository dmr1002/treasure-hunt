/* English puzzle "keyboard": the typist's hands slipped one key to the right on a QWERTY keyboard.
   Letters at the end of a row land on the punctuation key beside them ( P→[  L→;  M→, ). Adults get
   no keyboard picture and are not told which way the hands slipped. */
(function(TH){
const {esc}=TH.util, {boxesFor}=TH.pz;
const ROWS=['QWERTYUIOP[','ASDFGHJKL;','ZXCVBNM,.'];
const K={};ROWS.forEach(row=>{for(let i=0;i<row.length-1;i++)if(/[A-Z]/.test(row[i]))K[row[i]]=row[i+1]});
function pKey(text,lv,r,ctx){
 const {norm,isL,wordsOf}=TH.data.en;
 const enc=wordsOf(text).map(w=>[...w].filter(isL).map(c=>K[norm(c)].toLowerCase()));
 const code=`<div class="kcode" dir="ltr">${enc.map(w=>`<span class="kw">${w.map(e=>`<span class="kc">${esc(e)}</span>`).join('')}</span>`).join('')}</div>`;
 const adult=ctx&&ctx.tier>=19;
 const kb=adult?'':`<div class="kbd" dir="ltr">${ROWS.map(rw=>`<div class="kr">${[...rw].map(e=>`<span class="kk"><b>${esc(e)}</b></span>`).join('')}</div>`).join('')}</div>`;
 const ins=adult?'Someone typed the hiding place without looking, and both hands were sitting one key off. Every letter is a next-door neighbour of the real one. Left or right? Work that out for yourselves.':'Someone typed the hiding place in the dark, with both hands one key too far to the <b>right</b>. For each character, find it on the keyboard and take the key just to its <b>left</b>.';
 return {html:`<p>${ins}</p>${code}${kb}<div class="boxes">${boxesFor(text)}</div>`};
}
TH.puzzles.register({
 id:"keyboard", lang:'en', name:"Slipped fingers", levels:[3,4], family:"cipher",
 intro:"Ever typed with your hands in the wrong place? Somebody did.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return n<=16;},
 make(p,lv,r,ctx){return pKey(p.text,lv,r,ctx);},
 solution:n=>`<b>${esc(n.place.text)}</b>`
});
})(window.TH);
