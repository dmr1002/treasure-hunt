/* Phone app: service worker, install button, share; host capabilities inside claude.ai. */
(function(TH){
const app=TH.app, {$}=app, t=TH.t;
if(window.top===window.self&&location.protocol==='https:'){
 $('hact').hidden=false;
 if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').then(reg=>{
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reg.update().catch(()=>{})})}).catch(()=>{});
  let done=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done){done=true;location.reload()}})}
 let deferred=null;
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('installBtn').hidden=false});
 if(ios&&!standalone)$('installBtn').hidden=false;
 $('installBtn').addEventListener('click',async()=>{
  if(deferred){deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;$('installBtn').hidden=true}
  else $('iosTip').hidden=false;
 });
 addEventListener('appinstalled',()=>{$('installBtn').hidden=true});
 $('tipClose').addEventListener('click',()=>{$('iosTip').hidden=true});
 $('shareBtn').addEventListener('click',async()=>{
  const url=location.origin+location.pathname;
  if(navigator.share){try{await navigator.share({title:t('share.title'),text:t('share.text'),url})}catch(e){}return}
  try{await navigator.clipboard.writeText(url);app.say(t('share.copied',{url}))}catch(e){app.say(t('share.link',{url}))}
 });
}

(async()=>{
 try{app.caps.downloads=await window.claude?.use?.('downloads')||null}catch(e){}
 try{const s=await window.claude?.use?.('sample');if(s){app.caps.sample=true;$('claudeBox').hidden=false}}catch(e){}
})();
})(window.TH);
