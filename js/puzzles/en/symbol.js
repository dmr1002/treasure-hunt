/* English puzzle "symbol": secret symbols */
(function(TH){
const {shuffle}=TH.util, {boxesFor}=TH.pz;
const E=()=>TH.data.en;
function pSymbol(text,lv,r,df){
 const {AB,norm,isL,letters,wordsOf,SYMS}=E();
 const used=[...new Set(letters(text))];
 let keyL=used.slice();
 if(lv===2){const ne=df==null?4:Math.max(1,Math.round(1+df*7));keyL=keyL.concat(shuffle(r,AB.filter(l=>!used.includes(l))).slice(0,ne))}
 if(lv>=3)keyL=AB.slice();
 const syms=shuffle(r,SYMS),map={};keyL.forEach((l,i)=>map[l]=syms[i]);
 keyL=lv>=3?shuffle(r,keyL):AB.filter(l=>keyL.includes(l));
 const per=Math.ceil(keyL.length/Math.ceil(keyL.length/13));const rows=[];for(let i=0;i<keyL.length;i+=per)rows.push(keyL.slice(i,i+per));
 const key=rows.map(row=>`<tr>${row.map(l=>`<td class="s">${map[l]}</td>`).join('')}</tr><tr>${row.map(l=>`<td>${l}</td>`).join('')}</tr>`).join('');
 const ciph=wordsOf(text).map(w=>`<span class="w">${[...w].filter(isL).map(c=>map[norm(c)]).join('')}</span>`).join('');
 const ins=lv===1?'Every little picture stands for a letter. Find it in the table and write the letter underneath it.':lv>=3?'Each symbol hides one letter. The key is all here, just shuffled. Decode:':'One symbol, one letter. The key is right underneath:';
 return {html:`<p>${ins}</p><div class="cipher">${ciph}</div><table class="key">${key}</table><div class="boxes">${boxesFor(text)}</div>`};
}
TH.puzzles.register({
 id:"symbol", lang:'en', name:"Secret symbols", levels:[1,2,3,4], family:"cipher",
 intro:"A codebook was left beside this note. Somebody forgot it in a hurry.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return lv===1?n<=12:n<=20;},
 make(p,lv,r,ctx){return pSymbol(p.text,Math.min(lv,3),r,ctx&&ctx.df);},
 text:pSymbol
});
})(window.TH);
