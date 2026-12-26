/* puzzle "mirror": כתב ראי */
(function(TH){
const {esc}=TH.util;

// from age 12 some lines are also upside down; adults get every line in a different trick
function pMirror(text,lv,ctx){
 // long messages wrap into lines of about 4 words; a short place gets the classic second line
 const w=text.split(/\s+/);const lines=[];if(w.length<=5)lines.push(text,'שם מחכה הפתק הבא');else{let cur=[];w.forEach(x=>{cur.push(x);if(cur.join(' ').length>=20){lines.push(cur.join(' '));cur=[]}});if(cur.length)lines.push(cur.join(' '))}
 const tier=ctx&&ctx.tier||0;
 const modes=lines.length>2&&tier>=12?lines.map((l,i)=>ctx.adult?['m','b','u'][i%3]:(i%2?'b':'m')):null;
 const ins = modes?(ctx.adult?'ההודעה הוסתרה בשלושה טריקים שונים: הפוך במראה, הפוך למעלה-למטה, ושניהם יחד. סובבו, החזיקו מול מראה, ופענחו שורה אחרי שורה.':'ההודעה כתובה הפוך. ושימו לב: חלק מהשורות גם עומדות על הראש.'):lv===1?'ההודעה כתובה הפוך! קחו מראה, שימו אותה ליד הדף וקראו.':'ההודעה כתובה בכתב ראי. מה בבית יכול לעזור לקרוא אותה?';
 return {html:`<p>${ins}</p><canvas class="mirror" data-mirror="${esc(JSON.stringify(lines))}" data-even="${lines.length>2?1:''}"${modes?` data-modes="${modes.join('')}"`:''} width="1200" height="300"></canvas>`,mirror:true,extra:lines.length>2?text:undefined};
}

TH.puzzles.register({
 id:"mirror", name:"כתב ראי", levels:[1,2,3,4],
 intro:"מישהו כתב את ההודעה הזאת כך שאף אחד לא יבין אותה במבט ראשון.",
 fits(p,lv,ctx){const {n}=TH.pz.measure(p);return lv===1?n<=16:n<=26;},
 make(p,lv,r,ctx){return pMirror(p.text,lv,ctx);},
 text:pMirror,
 hardRead:true,
 tip:"לפתקי כתב ראי כדאי שתהיה מראה בהישג יד (או להחזיק את הדף מול חלון)."
});
})(window.TH);
