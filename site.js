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
/* How We Work: four territories around Your Other. Opening one makes room for it, so the centre moves and changes shape.
   Each shape is twelve numbers: where the cuts meet the top, left, bottom and right edges, then the four corners of the centre. */
$$('.fw').forEach(function(w){var g=$('.fg',w);if(!g)return;var pl=$$('polygon',g),ty=$$('.ty',g),yo=$('.yo',g),bt=ty.map(function(t){return $('button',t)}),narrow=matchMedia('(max-width:860px)');
 var logo=[43,50,57,50,72,25.5,72,25.5,72,25.5,72,25.5],
 wide={r:[43,52,57,50,56,20,31,42,49,79,77,45],s:[[59,69,66,48,65,20,42,60,58,92,87,55],[49,30,67,42,61,7,41,34,63,70,87,38],[30,50,43,71,41,33,16,46,36,86,64,64],[36,46,36,30,40,10,14,36,33,70,62,39]]},
 tall={r:[43,46,53,52,54,20,5,47,46,80,95,51],s:[[49,51,54,55,56,23,8,51,48,82,96,55],[42,41,55,49,51,17,4,43,49,76,94,47],[39,48,54,58,50,23,4,50,48,82,93,56],[42,44,54,46,52,17,4,44,48,75,94,47]]};
 var cur=logo.slice(),from,to,t0=0,dur=0,raf=0,sel=-1,open=false,sway=0;
 function set(){return narrow.matches?tall:wide}
 function goal(){var S=set(),q=(sel<0?S.r:S.s[sel]).slice(),k=sel<0&&!RM?sway:0;[2.2,1.2,-1.6,2,1.8,-1.4,-2,1.6].forEach(function(d,i){q[4+i]+=d*k});q[0]+=3*k;q[2]-=3*k;return q}
 function put(q){var A=q[0]+',0',B='0,'+q[1],C=q[2]+',100',D='100,'+q[3],a=q[4]+','+q[5],b=q[6]+','+q[7],c=q[8]+','+q[9],d=q[10]+','+q[11];
  [['0,0',A,a,b,B],[B,b,c,C,'0,100'],[A,'100,0',D,d,a],[D,'100,100',C,c,d]].forEach(function(p,i){pl[i].setAttribute('points',p.join(' '))});
  var X=0,Y=0,S=0;for(var i=0;i<4;i++){var m=4+2*i,n=4+2*((i+1)%4),z=q[m]*q[n+1]-q[n]*q[m+1];S+=z;X+=(q[m]+q[n])*z;Y+=(q[m+1]+q[n+1])*z}if(Math.abs(S)>1){yo.style.left=X/(3*S)+'%';yo.style.top=Y/(3*S)+'%'}}
 function frame(n){var x=dur?Math.min(1,(n-t0)/dur):1,e=1-Math.pow(1-x,3.2);cur=from.map(function(v,i){return v+(to[i]-v)*e});put(cur);raf=x<1?requestAnimationFrame(frame):0}
 function move(ms){from=cur.slice();to=goal();dur=RM?0:ms;t0=performance.now();if(!raf)raf=requestAnimationFrame(frame)}
 function pick(i){if(i===sel||!open)return;sel=i;ty.forEach(function(t,k){t.classList.toggle('opn',k===i);bt[k].setAttribute('aria-expanded',k===i)});move(750)}
 function under(e){var r=g.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(y>100)return -1;
  for(var i=0;i<4;i++){var P=pl[i].getAttribute('points').split(' ').map(function(s){return s.split(',').map(Number)}),In=false;for(var m=0,n=P.length-1;m<P.length;n=m++)if((P[m][1]>y)!==(P[n][1]>y)&&x<(P[n][0]-P[m][0])*(y-P[m][1])/(P[n][1]-P[m][1])+P[m][0])In=!In;if(In)return i}return -1}
 var out=0,key=false;
 g.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||narrow.matches)return;clearTimeout(out);var i=under(e);if(i>=0)pick(i)});
 g.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&!narrow.matches)out=setTimeout(function(){pick(-1)},250)});
 g.addEventListener('pointerdown',function(e){key=e.pointerType});
 g.addEventListener('click',function(e){var b=e.target.closest('button'),i=e.detail===0&&b?bt.indexOf(b):under(e);if(i<0)return;if(narrow.matches)pick(i);else if(e.detail===0||key!=='mouse')pick(i===sel?-1:i)});
 g.addEventListener('keydown',function(e){if(e.key==='Escape'&&!narrow.matches)pick(-1)});
 function fit(){if(narrow.matches){var h=0;$$('.tx p',g).forEach(function(p){p.style.minHeight=0;h=Math.max(h,p.offsetHeight);p.style.minHeight=''});w.style.setProperty('--ph',h+'px')}}
 function begin(){open=true;w.classList.remove('shut');if(narrow.matches){pick(0);move(1500)}else move(1500)}
 function size(){fit();if(!open)return;if(narrow.matches&&sel<0)pick(0);from=cur=goal();to=from;dur=0;put(cur)}
 fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
 if(RM||!('IntersectionObserver'in window)){begin()}else{w.classList.add('shut');put(cur);new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();setTimeout(begin,350)}},{threshold:.45}).observe(g)}
 var iw=innerWidth;addEventListener('resize',function(){if(innerWidth!==iw){iw=innerWidth;size()}});
 if(!RM)addEventListener('scroll',function(){if(!open||sel>=0)return;var r=g.getBoundingClientRect();sway=Math.max(-1,Math.min(1,(innerHeight/2-r.top-r.height/2)/(innerHeight/2)));if(!(raf&&dur>900))move(500)},{passive:true})});
/* the homepage: ten years of advantage contracts to one */
$$('.last').forEach(function(v){if(RM||!('IntersectionObserver'in window))return;v.classList.add('wait');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();setTimeout(function(){v.classList.remove('wait')},500)}},{threshold:.75}).observe(v)});
/* good company leans in; the platform is uncovered */
$$('.huddle').forEach(function(v){if(RM||!('IntersectionObserver'in window))return;v.classList.add('wait');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();setTimeout(function(){v.classList.remove('wait')},250)}},{threshold:.3}).observe(v.classList.contains('huddle')?v:v.parentNode)});
/* More and Other: the square re-forms as the triangle, then says what it is made of */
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

/* copy that sits side by side is set to one width and the same number of lines */
(function(){var G='.pair.level,.both2,.facts ul,.moves,.fates ul,.cards,.covers,.askg,.eco,.tell .c2,.five ul,.bands',wide=matchMedia('(min-width:861px)');
 var lines=function(e){return Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight))};
 function tidy(){document.querySelectorAll('.sm main p,main.sm p').forEach(function(p){p.classList.remove('bal');var q=document.createRange();q.selectNodeContents(p);var R=[].slice.call(q.getClientRects());if(!R.length)return;var b=Math.max.apply(0,R.map(function(x){return x.bottom})),l=R.filter(function(x){return x.bottom>b-6}),t=R.some(function(x){return x.bottom<b-10});if(!t||!wide.matches&&p.closest('[data-page=contact],[data-page=how-we-work] .tell'))return;var w=Math.max.apply(0,l.map(function(x){return x.right}))-Math.min.apply(0,l.map(function(x){return x.left}));if(w<q.getBoundingClientRect().width*.45)p.classList.add('bal')})}
 function even(){document.querySelectorAll(G).forEach(function(g){var rows={},st=g.matches('.five ul,.bands');
  [].forEach.call(g.children,function(c){var P=c.matches('p')?[c]:[].slice.call(c.querySelectorAll('p')).filter(function(p){return !p.matches('.small,.q,.note,.nm,.sub')});
   P.forEach(function(p){p.style.maxWidth=''});P.forEach(function(p,i){var k=(st?'':Math.round(c.getBoundingClientRect().top/40))+'.'+i;(rows[k]=rows[k]||[]).push(p)})});
  if(!wide.matches)return;
  Object.keys(rows).forEach(function(k){if(rows[k].some(function(p){return p.classList.contains('bal')}))rows[k].forEach(function(p){p.classList.add('bal')})});
  Object.keys(rows).forEach(function(k){var R=rows[k];if(R.length<2)return;var w0=Math.min.apply(0,R.map(function(p){return p.getBoundingClientRect().width})),same=function(){var n=R.map(lines);return n.every(function(x){return x===n[0]})};
   var set=function(w){R.forEach(function(p){p.style.maxWidth=w?w+'px':''})};
   if(same())return;for(var f=1;f>=.66;f-=.02){set(Math.floor(w0*f));if(same())return}set(0)})})}
 var t;(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go);function go(){tidy();even()}addEventListener('resize',function(){clearTimeout(t);t=setTimeout(go,120)})})();

/* contact: each reason is one of the four pieces; the one you choose steps out of the shape */
(function(){var w=document.querySelector('#why'),v=document.querySelector('.ans');if(!w||!v)return;var R=[].slice.call(w.querySelectorAll('input')),P=[].slice.call(v.querySelectorAll('polygon')),L=[].slice.call(w.querySelectorAll('label')),m=document.querySelector('#f-msg');
 var C=P.map(function(p){var b=p.getBBox();return[b.x+b.width/2,b.y+b.height/2]}),b=v.getBBox(),X=b.x+b.width/2,Y=b.y+b.height*.6;
 function show(h){var c=R.findIndex(function(r){return r.checked}),n=h>=0?h:c;v.classList.toggle('on',n>=0);P.forEach(function(p,i){var on=i===n,dx=C[i][0]-X,dy=C[i][1]-Y,d=Math.hypot(dx,dy)||1;p.classList.toggle('me',on);p.style.transform=on?'translate('+(dx/d*.07).toFixed(3)+'px,'+(dy/d*.07).toFixed(3)+'px)':''})}
 w.addEventListener('change',function(){show(-1)});L.forEach(function(l,i){l.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')show(i)});l.addEventListener('pointerleave',function(){show(-1)})});
 P.forEach(function(p,i){p.addEventListener('click',function(){R[i].checked=true;R[i].dispatchEvent(new Event('change',{bubbles:true}))});p.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')show(i)});p.addEventListener('pointerleave',function(){show(-1)})});
 w.form.addEventListener('reset',function(){setTimeout(show,0,-1)});addEventListener('pageshow',function(){show(-1)});show(-1);
 if(m){var fit=function(){m.style.height='auto';m.style.height=m.scrollHeight+2+'px'};m.addEventListener('input',fit)}
})();
