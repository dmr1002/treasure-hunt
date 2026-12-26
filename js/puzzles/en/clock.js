/* English puzzle "clock": stopped clocks. 26 letters do not fit 12 hours twice, so the long hand points at
   one of 12 outer letters (A-L, on the hours) and the short hand at one of 14 inner letters (M-Z, evenly spaced). */
(function(TH){
const {encAns,encGroups}=TH.pz;
const AB=()=>TH.data.en.AB;
function pClock(p){
 const ab=AB();
 const svgC=i=>{const big=i<12,a=big?i*30*Math.PI/180:(i-12)*(360/14)*Math.PI/180,L=big?20:12;const x=26+L*Math.sin(a),y=26-L*Math.cos(a);
  return `<svg class="clk" viewBox="0 0 52 52" width="52" height="52"><circle cx="26" cy="26" r="23" fill="none" stroke="#000" stroke-width="2"/>${[...Array(12)].map((_,k)=>{const b=k*30*Math.PI/180;return `<line x1="${26+19*Math.sin(b)}" y1="${26-19*Math.cos(b)}" x2="${26+23*Math.sin(b)}" y2="${26-23*Math.cos(b)}" stroke="#000" stroke-width="${k%3?1:2}"/>`}).join('')}<line x1="26" y1="26" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#000" stroke-width="${big?2:4}" stroke-linecap="round"/><circle cx="26" cy="26" r="2.5"/></svg>`};
 let s=`<svg class="clkkey" viewBox="0 0 170 170" width="160" height="160"><circle cx="85" cy="85" r="80" fill="none" stroke="#000" stroke-width="2"/><circle cx="85" cy="85" r="50" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`;
 for(let k=0;k<12;k++){const b=k*30*Math.PI/180;s+=`<text x="${(85+66*Math.sin(b)).toFixed(1)}" y="${(85-66*Math.cos(b)+6).toFixed(1)}" font-size="17" font-weight="700" text-anchor="middle">${ab[k]}</text>`}
 for(let k=0;k<14;k++){const b=k*(360/14)*Math.PI/180;s+=`<text x="${(85+37*Math.sin(b)).toFixed(1)}" y="${(85-37*Math.cos(b)+4.5).toFixed(1)}" font-size="12" text-anchor="middle">${ab[12+k]}</text>`}
 s+='<circle cx="85" cy="85" r="3"/></svg>';
 return {html:`<p>Each clock has only one hand. A <b>long, thin</b> hand points to a letter on the outer ring; a <b>short, thick</b> hand points to a letter on the inner ring.</p><div class="clkwrap">${s}${encGroups(p,c=>svgC(ab.indexOf(c)),'clks')}</div>${encAns(p)}`};
}
TH.puzzles.register({
 id:"clock", lang:'en', name:"Stopped clocks", levels:[2,3,4], family:"cipher",
 intro:"Every clock in this room has stopped, and not by accident.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=6;},
 make(p,lv,r,ctx){return pClock(p);}
});
})(window.TH);
