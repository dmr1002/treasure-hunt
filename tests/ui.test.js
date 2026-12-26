// UI test: drives the real page in headless Chrome.
//   NODE_PATH=... node tests/ui.test.js record  --ref <git-ref> --out DIR   (snapshot old UI)
//   NODE_PATH=... node tests/ui.test.js compare --out DIR                   (working tree)
// Snapshots the static DOM and the pages produced by the real form for a few stored states,
// then checks: live preview, swap button, theme chips, types checkboxes, nikud select (offline),
// PDF download through the local libs.
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const {serve,launch,openPage} = require('./harness');
const args = process.argv.slice(2), mode = args[0];
const opt = k => {const i = args.indexOf('--'+k);return i>=0?args[i+1]:null};
const OUT = path.resolve(opt('out')||path.join(os.tmpdir(),'th-golden'));
const REPO = path.resolve(__dirname,'..');
const sleep = ms=>new Promise(r=>setTimeout(r,ms));
const KEY = 'matmon-app-v1';

function root(){
 const ref = opt('ref');if(!ref)return REPO;
 const dir = fs.mkdtempSync(path.join(os.tmpdir(),'th-ref-'));
 cp.execSync(`git -C "${REPO}" archive ${ref} | tar -x -C "${dir}"`);return dir;
}
const STATES = {
 'default': null,
 'pirates-family': {places:'מתחת ל[ספה]\nבמקרר\nליד ה[שעון]\nבארגז הצעצועים',mode:'family',useNames:true,kids:[{name:'נועה',age:8},{name:'איתי',age:5}],theme:'pirates',story:'auto',ink:'theme',seed:42},
 'legacy-migrate': {places:'במקרר\nליד ה[מראה]',grade:'9.6',story:'none',nikud:true,longc:'yes',theme:'space',seed:5},
 'other-place': {places:'החדר של עומר\nליד ה[טלוויזיה]\nבמגירה',theme:'other',themeOther:'חדי קרן',fin:'place',age:'6',seed:9},
};
const strip = s=>s.replace(/ data-i18n(-[\w-]+)?="[^"]*"/g,'');
const snap = pg=>pg.evaluate(()=>{
 const q=s=>document.querySelector(s)?.outerHTML||'';
 return {html:q('header')+q('#iosTip')+q('#f')+q('.bar')+q('.demoflag')+q('footer')+q('.mcta'),pages:document.getElementById('pages').innerHTML,
  root:[document.documentElement.lang,document.documentElement.dir,document.documentElement.dataset.kidTheme,document.title,document.body.className].join('|'),
  stored:localStorage.getItem('matmon-app-v1'),flags:[localStorage.getItem('matmon-app-v1-m2'),localStorage.getItem('matmon-app-v1-m3')].join(',')}});

async function snapshots(b,url){
 const res = {};
 for(const [k,st] of Object.entries(STATES)){
  const {pg,errors} = await openPage(b,url);
  if(st){await pg.evaluate((K,s)=>localStorage.setItem(K,JSON.stringify(s)),KEY,st);await pg.reload({waitUntil:'load'});await sleep(1500)}
  const s = await snap(pg);s.html = strip(s.html);s.errors = errors;res[k] = s;await pg.close();
 }
 return res;
}

async function checks(b,url){
 // NB the old version's fromForm() also read [data-t] from the rendered notes, so a type that was on screen could not be unchecked

 const R = {};const ok=(k,v,info)=>{R[k]=v?'ok':'FAIL'+(info?' '+info:'')};
 const {pg,errors} = await openPage(b,url);
 const heads=()=>pg.$$eval('#pages .note h2',a=>a.map(x=>x.textContent));
 const bodies=()=>pg.$$eval('#pages .note .body',a=>a.map(x=>x.innerHTML));
 ok('demo preview rendered', (await heads()).length>=5);
 // live preview: change the age select, pages regenerate without pressing the button
 const b0 = await bodies();
 await pg.$eval('#age',e=>{e.value='11';e.dispatchEvent(new Event('input',{bubbles:true}))});await sleep(1500);
 const b1 = await bodies();ok('live preview (age change)', b1.join()!==b0.join() && await pg.$eval('#age',e=>e.value)==='11');
 // swap: only note 2 changes
 await pg.click('[data-swap="1"]');await sleep(1500);
 // the picker shows previews; take the first one
 await pg.waitForSelector('#swList .sw-pick',{timeout:8000});await pg.click('#swList .sw-pick');await sleep(1500);
 const b2 = await bodies();const changed=b1.map((x,i)=>x!==b2[i]?i:-1).filter(i=>i>=0);
 ok('swap button changes only that note', changed.length===1&&changed[0]===1, JSON.stringify(changed));
 const sw = await pg.evaluate(()=>JSON.parse(localStorage.getItem('matmon-app-v1')).swaps);ok('swap saved', Object.values(sw).includes(1), JSON.stringify(sw));
 // theme chips
 await pg.click('.chip[data-v="fairy"]');await sleep(1500);
 const th = await pg.evaluate(()=>[document.documentElement.dataset.kidTheme,document.getElementById('theme').value,document.querySelector('.chip[aria-checked=true]')?.dataset.v,document.querySelector('#pages .page')?.dataset.theme,!!document.querySelector('#pages .prologue')]);
 ok('theme chip fairy', th.join()==='fairy,fairy,fairy,fairy,true', th.join());
 await pg.click('.chip[data-v="other"]');await sleep(400);
 ok('theme chip other shows text box', await pg.$eval('#themeOther',e=>!e.hidden&&document.activeElement===e));
 // types checkboxes: open "advanced", leave only symbol + maze
 await pg.click('#adv summary');
 const nTypes = await pg.$$eval('#types input',a=>a.length);ok('types checkboxes = 36', nTypes===36, String(nTypes));
 await pg.evaluate(()=>{document.querySelectorAll('#types input').forEach(c=>{c.checked=['symbol','maze'].includes(c.dataset.t)});document.querySelector('#types input').dispatchEvent(new Event('change',{bubbles:true}))});
 await sleep(1500);
 const ts = await pg.$$eval('#pages .note[data-t]',a=>[...new Set(a.map(n=>n.dataset.t))]);
 ok('types checkboxes filter puzzles', ts.every(t=>['symbol','maze','longc'].includes(t)), ts.join());
 const stTypes = await pg.evaluate(()=>JSON.parse(localStorage.getItem('matmon-app-v1')).types);ok('types saved', stTypes.symbol===true&&stTypes.mirror===false);
 // nikud: offline -> friendly error, notes still shown
 await pg.select('#nikudMode','full');await sleep(2500);
 const nk = await pg.evaluate(()=>[document.getElementById('msg').className,document.querySelectorAll('#pages .note').length]);
 ok('nikud select (offline: error message, notes kept)', nk[0]==='err'&&nk[1]>0, nk.join());
 await pg.select('#nikudMode','off');await sleep(1200);
 // PDF through the local libraries
 const dl = fs.mkdtempSync(path.join(os.tmpdir(),'th-dl-'));
 const cdp = await b.target().createCDPSession();await cdp.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:dl,eventsEnabled:true});
 await pg.evaluate(()=>{document.getElementById('msg').textContent=''});
 await pg.click('#pdf');
 for(let i=0;i<120&&!(await pg.$eval('#msg',e=>e.textContent));i++)await sleep(250);
 const toast = await pg.$('.toast');
 // headless Chrome may store the blob download as "download": check the bytes, not the name
 const isPdf = f=>!f.endsWith('.crdownload')&&fs.readFileSync(path.join(dl,f)).subarray(0,5).toString()==='%PDF-';
 for(let i=0;i<40&&!fs.readdirSync(dl).some(isPdf);i++)await sleep(250);
 const files = fs.readdirSync(dl).filter(isPdf);
 const msg = await pg.$eval('#msg',e=>e.textContent);
 ok('PDF download', files.length===1&&fs.statSync(path.join(dl,files[0])).size>50000, msg+' '+files.join());
 ok('toast after PDF', !!toast);
 // shuffle
 const h1 = await bodies();await pg.click('#shuffle');await sleep(1500);ok('shuffle', (await bodies()).join()!==h1.join());
 // i18n drives the page text and dir (a throwaway language, then back to Hebrew)
 if(await pg.evaluate(()=>!!window.TH)){
  const i18n = await pg.evaluate(()=>{
   const before=document.getElementById('f').outerHTML;
   TH.i18n.add('xx',{dir:'ltr',strings:{'form.places':'Where?','ui.go':'Go','form.namesPh':'e.g. Ann'}});TH.i18n.setLang('xx');TH.i18n.apply();
   const r=[document.documentElement.dir,document.querySelector('legend[data-i18n="form.places"]').textContent,document.querySelector('form .go').textContent,document.getElementById('names').placeholder,document.querySelector('legend .step')?.textContent].join('|');
   TH.i18n.setLang('he');TH.i18n.apply();
   return [r,document.documentElement.dir,before===document.getElementById('f').outerHTML]});
  ok('i18n apply (switch language and back)', i18n[0]==='ltr|1Where?|Go|e.g. Ann|1'&&i18n[1]==='rtl'&&i18n[2], JSON.stringify(i18n));
  // saved hunts: snapshot -> save -> get -> regenerate identical HTML; list/remove
  const hs = await pg.evaluate(async()=>{
   localStorage.removeItem(TH.store.HUNTS_KEY);const st=TH.app.st;const a=await TH.engine.build(st,st.seed);
   const rec=TH.store.hunts.save(TH.store.hunts.snapshot(st,{title:'test'}));
   TH.store.hunts.save(TH.store.hunts.snapshot(Object.assign({},st,{seed:7})));
   const got=TH.store.hunts.get(rec.id);const s2=TH.store.hunts.stateOf(got);s2.claudeOn=false;
   const b=await TH.engine.build(s2,s2.seed);
   const list=TH.store.hunts.list();const rm=TH.store.hunts.remove(rec.id);
   return [a.html===b.html,list.length,list.every(x=>x.title&&x.createdAt&&x.appVersion&&!x.state),rm,TH.store.hunts.list().length,TH.store.hunts.remove('nope')]});
  ok('store.hunts save/get/list/remove + identical regeneration', JSON.stringify(hs)==='[true,2,true,true,1,false]', JSON.stringify(hs));
 }
 // generate -> saved in "my hunts"; drawer opens and reopens a hunt
 if(await pg.evaluate(()=>!!document.getElementById('huntsBtn'))){
  await pg.evaluate(()=>localStorage.removeItem(TH.store.HUNTS_KEY));
  await pg.evaluate(()=>document.querySelector('form .go').click());await sleep(1500);
  const sv=await pg.evaluate(()=>[TH.store.hunts.list().length,!document.getElementById('savedPill').hidden,document.getElementById('huntsCount').textContent]);
  ok('generate saves a hunt (pill + count)', JSON.stringify(sv)==='[1,true,"1"]', JSON.stringify(sv));
  await pg.evaluate(()=>document.getElementById('huntsBtn').click());await sleep(400);
  const dr=await pg.evaluate(()=>[!document.getElementById('huntsDrawer').hidden,document.querySelectorAll('#huntsList .hunt').length]);
  await pg.keyboard.press('Escape');await sleep(400);
  ok('hunts drawer lists saved hunt, Esc closes', dr[0]&&dr[1]===1&&await pg.evaluate(()=>document.getElementById('huntsDrawer').hidden), JSON.stringify(dr));
  // custom theme reacts: France
  const cu=await pg.evaluate(async()=>{const r=document.querySelector('#theme')||null;
   const sel=document.querySelector('[name=theme][value=other], #theme option[value=other]');
   if(sel&&sel.tagName==='OPTION'){r.value='other';r.dispatchEvent(new Event('change',{bubbles:true}))}else if(sel){sel.click()}
   const i=document.getElementById('themeOther');i.value='צרפת';i.dispatchEvent(new Event('input',{bubbles:true}));
   await new Promise(r=>setTimeout(r,700));
   return [document.documentElement.dataset.kidTheme,document.getElementById('heroEmo').textContent,getComputedStyle(document.documentElement).getPropertyValue('--cu-hue').trim()!==''||document.documentElement.style.cssText.includes('--cu')]});
  ok('custom theme "צרפת" changes the app', cu[0]==='custom'&&cu[1]==='🗼'&&cu[2], JSON.stringify(cu));
  // relative difficulty: caption follows age, per-kid sliders in family mode
  const df=await pg.evaluate(()=>[document.getElementById('diffFor').textContent,document.getElementById('diffText').textContent.length>5]);
  ok('difficulty caption is per age', /\d/.test(df[0])&&df[1], JSON.stringify(df));
 }
 ok('no page errors', errors.length===0, errors.join(' | '));
 await pg.close();
 return R;
}

// service worker: precaches every script/style that index.html loads, and the app works offline
async function swCheck(b,url,rootDir){
 const R={};
 const html=fs.readFileSync(path.join(rootDir,'index.html'),'utf8');
 const want=[...html.matchAll(/<script src="([^"]+)"|<link rel="stylesheet" href="([^"]+)"/g)].map(m=>m[1]||m[2]).filter(u=>!/^https?:/.test(u));
 const sw=fs.readFileSync(path.join(rootDir,'sw.js'),'utf8');
 const missing=want.filter(u=>!sw.includes("'./"+u+"'"));
 R['sw.js lists every local script/style']=missing.length?'FAIL '+missing.join(','):'ok';
 const ctx=await b.createBrowserContext();const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(url);
 const cached=await pg.evaluate(async()=>{const reg=await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;
  for(let i=0;i<40&&!navigator.serviceWorker.controller;i++)await new Promise(r=>setTimeout(r,100));
  const ks=await caches.keys();const c=await caches.open(ks[0]);return [ks,(await c.keys()).map(r=>new URL(r.url).pathname)]});
 const notCached=want.filter(u=>!cached[1].some(p=>p.endsWith('/'+u)));
 R['service worker precaches app files ('+cached[0].join()+')']=notCached.length?'FAIL '+notCached.join(','):'ok';
 await pg.setOfflineMode(true);await pg.reload({waitUntil:'load'});await sleep(1500);
 const n=await pg.$$eval('#pages .note',a=>a.length).catch(()=>0);
 R['offline reload renders notes']=n>0&&!errs.length?'ok':'FAIL '+n+' '+errs.join('|');
 await ctx.close();
 return R;
}

(async()=>{
 const rootDir = root();
 const {srv,url} = await serve(rootDir);
 const b = await launch();
 const snaps = await snapshots(b,url);
 const R = Object.assign(await checks(b,url), /js\/core\.js/.test(fs.readFileSync(path.join(rootDir,'index.html'),'utf8'))?await swCheck(b,url,rootDir):{});
 await b.close();srv.close();
 for(const [k,v] of Object.entries(R))console.log(v.padEnd(6).slice(0,60),k);
 let fail = Object.values(R).some(v=>v!=='ok');
 const f = path.join(OUT,'ui.json');
 if(mode==='record'){fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(f,JSON.stringify(snaps));console.log('recorded UI snapshots',Object.keys(snaps).join(', '))}
 else{
  const gold = JSON.parse(fs.readFileSync(f,'utf8'));let d=0;
  for(const k of Object.keys(gold))for(const x of ['html','pages','root','stored','flags','errors']){
   const a=JSON.stringify(gold[k][x]),c=JSON.stringify(snaps[k]&&snaps[k][x]);
   if(a!==c){d++;let i=0;while(i<a.length&&a[i]===c[i])i++;console.log(`UI DIFF ${k}.${x} at ${i}\n  old: ${a.slice(Math.max(0,i-100),i+150)}\n  new: ${(c||'').slice(Math.max(0,i-100),i+150)}`)}
  }
  console.log(`UI snapshots: ${Object.keys(gold).length} states, ${d} diffs`);if(d)fail=true;
 }
 process.exitCode = fail?1:0;
})();
