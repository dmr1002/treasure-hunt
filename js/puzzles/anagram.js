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
 make(p,lv,r,ctx){return pAnagram(p,r);},
 noNikud:true
});
})(window.TH);
