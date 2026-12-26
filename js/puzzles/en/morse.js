/* English puzzle "morse": international Morse code */
(function(TH){
const {encAns,encGroups}=TH.pz;
function pMorse(p){
 const {AB,MORSE}=TH.data.en;
 const code=c=>MORSE[c].replace(/\./g,'•').replace(/-/g,'—');
 const key=AB.map(l=>`<span><b>${l}</b> <i dir="ltr">${code(l)}</i></span>`).join('');
 return {html:`<p>This is Morse code, the language of telegraphs and ships at sea. Each little group of dots and dashes is one letter. (Got a torch? You can flash it back.)</p><div class="mkey">${key}</div>${encGroups(p,c=>`<span class="mc" dir="ltr">${code(c)}</span>`,'mcs')}${encAns(p)}`};
}
TH.puzzles.register({
 id:"morse", lang:'en', name:"Morse code", levels:[3,4], family:"cipher",
 intro:"A faint tapping, then silence. Someone was sending a message.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=8;},
 make(p,lv,r,ctx){return pMorse(p);}
});
})(window.TH);
