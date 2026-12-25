/* puzzle "shift": אותיות זזות */
(function(TH){
const {esc}=TH.util, {AB,norm,isL,wordsOf}=TH.data.he, {boxesFor}=TH.pz;

function pShift(text,k=1){
 const sh=c=>AB[(AB.indexOf(norm(c))+k)%22];
 const enc=wordsOf(text).map(w=>[...w].filter(isL).map(sh).join('')).join('  ');
 const kw=k===1?'צעד אחד':k===2?'שני צעדים':'שלושה צעדים';
 return {html:`<p>כל אות בהודעה זזה <b>${kw}</b> קדימה באלף-בית. כתבו במקום כל אות את האות ש${k===1?'לפניה':`נמצאת ${kw} לפניה`}:</p><div class="scramble">${esc(enc)}</div><div class="strip">${AB.map(l=>`<span>${l}</span>`).join('')}</div><div class="boxes">${boxesFor(text)}</div>`,extra:`הזזה ב-${k}`};
}

TH.puzzles.register({
 id:"shift", name:"אותיות זזות", levels:[3,4], family:"cipher",
 intro:"כל האותיות בהודעה זזו ממקומן. החזירו אותן הביתה.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return n<=18;},
 make(p,lv,r,ctx){const df=ctx&&ctx.df;let k=lv>=4?2+Math.floor(r()*2):1;if(df!=null&&df>.7&&k<3)k++;if(df!=null&&df>1.1)k++;if(df!=null&&df>1.4)k++;return pShift(p.text,k);},
 hardRead:true,
 noNikud:true
});
})(window.TH);
