/* puzzle "shadow": של מי הצל? */
(function(TH){
const {esc}=TH.util;

function pShadow(p){
 return {html:`<p>נשאר כאן רק צל. של מה הצל הזה? מצאו את הדבר הזה בבית ורוצו לשם!</p><div class="shadow"><canvas data-shadow="${esc(p.emo)}" width="360" height="360" style="width:190px;height:190px"></canvas></div>`};
}

TH.puzzles.register({
 id:"shadow", name:"של מי הצל?", levels:[0],
 intro:"נשאר כאן רק צל...",
 fits(p,lv,ctx){const {emoOK}=TH.pz.measure(p);return emoOK;},
 make(p,lv,r,ctx){return pShadow(p);}
});
})(window.TH);
