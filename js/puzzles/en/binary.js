/* English puzzle "binary": a row of lamps worth 16, 8, 4, 2, 1 */
(function(TH){
const {abcTable,encAns,encGroups}=TH.pz;
function pBinary(p){
 const {AB}=TH.data.en;
 const lamp=c=>{const n=AB.indexOf(c)+1;return `<span class="lamps" dir="ltr">${[16,8,4,2,1].map(v=>`<i class="${n&v?'on':''}">${n&v?'☀':'○'}</i>`).join('')}</span>`};
 return {html:`<p>Five lamps, five values: the one on the far left is worth 16, then 8, 4, 2, and the one on the far right is worth 1. Add up the lamps that are lit ☀, and look the total up in the table.</p>${encGroups(p,lamp,'bins')}${abcTable()}${encAns(p)}`};
}
TH.puzzles.register({
 id:"binary", lang:'en', name:"Lamp panel", levels:[4], family:"number",
 intro:"The lamp panel is blinking, and every lamp counts.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=5;},
 make(p,lv,r,ctx){return pBinary(p);}
});
})(window.TH);
