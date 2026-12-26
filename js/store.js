/* Storage (localStorage), versioned.
   - The form state lives under KEY ('matmon-app-v1') exactly as before; MIGRATIONS upgrade old saves.
   - Saved hunts (TH.store.hunts) live under HUNTS_KEY as {v, items[]}. A snapshot holds everything
     needed to regenerate the identical hunt: the full state (incl. seed and swaps) + app version.
     There is no UI for hunts yet: hunts.list/save/get/remove are the API for it. */
(function(TH){
const LANG=TH.i18n.lang;
const KEY='matmon-app-v1'+(LANG==='he'?'':'.'+LANG);
const HUNTS_KEY='matmon-hunts'+(LANG==='he'?'':'.'+LANG);
const HUNTS_VERSION=1;
const ls={
 get(k){try{return localStorage.getItem(k)}catch(e){return null}},
 set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}},
 del(k){try{localStorage.removeItem(k)}catch(e){}}
};

// the form defaults (the state schema)
const DEFAULTS={places:(TH.D()&&TH.D().DEFAULT_PLACES)||'מתחת ל[ספה]\nבמקרר\nליד הנעליים בכניסה\nמתחת ל[כרית] במיטה\nבארגז הצעצועים\nמאחורי ה[וילון] בסלון',mode:'single',age:'8',useNames:false,names:'',kids:[{name:'',age:8},{name:'',age:6},{name:'',age:4}],theme:'none',story:'auto',swaps:{},noteOpts:{},themeOther:'',gender:'x',pName:'',pLikes:'',pFact:'',diffN:null,longc:'none',longText:'',diff:'0',fin:'pw',password:'',toWhom:'',types:{},useClaude:false,solutions:true,nikudMode:'off',easy:false,meta:true,cert:false,box:true,ink:'bw',longGame:false,onePer:false,subject:'none',grade:0,parasha:null,seed:1234};

/* ordered upgrades of a stored state; a migration with an id runs once per browser (flag KEY-<id>) */
const MIGRATIONS=[
 {id:'m2',when:st=>!!st.grade,run(st){st.age=String(Math.min(12,Math.max(4,Math.floor(+st.grade))));delete st.grade;st.useNames=false}}, // grade -> age
 {id:'m3',run(st){if(st.story==='none')st.story='auto'}},                                  // story became "auto" by default
 {run(st){if(!st.swaps)st.swaps={}}},
 {run(st){if(st.nikud&&!st.nikudMode){st.nikudMode='age'}delete st.nikud}},                   // nikud on/off -> nikudMode
 {run(st){if(st.longc&&st.longc!=='none')st.longc='one'}}
];
function migrate(st){
 for(const m of MIGRATIONS){
  if(m.when&&!m.when(st))continue;
  if(m.id){if(ls.get(KEY+'-'+m.id))continue;m.run(st);ls.set(KEY+'-'+m.id,'1')}
  else m.run(st);
 }
 return st;
}

function loadState(){
 let st;
 try{st=Object.assign({},DEFAULTS,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){st=Object.assign({},DEFAULTS)}
 return migrate(st);
}
function saveState(st){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function hasState(){return !!ls.get(KEY)}

/* ---------- saved hunts ---------- */
const clone=o=>JSON.parse(JSON.stringify(o));
function readHunts(){
 let d=null;try{d=JSON.parse(ls.get(HUNTS_KEY)||'null')}catch(e){}
 if(!d||!Array.isArray(d.items))d={v:HUNTS_VERSION,items:[]};
 // future: upgrade d.v < HUNTS_VERSION here
 return d;
}
function writeHunts(d){d.v=HUNTS_VERSION;if(!ls.set(HUNTS_KEY,JSON.stringify(d)))throw new Error('storage full or unavailable')}
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function defaultTitle(st){
 const th=TH.themes&&TH.themes.get(st.theme);
 const first=((st.places||'').split('\n').map(s=>s.trim()).find(Boolean)||'').replace(/[\[\]]/g,'');
 return [th&&st.theme!=='none'?(st.theme==='other'&&st.themeOther?st.themeOther:th.label):'',first].filter(Boolean).join(' · ');
}
const hunts={
 // a snapshot of the current state (pass {title} to name it); does not store it
 snapshot(st,{title}={}){
  const s=clone(st);delete s.claudeOn;
  return {title:title||defaultTitle(s),appVersion:TH.version,lang:TH.i18n?TH.i18n.lang:'he',seed:s.seed,swaps:s.swaps||{},state:s};
 },
 // newest first, without the heavy state
 list(){return readHunts().items.map(({id,title,createdAt,updatedAt,appVersion,lang})=>({id,title,createdAt,updatedAt,appVersion,lang})).sort((a,b)=>b.createdAt-a.createdAt)},
 get(id){const h=readHunts().items.find(x=>x.id===id);return h?clone(h):null},
 // save a snapshot (or a raw state). Same id = update. Returns the stored record.
 save(snap){
  if(snap&&!snap.state)snap=hunts.snapshot(snap);
  const d=readHunts();const now=Date.now();
  const rec=Object.assign({},clone(snap),{id:snap.id||newId(),createdAt:snap.createdAt||now,updatedAt:now});
  rec.state.seed=rec.seed;rec.state.swaps=rec.swaps;
  const i=d.items.findIndex(x=>x.id===rec.id);if(i>=0)d.items[i]=rec;else d.items.push(rec);
  writeHunts(d);return clone(rec);
 },
 remove(id){const d=readHunts();const n=d.items.length;d.items=d.items.filter(x=>x.id!==id);if(d.items.length===n)return false;writeHunts(d);return true},
 // the state to feed TH.engine.build(state, state.seed) to regenerate the identical hunt
 stateOf(rec){return Object.assign({},DEFAULTS,clone(rec.state),{seed:rec.seed,swaps:clone(rec.swaps||{})})}
};

TH.store={KEY,HUNTS_KEY,DEFAULTS,MIGRATIONS,migrate,loadState,saveState,hasState,hunts};
})(window.TH);
