/* Print and PDF export. The PDF is drawn page by page with html2canvas and assembled with jsPDF,
   both loaded on demand from TH.config.libs (cached by the service worker). */
(function(TH){
const app=TH.app, {$}=app, t=TH.t;
$('print').addEventListener('click',()=>{try{window.print()}catch(e){app.say(t('err.print'),true)}});

function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error(t('err.load')));document.head.appendChild(s)})}

// pages element -> PDF blob
async function pdfBlob(pagesEl,st,progress){
 if(!window.html2canvas)await loadScript(TH.config.libs.html2canvas);
 if(!window.jspdf)await loadScript(TH.config.libs.jspdf);
 const box=document.createElement('div');box.className='measure';box.innerHTML=pagesEl.innerHTML;document.body.appendChild(box);
 TH.render.paint(box,st.seed);
 const pdf=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
 const pg=box.querySelectorAll('.page');
 for(let i=0;i<pg.length;i++){
  progress&&progress(i+1,pg.length);
  const cv=await html2canvas(pg[i],{scale:2,backgroundColor:'#fff',logging:false});
  if(st.ink==='bw'){const x=cv.getContext('2d'),d=x.getImageData(0,0,cv.width,cv.height),a=d.data;for(let j=0;j<a.length;j+=4){const g=a[j]*.3+a[j+1]*.59+a[j+2]*.11;a[j]=a[j+1]=a[j+2]=g}x.putImageData(d,0,0)}
  if(i)pdf.addPage();
  pdf.addImage(cv.toDataURL('image/jpeg',0.9),'JPEG',0,0,210,297);
 }
 box.remove();
 return pdf.output('blob');
}

// phones (iPhone first): the share sheet saves to Files, prints or sends on WhatsApp. If the tap "expired" while the PDF
// was being made, a second tap on a button in the message opens it.
async function shareFile(blob,name){
 if(!window.matchMedia||!matchMedia('(pointer:coarse)').matches||!navigator.canShare)return false;
 let file;try{file=new File([blob],name,{type:'application/pdf'})}catch(e){return false}
 if(!navigator.canShare({files:[file]}))return false;
 const go=()=>navigator.share({files:[file],title:name});
 try{await go();return true}
 catch(e){if(e&&e.name==='AbortError')return true;
  if(e&&e.name==='NotAllowedError'){const m=$('msg');app.say(t('pdf.tapToShare'));const btn=document.createElement('button');btn.type='button';btn.className='go share-pdf';btn.textContent=t('pdf.shareBtn');btn.addEventListener('click',()=>go().then(()=>{btn.remove();app.say(t('pdf.shared'))}).catch(()=>{}));m.appendChild(btn);return true}
  return false}
}
$('pdf').addEventListener('click',async()=>{
 const b=$('pdf');b.disabled=true;const old=b.innerHTML;const say=app.say;
 try{
  b.textContent=t('pdf.preparing');
  const blob=await pdfBlob(app.pagesEl,app.st,(i,n)=>{b.textContent=t('pdf.progress',{i,n})});
  const name=t('pdf.filename');
  const downloads=app.caps.downloads;
  if(downloads){
   try{await downloads.save({filename:name,data:blob});say(t('pdf.saved'))}
   catch(e){if(e?.code!=='declined')say(t('pdf.saveFailed'),true)}
  }else if(window.top!==window.self){
   say(t('pdf.framed',{site:TH.config.siteLabel}),true);
  }else if(await shareFile(blob,name)){
   say(t('pdf.shared'));
  }else{
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(a.href),30000);say(t('pdf.downloaded'));
  }
 }catch(e){app.say(t('pdf.failed')+(e.message||e),true)}
 finally{b.disabled=false;b.innerHTML=old;if(!$('msg').classList.contains('err'))app.toast(t('pdf.readyTitle'),t('pdf.readyText'))}
});
TH.export={pdfBlob,loadScript};
})(window.TH);
