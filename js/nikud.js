/* Nikud (Hebrew vowel marks) through the Dicta Nakdan API. Needs the internet; on failure the
   caller shows the notes without nikud. Puzzle types with noNikud (and letter puzzles) are skipped. */
(function(TH){
const NK=new Map();
const API='https://nakdan-2-0.loadbalancer.dicta.org.il/api';
const SKIP='.sol,.swap,.lwrap,.trow,.boxes,table,.num,.tiles,.pigkey,.mkey,.egrp,.sqs,.strip,.scramble,.seat b,.door,.piece,.qr';
async function nikud(root,st){
 const skip=[SKIP,...TH.puzzles.available().filter(d=>d.noNikud).map(d=>`[data-t=${d.id}]`)].join(',');
 const nodes=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(w.nextNode()){const t=w.currentNode,el=t.parentElement;if(!/[א-ת]{2}/.test(t.nodeValue)||/[\u05B0-\u05C7]/.test(t.nodeValue))continue;
  if(el.closest(skip))continue;
  const ag=+(el.closest('[data-age]')?.dataset.age||st.age);const m=st.nikudMode==='full'?'f':ag<=7?'f':ag<=9?'p':'';if(!m)continue;t._nm=m;nodes.push(t)}
 const todo=[...new Set(nodes.map(t=>t.nodeValue))].filter(x=>!NK.has(x));
 const batches=[];let cur=[],len=0;
 todo.forEach(x=>{if(len+x.length>2500&&cur.length){batches.push(cur);cur=[];len=0}cur.push(x);len+=x.length+1});if(cur.length)batches.push(cur);
 await Promise.all(batches.map(async b=>{
  const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({task:'nakdan',data:b.map(x=>x.replace(/\n/g,' ')).join('\n'),genre:'modern',addmorph:false,keepqq:false,nodageshdefmem:false,patachma:false,keepmetagim:false})});
  if(!r.ok)throw new Error('nakdan '+r.status);
  const out=(await r.json()).map(t=>t.sep?t.word:((t.options&&t.options[0])||t.word).replace(/\|/g,'')).join('').replace(/\u05BD/g,'').split('\n');
  if(out.length!==b.length)throw new Error('nakdan mismatch');
  b.forEach((x,i)=>NK.set(x,(x.match(/^\s*/)[0])+out[i].trim()+(x.match(/\s*$/)[0])));
 }));
 // partial nikud (ages 8-9): drop the marks from words that already read clearly (have ו/י as vowel letters)
 nodes.forEach(t=>{let v=NK.get(t.nodeValue);if(!v)return;if(t._nm==='p')v=v.replace(/[\u05D0-\u05EA\u05B0-\u05C7]+/g,w=>{const b=w.replace(/[\u05B0-\u05C7]/g,'');return /[וי]/.test(b.slice(1))?b:w});t.nodeValue=v});
}
TH.nikud={apply:nikud};
})(window.TH);
