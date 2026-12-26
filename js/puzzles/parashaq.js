/* puzzle "parashaq": שאלת הפרשה (lesson mode, subject parasha). One question about the chosen parasha per note;
   each answer points to a different hiding place, and only the right answer leads on. Older kids get the places
   in mirror writing (level 2) or shifted letters (level 3+), so they still decode the right one. */
(function(TH){
const {shuffle,esc,hs,rngFrom,pick}=TH.util, {AB,norm,isL,wordsOf,PQ,PARASHOT}=TH.data.he, {distPlaces}=TH.pz;
const parOf=st=>{const i=st.parasha!=null&&st.parasha!==''?+st.parasha:(TH.data.he.parashaNow?TH.data.he.parashaNow():0);return PARASHOT[i>=0&&i<PARASHOT.length?i:0]};
// the parasha's questions in a fixed order for this hunt, so notes never repeat a question
const order=st=>{const name=parOf(st);const q=PQ[name]||[];return shuffle(rngFrom(hs(st.seed+'|parasha|'+name)),q.map((x,i)=>i)).map(i=>q[i])};
// quiz subjects (science, hebrew…): questions of the player's grade, or one grade below, never easier
const quizOrder=(st,sid,grade)=>{const b=(TH.data.he.QUIZ||{})[sid];if(!b)return [];const g=Math.max(1,Math.min(8,grade|0));
 const pool=b.questions.filter(q=>q[0]===g||q[0]===g-1).map(q=>q.slice(1));
 return shuffle(rngFrom(hs(st.seed+'|quiz|'+sid+'|'+g)),pool)};
const shift1=t=>wordsOf(t).map(w=>[...w].filter(isL).map(c=>AB[(AB.indexOf(norm(c))+1)%22]).join('')).join(' ');
const atb=t=>wordsOf(t).map(w=>[...w].filter(isL).map(c=>AB[21-AB.indexOf(norm(c))]).join('')).join(' ');
const rev=t=>wordsOf(t).map(w=>[...w].filter(isL).map(norm).reverse().join('')).reverse().join(' ');
const nums=t=>wordsOf(t).map(w=>[...w].filter(isL).map(c=>AB.indexOf(norm(c))+1).join(' · ')).join('  /  ');
// how the hiding places are hidden: a different way on each note, so a lesson hunt never looks the same twice in a row
// one order for all levels, so neighbouring notes never share a method even when their levels differ
const ORDER=['shift','nums','rev','atbash','mirror'],EASY={nums:1,rev:1,mirror:1};
const METHODS={2:ORDER.filter(m=>EASY[m]),3:ORDER,4:ORDER};
const HOW={mirror:'המחבואים כתובים בכתב ראי. החזיקו את הפתק מול מראה, או קראו מהסוף להתחלה.',rev:'המחבואים כתובים מהסוף להתחלה. קראו כל אחד הפוך.',
 nums:'כל מספר הוא אות: א=1, ב=2, ג=3 וכן הלאה עד ת=22.',shift:'המחבואים כתובים באותיות זזות: כל אות זזה צעד אחד קדימה באלף-בית. כתבו במקומה את האות שלפניה.',
 atbash:'צופן אתב״ש: א↔ת, ב↔ש, ג↔ר וכן הלאה. החליפו כל אות באות שמולה.'};
// a hiding method that no other note in this game uses (mirror writing only once per game, and so on)
const STYLE={mirror:'mirror',atbash:'atbash',shift:'shift',nums:'nums',rev:'rev'};
function pickMeth(lv,r){const ms=METHODS[Math.min(4,lv)];if(!ms)return null;const used=TH.pz.usedStyles||(TH.pz.usedStyles=new Set());
 const free=ms.filter(m=>!used.has(STYLE[m]));const m=free.length?free[Math.floor(r()*free.length)]:null;if(m)used.add(STYLE[m]);return m}
const SHOW={mirror:pl=>`<span class="pq-mir">${esc(pl)}</span>`,rev:pl=>`<span class="pq-enc">${esc(rev(pl))}</span>`,nums:pl=>`<span class="pq-enc" dir="rtl">${esc(nums(pl))}</span>`,
 shift:pl=>`<span class="pq-enc">${esc(shift1(pl))}</span>`,atbash:pl=>`<span class="pq-enc">${esc(atb(pl))}</span>`};

function pParasha(p,lv,r,ctx,sid){
 const st=ctx.st, qs=sid?quizOrder(st,sid,ctx.grade):order(st);let q=qs[(ctx.note&&ctx.note.bankOff)||0]||qs[0];const cq=ctx.note&&ctx.note.q;
 // the parasha theme: of the questions not asked yet, the one that shares the most words with this note's story line
 if(!sid&&ctx.chapter){const used=TH.pz.parUsed||(TH.pz.parUsed=new Set());const stem=w=>w.replace(/^[והבלמשכת]+/,'').replace(/[וי]/g,'').slice(0,3);const ws=x=>new Set(wordsOf(x).map(stem).filter(w=>w.length>=3));const cw=ws(ctx.chapter);
  const df={};qs.forEach(x=>ws(x[0]+' '+x[1]).forEach(w=>{df[w]=(df[w]||0)+1}));
  const free=qs.filter(x=>!used.has(x[0]));const sc=x=>[...ws(x[0]+' '+x[1])].filter(w=>cw.has(w)).reduce((a,w)=>a+1/df[w],0)+[...ws(x.slice(2).join(' '))].filter(w=>cw.has(w)).length*.3;
  if(free.length){q=free.reduce((a,b)=>sc(b)>sc(a)?b:a,free[0])}used.add(q[0])}
 if(cq)q=[cq.q,cq.a,...cq.w];
 const head=sid?`${(TH.data.he.QUIZ[sid]||{}).emoji||''} ${esc((TH.data.he.QUIZ[sid]||{}).name||'')}`:`📜 פרשת ${esc(parOf(st))}`;
 const places=shuffle(r,[p.text].concat(distPlaces(p,r,2)));
 const meth=pickMeth(lv,r);
 const opts=shuffle(r,q.slice(1).filter(Boolean)).map(a=>({a,ok:a===q[1]}));
 const right=places.indexOf(p.text);
 // the right answer gets the real place, the wrong answers get decoys
 const deco=places.filter((x,i)=>i!==right);let di=0;
 const rows=opts.map((o,j)=>{const pl=o.ok?p.text:deco[di++];
  const shown=meth?SHOW[meth](pl):`<b>${esc(pl)}</b>`;
  return `<li><span class="pq-a">${esc(o.a)}</span><span class="pq-arrow">←</span>${shown}</li>`}).join('');
 const how=meth?`<p class="pq-how">${HOW[meth]}</p>`:'';
 return {html:`<p class="pq-par">${head}</p><p class="pq-q">${esc(q[0])}</p><p>כל תשובה מובילה למחבוא אחר. רק הנכונה תביא אתכם לפתק הבא:</p><ol class="pq-opts">${rows}</ol>${how}${lv>=2?`<div class="boxes">${TH.pz.boxesFor(p.text)}</div>`:''}`,extra:`${q[0]} ${q[1]}`,q:{q:q[0],a:q[1],w:q.slice(2,4)}};
}

// personal details (name, what they love) become questions; a wrong answer is a funny decoy
const KIDLIKE=['גלידה','פיצה','טרמפולינה','בריכה','לגו','שוקולד','אופניים','סרטים','בובות','כדורגל','קרטיבים','פאזלים','ציפורים','ארטיק','צביעה','מגלשות','חול בים','בלונים','כלבים','סוכריות'];
const LIKEQ={pirates:'איזה אוצר הכי משמח את {n}?',birthday:'איזו הפתעה הכי תשמח את {n}?',space:'מה כדאי לקחת לחלל בשביל {n}?',football:'מה משמח את {n} כמעט כמו גול?',detectives:'הבלשים חקרו ומצאו מה הכי משמח את {n}. מה גילו?',fairy:'אם פיה תגשים ל{n} משאלה אחת, מה זה יהיה?',magic:'הקוסם שולף מהכובע מתנה בשביל {n}. מה הכי ישמח?',dinos:'הדינוזאורים רוצים להביא ל{n} מתנה. מה הכי ישמח?',ocean:'הדולפין רוצה להביא ל{n} מתנה. מה הכי ישמח?',jungle:'הקוף רוצה להביא ל{n} מתנה. מה הכי ישמח?',heroes:'מה נותן ל{n} כוחות על?',hanukkah:'איזו מתנת חנוכה הכי תשמח את {n}?'};
const NOTLIKE=['לשטוף כלים','לחכות בתור','ללכת לישון מוקדם','גשם בטיול','לסדר את החדר','ברוקולי מבושל','שיעורי בית','פקק תנועה','תור לרופא','מקלחת קרה','לקום מוקדם','לחכות לאוטובוס'];
const OTHERN=['שמשון','גבריאלה','זאב','אורנה','בנימין','צביה','עמנואל','רחלי'];
const shortLike=x=>{const w=x.replace(/[.!]+$/,'').split(/\s+/);const cut=w.findIndex((y,i)=>i>0&&/^(עם|של|כש|כי|אצל|בגלל|כמו|יחד)$/.test(y));return (cut>0?w.slice(0,cut):w).slice(0,3).join(' ')};
const likesOf=st=>(st.pLikes||'').split(/[,،;\n]+/).map(x=>shortLike(x.trim())).filter(x=>x.length>=2).slice(0,4);
function personalQs(st){const n=(st.pName||'').trim(),L=likesOf(st),qs=[];
 if(n&&st.theme==='birthday')qs.push(['למי יש היום יום הולדת?',n,...OTHERN.filter(x=>x!==n).slice(0,2)]);
 L.forEach((l,i)=>{const d=NOTLIKE.filter((x,j)=>(j+i*3)%NOTLIKE.length<NOTLIKE.length);const wk=TH.themes.alias(st).theme;qs.push([n?(LIKEQ[wk]||'מה מהדברים האלה משמח את {n}?').replace('{n}',n):'מה מהדברים האלה משמח אותנו?',l,d[(i*2)%d.length],d[(i*2+5)%d.length]])});
 return qs}
TH.pz.personalQs=personalQs;
function pPersonal(p,lv,r,ctx){
 const used=TH.pz.perUsed||(TH.pz.perUsed=new Set());const qs=personalQs(ctx.st);const cq=ctx.note&&ctx.note.q;let q=cq?[cq.q,cq.a,...cq.w]:(qs.find(x=>!used.has(x[0]+x[1]))||qs[0]);if(!cq)used.add(q[0]+q[1]);
 const places=shuffle(r,[p.text].concat(distPlaces(p,r,2)));const right=places.indexOf(p.text);const deco=places.filter((x,i)=>i!==right);let di=0;
 const meth=pickMeth(lv,r);
 const L=likesOf(ctx.st);let wrong=[q[2],q[3]];
 if(cq)wrong=cq.w.filter(Boolean);
 else if(L.includes(q[1])){const n=q[1].split(/\s+/).length;const pool=KIDLIKE.filter(x=>!L.some(y=>y.includes(x)||x.includes(y))&&Math.abs(x.split(/\s+/).length-n)<=1);wrong=shuffle(r,pool.length>=2?pool:KIDLIKE.filter(x=>!L.includes(x))).slice(0,2)}
 const opts=shuffle(r,[q[1],...wrong]).map(a=>({a,ok:a===q[1]}));
 const rows=opts.map(o=>{const pl=o.ok?p.text:deco[di++];return `<li><span class="pq-a">${esc(o.a)}</span><span class="pq-arrow">←</span>${meth?SHOW[meth](pl):`<b>${esc(pl)}</b>`}</li>`}).join('');
 return {html:`<p class="pq-q">${esc(q[0])}</p><p>כל תשובה מובילה למחבוא אחר. רק הנכונה תביא אתכם לפתק הבא:</p><ol class="pq-opts">${rows}</ol>${meth?`<p class="pq-how">${HOW[meth]}</p>`:''}${lv>=2?`<div class="boxes">${TH.pz.boxesFor(p.text)}</div>`:''}`,extra:`${q[0]} ${q[1]}`,q:{q:q[0],a:q[1],w:wrong.slice(0,2)}};
}
// three statements from the question bank, some true and some false; the number of true ones picks the hiding place
function pTF(p,lv,r,ctx,sid){
 const st=ctx.st,qs=sid?quizOrder(st,sid,ctx.grade):order(st);const used=sid?null:(TH.pz.parUsed||(TH.pz.parUsed=new Set()));
 const off=(ctx.note&&ctx.note.bankOff)||0;const inCh=x=>ctx.chapter&&wordsOf(x[1]).some(w=>w.length>=3&&ctx.chapter.includes(w));let pool=sid?qs.slice(off,off+3):qs.filter(x=>!used.has(x[0])&&!inCh(x)).slice(0,3);if(pool.length<3&&!sid)pool=qs.filter(x=>!used.has(x[0])).slice(0,3);if(pool.length<3)return pParasha(p,lv,r,ctx,sid);if(used)pool.forEach(x=>used.add(x[0]));
 const k=Math.floor(r()*4);const truth=shuffle(r,[0,1,2].map(i=>i<k));
 const items=pool.map((q,i)=>({s:q[0].replace(/[?？]\s*$/,'')+': '+(truth[i]?q[1]:q[2+Math.floor(r()*2)])+'.',ok:truth[i]}));
 const dp=distPlaces(p,r,3);const places=[0,1,2,3].map(n=>n===k?p.text:dp[n>k?n-1:n]);
 const head=sid?`${(TH.data.he.QUIZ[sid]||{}).emoji||''} ${esc((TH.data.he.QUIZ[sid]||{}).name||'')}`:`📜 פרשת ${esc(parOf(st))}`;
 return {html:`<p class="pq-par">${head}</p><p>נכון או לא נכון? סמנו ✔ או ✘ ליד כל משפט, וספרו כמה משפטים <b>נכונים</b>.</p><ol class="pq-tf">${items.map(it=>`<li>${esc(it.s)} <span class="box sm"></span></li>`).join('')}</ol><p>מספר המשפטים הנכונים מוביל למחבוא הבא:</p><ul class="pq-opts">${places.map((pl,n)=>`<li><b>${n}</b><span class="pq-arrow">←</span>${esc(pl)}</li>`).join('')}</ul>`,
  extra:items.map(it=>(it.ok?'✔ ':'✘ ')+it.s).join(' | ')+` → ${k}`};
}

TH.puzzles.register({
 id:"parashaq", name:"שאלת הפרשה", levels:[0,1,2,3,4], family:"trivia", subject:"parasha", special:true, allAges:true,
 intro:"מי שמכיר את הפרשה יודע לאן ללכת.",
 fits(p,lv,ctx){const qs=PQ[parOf(ctx.st)]||[];return (ctx.bankOff||0)<qs.length;},
 make(p,lv,r,ctx){return pParasha(p,lv,r,ctx);},
 bank:1,
 solution:n=>`${esc(n.puzzle.extra)} ← <b>${esc(n.place.text)}</b>`
});
TH.puzzles.register({
 id:"parashatf", name:"נכון או לא נכון", levels:[3,4], family:"tf", subject:"parasha", special:true,
 intro:"לא כל מה שכתוב כאן נכון. רק מי שמכיר את הפרשה יגלה.",
 fits(p,lv,ctx){const qs=PQ[parOf(ctx.st)]||[];return (ctx.bankOff||0)+3<=qs.length;},
 make(p,lv,r,ctx){return pTF(p,lv,r,ctx);},bank:3,
 solution:n=>`${esc(n.puzzle.extra)} ← <b>${esc(n.place.text)}</b>`
});
TH.puzzles.register({
 id:"personal", name:"שאלה אישית", levels:[0,1,2,3,4], family:"personal", special:true, allAges:true,
 intro:"השאלה הבאה היא על מישהו שאתם מכירים טוב.",
 fits(p,lv,ctx){return personalQs(ctx.st).length>0;},
 make(p,lv,r,ctx){return pPersonal(p,lv,r,ctx);},
 solution:n=>`${esc(n.puzzle.extra)} ← <b>${esc(n.place.text)}</b>`
});
// one quiz type per subject bank (loaded from js/data/he/quiz-*.js)
for(const sid of Object.keys(TH.data.he.QUIZ||{})){const b=TH.data.he.QUIZ[sid];
 TH.puzzles.register({id:'quiz_'+sid,name:b.name,levels:[0,1,2,3,4],family:'trivia',subject:sid,special:true,allAges:true,intro:b.intro||'',
  fits(p,lv,ctx){return (ctx.bankOff||0)<quizOrder(ctx.st,sid,ctx.grade).length},
  make(p,lv,r,ctx){return pParasha(p,lv,r,ctx,sid)},bank:1,
  solution:n=>`${esc(n.puzzle.extra)} ← <b>${esc(n.place.text)}</b>`});
 TH.puzzles.register({id:'quiztf_'+sid,name:'נכון או לא נכון',levels:[1,2,3,4],family:'tf',subject:sid,special:true,intro:'לא כל מה שכתוב כאן נכון!',
  fits(p,lv,ctx){return (ctx.bankOff||0)+3<=quizOrder(ctx.st,sid,ctx.grade).length},
  make(p,lv,r,ctx){return pTF(p,lv,r,ctx,sid)},bank:3,
  solution:n=>`${esc(n.puzzle.extra)} ← <b>${esc(n.place.text)}</b>`});
}
})(window.TH);
