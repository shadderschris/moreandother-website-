(function(){'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var h=Math.sqrt(3)/2,s=Math.pow(3,.25)/2,A=[0,0],B=[1,0],C=[.5,h],D=[.25,h/2],E=[.75,h/2],fx=.75-Math.sqrt(s*s-(h/2)*(h/2)),F=[fx,0],G=[fx+.5,0];
function foot(P,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,t=(P[0]-a[0])*ux+(P[1]-a[1])*uy;return[a[0]+t*ux,a[1]+t*uy]}
var M=foot(D,E,F),N=foot(G,E,F),P=[[A,F,M,D],[D,M,E,C],[F,G,N],[G,B,E,N]],PHI=-Math.atan2(.433,.495);
function rot(p,c,a){var co=Math.cos(a),si=Math.sin(a),x=p[0]-c[0],y=p[1]-c[1];return[c[0]+co*x-si*y,c[1]+si*x+co*y]}
function cen(ps){var a=0,X=0,Y=0;ps.forEach(function(Q){Q.forEach(function(p,i){var q=Q[(i+1)%Q.length],c=p[0]*q[1]-q[0]*p[1];a+=c;X+=(p[0]+q[0])*c;Y+=(p[1]+q[1])*c})});return[X/(3*a),Y/(3*a)]}
function state(t){var a=Math.PI*t,q1=P[0].map(function(p){return rot(p,D,-a)}),q4=P[3].map(function(p){return rot(p,E,a)}),G2=rot(G,E,a),q3=P[2].map(function(p){return rot(rot(p,E,a),G2,a)}),ps=[q1,P[1],q3,q4],c=cen(ps),f=PHI*t;return ps.map(function(Q){return Q.map(function(p){var r=rot(p,c,f);return[r[0]-c[0],-(r[1]-c[1])]})})}
function draw(v,t){var st=state(t);[].forEach.call(v.querySelectorAll('polygon'),function(p,i){p.setAttribute('points',st[i].map(function(q){return q[0].toFixed(4)+','+q[1].toFixed(4)}).join(' '))})}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
[].forEach.call(document.querySelectorAll('[data-flip]'),function(el){
 var v=el.querySelector('.x-pcs'),bt=[].slice.call(el.querySelectorAll('[role=tab]')),raf=0,cur=1;
 function set(k,now){var o=k==='other',to=o?0:1,from=cur,t0=null;el.dataset.s=k;if(el.matches('.x-hero'))document.body.classList.toggle('x-o',o);
  bt.forEach(function(b){var on=b.dataset.k===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;var p=document.getElementById(b.getAttribute('aria-controls'));if(p)p.toggleAttribute('data-off',!on)});
  v.querySelectorAll('polygon')[2].style.fill=o?'var(--cob)':'var(--per)';cancelAnimationFrame(raf);
  if(RM||now){cur=to;draw(v,to);return}
  raf=requestAnimationFrame(function f(n){if(t0===null)t0=n;var x=Math.min(1,(n-t0)/1100);cur=from+(to-from)*ease(x);draw(v,cur);if(x<1)raf=requestAnimationFrame(f)})}
 bt.forEach(function(b,i){b.addEventListener('click',function(){set(b.dataset.k)});b.addEventListener('keydown',function(e){if(/^Arrow(Left|Right|Up|Down)$/.test(e.key)){e.preventDefault();var n=bt[(i+1)%bt.length];n.focus();set(n.dataset.k)}})});
 v.style.cursor='pointer';v.addEventListener('click',function(){set(el.dataset.s==='other'?'more':'other')});
 set('more',true)});
var tr=document.querySelector('.y-tr'),hr=document.querySelector('.y-hero');
if(tr){if(RM)hr.classList.add('in');else{draw(tr,1);setTimeout(function(){hr.classList.add('in');var t0=null;requestAnimationFrame(function f(n){if(t0===null)t0=n;var x=Math.min(1,(n-t0)/1500);draw(tr,1-ease(x));if(x<1)requestAnimationFrame(f)})},450)}}
else if(hr)setTimeout(function(){hr.classList.add('in')},RM?0:350);
var fz=document.querySelector('.z-fold'),wk=document.querySelector('.z-wk'),tick=0;
function onS(){tick=0;var H=innerHeight;
 if(fz){var v=fz.querySelector('svg'),b=fz.parentNode.getBoundingClientRect(),f=fz.getBoundingClientRect(),mid=f.top+f.height/2,x=RM?.5:Math.max(0,Math.min(1,(H*.86-mid)/(H*.5)));x=ease(x);draw(v,1-x);fz.style.setProperty('--x',x);v.querySelectorAll('polygon')[2].style.fill=x>.4?'var(--cob)':'var(--per)'}
 if(wk){var L=[].slice.call(wk.querySelectorAll('li')),n=0,m=wk.querySelector('svg'),c=['var(--saf)','var(--cob)','var(--per)','var(--ros)'];
  L.forEach(function(l){if(RM||l.getBoundingClientRect().top<H*.62)n++});[].forEach.call(m.querySelectorAll('polygon'),function(q,i){q.style.fill=i<n?c[i]:'#E3D9C8'});
  if(RM)draw(m,0);else{var e=L[4].getBoundingClientRect().top,y=Math.max(0,Math.min(1,(H*.62-e)/(H*.3)));draw(m,1-ease(y))}}}
if(fz||wk){addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(onS)},{passive:true});addEventListener('resize',onS);onS()}
})();

document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('sup a');if(a){var d=document.querySelector('#sources details');if(d)d.open=true}},true);

(function(){var m=/[?&]topic=(your-other|on-demand)/.exec(location.search),l=document.querySelector('.ct2-h .lede');if(m&&l)l.textContent=m[1]=='your-other'?'Tell us about your business and what you’d want your Other to work on first.':'Tell us what your team is working on and where you’d like more strategic help.'})();
