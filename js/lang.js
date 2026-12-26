/* The page language is chosen before any content loads: ?lang=en in the address, else the saved choice, else Hebrew.
   Changing it (the picker at the top) saves the choice and reloads the page. */
(function(TH){
const KEY='th.lang',OK=['he','en'];
let q=null;try{q=new URLSearchParams(location.search).get('lang')}catch(e){}
let saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
const code=OK.includes(q)?q:OK.includes(saved)?saved:'he';
if(q&&OK.includes(q))try{localStorage.setItem(KEY,q)}catch(e){}
TH.i18n.preset(code);
document.documentElement.lang=code;document.documentElement.dir=code==='he'?'rtl':'ltr';
TH.lang={KEY,OK,code,
 // a language is playable once its pack, themes and puzzles are in and it passed the checks (READY in its strings file)
 ready(c){return c==='he'||!!(TH.data[c]&&TH.data[c].READY)||c===code},set(c){if(!OK.includes(c)||c===code)return;try{localStorage.setItem(KEY,c)}catch(e){}
 const u=new URL(location.href);u.searchParams.delete('lang');location.replace(u.toString())}};
})(window.TH);
