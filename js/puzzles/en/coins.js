/* English puzzle "coins": a money box. Each pile adds up to a letter's place in the alphabet.
   From 13 the A=1 table is left out: by then counting the alphabet is part of the job. */
(function(TH){
const {shuffle}=TH.util, {encAns,encGroups,abcTable}=TH.pz;
function pCoins(p,r,ctx){
 const {GV}=TH.data.en;
 const coins=c=>{let v=GV[c],o=[];for(const d of [20,10,5,2,1])while(v>=d){o.push(d);v-=d}return `<span class="coins">${shuffle(r,o).map(d=>`<i>${d}</i>`).join('')}</span>`};
 const t=ctx&&ctx.tier||0;
 return {html:`<p>The coins have been sorted into little piles. Add up each pile. The total is a letter's place in the alphabet${t>=13?' (A is 1, Z is 26; the rest is up to you).':', so 1 is A, 2 is B, and so on:'}</p>${encGroups(p,coins,'coinw')}${t>=13?'':abcTable()}${encAns(p)}`};
}
TH.puzzles.register({
 id:"coins", lang:'en', name:"Money box", levels:[3,4], family:"number",
 intro:"The money box is empty, but the coins haven't gone far.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=5;},
 make(p,lv,r,ctx){return pCoins(p,r,ctx);}
});
})(window.TH);
