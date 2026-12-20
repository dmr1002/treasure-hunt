/* puzzle "wordsearch": תפזורת */
(function(TH){
const {shuffle}=TH.util, {letters,WS_W}=TH.data.he, {encAns}=TH.pz;

function pWordsearch(p,r){
 const k=letters(p.kw||p.text).length;const words=WS_W.filter(w=>!(p.kw&&w===p.kw));
 for(let t=0;t<300;t++){
  const W=5+Math.floor(r()*2),H=4+Math.floor(r()*3);const F=W*H-k;if(F<8)continue;
  let pool=shuffle(r,words),sel=[],s=0;for(const w of pool){const n=[...w].length;if(s+n<=F){sel.push(w);s+=n}if(s===F)break}
  if(s!==F||sel.length>7)continue;
  const g=Array(W*H).fill(null);let ok=true;
  for(const w of sel.sort((a,b)=>b.length-a.length)){const ch=[...w];let placed=false;
   for(let a=0;a<60&&!placed;a++){const v=r()<.4,x=Math.floor(r()*W),y=Math.floor(r()*H);const cs=ch.map((c,j)=>v?(y+j)*W+x:y*W+x+j);
    if(v?y+ch.length>H:x+ch.length>W)continue;if(cs.some(c=>g[c]))continue;cs.forEach((c,j)=>g[c]=ch[j]);placed=true}
   if(!placed){ok=false;break}}
  if(!ok)continue;
  const kl=letters(p.kw||p.text);let j=0;for(let i=0;i<W*H;i++)if(!g[i])g[i]=kl[j++];
  const tbl=`<table class="wsg">${[...Array(H).keys()].map(y=>`<tr>${[...Array(W).keys()].map(x=>`<td>${g[y*W+x]}</td>`).join('')}</tr>`).join('')}</table>`;
  return {html:`<p>תפזורת! מחקו את כל המילים (לרוחב מימין לשמאל, או לאורך מלמעלה למטה). האותיות שנשארות, לפי הסדר, הן הסוד.</p><div class="wswrap">${tbl}<div class="wsl">${sel.map(w=>`<span>${w}</span>`).join('')}</div></div>${encAns(p)}`,extra:'מוחקים: '+sel.join(', ')};
 }
 return TH.puzzles.get('atbash').text(p.text);
}

TH.puzzles.register({
 id:"wordsearch", name:"תפזורת", levels:[3,4], family:"grid",
 intro:"בין המילים מסתתר סוד.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=8;},
 make(p,lv,r,ctx){return pWordsearch(p,r);}
});
})(window.TH);
