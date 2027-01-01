document.documentElement.classList.add('mojs');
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
 if(fold.dataset.mode==='form'){
  /* contact: the pieces assemble from triangle to square as the form is filled */
  var fm=$('#form'),cur=0,goal=0,req=$$('#f-name,#f-email,#f-co,#f-msg'),anim=false;
  var step=function(){cur+=(goal-cur)*.12;if(Math.abs(goal-cur)<.002)cur=goal;draw(ease(cur));if(cur!==goal)requestAnimationFrame(step);else anim=false};
  var calc=function(){var n=0;req.forEach(function(el){if(el.value.trim())n++});goal=n/req.length;
   if(RM){cur=goal;draw(cur)}else if(!anim){anim=true;requestAnimationFrame(step)}};
  draw(0);if(fm){fm.addEventListener('input',calc);fm.addEventListener('change',calc);setTimeout(calc,50)}
 }else{
 draw(1);
 if(!RM){
  var vis=true,T0=null,DUR=2600,HOLD=3200,cyc=2*(DUR+HOLD);
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(fold);
  var tick=function(now){if(T0===null)T0=now+900;if(vis&&!document.hidden){var x=((now-T0)%cyc+cyc)%cyc,t;
    if(now<T0)t=1;else if(x<DUR)t=1-ease(x/DUR);else if(x<DUR+HOLD)t=0;else if(x<2*DUR+HOLD)t=ease((x-DUR-HOLD)/DUR);else t=1;draw(t)}
   requestAnimationFrame(tick)};
  requestAnimationFrame(tick)}
 }
}

/* analytics events */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var href=a.getAttribute('href');
 if(/^\/contact\//.test(href)){var zone=a.closest('.hd,.mnav')?'navigation':a.closest('.ft')?'footer':a.closest('.hero,.ph')?'header':a.closest('.close')?'closing':a.closest('.svc,.prods')?'service':'in page';
  track('cta_click',{cta_text:a.textContent.trim(),cta_location:zone,link_url:href})}
 else if(/^\/find-your-advantage\//.test(href)){var fm=href.match(/[?&]from=([\w-]+)/);track('tool_link_click',{tool:/snapshot/.test(href)?'snapshot':/assessment/.test(href)?'assessment':'hub',placement:fm?fm[1]:(a.closest('.hd,.mnav')?'navigation':a.closest('.ft')?'footer':'in page'),link_text:a.textContent.trim()})}
 else if(a.dataset.route||/^\/what-we-do\/#/.test(href)){track('route_click',{route:a.dataset.route||href.split('#')[1],link_text:a.textContent.trim(),link_url:href})}
},true);

/* forms */
var FORM_ENDPOINT='https://formspree.io/f/mjyrgrwp';
var PERSONAL=/^(gmail|googlemail|yahoo|ymail|rocketmail|hotmail|outlook|live|msn|icloud|me|mac|aol|proton|protonmail|pm|gmx|mail|yandex|zoho|btinternet|sky|virginmedia|talktalk|blueyonder|ntlworld|tiscali|orange|wanadoo|fastmail|hey|tutanota|qq|163|126)\.[a-z.]+$/;
function sendForm(f,out,thanks){
 f.addEventListener('input',function(e){if(e.target.value.trim())e.target.removeAttribute('aria-invalid')});
 var started=false;f.addEventListener('focusin',function(){if(!started&&f.id==='form'){started=true;track('contact_start',{form_id:'form'})}});
 f.addEventListener('submit',function(e){e.preventDefault();out.classList.remove('err');
  var bad=$$('[required]',f).find(function(x){return !x.value.trim()||(x.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.value.trim()))});
  var work=f.querySelector('[data-work]'),personal=work&&!bad&&PERSONAL.test(work.value.trim().split('@').pop().toLowerCase());
  if(personal){out.classList.add('err');out.textContent='Please enter your work email address.';work.setAttribute('aria-invalid','true');work.focus();return}
  if(bad){out.classList.add('err');out.textContent=bad.type==='email'?(work?'Please enter your work email address.':'Please check your email address.'):(f.id==='form'?'Please add your name, email and company or brand.':'Please fill in your name, email and message.');bad.setAttribute('aria-invalid','true');bad.focus();return}
  $$('[aria-invalid]',f).forEach(function(x){x.removeAttribute('aria-invalid')});
  var btn=f.querySelector('button[type=submit]');btn.disabled=true;out.textContent='Sending…';
  fetch(FORM_ENDPOINT,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;
   var tp=f.querySelector('[name=topic]:checked,input[type=hidden][name=topic]');track(f.id==='form'?'generate_lead':'newsletter_signup',{form_id:f.id||'subscribe',enquiry_topic:tp?tp.value:''});
   f.reset();$$('input,textarea,button,select',f).forEach(function(x){x.disabled=true});out.textContent=thanks})
  .catch(function(){btn.disabled=false;out.classList.add('err');out.textContent='Sorry, that didn’t send. Please try again in a moment.'})});
}
var form=$('#form');if(form)sendForm(form,$('#formOut'),'Thank you. Your enquiry is with us, and a strategist will reply to you personally.');
$$('form.sub').forEach(function(f){sendForm(f,$('.out',f),'Thank you. We’ll send the next piece when it’s published.')});

/* cookie choices and analytics */
(function(){var cc=$('#cc');if(!cc)return;var opts=$('#ccopts'),an=$('#ccAn'),choose=$('#ccChoose'),save=$('#ccSave');
 var GTM_ID='GTM-5S2LVSGV',gtmOn=false;
 function loadGTM(){if(gtmOn)return;gtmOn=true;window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM_ID;document.head.appendChild(s)}
 function dropGA(){document.cookie.split(';').map(function(x){return x.split('=')[0].trim()}).filter(function(n){return /^(_ga|_gid|_gat|_lfa)/.test(n)}).forEach(function(n){
  var h=location.hostname,d=h.replace(/^www\./,'');[h,'.'+d,d,''].forEach(function(dom){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(dom?'; domain='+dom:'')})})}
 function dropStore(){try{Object.keys(localStorage).forEach(function(k){if(/^(apolloAnonId|liveIntentData|_lfa|_lfa_expiry)$|_(eventQueue|canTrack)$/.test(k))localStorage.removeItem(k)})}catch(e){}}
 function activate(){var c=getConsent();if(c.an)loadGTM();else{dropGA();dropStore();if(gtmOn)location.reload()}}
 function set(a){try{localStorage.setItem('mo-consent',JSON.stringify({v:1,pref:false,an:!!a,t:Date.now()}))}catch(e){}cc.hidden=true;activate()}
 function show(detail){var c=getConsent();an.checked=!!c.an;cc.hidden=false;opts.hidden=!detail;save.hidden=!detail;choose.hidden=!!detail;choose.setAttribute('aria-expanded',detail?'true':'false');if(detail)an.focus({preventScroll:true})}
 cc.addEventListener('click',function(e){var b=e.target.closest('[data-cc]');if(!b)return;var k=b.dataset.cc;if(k==='all')set(1);else if(k==='none')set(0);else if(k==='choose')show(true);else if(k==='save')set(an.checked)});
 document.addEventListener('click',function(e){if(e.target.closest('.ccopen')){e.preventDefault();show(true)}});
 var c=getConsent();if(c.none)show(false);else activate();
})();
})();
(function(){var f=document.querySelector('#form');if(!f)return;var m=location.search.match(/[?&]from=([\w-]{1,40})/),i=document.createElement('input');i.type='hidden';i.name='origin';i.value=m?m[1]:'direct';f.appendChild(i)})();
/* contact: the link that brought someone here chooses the reason for them, and they can change it */
(function(){var f=document.querySelector('#form');if(!f)return;var m=location.search.match(/[?&]topic=([\w-]+)/),k=m&&m[1],s=location.search.match(/[?&]service=([\w-]{1,30})/),N={position:'challenge',proposition:'challenge',growth:'challenge',market:'challenge','brand-value-assessment':'challenge',review:'challenge',futures:'challenge',demand:'challenge',brief:'challenge',together:'other'};
if(k){var r=f.querySelector('input[name=topic][data-t="'+(N[k]||k)+'"]');if(r)r.checked=true}
var h=f.querySelector('input[name=service]');if(h)h.value=s?s[1]:k&&N[k]?k:''})();
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* situations as tabs; on phones the answer sits under the chosen line */
var sit=document.querySelector('.sit');
if(sit){var bs=[].slice.call(sit.querySelectorAll('.sit-b')),r=sit.querySelector('.sit-r'),mq=matchMedia('(max-width:860px)');
 function place(){var on=sit.querySelector('.sit-b[aria-selected=true]');if(mq.matches&&on){on.parentNode.appendChild(r)}else if(r.parentNode!==sit){sit.appendChild(r)}}
 function pick(b,fromUser){bs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});place();
  if(fromUser){var c=null;try{c=JSON.parse(localStorage.getItem('mo-consent')||'null')}catch(e){}if(c&&c.an)(window.dataLayer=window.dataLayer||[]).push({event:'situation_open',situation:b.textContent.trim(),commission:b.dataset.k,page_path:location.pathname})}}
 bs.forEach(function(b,i){b.tabIndex=i===0?0:-1;b.addEventListener('click',function(){pick(b,true)});
  b.addEventListener('keydown',function(e){var j=e.key==='ArrowDown'||e.key==='ArrowRight'?i+1:e.key==='ArrowUp'||e.key==='ArrowLeft'?i-1:null;if(j===null)return;e.preventDefault();var n=bs[(j+bs.length)%bs.length];n.focus();pick(n,true)})});
 place();mq.addEventListener?mq.addEventListener('change',place):mq.addListener(place)}
/* scroll-linked motion: photo pieces settle together, economists meet in the middle */
if(RM){[].forEach.call(document.querySelectorAll('.cut'),function(c){c.classList.add('whole')});return}
document.documentElement.classList.add('cutjs');
var cuts=[].slice.call(document.querySelectorAll('.cut')),meet=document.getElementById('meet');
function frame(){var vh=innerHeight;
 cuts.forEach(function(c){if(c._done)return;var b=c.getBoundingClientRect();if(b.top>vh+50)return;var p=(vh-b.top)/Math.min(vh*.45,b.height*.8+1);if(b.bottom<=vh||b.top<vh*.3)p=1;p=p<0?0:p>1?1:p;var g=Math.min(c._g==null?1:c._g,.06*(1-(p*p*(3-2*p))));c._g=g;c.style.setProperty('--gap',g.toFixed(4));if(g<=0.0005){c._done=1;c.style.setProperty('--gap','0');c.classList.add('whole')}});
 if(meet){var b=meet.getBoundingClientRect();if(b.bottom>0&&b.top<vh){var p=Math.max(0,Math.min(1,(b.top-vh*.35)/(vh*.5)));meet.style.setProperty('--m',(p*56).toFixed(1))}}
}
var ticking=false;addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(function(){frame();ticking=false})}},{passive:true});addEventListener('resize',frame);frame();
})();

/* round 3: scroll scenes. The four pieces fold, assemble and light up as the reader moves through a page */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var h=Math.sqrt(3)/2,s=Math.pow(3,.25)/2,A=[0,0],B=[1,0],C=[.5,h],D=[.25,h/2],E=[.75,h/2];
var fx=.75-Math.sqrt(s*s-(h/2)*(h/2)),F=[fx,0],G=[fx+.5,0];
function foot(P,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,t=(P[0]-a[0])*ux+(P[1]-a[1])*uy;return [a[0]+t*ux,a[1]+t*uy]}
var M=foot(D,E,F),N=foot(G,E,F),P=[[A,F,M,D],[D,M,E,C],[F,G,N],[G,B,E,N]];
function rot(p,c,a){var co=Math.cos(a),si=Math.sin(a),x=p[0]-c[0],y=p[1]-c[1];return [c[0]+co*x-si*y,c[1]+si*x+co*y]}
var PHI=-Math.atan2(0.618-0.185,0.962-0.467);
function cen(ps){var a=0,X=0,Y=0;ps.forEach(function(Q){for(var i=0;i<Q.length;i++){var p=Q[i],q=Q[(i+1)%Q.length],c=p[0]*q[1]-q[0]*p[1];a+=c;X+=(p[0]+q[0])*c;Y+=(p[1]+q[1])*c}});return [X/(3*a),Y/(3*a)]}
function state(t){var a=Math.PI*t,q1=P[0].map(function(p){return rot(p,D,-a)}),q4=P[3].map(function(p){return rot(p,E,a)}),G2=rot(G,E,a),q3=P[2].map(function(p){return rot(rot(p,E,a),G2,a)});
 var ps=[q1,P[1].map(function(p){return p.slice()}),q3,q4],c=cen(ps),phi=PHI*t;return ps.map(function(Q){return Q.map(function(p){var r=rot(p,c,phi);return [r[0]-c[0],-(r[1]-c[1])]})})}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function clamp(x){return x<0?0:x>1?1:x}
/* draw: t is the fold (1 square, 0 triangle); spread pushes pieces apart from the centre */
function drawer(svg){svg.setAttribute('viewBox','-0.62 -0.66 1.24 1.24');var polys=$$('polygon',svg);
 return function(t,spread){var st=state(t);spread=spread||0;polys.forEach(function(p,i){var Q=st[i],cx=0,cy=0;Q.forEach(function(q){cx+=q[0];cy+=q[1]});cx/=Q.length;cy/=Q.length;
  var L=Math.hypot(cx,cy)||1,ox=cx/L*spread,oy=cy/L*spread,r=spread*(i%2?1.1:-.9);
  p.setAttribute('points',Q.map(function(q){var x=q[0]-cx,y=q[1]-cy,co=Math.cos(r),si=Math.sin(r);return (cx+ox+co*x-si*y).toFixed(4)+','+(cy+oy+si*x+co*y).toFixed(4)}).join(' '))})}}

var jobs=[];
/* home: More & Other. Square for More, triangle for Other */
$$('.scene[data-scene]').forEach(function(sc){var svg=sc.querySelector('svg.fx'),draw=drawer(svg);
 if(RM){sc.classList.add('static');sc.removeAttribute('data-step');draw(1);return}
 sc.setAttribute('data-step','0');
 jobs.push(function(vh){var b=sc.getBoundingClientRect();if(b.bottom<0||b.top>vh)return;var p=clamp(-b.top/(b.height-vh));
  var t=1-ease(clamp((p-.3)/.4));draw(t,0);sc.setAttribute('data-step',p<.5?'0':'1')})});
/* How We Work and Our Story: pieces start apart and come together as the list is read */
$$('svg.fx[data-fold="map"]').forEach(function(svg){var draw=drawer(svg),wrap=svg.closest('.mp,.sty'),list=wrap&&wrap.querySelector('.mp-l,.sty-l');
 if(!list)return;if(RM){draw(1,0);return}draw(0,.18);
 var steps=$$('.mp-s',list),ticks=$$('.mp-t li',wrap);if(steps.length)wrap.classList.add('js');
 jobs.push(function(vh){var b=list.getBoundingClientRect();if(b.bottom<0||b.top>vh)return;var p=clamp((vh*.55-b.top)/(b.height-vh*.35));
  var e=ease(p);draw(clamp(e*1.15),.18*(1-clamp(e*1.25)));
  if(steps.length){var on=0;steps.forEach(function(s,i){if(s.getBoundingClientRect().top<vh*.55)on=i});steps.forEach(function(s,i){s.classList.toggle('on',i===on)});ticks.forEach(function(t,i){t.classList.toggle('on',i<=on)})}})});
/* What We Do: the mark lights the piece for the service being read */
var svM=document.getElementById('svM');
if(svM){var arts=$$('.sv2'),links=$$('.sv2-i a');
 jobs.push(function(vh){var on=null;arts.forEach(function(a){if(a.getBoundingClientRect().top<vh*.5)on=a.dataset.k});if(!on&&arts[0])on=arts[0].dataset.k;
  if(svM.getAttribute('data-on')!==on){svM.setAttribute('data-on',on);links.forEach(function(l){l.classList.toggle('on',l.dataset.k===on)})}})}
/* Defined products: the three documents fan out from a stack */
$$('[data-fan]').forEach(function(row){if(RM)return;
 jobs.push(function(vh){if(innerWidth<=1000){row.style.setProperty('--p',1);return}var b=row.getBoundingClientRect();var p=clamp((vh*.95-b.top)/(vh*.55));row.style.setProperty('--p',ease(p).toFixed(3))})});
/* the brief rewrites itself once it's in view; the button switches back and forth */
$$('.bw').forEach(function(bw){var btn=bw.querySelector('.bw-b'),done=false;
 function set(on){bw.classList.toggle('on',on);btn.setAttribute('aria-pressed',on?'true':'false');$$('.bw-o',bw).forEach(function(x){x.setAttribute('aria-hidden',on?'true':'false')});$$('.bw-n',bw).forEach(function(x){x.setAttribute('aria-hidden',on?'false':'true')})}
 set(false);btn.addEventListener('click',function(){done=true;set(!bw.classList.contains('on'))});
 if(!RM&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting&&!done){done=true;setTimeout(function(){set(true)},1400);io.disconnect()}},{threshold:.6});io.observe(bw.querySelector('.bw-list'))}});

function run(){var vh=innerHeight;jobs.forEach(function(j){j(vh)})}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){run();tk=false})}},{passive:true});addEventListener('resize',run);run();
})();
/* the header never wraps: drop the Find Your Advantage link, then switch to the menu, if the row runs out of room */
(function(){var hd=document.getElementById('hd');if(!hd)return;var w=hd.querySelector('.wrap');
 function fit(){hd.classList.remove('tight','tighter');if(w.scrollWidth>w.clientWidth+1)hd.classList.add('tight');if(w.scrollWidth>w.clientWidth+1)hd.classList.add('tighter')}
 fit();addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit)})();
/* Perspective: the large hypothesis chart draws with the scroll */
(function(){var c=document.querySelector('.curve-s');if(!c)return;var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(RM){c.style.setProperty('--d','0');c.style.setProperty('--o','1');return}
 var ps=c.querySelectorAll('path'),tk=false;
 function up(){tk=false;var r=c.getBoundingClientRect(),vh=innerHeight,p=Math.max(0,Math.min(1,(vh*.92-r.top)/(vh*.55)));
  ps[0].style.strokeDashoffset=(1-p).toFixed(3);ps[1].style.strokeDashoffset=(1-Math.max(0,Math.min(1,p*1.15-.1))).toFixed(3);c.style.setProperty('--o',p>.8?'1':'0')}
 addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(up)}},{passive:true});addEventListener('resize',up);up()})();
/* Perspective: the hypothesis chart draws itself once it is on screen */
(function(){var cs=document.querySelectorAll('.curve');if(!cs.length)return;
 var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(RM||!('IntersectionObserver' in window)){[].forEach.call(cs,function(c){c.classList.add('drawn')});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('drawn');io.unobserve(e.target)}})},{threshold:.35});
 [].forEach.call(cs,function(c){io.observe(c)})})();
/* old links from the previous Expertise and Approach pages land on the matching section */
(function(){var A={brand:'position',behaviour:'proposition',innovation:'growth',intelligence:'position','p-brand':'review','p-behaviour':'proposition','p-innovation':'demand','p-growth':'futures',questions:'h-faq',working:'together',process:'map',agencies:'together','brief-rewritten':'h-brief'};
 var h=location.hash.slice(1);if(!h||document.getElementById(h)||!A[h])return;var t=document.getElementById(A[h]);if(!t)return;
 history.replaceState(null,'','#'+A[h]);setTimeout(function(){t.scrollIntoView()},0)})();

/* closing pieces settle gently as the band arrives (off with reduced motion) */
(function(){var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;if(RM)return;
 var els=[].slice.call(document.querySelectorAll('.close'));if(!els.length)return;var tk=false;
 var run=function(){tk=false;var vh=innerHeight;els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top>vh||r.bottom<0)return;var p=Math.min(1,Math.max(0,(vh-r.top)/(vh*.9)));el.style.setProperty('--py',((1-p)*60).toFixed(1)+'px')})};
 addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(run)}},{passive:true});run()})();
