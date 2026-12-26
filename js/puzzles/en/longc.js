/* English puzzle "longc": the long secret message (placed by the engine, never picked) */
(function(TH){
const {pick,shuffle,esc}=TH.util, {LONGT}=TH.pzEn;
function pLong(place,lv,r,who,custom){
 const {AB,norm,isL,SYMS}=TH.data.en;
 let msg=(custom&&custom.trim())?custom.trim():pick(r,LONGT);
 msg=msg.replace(/\{who\}/g,who||'detectives').replace(/\{place\}/g,place);
 if(custom&&custom.trim()&&!custom.includes('{place}'))msg+=' The place: '+place;
 const syms=shuffle(r,SYMS),map={};AB.forEach((l,i)=>map[l]=syms[i]);
 const keyL=lv>=3?shuffle(r,AB):AB.slice();
 const rows=[keyL.slice(0,13),keyL.slice(13)];
 const key=rows.map(row=>`<tr>${row.map(l=>`<td class="s">${map[l]}</td>`).join('')}</tr><tr>${row.map(l=>`<td>${l}</td>`).join('')}</tr>`).join('');
 const words=msg.split(/\s+/).filter(Boolean).map(w=>{const sy=[...w].map(c=>isL(c)?map[norm(c)]:esc(c)).join('');const n=[...w].filter(isL).length;return `<span class="lw"><span class="sy">${sy}</span><span class="wl" style="min-width:${Math.max(1,n)*1.1}em"></span></span>`}).join('');
 return {html:`<p>The longest code of the hunt. Decode every word with the key and write it on the line beneath. Where to go only turns up at the very end.</p><div class="lwrap">${words}</div><table class="key">${key}</table>`,extra:msg};
}
TH.puzzles.register({
 id:"longc", lang:'en', name:"Long secret message", levels:[],
 intro:"This is the most secret message of the whole hunt.",
 fits(p,lv,ctx){return false;},
 make(p,lv,r,ctx){return pLong(p.text,Math.min(lv,3),r,ctx.theme&&ctx.theme.who,ctx.st&&ctx.st.longText);},
 special:true,
 solution:n=>`"${esc(n.puzzle.extra)}" → <b>${esc(n.place.text)}</b>`
});
})(window.TH);
