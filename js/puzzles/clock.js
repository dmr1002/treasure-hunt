/* puzzle "clock": שעונים סודיים */
(function(TH){
const {AB}=TH.data.he, {encAns,encGroups}=TH.pz;

function pClock(p,lv){
 const svgC=(i)=>{const big=i<12,h=big?i:i-12,a=h*30*Math.PI/180,L=big?20:12;const x=26+L*Math.sin(a),y=26-L*Math.cos(a);
  return `<svg class="clk" viewBox="0 0 52 52" width="52" height="52"><circle cx="26" cy="26" r="23" fill="none" stroke="#000" stroke-width="2"/>${[...Array(12)].map((_,k)=>{const b=k*30*Math.PI/180;return `<line x1="${26+19*Math.sin(b)}" y1="${26-19*Math.cos(b)}" x2="${26+23*Math.sin(b)}" y2="${26-23*Math.cos(b)}" stroke="#000" stroke-width="${k%3?1:2}"/>`}).join('')}<line x1="26" y1="26" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#000" stroke-width="${big?2:4}" stroke-linecap="round"/><circle cx="26" cy="26" r="2.5"/></svg>`};
 const ring=(()=>{let s=`<svg class="clkkey" viewBox="0 0 170 170" width="160" height="160"><circle cx="85" cy="85" r="80" fill="none" stroke="#000" stroke-width="2"/><circle cx="85" cy="85" r="50" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`;
  for(let k=0;k<12;k++){const b=k*30*Math.PI/180;s+=`<text x="${85+66*Math.sin(b)}" y="${85-66*Math.cos(b)+6}" font-size="17" font-weight="700" text-anchor="middle">${AB[k]}</text>`}
  for(let k=0;k<10;k++){const b=k*30*Math.PI/180;s+=`<text x="${85+36*Math.sin(b)}" y="${85-36*Math.cos(b)+5}" font-size="13" text-anchor="middle">${AB[12+k]}</text>`}
  return s+'<circle cx="85" cy="85" r="3"/></svg>'})();
 return {html:`<p>שעונים סודיים! מחוג <b>ארוך ודק</b> מצביע על אות בטבעת החיצונית, ומחוג <b>קצר ועבה</b> על אות בטבעת הפנימית.</p><div class="clkwrap">${ring}${encGroups(p,c=>svgC(AB.indexOf(c)),'clks')}</div>${encAns(p)}`};
}

TH.puzzles.register({
 id:"clock", name:"שעונים סודיים", levels:[2,3,4], family:"cipher",
 intro:"כל השעונים כאן עצרו בשעות מוזרות, וזה לא במקרה.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=6;},
 make(p,lv,r,ctx){return pClock(p,lv);}
});
})(window.TH);
