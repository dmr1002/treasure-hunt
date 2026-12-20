/* puzzle "binary": לוח נורות */
(function(TH){
const {AB}=TH.data.he, {abcTable,encAns,encGroups}=TH.pz;

function pBinary(p){
 const lamp=c=>{const n=AB.indexOf(c)+1;return `<span class="lamps" dir="ltr">${[16,8,4,2,1].map(v=>`<i class="${n&v?'on':''}">${n&v?'☀':'○'}</i>`).join('')}</span>`};
 return {html:`<p>לוח נורות! לכל נורה יש ערך: הנורה השמאלית שווה 16, ואחריה 8, 4, 2, והימנית שווה 1. חברו את הערכים של הנורות הדולקות ☀, ומצאו את האות בטבלה.</p>${encGroups(p,lamp,'bins')}${abcTable()}${encAns(p)}`};
}

TH.puzzles.register({
 id:"binary", name:"לוח נורות", levels:[4], family:"number",
 intro:"לוח הנורות מהבהב, וכל נורה סופרת.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=5;},
 make(p,lv,r,ctx){return pBinary(p);}
});
})(window.TH);
