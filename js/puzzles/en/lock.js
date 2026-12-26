/* English puzzle "lock": the door code. Kids answer number questions; from 9 each digit is a little
   calculation; from 12 (and adults) a bulls-and-cows lock whose clues leave exactly one code. */
(function(TH){
const {shuffle,esc}=TH.util, {distPlaces,NUMQ,words,cap}=TH.pzEn;
function calcQ(r,t){const d=1+Math.floor(r()*9),k=(t>=11?6:3)+Math.floor(r()*4),s=d*k,x=1+Math.floor(r()*(s-1));
 return t>=11&&r()<.5?[`${d*k} ÷ ${k} × 2 − ${d}`,String(d),1]:[`(${x} + ${s-x}) ÷ ${k}`,String(d),1]}
const doorsHtml=doors=>`<div class="doors">${doors.map(([c,t])=>`<div class="door"><b dir="ltr">${c}</b><span>${esc(t)}</span></div>`).join('')}</div>`;
function pLock(p,r,t){
 const qs=t>=9?[0,1,2].map(()=>calcQ(r,t)):shuffle(r,NUMQ).slice(0,3).map(q=>[q[0],String(q[1])]);const code=qs.map(q=>q[1]).join('');
 const dec=new Set([code]);const decs=[];while(decs.length<3){const i=Math.floor(r()*3),d=String(1+Math.floor(r()*9));const c=code.slice(0,i)+d+code.slice(i+1);if(!dec.has(c)){dec.add(c);decs.push(c)}}
 const dp=distPlaces(p,r,3);const doors=shuffle(r,[[code,p.text],...decs.map((c,j)=>[c,dp[j]])]);
 return {html:`<p>${t>=9?'Each sum gives one digit of the code.':'Answer the questions. Each answer is one digit of the code.'}</p><ol class="clues">${qs.map(q=>`<li>${q[2]?`<bdi dir="ltr">${esc(q[0])} =</bdi>`:esc(q[0])} <span class="box sm"></span></li>`).join('')}</ol><p>That code opens just one of these doors:</p>${doorsHtml(doors)}`,extra:'code '+code};
}
function score(a,b){let bu=0,co=0;for(let i=0;i<a.length;i++){if(a[i]===b[i])bu++;else if(b.includes(a[i]))co++}return [bu,co]}
function codes(n){const out=[];const rec=c=>{if(c.length===n){out.push(c);return}for(let d=0;d<10;d++){const x=String(d);if(!c.includes(x))rec(c+x)}};rec('');return out}
function says([bu,co]){
 if(!bu&&!co)return 'nothing is right';
 const a=[];
 if(bu)a.push(bu===1?'one digit is right and in the right place':`${words[bu]} digits are right and in the right places`);
 if(co)a.push(co===1?'one digit is right but in the wrong place':`${words[co]} digits are right but in the wrong places`);
 return a.join('; ');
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
  return {html:`<p>A ${words[n]}-digit combination lock. No digit is used twice. Someone has already had a few goes, and this is what the lock told them:</p><ul class="clues mm">${clues.map(([g,sc])=>`<li><b dir="ltr">${g.split('').join(' ')}</b> · ${cap(says(sc))}</li>`).join('')}</ul><p>Only the right code opens a door:</p>${doorsHtml(doors)}`,extra:'code '+code};
 }
 return null;
}
TH.puzzles.register({
 id:"lock", lang:'en', name:"Door code", levels:[2,3,4], family:"number",
 intro:"Four doors, four codes, and only one of them is real.",
 fits(p,lv,ctx){return true;},
 make(p,lv,r,ctx){const t=ctx&&ctx.tier||0;return (t>=12&&pMaster(p,r,ctx.adult?4:3))||pLock(p,r,t);}
});
})(window.TH);
