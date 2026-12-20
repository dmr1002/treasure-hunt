/* puzzle "rhyme": חידה מחורזת */
(function(TH){
const {esc}=TH.util;

function pRhyme(p,text){
 const lines=text.split(/\n+/).map(s=>s.trim()).filter(Boolean);
 return {html:`<div class="poem" style="font-size:1.08em">${lines.map(s=>`<p>${esc(s)}</p>`).join('')}</div><div class="boxes" style="margin-top:auto">התשובה: <span class="ln" style="width:240px"></span></div>`};
}

TH.puzzles.register({
 id:"rhyme", name:"חידה מחורזת", levels:[1,2,3,4],
 intro:"הפעם הרמז מגיע בשיר מחורז.",
 fits(p,lv,ctx){return !!ctx.claude;},
 make(p,lv,r,ctx){return pRhyme(p,ctx.note.riddle);},
 needsClaude:true,
 penalty:6
});
})(window.TH);
