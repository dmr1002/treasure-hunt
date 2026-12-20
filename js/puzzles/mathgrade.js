/* puzzle "mathgrade": תרגילי כיתה (lesson mode, subject math). Each letter is an exercise at the child's grade. */
(function(TH){
const {esc}=TH.util, {AB,norm,isL,mathEx}=TH.data.he, {abcTable,encWords,encAns}=TH.pz;
const dirOf=s=>/[\u05D0-\u05EA]/.test(s)?'rtl':'ltr';

function pMathGrade(p,grade,r){
 const words=encWords(p);
 const rows=words.map(w=>`<div class="lexw">${[...w].filter(isL).map(c=>{const q=mathEx(AB.indexOf(norm(c))+1,grade,r);return `<div class="lex" dir="${dirOf(q)}"><bdi class="q">${esc(q)}</bdi><span>=</span><span class="a"></span><span class="l"></span></div>`}).join('')}</div>`).join('');
 return {html:`<p>פתרו כל תרגיל. כתבו את התוצאה, ובעזרת הטבלה הפכו אותה לאות:</p><div class="lexs">${rows}</div>${abcTable()}${encAns(p)}`};
}

TH.puzzles.register({
 id:"mathgrade", name:"תרגילי חשבון", levels:[1,2,3,4], family:"number", subject:"math", special:true,
 intro:"המנעול נפתח רק למי שיודע חשבון. קדימה, לתרגילים!",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=(lv<=1?6:10);},
 make(p,lv,r,ctx){return pMathGrade(p,(ctx&&ctx.grade)||3,r);},
 solution:n=>`${TH.pz.encWords(n.place).map(w=>[...w].filter(isL).map(c=>AB.indexOf(norm(c))+1).join(',')).join(' / ')} ← <b>${esc(n.place.text)}</b>`
});
})(window.TH);
