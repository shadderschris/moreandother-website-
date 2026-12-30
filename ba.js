/* Find Your Advantage: the hub and the Opportunity Snapshot request.
   Nothing entered here is stored, and it is sent only when the visitor submits the form. */
(function(){'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var FORM_ENDPOINT='https://formspree.io/f/mjyrgrwp';
var FALLBACK_EMAIL='chris@moreandother.com';
function consent(){try{var c=JSON.parse(localStorage.getItem('mo-consent')||'null');return !!(c&&c.an)}catch(e){return false}}
function track(ev,data){try{if(!consent())return;(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev,page_path:location.pathname},data||{}))}catch(_){}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function entry(){var m=location.search.match(/[?&]from=([\w-]{1,40})/);return m?m[1]:'direct'}
function copyText(t,out){function fallback(){out.textContent='Copying isn’t available in this browser. Select the text of the report and copy it instead.'}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){out.textContent='Copied to your clipboard.'},fallback)}else fallback()}
function validEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)}
function refId(pre){var d=new Date(),a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',s='';var buf=new Uint8Array(4);(window.crypto||{getRandomValues:function(x){for(var i=0;i<x.length;i++)x[i]=Math.floor(Math.random()*256);return x}}).getRandomValues(buf);for(var i=0;i<4;i++)s+=a[buf[i]%a.length];
  return pre+'-'+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+s}
function post(fd){return fetch(FORM_ENDPOINT,{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw new Error('send');return r})}

/* =================== hub =================== */
if($('#hub')){track('advantage_hub_viewed',{entry_route:entry()})}

/* =================== Snapshot =================== */
var S=$('#snap');
if(S){(function(){
 track('snapshot_viewed',{entry_route:entry()});
 var f=$('#rq-form'),started=false;
 f.addEventListener('focusin',function(){if(!started){started=true;track('snapshot_request_started',{entry_route:entry()})}});
 function err(el,msg){var w=el.closest('.fd'),er=$('.er',w);if(msg){w.setAttribute('data-bad','');el.setAttribute('aria-invalid','true');er.textContent=msg}else{w.removeAttribute('data-bad');el.removeAttribute('aria-invalid');er.textContent=''}}
 function errSet(fs,msg){var er=$('.er',fs);if(msg){fs.setAttribute('data-bad','');er.textContent=msg}else{fs.removeAttribute('data-bad');er.textContent=''}}
 function picked(){return [].map.call(f.querySelectorAll('input[name=ambition_choice]:checked'),function(x){return x.value})}
 function capAmb(){var n=picked().length;[].forEach.call(f.querySelectorAll('input[name=ambition_choice]'),function(x){var off=n>=2&&!x.checked;x.disabled=off;x.closest('.op').toggleAttribute('data-off',off)});$('#h-rq-amb').textContent=n>=2?'Two chosen. Untick one to change your choice.':'Choose up to two.'}
 f.addEventListener('change',function(e){var t=e.target;if(t.name==='ambition_choice'){capAmb();if(picked().length)errSet($('#rq-amb'),'')}var o=$('#rq-out');if(o.classList.contains('err')&&!f.querySelector('[data-bad]')){o.classList.remove('err');o.textContent=''}});
 function normUrl(v){v=v.trim();if(!v)return '';if(!/^https?:\/\//i.test(v))v='https://'+v;try{var u=new URL(v);if(!/\.[a-z]{2,}$/i.test(u.hostname))return null;return u.href}catch(e){return null}}
 f.addEventListener('submit',function(e){e.preventDefault();var out=$('#rq-out');out.classList.remove('err');out.textContent='';
  var req=[['rq-name','Please add your name.'],['rq-email','Please check your email address.'],['rq-company','Please add the company or brand.'],['rq-url','Please add a website, for example company.com.']];
  var first=null;
  req.forEach(function(x){var el=$('#'+x[0]),v=el.value.trim(),ok=!!v;
   if(ok&&x[0]==='rq-email'){ok=validEmail(v);if(ok&&/^(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|me|mac|aol|proton|protonmail|gmx|yandex|btinternet|sky|virginmedia|talktalk)\.[a-z.]+$/.test(v.split('@').pop().toLowerCase())){err(el,'Please use your work email address.');if(!first)first=el;return}}
   if(ok&&x[0]==='rq-url'){var u=normUrl(v);ok=!!u;if(ok)el.value=u}
   err(el,ok?'':x[1]);if(!ok&&!first)first=el});
  var amb=picked();
  errSet($('#rq-amb'),amb.length?'':'Please choose at least one.');if(!amb.length&&!first)first=$('#rq-amb input');
  if(first){first.focus();out.classList.add('err');out.textContent='Please check the highlighted fields.';return}
  if($('[name=_gotcha]',f).value)return;
  var ref=refId('OPS'),fd=new FormData(f);fd.delete('ambition_choice');fd.append('would_like_to_explore',amb.join('; '));fd.append('request_id',ref);fd.append('topic','Opportunity Snapshot');fd.append('origin','snapshot / '+entry());fd.append('status','new');fd.append('_subject','Snapshot request '+ref+': '+$('#rq-company').value.trim());
  var btn=$('button[type=submit]',f);btn.disabled=true;out.textContent='Sending…';
  post(fd).then(function(){track('snapshot_requested',{entry_route:entry(),explore:amb.join('; ')});
   var c=$('#rq-done');
   f.hidden=true;c.hidden=false;$('h2',c).focus({preventScroll:true});$('#request').scrollIntoView({block:'start'})})
  .catch(function(){btn.disabled=false;out.classList.add('err');out.innerHTML='Sorry, your request didn’t send, and nothing has reached us. Please try again, or email <a href="mailto:'+FALLBACK_EMAIL+'?subject=Opportunity%20Snapshot%20request">'+FALLBACK_EMAIL+'</a> with your company, website and what’s on your agenda.'})});
})()}
})();
