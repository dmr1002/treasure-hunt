/* puzzle "seq": המשך הסדרה */
(function(TH){
const {AB,norm,isL}=TH.data.he, {abcStrip,encWords}=TH.pz;

function pSeq(p,lv,r,df){
 const rows=encWords(p).map(w=>[...w].filter(isL).map(c=>{const t=AB.indexOf(norm(c));let s=lv<=2?1:lv===3?2:2+Math.floor(r()*2);if(df!=null&&df>.7)s++;if(df!=null&&df>1.1)s++;if(df!=null&&df>1.4)s++;else if(df!=null&&df<.3&&s>1)s--;
  const mk=s=>{let a=[1,2,3,4].map(k=>t-(5-k)*s);if(a[0]<0)a=[1,2,3,4].map(k=>t+(5-k)*s);return a.some(x=>x<0||x>21)?null:a};let a=mk(s);while(!a&&s>1)a=mk(--s);
  return `<div class="sq">${a.map(x=>`<span>${AB[x]}</span>`).join('')}<span class="box"></span></div>`}).join('')).join('<div class="wsep"></div>');
 return {html:`<p>המשיכו כל סדרה: איזו אות באה אחר כך? האותיות החסרות, לפי הסדר, הן המקום.</p><div class="sqs">${rows}</div>${abcStrip()}`};
}

TH.puzzles.register({
 id:"seq", name:"המשך הסדרה", levels:[2,3,4], family:"letters",
 intro:"כל סדרה מתקדמת לפי חוק. גלו אותו!",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=(lv<=2?4:6);},
 make(p,lv,r,ctx){return pSeq(p,lv,r,ctx&&ctx.df);}
});
})(window.TH);
