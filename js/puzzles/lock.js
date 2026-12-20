/* puzzle "lock": מנעול הדלתות */
(function(TH){
const {shuffle,esc}=TH.util, {NUMQ}=TH.data.he, {distPlaces}=TH.pz;

function pLock(p,r){
 const qs=shuffle(r,NUMQ).slice(0,3);const code=qs.map(q=>q[1]).join('');
 const dec=new Set([code]);const decs=[];while(decs.length<3){const i=Math.floor(r()*3),d=String(1+Math.floor(r()*9));const c=code.slice(0,i)+d+code.slice(i+1);if(!dec.has(c)){dec.add(c);decs.push(c)}}
 const dp=distPlaces(p,r,3);const doors=shuffle(r,[[code,p.text],...decs.map((c,j)=>[c,dp[j]])]);
 return {html:`<p>מנעול סודי! ענו על השאלות. כל תשובה היא ספרה אחת בקוד.</p><ol class="clues">${qs.map(q=>`<li>${esc(q[0])} <span class="box sm"></span></li>`).join('')}</ol><p>הקוד פותח רק דלת אחת:</p><div class="doors">${doors.map(([c,t])=>`<div class="door"><b dir="ltr">${c}</b><span>${esc(t)}</span></div>`).join('')}</div>`,extra:'קוד '+code};
}

TH.puzzles.register({
 id:"lock", name:"מנעול הדלתות", levels:[2,3,4], family:"number",
 intro:"רק הקוד הנכון יפתח את הדלת.",
 fits(p,lv,ctx){return true;},
 make(p,lv,r,ctx){return pLock(p,r);}
});
})(window.TH);
