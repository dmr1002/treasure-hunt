/* puzzle "picture": תמונה סודית */
(function(TH){

function pPicture0(p){
 return {html:`<div class="pic"><div class="emo">${p.emo}</div><p style="margin:6px 0 0">איפה זה בבית? רוצו לשם ותמצאו את הפתק הבא!</p></div>`};
}

TH.puzzles.register({
 id:"picture", name:"תמונה סודית", levels:[0],
 intro:"מישהו השאיר לכם ציור. הוא מראה לאן ללכת.",
 fits(p,lv,ctx){const {emoOK}=TH.pz.measure(p);return emoOK;},
 make(p,lv,r,ctx){return pPicture0(p);}
});
})(window.TH);
