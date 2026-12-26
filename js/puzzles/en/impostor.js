/* English puzzle "impostor": one letter sneaked into the message */
(function(TH){
const {pick,esc}=TH.util, {boxesFor}=TH.pz;
function pImpostor(text,lv,r,df){
 const {isL,letters,wordsOf}=TH.data.en;
 const used=new Set(letters(text));
 const imp=pick(r,['Z','X','Q','J','K','V','W','F'].filter(l=>!used.has(l)))||'Q';
 const p=(lv>=3?.6:.4)*(df==null?1:df<.3?.7:df>.7?1.3:1);
 const ws=wordsOf(text).map(w=>{let o='';for(const c of w){if(isL(c)&&r()<p)o+=imp;o+=c.toUpperCase()}if(r()<p)o+=imp;return o});
 return {html:`<p>The letter <b>${imp}</b> has crept into this message to muddle everyone.<br>Cross out every <b>${imp}</b> and see what's left:</p><div class="scramble">${ws.map(w=>`<span>${esc(w)}</span>`).join(' ')}</div><div class="boxes">${boxesFor(text)}</div>`,extra:`cross out every ${imp}`};
}
TH.puzzles.register({
 id:"impostor", lang:'en', name:"Impostor letter", levels:[2,3], family:"letters",
 intro:"Read this one carefully. Something doesn't belong.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return n<=18;},
 make(p,lv,r,ctx){return pImpostor(p.text,Math.min(lv,3),r,ctx&&ctx.df);},
 hardRead:true, noNikud:true
});
})(window.TH);
