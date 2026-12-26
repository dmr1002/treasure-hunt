/* puzzle "longc": כתב סתרים ארוך */
(function(TH){
const {pick,shuffle,esc}=TH.util, {AB,norm,isL,SYMS,LONGT}=TH.data.he;

function pLong(place,lv,r,who,custom){
 let msg=(custom&&custom.trim())?custom.trim():pick(r,LONGT);
 msg=msg.replace(/\{מי\}/g,who).replace(/\{מקום\}/g,place);
 if(custom&&custom.trim()&&!custom.includes('{מקום}'))msg+=' המקום: '+place;
 const syms=shuffle(r,SYMS),map={};AB.forEach((l,i)=>map[l]=syms[i]);
 const keyL=lv>=3?shuffle(r,AB):AB.slice();
 const rows=[keyL.slice(0,11),keyL.slice(11)];
 const key=rows.map(row=>`<tr>${row.map(l=>`<td class="s">${map[l]}</td>`).join('')}</tr><tr>${row.map(l=>`<td>${l}</td>`).join('')}</tr>`).join('');
 const words=msg.split(/\s+/).filter(Boolean).map(w=>{const sy=[...w].map(c=>isL(c)?map[norm(c)]:esc(c)).join('');const n=[...w].filter(isL).length;return `<span class="lw"><span class="sy">${sy}</span><span class="wl" style="min-width:${Math.max(1,n)*1.1}em"></span></span>`}).join('');
 return {html:`<p>הודעה סודית ארוכה! פענחו את כולה בעזרת הטבלה, וכתבו כל מילה על הקו שמתחתיה. רק בסוף תגלו לאן ללכת.</p><div class="lwrap">${words}</div><table class="key">${key}</table>`,extra:msg};
}

TH.puzzles.register({
 id:"longc", name:"כתב סתרים ארוך", levels:[],
 intro:"זו ההודעה הכי סודית במסע.",
 fits(p,lv,ctx){return false;},
 make(p,lv,r,ctx){return pLong(p.text,Math.min(lv,3),r,ctx.theme.who,ctx.st.longText);},
 special:true,
 solution:n=>`"${esc(n.puzzle.extra)}" ${TH.t('sol.arrow')} <b>${esc(n.place.text)}</b>`
});
})(window.TH);
