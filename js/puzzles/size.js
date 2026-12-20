/* puzzle "size": מהקטן לגדול */
(function(TH){
const {shuffle}=TH.util, {SIZE_A}=TH.data.he, {kwBoxes,kwL}=TH.pz;

function pSize(p,r){
 const kl=kwL(p);const n=kl.length;const an=shuffle(r,SIZE_A.slice()).slice(0,n);const ord=an.slice().sort((a,b)=>SIZE_A.indexOf(a)-SIZE_A.indexOf(b));
 const lab=new Map(ord.map((a,j)=>[a,kl[j]]));
 return {html:`<p>סדרו את החיות מהקטנה ביותר לגדולה ביותר. כתבו את האותיות שלהן לפי הסדר הזה, ותגלו לאן ללכת!</p><div class="pics opts">${an.map(a=>`<span class="opt cnt"><span class="emo">${a[0]}</span><b class="lt">${lab.get(a)}</b></span>`).join('')}</div>${kwBoxes(p)}`,extra:ord.map(a=>a[1]).join(' < ')};
}

TH.puzzles.register({
 id:"size", name:"מהקטן לגדול", levels:[1,2,3],
 intro:"החיות מסתדרות בתור.",
 fits(p,lv,ctx){const {k}=TH.pz.measure(p);return !!p.kw&&k>=2&&k<=5;},
 make(p,lv,r,ctx){return pSize(p,r);}
});
})(window.TH);
