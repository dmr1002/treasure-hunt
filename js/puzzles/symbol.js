/* puzzle "symbol": כתב סתרים */
(function(TH){
const {shuffle}=TH.util, {AB,norm,isL,letters,wordsOf,SYMS}=TH.data.he, {boxesFor}=TH.pz;

function pSymbol(text,lv,r,df){
 const used=[...new Set(letters(text))];
 let keyL=used.slice();
 if(lv===2){const ne=df==null?4:Math.max(1,Math.round(1+df*7));const extra=shuffle(r,AB.filter(l=>!used.includes(l))).slice(0,ne);keyL=keyL.concat(extra)}
 if(lv>=3)keyL=AB.slice();
 const syms=shuffle(r,SYMS), map={};
 keyL.forEach((l,i)=>map[l]=syms[i]);
 keyL = lv>=3?shuffle(r,keyL):AB.filter(l=>keyL.includes(l));
 const per=Math.ceil(keyL.length/Math.ceil(keyL.length/12));const rows=[];for(let i=0;i<keyL.length;i+=per)rows.push(keyL.slice(i,i+per));
 const key=rows.map(row=>`<tr>${row.map(l=>`<td class="s">${map[l]}</td>`).join('')}</tr><tr>${row.map(l=>`<td>${l}</td>`).join('')}</tr>`).join('');
 const ciph=wordsOf(text).map(w=>`<span class="w">${[...w].filter(isL).map(c=>map[norm(c)]).join('')}</span>`).join('');
 const ins = lv===1?'כל ציור הוא אות! מצאו כל ציור בטבלה וכתבו את האות שמתחתיו.':'הודעה מוצפנת! כל סימן הוא אות. פענחו בעזרת הטבלה:';
 return {html:`<p>${ins}</p><div class="cipher">${ciph}</div><table class="key">${key}</table><div class="boxes">${boxesFor(text)}</div>`};
}

TH.puzzles.register({
 id:"symbol", name:"כתב סתרים", levels:[1,2,3,4], family:"cipher",
 intro:"ההודעה נעולה בשפה סודית של סמלים. למזלכם, הטבלה בידיים שלכם.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return lv===1?n<=12:n<=20;},
 make(p,lv,r,ctx){return pSymbol(p.text,Math.min(lv,3),r,ctx&&ctx.df);},
 text:pSymbol
});
})(window.TH);
