/* Feedback dialog: 5 faces, one free-text box, an optional "how to reach you", sent to the Google Form.
   The browser posts straight to Google (no-cors), so there is no server of our own. */
(function(TH){
const $=id=>document.getElementById(id), t=TH.t;
const F=TH.feedbackForm||{};
const ready=()=>!!(F.id&&F.entries&&F.entries.text);
function context(){
 let st={};try{st=JSON.parse(localStorage.getItem('matmon-app-v1'))||{}}catch(e){}
 const places=(st.places||'').split('\n').filter(s=>s.trim()).length;
 return [`age ${st.age||'-'}`,`theme ${st.theme||'-'}`,`subject ${st.subject||'none'}`,`places ${places}`,/Mobi/.test(navigator.userAgent)?'mobile':'desktop',location.hostname||'app'].join(' · ');
}
function open(){if(!ready())return;$('fbForm').hidden=false;$('fbThanks').hidden=true;$('fbErr').hidden=true;$('fbDlg').showModal()}
async function send(e){
 e.preventDefault();
 const rating=(document.querySelector('input[name=fbRate]:checked')||{}).value||'';
 const text=$('fbText').value.trim();
 if(!rating&&!text){$('fbErr').hidden=false;return}
 const d=new FormData();const E=F.entries;
 if(E.rating)d.append('entry.'+E.rating,rating);
 d.append('entry.'+E.text,text);
 if(E.contact)d.append('entry.'+E.contact,$('fbContact').value.trim());
 if(E.context)d.append('entry.'+E.context,context());
 $('fbSend').disabled=true;
 try{await fetch(`https://docs.google.com/forms/d/e/${F.id}/formResponse`,{method:'POST',mode:'no-cors',body:d});
  $('fbForm').hidden=true;$('fbThanks').hidden=false;$('fbForm').reset();
 }catch(err){$('fbErr').textContent=t('fb.fail');$('fbErr').hidden=false}
 finally{$('fbSend').disabled=false}
}
if(ready()){document.querySelectorAll('[data-fb]').forEach(b=>{b.hidden=false;b.addEventListener('click',()=>{const d=b.closest('dialog');if(d)d.close();open()})})}
$('fbForm').addEventListener('submit',send);
TH.feedback={open,ready};
})(window.TH);
