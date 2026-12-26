/* puzzle "personal" (English): a question about the birthday child or the group, built from the personal details
   or from the user's own question (note editor). Each answer leads to a different hiding place; only the right one is real. */
(function(TH){
const {esc,shuffle}=TH.util;
const KIDLIKE=['ice cream','pizza','trampolines','swimming','Lego','chocolate','bikes','films','board games','football','puzzles','drawing','slides','pancakes','dancing','dogs'];
const OTHERN=['Oliver','Mia','Noah','Ava','Leo','Grace','Sam','Ruby'];
const QBY={pirates:'Which treasure would make {n} happiest?',space:'What would {n} take on a trip to the stars?',birthday:'What would make {n} happiest today?',
 detectives:'Case file: what does {n} love most?',dinos:'The dinosaurs want to bring {n} a present. Which one?',fairy:'Which gift from the castle would {n} choose?',
 magic:'Which spell would {n} cast first?',ocean:'What would {n} bring back from the bottom of the sea?',jungle:'What would {n} pack for the jungle?',
 football:'What would {n} celebrate a goal with?',heroes:'What gives {n} superpowers?'};
const likesOf=st=>(st.pLikes||'').split(/[,;\n]+/).map(x=>x.trim().replace(/[.!]+$/,'').split(/\s+/).slice(0,3).join(' ')).filter(x=>x.length>=2).slice(0,4);
function enQs(st){const n=(st.pName||'').trim(),L=likesOf(st),qs=[];
 if(n&&st.theme==='birthday')qs.push(['Whose birthday is it today?',n,...OTHERN.filter(x=>x!==n).slice(0,2)]);
 const wk=TH.themes.alias(st).theme;
 L.forEach((l,i)=>{const d=KIDLIKE.filter(x=>!L.some(y=>y.toLowerCase()===x.toLowerCase()));qs.push([n?(QBY[wk]||'Which of these makes {n} happiest?').replace('{n}',n):'Which of these do we love most?',l,d[(i*3)%d.length],d[(i*3+7)%d.length]])});
 return qs}
// the engine asks TH.pz.personalQs how many personal questions there are: answer for the current language
const heQs=TH.pz.personalQs;
TH.pz.personalQs=st=>TH.i18n.lang==='en'?enQs(st):heQs?heQs(st):[];
const num=s=>[...s.toUpperCase()].map(c=>/[A-Z]/.test(c)?c.charCodeAt(0)-64:c===' '?'/':'').filter(x=>x!=='').join(' ');
function pPersonal(p,lv,r,ctx){
 const used=TH.pz.perUsed||(TH.pz.perUsed=new Set());const qs=enQs(ctx.st);const cq=ctx.note&&ctx.note.q;
 let q=cq?[cq.q,cq.a,...cq.w]:(qs.find(x=>!used.has(x[0]+x[1]))||qs[0]);if(!q)q=['Which of these do we love most?','treasure hunts','homework','tidying up'];if(!cq)used.add(q[0]+q[1]);
 const wrong=(cq?cq.w:[q[2],q[3]]).filter(Boolean);
 const decoys=TH.pzEn.distPlaces(p,r,wrong.length);
 const opts=shuffle(r,[q[1],...wrong]).map(a=>({a,ok:a===q[1]}));let di=0;
 const coded=lv>=2;
 const rows=opts.map(o=>{const pl=o.ok?p.text:decoys[di++];return `<li><span class="pq-a">${esc(o.a)}</span><span class="pq-arrow">→</span>${coded?`<span class="pq-code">${esc(num(pl))}</span>`:`<b>${esc(pl)}</b>`}</li>`}).join('');
 return {html:`<p class="pq-q">${esc(q[0])}</p><p>Every answer points to a different hiding place. Only the right one leads to the next note.</p><ol class="pq-opts">${rows}</ol>${coded?'<p class="pq-how">The places are written in numbers: A=1, B=2 … Z=26. A slash is a space.</p>':''}${lv>=2?`<div class="boxes">${TH.pz.boxesFor(p.text)}</div>`:''}`,extra:`${q[0]} ${q[1]}`,q:{q:q[0],a:q[1],w:wrong.slice(0,2)}};
}
TH.puzzles.register({
 id:'personal',lang:'en',name:'A question about you',levels:[0,1,2,3,4],family:'personal',special:true,allAges:true,
 intro:'This one is about someone you know very well.',
 fits(p,lv,ctx){return enQs(ctx.st).length>0},
 make(p,lv,r,ctx){return pPersonal(p,lv,r,ctx)},
 solution:n=>`${esc(n.puzzle.extra)} ${TH.t('sol.arrow')} <b>${esc(n.place.text)}</b>`
});
})(window.TH);
