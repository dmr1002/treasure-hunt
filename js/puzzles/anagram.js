/* puzzle "anagram": אותיות מבולבלות */
(function(TH){
const {shuffle}=TH.util, {kwBoxes,kwL}=TH.pz;

function pAnagram(p,r){
 const kl=kwL(p);let s;for(let t=0;t<20;t++){s=shuffle(r,kl);if(s.join('')!==kl.join(''))break}
 return {html:`<p>האותיות של המקום הבא התבלבלו! סדרו אותן מחדש ותגלו מה זה.</p><div class="tiles">${s.map(l=>`<span>${l}</span>`).join('')}</div>${kwBoxes(p)}`};
}

TH.puzzles.register({
 id:"anagram", name:"אותיות מבולבלות", levels:[2,3,4], family:"letters",
 intro:"מישהו ערבב את האותיות!",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k>=3&&k<=6;},
 make(p,lv,r,ctx){if(ctx&&ctx.tier>=15){const L=[...p.text].filter(TH.data.he.isL).map(TH.data.he.norm);if(L.length>=7&&L.length<=20){let s;for(let t=0;t<20;t++){s=shuffle(r,L);if(s.join('')!==L.join(''))break}
  return {html:`<p>כל האותיות של המחבוא הבא התערבבו, בלי רווחים. סדרו אותן למשפט:</p><div class="tiles">${s.map(l=>`<span>${l}</span>`).join('')}</div><div class="boxes">${TH.pz.boxesFor(p.text)}</div>`}}}return pAnagram(p,r);},
 noNikud:true
});
})(window.TH);
