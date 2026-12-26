/* English puzzle "sound": first sound (level 0). Uses the spoken first sound, so "chair" goes with cheese
   and chicken, never with cat; words whose first sound English spelling hides are left out. */
(function(TH){
const {shuffle}=TH.util, {emoOpts}=TH.pz, {SND,soundKey}=TH.pzEn;
function pSound(p,r){
 const k=soundKey(p.ew);const items=shuffle(r,SND[k].filter(([w])=>w!==p.ew)).slice(0,3);
 const opts=shuffle(r,[p.emo,...emoOpts(p,r,3)]);
 return {html:`<p>Say the name of each picture out loud. Can you hear it? They all start with the same sound!</p><div class="pics">${items.map(([w,e])=>`<span class="emo">${e}</span>`).join('')}</div><p>Which thing in the house starts with that sound too? Circle it, then run there!</p><div class="pics opts">${opts.map(e=>`<span class="emo opt">${e}</span>`).join('')}</div>`,extra:`the sound "${k.toLowerCase()}" (${items.map(i=>i[0]).join(', ')})`};
}
TH.puzzles.register({
 id:"sound", lang:'en', name:"First sound", levels:[0],
 intro:"Listen closely. The sound is the clue!",
 fits(p,lv,ctx){if(!TH.pz.measure(p).emoOK||!p.ew)return false;const k=soundKey(p.ew);return !!k&&!!SND[k]&&SND[k].filter(([w])=>w!==p.ew).length>=2;},
 make(p,lv,r,ctx){return pSound(p,r);}
});
})(window.TH);
