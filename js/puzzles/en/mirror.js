/* English puzzle "mirror": mirror writing. Lines carry no end punctuation, because paint.js draws the
   canvas with direction rtl (see report) and a full stop would jump to the wrong end. */
(function(TH){
const {esc}=TH.util;
function pMirror(text,lv,ctx){
 const w=text.split(/\s+/);const lines=[];if(w.length<=5)lines.push(text,'the next note is waiting there');else{let cur=[];w.forEach(x=>{cur.push(x);if(cur.join(' ').length>=20){lines.push(cur.join(' '));cur=[]}});if(cur.length)lines.push(cur.join(' '))}
 const tier=ctx&&ctx.tier||0;
 const modes=lines.length>2&&tier>=12?lines.map((l,i)=>ctx.adult?['m','b','u'][i%3]:(i%2?'b':'m')):null;
 const ins=modes?(ctx.adult?'Three tricks, one message: one line is mirrored, one is flipped upside down, one is both. Turn the page, find a mirror, and take it a line at a time.':'This message is written backwards. And watch out: some of the lines are standing on their heads, too.'):lv===1?'This writing is back to front. Hold a mirror next to the page and read it.':'Somebody wrote this the wrong way round. What in your house could help you read it?';
 return {html:`<p>${ins}</p><canvas class="mirror" data-dir="ltr" data-mirror="${esc(JSON.stringify(lines))}" data-even="${lines.length>2?1:''}"${modes?` data-modes="${modes.join('')}"`:''} width="1200" height="300"></canvas>`,mirror:true,extra:lines.length>2?text:undefined};
}
TH.puzzles.register({
 id:"mirror", lang:'en', name:"Mirror writing", levels:[1,2,3,4],
 intro:"Someone wrote this so that nobody would get it at first glance.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return lv===1?n<=16:n<=26;},
 make(p,lv,r,ctx){return pMirror(p.text,lv,ctx);},
 text:pMirror,
 hardRead:true,
 tip:"Keep a mirror handy for mirror-writing notes (or hold the page up against a window)."
});
})(window.TH);
