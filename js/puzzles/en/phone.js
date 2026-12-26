/* English puzzle "phone": old mobile keypad (multi-tap) */
(function(TH){
const {encAns,encGroups}=TH.pz;
function pPhone(p){
 const PHONE=TH.data.en.PHONE;
 const code=c=>{for(const [d,s] of Object.entries(PHONE)){const i=s.indexOf(c);if(i>=0)return d.repeat(i+1)}return '?'};
 const pad=[[1,2,3],[4,5,6],[7,8,9]].map(row=>`<tr>${row.map(d=>`<td><b>${d}</b><small>${PHONE[d]?[...PHONE[d]].join(' '):''}</small></td>`).join('')}</tr>`).join('');
 return {html:`<p>On old phones with buttons, you typed a letter by tapping the same key again and again: 2 once for A, twice for B, three times for C. Each group of digits below is one letter.</p><div class="phwrap"><table class="pad">${pad}</table>${encGroups(p,c=>`<span class="ph" dir="ltr">${code(c)}</span>`,'ph')}</div>${encAns(p)}`};
}
TH.puzzles.register({
 id:"phone", lang:'en', name:"Phone keypad code", levels:[3,4], family:"cipher",
 intro:"You've found an ancient phone with a very strange message on it.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=8;},
 make(p,lv,r,ctx){return pPhone(p);}
});
})(window.TH);
