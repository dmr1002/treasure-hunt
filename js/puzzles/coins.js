/* puzzle "coins": קופת המטבעות */
(function(TH){
const {AB,GV}=TH.data.he, {encAns,encGroups}=TH.pz;

function pCoins(p){
 const coins=c=>{let v=GV[c],o=[];for(const d of [100,50,10,5,1])while(v>=d){o.push(d);v-=d}return `<span class="coins">${o.map(d=>`<i>${d}</i>`).join('')}</span>`};
 return {html:`<p>קופת המטבעות! חברו את המטבעות בכל ערימה. לכל אות יש ערך (גימטריה). מצאו את האות בטבלה:</p>${encGroups(p,coins,'coinw')}<table class="abc"><tr>${AB.map(l=>`<td>${l}</td>`).join('')}</tr><tr class="n">${AB.map(l=>`<td>${GV[l]}</td>`).join('')}</tr></table>${encAns(p)}`};
}

TH.puzzles.register({
 id:"coins", name:"קופת המטבעות", levels:[3,4], family:"number",
 intro:"מצאתם קופה מלאה מטבעות. כל ערימה היא אות.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=5;},
 make(p,lv,r,ctx){return pCoins(p);}
});
})(window.TH);
