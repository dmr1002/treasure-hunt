// Golden test: dumps the generated HTML (and the painted DOM + canvas hashes) for a matrix
// of states, so a refactor can be checked for byte-identical output.
//   NODE_PATH=/path/to/node_modules node tests/golden.test.js record  --ref <git-ref> --out DIR
//   NODE_PATH=/path/to/node_modules node tests/golden.test.js compare --out DIR   (working tree)
// --ref extracts that commit into a temp folder; the old single-file version gets an export line injected.
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const {serve,launch,openPage} = require('./harness');

const args = process.argv.slice(2), mode = args[0];
const opt = k => {const i = args.indexOf('--'+k);return i>=0?args[i+1]:null};
const OUT = path.resolve(opt('out')||path.join(os.tmpdir(),'th-golden'));
const REPO = path.resolve(__dirname,'..');

function prepareRoot(){
 const ref = opt('ref');
 if(!ref && /js\/core\.js/.test(fs.readFileSync(path.join(REPO,'index.html'),'utf8'))) return REPO;
 const dir = fs.mkdtempSync(path.join(os.tmpdir(),'th-ref-'));
 if(ref) cp.execSync(`git -C "${REPO}" archive ${ref} | tar -x -C "${dir}"`);
 else cp.execSync(`cp -r "${REPO}/." "${dir}"`);
 const f = path.join(dir,'index.html');let html = fs.readFileSync(f,'utf8');
 if(!/js\/core\.js/.test(html)){ // legacy single file: expose internals of the { ... } block
  const at = html.lastIndexOf('\n}\n</script>');
  html = html.slice(0,at)+'\nwindow.__t={build,paint,get st(){return st}};'+html.slice(at);
  fs.writeFileSync(f,html);
 }
 return dir;
}

/* ---------- the matrix ---------- */
const BASE = {places:'מתחת ל[ספה]\nבמקרר\nליד הנעליים בכניסה\nמתחת ל[כרית] במיטה\nבארגז הצעצועים',mode:'single',age:'8',useNames:false,names:'',
 kids:[{name:'',age:8},{name:'',age:6},{name:'',age:4}],theme:'none',story:'auto',swaps:{},themeOther:'',diffN:5,longc:'none',longText:'',diff:'0',fin:'pw',
 password:'',toWhom:'',types:{},useClaude:false,solutions:true,nikudMode:'off',easy:false,meta:true,cert:true,ink:'bw',seed:1234,claudeOn:false};
const P2 = 'מתחת ל[ספה]\nבמקרר\nליד הנעליים בכניסה\nמתחת ל[כרית] במיטה\nבארגז הצעצועים\nליד ה[שעון]';
const P3 = ['החדר של עומר','ליד ה[מראה] באמבטיה','במגירה','בתוך ה[תיק]','מאחורי הווילון','על המדף','ליד ה[טלוויזיה]','במכונת הכביסה','ליד ה[עציץ]','בארון','ליד ה[פסנתר]','במרפסת','Under the TV 3','ב[גינה]'].join('\n');
const P4 = 'ספה\nמקרר\nשעון\nכלב\nתיק\nכדור\nמראה';
const TYPES = {maze:[0,1],picture:[0],sound:[0],count:[0],shadow:[0],move:[0],rebus:[1,2],size:[1,2,3],arrows:[1,2,3,4],riddles:[1,2,3],trivia:[1,2,3,4],
 symbol:[1,2,3,4],mirror:[1,2,3,4],math:[2,3,4],impostor:[2,3,4],acrostic:[2,3,4],clock:[2,3,4],coords:[2,3,4],seq:[2,3,4],lock:[2,3,4],diff:[2,3,4],
 anagram:[2,3,4],weave:[2,3,4],shift:[3,4],cross:[3,4],logic:[3,4],phone:[3,4],pigpen:[3,4],wordsearch:[3,4],morse:[3,4],coins:[3,4],atbash:[4],binary:[4]};
const ALL = [...Object.keys(TYPES),'longc','rhyme'];
const AGE = {0:4,1:6,2:8,3:9,4:11};

function cases(){
 const C = [];const add = (name,o)=>C.push({name,st:Object.assign(JSON.parse(JSON.stringify(BASE)),o)});
 for(const age of [4,6,8,9,11])for(const theme of ['none','pirates','fairy','other'])for(const story of ['auto','none'])
  add(`age${age}-${theme}-${story}`,{age:String(age),theme,story,themeOther:theme==='other'?'חדי קרן':''});
 for(const age of [6,9])for(const diffN of [1,10])add(`diff${diffN}-age${age}`,{age:String(age),diffN,theme:'pirates'});
 for(const s of ['mystery','funny','adventure','magic'])add(`story-${s}`,{story:s,places:P2});
 for(const th of ['space','detectives','birthday','hanukkah','dinos','heroes','ocean','football','magic','jungle'])add(`theme-${th}`,{theme:th,places:P2,seed:777});
 add('other-empty',{theme:'other',themeOther:''});
 const kids=[{name:'נועה',age:8},{name:'איתי',age:6},{name:'',age:4}];
 for(const useNames of [false,true])for(const theme of ['none','space'])add(`family-${useNames?'names':'anon'}-${theme}`,{mode:'family',kids,useNames,theme,places:P2});
 add('family-place',{mode:'family',kids:[{name:'דן',age:11},{name:'',age:9}],fin:'place',useNames:true});
 add('names-single',{useNames:true,names:'נועה ואיתי',theme:'none',story:'none'});
 add('names-single-story',{useNames:true,names:'נועה ואיתי',theme:'ocean'});
 for(const fin of ['pw','place'])for(const meta of [true,false])for(const theme of ['none','pirates'])for(const age of ['8','4'])
  add(`fin-${fin}-meta${+meta}-${theme}-${age}`,{fin,meta,theme,age});
 add('pw-custom',{password:'גלידה בפארק',toWhom:'לסבתא',meta:false,age:'11'});
 add('pw-custom-meta',{password:'גלידה בפארק',toWhom:'לסבתא',meta:true,age:'9'});
 for(const ink of ['bw','color','theme'])for(const theme of ['pirates','ocean','none'])add(`ink-${ink}-${theme}`,{ink,theme});
 for(const age of ['6','9'])for(const longText of ['','כל הכבוד! הפתק הבא מחכה לכם כאן: {מקום}','בלי סוגריים'])
  add(`longc-${age}-${longText.length}`,{age,longc:'one',longText,places:P2});
 add('easy',{easy:true,age:'11',places:P2});
 add('nosol',{solutions:false});add('nocert',{cert:false});add('nosol-nocert-story',{solutions:false,cert:false,theme:'magic'});
 add('swaps',{places:P2,swaps:{'1|במקרר':1,'2|ליד הנעליים בכניסה':3,'0|מתחת לספה':2}});
 add('swaps-theme',{places:P2,theme:'dinos',swaps:{'3|מתחת לכרית במיטה':5}});
 for(const age of ['4','8','11'])add(`many-${age}`,{places:P3,age,theme:'heroes'});
 add('many-none',{places:P3,age:'9',theme:'none',story:'none'});
 add('single-word',{places:P4,age:'6'});add('single-place',{places:'במקרר',age:'8'});
 add('seed2',{seed:98765,theme:'birthday',places:P2});
 add('types-subset',{types:Object.fromEntries(ALL.map(k=>[k,['symbol','maze','trivia','lock'].includes(k)]))});
 for(const [t,lvs] of Object.entries(TYPES))for(const lv of lvs)for(const [pn,pl] of [['p2',P2],['p4',P4]]){
  const types = Object.fromEntries(ALL.map(k=>[k,k===t]));
  add(`type-${t}-lv${lv}-${pn}`,{age:String(AGE[lv]),types,places:pl,theme:pn==='p2'?'pirates':'none',story:pn==='p2'?'auto':'none'});
 }
 return C;
}

async function run(root){
 const {srv,url} = await serve(root);
 const b = await launch();
 const {pg,errors} = await openPage(b,url);
 const out = {};
 for(const c of cases()){
  out[c.name] = await pg.evaluate(async st=>{
   const api = window.__t?{build:__t.build,paint:__t.paint}:{build:TH.engine.build,paint:TH.render.paint};
   try{
    const r = await api.build(st,st.seed);
    const box = document.createElement('div');box.className='measure';box.innerHTML=r.html;document.body.appendChild(box);
    api.paint(box,st.seed);
    const h = s=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)}return (x>>>0).toString(16)};
    const canv = [...box.querySelectorAll('canvas')].map(cv=>cv.width+'x'+cv.height+':'+h(cv.toDataURL()));
    const painted = box.innerHTML;box.remove();
    return {html:r.html,count:r.count,kids:r.kids.length,painted,canv};
   }catch(e){return {error:String(e&&e.message||e)}}
  },c.st);
 }
 await b.close();srv.close();
 return {out,errors};
}

(async()=>{
 const root = prepareRoot();
 const {out,errors} = await run(root);
 const n = Object.keys(out).length;
 if(mode==='record'){
  fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,'golden.json'),JSON.stringify(out));
  console.log(`recorded ${n} cases to ${OUT}/golden.json; page errors: ${errors.length}`,errors);
  const bad = Object.entries(out).filter(([k,v])=>v.error);if(bad.length)console.log('cases that threw:',bad.map(([k,v])=>k+': '+v.error));
  return;
 }
 const gold = JSON.parse(fs.readFileSync(path.join(OUT,'golden.json'),'utf8'));
 let diffs = 0;
 for(const k of new Set([...Object.keys(gold),...Object.keys(out)])){
  const a = gold[k], c = out[k];
  if(!a||!c){diffs++;console.log('MISSING',k);continue}
  for(const f of ['error','html','count','kids','painted','canv']){
   const x = JSON.stringify(a[f]), y = JSON.stringify(c[f]);
   if(x!==y){diffs++;let i=0;while(i<x.length&&x[i]===y[i])i++;
    console.log(`DIFF ${k}.${f} at ${i}:\n  old: ${x.slice(Math.max(0,i-80),i+120)}\n  new: ${y.slice(Math.max(0,i-80),i+120)}`)}
  }
 }
 console.log(`${n} cases compared, ${diffs} diffs; page errors: ${errors.length}`,errors);
 process.exitCode = diffs||errors.length?1:0;
})();
