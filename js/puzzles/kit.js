/* Puzzle registry + shared building blocks.
   A puzzle type is one file in js/puzzles/ that calls:
     TH.puzzles.register({
       id, name, levels:[0..4], family?,        // family: two of the same family are not placed back to back
       intro,                                   // one story line shown before the puzzle when a story is on
       fits(place, lv, ctx) -> bool,            // can this place be encoded at this level? ctx = {claude, st}
       make(place, lv, rng, ctx) -> {html, extra?, ...}   // ctx = {st, theme, note}; extra feeds the solutions page
       solution?(note) -> html,                 // custom cell for the solutions page (default: extra ← place)
       tip?, special?, needsClaude?, hardRead?, noNikud?, penalty?, lang?, text?
     })
   hardRead: left out by "easy reading". noNikud: notes of this type stay without nikud.
   special: never picked automatically (longc is placed by the engine). penalty: added to its pick score.
   Registration order feeds the seeded picker: append new types at the end of the list in index.html. */
(function(TH){
const {shuffle,esc}=TH.util;
const D=()=>TH.D(), norm=c=>D().norm(c), isL=c=>D().isL(c), wordsOf=s=>D().wordsOf(s);

TH.puzzles=TH.registry('puzzle');
const reg=TH.puzzles.register;
TH.puzzles.register=function(def){
 if(!Array.isArray(def.levels))throw new Error('puzzle '+def.id+': levels[] is required');
 if(typeof def.make!=='function')throw new Error('puzzle '+def.id+': make() is required');
 if(typeof def.fits!=='function')def.fits=()=>true;
 return reg(def);
};
// the types the engine may use for the current language, in registration order
TH.puzzles.available=lang=>TH.puzzles.forLang(lang);
// the types offered as checkboxes in the form
TH.puzzles.selectable=lang=>TH.puzzles.forLang(lang).filter(d=>!d.special&&!d.needsClaude);

/* ---------- shared HTML helpers ---------- */
// a ciphered or picked letter comes out in its plain form (צ, not ץ): remind the reader of the final forms
const finHint=text=>/[ךםןףץ]/.test(text||'')?`<span class="fin-hint">בסוף מילה כותבים: ך ם ן ף ץ</span>`:'';
function boxesFor(text){
 return [...text].map(c=>isL(c)?'<div class="box"></div>':(c===' '?'<div class="gap"></div>':`<span>${esc(c)}</span>`)).join('')+finHint(text);
}
// from level 3 the words around the keyword are hidden (engine sets TH.pz.bare per note), so the place can't be guessed from them
function kwBoxes(p){
 const bare=TH.pz.bare;const pre=bare?'':p.pre.trim(), post=bare?'':p.post.trim();
 return `<div class="boxes">${pre?`<span>${esc(p.pre)}</span>`:''}${[...p.kw].map(()=>'<div class="box"></div>').join('')}${post?`<span>${esc(p.post)}</span>`:''}${finHint(p.kw)}</div>`;
}
function abcTable(){return `<table class="abc"><tr>${D().AB.map(l=>`<td>${l}</td>`).join('')}</tr><tr class="n">${D().AB.map((l,i)=>`<td>${i+1}</td>`).join('')}</tr></table>`}
const kwL=p=>p.kw?[...p.kw].filter(isL).map(norm):null;
// the same letters, with the last one in its final form, for puzzles where the reader copies them in order
const kwF=p=>{const a=kwL(p);if(a&&a.length){const l=[...p.kw].filter(isL).pop();a[a.length-1]=l}return a};
// keyword if there is one, else every word of the place
function encWords(p){return p.kw?[p.kw]:wordsOf(p.text)}
function encAns(p){return p.kw?kwBoxes(p):`<div class="boxes">${boxesFor(p.text)}</div>`}
function encGroups(p,fn,cls){return `<div class="egrp${cls?' '+cls:''}">${encWords(p).map(w=>`<span class="eword">${[...w].filter(isL).map(c=>fn(norm(c))).join('')}</span>`).join('')}</div>`}
// decoy places: the hunt's own other hiding places first (engine sets TH.pz.huntPlaces), so in an office or a synagogue the decoys are just as plausible
const PREP=new Set(['מתחת','מאחורי','ליד','בתוך','על','מעל','בין','בצד','בפינה','של','עם','הבית']);
const keyW=t=>t.split(/\s+/).map(w=>w.replace(/[^א-ת]/g,'').replace(/^[ובלמה]+(?=.{3})/,'').replace(/[וי]/g,'')).filter(w=>w.length>=2&&!PREP.has(w));
const distPlaces=(p,r,n)=>{const own=(TH.pz.huntPlaces||[]).concat(p.text);const ow=new Set(own.flatMap(keyW));
 return shuffle(r,D().DIST.filter(d=>!(p.kw&&d.includes(p.kw))&&!keyW(d).some(w=>ow.has(w)))).slice(0,n)};
const emoOpts=(p,r,n)=>{const seen=new Set([p.emo]);const o=[];for(const [w,e] of shuffle(r,D().EMO)){if(seen.has(e)||(p.ew&&norm(w[0])===norm(p.ew[0])))continue;seen.add(e);o.push(e);if(o.length>=n)break}return o};
const dots=n=>'●'.repeat(n);
function abcStrip(){return `<div class="strip">${D().AB.map(l=>`<span>${l}</span>`).join('')}</div>`}
// sizes the fits() checks use: n letters in the whole place, k keyword length, en letters to encode
function measure(p){
 const n=D().letters(p.text).length, k=p.kw?[...p.kw].length:0, en=p.kw?k:n;
 const emoOK=!!p.emo&&p.emo!=='🏠';
 const kwl=p.kw?[...p.kw].map(norm):[];
 return {n,k,en,emoOK,kwl};
}
// solutions cell for puzzles whose answers spell the keyword (riddles, trivia, cross, rebus)
const solKeyword=n=>`${n.puzzle.extra?esc(n.puzzle.extra)+' '+TH.t('sol.arrow')+' ':''}<b>${esc(n.place.kw||n.place.text)}</b>${n.place.kw?' '+TH.t('sol.arrow')+' '+esc(n.place.text):''}`;

TH.pz={boxesFor,kwBoxes,abcTable,abcStrip,kwL,kwF,encWords,encAns,encGroups,distPlaces,emoOpts,dots,measure,solKeyword};
})(window.TH);
