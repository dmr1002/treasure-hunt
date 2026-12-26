/* English puzzle "arrows": follow the arrows across the letter grid. The table reads left to right,
   so x+1 is → here (the Hebrew grid is drawn right to left and has the arrows the other way). */
(function(TH){
const {pick}=TH.util, {boxesFor,kwBoxes}=TH.pz;
function pArrows(p,lv,r,df){
 const {AB,letters}=TH.data.en;
 const N=lv<=1?4:5,kl=letters(p.kw||p.text);if(kl.length>(lv<=1?5:9))return null;
 for(let t=0;t<80;t++){
  const g=Array(N*N).fill(null),start=Math.floor(r()*N*N);g[start]='★';let cur=start,steps=[],ok=true;
  for(const l of kl){let done=false;
   for(let a=0;a<40&&!done;a++){let n=lv<=1?1:lv===2?1+Math.floor(r()*2):2+Math.floor(r()*2);if(df!=null){if(df<.3&&n>1)n--;else if(df>.7)n++;if(df>1.1)n++;if(df>1.4)n++}let x=cur%N,y=Math.floor(cur/N),seq=[];
    for(let s=0;s<n;s++){const d=pick(r,[[1,0,'→'],[-1,0,'←'],[0,-1,'↑'],[0,1,'↓']]);x+=d[0];y+=d[1];seq.push(d[2])}
    if(x<0||y<0||x>=N||y>=N)continue;const c=y*N+x;if(g[c])continue;g[c]=l;cur=c;steps.push(seq.join(' '));done=true}
   if(!done){ok=false;break}}
  if(!ok)continue;
  for(let i=0;i<N*N;i++)if(!g[i])g[i]=pick(r,AB);
  const tbl=`<table class="grid5 arr" dir="ltr">${[...Array(N).keys()].map(y=>`<tr>${[...Array(N).keys()].map(x=>`<td>${g[y*N+x]}</td>`).join('')}</tr>`).join('')}</table>`;
  return {html:`<p>Start on the star ★. For each line, move one square per arrow, then write down the letter you land on. The next line starts from there.</p><div class="crdwrap">${tbl}<ol class="steps">${steps.map(s=>`<li dir="ltr">${s}</li>`).join('')}</ol></div>${p.kw?kwBoxes(p):`<div class="boxes">${boxesFor(p.text)}</div>`}`};
 }
 return null;
}
TH.puzzles.register({
 id:"arrows", lang:'en', name:"Arrow trail", levels:[2,3,4],
 intro:"Follow the arrows, one step at a time.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=(lv<=1?5:9);},
 make(p,lv,r,ctx){return pArrows(p,lv,r,ctx&&ctx.df)||TH.puzzles.getStrict('atbash','en').text(p.text,lv,r,0,ctx);}
});
})(window.TH);
