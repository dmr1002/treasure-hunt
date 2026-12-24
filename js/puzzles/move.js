/* puzzle "move": משימת תנועה */
(function(TH){
const {shuffle}=TH.util, {MOVES}=TH.data.he, {dots}=TH.pz;

function pMove(p,r){
 const ms=shuffle(r,MOVES).slice(0,2).map(m=>[...m,2+Math.floor(r()*3)]);
 return {html:`<p>לפני שממשיכים, מתאמנים כמו גיבורים:</p><div class="moves">${ms.map(([e,t,n])=>`<div class="mv"><span class="emo">${e}</span><span>${t}, ${n} פעמים</span><span class="dots">${dots(n)}</span></div>`).join('')}</div>${p.emo?`<p>ועכשיו רוצו אל:</p><div class="pic sm"><div class="emo">${p.emo}</div></div>`:`<p>סיימתם? מבוגר הופך את הפתק וקורא לכם לאן לרוץ:</p><p class="flip">${TH.util.esc(p.text)}</p>`}`};
}

TH.puzzles.register({
 id:"move", name:"משימת תנועה", levels:[0],
 intro:"",
 fits(p,lv,ctx){return true;},
 make(p,lv,r,ctx){return pMove(p,r);}
});
})(window.TH);
