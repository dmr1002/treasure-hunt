/* puzzle "grid": צופן הלוח. Each letter is a pair of numbers: row, then column, in a 5x5 letter grid */
(function(TH){
const {esc}=TH.util, {AB,norm,isL}=TH.data.he, {encWords,encAns}=TH.pz;
const G=AB.concat(['','','']);
function pGrid(p,lv,r){
 const pos=c=>{const i=G.indexOf(norm(c)),a=Math.floor(i/5)+1,b=i%5+1;return lv>=4?`${'●'.repeat(a)} ${'●'.repeat(b)}`:`${a}${b}`};
 const code=lv>=4?encWords(p).map(w=>`<span class="kn-w">${[...w].filter(isL).map(c=>`<span class="kn">${pos(c)}</span>`).join('')}</span>`).join(''):esc(encWords(p).map(w=>[...w].filter(isL).map(pos).join(' · ')).join('  /  '));
 const txt=lv>=4?'כל אות היא שתי קבוצות דפיקות: מספר הדפיקות הראשון הוא השורה, השני הוא הטור. מצאו כל אות בלוח:':'כל אות כתובה בשני מספרים: הראשון הוא השורה, השני הוא הטור. מצאו כל אות בלוח:';
 const tbl=`<table class="key gridkey"><tr><th></th>${[1,2,3,4,5].map(c=>`<th>${c}</th>`).join('')}</tr>${[0,1,2,3,4].map(rw=>`<tr><th>${rw+1}</th>${[0,1,2,3,4].map(c=>`<td>${G[rw*5+c]}</td>`).join('')}</tr>`).join('')}</table>`;
 return {html:`<p>${txt}</p><div class="scramble${lv>=4?' knocks':''}" dir="rtl">${code}</div>${tbl}${encAns(p)}`};
}
TH.puzzles.register({
 id:"grid", name:"צופן הלוח", levels:[3,4], family:"cipher",
 intro:"מרגלים השתמשו בלוח כזה כדי להעביר הודעות בדפיקות על הקיר.",
 fits(p,lv,ctx){const {n,k}=TH.pz.measure(p);return (p.kw?k:n)<=(lv>=4?7:10);},
 make(p,lv,r,ctx){return pGrid(p,lv,r);},
 solution:TH.pz.solKeyword
});
})(window.TH);
