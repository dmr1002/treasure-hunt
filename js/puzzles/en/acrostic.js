/* English puzzle "acrostic": the first letters of the lines spell the keyword */
(function(TH){
const {esc}=TH.util, {kwBoxes}=TH.pz, {ACR}=TH.pzEn;
const norm=c=>String(c).toUpperCase();
function pAcrostic(p,r,ctx){
 const used={};
 const lines=[...p.kw].map(c=>{const l=norm(c);const k=(used[l]=(used[l]??Math.floor(r()*2))+1)%2;return ACR[l][k]});
 lines[lines.length-1]=lines[lines.length-1].replace(/,$/,'.');
 const t=ctx&&ctx.tier||0;
 const lead=t<12?'<p>Read the poem slowly. Then read it again, looking only at the very start of each line.</p>':'';
 return {html:`${lead}<div class="poem">${lines.map(s=>`<p>${esc(s)}</p>`).join('')}</div>${kwBoxes(p)}`};
}
TH.puzzles.register({
 id:"acrostic", lang:'en', name:"Secret poem", levels:[2,3,4],
 intro:"Who leaves a poem lying around in the middle of a treasure hunt?",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k>=3&&k<=6;},
 make(p,lv,r,ctx){return pAcrostic(p,r,ctx);},
 solution:n=>`First letters: <b>${esc(n.place.kw)}</b> → ${esc(n.place.text)}`
});
})(window.TH);
