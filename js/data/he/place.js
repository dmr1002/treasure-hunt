/* Parses a Hebrew place line: "מתחת ל[ספה]" -> {text, kw (keyword), pre, post, emo, ew}. */
(function(TH){
const D=TH.data.he, {isL,letters,EMO}=D;
function parsePlace(raw){
 const m = raw.match(/^(.*?)\[(.+?)\](.*)$/);
 const text = raw.replace(/[\[\]]/g,'').replace(/\s+/g,' ').trim();
 let kw=null, pre='', post='';
 if(m){kw=m[2].trim();pre=m[1];post=m[3]}
 else{
  const toks=text.split(' ');
  if(toks.length===1){kw=text}
  else{
   for(let i=0;i<toks.length&&!kw;i++){
    const t=toks[i].replace(/[^\u05D0-\u05EA]/g,'');
    for(let k=0;k<=2&&!kw;k++){
     const pref=t.slice(0,k), rest=t.slice(k);
     if(k&&!/^[הלבומש]+$/.test(pref))continue;
     if(EMO.some(([w])=>w===rest)&&rest.length>=2){kw=rest;pre=toks.slice(0,i).join(' ')+(i?' ':'')+pref;post=(i<toks.length-1?' ':'')+toks.slice(i+1).join(' ')}
    }
   }
  }
 }
 if(kw&&letters(kw).length!==[...kw].filter(isL).length)kw=null;
 if(kw&&/[^\u05D0-\u05EA]/.test(kw))kw=null;
 let emo=null,ew=null;
 const stems=t=>{t=t.replace(/[^\u05D0-\u05EA]/g,'');const o=[t];for(let k=1;k<=2;k++)if(/^[הלבומש]+$/.test(t.slice(0,k)))o.push(t.slice(k));return o};
 const toks=text.split(/\s+/).flatMap(stems);
 for(const [w,e] of EMO){if(toks.includes(w)){emo=e;ew=w;break}}
 return {raw,text,kw,pre,post,emo,ew};
}
D.parsePlace=parsePlace;
})(window.TH);
