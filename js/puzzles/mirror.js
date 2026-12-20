/* puzzle "mirror": כתב ראי */
(function(TH){
const {esc}=TH.util;

function pMirror(text,lv){
 const lines=[text,'שם מחכה הפתק הבא'];
 const ins = lv===1?'ההודעה כתובה הפוך! קחו מראה, שימו אותה ליד הדף וקראו.':'ההודעה הזאת כתובה הפוך. איך קוראים אותה?';
 return {html:`<p>${ins}</p><canvas class="mirror" data-mirror="${esc(JSON.stringify(lines))}" width="1200" height="300"></canvas>`,mirror:true};
}

TH.puzzles.register({
 id:"mirror", name:"כתב ראי", levels:[1,2,3,4],
 intro:"מישהו כתב את ההודעה הפוך, כדי שאף אחד לא יבין. אבל אתם מכירים את הטריק.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return lv===1?n<=16:n<=26;},
 make(p,lv,r,ctx){return pMirror(p.text,lv);},
 text:pMirror,
 hardRead:true,
 tip:"לפתקי כתב ראי כדאי שתהיה מראה בהישג יד (או להחזיק את הדף מול חלון)."
});
})(window.TH);
