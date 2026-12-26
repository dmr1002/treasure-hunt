/* English puzzle "rhyme": a rhyming riddle written by Claude (only when Claude is on) */
(function(TH){
const {esc}=TH.util;
function pRhyme(p,text){
 const lines=String(text||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
 return {html:`<div class="poem" style="font-size:1.08em">${lines.map(s=>`<p>${esc(s)}</p>`).join('')}</div><div class="boxes" style="margin-top:auto">The answer: <span class="ln" style="width:240px"></span></div>`};
}
TH.puzzles.register({
 id:"rhyme", lang:'en', name:"Rhyming riddle", levels:[1,2,3,4],
 intro:"This time the clue comes as a rhyme.",
 fits(p,lv,ctx){return !!ctx.claude;},
 make(p,lv,r,ctx){return pRhyme(p,ctx.note.riddle);},
 needsClaude:true,
 penalty:6
});
})(window.TH);
