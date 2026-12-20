/* puzzle "acrostic": שיר סודי */
(function(TH){
const {esc}=TH.util, {norm,ACR}=TH.data.he, {kwBoxes}=TH.pz;

function pAcrostic(p,r){
 const used={};
 const lines=[...p.kw].map(c=>{const l=norm(c);const k=(used[l]=(used[l]??Math.floor(r()*2))+1)%2;return ACR[l][k]});
 lines[lines.length-1]=lines[lines.length-1].replace(/,$/,'!');
 return {html:`<div class="poem">${lines.map(s=>`<p>${esc(s)}</p>`).join('')}</div>${kwBoxes(p)}`};
}

TH.puzzles.register({
 id:"acrostic", name:"שיר סודי", levels:[2,3,4],
 intro:"המקום הבא מתחבא בתוך שיר.",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k>=3&&k<=6;},
 make(p,lv,r,ctx){return pAcrostic(p,r);},
 solution:n=>`ראשי השורות: <b>${esc(n.place.kw)}</b> ← ${esc(n.place.text)}`
});
})(window.TH);
