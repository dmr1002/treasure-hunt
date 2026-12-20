/* puzzle "phone": צופן טלפון */
(function(TH){
const {PHONE}=TH.data.he, {encAns,encGroups}=TH.pz;

function pPhone(p){
 const code=c=>{for(const [d,s] of Object.entries(PHONE)){const i=s.indexOf(c);if(i>=0)return d.repeat(i+1)}return '?'};
 const pad=[[1,2,3],[4,5,6],[7,8,9]].map(row=>`<tr>${row.map(d=>`<td><b>${d}</b><small>${PHONE[d]?[...PHONE[d]].join(' '):''}</small></td>`).join('')}</tr>`).join('');
 return {html:`<p>הודעה בקוד של טלפון ישן! כל קבוצת ספרות היא אות: מקש 3 פעם אחת = א, פעמיים = ב, שלוש פעמים = ג.</p><div class="phwrap"><table class="pad">${pad}</table>${encGroups(p,c=>`<span class="ph" dir="ltr">${code(c)}</span>`,'ph')}</div>${encAns(p)}`};
}

TH.puzzles.register({
 id:"phone", name:"צופן טלפון", levels:[3,4], family:"cipher",
 intro:"מצאתם טלפון עתיק עם הודעה מוזרה.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=8;},
 make(p,lv,r,ctx){return pPhone(p);}
});
})(window.TH);
