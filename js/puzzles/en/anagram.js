/* English puzzle "anagram": jumbled letters */
(function(TH){
const {shuffle}=TH.util, {kwBoxes,kwL,boxesFor}=TH.pz;
const mix=(r,L)=>{let s;for(let t=0;t<20;t++){s=shuffle(r,L);if(s.join('')!==L.join(''))break}return s};
function pAnagram(p,r){
 const s=mix(r,kwL(p));
 return {html:`<p>The letters of the next hiding place got jumbled up. Put them back in order and you'll know where to look.</p><div class="tiles">${s.map(l=>`<span>${l}</span>`).join('')}</div>${kwBoxes(p)}`};
}
TH.puzzles.register({
 id:"anagram", lang:'en', name:"Jumbled letters", levels:[2,3,4], family:"letters",
 intro:"",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k>=3&&k<=6;},
 make(p,lv,r,ctx){
  if(ctx&&ctx.tier>=15){const L=TH.data.en.letters(p.text);if(L.length>=7&&L.length<=20){const s=mix(r,L);
   return {html:`<p>This is the whole hiding place, with the letters jumbled and the spaces taken out. Put it back together:</p><div class="tiles">${s.map(l=>`<span>${l}</span>`).join('')}</div><div class="boxes">${boxesFor(p.text)}</div>`}}}
  return pAnagram(p,r);},
 noNikud:true
});
})(window.TH);
