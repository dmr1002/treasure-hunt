/* puzzle "engspell": missing English letter (lesson mode, subject english). Each Hebrew letter is coded as an English
   letter (A=א … V=ת); the child completes an English word and turns the missing letter into Hebrew. */
(function(TH){
const {pick,esc}=TH.util, {AB,norm,isL,ENAB,enWithLetter,enLevel}=TH.data.he, {encWords,encAns}=TH.pz;

function pEngSpell(p,grade,r){
 const showHe=enLevel(grade)>=2;
 const words=encWords(p).map(w=>[...w].filter(isL).map(c=>{const E=ENAB[AB.indexOf(norm(c))];const o=enWithLetter(E,grade);const x=pick(r,o.length?o:enWithLetter(E,6));
  const en=x[1];const pos=[...en].map((ch,k)=>ch===E.toLowerCase()?k:-1).filter(k=>k>=0);const at=pick(r,pos);
  return `<div class="esp"><span class="hint">${showHe?esc(x[2]):x[3]}</span><span class="w" dir="ltr">${[...en].map((ch,k)=>k===at?'<i></i>':esc(ch)).join('')}</span></div>`}).join('')).join('<div class="wsep"></div>');
 const key=`<table class="abc enab"><tr>${ENAB.map(e=>`<td>${e}</td>`).join('')}</tr><tr class="n">${AB.map(l=>`<td>${l}</td>`).join('')}</tr></table>`;
 return {html:`<p>השלימו את האות החסרה בכל מילה באנגלית. אחר כך מצאו אותה בטבלה, והאות העברית שמתחתיה היא חלק מהמקום:</p><div class="esps">${words}</div>${key}${encAns(p)}`};
}

TH.puzzles.register({
 id:"engspell", name:"האות החסרה", levels:[1,2,3,4], family:"letters", subject:"english", special:true,
 intro:"מישהו מחק אותיות מהמילים באנגלית. השלימו אותן ותגלו את הסוד.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=(lv<=1?5:9);},
 make(p,lv,r,ctx){return pEngSpell(p,(ctx&&ctx.grade)||3,r);}
});
})(window.TH);
