/* puzzle "pigpen": צופן הדיר */
(function(TH){
const {encAns,encGroups}=TH.pz;

const PIG=(()=>{const m={};'אבגדהוזחט'.split('').forEach((l,i)=>m[l]={g:'#',r:Math.floor(i/3),c:i%3,d:0});'יכלמנסעפצ'.split('').forEach((l,i)=>m[l]={g:'#',r:Math.floor(i/3),c:i%3,d:1});['ק','ר','ש','ת'].forEach((l,i)=>m[l]={g:'x',k:i});return m})();
function pigGlyph(l,s=30){const g=PIG[l],W=s,H=s,st=`stroke="#000" stroke-width="2.4" fill="none" stroke-linecap="round"`;let d='';
 if(g.g==='#'){if(g.r>0)d+=`M2 2H${W-2}`;if(g.r<2)d+=`M2 ${H-2}H${W-2}`;if(g.c>0)d+=`M${W-2} 2V${H-2}`;if(g.c<2)d+=`M2 2V${H-2}`;}
 else d=[`M3 3L${W/2} ${H-4}L${W-3} 3`,`M${W-3} 3L4 ${H/2}L${W-3} ${H-3}`,`M3 ${H-3}L${W/2} 4L${W-3} ${H-3}`,`M3 3L${W-4} ${H/2}L3 ${H-3}`][g.k];
 return `<svg class="pig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><path d="${d}" ${st}/>${g.d?`<circle cx="${W/2}" cy="${H/2}" r="2.6"/>`:''}</svg>`}
function pigKey(){const gr=(ls,dot)=>{let s=`<svg viewBox="0 0 96 96" width="84" height="84"><path d="M32 2V94M64 2V94M2 32H94M2 64H94" stroke="#000" stroke-width="2.4"/>`;ls.forEach((l,i)=>{const r=Math.floor(i/3),c=i%3,x=96-16-c*32,y=16+r*32;s+=`<text x="${x}" y="${y+6}" font-size="17" text-anchor="middle" font-weight="700">${l}</text>${dot?`<circle cx="${x-10}" cy="${y-8}" r="2.4"/>`:''}`});return s+'</svg>'};
 const x=`<svg viewBox="0 0 96 96" width="84" height="84"><path d="M8 8L88 88M88 8L8 88" stroke="#000" stroke-width="2.4"/><text x="48" y="28" font-size="17" text-anchor="middle" font-weight="700">ק</text><text x="78" y="54" font-size="17" text-anchor="middle" font-weight="700">ר</text><text x="48" y="84" font-size="17" text-anchor="middle" font-weight="700">ש</text><text x="18" y="54" font-size="17" text-anchor="middle" font-weight="700">ת</text></svg>`;
 return `<div class="pigkey">${gr('אבגדהוזחט'.split(''),0)}${gr('יכלמנסעפצ'.split(''),1)}${x}</div>`}
function pPigpen(p){
 return {html:`<p>צופן הדיר! כל צורה היא חלק מהמשבצות בלוחות. מצאו את המשבצת עם אותה צורה (ושימו לב לנקודה).</p>${pigKey()}${encGroups(p,c=>pigGlyph(c),'pigs')}${encAns(p)}`};
}

TH.puzzles.register({
 id:"pigpen", name:"צופן הדיר", levels:[3,4], family:"cipher",
 intro:"הצורות האלה הן צופן שמרגלים השתמשו בו לפני מאות שנים.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=9;},
 make(p,lv,r,ctx){return pPigpen(p);}
});
})(window.TH);
