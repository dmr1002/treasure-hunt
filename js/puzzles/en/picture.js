/* English puzzle "picture": a secret picture (level 0, pre-readers) */
(function(TH){
function pPicture0(p){
 return {html:`<div class="pic"><div class="emo">${p.emo}</div><p style="margin:6px 0 0">Where is this in your house? Run and find it. The next note is waiting there!</p></div>`};
}
TH.puzzles.register({
 id:"picture", lang:'en', name:"Secret picture", levels:[0],
 intro:"Someone left you a drawing. It shows you where to go.",
 fits(p,lv,ctx){return TH.pz.measure(p).emoOK;},
 make(p,lv,r,ctx){return pPicture0(p);}
});
})(window.TH);
