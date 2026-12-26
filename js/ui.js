/* The form: state <-> form, live preview, swap button, theme chips, demo mode.
   Shared bits for export.js / pwa.js are on TH.app. */
(function(TH){
const {esc}=TH.util, t=TH.t, store=TH.store;
const $=id=>document.getElementById(id);
const DEF=store.DEFAULTS;
let st=store.loadState();
const app=TH.app={$,get st(){return st},caps:{downloads:null,sample:false}};

TH.i18n.apply();

/* ---------- options that come from the registries ---------- */
const typesBox=$('types');
typesBox.innerHTML=TH.puzzles.selectable().map(d=>`<label><input type="checkbox" id="t-${d.id}" data-t="${d.id}">${TH.i18n.loc(d.name)}</label>`).join('');
$('theme').innerHTML='\n   '+TH.themes.forLang().map(d=>`<option value="${esc(d.id)}">${esc(d.label)}</option>`).join('')+'\n  ';
$('story').innerHTML='\n   '+[['auto',t('form.storyAuto')],['none',t('form.storyNone')],...TH.stories.all().map(d=>[d.id,d.label])].map(([v,l])=>`<option value="${esc(v)}">${esc(l)}</option>`).join('')+'\n  ';
const typeBoxes=()=>typesBox.querySelectorAll('[data-t]');

function kidRow(k,i){return `<div class="kid">${`<input type="text" aria-label="${t('kid.name')}" placeholder="${t('kid.nameOpt',{n:i+1})}" value="${esc(k.name||'')}" data-k="${i}" data-f="name">`}<input type="number" aria-label="${t('kid.age')}" min="3" max="120" placeholder="${t('kid.age')}" value="${esc(k.age||'')}" data-k="${i}" data-f="age"><div class="kd"><input type="range" class="kdiff" min="1" max="10" value="${n2k(+k.diff||+st.diffN||5)}" aria-label="${esc(t('kid.diff',{who:k.name||t('kid.label',{n:i+1}).replace(/[,:].*$/,'')}))}" data-k="${i}" data-f="diff"><output class="kdo">${n2k(+k.diff||+st.diffN||5)}/10</output></div><button type="button" class="x" aria-label="${t('kid.remove')}" data-del="${i}">×</button></div>`}
function drawKids(){$('kids').innerHTML=st.kids.map(kidRow).join('')}
function placeRow(v,i){return `<li><input type="text" aria-label="${t('place.label',{n:i+1})}" placeholder="${i===0?t('place.first'):t('place.more')}" value="${esc(v)}" data-p="${i}"><button type="button" class="x" aria-label="${t('place.remove',{n:i+1})}" data-pdel="${i}">×</button></li>`}
function placesArr(){const a=st.places.split('\n');return a.length?a:['']}
function drawPlaces(focus){const a=placesArr();$('placeList').innerHTML=a.map(placeRow).join('');if(focus!=null)$('placeList').querySelectorAll('input')[focus]?.focus()}

function toForm(){
 $('names').value=st.names;$('age').value=st.age;$('theme').value=st.theme;$('useNames').checked=!!st.useNames;
 drawPlaces();
 $(st.mode==='family'?'modeFamily':'modeSingle').checked=true;
 if(st.diffN==null)st.diffN={'-1.5':3,'1.5':8}[st.diff]||5;
 $('diffN').value=n2k(+st.diffN||5);$('themeOther').value=st.themeOther||'';$({m:'genM',f:'genF'}[st.gender]||'genX').checked=true;$('pName').value=st.pName||'';$('pLikes').value=st.pLikes||'';$('pFact').value=st.pFact||'';$('thMore').hidden=true;setTimeout(()=>thMoreLabel(),0);$('story').value=st.story||'none';$('longc').value=st.longc||'none';$('longText').value=st.longText||'';
 $('finPw').checked=st.fin!=='place';
 $({color:'inkColor',theme:'inkTheme'}[st.ink]||'inkBw').checked=true;
 $('password').value=st.password;$('toWhom').value=st.toWhom;$('solutions').checked=st.solutions;$('box').checked=st.box!==false;$('nikudMode').value=st.nikudMode||'off';$('easy').checked=!!st.easy;$('meta').checked=st.meta!==false;$('cert').checked=!!st.cert;$('useClaude').checked=st.useClaude;$('longGame').checked=!!st.longGame;$('onePer').checked=!!st.onePer;$('subject').value=st.subject||'none';$('grade').value=String(st.grade||0);fillParasha();if(st.subject&&st.subject!=='none')$('adv').open=true;
 typeBoxes().forEach(c=>c.checked=st.types[c.dataset.t]!==false);
 drawKids();sync();
}
function sync(){{const b=$('exBar');if(b)b.hidden=st.places!==TH.store.DEFAULTS.places}
 {const w=$('dupWarn');if(w){const seen=new Set();let dup='';TH.place.list(st).forEach(p=>{const k=p.replace(/[\[\]]/g,'').replace(/\s+/g,' ').trim().toLowerCase();if(seen.has(k)&&!dup)dup=p.replace(/[\[\]]/g,'');seen.add(k)});w.hidden=!dup;if(dup)w.textContent=t('form.dupPlace',{p:dup})}}document.documentElement.dataset.kidTheme=st.theme==='other'&&(st.themeOther||'').trim()&&document.documentElement.style.getPropertyValue('--cu-a')?'custom':st.theme;document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-checked',c.dataset.v===st.theme));
 $('singleBox').hidden=st.mode==='family';$('familyBox').hidden=st.mode!=='family';
 $('namesIn').hidden=!st.useNames||st.mode==='family';$('namesFam').hidden=!st.useNames||st.mode!=='family';
 $('pwBox').hidden=st.fin==='place';$('finHelp').textContent=st.fin==='place'?t('form.finHelpPlace'):t('form.finHelpPw')+(st.password.trim()?'':' '+t('form.finPwIs',{pw:TH.themes.forState(st).pw}));$('gradeRow').hidden=!st.subject||st.subject==='none'||st.subject==='parasha';$('parashaRow').hidden=st.subject!=='parasha';syncGrade();$('toWhomBox').hidden=st.fin==='place';
 $('inkThemeL').hidden=st.theme==='none';
 $('password').placeholder=TH.themes.forState(st).pw;
 $('themeOther').hidden=st.theme!=='other';$('thParRow').hidden=st.theme!=='parasha';$('storyBox').hidden=st.theme==='none';$('longBox').hidden=st.longc==='none';$('diffOut').value=n2k(+st.diffN||5);
 syncCustom(st.theme!=='other');syncDiff();fillAll();
}
function syncGrade(){const a=st.mode==='family'?Math.min(...st.kids.filter(k=>k.age).map(k=>+k.age).concat([99])):+st.age;const g=TH.engine.gradeOf({grade:0},a<99?a:8);
 const o=$('grade').querySelector('option[value="0"]');if(o)o.textContent=st.mode==='family'?t('lesson.gradeAutoFam'):t('lesson.gradeAuto',{g:t('lesson.g'+g)})}
/* age: any whole number (kids or adults); digits only, warn when missing */
function ageOK(v){const n=parseInt(String(v).replace(/\D/g,''),10);return n>=3&&n<=120?n:0}
function checkAge(){if(st.mode==='family')return true;const ok=!!ageOK($('age').value);$('ageErr').hidden=ok;$('age').setAttribute('aria-invalid',ok?'false':'true');if(!ok){$('age').focus();$('age').scrollIntoView({block:'center',behavior:'smooth'})}return ok}
/* parasha list: this week's portion (Israel) is marked and is the default */
function fillParasha(){const D=TH.data.he;if(!D.PARASHOT)return;const now=D.parashaNow();if(st.parasha==null)st.parasha=now;
 const sel=$('parasha');sel.innerHTML=D.PARASHOT.map((n,i)=>`<option value="${i}">${esc(n)}${i===now?' '+t('lesson.thisWeek'):''}</option>`).join('');sel.value=String(st.parasha);const ts=$('thParasha');if(ts){ts.innerHTML=sel.innerHTML;ts.value=sel.value}}
function fillRange(r){r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%')}
function fillAll(){document.querySelectorAll('input[type=range]').forEach(fillRange)}
/* custom theme ("אחר"): the app takes the colours and emoji of what was typed (debounced) */
const CU=['--cu-a','--cu-ad','--cu-s','--cu-sd','--cu-h1','--cu-h2','--cu-hi','--cu-tr'];
const cuVars=h=>{const al=h>=45&&h<=80?28:32;return {'--cu-a':`hsl(${h} 62% ${al}%)`,'--cu-ad':`hsl(${h} 70% 72%)`,'--cu-s':`hsl(${h} 70% 94%)`,'--cu-sd':`hsl(${h} 35% 18%)`,'--cu-h1':`hsl(${h} 90% 96%)`,'--cu-h2':`hsl(${h} 75% 87%)`,'--cu-hi':`hsl(${h} 65% 24%)`,'--cu-tr':`hsl(${h} 45% 62%)`}};
let cuT=null,cuLast='';
function syncCustom(now){
 clearTimeout(cuT);
 const run=()=>{
  const de=document.documentElement,chip=document.querySelector('.chip[data-v="other"]'),n=(st.themeOther||'').trim();
  const on=st.theme==='other'&&n;const c=on?TH.custom(n):null;
  if(on){de.dataset.kidTheme='custom';Object.entries(cuVars(c.hue)).forEach(([k,v])=>de.style.setProperty(k,v))}
  else CU.forEach(k=>de.style.removeProperty(k));
  $('heroEmo').textContent=on?c.emoji:'';
  const tag=$('heroTag');tag.hidden=!on;if(on)tag.textContent=t('theme.yours',{name:n,emo:c.emoji});
  if(chip){const key=on?c.emoji+n:'';chip.querySelector('.e').textContent=on?c.emoji:(TH.themes.get('other').chip||'✏️');chip.lastChild.textContent=on?n:(TH.themes.get('other').short||'');
   chip.classList.toggle('typed',!!on);if(on&&key!==cuLast){chip.classList.remove('typed');void chip.offsetWidth;chip.classList.add('typed')}cuLast=key}
 };
 if(now||st.theme!=='other')run();else cuT=setTimeout(run,300);
}
/* difficulty is relative to the age: "7 / 10 לגיל 6" with a sentence; one slider per kid in family mode */
// the game's level: 1-10 (default 5), relative to the age. Each note can then go 3 steps easier or harder from it.
const K2N=[0,1,2,3,4,5,6,7,8,9,10],n2k=n=>Math.max(1,Math.min(10,Math.round(n)));
function diffBand(n){return n<=3?1:n<=6?2:n<=8?3:4}
function syncDiff(){
 const fam=st.mode==='family';
 $('diffSingle').hidden=fam;$('diffFam').hidden=!fam;
 const n=+st.diffN||5,a=st.age;
 const ad=+a>=TH.levels.ADULT;
 $('diffFor').textContent=ad?t('diff.forAdult'):t('diff.for',{a});$('diffOut').value=n2k(n);
 $('diffText').textContent=t('diff.text'+diffBand(n)+(+a>=16?'a':''),{n,k:n2k(n),a})+(ad?' '+t('diff.lvAdult'):'');
 document.querySelectorAll('#kids .kd').forEach(el=>el.hidden=!fam);
}
function fromForm(){
 st.places=[...$('placeList').querySelectorAll('input')].map(i=>i.value.replace(/\n/g,' ')).join('\n');st.names=$('names').value;{const a=ageOK($('age').value);if(a)st.age=String(a)}st.theme=$('theme').value;
 const un=$('useNames').checked;if(un!==!!st.useNames){st.useNames=un;drawKids()}
 st.mode=$('modeFamily').checked?'family':'single';
 st.diffN=K2N[+$('diffN').value]||5;st.diff=String(((st.diffN-5)*0.6).toFixed(1));
 st.gender=document.querySelector('input[name=gender]:checked')?.value||'x';st.themeOther=$('themeOther').value;{const pn=$('pName').value.trim(),pl=$('pLikes').value,pf=$('pFact').value.trim();if(pn!==st.pName||pl!==st.pLikes||pf!==st.pFact)st.pTheme=$('theme').value;st.pName=pn;st.pLikes=pl;st.pFact=pf}if(st.theme==='other'&&TH.place.WORK_RE.test(st.themeOther)&&st.places===TH.store.DEFAULTS.places){st.places=TH.place.OFFICE;setTimeout(()=>drawPlaces(),0)}st.story=$('story').value;st.longc=$('longc').value;st.longText=$('longText').value;
 st.fin=$('finPw').checked?'pw':'place';
 st.ink=document.querySelector('input[name=ink]:checked')?.value||'bw';
 if(st.ink==='theme'&&st.theme==='none'){st.ink='color';$('inkColor').checked=true}
 st.password=$('password').value;st.toWhom=$('toWhom').value;st.solutions=$('solutions').checked;st.nikudMode=$('nikudMode').value;st.easy=$('easy').checked;st.meta=$('meta').checked;st.cert=$('cert').checked;st.box=$('box').checked;st.useClaude=$('useClaude').checked;st.onePer=$('onePer').checked;st.longGame=$('longGame').checked||st.onePer;st.subject=$('subject').value;st.grade=+$('grade').value||0;if($('parasha').value!=='')st.parasha=+$('parasha').value;
 typeBoxes().forEach(c=>st.types[c.dataset.t]=c.checked);
 document.querySelectorAll('#kids input').forEach(inp=>{const k=st.kids[+inp.dataset.k];if(!k)return;const f=inp.dataset.f;k[f]=f==='age'?(inp.value?+inp.value:''):f==='diff'?(inp.value?K2N[+inp.value]:''):inp.value;if(f==='diff'){const o=inp.parentElement.querySelector('.kdo');if(o)o.textContent=inp.value+'/10'}});
 save();sync();
}
function save(){store.saveState(st);window.claude?.hot?.snapshot?.(()=>st)}

const form=$('f');
form.addEventListener('input',fromForm);
form.addEventListener('change',fromForm);
$('kids').addEventListener('click',e=>{const d=e.target.closest('[data-del]');if(!d)return;st.kids.splice(+d.dataset.del,1);drawKids();save()});
$('addPlace').addEventListener('click',()=>{st.places+='\n';save();drawPlaces(placesArr().length-1)});
$('placeList').addEventListener('click',e=>{const d=e.target.closest('[data-pdel]');if(!d)return;const a=placesArr();a.splice(+d.dataset.pdel,1);st.places=(a.length?a:['']).join('\n');save();drawPlaces(Math.max(0,Math.min(+d.dataset.pdel,a.length-1)))});
$('placeList').addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target.dataset.p)return;e.preventDefault();fromForm();const i=+e.target.dataset.p,a=placesArr();a.splice(i+1,0,'');st.places=a.join('\n');save();drawPlaces(i+1)});
$('placeList').addEventListener('paste',e=>{const tx=e.clipboardData?.getData('text')||'';if(!tx.includes('\n')||!e.target.dataset.p)return;e.preventDefault();fromForm();const i=+e.target.dataset.p,a=placesArr(),ls=tx.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);a.splice(i,a[i].trim()?0:1,...ls);st.places=a.join('\n');save();drawPlaces(i+ls.length-1)});
$('addKid').addEventListener('click',()=>{st.kids.push({name:'',age:''});drawKids();save();$('kids').lastElementChild.querySelector('input').focus()});

function say(tx,err){const m=$('msg');m.textContent=tx||'';m.className=err?'err':''}
const pagesEl=$('pages');
function zoomFit(){const w=$('viewer').clientWidth-32;pagesEl.style.setProperty('--z',Math.min(1,w/794).toFixed(3))}
new ResizeObserver(zoomFit).observe($('viewer'));

let built=false;
async function generate(opt){
 opt=opt||{};
 fromForm();
 say('');
 try{
  st.claudeOn=!!(st.useClaude&&app.caps.sample);
  if(st.mode==='family'&&!st.kids.some(k=>k.age))throw new Error(t('err.familyNoAge'));
  if(st.claudeOn)say(t('msg.claudeWriting'));
  const res=await TH.engine.build(st,st.seed);
  let warned=false;res.warnings.forEach(w=>{say(w);warned=true});
  pagesEl.innerHTML=res.html;
  if(st.nikudMode&&st.nikudMode!=='off'){try{await TH.nikud.apply(pagesEl,st)}catch(e){say(t('err.nikud'),true);warned=true}}
  try{await document.fonts?.load('700 40px Rubik')}catch(e){}
  await document.fonts?.ready;
  TH.renderers.get('notes').paint(pagesEl,res.model);zoomFit();
  const pages=pagesEl.querySelectorAll('.page').length;
  $('info').innerHTML=t('ui.infoHtml',{count:res.count,pages,sol:st.solutions?t('ui.infoSol'):''});
  ['shuffle','pdf','print'].forEach(i=>$(i).disabled=false);
  if(st.claudeOn&&!warned)say('');
  built=true;document.body.classList.add('built');updM();
  app.lastModel=res.model;app.thSig=thSig(st);setTimeout(()=>typeof thDirty==='function'&&thDirty(),0);
  if(opt.save)saveHunt(opt.save==='new',res);
  if(opt.done&&!demo)showDone(res);
  return res;
 }catch(e){say(e.message||t('err.generic'),true)}
}
/* "צרו את המשחק": the button shows it is working (at least ~0.9s, so the user sees something happen), then the notes and the done message */
let creating=false,made=false;
// puzzle types of the last games made on this device: a new game leans away from them
const RECENT='th.recentTypes';
function recentTypes(){try{return JSON.parse(localStorage.getItem(RECENT)||'[]')}catch(e){return []}}
function rememberTypes(m){try{const now=[...new Set((m&&m.notes||[]).map(n=>n.type))];const prev=recentTypes();localStorage.setItem(RECENT,JSON.stringify([...new Set(now.concat(prev))].slice(0,14)))}catch(e){}}
async function create(){
 if(creating||!checkAge())return;creating=true;endDemo();st.recent=recentTypes();
 const bs=[$('goBtn'),$('mGo')].filter(Boolean);bs.forEach(b=>{b.classList.add('busy');b.setAttribute('aria-busy','true');b.textContent=t('ui.going')});
 await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
 const [res]=await Promise.all([generate({save:'new'}),new Promise(r=>setTimeout(r,900))]);
 if(res)rememberTypes(res.model);made=true;bs.forEach(b=>{b.classList.remove('busy');b.removeAttribute('aria-busy')});$('goBtn').textContent=t('ui.go');creating=false;updM();
 if(res&&!demo){$('viewer').scrollIntoView({behavior:'smooth'});setTimeout(()=>showDone(res),150)}
}
form.addEventListener('submit',e=>{e.preventDefault();create()});
$('shuffle').addEventListener('click',()=>{st.seed=Math.floor(Math.random()*1e9);st.swaps={};save();generate({save:'new'})});
// "replace puzzle" on a note: bump the swap counter of that place; the plan picks the next candidate
/* note toolbar: per-note level, theme, look and theme-context, stored in st.noteOpts like swaps */
const LOOKS=[null,'scroll','stamp','comic','ticket'];
/* every note change: the note dims at once (painted before the work starts), then regenerates, keeps its place on screen and flashes */
const noteEl=i=>{const b=pagesEl.querySelector(`[data-swap="${i}"]`);return b&&b.closest('.note')};
const keyOf=i=>{const pl=TH.place.list(st)[i];return pl==null?null:i+'|'+TH.place.parse(pl).text};
let nbusy=false;
async function noteRun(i,btn,fn){
 const k=keyOf(i),note=noteEl(i);if(!k||!note||nbusy)return;nbusy=true;
 note.classList.add('nbusy');if(btn)btn.classList.add('pressed');$('nbar').classList.add('busy');
 await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
 st.noteOpts=st.noteOpts||{};fn(k);save();const y=note.getBoundingClientRect().top;
 try{await generate({save:'update'})}finally{nbusy=false;$('nbar').classList.remove('busy')}
 const nn=noteEl(i);if(nn){window.scrollBy(0,nn.getBoundingClientRect().top-y);nn.classList.add('nflash');setTimeout(()=>nn.classList.remove('nflash'),900)}
 if(barI===i)fillBar(i);
}
let lvBefore=null;
const opt=k=>Object.assign({},st.noteOpts[k]||{});
async function onAct(b){
 const i=+b.dataset.i,a=b.dataset.nact;
 if(a==='edit'){openEdit(i);return}
 if(a==='up'||a==='down'){const n=app.lastModel&&app.lastModel.notes[i];lvBefore=n?{type:n.type,name:n.typeName,len:TH.D().letters(n.plain||'').length,html:(n.puzzleHtml||'').length,lv:n.level}:null}
 await noteRun(i,b,k=>{const o=opt(k);
  if(a==='up')o.lv=Math.min(5,(o.lv||0)+1);
  if(a==='down')o.lv=Math.max(-5,(o.lv||0)-1);
  // a step first tries the same puzzle at the new level; only if nothing shows does the retry below switch puzzles
  if((a==='up'||a==='down')&&lvBefore){o.keep=lvBefore.type;delete o.vb;delete o.vd}
  if(a==='look'){o.look=LOOKS[(LOOKS.indexOf(o.look||null)+1)%LOOKS.length]}
  if(a==='theme'){const ids=TH.themes.forLang().map(d=>d.id).filter(x=>x!=='none'&&x!=='other');const cur=o.th||st.theme;o.th=ids[(ids.indexOf(cur)+1)%ids.length];if(o.th===st.theme)delete o.th}
  if(a==='ctx'){const c=o.ctx!=null?o.ctx:1;o.ctx=(c+1)%3}
  st.noteOpts[k]=o});
 if((a==='up'||a==='down')&&lvBefore){
  // no visible change (same puzzle, same size, same level): move this note to another puzzle in the same direction
  for(let tries=0;tries<3;tries++){const n=app.lastModel&&app.lastModel.notes[i];if(!n||n.type!==lvBefore.type||TH.D().letters(n.plain||'').length!==lvBefore.len||n.level!==lvBefore.lv)break;
   await noteRun(i,b,k=>{const o=opt(k);o.vb=(o.vb||0)+1;o.vd=a==='up'?1:-1;st.noteOpts[k]=o})}
  const n=app.lastModel&&app.lastModel.notes[i];if(n){const len=TH.D().letters(n.plain||'').length;let msg;
  if(n.type!==lvBefore.type)msg=t('lv.newType',{name:n.typeName});
  else if(len!==lvBefore.len)msg=t(len>lvBefore.len?'lv.longer':'lv.shorter',{n:len,m:lvBefore.len});
  else if(n.level!==lvBefore.lv||Math.abs((n.puzzleHtml||'').length-lvBefore.html)>40)msg=t(a==='up'?'lv.harderSame':'lv.easierSame');
  else msg=t(a==='up'?'lv.edgeUp':'lv.edgeDown');
  app.toast(t(a==='up'?'lv.upT':'lv.downT'),msg)}}
}
/* "החלף חידה": three previews of other puzzles for this note; "עוד 3" shows the next three (up to 10 rounds) */
let swI=-1,swNext=1,swBusy=false;
async function openSwap(i){const k=keyOf(i);if(!k)return;swI=i;swNext=(st.swaps[k]||0)+1;closeBar();$('swH').textContent=t('sw.h',{n:i+1});$('swDlg').showModal();await fillSwap()}
async function fillSwap(){if(swBusy)return;swBusy=true;const k=keyOf(swI),box=$('swList');box.innerHTML=`<p class="help">${esc(t('sw.loading'))}</p>`;
 const tmp=document.createElement('div');tmp.className='sw-tmp';document.body.appendChild(tmp);const cards=[];
 try{for(let j=0;j<3;j++){const v=swNext+j;const s2=JSON.parse(JSON.stringify(st));s2.swaps=Object.assign({},s2.swaps,{[k]:v});if(s2.noteOpts&&s2.noteOpts[k])delete s2.noteOpts[k].type;
   const res=await TH.engine.build(s2,st.seed);tmp.innerHTML=res.html;TH.renderers.get('notes').paint(tmp,res.model);
   const b=tmp.querySelector(`[data-swap="${swI}"]`),src=b&&b.closest('.note');if(!src)continue;const c=src.cloneNode(true);c.querySelectorAll('.ntools,.nchip').forEach(x=>x.remove());
   const a=src.querySelectorAll('canvas'),cc=c.querySelectorAll('canvas');cc.forEach((cv,q)=>{cv.width=a[q].width;cv.height=a[q].height;cv.getContext('2d').drawImage(a[q],0,0)});
   cards.push({v,c,name:(res.model.notes[swI]||{}).typeName||''})}}
 finally{tmp.remove();swBusy=false}
 box.innerHTML='';cards.forEach(({v,c,name})=>{const d=document.createElement('div');d.className='sw-card';d.innerHTML=`<div class="sw-prev"></div><button type="button" class="go sw-pick">${esc(t('sw.pick',{name}))}</button>`;
  const pv=d.querySelector('.sw-prev');c.style.zoom=Math.min(.5,(Math.min(innerWidth,560)-60)/794);pv.appendChild(c);
  d.querySelector('.sw-pick').addEventListener('click',()=>{$('swDlg').close();noteRun(swI,null,kk=>{st.swaps[kk]=v;const o=st.noteOpts[kk];if(o&&o.type)delete o.type})});box.appendChild(d)});
 $('swMore').disabled=swNext+3>30}
$('swMore').addEventListener('click',()=>{swNext+=3;fillSwap();$('swList').scrollTop=0});
function onClick(e){
 const s=e.target.closest('[data-swap]');if(s){openSwap(+s.dataset.swap);return}
 const b=e.target.closest('[data-nact]');if(b&&!b.disabled){onAct(b);return}
 const c=e.target.closest('[data-nsel]');if(c)openBar(+c.dataset.nsel);
}
function onChange(e){const sel=e.target.closest('[data-ntype]');if(!sel)return;const i=+sel.dataset.ntype;
 noteRun(i,sel,k=>{const o=opt(k);if(sel.value)o.type=sel.value;else delete o.type;st.noteOpts[k]=o})}
pagesEl.addEventListener('click',onClick);pagesEl.addEventListener('change',onChange);
$('nbar').addEventListener('click',e=>{if(e.target.closest('[data-barx]')){closeBar();return}if(e.target.closest('[data-nzoom]')){zoomNote(barI);return}onClick(e)});
function zoomNote(i){const src=noteEl(i);if(!src)return;const c=src.cloneNode(true);c.querySelectorAll('.ntools,.nchip').forEach(x=>x.remove());
 const a=src.querySelectorAll('canvas'),b=c.querySelectorAll('canvas');b.forEach((cv,k)=>{cv.width=a[k].width;cv.height=a[k].height;cv.getContext('2d').drawImage(a[k],0,0)});
 c.style.zoom=Math.min(1,1.6*(innerWidth-16)/794);const box=$('zoomBox');box.innerHTML=`<p class="zhint">${t('nt.zoomHint')}</p>`;box.appendChild(c);$('zoomDlg').showModal()}
$('zoomDlg').addEventListener('click',e=>{if(e.target.closest('[data-zx]')||e.target===$('zoomDlg'))$('zoomDlg').close()});$('nbar').addEventListener('change',onChange);
document.addEventListener('touchstart',()=>{},{passive:true});// lets :active show on iOS
/* phone: one "✏️ שינוי" chip per note opens a real-size bar at the bottom with that note's controls */
let barI=-1;
function fillBar(i){const tl=noteEl(i)&&noteEl(i).querySelector('.ntools');if(!tl){closeBar();return}
 $('nbarT').textContent=t('note.nth',{n:i+1})+' · '+(tl.querySelector('.nlv')||{}).textContent;$('nbarB').innerHTML=tl.innerHTML;$('nbarB').querySelector('.nlv')?.remove();
 pagesEl.querySelectorAll('.note.nsel').forEach(n=>n.classList.remove('nsel'));noteEl(i).classList.add('nsel')}
function openBar(i){barI=i;fillBar(i);$('nbar').hidden=false;document.body.classList.add('nbar-open');noteEl(i).scrollIntoView({behavior:'smooth',block:'center'})}
function closeBar(){barI=-1;$('nbar').hidden=true;document.body.classList.remove('nbar-open');pagesEl.querySelectorAll('.note.nsel').forEach(n=>n.classList.remove('nsel'))}
/* ✏️ editing: the story line, and the secret message for cipher types (it must still contain the hiding place) */
let edI=-1;
const lettersOf=s=>TH.D().letters(s||'').join('');
function edModel(i){return app.lastModel&&app.lastModel.notes[i]}
function openEdit(i){const n=edModel(i);if(!n)return;edI=i;
 const k=keyOf(i),o=(st.noteOpts||{})[k]||{};
 $('neH').textContent=t('ne.h',{n:i+1});
 $('neStory').value=o.story!=null?o.story:(n.story?n.story.chapter:(n.intro?n.intro.text:''));
 $('neMsgBox').hidden=!n.cipher;$('neNoMsg').hidden=!!n.cipher;
 $('neMsg').value=o.msg||n.plain||n.place.text;$('nePlace').textContent=n.place.text;
 const pq=n.puzzle&&n.puzzle.q,cq=o.q||pq;$('neQBox').hidden=!cq;$('neQOpen').hidden=!!cq;if(cq)$('neNoMsg').hidden=true;
 $('neQ').value=cq?cq.q:'';$('neA').value=cq?cq.a:'';$('neW1').value=cq&&cq.w[0]||'';$('neW2').value=cq&&cq.w[1]||'';
 neCheck();$('neDlg').showModal()}
$('neQOpen').addEventListener('click',()=>{$('neQBox').hidden=false;$('neQOpen').hidden=true;$('neNoMsg').hidden=true;$('neQ').focus()});
['neQ','neA','neW1','neW2'].forEach(id=>$(id).addEventListener('input',()=>neCheck()));
function qErr(){const q=$('neQ').value.trim(),a=$('neA').value.trim(),w=$('neW1').value.trim()||$('neW2').value.trim();if(!q&&!a)return '';if(!q)return t('ne.errQ');if(!a)return t('ne.errA');if(!w)return t('ne.errW');return ''}
function neCheck(){const n=edModel(edI);const qe=qErr();if(!n||!n.cipher){$('neErr').textContent=qe;$('neErr').hidden=!qe;$('neSave').disabled=!!qe;return !qe}
 const v=$('neMsg').value,max=Math.max(TH.engine.capOf(n.type),lettersOf(n.place.text).length);const len=lettersOf(v).length;
 $('neCount').textContent=t('ne.count',{n:len,max});
 let err=qErr();if(err);else if(!lettersOf(v).includes(lettersOf(n.place.text)))err=t('ne.errPlace',{p:n.place.text});else if(len>max)err=t('ne.errLong',{max});
 $('neErr').textContent=err;$('neErr').hidden=!err;$('neSave').disabled=!!err;return !err}
$('neMsg').addEventListener('input',neCheck);
$('neAdd').addEventListener('click',()=>{const n=edModel(edI);if(n){$('neMsg').value=($('neMsg').value.trim()+' '+n.place.text).trim();neCheck()}});
$('neReset').addEventListener('click',()=>{const i=edI;$('neDlg').close();noteRun(i,null,k=>{const o=opt(k);delete o.msg;delete o.story;delete o.q;if(o.type==='personal')delete o.type;st.noteOpts[k]=o})});
$('neForm').addEventListener('submit',e=>{e.preventDefault();if(!neCheck())return;const i=edI,n=edModel(i);$('neDlg').close();
 noteRun(i,null,k=>{const o=opt(k);const sv=$('neStory').value.trim();const orig=n.story?n.story.chapter:(n.intro?n.intro.text:'');
  if(sv!==orig)o.story=sv;else delete o.story;
  if(n.cipher){const mv=$('neMsg').value.trim();if(mv&&mv!==n.plain)o.msg=mv}
  {const q=$('neQ').value.trim(),a=$('neA').value.trim(),w=[$('neW1').value.trim(),$('neW2').value.trim()].filter(Boolean);const pq=n.puzzle&&n.puzzle.q;
   if(q&&a&&!(pq&&!o.q&&pq.q===q&&pq.a===a&&pq.w.join('|')===w.join('|')))o.q={q,a,w};else if(!q&&!a)delete o.q}
  st.noteOpts[k]=o})});

/* ---------- design layer: demo state, live preview, theme chips, mobile CTA ---------- */
// language: one button opens the list of languages (built for many); the choice is saved as the default
{const btn=$('langBtn'),dlg=$('langDlg');if(btn&&TH.lang){const L=TH.lang.LIST.filter(l=>TH.lang.ready(l.code));
 $('langCur').textContent=TH.lang.cur.name;$('langCur').lang=TH.lang.code;btn.hidden=L.length<2;
 $('langList').innerHTML=L.map(l=>`<li><button type="button" class="lang-opt" data-lang="${l.code}" lang="${l.code}" dir="${l.dir}"${l.code===TH.lang.code?' aria-current="true"':''}><b>${esc(l.name)}</b>${l.en!==l.name?`<small lang="en">${esc(l.en)}</small>`:''}${l.code===TH.lang.code?'<span class="ck" aria-hidden="true">✓</span>':''}</button></li>`).join('');
 btn.addEventListener('click',()=>dlg.showModal());
 $('langList').addEventListener('click',e=>{const o=e.target.closest('.lang-opt');if(!o)return;if(o.dataset.lang===TH.lang.code){dlg.close();return}TH.lang.set(o.dataset.lang)})}}
$('themeChips').innerHTML=TH.themes.forLang().map(d=>`<button type="button" class="chip" role="radio" data-v="${esc(d.id)}"><span class="e" aria-hidden="true">${d.chip||'⭐'}</span>${esc(d.short||d.label)}</button>`).join('');
// after a game exists, switching the theme can be undone from a small notice
function undoToast(prev){document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');
 d.innerHTML=`<b>${esc(t('ui.themeChanged'))}</b><button type="button" class="undo">${esc(t('ui.undo'))}</button>`;
 d.querySelector('.undo').addEventListener('click',()=>{d.remove();clearTimeout(regenT);Object.assign(st,prev);save();toForm();sync();generate({save:'update'})});
 document.body.appendChild(d);setTimeout(()=>d.remove(),10000)}
$('themeChips').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;if(made&&!demo&&c.dataset.v!==st.theme){const prev=JSON.parse(JSON.stringify(st));setTimeout(()=>undoToast(prev),250)}setTimeout(bdayOpen,0);$('theme').value=c.dataset.v;$('theme').dispatchEvent(new Event('change',{bubbles:true}));if(c.dataset.v==='other')setTimeout(()=>$('themeOther').focus(),0)});
let demo=!store.hasState();
document.body.classList.toggle('demo',demo);
// the phone's bottom button is "צרו את המשחק" until the user created the game once, then it downloads the PDF

function updM(){if(creating)return;const m=$('mGo');m.classList.toggle('pend',pend());m.innerHTML=pend()?t('pd.apply'):built&&!demo&&made?$('pdf').innerHTML:t('ui.go')}
function pend(){return !$('thApplyBox').hidden}
function endDemo(){if(!demo)return;demo=false;document.body.classList.remove('demo');updM()}
function toast(title,body){document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.innerHTML=`<button type="button" aria-label="${t('ui.close')}">×</button><b>${esc(title)}</b>${esc(body)}`;d.querySelector('button').addEventListener('click',()=>d.remove());document.body.appendChild(d);setTimeout(()=>d.remove(),12000)}
const live=()=>built&&!$('useClaude').checked;
let regenT;
const TH_TEXT=new Set(['themeOther','pName','pLikes','pFact']);
function thSig(s){return [s.theme,s.themeOther||'',s.pName||'',s.pLikes||'',s.pFact||''].join('|')}
function thDirty(){$('thApplyBox').hidden=!(built&&!demo&&app.thSig!=null&&thSig(st)!==app.thSig);updM()}
function thMoreLabel(){const b=$('thMore'),has=st.pName||st.pLikes||st.pFact,bd=st.theme==='birthday';$('thMoreH').textContent=t(bd?'pd.hBday':'pd.h');
 const fl=$('pFact').previousElementSibling;fl.textContent=t(bd?'pd.factBday':'pd.fact');$('pFact').placeholder=t(bd?'pd.factBdayPh':'pd.factPh');$('thMoreBtn').textContent=!b.hidden?t('pd.hide'):has?(st.pName?t('pd.saved',{name:st.pName}):t('pd.savedNo')):t(st.theme==='birthday'?'pd.addBday':'pd.add')}
let bdayOpened=false;function bdayOpen(){if(st.theme==='birthday'&&!bdayOpened&&!(st.pName||st.pLikes||st.pFact)){bdayOpened=true;$('thMore').hidden=false;$('thMoreBtn').setAttribute('aria-expanded','true')}thMoreLabel()}
$('thMoreBtn').addEventListener('click',()=>{const b=$('thMore');b.hidden=!b.hidden;$('thMoreBtn').setAttribute('aria-expanded',String(!b.hidden));thMoreLabel();if(!b.hidden)$('pName').focus()});
$('thApply').addEventListener('click',async()=>{const b=$('thApply');b.disabled=true;try{await generate({save:'update'})}finally{b.disabled=false}thDirty();const d=$('thDone');d.textContent=t('pd.done');d.hidden=false;clearTimeout(d._t);d._t=setTimeout(()=>{d.hidden=true},2200)});
form.addEventListener('input',e=>{if(TH_TEXT.has(e.target.id)){endDemo();thDirty();return}});
form.addEventListener('input',e=>{if(TH_TEXT.has(e.target.id))return;endDemo();if(live()){clearTimeout(regenT);regenT=setTimeout(()=>generate({save:'update'}),600)}});
form.addEventListener('change',e=>{endDemo();if(live()&&e.target.type!=='text'&&e.target.tagName!=='TEXTAREA'){clearTimeout(regenT);regenT=setTimeout(()=>generate({save:'update'}),200)}});
$('clearDemo').addEventListener('click',()=>{endDemo();st.places='';save();drawPlaces(0);built=false;document.body.classList.remove('built');['shuffle','pdf','print'].forEach(i=>$(i).disabled=true);pagesEl.innerHTML=`<div class="empty">${t('ui.emptyMine')}</div>`;updM();$('placeList').scrollIntoView({behavior:'smooth',block:'center'})});
$('mGo').addEventListener('click',()=>{if(pend()&&!creating){$('thApply').click();return}if(built&&!demo&&made&&!creating){$('pdf').click();return}create()});

function start(data){
 if(data&&data.places!==undefined)st=Object.assign({},DEF,data);
 toForm();
 if(st.places.trim())generate();
}
/* ---------- "המטמונים שלי": every generated hunt is saved and can be reopened / reprinted ---------- */
const hunts=store.hunts;let curId=null;
function huntEmoji(stt){if(stt.theme==='other'&&(stt.themeOther||'').trim())return TH.custom(stt.themeOther).emoji;const d=TH.themes.get(stt.theme);return (d&&d.chip)||'🗺️'}
let autoId=null; // a hunt saved by typing before "create": the first "create" updates it instead of adding a second copy
function saveHunt(isNew,res){
 if(demo)return;
 try{
  const snap=hunts.snapshot(st);snap.count=res?res.count:null;
  if(isNew&&curId&&curId===autoId){isNew=false;autoId=null}
  if(isNew&&curId){const old=hunts.get(curId),a=old&&hunts.stateOf(old),b=hunts.stateOf(snap);if(a&&(JSON.stringify(a)===JSON.stringify(b)||a.places===b.places&&a.seed===b.seed))isNew=false}// same hunt again, or the same spots with another theme or age: no duplicate ("shuffle" changes the seed and keeps a new version)
  if(!isNew&&curId){const old=hunts.get(curId);if(old){snap.id=old.id;snap.createdAt=old.createdAt;if(old.renamed){snap.title=old.title;snap.renamed=true}}}
  const wasNew=!curId;const rec=hunts.save(snap);if(isNew)autoId=null;else if(wasNew)autoId=rec.id;curId=rec.id;
  $('savedPill').hidden=false;drawHunts(rec.id);
 }catch(e){}
}
function huntMeta(rec){
 const s=rec.state,d=new Date(rec.createdAt);
 const ages=s.mode==='family'?(s.kids||[]).filter(k=>k.age).map(k=>k.age):[s.age];
 const n=rec.count||(TH.place.list(s).length+1);
 return [`${d.getDate()}.${d.getMonth()+1}`,t('hunts.notes',{n}),ages.length>1?t('hunts.ages',{a:ages.join(', ')}):t('hunts.age',{a:ages[0]})].join(' · ');
}
function drawHunts(fresh){
 const list=hunts.list();$('huntsCount').textContent=list.length||'';
 $('huntsEmpty').hidden=!!list.length;
 {const other=TH.lang&&TH.lang.code==='he'?'en':'he';let n=0;try{n=(JSON.parse(localStorage.getItem('matmon-hunts'+(other==='he'?'':'.'+other))||'{}').items||[]).length}catch(e){}
  const o=$('huntsOther');if(o){o.hidden=!n;if(n)o.innerHTML=`${esc(t('hunts.other',{n,lang:other==='he'?'עברית':'English'}))} <a href="?lang=${other}" lang="${other}">${other==='he'?'מעבר לעברית':'Switch to English'}</a>`}}
 $('huntsList').innerHTML=list.map(h=>{const rec=hunts.get(h.id);if(!rec)return '';const pl=TH.place.list(rec.state).slice(0,3).map(x=>x.replace(/[\[\]]/g,'')).join(' · ');
  return `<li class="hunt${h.id===fresh?' new':''}" data-id="${esc(h.id)}"><div class="hunt-emo">${huntEmoji(rec.state)}</div><input class="hunt-title" value="${esc(h.title||'')}" aria-label="${t('hunts.rename')}"><div class="hunt-meta">${esc(huntMeta(rec))}</div><div class="hunt-places">${esc(pl)}</div><div class="hunt-acts"><button type="button" data-act="open">${t('hunts.open')}</button><button type="button" data-act="pdf">${t('hunts.pdf')}</button><button type="button" data-act="rename">${t('hunts.rename')}</button><button type="button" data-act="del">${t('hunts.del')}</button></div></li>`}).join('');
}
function openDrawer(on){const d=$('huntsDrawer'),sc=$('huntsScrim');if(on){drawHunts();d.hidden=false;requestAnimationFrame(()=>{d.classList.add('on');sc.classList.add('on')});setTimeout(()=>$('huntsClose').focus(),50)}else{d.classList.remove('on');sc.classList.remove('on');setTimeout(()=>{d.hidden=true},260);$('huntsBtn').focus()}}
async function loadHunt(id){const rec=hunts.get(id);if(!rec)return false;st=hunts.stateOf(rec);curId=rec.id;demo=false;document.body.classList.remove('demo');save();toForm();drawKids();await generate();return true}
$('huntsBtn').addEventListener('click',()=>openDrawer(true));
$('savedPill').addEventListener('click',()=>openDrawer(true));
$('huntsClose').addEventListener('click',()=>openDrawer(false));
$('huntsScrim').addEventListener('click',()=>openDrawer(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('huntsDrawer').hidden)openDrawer(false)});
$('huntsList').addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const li=b.closest('.hunt'),id=li.dataset.id;
 if(b.dataset.act==='rename'){const i=li.querySelector('.hunt-title');i.focus();i.select();return}
 if(b.dataset.act==='del'){const rec=hunts.get(id);hunts.remove(id);if(curId===id)curId=null;li.remove();drawHunts();
  document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.innerHTML=`<b>${t('hunts.deleted')}</b> <button type="button" class="undo">${t('hunts.undo')}</button>`;
  d.querySelector('.undo').addEventListener('click',()=>{if(rec)hunts.save(rec);drawHunts(rec&&rec.id);d.remove()});document.body.appendChild(d);setTimeout(()=>d.remove(),8000);return}
 openDrawer(false);
 if(await loadHunt(id)){$('viewer').scrollIntoView({behavior:'smooth'});if(b.dataset.act==='pdf')setTimeout(()=>$('pdf').click(),100)}
});
$('huntsList').addEventListener('change',e=>{const i=e.target.closest('.hunt-title');if(!i)return;const rec=hunts.get(i.closest('.hunt').dataset.id);if(!rec)return;rec.title=i.value.trim()||rec.title;rec.renamed=true;hunts.save(rec)});
$('huntsList').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest('.hunt-title'))e.target.blur()});
drawHunts();

document.addEventListener('input',e=>{if(e.target.matches&&e.target.matches('input[type=range]'))fillRange(e.target)});
new MutationObserver(fillAll).observe($('f'),{childList:true,subtree:true});fillAll();
document.getElementById('age').addEventListener('input',e=>{const i=e.target,c=i.value.replace(/\D/g,'');if(c!==i.value)i.value=c;if(ageOK(c))document.getElementById('ageErr').hidden=true;ageNote()});
// typing 7 next to an existing 8 gives 78: select the old value on focus, and say plainly when the game turns adult
{const a=document.getElementById('age');const sel=()=>setTimeout(()=>{try{a.select()}catch(e){}},0);a.addEventListener('focus',sel);a.addEventListener('mouseup',e=>{if(document.activeElement===a&&a.selectionStart===a.selectionEnd)sel()})}
function ageNote(){const n=document.getElementById('ageNote');if(!n)return;const v=+document.getElementById('age').value;n.hidden=!(v>=19&&v<=120);if(!n.hidden)n.textContent=t('form.ageAdult',{a:v})}
ageNote();
// after a language switch that left the spots behind, say where they are
try{const f=sessionStorage.getItem('th.spotsStayed');if(f){sessionStorage.removeItem('th.spotsStayed');const L=(TH.lang.LIST.find(x=>x.code===f)||{});setTimeout(()=>toast('🌐',t('ui.spotsStayed',{lang:TH.i18n.lang==='he'?L.name:L.en})),800)}}catch(e){}
document.getElementById('age').addEventListener('blur',()=>{if(TH.app.st.mode!=='family'&&!ageOK(document.getElementById('age').value))document.getElementById('ageErr').hidden=false});
/* share: QR of the public site, native share, WhatsApp, copy */
function siteUrl(){return (TH.config&&TH.config.site)||location.href}
$('shareTop').addEventListener('click',()=>{const u=siteUrl();$('shareUrl').textContent=u.replace(/^https?:\/\//,'');
 try{const q=qrcode(0,'M');q.addData(u);q.make();$('shareQr').innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true})}catch(e){$('shareQr').textContent=''}
 $('shareWa').href='https://wa.me/?text='+encodeURIComponent(t('share.qrMessage',{url:u}));$('shareNative').hidden=!navigator.share;$('shareDlg').showModal()});
$('shareNative').addEventListener('click',async()=>{try{await navigator.share({title:t('share.title'),text:t('share.text'),url:siteUrl()})}catch(e){}});
$('shareCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(siteUrl());$('shareCopy').textContent=t('share.copiedShort')}catch(e){}});
document.querySelectorAll('.dlg').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})});
/* "the game was created": a clear confirmation after pressing Create */
function prepList(m){const ty=new Set((m&&m.notes||[]).map(n=>n.type));const h=(m&&m.notes||[]).map(n=>n.puzzleHtml||'').join(' ');const out=[t('prep.print')];
 if(ty.has('mirror')||/class="[^"]*mir/.test(h))out.push(t('prep.mirror'));
 if(['maze','weave','coords','arrows','cross','wordsearch','diff','count','picture','symbol','pigpen'].some(x=>ty.has(x)))out.push(t('prep.pencil'));
 out.push(m&&m.st&&m.st.fin==='place'?t('prep.treasure'):t('prep.prize'));if(!(m&&m.st&&m.st.onePer))out.push(t('prep.scissors'));out.push(t('prep.tape'));return t('prep.h')+' '+out.join(' · ')}
function showDone(res){const pages=pagesEl.querySelectorAll('.page').length;$('doneText').textContent=t('done.text',{count:res.count,pages});$('donePrep').textContent=prepList(res.model||app.lastModel);$('doneEx').hidden=st.places!==TH.store.DEFAULTS.places;$('doneBox').checked=st.box!==false;$('doneCert').checked=!!st.cert;$('doneDlg').showModal();setTimeout(()=>$('doneSee').focus(),50)}
// extras right from the done dialog: the same settings as in Advanced
[['doneBox','box'],['doneCert','cert']].forEach(([d,f])=>$(d).addEventListener('change',()=>{$(f).checked=$(d).checked;$(f).dispatchEvent(new Event('change',{bubbles:true}))}));
$('exClear').addEventListener('click',()=>$('clearDemo').click());
$('clearDemo').addEventListener('click',()=>{$('exBar').hidden=true});
$('donePdf').addEventListener('click',()=>{$('doneDlg').close();$('pdf').click()});
$('donePrint').addEventListener('click',()=>{$('doneDlg').close();$('print').click()});
$('doneSee').addEventListener('click',()=>{$('doneDlg').close();const n=pagesEl.querySelector('.note');if(n){n.scrollIntoView({behavior:'smooth',block:'center'});n.classList.add('nflash');setTimeout(()=>n.classList.remove('nflash'),900)}});
$('thParasha').addEventListener('change',e=>{$('parasha').value=e.target.value;$('parasha').dispatchEvent(new Event('change',{bubbles:true}))});
$('typesAll')&&$('typesAll').addEventListener('click',()=>{typeBoxes().forEach(c=>c.checked=true);fromForm()});
$('typesNone')&&$('typesNone').addEventListener('click',()=>{typeBoxes().forEach(c=>c.checked=false);fromForm()});
Object.assign(app,{say,toast,generate,save,toForm,pagesEl,start,loadHunt,openDrawer});
})(window.TH);

