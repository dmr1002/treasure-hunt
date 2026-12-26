/* English puzzle "seq": what comes next in the letter sequence */
(function(TH){
const {abcStrip,encWords}=TH.pz;
function pSeq(p,lv,r,df){
 const {AB,norm,isL}=TH.data.en;
 const rows=encWords(p).map(w=>[...w].filter(isL).map(c=>{const t=AB.indexOf(norm(c));let s=lv<=2?1:lv===3?2:2+Math.floor(r()*2);if(df!=null&&df>.7)s++;if(df!=null&&df>1.1)s++;if(df!=null&&df>1.4)s++;else if(df!=null&&df<.3&&s>1)s--;
  const mk=s=>{let a=[1,2,3,4].map(k=>t-(5-k)*s);if(a[0]<0)a=[1,2,3,4].map(k=>t+(5-k)*s);return a.some(x=>x<0||x>25)?null:a};let a=mk(s);while(!a&&s>1)a=mk(--s);
  return `<div class="sq">${a.map(x=>`<span>${AB[x]}</span>`).join('')}<span class="box"></span></div>`}).join('')).join('<div class="wsep"></div>');
 const ins=lv<=2?'Each row follows a rule. Which letter comes next? The missing letters, top to bottom, are the hiding place.':'Every row marches to its own rule: sometimes forwards, sometimes backwards, sometimes in leaps. Find each next letter; together they spell the place.';
 return {html:`<p>${ins}</p><div class="sqs">${rows}</div>${abcStrip()}`};
}
TH.puzzles.register({
 id:"seq", lang:'en', name:"What comes next?", levels:[2,3,4], family:"letters",
 intro:"Every row has its own rule. Crack the rule and you get the letter.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=(lv<=2?4:6);},
 make(p,lv,r,ctx){return pSeq(p,lv,r,ctx&&ctx.df);}
});
})(window.TH);
