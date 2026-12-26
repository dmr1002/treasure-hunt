/* English puzzle "pigpen": the classic Freemason's cipher.
   A-I in a plain grid, J-R in a dotted grid, S-V in a plain X, W-Z in a dotted X. Grids read left to right. */
(function(TH){
const {encAns,encGroups}=TH.pz;
const PIG=(()=>{const m={};'ABCDEFGHI'.split('').forEach((l,i)=>m[l]={g:'#',r:Math.floor(i/3),c:i%3,d:0});'JKLMNOPQR'.split('').forEach((l,i)=>m[l]={g:'#',r:Math.floor(i/3),c:i%3,d:1});
 // X quadrants: 0 top, 1 left, 2 right, 3 bottom
 'STUV'.split('').forEach((l,i)=>m[l]={g:'x',k:i,d:0});'WXYZ'.split('').forEach((l,i)=>m[l]={g:'x',k:i,d:1});return m})();
function pigGlyph(l,s=30){const g=PIG[l],W=s,H=s,st=`stroke="#000" stroke-width="2.4" fill="none" stroke-linecap="round"`;let d='',dot='';
 if(g.g==='#'){if(g.r>0)d+=`M2 2H${W-2}`;if(g.r<2)d+=`M2 ${H-2}H${W-2}`;if(g.c>0)d+=`M2 2V${H-2}`;if(g.c<2)d+=`M${W-2} 2V${H-2}`;if(g.d)dot=`<circle cx="${W/2}" cy="${H/2}" r="2.6"/>`}
 else{d=[`M3 3L${W/2} ${H-4}L${W-3} 3`,`M3 3L${W-4} ${H/2}L3 ${H-3}`,`M${W-3} 3L4 ${H/2}L${W-3} ${H-3}`,`M3 ${H-3}L${W/2} 4L${W-3} ${H-3}`][g.k];
  if(g.d)dot=`<circle cx="${[W/2,W/3,W*2/3,W/2][g.k]}" cy="${[H/3,H/2,H/2,H*2/3][g.k]}" r="2.6"/>`}
 return `<svg class="pig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><path d="${d}" ${st}/>${dot}</svg>`}
function pigKey(){
 const gr=(ls,dot)=>{let s=`<svg viewBox="0 0 96 96" width="84" height="84"><path d="M32 2V94M64 2V94M2 32H94M2 64H94" stroke="#000" stroke-width="2.4"/>`;ls.forEach((l,i)=>{const r=Math.floor(i/3),c=i%3,x=16+c*32,y=16+r*32;s+=`<text x="${x}" y="${y+6}" font-size="17" text-anchor="middle" font-weight="700">${l}</text>${dot?`<circle cx="${x+10}" cy="${y-8}" r="2.4"/>`:''}`});return s+'</svg>'};
 const x=(ls,dot)=>{const P=[[48,28],[18,54],[78,54],[48,84]];return `<svg viewBox="0 0 96 96" width="84" height="84"><path d="M8 8L88 88M88 8L8 88" stroke="#000" stroke-width="2.4"/>${ls.map((l,i)=>`<text x="${P[i][0]}" y="${P[i][1]}" font-size="17" text-anchor="middle" font-weight="700">${l}</text>${dot?`<circle cx="${P[i][0]+10}" cy="${P[i][1]-14}" r="2.4"/>`:''}`).join('')}</svg>`};
 return `<div class="pigkey">${gr('ABCDEFGHI'.split(''),0)}${gr('JKLMNOPQR'.split(''),1)}${x('STUV'.split(''),0)}${x('WXYZ'.split(''),1)}</div>`}
function pPigpen(p){
 return {html:`<p>The pigpen cipher. Every shape is the outline of one compartment in the pens below, so find the compartment with the same walls, and mind the dot.</p>${pigKey()}${encGroups(p,c=>pigGlyph(c),'pigs')}${encAns(p)}`};
}
TH.puzzles.register({
 id:"pigpen", lang:'en', name:"Pigpen cipher", levels:[3,4], family:"cipher",
 intro:"These shapes are a code that spies and secret societies used centuries ago.",
 fits(p,lv,ctx){const {en}=TH.pz.measure(p);return en<=9;},
 make(p,lv,r,ctx){return pPigpen(p);}
});
})(window.TH);
