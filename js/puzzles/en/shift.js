/* English puzzle "shift": a Caesar shift */
(function(TH){
const {esc}=TH.util, {boxesFor}=TH.pz, {words}=TH.pzEn;
function pShift(text,k=1){
 const {AB,norm,isL,wordsOf}=TH.data.en;
 const sh=c=>AB[(AB.indexOf(norm(c))+k)%26];
 const enc=wordsOf(text).map(w=>[...w].filter(isL).map(sh).join('')).join('  ');
 const steps=k===1?'one step':`${words[k]} steps`;
 return {html:`<p>Every letter in this message has moved <b>${steps}</b> forward in the alphabet (and after Z it goes round to A again). Walk each one back ${steps} to read it:</p><div class="scramble">${esc(enc)}</div><div class="strip">${AB.map(l=>`<span>${l}</span>`).join('')}</div><div class="boxes">${boxesFor(text)}</div>`,extra:`shift by ${k}`};
}
TH.puzzles.register({
 id:"shift", lang:'en', name:"Shifted letters", levels:[3,4], family:"cipher",
 intro:"Every letter in this message has wandered off. Send them home.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return n<=18;},
 make(p,lv,r,ctx){const df=ctx&&ctx.df;let k=lv>=4?2+Math.floor(r()*2):1;if(df!=null&&df>.7&&k<3)k++;if(df!=null&&df>1.1)k++;if(df!=null&&df>1.4)k++;return pShift(p.text,k);},
 hardRead:true, noNikud:true
});
})(window.TH);
