/* puzzle "lock": מנעול הדלתות */
(function(TH){
const {shuffle,esc}=TH.util, {NUMQ}=TH.data.he, {distPlaces}=TH.pz;

// from 9: each digit comes from a little calculation, not a kindergarten question
function calcQ(r,t){const d=1+Math.floor(r()*9),k=(t>=11?6:3)+Math.floor(r()*4),s=d*k,x=1+Math.floor(r()*(s-1));
 return t>=11&&r()<.5?[`${d*k+(k-1)*0} ÷ ${k} × 2 − ${d}`,String(d),1]:[`(${x} + ${s-x}) ÷ ${k}`,String(d),1]}
function pLock(p,r,t,ctx){const wk=ctx&&ctx.st?TH.themes.alias(ctx.st).theme:'';const NQ=(TH.data.he.NUMQ_T[wk]||[]).concat(NUMQ);
 const qs=t>=9?[0,1,2].map(()=>calcQ(r,t)):shuffle(r,(TH.data.he.NUMQ_T[wk]||[]).length>=3?TH.data.he.NUMQ_T[wk]:NQ).slice(0,3);const code=qs.map(q=>q[1]).join('');
 const dec=new Set([code]);const decs=[];while(decs.length<3){const i=Math.floor(r()*3),d=String(1+Math.floor(r()*9));const c=code.slice(0,i)+d+code.slice(i+1);if(!dec.has(c)){dec.add(c);decs.push(c)}}
 const dp=distPlaces(p,r,3);const doors=shuffle(r,[[code,p.text],...decs.map((c,j)=>[c,dp[j]])]);
 return {html:`<p>ענו על השאלות. כל תשובה היא ספרה אחת בקוד.</p><ol class="clues">${qs.map(q=>`<li>${q[2]?`<bdi dir="ltr">${esc(q[0])} =</bdi>`:esc(q[0])} <span class="box sm"></span></li>`).join('')}</ol><p>הקוד הזה פותח רק אחת מהדלתות:</p><div class="doors">${doors.map(([c,t])=>`<div class="door"><b dir="ltr">${c}</b><span>${esc(t)}</span></div>`).join('')}</div>`,extra:'קוד '+code};
}

/* teens from 15 and adults: a "bulls and cows" code lock. The clues leave exactly one code, found by reasoning, not by trivia */
function score(a,b){let bu=0,co=0;for(let i=0;i<a.length;i++){if(a[i]===b[i])bu++;else if(b.includes(a[i]))co++}return [bu,co]}
function codes(n){const out=[];const rec=(c)=>{if(c.length===n){out.push(c);return}for(let d=0;d<10;d++){const x=String(d);if(!c.includes(x))rec(c+x)}};rec('');return out}
const NUM=['אף','אחת','שתי','שלוש','ארבע'];
function says([bu,co]){
 if(!bu&&!co)return 'אף ספרה לא נכונה';
 const part=(k,w)=>k===1?`ספרה אחת נכונה ${w}`:`${NUM[k]} ספרות נכונות ${w}`;
 const a=[];if(bu)a.push(part(bu,bu===1?'ובמקום הנכון':'ובמקום הנכון'));if(co)a.push(part(co,'אבל במקום הלא נכון'));return a.join(', ו');
}
function pMaster(p,r,n){
 const all=codes(n);
 for(let tries=0;tries<40;tries++){
  const code=all[Math.floor(r()*all.length)];let cand=all.slice();const clues=[];
  for(let k=0;k<60&&cand.length>1&&clues.length<(n===3?6:7);k++){
   const g=all[Math.floor(r()*all.length)];if(g===code||clues.some(c=>c[0]===g))continue;
   const sc=score(g,code);const next=cand.filter(c=>{const s2=score(g,c);return s2[0]===sc[0]&&s2[1]===sc[1]});
   if(next.length<cand.length&&(clues.length>=2||next.length>1)){clues.push([g,sc]);cand=next}
  }
  if(cand.length!==1||clues.length<4)continue;
  const decs=all.filter(c=>c!==code&&clues.filter(([g,sc])=>{const s2=score(g,c);return s2[0]===sc[0]&&s2[1]===sc[1]}).length>=clues.length-1).slice(0,3);
  while(decs.length<3){const c=all[Math.floor(r()*all.length)];if(c!==code&&!decs.includes(c))decs.push(c)}
  const dp=distPlaces(p,r,3);const doors=shuffle(r,[[code,p.text],...decs.map((c,j)=>[c,dp[j]])]);
  return {html:`<p>מנעול קוד של ${n} ספרות, כל ספרה מופיעה פעם אחת בלבד. כמה ניסיונות כבר נעשו, וזה מה שהמנעול ענה:</p><ul class="clues mm">${clues.map(([g,sc])=>`<li><b dir="ltr">${g.split('').join(' ')}</b> · ${says(sc)}</li>`).join('')}</ul><p>הקוד הנכון פותח רק דלת אחת:</p><div class="doors">${doors.map(([c,t])=>`<div class="door"><b dir="ltr">${c}</b><span>${esc(t)}</span></div>`).join('')}</div>`,extra:'קוד '+code};
 }
 return null;
}

TH.puzzles.register({
 id:"lock", name:"מנעול הדלתות", levels:[2,3,4], family:"number",
 intro:"הפתק הבא נמצא מאחורי דלת נעולה במנעול ספרות.",
 fits(p,lv,ctx){return true;},
 make(p,lv,r,ctx){const t=ctx&&ctx.tier||0;return (t>=12&&pMaster(p,r,ctx.adult?4:3))||pLock(p,r,t,ctx);}
});
})(window.TH);
