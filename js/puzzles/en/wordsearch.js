/* English puzzle "wordsearch": cross out the words; the leftover letters are the secret */
(function(TH){
const {shuffle}=TH.util, {encAns}=TH.pz, {WS_W}=TH.pzEn;
function pWordsearch(p,r){
 const {letters}=TH.data.en;
 const kl=letters(p.kw||p.text);const k=kl.length;const words=WS_W.map(w=>w.toUpperCase()).filter(w=>!(p.kw&&w===p.kw.toUpperCase()));
 for(let t=0;t<300;t++){
  const W=5+Math.floor(r()*2),H=4+Math.floor(r()*3);const F=W*H-k;if(F<8)continue;
  let pool=shuffle(r,words),sel=[],s=0;for(const w of pool){const n=w.length;if(s+n<=F){sel.push(w);s+=n}if(s===F)break}
  if(s!==F||sel.length>7)continue;
  const g=Array(W*H).fill(null);let ok=true;
  for(const w of sel.sort((a,b)=>b.length-a.length)){const ch=[...w];let placed=false;
   for(let a=0;a<60&&!placed;a++){const v=r()<.4,x=Math.floor(r()*W),y=Math.floor(r()*H);const cs=ch.map((c,j)=>v?(y+j)*W+x:y*W+x+j);
    if(v?y+ch.length>H:x+ch.length>W)continue;if(cs.some(c=>g[c]))continue;cs.forEach((c,j)=>g[c]=ch[j]);placed=true}
   if(!placed){ok=false;break}}
  if(!ok)continue;
  let j=0;for(let i=0;i<W*H;i++)if(!g[i])g[i]=kl[j++];
  const tbl=`<table class="wsg">${[...Array(H).keys()].map(y=>`<tr>${[...Array(W).keys()].map(x=>`<td>${g[y*W+x]}</td>`).join('')}</tr>`).join('')}</table>`;
  return {html:`<p>Cross out every word on the list (they run left to right, or top to bottom). The letters nobody claimed, read row by row, are the secret.</p><div class="wswrap">${tbl}<div class="wsl">${sel.map(w=>`<span>${w}</span>`).join('')}</div></div>${encAns(p)}`,extra:'cross out: '+sel.join(', ')};
 }
 return TH.puzzles.getStrict('atbash','en').text(p.text);
}
TH.puzzles.register({
 id:"wordsearch", lang:'en', name:"Word search", levels:[3,4], family:"grid",
 intro:"There's a secret hiding among these words.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=8;},
 make(p,lv,r,ctx){return pWordsearch(p,r);}
});
})(window.TH);
