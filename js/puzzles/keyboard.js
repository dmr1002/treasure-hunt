/* puzzle "keyboard": שכחו להחליף שפה. The place was typed on a Hebrew keyboard set to English */
(function(TH){
const {esc}=TH.util, {norm,isL,wordsOf}=TH.data.he, {boxesFor}=TH.pz;
const K={'ק':'e','ר':'r','א':'t','ט':'y','ו':'u','פ':'p','ש':'a','ד':'s','ג':'d','כ':'f','ע':'g','י':'h','ח':'j','ל':'k','ז':'z','ס':'x','ב':'c','ה':'v','נ':'b','מ':'n','צ':'m','ת':','};
const KF={'ם':'o','ן':'i','ך':'l','ף':';','ץ':'.'};
const KB=[['/','q'],["'",'w'],['ק','e'],['ר','r'],['א','t'],['ט','y'],['ו','u'],['ן','i'],['ם','o'],['פ','p'],['ש','a'],['ד','s'],['ג','d'],['כ','f'],['ע','g'],['י','h'],['ח','j'],['ל','k'],['ך','l'],['ף',';'],['ז','z'],['ס','x'],['ב','c'],['ה','v'],['נ','b'],['מ','n'],['צ','m'],['ת',','],['ץ','.']];
function pKey(text,lv,r,ctx){
 const enc=wordsOf(text).map(w=>[...w].filter(isL).map(c=>KF[c]||K[norm(c)]));
 const code=`<div class="kcode" dir="ltr">${enc.map(w=>`<span class="kw">${w.map(e=>`<span class="kc">${esc(e)}</span>`).join('')}</span>`).join('')}</div>`;
 const rows=[KB.slice(0,10),KB.slice(10,20),KB.slice(20)];
 const kb=ctx&&ctx.tier>=19?'':`<div class="kbd">${rows.map(rw=>`<div class="kr">${rw.map(([h,e])=>`<span class="kk"><b>${esc(e)}</b><i>${esc(h)}</i></span>`).join('')}</div>`).join('')}</div>`;
 return {html:`<p>מישהו הקליד את המחבוא ושכח להחליף את המקלדת לעברית! מצאו כל אות אנגלית במקלדת, וכתבו בריבוע את האות העברית שעל אותו מקש.</p>${code}${kb}<div class="boxes">${boxesFor(text)}</div>`};
}
TH.puzzles.register({
 id:"keyboard", name:"שכחו להחליף שפה", levels:[3,4], family:"cipher",
 intro:"קרה לכם פעם שהקלדתם ויצא ג'יבריש באנגלית?",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return n<=16&&(!ctx||!ctx.st||ctx.st.subject==null||ctx.st.subject==='none'||ctx.st.subject==='english');},
 make(p,lv,r,ctx){return pKey(p.text,lv,r,ctx);},
 solution:n=>`<b>${esc(n.place.text)}</b>`
});
})(window.TH);
