/* puzzle "logic": חידת היגיון */
(function(TH){
const {pick,shuffle,esc}=TH.util, {ANI,POSL}=TH.data.he, {distPlaces}=TH.pz;

function pLogic(p,r,ctx){const wk=ctx&&ctx.st?TH.themes.alias(ctx.st).theme:'';const CA=TH.data.he.CAST[wk]||ANI;
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 for(let tries=0;tries<40;tries++){
  const an=shuffle(r,CA).slice(0,3);const pos=pick(r,perms);const t=Math.floor(r()*3);
  const to=n=>n.replace(/^ה/,'ל');
  const cl=[];
  for(let a=0;a<3;a++){for(let k=0;k<3;k++){if(pos[a]===k&&a!==t)cl.push({s:`${an[a][1]} יושב ${POSL[k]}.`,f:q=>q[a]===k});if(pos[a]!==k)cl.push({s:`${an[a][1]} לא יושב ${POSL[k]}.`,f:q=>q[a]!==k})}
   for(let b=0;b<3;b++)if(a!==b){if(pos[a]<pos[b])cl.push({s:`${an[a][1]} יושב מימין ${to(an[b][1])}.`,f:q=>q[a]<q[b]});if(Math.abs(pos[a]-pos[b])===1&&a<b)cl.push({s:`${an[a][1]} יושב ליד ${an[b][1]}.`,f:q=>Math.abs(q[a]-q[b])===1})}}
  const sh=shuffle(r,cl);const ch=[];
  for(const c of sh){const ok=perms.filter(q=>ch.every(x=>x.f(q)));const tpos=new Set(ok.map(q=>q[t]));if(tpos.size===1)break;if(perms.filter(q=>[...ch,c].every(x=>x.f(q))).length<ok.length)ch.push(c)}
  const ok=perms.filter(q=>ch.every(x=>x.f(q)));if(new Set(ok.map(q=>q[t])).size!==1||ch.length>4||ch.length<2)continue;
  const dp=distPlaces(p,r,2);const seats=[0,1,2].map(k=>k===pos[t]?p.text:dp.pop());
  return {html:`<p>שלושה שומרים יושבים בשורה, וכל אחד שומר על מקום אחר. רק אחד מהם מחזיק את הפתק הבא!</p><div class="seats">${seats.map((s,k)=>`<div class="seat"><small>${['ימין','אמצע','שמאל'][k]}</small><b>${esc(s)}</b><span class="ln"></span></div>`).join('')}</div><ol class="clues">${ch.map(c=>`<li>${esc(c.s)}</li>`).join('')}</ol><p>הפתק אצל <b>${an[t][0]} ${an[t][1]}</b>. איפה הוא יושב? לשם הולכים!</p>`,extra:`${an[t][1]} ${POSL[pos[t]]}`};
 }
 return TH.puzzles.get('atbash').text(p.text);
}

TH.puzzles.register({
 id:"logic", name:"חידת היגיון", levels:[3,4],
 intro:"שלושה שומרים, ורק חשיבה חדה תגלה מי מחזיק את הפתק.",
 fits(p,lv,ctx){return true;},
 make(p,lv,r,ctx){return pLogic(p,r,ctx);}
});
})(window.TH);
