/* Theme and story registries.
   TH.themes.register({id, label, short?, chip, deco, who, pw, intro, end, palette?, hero?, resolve?(st)})
     hero = {title, open, oath, ch[], sc[], hd[], end}: the story used when story = 'auto'.
     resolve(st) lets a theme build its texts from the state (the free-text "other" theme does).
   TH.stories.register({id, label, title, open, ch[], hd[], end}): stand-alone stories for the story select.
   Content lives per language in js/data/<lang>/themes.js and stories.js. */
(function(TH){
TH.themes=TH.registry('theme');
TH.stories=TH.registry('story');
const FALLBACK_HERO='other';

// free text: words in brackets are hints for the app (girl/boy, age), never printed; "יומולדת של בר" is a birthday for בר
TH.cleanFree=function(s){s=String(s||'');const hints={};
 s=s.replace(/[(\[]([^)\]]*)[)\]]/g,(m,x)=>{if(/ילדה|בת|נקבה|girl/.test(x))hints.g='f';else if(/ילד|בן|זכר|boy/.test(x))hints.g='m';const a=x.match(/\d{1,3}/);if(a)hints.age=+a[0];return ' '}).replace(/\s+/g,' ').trim();
 const b=s.match(/^(?:ה?יום ?הולדת|יומולדת|מסיבת יום הולדת)(?: של| ל)?\s*(.*)$/);if(b){hints.bday=true;if(b[1])hints.name=b[1].trim()}
 return {text:s,hints}};
// a free-text theme that names a built-in theme ("דינוזאורים", "חלל") is that theme
const stem=w=>w.replace(/^ה(?=.{3})/,'').replace(/(ים|ות)$/,'');
TH.themes.alias=function(st){
 if(st.theme!=='other')return st;const cf=TH.cleanFree(st.themeOther);if(cf.hints.bday)return Object.assign({},st,{theme:'birthday',themeOther:''});const n=cf.text;if(!n||n.split(/\s+/).length>2)return st;
 const toks=n.split(/\s+/).map(stem).filter(x=>x.length>=3);
 const hit=TH.themes.all().find(d=>!d.resolve&&d.id!=='none'&&d.label&&TH.i18n.loc(d.label).split(/[\s,]+/).map(stem).filter(x=>x.length>=3).some(w=>toks.includes(w)));
 return hit?Object.assign({},st,{theme:hit.id}):st;
};
// the effective theme for a state: {deco, who, pw, intro, end, name?}
TH.themes.forState=function(st){
 st=TH.themes.alias(st);
 const d=TH.themes.get(st.theme);
 if(d&&d.resolve)return d.resolve(st);
 return (d&&d.deco?d:null)||TH.themes.get('none');
};
// the story for a state, or null
TH.stories.forState=function(st){
 st=TH.themes.alias(st);
 if(st.story==='auto'){
  if(st.theme==='none')return null;
  const d=TH.themes.get(st.theme);
  if(d&&d.resolveHero){const h=d.resolveHero(st);if(h)return h}
  return (d&&d.hero)||TH.themes.get(FALLBACK_HERO).hero;
 }
 return TH.stories.get(st.story)||null;
};
// print colours for the notes
TH.themes.RAINBOW=['#e0452b','#1f6fd1','#138a4f','#d98a00','#8a3fb3','#d6336c','#0f8a8a'];
TH.themes.paletteFor=function(st){
 if(st.ink==='bw')return null;
 const d=TH.themes.get(st.theme);
 if(st.ink==='theme'&&d&&d.resolve){const r=d.resolve(st);if(r.palette)return r.palette}
 return st.ink==='theme'&&d&&d.palette?d.palette:TH.themes.RAINBOW;
};
})(window.TH);
