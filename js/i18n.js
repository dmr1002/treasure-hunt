/* i18n: string tables per language + t(key, vars).
   A language pack is added with TH.i18n.add(code, {dir, name, strings}); see js/data/he/strings.js.
   Placeholders are {name}. Keys ending in "Html" hold markup: escape vars before passing them.
   Static page text is tagged in index.html with data-i18n (text), data-i18n-html (markup) and
   data-i18n-attr="attr:key;attr:key"; apply() fills them and sets <html lang/dir>. */
(function(TH){
const packs={};
let lang='he';
const DEFAULT='he';
const i18n=TH.i18n={
 add(code,pack){
  const p=packs[code]||(packs[code]={code,dir:'ltr',name:code,strings:{}});
  if(pack){if(pack.dir)p.dir=pack.dir;if(pack.name)p.name=pack.name;Object.assign(p.strings,pack.strings||{})}
  return p;
 },
 get lang(){return lang},
 get dir(){return (packs[lang]||{}).dir||'rtl'},
 languages(){return Object.values(packs).map(p=>({code:p.code,name:p.name,dir:p.dir}))},
 preset(code){lang=code||DEFAULT;return lang},
 setLang(code){if(!packs[code])throw new Error('i18n: unknown language '+code);lang=code;return lang},
 has(key){return !!(packs[lang]&&key in packs[lang].strings)},
 // audience variant: with i18n.aud='a' (adult players) a key 'x@a' replaces 'x' where it exists
 aud:'',
 t(key,vars){
  let s=i18n.aud&&packs[lang]?packs[lang].strings[key+'@'+i18n.aud]:null;
  if(s==null)s=packs[lang]&&packs[lang].strings[key];
  if(s==null)s=packs[DEFAULT]&&packs[DEFAULT].strings[key];
  if(s==null)return key;
  return vars?s.replace(/\{(\w+)\}/g,(m,k)=>k in vars?vars[k]:m):s;
 },
 // a value that is either a plain string or {he:'…', en:'…'}
 loc(v){return v&&typeof v==='object'&&!Array.isArray(v)?(v[lang]??v[DEFAULT]??Object.values(v)[0]):v},
 apply(root){
  const doc=document;root=root||doc;
  const html=doc.documentElement;html.lang=lang;html.dir=i18n.dir;
  root.querySelectorAll('[data-i18n]').forEach(el=>{
   const v=i18n.t(el.dataset.i18n);
   // replace the element's own text, keeping child elements (inputs, icons) in place
   const kids=[...el.childNodes];
   const tn=kids.filter(n=>n.nodeType===3&&n.nodeValue.trim()).pop();
   if(!tn){if(!kids.some(n=>n.nodeType===1))el.textContent=v;return}
   {const lead=tn.nodeValue.match(/^\s*/)[0],trail=tn.nodeValue.match(/\s*$/)[0];const nv=lead+v+trail;if(tn.nodeValue!==nv)tn.nodeValue=nv}
  });
  root.querySelectorAll('[data-i18n-html]').forEach(el=>{const v=i18n.t(el.dataset.i18nHtml);if(el.innerHTML!==v)el.innerHTML=v});
  root.querySelectorAll('[data-i18n-attr]').forEach(el=>{
   el.dataset.i18nAttr.split(';').forEach(pair=>{const [a,k]=pair.split(':').map(x=>x.trim());if(a&&k){const v=i18n.t(k);if(el.getAttribute(a)!==v)el.setAttribute(a,v)}});
  });
 }
};
TH.t=i18n.t;
// content of the current language (letters, banks, place parser); Hebrew when a language has none
TH.D=()=>TH.data[lang]||TH.data.he;
})(window.TH);
