/* Languages. The page language is chosen before any content loads: ?lang=xx in the address, else the saved choice
   (the default for the next visit), else Hebrew.
   To add a language: add a row to LIST, then its packs under js/data/<code>/ and js/puzzles/<code>/ (see ARCHITECTURE.md).
   A language shows in the picker once its banks set READY (it passed the same checks as Hebrew). */
(function(TH){
const KEY='th.lang';
const LIST=[
 {code:'he',name:'עברית',en:'Hebrew',dir:'rtl'},
 {code:'en',name:'English',en:'English',dir:'ltr'}
];
const OK=LIST.map(l=>l.code);
let q=null;try{q=new URLSearchParams(location.search).get('lang')}catch(e){}
let saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
const code=OK.includes(q)?q:OK.includes(saved)?saved:'he';
if(q&&OK.includes(q))try{localStorage.setItem(KEY,q)}catch(e){}
const cur=LIST.find(l=>l.code===code);
TH.i18n.preset(code);
document.documentElement.lang=code;document.documentElement.dir=cur.dir;
TH.lang={KEY,OK,LIST,code,cur,
 ready(c){return c==='he'||!!(TH.data[c]&&TH.data[c].READY)||c===code},
 // saves the choice as the default and reloads in that language
 set(c){if(!OK.includes(c)||c===code)return;try{localStorage.setItem(KEY,c)}catch(e){}
  // the game being written comes along: spots, ages, names and theme (each language keeps its own saved hunts)
  try{const k=l=>'matmon-app-v1'+(l==='he'?'':'.'+l);const cur=JSON.parse(localStorage.getItem(k(code))||'null');
   if(cur&&cur.places&&cur.places.trim()&&!(TH.store&&cur.places===TH.store.DEFAULTS.places)){const tg=JSON.parse(localStorage.getItem(k(c))||'null')||{};
    const heb=/[\u05D0-\u05EA]/.test(cur.places),fits=c==='he'?heb:!heb;
    ['age','mode','kids','gender','diffN','theme'].concat(fits?['places','names','useNames']:[]).forEach(f=>{if(cur[f]!=null)tg[f]=cur[f]});
    if(!fits)try{sessionStorage.setItem('th.spotsStayed',code)}catch(e){}localStorage.setItem(k(c),JSON.stringify(tg))}}catch(e){}
  const u=new URL(location.href);u.searchParams.delete('lang');location.replace(u.toString())}};
})(window.TH);
