/* English puzzle "move": a movement mission (level 0) */
(function(TH){
const {shuffle,esc}=TH.util, {dots}=TH.pz, {MOVES,words}=TH.pzEn;
function pMove(p,r){
 const ms=shuffle(r,MOVES).slice(0,2).map(m=>[...m,2+Math.floor(r()*3)]);
 return {html:`<p>Treasure hunters need strong legs. Warm up first:</p><div class="moves">${ms.map(([e,t,n])=>`<div class="mv"><span class="emo">${e}</span><span>${t}, ${words[n]} times</span><span class="dots">${dots(n)}</span></div>`).join('')}</div>${p.emo?`<p>All done? Now run to:</p><div class="pic sm"><div class="emo">${p.emo}</div></div>`:`<p>All done? A grown-up turns this note over and tells you where to run:</p><p class="flip">${esc(p.text)}</p>`}`};
}
TH.puzzles.register({
 id:"move", lang:'en', name:"Move it!", levels:[0],
 intro:"",
 fits(p,lv,ctx){return true;},
 make(p,lv,r,ctx){return pMove(p,r);}
});
})(window.TH);
