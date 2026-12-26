/* Renderer registry + the "notes" renderer: printable A4 pages (prologue, two notes per page,
   certificate, solutions) from the model that TH.engine.hunt() returns.
   TH.renderers.register({id, render(model) -> html, paint?(root, model)}).
   Future renderers (treasure map, outdoor map area) consume the same model. */
(function(TH){
const {esc,tint}=TH.util, t=TH.t;
TH.renderers=TH.renderers||TH.registry('renderer');

// the note's level on the same 1-5 scale as the form: the form's level (per kid in family mode) plus the note's own steps
const lvOf=(n,st)=>{const k0=Math.max(1,Math.min(10,Math.round(n.kid&&+n.kid.diff?+n.kid.diff:+st.diffN||5)));return {k0,k:k0+(n.lvAdj||0)}};
function noteHtml(n,i,st,th,body,title,ptype){
 const LV=lvOf(n,st);
 const forWho=n.kidLabel?`<div class="for">${esc(n.kidLabel)}</div>`:'';
 const pal=TH.themes.paletteFor(st);const c=pal?pal[i%pal.length]:null;
 const sw=n.place&&!n.final?`<div class="ntools" data-html2canvas-ignore><button type="button" class="swap" data-swap="${i}" title="${t('note.swapTitle')}">${t('note.swap')}</button>`
  +`<button type="button" class="nt" data-nact="up" data-i="${i}" title="${t('nt.upT')}"${n.lvAdj>=5?' disabled':''}>${t('nt.up')}</button>`
  +`<button type="button" class="nt" data-nact="down" data-i="${i}" title="${t('nt.downT')}"${n.lvAdj<=-5?' disabled':''}>${t('nt.down')}</button>`
  +(n.typeOpts&&n.typeOpts.length>1?`<select class="nt nt-type" data-ntype="${i}" aria-label="${t('nt.typeT')}" title="${t('nt.typeT')}"><option value="">${t('nt.typeAuto')}</option>${(o=>{const op=x=>`<option value="${x.id}"${n.pinned&&x.id===n.type?' selected':''}>${esc(x.name)}</option>`;const a=o.filter(x=>x.fit),b=o.filter(x=>!x.fit);return a.length&&b.length?`<optgroup label="${t('nt.typeFit')}">${a.map(op).join('')}</optgroup><optgroup label="${t('nt.typeMore')}">${b.map(op).join('')}</optgroup>`:o.map(op).join('')})(n.typeOpts)}</select>`:'')
  +`<button type="button" class="nt" data-nact="theme" data-i="${i}" title="${t('nt.themeT')}">${t('nt.theme')}</button>`
  +`<button type="button" class="nt" data-nact="look" data-i="${i}" title="${t('nt.lookT')}">${t('nt.look')}</button>`
  +(n.hasWorld?`<button type="button" class="nt${n.ctx>=2?' on':''}" data-nact="ctx" data-i="${i}" title="${t('nt.ctxT')}">${t('nt.ctx')}</button>`:'')
  +`<button type="button" class="nt" data-nact="edit" data-i="${i}" title="${t('nt.editT')}">${t('nt.edit')}</button>`
  +`<span class="nlv">${(LV.k<1?t('nt.levelLo')+' '+'●'.repeat(1-LV.k):LV.k>10?t('nt.levelHi')+' '+'●'.repeat(LV.k-10):t(n.tier>=TH.levels.ADULT?'nt.levelA':'nt.level',{k:LV.k,a:n.age}))}${n.userMsg||n.userStory!=null?' · ✏️':''}</span>`+`</div><button type="button" class="nchip" data-nsel="${i}" data-html2canvas-ignore>${t('nt.chip')}</button>`:'';

 return `<div class="note${n.twist?' twist':''}${c?'':' bw'}${n.look?' look-'+n.look:''}"${n.type?` data-t="${n.type}"`:''} data-age="${n.age||''}"${c?` style="--c:${c};--t:${tint(c)}"`:''}>${sw}<div class="frame"><div class="head"><div><h2 class="hl">${n.deco||th.deco} ${esc(title)}</h2>${ptype?`<div class="ptype">${esc(ptype)}</div>`:''}${forWho}</div><div class="num">${i+1}</div></div><div class="body">${body}</div></div></div>`;
}
const adult=()=>`<div class="adult">${t('note.adult')}</div>`;

function noteBody(n,th){
 let body=n.puzzleHtml;
 const arr=n.arrive?`<p class="arrive">📍 ${esc(n.arrive.line)}${n.arrive.extra?`<br><small>${esc(n.arrive.extra)}</small>`:''}</p>`:'';
 if(n.userStory!=null){if(n.userStory)body=`<p class="chap">${esc(n.userStory)}</p>`+body}
 else if(n.story)body=`<p class="chap${n.story.scene?' scene':''}">${esc(n.story.chapter)} ${n.story.twist?`<span class="twist-tag">⚡ ${t('story.twistTag')}</span>${esc(n.story.twist)} `:''}${esc(n.story.intro)}</p>`+body;
 else if(n.intro)body=`<p class="intro">${n.intro.names?'<b>'+t('note.toHtml',{names:esc(n.intro.names)})+'</b> ':''}${esc(n.intro.text)}</p>`+body;
 const foot=[];
 if(n.piece)foot.push(`<div class="piece">${n.index===0?`<em class="pc-hint">${t('piece.hint')}</em>`:''}🧩 ${n.piece.map(x=>`<span><small>${x.n}</small>${x.letter}</span>`).join('')}</div>`);
 if(n.story)foot.push(`<p class="tease">${t('note.nextHtml',{head:esc(n.story.tease)})}</p>`);
 if(foot.length)body+=`<div class="nfoot">${foot.join('')}</div>`;
 if(n.adult)body+=adult();
 return arr+body;
}

function recallBox(f){
 if(!f.recall)return '';const isL=TH.D().isL;
 return `<div class="recall"><p>${t('final.recallHtml',{n:f.recall.note})}</p><div class="boxes">${[...f.recall.word].filter(isL).map(()=>'<span class="box"></span>').join('')}</div></div>`;
}
function finalBody(f){return finalCore(f)+recallBox(f)}
function finalCore(f){
 if(f.kind==='place')return `<div class="pic"><p class="big" style="font-size:1.5em">${esc(f.endText)}</p><p>${t('final.placeHtml')}</p><div class="emo" style="font-size:110px">🎁</div></div>`;
 if(f.kind==='meta'&&f.pics)return `<p class="intro">${esc(f.endText)}</p><p style="margin:0">${t('final.picHtml',{to:esc(f.to)})}</p><div class="boxes meta pics">${f.pics.map((x,j)=>`<span class="box"><small>${j+1}</small></span>`).join('')}</div>`;
 if(f.kind==='meta'){
  let j=0;const isL=TH.D().isL;
  const slots=f.words.map(w=>`<span class="mslot">${[...w].filter(isL).map(()=>{j++;return `<span class="box"><small>${j}</small></span>`}).join('')}</span>`).join('<span class="gap"></span>');
  return `<p class="intro">${esc(f.endText)}</p><p style="margin:0">${t(f.box?'final.metaBoxHtml':'final.metaHtml',{to:esc(f.to)})}</p><div class="boxes meta">${slots}</div>`;
 }
 return `<p class="intro">${esc(f.endText)}</p><p style="margin:0">${t('final.pwHtml',{to:esc(f.to)})}</p>${f.puzzle.html}`;
}

function prologuePage(m){
 const {st,theme:th,story,names,kids}=m;
 const who=names?`<p class="to"><b>${t('pro.to')}</b> ${esc(names)}</p>`:`<p class="to"><b>${t('pro.to')}</b> ${esc(m.aud==='a'&&(th.who==='גיבורים'||th.adultWho)?t('pro.who@a'):st.gender==='x'&&TH.gender?TH.gender.both(th.who):th.who)}</p>`;
 const goal=st.fin==='place'?t('pro.goalPlace'):t('pro.goalPw');
 return `<div class="page prologue" data-theme="${esc(st.theme)}" data-age="${kids.length?Math.min(...kids.map(k=>+k.age)):st.age}"><div class="pin"><div class="ptag">${t('pro.tag')}</div><h1>${th.deco} ${esc(story.title)}</h1>${who}<p class="open">${esc(story.open.replace(/(^|[.!?] )([^,{.!?]+), \{מי\}/,(x,p,v)=>th.who.split(' ')[0]===v.trim().split(' ')[0]?p+'{מי}':x).replace('{מי}',m.aud==='a'&&(th.who==='גיבורים'||th.adultWho)?t('pro.who@a'):st.gender==='x'&&TH.gender?TH.gender.both(th.who):th.who))}</p><h3>${t('pro.goal')}</h3><p>${goal}</p>${(kids.length?Math.min(...kids.map(k=>+k.age)):+st.age)<=6?(m.meta?`<p>${t('pro.ruleMeta')}</p>`:''):`<h3>${t('pro.rules')}</h3><ul><li>${t('pro.rule1')}</li><li>${t('pro.rule2')}</li><li>${t('pro.rule3')}</li>${m.meta?`<li>${t('pro.ruleMeta')}</li>`:''}</ul>`}${story.oath?`<div class="oath"><p>${t(st.theme==='parasha'&&m.aud!=='a'?'pro.oathParHtml':'pro.oathHtml')}</p><p>"${esc(story.oath)}"</p><div class="sig">${t('pro.signatures')}<span></span><span></span><span></span></div></div>`:''}<p class="go"><b>${t('pro.go')}</b></p></div></div>`;
}

function boxOn(m){const st=m.st,f=m.final;return st.fin!=='place'&&st.box!==false&&f&&f.kind==='meta'&&!f.pics&&+f.age>=7}
function boxPage(m){const {st,theme:th,story,final:f}=m;const L=TH.D().letters(f.pw||'');
 const boxes=TH.D().wordsOf(f.pw||'').map(w=>`<span class="bxw">${TH.D().letters(w).map(()=>'<span class="box"></span>').join('')}</span>`).join('');
 const end=story?story.end:th.end;
 return `<div class="page boxpg" data-theme="${esc(st.theme)}"><div class="bxin"><p class="bxhint">${t('box.hint')}</p><h1>🔒 ${t('box.title')} ${th.deco}</h1>
 <p class="bxsub">${t('box.lock',{n:L.length})}</p><div class="bxlock">${boxes}</div><div class="bxart" aria-hidden="true">🎁</div>
 <div class="bxcut">✂ - - - - - - - - - - - - - - - - - - - - - - - - - -</div>
 <div class="bxend"><p class="bxread">${t('box.read')}</p><p class="bxtext">${esc(end)}</p></div></div></div>`}
function certPage(m){
 const {st,theme:th,story,names}=m;
 const badge=`<svg class="cbadge" viewBox="0 0 200 200" width="190" height="190"><path d="M100 8l24 50 55 7-40 38 10 54-49-26-49 26 10-54-40-38 55-7z" fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="108" r="34" fill="none" stroke="#000" stroke-width="2" stroke-dasharray="5 4"/><text x="100" y="118" font-size="30" text-anchor="middle">${th.deco}</text></svg>`;
 return `<div class="page cert" data-theme="${esc(st.theme)}"><div class="cin"><h1>${t('cert.title')}</h1><p class="csub">${esc(story?story.end:th.end.replace(/!.*/,'!'))}</p><p>${t('cert.awardedTo')}</p><div class="cnames">${names?`<b>${esc(names)}</b>`:'<span class="ln"></span><span class="ln"></span>'}</div><p>${t('cert.for')}</p>${badge}<p class="small">${t('cert.color')}</p><div class="csig"><div><span class="ln"></span><small>${t('cert.date')}</small></div><div class="seal">${t('cert.sealHtml')}</div><div><span class="ln"></span><small>${t('cert.signature')}</small></div></div></div></div>`;
}

function qrBlock(){
 try{const msg=t('share.qrMessage',{url:TH.config.site});
  const q=qrcode(0,'M');q.addData('https://wa.me/?text='+encodeURIComponent(msg));q.make();
  return `<div class="share"><div class="qr">${q.createSvgTag({cellSize:3,margin:2})}</div><div><b>${t('share.qrTitle')}</b><br>${t('share.qrText')}<br><small dir="ltr">${TH.config.siteLabel}</small></div></div>`}catch(e){return ''}
}

function solutionPages(m){
 const {st,story,kids,notes,final:fin}=m;const mp=m.meta;const total=notes.length+1;
 const P=TH.puzzles;
 const rows=[];if(story)rows.push(`<tr><td>0</td><td>${t('sol.handStart')}</td>${kids.length?`<td>${t('sol.everyone')}</td>`:''}<td>${t('sol.briefing')}</td><td>${t('sol.storyHtml',{title:esc(story.title)})}</td></tr>`);
 rows.push(...notes.map((n,i)=>{
  const where=i===0?(story?t('sol.handWithBriefing'):t('sol.handStart')):esc(notes[i-1].place.text);
  const def=P.get(n.type);
  let sol=`<b>${esc(n.place.text)}</b>`;
  if(def.solution)sol=def.solution(n);
  else if(n.puzzle.extra)sol=`${esc(n.puzzle.extra)} ${t('sol.arrow')} <b>${esc(n.place.text)}</b>`;
  if(n.piece)sol+=` · 🧩 ${n.piece.map(x=>`${x.n}=${x.letter}`).join(' ')}`;
  return `<tr><td>${i+1}</td><td>${where}</td>${kids.length?`<td>${esc(st.useNames&&n.kid.name?n.kid.name:t('sol.age',{age:n.kid.age}))}</td>`:''}<td>${n.typeName}</td><td>${sol}</td></tr>`;
 }));
 const lastWhere=esc(notes[notes.length-1].place.text);
 rows.push(`<tr><td>${total}</td><td>${lastWhere}</td>${kids.length?`<td>${t('sol.everyone')}</td>`:''}<td>${st.fin==='place'?t('sol.end'):fin.typeName}</td><td>${st.fin==='place'?t('sol.hideHere'):t('sol.pwHtml',{pw:esc(fin.pw),to:esc(fin.to)})}${fin.recall?' · '+t('sol.recall',{w:esc(fin.recall.word)}):''}</td></tr>`);
 const tips=[t('tip.noHints')];
 if(story)tips.push(t('tip.story'));
 if(mp)tips.push(t('tip.meta'));
 if(fin&&fin.box)tips.push(esc(t('tip.box')));else if(fin&&fin.storyEnd)tips.push(esc(t('tip.endRead',{end:fin.storyEnd})));
 P.available().forEach(d=>{if(d.tip&&notes.some(n=>n.type===d.id))tips.push(d.tip)});
 if(kids.length)tips.push(t('tip.family'));
 if(notes.some(n=>n.level===0))tips.push(t('tip.preReaders'));
 if(st.cert!==false)tips.push(t('tip.cert'));
 const per=12;
 const share=qrBlock();
 let html='';
 for(let i=0;i<rows.length;i+=per){
  const last=i+per>=rows.length;
  html+=`<div class="page sol" data-theme="${esc(st.theme)}">${i===0?`<h1>${t('sol.title')}</h1><div>${t('sol.intro')}</div>`:`<h1>${t('sol.titleMore')}</h1>`}<table><tr><th>${t('sol.thNote')}</th><th>${t('sol.thWhere')}</th>${kids.length?`<th>${t('sol.thWho')}</th>`:''}<th>${t('sol.thType')}</th><th>${t('sol.thSolution')}</th></tr>${rows.slice(i,i+per).join('')}</table>${last?`<div class="soltail"><div class="tips">${tips.map(x=>`<div>• ${x}</div>`).join('')}</div>${share}</div>`:''}</div>`;
 }
 return html;
}

function render(m){const g=m.st&&m.st.gender||'x';const h=TH.gender?TH.gender.html(render0(m),g):render0(m);return lint(h,g)}
// language check on the final text, before the game is shown: fixes what is safe to fix, records the rest in TH.lint.last
const MASC=/(?<![א-ת])[ובלשהכ]{0,2}(אתם|לכם|אתכם|שלכם|לכבודכם|(?!אהבתם|אותם)[א-ת]{2,}תם)(?![א-ת])|אתן [א-ת]+ים(?![א-ת])/g;
function lint(h,g){const issues=[];
 const out=h.replace(/>([^<]+)</g,(x,s)=>{let t=s
  .replace(/(^|[\s!.])([א-ת]{3,}(?: [א-ת]+)?), \2(?=[\s!,ו])/g,'$1$2')       // "סיירות, סיירות!" -> "סיירות!"
  .replace(/ {2,}/g,' ').replace(/ ([,.!?:])/g,'$1');
  if(/[{}]|undefined|NaN|\/[הת](?![א-ת])/.test(t))issues.push('leftover: '+t.slice(0,60));
  if(g==='f'){const mm=t.match(MASC);if(mm)issues.push('masculine: '+mm.join(','))}
  return '>'+t+'<'});
 TH.lint.last=issues;if(issues.length&&window.console)console.debug('lint',issues);return out}
TH.lint={check:lint,last:[]};
function render0(m){if(TH.i18n)TH.i18n.aud=m.aud||'';
 const {st,theme:th,notes}=m;
 const out=notes.map((n,i)=>noteHtml(n,i,st,th,noteBody(n,th),n.title,n.typeName));
 const f=m.final;f.box=boxOn(m);
 out.push(noteHtml({final:true,age:f.age,kidLabel:f.kidLabel},notes.length,st,th,finalBody(f)+(f.adult?adult():''),f.title,f.typeName||''));
 let html='';
 if(m.story)html+=prologuePage(m);
 // "one long puzzle per page" (Advanced): one note fills a whole A4 page
 const per=st.onePer?1:2;
 for(let i=0;i<out.length;i+=per)html+=`<div class="page${per===1?' one':''}" data-theme="${esc(st.theme)}">${out.slice(i,i+per).join('')}</div>`;
 if(boxOn(m))html+=boxPage(m);
 if(st.cert!==false)html+=certPage(m);
 if(st.solutions)html+=solutionPages(m);
 return html;
}

TH.renderers.register({id:'notes',render,paint:(root,m)=>TH.render.paint(root,m.seed)});
TH.render=Object.assign(TH.render||{},{noteHtml,qrBlock});
})(window.TH);
