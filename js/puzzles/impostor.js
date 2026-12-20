/* puzzle "impostor": אות מתחזה */
(function(TH){
const {pick,esc}=TH.util, {isL,letters,wordsOf}=TH.data.he, {boxesFor}=TH.pz;

function pImpostor(text,lv,r,df){
 const used=new Set(letters(text));
 const imp=pick(r,['ז','ט','צ','ק','ג','ס','פ','ע'].filter(l=>!used.has(l)))||'ז';
 const p=(lv>=3?.6:.4)*(df==null?1:df<.3?.7:df>.7?1.3:1);
 const ws=wordsOf(text).map(w=>{let o='';for(const c of w){if(isL(c)&&r()<p)o+=imp;o+=c}if(r()<p)o+=imp;return o});
 return {html:`<p>האות <b>${imp}</b> התגנבה להודעה ומבלבלת את כולם!<br>מחקו כל <b>${imp}</b> ותגלו לאן ללכת:</p><div class="scramble">${ws.map(w=>`<span>${esc(w)}</span>`).join(' ')}</div><div class="boxes">${boxesFor(text)}</div>`,extra:`מוחקים כל ${imp}`};
}

TH.puzzles.register({
 id:"impostor", name:"אות מתחזה", levels:[2,3,4], family:"letters",
 intro:"אות מתחזה התגנבה להודעה כדי לבלבל אתכם. תפסו אותה!",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return n<=18;},
 make(p,lv,r,ctx){return pImpostor(p.text,Math.min(lv,3),r,ctx&&ctx.df);},
 hardRead:true,
 noNikud:true
});
})(window.TH);
