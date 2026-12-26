/* English puzzle "shadow": whose shadow is it? (level 0) */
(function(TH){
const {esc}=TH.util;
function pShadow(p){
 return {html:`<p>What made this shadow? Find that thing in your house and run to it!</p><div class="shadow"><canvas data-shadow="${esc(p.emo)}" width="360" height="360" style="width:190px;height:190px"></canvas></div>`};
}
TH.puzzles.register({
 id:"shadow", lang:'en', name:"Whose shadow?", levels:[0],
 intro:"Something was here a moment ago. Only its shadow stayed behind.",
 fits(p,lv,ctx){return TH.pz.measure(p).emoOK;},
 make(p,lv,r,ctx){return pShadow(p);}
});
})(window.TH);
