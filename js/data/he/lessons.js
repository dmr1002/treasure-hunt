/* Lesson mode content (Hebrew UI): school-grade arithmetic and an English vocabulary bank.
   Every generator returns an exercise whose answer is v (1..22), the letter's place in the alphabet,
   so a lesson puzzle can encode any place. To add a subject: a bank here + puzzle files with subject:'<id>'. */
(function(TH){
const D=TH.data.he;
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pickA=(r,a)=>a[Math.floor(r()*a.length)];

/* ---------- arithmetic by grade: exercise text whose answer is v ---------- */
function mathEx(v,grade,r){
 const g=Math.max(1,Math.min(6,grade|0)),opts=[];
 if(g===1){
  if(v<=10&&v>=2){const a=ri(r,1,v-1);opts.push(`${a} + ${v-a}`)}
  if(v<=20){const b=ri(r,1,Math.max(1,20-v));opts.push(`${v+b} − ${b}`)}
  if(v>10){const a=ri(r,v-10,10);opts.push(`${a} + ${v-a}`)}
 }
 if(g===2){
  const b=ri(r,11,70);opts.push(`${v+b} − ${b}`);
  const a=ri(r,1,v);const c=ri(r,2,9);opts.push(`${a+c} + ${v-a} − ${c}`);
  if(v%2===0)opts.push(`${v/2} + ${v/2}`);
  if(v<=20&&v%2===0)opts.push(`2 × ${v/2}`);
 }
 if(g===3){
  for(let a=2;a<=10;a++)if(v%a===0&&v/a>=2&&v/a<=10){opts.push(`${a} × ${v/a}`);break}
  const d=ri(r,2,9);opts.push(`${v*d} ÷ ${d}`);
  const a=ri(r,2,5),b=Math.floor((v-1)/a);if(b>=2)opts.push(`${a} × ${b} + ${v-a*b}`);
 }
 if(g===4){
  const d=ri(r,6,12);opts.push(`${v*d} ÷ ${d}`);
  const a=ri(r,3,9),b=ri(r,3,9),c=a*b-v;if(c>0)opts.push(`${a} × ${b} − ${c}`);
  const e=ri(r,11,19);opts.push(`${v*e} ÷ ${e}`);
  for(const c2 of [2,3,4])if(v%c2===0&&v/c2>=3){const s=v/c2,x=ri(r,1,s-1);opts.push(`(${x} + ${s-x}) × ${c2}`);break}
 }
 if(g===5){
  opts.push(`½ מתוך ${2*v}`);opts.push(`⅓ מתוך ${3*v}`);
  if(v%3===0)opts.push(`¾ מתוך ${v/3*4}`);
  if(v%2===0)opts.push(`⅖ מתוך ${v/2*5}`);
  if(v%5===0)opts.push(`2.5 × ${v/2.5}`);
  opts.push(`0.5 × ${2*v}`);
  const d=ri(r,13,30);opts.push(`${v*d} ÷ ${d}`);
 }
 if(g===6){
  opts.push(`25% מתוך ${4*v}`);opts.push(`10% מתוך ${10*v}`);opts.push(`20% מתוך ${5*v}`);
  if([1,4,9,16].includes(v))opts.push(`${Math.sqrt(v)}²`);
  const a=ri(r,2,15);opts.push(`(−${a}) + ${v+a}`);
  opts.push(`1.5 × ${2*v} ÷ 3`);
  if(v%3===0)opts.push(`0.75 × ${v/3*4}`);
 }
 const ok=opts.filter(o=>!/\.\d{2,}|NaN|undefined/.test(o));
 return pickA(r,ok.length?ok:[`${v}`]);
}

/* word problems: {t: template, f(v,r) -> values or null}. Grade range [lo,hi]. */
const WORDP=[
 {lo:1,hi:2,t:'לנועה היו {a} מדבקות, והיא קיבלה עוד {b}. כמה מדבקות יש לה עכשיו?',f:(v,r)=>{if(v<2)return null;const a=ri(r,1,v-1);return {a,b:v-a}}},
 {lo:1,hi:2,t:'על העץ ישבו {a} ציפורים. {b} עפו משם. כמה ציפורים נשארו?',f:(v,r)=>{const b=ri(r,1,9);return {a:v+b,b}}},
 {lo:1,hi:3,t:'בקופסה היו {a} עוגיות. אכלנו {b}. כמה עוגיות נשארו בקופסה?',f:(v,r)=>{const b=ri(r,2,12);return {a:v+b,b}}},
 {lo:2,hi:3,t:'יואב קרא {a} עמודים בבוקר ו-{b} עמודים בערב. כמה עמודים קרא בסך הכול?',f:(v,r)=>{if(v<3)return null;const a=ri(r,1,v-1);return {a,b:v-a}}},
 {lo:3,hi:4,t:'יש {a} קופסאות, ובכל קופסה {b} עפרונות. כמה עפרונות יש בסך הכול?',f:(v,r)=>{for(let a=2;a<=10;a++)if(v%a===0&&v/a>=2&&v/a<=10)return {a,b:v/a};return null}},
 {lo:3,hi:5,t:'{a} סוכריות חולקו שווה בשווה בין {b} ילדים. כמה סוכריות קיבל כל ילד?',f:(v,r)=>{const b=ri(r,2,9);return {a:v*b,b}}},
 {lo:3,hi:5,t:'בכיתה {a} ילדים, והם התחלקו לקבוצות של {b}. כמה קבוצות יש?',f:(v,r)=>{const b=ri(r,2,4);return v*b<=40?{a:v*b,b}:null}},
 {lo:4,hi:6,t:'כרטיס לקולנוע עולה {a} ש"ח. כמה כרטיסים אפשר לקנות ב-{b} ש"ח?',f:(v,r)=>v<2?null:(()=>{const a=ri(r,12,35);return {a,b:a*v}})()},
 {lo:4,hi:6,t:'אוטובוס יצא עם {a} נוסעים. בתחנה ירדו {b} ועלו {c}. כמה נוסעים יש עכשיו?',f:(v,r)=>{const b=ri(r,5,20),c=ri(r,1,Math.max(1,v-1));const a=v-c+b;return a>b?{a,b,c}:null}},
 {lo:5,hi:6,t:'בשכבה {a} ילדים. {b} מהם הלכו לחוג שחמט. כמה ילדים הלכו לחוג?',f:(v,r)=>{const fr=pickA(r,[['½',2],['⅓',3],['¼',4],['⅕',5]]);return v*fr[1]<12?null:{a:v*fr[1],b:fr[0]}}},
 {lo:6,hi:6,t:'משחק עלה {a} ש"ח, ובמבצע קיבלנו {b}% הנחה. בכמה שקלים הוזל המשחק?',f:(v,r)=>{const p=pickA(r,[10,20,25,50]);return {a:v*100/p,b:p}}},
 {lo:6,hi:6,t:'מכונית נוסעת {a} ק"מ בכל שעה. בכמה שעות תיסע {b} ק"מ?',f:(v,r)=>{const a=pickA(r,[40,50,60,80,90]);return {a,b:a*v}}}
];
function wordProblem(v,grade,r){
 const g=Math.max(1,Math.min(6,grade|0));
 const pool=WORDP.filter(w=>g>=w.lo&&g<=w.hi);
 for(let k=0;k<12&&pool.length;k++){const w=pickA(r,pool);const x=w.f(v,r);if(x)return w.t.replace(/\{(\w)\}/g,(m,c)=>x[c])}
 return null;
}

/* ---------- English: [level, english, hebrew, emoji]. level 1 = grades 1–3, 2 = grade 4, 3 = grades 5–6 ---------- */
const EN=[
 [1,'dog','כלב','🐶'],[1,'cat','חתול','🐱'],[1,'cow','פרה','🐮'],[1,'horse','סוס','🐴'],[1,'fish','דג','🐟'],[1,'bird','ציפור','🐦'],
 [1,'duck','ברווז','🦆'],[1,'lion','אריה','🦁'],[1,'bear','דוב','🐻'],[1,'monkey','קוף','🐒'],[1,'frog','צפרדע','🐸'],[1,'snake','נחש','🐍'],
 [1,'rabbit','ארנב','🐰'],[1,'mouse','עכבר','🐭'],[1,'sun','שמש','☀️'],[1,'moon','ירח','🌙'],[1,'star','כוכב','⭐'],[1,'tree','עץ','🌳'],
 [1,'flower','פרח','🌸'],[1,'apple','תפוח','🍎'],[1,'banana','בננה','🍌'],[1,'egg','ביצה','🥚'],[1,'milk','חלב','🥛'],[1,'bread','לחם','🍞'],
 [1,'cake','עוגה','🍰'],[1,'ball','כדור','⚽'],[1,'book','ספר','📖'],[1,'pen','עט','🖊️'],[1,'bag','תיק','🎒'],[1,'car','מכונית','🚗'],
 [1,'house','בית','🏠'],[1,'door','דלת','🚪'],[1,'chair','כיסא','🪑'],[1,'bed','מיטה','🛏️'],[1,'hat','כובע','🎩'],[1,'shoe','נעל','👟'],
 [1,'red','אדום','🔴'],[1,'blue','כחול','🔵'],[1,'green','ירוק','🟢'],[1,'yellow','צהוב','🟡'],[1,'black','שחור','⚫'],[1,'white','לבן','⚪'],
 [1,'four','ארבע','4️⃣'],[1,'five','חמש','5️⃣'],[1,'six','שש','6️⃣'],[1,'seven','שבע','7️⃣'],[1,'nine','תשע','9️⃣'],[1,'ten','עשר','🔟'],
 [1,'boy','ילד','👦'],[1,'girl','ילדה','👧'],[1,'baby','תינוק','👶'],[1,'hand','יד','✋'],[1,'eye','עין','👁️'],[1,'nose','אף','👃'],
 [1,'ear','אוזן','👂'],[1,'water','מים','💧'],[1,'rain','גשם','🌧️'],[1,'big','גדול','🐘'],[1,'small','קטן','🐜'],[1,'happy','שמח','😀'],
 [1,'sad','עצוב','😢'],[1,'juice','מיץ','🧃'],[1,'kite','עפיפון','🪁'],[1,'queen','מלכה','👸'],[1,'king','מלך','🤴'],[1,'umbrella','מטריה','☂️'],
 [1,'jam','ריבה','🍓'],[1,'key','מפתח','🔑'],[1,'box','קופסה','📦'],[1,'window','חלון','🪟'],[1,'hot','חם','🔥'],[1,'cold','קר','🧊'],
 [1,'night','לילה','🌃'],[1,'pizza','פיצה','🍕'],[1,'zebra','זברה','🦓'],[1,'goat','עז','🐐'],[1,'heart','לב','❤️'],[1,'tooth','שן','🦷'],
 [2,'elephant','פיל','🐘'],[2,'tiger','נמר','🐯'],[2,'wolf','זאב','🐺'],[2,'turtle','צב','🐢'],[2,'spider','עכביש','🕷️'],[2,'butterfly','פרפר','🦋'],
 [2,'bee','דבורה','🐝'],[2,'chicken','תרנגולת','🐔'],[2,'sheep','כבשה','🐑'],[2,'camel','גמל','🐪'],[2,'shark','כריש','🦈'],[2,'whale','לוויתן','🐋'],
 [2,'orange','תפוז','🍊'],[2,'grapes','ענבים','🍇'],[2,'lemon','לימון','🍋'],[2,'carrot','גזר','🥕'],[2,'tomato','עגבנייה','🍅'],[2,'cheese','גבינה','🧀'],
 [2,'chocolate','שוקולד','🍫'],[2,'candle','נר','🕯️'],[2,'clock','שעון','⏰'],[2,'phone','טלפון','📱'],[2,'computer','מחשב','💻'],[2,'train','רכבת','🚆'],
 [2,'plane','מטוס','✈️'],[2,'ship','אונייה','🚢'],[2,'bicycle','אופניים','🚲'],[2,'sea','ים','🌊'],[2,'mountain','הר','⛰️'],[2,'river','נהר','🏞️'],
 [2,'snow','שלג','❄️'],[2,'wind','רוח','💨'],[2,'cloud','ענן','☁️'],[2,'kitchen','מטבח','🍳'],[2,'doctor','רופא','🩺'],[2,'friend','חבר','🤝'],
 [2,'family','משפחה','👪'],[2,'winter','חורף','⛄'],[2,'summer','קיץ','🏖️'],[2,'autumn','סתיו','🍂'],[2,'pencil','עיפרון','✏️'],[2,'ruler','סרגל','📏'],
 [2,'scissors','מספריים','✂️'],[2,'gift','מתנה','🎁'],[2,'party','מסיבה','🎉'],[2,'song','שיר','🎵'],[2,'game','משחק','🎲'],[2,'strong','חזק','💪'],
 [2,'violin','כינור','🎻'],[2,'jacket','מעיל','🧥'],[2,'dress','שמלה','👗'],[2,'shirt','חולצה','👕'],[2,'head','ראש','🗣️'],[2,'leg','רגל','🦵'],
 [2,'village','כפר','🏘️'],[2,'vegetable','ירק','🥦'],
 [3,'island','אי','🏝️'],[3,'castle','טירה','🏰'],[3,'treasure','אוצר','💰'],[3,'map','מפה','🗺️'],[3,'secret','סוד','🤫'],[3,'journey','מסע','🧳'],
 [3,'brave','אמיץ','🦸'],[3,'quiet','שקט','🤫'],[3,'library','ספרייה','📚'],[3,'science','מדע','🔬'],[3,'world','עולם','🌍'],[3,'future','עתיד','🔮'],
 [3,'question','שאלה','❓'],[3,'answer','תשובה','💬'],[3,'forest','יער','🌲'],[3,'desert','מדבר','🏜️'],[3,'bridge','גשר','🌉'],[3,'tower','מגדל','🗼'],
 [3,'ladder','סולם','🪜'],[3,'feather','נוצה','🪶'],[3,'wheel','גלגל','🛞'],[3,'needle','מחט','🪡'],[3,'anchor','עוגן','⚓'],[3,'compass','מצפן','🧭'],
 [3,'diamond','יהלום','💎'],[3,'crown','כתר','👑'],[3,'sword','חרב','🗡️'],[3,'shield','מגן','🛡️'],[3,'rocket','טיל','🚀'],[3,'neighbor','שכן','🏡'],
 [3,'curious','סקרן','🧐'],[3,'thirsty','צמא','🥤'],[3,'hungry','רעב','🍽️'],[3,'tired','עייף','🥱'],[3,'angry','כועס','😠'],[3,'proud','גאה','🏅'],
 [3,'clever','חכם','🦉'],[3,'empty','ריק','🫙'],[3,'heavy','כבד','🏋️'],[3,'sharp','חד','🔪'],[3,'soft','רך','🧸'],[3,'pumpkin','דלעת','🎃'],
 [3,'peach','אפרסק','🍑'],[3,'pear','אגס','🍐'],[3,'mushroom','פטרייה','🍄'],[3,'onion','בצל','🧅'],[3,'corn','תירס','🌽'],[3,'owl','ינשוף','🦉'],
 [3,'eagle','נשר','🦅'],[3,'parrot','תוכי','🦜'],[3,'squirrel','סנאי','🐿️'],[3,'ant','נמלה','🐜'],[3,'octopus','תמנון','🐙'],[3,'crab','סרטן','🦀'],
 [3,'hedgehog','קיפוד','🦔'],[3,'deer','צבי','🦌'],[3,'fox','שועל','🦊'],[3,'bat','עטלף','🦇']
];
const enLevel=g=>g<=3?1:g===4?2:3;
// words whose Hebrew translation holds letter l, up to the grade's level (newest level first in the pick)
function enFor(l,grade){const L=enLevel(grade);return EN.filter(([lv,,he])=>lv<=L&&[...he].map(D.norm).includes(l))}
// the English-letter code: Hebrew letter i <-> English letter i (A=א … V=ת)
const ENAB='ABCDEFGHIJKLMNOPQRSTUV'.split('');
function enWithLetter(c,grade){const L=enLevel(grade);return EN.filter(([lv,en])=>lv<=L&&en.includes(c.toLowerCase()))}

Object.assign(D,{mathEx,wordProblem,EN,enFor,enLevel,ENAB,enWithLetter});
})(window.TH);
