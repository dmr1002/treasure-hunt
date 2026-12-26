/* English puzzle "logic": three guards on a bench, one holds the note. Seats read left to right. */
(function(TH){
const {pick,shuffle,esc}=TH.util, {distPlaces,ANI,CAST,theme,cap}=TH.pzEn;
const POS=['on the left','in the middle','on the right'];
function pLogic(p,r,ctx){
 const CA=CAST[theme(ctx)]||ANI;
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 for(let tries=0;tries<40;tries++){
  const an=shuffle(r,CA).slice(0,3);const pos=pick(r,perms);const t=Math.floor(r()*3);
  const N=a=>an[a][1];const cl=[];
  for(let a=0;a<3;a++){for(let k=0;k<3;k++){if(pos[a]===k&&a!==t)cl.push({s:`${cap(N(a))} sits ${POS[k]}.`,f:q=>q[a]===k});if(pos[a]!==k)cl.push({s:`${cap(N(a))} is not ${POS[k]}.`,f:q=>q[a]!==k})}
   for(let b=0;b<3;b++)if(a!==b){if(pos[a]<pos[b])cl.push({s:`${cap(N(a))} sits somewhere to the left of ${N(b)}.`,f:q=>q[a]<q[b]});if(Math.abs(pos[a]-pos[b])===1&&a<b)cl.push({s:`${cap(N(a))} sits right next to ${N(b)}.`,f:q=>Math.abs(q[a]-q[b])===1})}}
  const sh=shuffle(r,cl);const ch=[];
  for(const c of sh){const ok=perms.filter(q=>ch.every(x=>x.f(q)));if(new Set(ok.map(q=>q[t])).size===1)break;if(perms.filter(q=>[...ch,c].every(x=>x.f(q))).length<ok.length)ch.push(c)}
  const ok=perms.filter(q=>ch.every(x=>x.f(q)));if(new Set(ok.map(q=>q[t])).size!==1||ch.length>4||ch.length<2)continue;
  const dp=distPlaces(p,r,2);const seats=[0,1,2].map(k=>k===pos[t]?p.text:dp.pop());
  return {html:`<p>Three guards sit on a bench, each one guarding a different place. Only one of them has the next note.</p><div class="seats">${seats.map((s,k)=>`<div class="seat"><small>${['Left','Middle','Right'][k]}</small><b>${esc(s)}</b><span class="ln"></span></div>`).join('')}</div><ol class="clues">${ch.map(c=>`<li>${esc(c.s)}</li>`).join('')}</ol><p>The note is with <b>${an[t][0]} ${esc(N(t))}</b>. Work out where it sits, then go there!</p>`,extra:`${N(t)} ${POS[pos[t]]}`};
 }
 return TH.puzzles.getStrict('atbash','en').text(p.text);
}
TH.puzzles.register({
 id:"logic", lang:'en', name:"Logic puzzle", levels:[3,4],
 intro:"Three guards, one note, and only clear thinking will tell you who has it.",
 fits(p,lv,ctx){return true;},
 make(p,lv,r,ctx){return pLogic(p,r,ctx);}
});
})(window.TH);
