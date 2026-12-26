/* English puzzle "coords": a treasure map grid, column letter + row number */
(function(TH){
const {pick,shuffle}=TH.util, {encWords,encAns,encGroups}=TH.pz;
function pCoords(p,r){
 const {AB,norm,isL}=TH.data.en;
 const need=[...new Set(encWords(p).flatMap(w=>[...w].filter(isL).map(norm)))];const N=5,cols=['1','2','3','4','5'],rows=['A','B','C','D','E'];
 const cells=shuffle(r,[...Array(N*N).keys()]);const g=Array(N*N).fill(null);const at={};
 need.forEach((l,j)=>{g[cells[j]]=l;at[l]=cells[j]});for(let i=0;i<N*N;i++)if(!g[i])g[i]=pick(r,AB);
 const code=l=>{const i=at[l];return `${rows[Math.floor(i/N)]}${cols[i%N]}`};
 const tbl=`<table class="grid5"><tr><th></th>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>${rows.map((rw,ri)=>`<tr><th>${rw}</th>${cols.map((c,ci)=>`<td>${g[ri*N+ci]}</td>`).join('')}</tr>`).join('')}</table>`;
 return {html:`<p>Each code is a row and a column, like a seat at the cinema: <b>C4</b> means row C, column 4. Find each square and write down its letter.</p><div class="crdwrap">${tbl}${encGroups(p,c=>`<span class="crd">${code(c)}</span>`,'crds')}</div>${encAns(p)}`};
}
TH.puzzles.register({
 id:"coords", lang:'en', name:"Map grid", levels:[2,3,4], family:"grid",
 intro:"There's a grid drawn over this map, and a few squares are marked.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=10;},
 make(p,lv,r,ctx){return pCoords(p,r);}
});
})(window.TH);
