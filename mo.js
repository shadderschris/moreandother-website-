(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* consent */
function getConsent(){try{var c=JSON.parse(localStorage.getItem('mo-consent')||'null');if(c&&c.v===1&&Date.now()-c.t<365*864e5)return c}catch(e){}return {pref:false,an:false,none:true}}
function track(ev,data){try{if(!getConsent().an)return;(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev,page_path:location.pathname},data||{}))}catch(_){}}

/* header: solid once the page moves */
var hd=$('#hd');
if(hd){var onS=function(){hd.classList.toggle('stuck',scrollY>24)};onS();addEventListener('scroll',onS,{passive:true})}

/* mobile menu */
var mb=$('#mbtn'),mn=$('#mnav'),mc=$('#mclose');
function menu(open){if(!mn)return;mn.hidden=!open;document.body.classList.toggle('locked',open);mb.setAttribute('aria-expanded',open?'true':'false');if(open){var a=$('a',mn.querySelector('ul'));a&&a.focus()}else mb.focus()}
if(mb&&mn){mb.addEventListener('click',function(){menu(true)});mc.addEventListener('click',function(){menu(false)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mn.hidden)menu(false)});
 mn.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var f=$$('a,button',mn),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
 addEventListener('resize',function(){if(innerWidth>1023&&!mn.hidden)menu(false)})}

/* situations open in place */
$$('.sit-b').forEach(function(b){b.addEventListener('click',function(){
 var open=b.getAttribute('aria-expanded')==='true',a=document.getElementById(b.getAttribute('aria-controls'));
 b.setAttribute('aria-expanded',open?'false':'true');a.hidden=open;
 if(!open)track('situation_open',{situation:b.textContent.trim(),commission:b.dataset.k})})});

/* commissions highlight their piece of the mark */
var cm=$('#comM');
if(cm){$$('#coms>li').forEach(function(li){var k=li.dataset.k;
 var on=function(){cm.classList.add('focus');$$('polygon',cm).forEach(function(p){p.classList.toggle('on',p.dataset.k===k)})},off=function(){cm.classList.remove('focus')};
 li.addEventListener('mouseenter',on);li.addEventListener('mouseleave',off);li.addEventListener('focusin',on);li.addEventListener('focusout',off)})}

/* the four pieces hinge between square and triangle */
var fold=$('#fold');
if(fold){
 var h=Math.sqrt(3)/2,s=Math.pow(3,.25)/2,A=[0,0],B=[1,0],C=[.5,h],D=[.25,h/2],E=[.75,h/2];
 var fx=.75-Math.sqrt(s*s-(h/2)*(h/2)),F=[fx,0],G=[fx+.5,0];
 var foot=function(P,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,t=(P[0]-a[0])*ux+(P[1]-a[1])*uy;return [a[0]+t*ux,a[1]+t*uy]};
 var M=foot(D,E,F),N=foot(G,E,F),P=[[A,F,M,D],[D,M,E,C],[F,G,N],[G,B,E,N]];
 var rot=function(p,c,a){var co=Math.cos(a),si=Math.sin(a),x=p[0]-c[0],y=p[1]-c[1];return [c[0]+co*x-si*y,c[1]+si*x+co*y]};
 var PHI=-Math.atan2(0.618-0.185,0.962-0.467);
 var cen=function(ps){var a=0,X=0,Y=0;ps.forEach(function(Q){for(var i=0;i<Q.length;i++){var p=Q[i],q=Q[(i+1)%Q.length],c=p[0]*q[1]-q[0]*p[1];a+=c;X+=(p[0]+q[0])*c;Y+=(p[1]+q[1])*c}});return [X/(3*a),Y/(3*a)]};
 var state=function(t){var a=Math.PI*t,q1=P[0].map(function(p){return rot(p,D,-a)}),q4=P[3].map(function(p){return rot(p,E,a)}),G2=rot(G,E,a),q3=P[2].map(function(p){return rot(rot(p,E,a),G2,a)});
  var ps=[q1,P[1].map(function(p){return p.slice()}),q3,q4],c=cen(ps),phi=PHI*t;return ps.map(function(Q){return Q.map(function(p){var r=rot(p,c,phi);return [r[0]-c[0],-(r[1]-c[1])]})})};
 var svgEl=fold.querySelector('svg'),polys=$$('polygon',svgEl);
 svgEl.setAttribute('viewBox','-0.56 -0.62 1.12 1.12');
 var draw=function(t){var st=state(t);polys.forEach(function(p,i){p.setAttribute('points',st[i].map(function(q){return q[0].toFixed(4)+','+q[1].toFixed(4)}).join(' '))})};
 var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
 draw(1);
 if(!RM){
  var vis=true,T0=null,DUR=2600,HOLD=3200,cyc=2*(DUR+HOLD);
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(fold);
  var tick=function(now){if(T0===null)T0=now+900;if(vis&&!document.hidden){var x=((now-T0)%cyc+cyc)%cyc,t;
    if(now<T0)t=1;else if(x<DUR)t=1-ease(x/DUR);else if(x<DUR+HOLD)t=0;else if(x<2*DUR+HOLD)t=ease((x-DUR-HOLD)/DUR);else t=1;draw(t)}
   requestAnimationFrame(tick)};
  requestAnimationFrame(tick)}
}

/* analytics events */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var href=a.getAttribute('href');
 if(/^\/contact\//.test(href)){var zone=a.closest('.hd,.mnav')?'navigation':a.closest('.ft')?'footer':a.closest('.hero,.ph')?'header':a.closest('.close')?'closing':a.closest('.svc,.prods')?'service':'in page';
  track('cta_click',{cta_text:a.textContent.trim(),cta_location:zone,link_url:href})}
 else if(a.dataset.route||/^\/what-we-do\/#/.test(href)){track('route_click',{route:a.dataset.route||href.split('#')[1],link_text:a.textContent.trim(),link_url:href})}
},true);

/* forms */
var FORM_ENDPOINT='https://formspree.io/f/mjyrgrwp';
function sendForm(f,out,thanks){
 var started=false;f.addEventListener('focusin',function(){if(!started&&f.id==='form'){started=true;track('contact_start',{form_id:'form'})}});
 f.addEventListener('submit',function(e){e.preventDefault();out.classList.remove('err');
  var bad=$$('[required]',f).find(function(x){return !x.value.trim()||(x.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.value.trim()))});
  if(bad){out.classList.add('err');out.textContent=bad.type==='email'?'Please check your email address.':'Please fill in your name, email and message.';bad.focus();return}
  var btn=f.querySelector('button[type=submit]');btn.disabled=true;out.textContent='Sending…';
  fetch(FORM_ENDPOINT,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;
   var tp=f.querySelector('select[name=topic]');track(f.id==='form'?'generate_lead':'newsletter_signup',{form_id:f.id||'subscribe',enquiry_topic:tp?tp.value:''});
   f.reset();$$('input,textarea,button,select',f).forEach(function(x){x.disabled=true});out.textContent=thanks})
  .catch(function(){btn.disabled=false;out.classList.add('err');out.textContent='Sorry, that didn’t send. Please try again in a moment.'})});
}
var form=$('#form');if(form)sendForm(form,$('#formOut'),'Thank you. Your message is with us, and we’ll reply personally.');
$$('form.sub').forEach(function(f){sendForm(f,$('.out',f),'Thank you. We’ll send the next piece when it’s published.')});

/* cookie choices and analytics */
(function(){var cc=$('#cc');if(!cc)return;var opts=$('#ccopts'),an=$('#ccAn'),choose=$('#ccChoose'),save=$('#ccSave');
 var GTM_ID='GTM-NV928PTC',gtmOn=false;
 function loadGTM(){if(gtmOn)return;gtmOn=true;window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM_ID;document.head.appendChild(s)}
 function dropGA(){document.cookie.split(';').map(function(x){return x.split('=')[0].trim()}).filter(function(n){return /^(_ga|_gid|_gat)/.test(n)}).forEach(function(n){
  var h=location.hostname,d=h.replace(/^www\./,'');[h,'.'+d,d,''].forEach(function(dom){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(dom?'; domain='+dom:'')})})}
 function activate(){var c=getConsent();if(c.an)loadGTM();else if(gtmOn){dropGA();location.reload()}else dropGA()}
 function set(a){try{localStorage.setItem('mo-consent',JSON.stringify({v:1,pref:false,an:!!a,t:Date.now()}))}catch(e){}cc.hidden=true;activate()}
 function show(detail){var c=getConsent();an.checked=!!c.an;cc.hidden=false;opts.hidden=!detail;save.hidden=!detail;choose.hidden=!!detail;choose.setAttribute('aria-expanded',detail?'true':'false');if(detail)an.focus({preventScroll:true})}
 cc.addEventListener('click',function(e){var b=e.target.closest('[data-cc]');if(!b)return;var k=b.dataset.cc;if(k==='all')set(1);else if(k==='none')set(0);else if(k==='choose')show(true);else if(k==='save')set(an.checked)});
 document.addEventListener('click',function(e){if(e.target.closest('.ccopen')){e.preventDefault();show(true)}});
 var c=getConsent();if(c.none)show(false);else activate();
})();
})();
(function(){var m=location.search.match(/[?&]topic=([\w-]+)/),sel=document.querySelector('#form select[name=topic]');if(m&&sel){var o=sel.querySelector('option[data-k="'+m[1]+'"]');if(o)sel.value=o.value}})();
