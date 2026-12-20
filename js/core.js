/* Treasure Hunt core. Every file is a plain classic script that adds to one namespace, window.TH.
   Load order (see index.html): core -> i18n -> data/<lang> -> registries -> puzzles -> engine -> render -> app. */
(function(){
const TH = window.TH = window.TH || {};
TH.version = '2.0.0';          // app version, stored with saved hunts
TH.data = TH.data || {};        // per-language content: TH.data.he, TH.data.en, ...
TH.config = Object.assign({
 site:'https://dmr1002.github.io/treasure-hunt/',
 siteLabel:'dmr1002.github.io/treasure-hunt',
 libs:{
  html2canvas:'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  jspdf:'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
 }
}, TH.config||{});

/* ---------- seeded randomness (do not change: saved hunts depend on these streams) ---------- */
function hs(str){let h=2166136261;for(const ch of String(str)){h^=ch.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rngFrom(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const shuffle=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- html ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tint=h=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},0.07)`};

TH.util = {hs,rngFrom,pick,shuffle,esc,tint};

/* ---------- registries ----------
   An ordered map of definitions by id. A definition may be registered once per language
   (def.lang, default 'he'); get(id) returns the variant for the current language, else the first one.
   Order = first registration of each id. It matters for puzzles: it feeds the seeded type picker,
   so new entries must be appended (add new script tags at the end of their group). */
TH.registry = function(kind){
 const order=[], byId=new Map();
 const cur=()=>TH.i18n?TH.i18n.lang:'he';
 const pickVariant=(v,lang)=>v.get(lang)||v.values().next().value;
 return {
  kind,
  register(def){
   if(!def||!def.id)throw new Error(kind+'.register: id is required');
   const lang=def.lang||'he';
   if(!byId.has(def.id)){byId.set(def.id,new Map());order.push(def.id)}
   byId.get(def.id).set(lang,def);
   return def;
  },
  has(id){return byId.has(id)},
  get(id,lang){const v=byId.get(id);return v?pickVariant(v,lang||cur()):undefined},
  // exact language only (no fallback): used where content must match the hunt language
  getStrict(id,lang){const v=byId.get(id);return v&&v.get(lang||cur())},
  ids(){return order.slice()},
  all(lang){return order.map(id=>pickVariant(byId.get(id),lang||cur()))},
  forLang(lang){lang=lang||cur();return order.map(id=>byId.get(id).get(lang)).filter(Boolean)}
 };
};
})();
