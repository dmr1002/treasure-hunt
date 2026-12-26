/* Parses an English place line: "under the [sofa]" -> {text, kw (keyword), pre, post, emo, ew}.
   Without brackets the keyword is the first word found in the emoji table (EMO in js/data/en/banks.js). */
(function(TH){
const D=TH.data.en;
const STOP=new Set(['the','a','an','in','on','under','behind','next','to','by','inside','near','of','at','top','bottom','between','beside','above','below','my','your','our','big','small','little','front','back','room','left','right']);
function parsePlace(raw){
 const EMO=D.EMO||[];const isL=D.isL;
 const m=raw.match(/^(.*?)\[(.+?)\](.*)$/);
 const text=raw.replace(/[\[\]]/g,'').replace(/\s+/g,' ').trim();
 let kw=null,pre='',post='';
 const low=w=>w.toLowerCase().replace(/[^a-z]/g,'');
 const sing=w=>w.replace(/(?<=[^s])s$/,'');
 if(m){kw=m[2].trim();pre=m[1];post=m[3]}
 else{
  const toks=text.split(' ');
  if(toks.length===1)kw=text;
  else for(let i=0;i<toks.length&&!kw;i++){const w=low(toks[i]);if(w.length>=3&&!STOP.has(w)&&EMO.some(([e])=>e===w||e===sing(w))){kw=toks[i].replace(/[^A-Za-z]/g,'');pre=toks.slice(0,i).join(' ')+(i?' ':'');post=(i<toks.length-1?' ':'')+toks.slice(i+1).join(' ')}}
 }
 if(kw&&(/[^A-Za-z]/.test(kw)||kw.length<2))kw=null;
 let emo=null,ew=null;
 const toks=text.split(/\s+/).map(low).flatMap(w=>[w,sing(w)]);
 for(const [w,e] of EMO){if(toks.includes(w)){emo=e;ew=w;break}}
 return {raw,text,kw,pre,post,emo,ew};
}
D.parsePlace=parsePlace;
})(window.TH);
