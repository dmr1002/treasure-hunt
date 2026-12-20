/* puzzle "maze": מבוך */
(function(TH){
const {esc}=TH.util;

function pMaze(p,lv,r){
 return {html:`<p>${lv===0?'עזרו לי להגיע לסוף המבוך! בסוף מחכה המקום של הפתק הבא.':'עברו את המבוך עם העיפרון. בסוף תגלו לאן ללכת!'}</p><div class="maze-wrap"><div class="st"><span class="emo">🙂</span>התחלה</div><canvas data-maze="${lv}" data-ms="${r?Math.floor(r()*1e9):0}" width="760" height="760" style="width:230px;height:230px"></canvas><div class="en"><span class="emo">${p.emo||'⭐'}</span>${esc(p.text)}</div></div>`,maze:true};
}

TH.puzzles.register({
 id:"maze", name:"מבוך", levels:[0,1],
 intro:"מבוך עומד בדרך. מצאו את השביל!",
 fits(p,lv,ctx){return true;},
 make(p,lv,r,ctx){return pMaze(p,lv,r);}
});
})(window.TH);
