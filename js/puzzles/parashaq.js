/* puzzle "parashaq": שאלת הפרשה (lesson mode, subject parasha). One question about the chosen parasha per note;
   each answer points to a different hiding place, and only the right answer leads on. Older kids get the places
   in mirror writing (level 2) or shifted letters (level 3+), so they still decode the right one. */
(function(TH){
const {shuffle,esc,hs,rngFrom}=TH.util, {AB,norm,isL,wordsOf,PQ,PARASHOT}=TH.data.he, {distPlaces}=TH.pz;
const parOf=st=>{const i=+st.parasha;return PARASHOT[i>=0&&i<PARASHOT.length?i:0]};
// the parasha's questions in a fixed order for this hunt, so notes never repeat a question
const order=st=>{const name=parOf(st);const q=PQ[name]||[];return shuffle(rngFrom(hs(st.seed+'|parasha|'+name)),q.map((x,i)=>i)).map(i=>q[i])};
const shift1=t=>wordsOf(t).map(w=>[...w].filter(isL).map(c=>AB[(AB.indexOf(norm(c))+1)%22]).join('')).join(' ');

function pParasha(p,lv,r,ctx){
 const st=ctx.st, qs=order(st), q=qs[(ctx.note&&ctx.note.bankOff)||0]||qs[0];
 const places=shuffle(r,[p.text].concat(distPlaces(p,r,2)));
 const opts=shuffle(r,[q[1],q[2],q[3]]).map(a=>({a,ok:a===q[1]}));
 const right=places.indexOf(p.text);
 // the right answer gets the real place, the wrong answers get decoys
 const deco=places.filter((x,i)=>i!==right);let di=0;
 const rows=opts.map((o,j)=>{const pl=o.ok?p.text:deco[di++];
  const shown=lv>=3?`<span class="pq-enc">${esc(shift1(pl))}</span>`:lv>=2?`<span class="pq-mir">${esc(pl)}</span>`:`<b>${esc(pl)}</b>`;
  return `<li><span class="pq-a">${esc(o.a)}</span><span class="pq-arrow">←</span>${shown}</li>`}).join('');
 const how=lv>=3?'<p class="pq-how">המחבואים כתובים באותיות זזות: כל אות זזה צעד אחד קדימה באלף-בית. כתבו במקומה את האות שלפניה.</p>'
  :lv>=2?'<p class="pq-how">המחבואים כתובים בכתב ראי. החזיקו את הפתק מול מראה, או קראו מהסוף להתחלה.</p>':'';
 return {html:`<p class="pq-par">📜 פרשת ${esc(parOf(st))}</p><p class="pq-q">${esc(q[0])}</p><p>בחרו את התשובה הנכונה. רק היא מובילה למחבוא הבא:</p><ol class="pq-opts">${rows}</ol>${how}${lv>=2?`<div class="boxes">${TH.pz.boxesFor(p.text)}</div>`:''}`,extra:`${q[0]} ${q[1]}`};
}

TH.puzzles.register({
 id:"parashaq", name:"שאלת הפרשה", levels:[0,1,2,3,4], family:"trivia", subject:"parasha", special:true, allAges:true,
 intro:"מי שמכיר את הפרשה יודע לאן ללכת.",
 fits(p,lv,ctx){const qs=PQ[parOf(ctx.st)]||[];return (ctx.bankOff||0)<qs.length;},
 make(p,lv,r,ctx){return pParasha(p,lv,r,ctx);},
 bank:1,
 solution:n=>`${esc(n.puzzle.extra)} ← <b>${esc(n.place.text)}</b>`
});
})(window.TH);
