/* puzzle "coords": מפת קואורדינטות */
(function(TH){
const {pick,shuffle}=TH.util, {AB,norm,isL}=TH.data.he, {encWords,encAns,encGroups}=TH.pz;

function pCoords(p,r){
 const need=[...new Set(encWords(p).flatMap(w=>[...w].filter(isL).map(norm)))];const N=5,cols=AB.slice(0,N);
 const cells=shuffle(r,[...Array(N*N).keys()]);const g=Array(N*N).fill(null);const at={};
 need.forEach((l,j)=>{g[cells[j]]=l;at[l]=cells[j]});for(let i=0;i<N*N;i++)if(!g[i])g[i]=pick(r,AB);
 const code=l=>{const i=at[l];return `${cols[i%N]}${Math.floor(i/N)+1}`};
 const tbl=`<table class="grid5"><tr><th></th>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>${[...Array(N).keys()].map(rw=>`<tr><th>${rw+1}</th>${cols.map((c,ci)=>`<td>${g[rw*N+ci]}</td>`).join('')}</tr>`).join('')}</table>`;
 return {html:`<p>מפת אוצר! כל קוד הוא עמודה (אות) ושורה (מספר). מצאו את המשבצת וכתבו את האות שבה.</p><div class="crdwrap">${tbl}${encGroups(p,c=>`<span class="crd">${code(c)}</span>`,'crds')}</div>${encAns(p)}`};
}

TH.puzzles.register({
 id:"coords", name:"מפת קואורדינטות", levels:[2,3,4], family:"grid",
 intro:"מצאתם מפה עם קואורדינטות סודיות.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=10;},
 make(p,lv,r,ctx){return pCoords(p,r);}
});
})(window.TH);
