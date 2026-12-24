/* puzzle "math": קוד המספרים */
(function(TH){
const {pick,esc}=TH.util, {AB,norm,isL,letters,wordsOf}=TH.data.he, {abcTable}=TH.pz;

function pMath(text,lv,r,grade){
 // age check: from grade 3 the exercises come from the school-grade generator, so a 15-year-old never gets 3+1
 const ex=v=>{if(grade>=3)return TH.data.he.mathEx(v,grade,r);
  if(lv>=3){
   const pairs=[];for(let a=2;a<=10;a++)if(v%a===0&&v/a>=2&&v/a<=10)pairs.push([a,v/a]);
   if(pairs.length&&r()<.75){const [a,b]=pick(r,pairs);return `${a}×${b}`}
   const a=2+Math.floor(r()*4), b=Math.max(1,Math.floor(v/a)), c=v-a*b;
   if(b>=2&&c>0&&c<10)return `${a}×${b}+${c}`;
  }
  if(r()<.5&&v>2){const a=1+Math.floor(r()*(v-1));return `${a}+${v-a}`}
  const b=1+Math.floor(r()*(lv>=3?12:Math.max(1,20-v)));return `${v+b}−${b}`;
 };
 const parts=wordsOf(text).map(w=>[...w].filter(isL).map(c=>`<div class="ex">${(q=>`<bdi class="q" dir="${/[\u05D0-\u05EA]/.test(q)?'rtl':'ltr'}">${esc(q)}</bdi>`)(ex(AB.indexOf(norm(c))+1))}<div class="a"></div></div>`).join('')).join('<div class="wsep"></div>');
 return {html:`<p>פתרו את התרגילים, ובעזרת הטבלה הפכו כל תוצאה לאות:</p><div class="math">${parts}</div>${abcTable()}`};
}

TH.puzzles.register({
 id:"math", name:"קוד המספרים", levels:[2,3,4], family:"number",
 intro:"הרמז נעול במנעול של מספרים. כל תרגיל שתפתרו פותח עוד אות.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return n<=(lv>=4?16:12);},
 make(p,lv,r,ctx){const df=ctx&&ctx.df;let q=Math.min(lv,3);if(df!=null&&df>.7&&q<3)q++;else if(df!=null&&df<.3&&q>2)q--;const g=ctx&&ctx.grade;return pMath(p.text,q,r,g&&!(ctx.st&&ctx.st.subject&&ctx.st.subject!=='none')?g-1:g);},
 text:pMath,
 solution:n=>`${letters(n.place.text).map(c=>AB.indexOf(c)+1).join(',')} ← <b>${esc(n.place.text)}</b>`
});
})(window.TH);
