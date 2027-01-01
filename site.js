/* More & Other: the four pieces and the movement on the page */
(function(){'use strict';
document.documentElement.classList.add('mojs');
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var h=Math.sqrt(3)/2,s=Math.pow(3,.25)/2,A=[0,0],B=[1,0],C=[.5,h],D=[.25,h/2],E=[.75,h/2],fx=.75-Math.sqrt(s*s-(h/2)*(h/2)),F=[fx,0],G=[fx+.5,0];
function foot(P,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,t=(P[0]-a[0])*ux+(P[1]-a[1])*uy;return[a[0]+t*ux,a[1]+t*uy]}
var M=foot(D,E,F),N=foot(G,E,F),P=[[A,F,M,D],[D,M,E,C],[F,G,N],[G,B,E,N]],PHI=-Math.atan2(.433,.495);
function rot(p,c,a){var co=Math.cos(a),si=Math.sin(a),x=p[0]-c[0],y=p[1]-c[1];return[c[0]+co*x-si*y,c[1]+si*x+co*y]}
function cen(ps){var a=0,X=0,Y=0;ps.forEach(function(Q){Q.forEach(function(p,i){var q=Q[(i+1)%Q.length],c=p[0]*q[1]-q[0]*p[1];a+=c;X+=(p[0]+q[0])*c;Y+=(p[1]+q[1])*c})});return[X/(3*a),Y/(3*a)]}
function state(t){var a=Math.PI*t,q1=P[0].map(function(p){return rot(p,D,-a)}),q4=P[3].map(function(p){return rot(p,E,a)}),G2=rot(G,E,a),q3=P[2].map(function(p){return rot(rot(p,E,a),G2,a)}),ps=[q1,P[1],q3,q4],c=cen(ps),f=PHI*t;return ps.map(function(Q){return Q.map(function(p){var r=rot(p,c,f);return[r[0]-c[0],-(r[1]-c[1])]})})}
function draw(v,t){var st=state(t);$$('polygon',v).forEach(function(p,i){p.setAttribute('points',st[i].map(function(q){return q[0].toFixed(4)+','+q[1].toFixed(4)}).join(' '))})}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function cl(v){return Math.max(0,Math.min(1,v))}
/* page openings: the pieces fold into place once */
$$('.hero.anim').forEach(function(H){var v=$('.pcs',H),a=+v.dataset.from,b=+v.dataset.to;
 if(RM){H.classList.add('in');return}
 draw(v,a);setTimeout(function(){H.classList.add('in');var t0=null;requestAnimationFrame(function f(n){if(t0===null)t0=n;var x=Math.min(1,(n-t0)/1500);draw(v,a+(b-a)*ease(x));if(x<1)requestAnimationFrame(f)})},350)});
/* What We Do: the field narrows to the few possibilities worth pursuing */
var K=$('.keep');if(K){if(RM||!('IntersectionObserver'in window))K.classList.add('lit');else new IntersectionObserver(function(e,o){if(e[0].isIntersecting){setTimeout(function(){K.classList.add('lit')},500);o.disconnect()}},{threshold:.6}).observe($('.field',K))}
/* a row of identical marks: one takes colour and becomes something else, moving the others along */
$$('.same:not(.three)').forEach(function(v){if(RM||!('IntersectionObserver'in window))return;var g=$$('g',v),k=1/s,D=['#34314F','#2B2842','#3C3959','#312E4A'],od=$('.odd',v);$$('polygon',od).forEach(function(p,i){p.style.setProperty('--dim',D[i])});
 function lay(t){var x=0;g.forEach(function(e){var w=1;if(e===od){var st=state(t),X=[],Y=[];st.forEach(function(Q){Q.forEach(function(p){X.push(p[0]);Y.push(p[1])})});var a=Math.min.apply(0,X),b=Math.max.apply(0,Y);var q=Math.min(k,1.34/(b-Math.min.apply(0,Y)));w=(Math.max.apply(0,X)-a)*q;$$('polygon',e).forEach(function(p,i){p.setAttribute('points',st[i].map(function(c){return((c[0]-a)*q).toFixed(4)+','+(1.34+(c[1]-b)*q).toFixed(4)}).join(' '))})}e.setAttribute('transform','translate('+x.toFixed(4)+' 0)');x+=w+.2})}
 v.classList.add('wait');lay(1);new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();setTimeout(function(){v.classList.remove('wait');setTimeout(function(){var t0=null;requestAnimationFrame(function f(n){if(t0===null)t0=n;var x=Math.min(1,(n-t0)/1700);lay(1-ease(x));if(x<1)requestAnimationFrame(f)})},650)},350)},{threshold:.9}).observe(v)});
/* More and Other fold between square and triangle; How We Work comes together step by step */
/* the software example: the square re-forms as the triangle, then says what it is made of */
$$('.refold').forEach(function(v){if(RM||!('IntersectionObserver'in window))return;function at(t){var st=state(t);$$('polygon',v).forEach(function(p,i){p.setAttribute('points',st[i].map(function(q){return(q[0]*1000).toFixed(1)+','+(q[1]*1000).toFixed(1)}).join(' '))})}
 v.classList.add('wait');at(1);new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();setTimeout(function(){var t0=null;requestAnimationFrame(function f(n){if(t0===null)t0=n;var x=Math.min(1,(n-t0)/1700);at(1-ease(x));if(x<1)requestAnimationFrame(f);else v.classList.remove('wait')})},500)},{threshold:.7}).observe(v)});
var fz=$('.mo .fold'),fs=fz&&$('svg',fz),fp=fs&&$$('polygon',fs)[2],wk=$('.walk'),ws=wk&&$('.pcs',wk),L=wk?$$('.steps li',wk):[],wc=['var(--saf)','var(--cob)','var(--per)','var(--ros)'],H=innerHeight,W=innerWidth,fT=.5,fC=.5,wT=0,wC=0,raf=0,last=0;
function aim(){
 if(fz){var b=fz.parentNode.getBoundingClientRect(),mid=W>860?b.bottom-W*.03-fz.offsetHeight/2:b.top+b.height/2;fT=RM?.5:ease(cl((H*.9-mid)/(H*.6)))}
 if(wk){var n=0;L.forEach(function(l){if(RM||l.getBoundingClientRect().top<H*.62)n++});$$('polygon',ws).forEach(function(q,i){q.style.fill=i<n?wc[i]:'#E3D9C8'});wT=RM?1:ease(cl((H*.62-L[L.length-1].getBoundingClientRect().top)/(H*.3)))}}
function paint(){
 if(fz){draw(fs,1-fC);fz.style.setProperty('--x',fC.toFixed(4));var r=fp.getBoundingClientRect(),q=$('.g-per',fz.parentNode).getBoundingClientRect(),e=W>860?r.left+r.width/2-q.left:r.top+r.height/2-q.top;fp.style.fill=e>0?'var(--cob)':'var(--per)'}
 if(wk)draw(ws,1-wC)}
function glide(n){var k=1-Math.exp(-Math.min(64,Math.max(1,n-last))/170);last=n;fC+=(fT-fC)*k;wC+=(wT-wC)*k;var on=Math.abs(fT-fC)+Math.abs(wT-wC)>.0008;if(!on){fC=fT;wC=wT}paint();raf=on?requestAnimationFrame(glide):0}
function onS(){aim();if(!raf&&(fC!==fT||wC!==wT)){last=performance.now();raf=requestAnimationFrame(glide)}}
if(fz||wk){aim();fC=fT;wC=wT;paint();addEventListener('scroll',onS,{passive:true});addEventListener('resize',function(){if(innerWidth!==W||Math.abs(innerHeight-H)>160){W=innerWidth;H=innerHeight}onS()})}
})();
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('sup a');if(a){var d=document.querySelector('#sources details');if(d)d.open=true}},true);

document.querySelectorAll('main .acts a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=document.getElementById(a.getAttribute('href').slice(1));if(!t||matchMedia('(prefers-reduced-motion:reduce)').matches||e.metaKey||e.ctrlKey)return;e.preventDefault();history.pushState(null,'',a.getAttribute('href'));t.scrollIntoView({behavior:'smooth',block:'start'});var h=t.querySelector('h2');if(h){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}})});
