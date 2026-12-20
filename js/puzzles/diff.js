/* puzzle "diff": מצאו את ההבדלים */
(function(TH){
const {pick,shuffle}=TH.util, {AB,letters}=TH.data.he, {encAns}=TH.pz;

function pDiff(p,r){
 const kl=letters(p.kw||p.text);const W=5,H=4;if(kl.length>8)return null;
 const a=[...Array(W*H)].map(()=>pick(r,AB));const b=a.slice();const cells=shuffle(r,[...Array(W*H).keys()]).slice(0,kl.length).sort((x,y)=>x-y);
 cells.forEach((c,j)=>{b[c]=kl[j];if(a[c]===kl[j])a[c]=AB[(AB.indexOf(kl[j])+5)%22]});
 const t=g=>`<table class="grid5">${[...Array(H).keys()].map(y=>`<tr>${[...Array(W).keys()].map(x=>`<td>${g[y*W+x]}</td>`).join('')}</tr>`).join('')}</table>`;
 return {html:`<p>מצאו את ההבדלים! בלוח השני ${kl.length} אותיות שונות מהלוח הראשון. כתבו אותן לפי הסדר (מימין לשמאל, מלמעלה למטה).</p><div class="diffs"><div><small>לוח ראשון</small>${t(a)}</div><div><small>לוח שני</small>${t(b)}</div></div>${encAns(p)}`};
}

TH.puzzles.register({
 id:"diff", name:"מצאו את ההבדלים", levels:[2,3,4], family:"grid",
 intro:"מישהו החליף כמה אותיות בלוח. מי ישים לב?",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=8;},
 make(p,lv,r,ctx){return pDiff(p,r)||TH.puzzles.get('mirror').text(p.text,lv);}
});
})(window.TH);
