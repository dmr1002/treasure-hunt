/* puzzle "sound": צליל ראשון */
(function(TH){
const {shuffle}=TH.util, {norm,SND}=TH.data.he, {emoOpts}=TH.pz;

function pSound(p,r){
 const l=norm(p.ew[0]);const items=shuffle(r,SND[l].filter(([w])=>w!==p.ew)).slice(0,3);
 const opts=shuffle(r,[p.emo,...emoOpts(p,r,3)]);
 return {html:`<p>אמרו בקול את השמות של התמונות. כולן מתחילות באותו צליל!</p><div class="pics">${items.map(([w,e])=>`<span class="emo">${e}</span>`).join('')}</div><p>איזה דבר בבית מתחיל באותו צליל? סמנו אותו בעיגול ורוצו לשם!</p><div class="pics opts">${opts.map(e=>`<span class="emo opt">${e}</span>`).join('')}</div>`,extra:`הצליל ${l} (${items.map(i=>i[0]).join(', ')})`};
}

TH.puzzles.register({
 id:"sound", name:"צליל ראשון", levels:[0],
 intro:"הצליל הוא הרמז!",
 fits(p,lv,ctx){const {emoOK}=TH.pz.measure(p);return emoOK&&!!p.ew&&!!SND[norm(p.ew[0])]&&SND[norm(p.ew[0])].filter(([w])=>w!==p.ew).length>=2;},
 make(p,lv,r,ctx){return pSound(p,r);}
});
})(window.TH);
