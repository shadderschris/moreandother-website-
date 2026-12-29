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
var fz=document.querySelector('.z-fold'),wk=document.querySelector('.z-wk'),H=innerHeight,W=innerWidth,raf2=0,last=0,cl=function(v){return Math.max(0,Math.min(1,v))};
var fs=fz&&fz.querySelector('svg'),fp=fs&&fs.querySelectorAll('polygon')[2],fT=0,fC=null,fO=null;
var ws=wk&&wk.querySelector('svg'),L=wk?[].slice.call(wk.querySelectorAll('li')):[],wT=0,wC=null,wc=['var(--saf)','var(--cob)','var(--per)','var(--ros)'];
function aim(){
 if(fz){var b=fz.parentNode.getBoundingClientRect(),mid=W>860?b.bottom-W*.04-fz.offsetHeight/2:b.top+b.height/2;fT=RM?.5:ease(cl((H*.9-mid)/(H*.6)))}
 if(wk){var n=0;L.forEach(function(l){if(RM||l.getBoundingClientRect().top<H*.62)n++});[].forEach.call(ws.querySelectorAll('polygon'),function(q,i){q.style.fill=i<n?wc[i]:'#E3D9C8'});wT=RM?1:ease(cl((H*.62-L[L.length-1].getBoundingClientRect().top)/(H*.3)))}}
function paint(){
 if(fz){draw(fs,1-fC);fz.style.setProperty('--x',fC.toFixed(4));var r=fp.getBoundingClientRect(),q=fz.parentNode.querySelector('.g-per').getBoundingClientRect(),e=W>860?r.left+r.width/2-q.left:r.top+r.height/2-q.top,o=fO===null?e>0:fO?e>-12:e>12;if(o!==fO){fO=o;fp.style.fill=o?'var(--cob)':'var(--per)'}}
 if(wk)draw(ws,1-wC)}
function glide(n){var k=1-Math.exp(-Math.min(64,Math.max(1,n-last))/170);last=n;fC+=(fT-fC)*k;wC+=(wT-wC)*k;var on=Math.abs(fT-fC)+Math.abs(wT-wC)>.0008;if(!on){fC=fT;wC=wT}paint();raf2=on?requestAnimationFrame(glide):0}
function onS(){aim();if(!raf2&&(fC!==fT||wC!==wT)){last=performance.now();raf2=requestAnimationFrame(glide)}}
if(fz||wk){aim();fC=fT;wC=wT;paint();addEventListener('scroll',onS,{passive:true});addEventListener('resize',function(){if(innerWidth!==W||Math.abs(innerHeight-H)>160){W=innerWidth;H=innerHeight}onS()})}
})();

document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('sup a');if(a){var d=document.querySelector('#sources details');if(d)d.open=true}},true);

(function(){var m=/[?&]topic=(your-other|on-demand|brand-value-assessment)/.exec(location.search),l=document.querySelector('.ct2-h .lede');if(m&&l)l.textContent=m[1]=='your-other'?'Tell us about your business, your priorities and where you’d like to go next.':m[1][0]=='b'?'Tell us what your results made you think about. Your figures stay in your browser, so paste them in if you’d like us to see them.':'Tell us what your team is working on and where you’d like more strategic help.'})();

/* Side-by-side panels: matching text wraps to the same number of lines left and right */
(function(){
var P='.v-two,.q-mo,.u-two2,.v-pair,.z-mo',C='.v-both .wrap>div,.q-os .wrap>div';
if(!document.querySelector(P+','+C))return;
function lines(e){var r=document.createRange(),n=0,t=-99;r.selectNodeContents(e);[].slice.call(r.getClientRects()).filter(function(q){return q.width>2}).sort(function(a,b){return a.top-b.top}).forEach(function(q){if(q.top-t>8){n++;t=q.top}});return n}
function width(e){var r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect().width}
function match(a,b){var x=lines(a),y=lines(b);if(x===y)return;var s=x<y?a:b,n=Math.max(x,y),w=width(s),k;
 for(k=w;k>=w*.6;k-=4){s.style.setProperty('max-width',k+'px','important');if(lines(s)>=n)break}
 if(k<w*.6||lines(s)>n)s.style.removeProperty('max-width')}
function run(){var done=[];
 [].forEach.call(document.querySelectorAll(P+','+C),function(c){var k=[].slice.call(c.children,0,2);if(k.length<2)return;
  var rows=k.map(function(x){return c.matches(C)?[x]:[].slice.call(x.querySelectorAll('h2,h3,p'))});
  rows[0].concat(rows[1]).forEach(function(e){e.style.removeProperty('max-width')});
  if(Math.abs(k[0].getBoundingClientRect().top-k[1].getBoundingClientRect().top)>5)return;
  rows[0].forEach(function(e,i){if(rows[1][i])done.push([e,rows[1][i]])})});
 done.forEach(function(p){match(p[0],p[1])})}
var t,w=0;function go(){if(innerWidth===w)return;w=innerWidth;run()}
run();w=innerWidth;if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run);
addEventListener('resize',function(){clearTimeout(t);t=setTimeout(go,120)});
})();
