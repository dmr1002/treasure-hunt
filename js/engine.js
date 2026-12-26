/* Engine: levels, plan (which puzzle goes on which place) and hunt() which builds the data model.
   The model is renderer-agnostic: renderers (js/render/*.js) turn it into pages.

   hunt(st, seed) -> {
     version, lang, st, seed, theme, story, names, kids, places, warnings[],
     meta: {L, own} | null,  password,
     notes: [{index, place, kid, kidLabel, age, level, type, typeName, swap, title,
              puzzle, puzzleHtml, story:{chapter, scene, intro, tease}|null, intro:{names,text}|null,
              piece:[{n, letter}]|null, adult}],
     final: {kind:'place'|'meta'|'puzzle', title, age, kidLabel, level, endText, to, pw, typeName,
             words (meta), puzzle (puzzle), adult}
   } */
(function(TH){
const {hs,rngFrom}=TH.util, t=TH.t;

/* ---------- levels: 0 (pre-reader) .. 4 ---------- */
// one profile per age from 3 to 18, and one adult profile for 19-120: [puzzle level (structure 0..4), fine difficulty 0..1 inside it]
const AGE={3:[0,.15],4:[0,.45],5:[0,.8],6:[1,.3],7:[1,.75],8:[2,.3],9:[2,.75],10:[3,.2],11:[3,.5],12:[3,.8],13:[4,.1],14:[4,.25],15:[4,.4],16:[4,.55],17:[4,.7],18:[4,.85]};
// puzzle types whose difficulty grows inside a level (bigger maze, longer code, more steps); preferred when a note is made harder
const SCALES=new Set(['maze','arrows','seq','lock','anagram','atbash','keyboard','trivia','cross','shift','impostor','math','symbol']);
const ADULT=19,EXPERT=20;// EXPERT is reachable only with the note's "harder" button
const tierOf=a=>+a>=ADULT?ADULT:Math.max(3,Math.min(18,Math.round(+a)||8));
const lvOfTier=t=>t>=ADULT?4:AGE[t][0], dfOfTier=t=>t>=ADULT?1:AGE[t][1];
const base=a=>lvOfTier(tierOf(a));
const ageDf=a=>dfOfTier(tierOf(a));
/* difficulty 1..10 is relative to the age: 1-2 drop a level, 9-10 add one, and df (0..1) fine-tunes each puzzle */
const dnOf=(st,kid)=>+(kid&&kid.diff)||+st.diffN||5;
function forAge(age,st,dn){if(age<6)return 0;const b=base(age);dn=dn||+st.diffN||5;const s=dn<=2?-1:dn>=9?1:0;return Math.max(0,Math.min(4,b+s))}
const dfOf=dn=>(dn-1)/9;
TH.levels={base,forAge,dnOf,dfOf,tierOf,ageDf,ADULT,EXPERT,MAX:4};

// the place parser of the current language
TH.place={parse:raw=>(TH.data[TH.i18n.lang]||TH.D()).parsePlace(raw)};
const WORK_RE=/(^|\s)[הב]?(משרד|צוות|עבודה|חברה|כנס|הנהלה|עובדים)(\s|$)/;
const OFFICE_PLACES='ליד ה[מדפסת]\nבמטבחון ליד מכונת ה[קפה]\nמתחת ל[מקלדת]\nבתוך ה[מגירה] העליונה\nליד ה[לוח] בחדר הישיבות\nמאחורי ה[עציץ] בכניסה';
/* ---------- addressing the players: girls (f), boys (m), both (x) ---------- */
const FEM={'מכירים':'מכירות','מצליחים':'מצליחות','לכבודכם':'לכבודכן','מתאמנים':'מתאמנות','חוגגים':'חוגגות','קרובים':'קרובות','הגדולים':'הגדולות','לקטנים':'לקטנות','נתקעים':'נתקעות','כולם':'כולן','בזכותכם':'בזכותכן','אתם':'אתן','לכם':'לכן','אתכם':'אתכן','שלכם':'שלכן','בכם':'בכן','מכם':'מכן','עליכם':'עליכן','אליכם':'אליכן','לפניכם':'לפניכן','כולכם':'כולכן','בשבילכם':'בשבילכן','אצלכם':'אצלכן','ידיכם':'ידיכן',
 'גיבורים':'גיבורות','הגיבורים':'הגיבורות','גיבורי':'גיבורות','אמיצים':'אמיצות','חכמים':'חכמות','מוכנים':'מוכנות','מבטיחים':'מבטיחות','חוקרים':'חוקרות','חוקרי':'חוקרות','בלשים':'בלשיות','בלשי':'בלשיות',
 'יכולים':'יכולות','צריכים':'צריכות','מתקרבים':'מתקרבות','נמצאים':'נמצאות','היחידים':'היחידות','שומרי':'שומרות','ממשיכים':'ממשיכות','קוראים':'קוראות','עומדים':'עומדות','אומרים':'אומרות','מתחילים':'מתחילות',
 'יודעים':'יודעות','מגיעים':'מגיעות','מחפשים':'מחפשות','רואים':'רואות','שודדי':'שודדות','אבירים':'אבירות','אסטרונאוטים':'אסטרונאוטיות','קוסמים':'קוסמות','שחקנים':'שחקניות','חברים':'חברות','ילדים':'ילדות',
 'עוזרים':'עוזרות','זזים':'זזות','כותבים':'כותבות','מזלכם':'מזלכן','מרכיבים':'מרכיבות','ברוכים':'ברוכות','הבאים':'הבאות','נשבעים':'נשבעות','מנחשים':'מנחשות','פותחים':'פותחות','סופרים':'סופרות','מסתכלים':'מסתכלות','הולכים':'הולכות','חושבים':'חושבות','מבינים':'מבינות','שומעים':'שומעות','צועדים':'צועדות','צוללים':'צוללות','סיירים':'סיירות','צעירים':'צעירות','גדולים':'גדולות','קטנים':'קטנות','עובדים':'עובדות','מנצחים':'מנצחות','אלופים':'אלופות','מצוינים':'מצוינות','גאים':'גאות','זוכרים':'זוכרות','פותרים':'פותרות','רצים':'רצות','משחקים':'משחקות','מוזמנים':'מוזמנות','בטוחים':'בטוחות','חוששים':'חוששות'};
const PAST=new Set('פתחתם הקלדתם הוכתרתם עצרתם התחלתם הצלחתן פענחתם פיענחתם הצלחתם מצאתם פתרתם הגעתם אספתם גיליתם ניסיתם סיימתם עשיתם שמרתם עזרתם החזרתם הבאתם ראיתם שמעתם עברתם הוכחתם זכרתם קיבלתם הצלתם השלמתם חשבתם הצלחתם אתם'.split(' '));
function genWord(w,g){if(g!=='f')return w;if(FEM[w])return FEM[w];for(const k of [1,2]){const a=w.slice(0,k),b=w.slice(k);if(/^[ובלשהכ]+$/.test(a)&&b.length>=3){if(FEM[b])return a+FEM[b];if(PAST.has(b))return a+b.slice(0,-1)+'ן'}}
 if(PAST.has(w))return w.slice(0,-1)+'ן';return w}
// girls: every Hebrew word in the text (never inside tags); both: the team's name in both forms
TH.gender={text(s,g){if(g!=='f')return s;let prev='';return String(s).replace(/[א-ת]+/g,w=>{const third=/^[ושכ]?ה[א-ת]{2,}ים$/.test(prev)&&!/^ה(גיבורים|בלשים|חוקרים|גדולים|קטנים|ילדים)$/.test(prev);prev=w;return third?w:genWord(w,g)})},
 html(h,g){if(g==='x')return String(h).replace(/שבועת הגיבורים(?! וה)/g,'שבועת הגיבורים והגיבורות').replace(/מוכנים\?/g,'מוכנים ומוכנות?');return g==='f'?String(h).replace(/>([^<]+)</g,(m,x)=>'>'+TH.gender.text(x,g)+'<'):h},
 both(who){const w=String(who).split(' ');const a=w[0];const f=FEM[a]||(/ים$/.test(a)?a.slice(0,-2)+'ות':/י$/.test(a)?a.slice(0,-1)+'ות':null);if(!f||f===a)return who;
  return /י$/.test(a)?a+' ו'+f+(w.length>1?' '+w.slice(1).join(' '):''):a+' ו'+f+(w.length>1?' '+w.slice(1).join(' '):'')}};
TH.place.OFFICE=OFFICE_PLACES;TH.place.WORK_RE=WORK_RE;
const WORK_EN=/\b(office|team|work|staff|offsite|colleagues|company|conference|workplace)\b/i;
const isWork=s=>WORK_RE.test(s||'')||WORK_EN.test(s||'');
TH.place.list=st=>{let s=st.places;if(st.theme==='other'&&isWork(st.themeOther)&&TH.store&&s===TH.store.DEFAULTS.places)s=TH.D().OFFICE_PLACES||OFFICE_PLACES;return s.split('\n').map(s=>s.trim()).filter(Boolean)};

/* school grade (1..6) for lesson mode: chosen, or from the age */
const gradeOf=(st,age)=>+st.grade>0?+st.grade:Math.max(1,Math.min(8,Math.round(age)-5));
/* long game: text ciphers encode a whole sentence instead of the place; every other type gets its "more" setting */
const LONG_CAP={mathgrade:15,engspell:11,symbol:40,shift:40,atbash:80,mirror:80,math:26,morse:30,pigpen:30,phone:30};
// depth by default: mirror writing and Atbash always carry a whole message (~15 words) from age 7
const DEEP={mirror:1,atbash:1};
function longPlace(p,type,lv,r,big,word,pool){
 const cap=LONG_CAP[type];if(!cap||lv<2)return null;
 const D=TH.D();const S=(word&&D.LONGS_M)||(big&&pool&&pool.length&&pool)||(big&&D.LONGS_L)||D.LONGS||[];if(!S.length)return null;
 const text=S[Math.floor(r()*S.length)].replace('{מילה}',word||'').replace('{מקום}',p.text.replace(/[\[\]]/g,''));
 if(word&&D.letters(text).length>cap)return longPlace(p,type,lv,r,big,null,pool);
 if(pool&&big&&D.letters(text).length>cap)return longPlace(p,type,lv,r,big);
 if(D.letters(text).length>cap)return big?longPlace(p,type,lv,r,false):(p.kw?Object.assign({},p,{kw:null,pre:'',post:''}):null);
 return Object.assign({},p,{text,kw:null,pre:'',post:''});
}

/* per-note tweaks from the note toolbar: {lv:-2..2, th:themeId, look:styleId, ctx:0..2}, keyed like swaps */
const noteOpt=(st,i,text)=>((st.noteOpts||{})[i+'|'+text])||{};
/* theme "world": arrival lines that put each hiding place inside the theme (country/city typed in "other", or the parasha) */
function worldOf(st){
 const W=TH.D().WORLDS;if(!W)return null;
 if((st.subject==='parasha'||st.theme==='parasha')&&TH.D().PARASHOT){const n=TH.D().PARASHOT[st.parasha!=null?+st.parasha:TH.D().parashaNow()];const f=W.parasha&&W.parasha[n];if(f)return {name:n,frames:f,greet:[],words:[],once:true}}
 if(st.theme==='other'){const v=(st.themeOther||'').trim();if(!v)return null;
  const k=Object.keys(W.places||{}).find(k=>k===v)||Object.keys(W.places||{}).find(k=>v.includes(k)||k.includes(v));
  if(k){const H=(TH.D().PLACE_HEROES||{})[k]||{};return Object.assign({name:k},W.places[k],{stations:H.stations,secrets:H.secrets})}}
 return null;
}
function arrival(world,prev,i,ctx,r){
 if(!world||!ctx||!prev)return null;
 const pk=a=>a&&a.length?a[Math.floor(r()*a.length)]:'';
 const g=pk(world.greet);
 // a country/city expedition: each note is a station of the journey (the story's chapter line happens there)
 const stn=world.stations&&world.stations.length?world.stations[i%world.stations.length]:null;
 const place=prev.replace(/[\[\]]/g,'');
 // a parasha has only a few frames: each one is used once, in order, never repeated
 const fr=world.once?(world.frames[i-1]||null):pk(world.frames);
 if(!stn&&!fr)return null;
 const line=(g?g+' ':'')+(stn?t('note.arrivedStn',{place,icon:stn.icon,n:i+1,name:stn.name}):world.once?t('note.arrivedPar',{place,frame:fr.replace(/^(ממש )?(כמו|כאילו|שבו|שבה|שממנו|ומכאן) /,'')}):t('note.arrived',{place,frame:fr}));
 const extra=(stn?stn.detail:'')+(ctx>=2?(stn?' · ':'')+(world.words&&world.words.length?t('note.word',{w:pk(world.words)}):pk(world.frames)):'');
 return {line,extra};
}

/* ---------- plan ---------- */
function plan(st){
 const P=TH.puzzles;
 const places=TH.place.list(st).map(TH.place.parse);
 const kids=st.mode==='family'?st.kids.filter(k=>k.age):[];
 const notes=[];const count={};let prev=null,prev2=null,prevF=null;
 const allowed=P.available().filter(d=>st.types[d.id]!==false&&!d.special&&(!d.needsClaude||st.claudeOn)&&!(st.easy&&d.hardRead)).map(d=>d.id);
 const ctx={claude:st.claudeOn,st};
 // the parasha theme asks questions on the portion itself instead of general knowledge
 if(st.theme==='parasha'&&!(st.subject&&st.subject!=='none')){for(const x of ['trivia','cross']){const k=allowed.indexOf(x);if(k>=0)allowed.splice(k,1)}allowed.push('parashaq');if(P.get('parashatf'))allowed.push('parashatf')}
 const personal=!(st.subject&&st.subject!=='none')&&P.get('personal')&&TH.pz.personalQs&&TH.pz.personalQs(st).length;
 if(personal)allowed.push('personal');
 // lesson mode: every note practises one school subject (types that declare subject:'math' / 'english')
 const subj=st.subject&&st.subject!=='none'?st.subject:null;
 const sPool=subj?P.available().filter(d=>d.subject===subj&&!(st.easy&&d.hardRead)).map(d=>d.id):[];
 let bank=0;// questions used so far from a lesson bank (parasha), so notes never repeat one
 const N=places.length;
 const climax=N>=3?N-1:-1;
 places.forEach((p,i)=>{
  const kid=kids.length?kids[i%kids.length]:null;
  const age=kid?+kid.age:+st.age;
  const dn=dnOf(st,kid);const b=base(age);let lv=forAge(age,st,dn);
  const lo=age<6?0:Math.max(0,b-1),hi=age<6?0:Math.min(4,b+1);
  // the first note warms up: a level lower for kids, an easier version of the same level from age 10
  let dAdj=0;if(i===0){if(age<10)lv=Math.max(lo,lv-1);else dAdj=-.25}else if(i===climax){if(lv<hi)lv++;else dAdj=.15}
  const no=noteOpt(st,i,p.text);
  // the note's easier/harder buttons walk the age ladder two years per click: down to the level of a 3-year-old, up past adults to "experts"
  let tier=tierOf(age),dfB=ageDf(age);
  // easier/harder moves between 5 levels inside the same age: language and content stay for that age, the puzzle gets easier or harder
  let xp=false;const sL=Math.max(-5,Math.min(5,no.lv||0));
  // five steps each way: the fine size first, then the puzzle level, then content from a nearby age (ptier), never said on the page
  if(sL){dfB=Math.max(0,Math.min(1.5,dfB+.22*sL));if(sL<=-2)lv=Math.max(+age<=6||sL<=-3&&+age<=10?0:1,lv-(sL<=-4?3:sL<=-3?2:1));if(sL>=2){const up=sL>=4?3:sL>=3?2:1;if(lv+up<=4)lv+=up;else{lv=4;dAdj=.06*sL;xp=sL>=3}}}
  const grade=gradeOf(st,age);
  let cands=[];
  if(subj&&(age>=6||sPool.some(id=>P.get(id).allAges))){const sc={claude:st.claudeOn,st,grade,bankOff:bank};cands=sPool.filter(id=>{const d=P.get(id);return d.levels.includes(lv)&&d.fits(p,lv,sc)})}
  if(subj&&cands.length&&!cands.some(id=>(count[id]||0)<(N>15?Math.ceil(N/7):2)))cands=[];
  if(subj&&cands.length&&cands.every(id=>id===prev&&id===prev2))cands=[];
  if(!cands.length)cands=allowed.filter(id=>{const d=P.get(id);return d.levels.includes(lv)&&d.fits(p,lv,ctx)});
  if(!cands.length)cands=[lv===0?'maze':'mirror'];
  // no puzzle type more than twice in one game (a little more only past 15 notes), when there is any other choice
  {const lim=id=>N>15?Math.ceil(N/7):((subj||st.theme==='parasha')&&P.get(id).bank)?2:1;const fresh=cands.filter(id=>(count[id]||0)<lim(id));if(fresh.length)cands=fresh}
  // personal questions: at most one (two in long games), counting notes the user turned into their own question
  {const own=places.filter((pl,j)=>{const o=noteOpt(st,j,pl.text);return o.q&&o.q.q&&o.q.a}).length;const lim=N>=8&&TH.pz.personalQs(st).length>=2?2:1;if((count.personal||0)+own>=lim){let c2=cands.filter(id=>id!=='personal');
   // a repeated puzzle type is better than a second personal question
   if(!c2.length)c2=allowed.filter(id=>{const d=P.get(id);return id!=='personal'&&d.levels.includes(lv)&&d.fits(p,lv,ctx)});cands=c2.length?c2:[lv===0?'maze':'mirror']}}
  const rn=rngFrom(hs(st.seed+'|'+i+'|'+p.text+'|'+lv+(tier>=ADULT?'|A':tier>=12?'|'+tier:'')));
  const sk=(st.swaps||{})[i+'|'+p.text]||0;
  const fam=id=>P.get(id).family;
  const sc=cands.map(id=>[id,(count[id]||0)*12+(id===prev?100:0)+(fam(id)&&fam(id)===prevF?40:0)+(P.get(id).penalty||0)+(id==='parashaq'&&st.theme==='parasha'&&(count[id]||0)<2?-20:0)+(id==='parashatf'&&st.theme==='parasha'?-14:0)+(id==='personal'?((count[id]||0)<(N>=8&&TH.pz.personalQs(st).length>=2?2:1)?(i<=1?-30:-5):200):0)+(sL&&!(P.get(id).text||SCALES.has(id))?30:0)+(st.recent&&st.recent.includes(id)?14:0)+(tier>=ADULT&&P.get(id).levels.includes(1)?10:0)+(['trivia','cross'].includes(id)&&st.story!=='none'&&st.theme!=='none'?25:0)+rn()*8]).sort((a,b)=>a[1]-b[1]);
  // the game is planned without the per-note swaps, so swapping one note never changes the others
  let best=sc[0][0];
  if(best===prev&&!(subj&&P.get(best).bank&&best!==prev2)){const o=sc.find(x=>x[0]!==prev);if(o)best=o[0]}
  count[best]=(count[best]||0)+1;prev2=prev;prev=best;prevF=fam(best)||null;
  let type=best;const alts=sc.map(x=>x[0]).filter(x=>x!==best&&!P.get(x).bank&&x!=='personal');// a later swap never adds a second personal question
  // the note toolbar can pin a type: use it at this level, or the nearest level where it fits
  const pinCtx={claude:st.claudeOn,st,grade,bankOff:bank};
  const fitAt=(id,L)=>{const d=P.get(id);return d&&d.levels.includes(L)&&d.fits(p,L,pinCtx)};
  const pool=[...new Set(allowed.concat(sPool))];
  const altL=alts.map(id=>[id,lv]).concat(pool.filter(id=>id!==best&&!alts.includes(id)&&!P.get(id).bank&&!P.get(id).special).map(id=>[id,[lv,lv-1,lv+1].find(L=>L>=0&&L<=4&&(L>=1||+age<=6)&&(lv>0||L===0)&&fitAt(id,L))]).filter(x=>x[1]!=null));
  const typeOpts=pool.filter(id=>[lv,lv-1,lv+1].some(L=>L>=0&&L<=4&&fitAt(id,L))).map(id=>({id,name:P.get(id).name,fit:fitAt(id,lv)}));
  if(no.type&&no.type!==type){const L=[lv,lv-1,lv+1].find(L=>L>=0&&L<=4&&fitAt(no.type,L));if(L!=null){type=no.type;lv=L}}
  else if(!no.type&&no.keep&&no.keep!==type&&P.get(no.keep)&&!P.get(no.keep).bank&&fitAt(no.keep,lv)){count[type]--;type=no.keep;count[type]=(count[type]||0)+1}if(no.q&&no.q.q&&no.q.a){if(!/^(personal|parashaq|quiz_)/.test(type))type='personal';
   // the user's own question: answers lead to places in plain words; a code only after "harder"
   if(type==='personal')lv=sL>0?Math.min(4,1+sL):Math.min(lv,1)}const bankOff=bank;if(P.get(type).bank)bank+=P.get(type).bank;
  notes.push({p,kid,age,lv,lv0:lv,best,type,sk,alts:altL,q:no.q&&no.q.q&&no.q.a?no.q:null,df:Math.max(0,Math.min(sL>0?1.5:1,dfB+(dn-5)*.07+dAdj)),tier,ptier:Math.max(3,Math.min(EXPERT,tier+sL)),adult:tier>=ADULT,expert:xp||tier===EXPERT,grade,sL,bankOff,typeOpts,pinned:!!no.type,vb:no.vb||0,vd:no.vd||0});
 });
 // a swapped note takes a type no other note in this game uses, so the swap is visible and the game keeps one note per style
 // easier/harder that would not change anything visible: the app asks again with vb, and the note moves to another puzzle in that direction
 notes.forEach((n,i)=>{if(!n.vb||!(n.sL||n.vd)||n.pinned||n.sk||!n.alts.length)return;const used=new Set(notes.filter((x,j)=>j!==i).map(x=>x.type).concat(n.type));const up=n.vd?n.vd>0:n.sL>0;
  let fr=n.alts.filter(x=>!used.has(x[0])&&(up?x[1]>=n.lv0:x[1]<=n.lv0));if(!fr.length)fr.push(...n.alts.filter(x=>!used.has(x[0])));if(!fr.length)return;const c=fr[(n.vb-1)%fr.length];n.type=c[0];n.lv=up?Math.max(n.lv,c[1]):Math.min(n.lv,c[1])});
 notes.forEach((n,i)=>{if(!n.sk||n.pinned||!n.alts.length)return;const used=new Set(notes.filter((x,j)=>j!==i).map(x=>x.type));const fr=n.alts.filter(x=>!used.has(x[0]));const L=fr.concat([[n.best,n.lv0]]);const c=L[(n.sk-1)%L.length];n.type=c[0];n.lv=c[1]});
 if(st.longc&&st.longc!=='none'&&N){
  let ci=N-1;if(notes[ci].lv<2){const el=notes.map((n,i)=>i).filter(i=>notes[i].lv>=2);ci=el.length?el[el.length-1]:-1}
  if(ci>=0)notes[ci].type='longc';
 }
 // styles already in the game: question pages choose a way of hiding the places that is not one of them
 TH.pz.usedStyles=new Set(notes.map(n=>n.type==='longc'?(st.longc==='atbash'?'atbash':'mirror'):n.type));
 return {places,kids,notes};
}

/* ---------- rhymed riddles from Claude (only inside claude.ai) ---------- */
async function claudeRiddles(rh,th,warnings){
 let ok=false;
 try{
  const sample=await window.claude?.use?.('sample');
  if(sample){
   const ask=rh.map((n,j)=>({id:j,place:n.p.text,age:Math.round(n.age)}));
   const res=await sample.json(t('claude.rhymePrompt',{theme:th.name||th.who,items:JSON.stringify(ask)}),{modelTier:'default'});
   const arr=Array.isArray(res)?res:(res?.items||[]);
   rh.forEach((n,j)=>{const it=arr.find(x=>x&&x.id===j);if(it&&typeof it.riddle==='string'&&it.riddle.trim()){n.riddle=it.riddle}});
   ok=true;
  }
 }catch(e){}
 rh.forEach(n=>{if(!n.riddle)n.type=n.lv<=1?'maze':'symbol'});
 if(!ok)warnings.push(t('warn.claudeFailed'));
}

// the password's letters are dealt to the notes in a random order (fixed by the game's seed), so note 1 doesn't hold the first letters
function metaPieces(pw,n,seed){
 const L=TH.D().letters(pw);const own=[...Array(n)].map(()=>[]);const ord=TH.util.shuffle(rngFrom(hs(String(seed)+'#pieces#'+pw)),L.map((l,j)=>j));
 ord.forEach((j,k)=>{const i=L.length<=n?Math.round(k*(n-1)/Math.max(1,L.length-1)):Math.floor(k*n/L.length);own[Math.min(n-1,i)].push(j)});own.forEach(a=>a.sort((x,y)=>x-y));
 return {L,own};
}

/* ---------- cross-read: the whole game is read once before it is shown ----------
   no headline, story line or arrival line twice; and a note whose puzzle shows the hiding place in plain
   text (from age 6) is recorded in model.qa, so tests can catch it */
// story lines for young players (7 and under, read aloud by a parent): the first sentence only, so the note stays short
function simple(line,age){if(!line||!(+age<=7))return line;const m=line.match(/^.+?[.!?…][״"]?(?=\s|$)/);if(!m||m[0].length<12)return line;const q=(m[0].match(/["״]/g)||[]).length;return q%2?line:m[0]}
// story texts for the audience: adults don't play "at home"; the oath is read together, in plural; little ones get a short opening
const FIN={'ץ':'צ','ך':'כ','ם':'מ','ן':'נ','ף':'פ'};
const plur=(w,g)=>{const b=w.slice(0,-1)+(FIN[w.slice(-1)]||w.slice(-1));return g==='f'?(/ה$/.test(w)?w.slice(0,-1)+'ות':b+'ות'):b+'ים'};
function adaptStory(s,aud,age,g){
 const fix=x=>typeof x!=='string'?x:(aud==='a'?x.replace(/ בבית(?=[ ,.])/g,'').replace(/לאבא או לאמא/g,'למנחה המשחק'):x).replace(/^אני מבטיח\/ה /,'אנחנו מבטיחים ').replace(/^אני, ([^ ]+)\/ת /,'אנחנו, ');
 const oathFix=x=>typeof x!=='string'?x:fix(x).replace(/(^|[\sוש])אני(?=\s)/g,'$1אנחנו').replace(/([א-ת]+)\/[הת](?![א-ת])/g,(m,w)=>plur(w,g==='f'?'f':'m'));
 const o=Object.assign({},s);['open','end','title'].forEach(k=>{o[k]=fix(s[k])});o.oath=oathFix(s.oath);['ch','sc'].forEach(k=>{if(Array.isArray(s[k]))o[k]=s[k].map(fix)});
 if(+age<=6&&o.open){const ss=o.open.match(/[^.!?]+[.!?]+/g);if(ss&&ss.length>2)o.open=ss.slice(0,2).join('').trim()}
 return o}
// text sanity: no leftover placeholders, slashes or app hints, no word said twice in a row; returns the fixed text
function tidy(s){if(typeof s!=='string')return s;return s.replace(/\{(?!מי\})[^}]*\}/g,'').replace(/\b(undefined|null|NaN)\b/g,'').replace(/([א-ת]+)\/[הת](?![א-ת])/g,'$1')
 .replace(/(^|[\s,!])([א-ת]{2,})\s+\2(?=[\s,!.]|$)/g,'$1$2').replace(/\s{2,}/g,' ').replace(/\s+([,.!?])/g,'$1').trim()}
function crossRead(m,hasStory){
 m.qa=[];
 if(m.story){const s=m.story=Object.assign({},m.story);['open','oath','end','title'].forEach(k=>{s[k]=tidy(s[k])})}
 m.notes.forEach(n=>{n.title=tidy(n.title);if(n.story){n.story.chapter=tidy(n.story.chapter);n.story.intro=tidy(n.story.intro)}if(n.arrive)n.arrive.line=tidy(n.arrive.line);
  if(/\b(undefined|NaN)\b|\{[^מ}"][^}]*\}/.test(n.puzzleHtml||''))m.qa.push({note:n.index+1,type:n.type,issue:'broken text in puzzle'})});
 const ON=TH.t('story.onChs').split('|');let on=0;
 const seen={t:new Set(),c:new Set(),a:new Set()};
 m.notes.forEach((n,i)=>{
  if(hasStory&&seen.t.has(n.title))n.title=TH.t('note.nth',{n:i+1});seen.t.add(n.title);
  if(n.story&&n.story.chapter){if(seen.c.has(n.story.chapter)){n.story.chapter=ON[on++%ON.length];n.story.scene=false;n.title=TH.t('story.onHd')+(on>1?' '+on:'')}seen.c.add(n.story.chapter)}
  if(n.arrive){if(seen.a.has(n.arrive.line))n.arrive=null;else seen.a.add(n.arrive.line)}
  if(n.arrive&&n.type==='parashaq'&&n.puzzle&&n.puzzle.extra){const q=n.puzzle.extra;const ans=q.slice(q.indexOf('?')+1).split(/\s+/).map(w=>w.replace(/^[ובלמה]/,'')).filter(w=>w.length>=3&&w!=='את');if(ans.some(w=>n.arrive.line.includes(w)))n.arrive=null}
  const sty=/class="mirror|pq-mir/.test(n.puzzleHtml||'')?'mirror':n.type;if(!/^(parashaq|parashatf|quiz|personal)/.test(n.type)||sty==='mirror'){if(seen.s&&seen.s.has(sty))m.qa.push({note:i+1,type:n.type,issue:'style twice: '+sty});(seen.s||(seen.s=new Set())).add(sty)}
  const plain=(n.puzzleHtml||'').replace(/<[^>]+>/g,' ');
  if(n.story&&n.story.intro){const head=plain.replace(/\s+/g,' ').slice(0,90);if(n.story.intro.split(/[\s,.!?]+/).filter(w=>w.length>=4&&head.includes(w)).length>=2)n.story.intro=''}
  if(n.story&&n.story.intro){const k=n.story.intro.replace(/[.!?…]+$/,'').trim().slice(0,14);if(k.length>=8&&plain.replace(/\s+/g,' ').includes(k))n.story.intro=''}
  if(n.level>=1&&n.place&&n.place.text&&!['lock','logic'].includes(n.type)&&plain.includes(n.place.text))m.qa.push({note:i+1,type:n.type,issue:'place shown in plain text'});
 });
 // a story line must never give away the answer of a question on the same or a later note
 const has=(s,w)=>/[a-z]/i.test(w)?new RegExp('(^|[^a-z])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![a-z])','i').test(s):new RegExp('(^|[^א-ת])[ובלהש]?'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![א-ת])').test(s);
 m.notes.forEach((n,i)=>{const q=n.puzzle&&n.puzzle.q;if(!q||!q.a||q.a.length<2)return;m.notes.slice(0,i+1).forEach(x=>{if(x.story&&x.story.chapter&&has(x.story.chapter,q.a))x.story.chapter=x.story.chapter.split(/(?<=[.!?])\s+/).filter(y=>!has(y,q.a)).join(' ')})});
 m.notes.forEach((n,i)=>{if(n.story&&i<m.notes.length-1)n.story.tease=m.notes[i+1].title});
}

/* ---------- hunt: state + seed -> model ---------- */
async function hunt(st,seed){
 // parasha: personal details only when they were written for a parasha game (not left over from a birthday)
 if(st.theme==='parasha'&&st.pTheme&&st.pTheme!=='parasha')st=Object.assign({},st,{pName:'',pLikes:'',pFact:''});
 {const T=TH.cleanFree(st.themeOther),N=TH.cleanFree(st.pName),L=TH.cleanFree(st.pLikes),F=TH.cleanFree(st.pFact);
  const h=Object.assign({},T.hints,L.hints,F.hints,N.hints);
  st=Object.assign({},st,{themeOther:T.text,pName:N.text||(T.hints.name||''),pLikes:L.text,pFact:F.text,pHints:h});
  if(T.hints.bday){st.theme='birthday';st.themeOther=''}
  if(/^\d{1,3}$/.test(st.pFact)){h.age=+st.pFact;st.pFact=''}
  if(!st.pFact&&h.age&&st.pName)st.pFact=t(h.g==='f'?'pd.ageF':'pd.ageM',{name:st.pName,age:h.age})}
 const P=TH.puzzles;
 let th=TH.themes.forState(st);
 let story=TH.stories.forState(st);
 const {places,kids,notes}=plan(st);
 if(!places.length)throw new Error(t('err.noPlaces'));
 const names=kids.length?kids.map(k=>k.name).filter(Boolean).join(', '):(!st.useNames?'':st.names.trim());
 const warnings=[];

 const rh=notes.filter(n=>n.type==='rhyme');
 if(rh.length)await claudeRiddles(rh,th,warnings);

 const meta=st.fin!=='place'&&st.meta!==false;
 // little players (6 and under) get a short password: the shortest word (3+ letters) of the theme's password
 const youngest=Math.min(...(notes.map(n=>+n.age||99)));
 const work=/(^|\s)[הב]?(משרד|צוות|עבודה|חברה|כנס|ישיבת צוות|הנהלה|עובדים)(\s|$)/.test(st.themeOther||'')||WORK_EN.test(st.themeOther||'');
 const aud=youngest>=18||(work&&youngest>=13)?'a':(st.subject&&st.subject!=='none'?'t':'');
 // the game's world, for memory words and picture passwords
 const wkey=work?'office':st.theme==='other'&&TH.D().placeKey&&TH.D().placeKey((st.themeOther||'').trim())?'travel':TH.themes.alias(st).theme;TH.i18n.aud=aud;
 if(story)story=adaptStory(story,aud,youngest,st.gender);
 const pN=(st.pName||'').trim(),pF=(st.pFact||'').trim().replace(/[.!]*$/,'.');
 if(pN||st.pFact){const lead=pN?(st.theme==='birthday'?t('pd.leadBday',{name:pN}):t('pd.lead',{name:pN})):'';const tail=st.pFact?' '+pF:'';
  if(story)story=Object.assign({},story,{open:lead+story.open+tail});
  else th=Object.assign({},th,{intro:lead+th.intro+tail})}
 // what the child loves goes into the story itself: two short scenes, and a birthday ending with the name (only what the user wrote)
 {const LK=(st.pLikes||'').split(/[,،;\n]+/).map(x=>{const w=x.trim().replace(/[.!]+$/,'').split(/\s+/);const c=w.findIndex((y,i)=>i>0&&/^(עם|של|כש|כי|אצל|בגלל|כמו|יחד)$/.test(y));return (c>0?w.slice(0,c):w).slice(0,3).join(' ')}).filter(x=>x.length>=2);
  if(false&&story&&pN&&LK.length){const T=[];const l=LK[LK.length-1];story=Object.assign({},story,{sc:T.map(x=>x.split('{name}').join(pN).replace('{like}',l)),psc:true})}
  if(story&&pN&&st.theme==='birthday')story=Object.assign({},story,{end:story.end+' '+t('pd.endBday',{name:pN})})}
 const STOPW=new Set(['שלנו','היה','פה','על','גדול','גדולה','הו','יו','שמח','פעם','ובחזרה','נפתרה']);
 const shortPw=w=>{const ws=w.split(/\s+/).map(x=>x.replace(/^ה(?=.{3})/,'')).filter(x=>{const n=TH.D().letters(x).length;return n>=3&&n<=5&&!STOPW.has(x)}).sort((a,b)=>a.length-b.length);return th.pwKid||ws[0]||t('pw.fallback')};
 const PP=TH.D().PICPW||{};const pics=meta&&youngest<=6&&!st.password.trim()?(PP[wkey]||PP['']):null;
 const pw=st.password.trim()||(!pics&&pN&&st.theme==='birthday'&&youngest>6?t('pd.pwBday',{name:pN}):null)||(pics?pics.map(x=>x[1]).join(', '):youngest<=6?shortPw(th.pw):th.pw);
 const mp=meta?(pics?Object.assign(metaPieces(TH.D().AB.slice(0,3).join(''),notes.length,st.seed),{L:pics.map(x=>x[0])}):metaPieces(pw,notes.length,st.seed)):null;
 const hd=story?(story.hd||[]):[];
 // the story's chapters are spread over the notes in order (headline and chapter always share an index);
 // with more notes than chapters, the extra notes get a neutral "keep going" line instead of repeating one
 const NN=notes.length,CL=story?(story.ch||[]).length:0;
 const chIdx=i=>{if(!CL)return -1;if(NN<=CL)return NN<2?0:Math.round(i*(CL-1)/(NN-1));const k=Math.floor(i*CL/NN);return i>0&&Math.floor((i-1)*CL/NN)===k?-1:k};
 const headOf=i=>{const k=chIdx(i);return k>=0&&hd[k]?hd[k]:t('story.onHd')};
 const world=worldOf(st);let recall=null;
 const likeWords=(st.pLikes||'').split(/[,،;\n]+/).map(x=>x.trim()).filter(x=>/^([א-ת]{3,7}|[A-Za-z]{3,8})$/.test(x));
 const model={version:TH.version,lang:TH.i18n.lang,aud,st,seed,theme:th,story,names,kids,places,warnings,meta:mp,password:pw,notes:[],final:null};

 const twI=story&&st.theme!=='parasha'&&notes.length>=4?Math.round(notes.length*2/3)-1:-1;
 notes.forEach((n,i)=>{
  const no=noteOpt(st,i,n.p.text);
  const nTh=no.th&&no.th!==st.theme&&TH.themes.get(no.th)?TH.themes.forState(Object.assign({},st,{theme:no.th})):null;
  const nStory=nTh&&story?TH.stories.forState(Object.assign({},st,{theme:no.th})):null;
  const ctxLv=no.ctx!=null?no.ctx:(world?1:0);
  if(n.kid)n.kidLabel=n.kid.name?t('note.forKid',{name:n.kid.name,age:n.kid.age}):t('note.forAge',{age:n.kid.age});
  const r=rngFrom(hs(st.seed+'#'+i+'#'+n.p.text+'#'+n.lv+'#'+n.type+(n.sk?'#s'+n.sk:'')+(n.sL?'#L'+n.sL:'')));
  const def=P.get(n.type);
  let pp=n.p,df=n.df;
  const lr=()=>rngFrom(hs(st.seed+'#long#'+i+'#'+n.p.text));
  // the first deep message of the hunt plants a word that the final note asks for
  const want=!recall&&(DEEP[n.type]||(st.longGame&&LONG_CAP[n.type]>=36))&&i<notes.length-1?(a=>a[Math.floor(lr()()*a.length)])(likeWords.length?likeWords:(TH.D().RECALL_T||{})[wkey]||TH.D().RECALL):null;
  // the user's own secret message (note editor) replaces the generated text for cipher types
  if(no.msg&&def.text){pp=Object.assign({},n.p,{text:no.msg,kw:null,pre:'',post:''})}
  else if(n.sL>=1&&def.text&&!DEEP[n.type]&&(LONG_CAP[n.type]||0)>=20){pp=longPlace(n.p,n.type,n.lv,lr(),true,null,world&&world.secrets)||n.p}
  else if((st.longGame||DEEP[n.type])&&!(n.sL<=-1&&!st.longGame)){if(st.longGame)df=Math.max(df,.9);pp=longPlace(n.p,n.type,n.lv,lr(),true,want,world&&world.secrets)||n.p;if(want&&pp.text.includes(want))recall={word:want,note:i+1}}
  TH.pz.bare=n.lv>=3;TH.pz.huntPlaces=notes.map(x=>x.p.text);if(i===0){TH.pz.parUsed=new Set();TH.pz.perUsed=new Set()}TH.pz.crossTier=n.ptier;
  const chapter=story&&!nStory&&chIdx(i)>=0?story.ch[chIdx(i)]:'';
  const res=def.make(pp,n.lv,r,{st,theme:th,note:n,df,grade:n.grade,age:n.age,tier:n.ptier,ktier:n.ptier,adult:n.adult,expert:n.expert,chapter});
  TH.pz.bare=false;
  if(pp!==n.p&&!res.extra&&!def.solution)res.extra=pp.text;
  const sc=twI!==i&&story&&story.sc&&(story.psc||!story.name&&+n.age>7)&&i%3===1&&n.type!=='longc'?story.sc[Math.floor(i/3)%story.sc.length]:'';
  model.notes.push({
   index:i,place:n.p,kid:n.kid,kidLabel:n.kidLabel,age:n.age,level:n.lv,type:n.type,swap:n.sk,
   typeName:n.type==='personal'&&n.q?t('nt.ownQ'):def.name,
   title:story?headOf(i):(i===0?t('note.first'):t('note.nth',{n:i+1})),
   puzzle:res,puzzleHtml:res.html,
   twist:twI===i,story:story?{twist:twI===i?(tw=>simple(Array.isArray(tw)?tw[hs(st.seed+'#tw')%tw.length]:tw,n.age))(TH.D().TWIST[wkey]||TH.D().TWIST['']):'',chapter:(b=>sc?b+' '+sc:simple(b,n.age))(nStory?nStory.ch[i%nStory.ch.length]:(chIdx(i)>=0?story.ch[chIdx(i)]:t('story.onCh'))),scene:!!sc,intro:(n.q||sc||twI===i?'':def.intro)||'',tease:i<notes.length-1?headOf(i+1):t('note.teaseLast')}:null,
   plain:pp.text,cipher:!!def.text,userMsg:!!(no.msg&&def.text),userStory:no.story!=null?no.story:null,
   typeOpts:n.typeOpts,pinned:n.pinned,deco:nTh?nTh.deco:null,look:no.look||null,lvAdj:n.sL||0,tier:n.tier,ctx:ctxLv,hasWorld:!!world,
   arrive:arrival(world,i>0?notes[i-1].p.text:null,i,ctxLv,rngFrom(hs(st.seed+'#arr#'+i+'#'+n.p.text+'#'+ctxLv))),
   intro:!story&&i===0?{names,text:th.intro}:null,
   piece:mp&&mp.own[i].length?mp.own[i].map(j=>({n:j+1,letter:mp.L[j]})):null,
   adult:n.lv===0
  });
 });

 // final note
 const maxAge=kids.length?Math.max(...kids.map(k=>+k.age)):+st.age;const minAge=kids.length?Math.min(...kids.map(k=>+k.age)):+st.age;
 const flv=forAge(maxAge,st);
 const fin={title:st.fin==='place'?t('final.titlePlace'):t('final.titlePw'),age:minAge,kidLabel:kids.length?t('final.forAll'):'',level:flv,endText:st.fin!=='place'?t('final.almost'):(story?story.end:th.end),storyEnd:story&&st.fin!=='place'?story.end:'',adult:flv===0};
 if(st.fin==='place'){fin.kind='place';fin.typeName=''}
 else{
  fin.to=st.toWhom.trim()||t(aud==='a'?'final.toAdult':'final.toDefault');fin.pw=pw;
  if(meta){fin.kind='meta';fin.words=TH.D().wordsOf(pw);fin.typeName=t('final.typeMeta');if(pics)fin.pics=pics.map(x=>x[0])}
  else{
   const useMath=flv>=2&&(notes.filter(n=>n.type==='math').length<=notes.filter(n=>n.type==='symbol').length);
   const r=rngFrom(hs(st.seed+'fin'+pw+flv));
   fin.kind='puzzle';
   fin.puzzle=useMath?P.get('math').text(pw,Math.min(flv,2),r):P.get('symbol').text(pw,Math.max(1,Math.min(flv,2)),r);
   fin.typeName=useMath?t('final.typeMath'):t('final.typeSymbol');
  }
 }
 if(recall)fin.recall=recall;
 model.final=fin;
 crossRead(model,!!story);
 return model;
}

/* build = hunt + the default renderer (what the app shows and prints) */
async function build(st,seed,renderer){
 const model=await hunt(st,seed);
 const html=TH.renderers.get(renderer||'notes').render(model);
 return {html,count:model.notes.length+1,kids:model.kids,model,warnings:model.warnings};
}

TH.engine={plan,hunt,build,metaPieces,gradeOf,worldOf,capOf:type=>LONG_CAP[type]||24};
})(window.TH);
