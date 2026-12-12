{
const D=window.MO, C=D.C, M=D.M;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease=t=>1-Math.pow(1-t,4), e3=t=>1-Math.pow(1-t,3), eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, cl=t=>Math.max(0,Math.min(1,t));
const back=t=>{const c=1.25;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const seg=(p,a,b)=>cl((p-a)/(b-a));
const nb=s=>String(s).replace(/ ([^ ]+)$/,'\u00a0$1');
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const TH=(a,b)=>D.TH[a+'+'+b]||D.TH[b+'+'+a];
const DARK=new Set(['cobalt','green']); const darkHex=h=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return .2126*r+.7152*g+.0722*b<120};
let uid=0;
function buildM(svg,pad){
  const id='mc'+(uid++); pad=pad||[0,0,0,0];
  svg.setAttribute('viewBox',`${-pad[3]} ${-pad[0]} ${M.W+pad[1]+pad[3]} ${1000+pad[0]+pad[2]}`);
  svg.insertAdjacentHTML('afterbegin',`<defs><clipPath id="${id}"><path class="cl" d="${M.Lc}"/></clipPath></defs><g><path class="hl" d="${M.L}"/><path class="hr" d="${M.R}"/><g clip-path="url(#${id})"><path class="ho" d="${M.R}"/></g></g>`);
  const q=s=>svg.querySelector(s);
  return {svg,l:q('.hl'),c:q('.cl'),r:q('.hr'),o:q('.ho'),
    set(dl,dr){const a=`translate(${dl.toFixed(1)} 0)`,b=`translate(${dr.toFixed(1)} 0)`;this.l.setAttribute('transform',a);this.c.setAttribute('transform',a);this.r.setAttribute('transform',b);this.o.setAttribute('transform',b)},
    ink(a,b){this.l.setAttribute('fill',C[a]);this.r.setAttribute('fill',C[b]);this.o.setAttribute('fill',TH(a,b))}};
}
/* the meet, with a beat you can watch: part, hold apart, change, come back and settle */
function meeter(m,onSwap,T){T=T||{out:.9,hold:.35,back:1.5};
  return {rl:0,rr:0,busy:false,
    start(now,from,to,payload){if(this.busy)return false;Object.assign(this,{t0:now,to,p:payload,sw:false,busy:true,kl:from[0]!==to[0],kr:from[1]!==to[1]});
      if(RM){m.ink(...to);onSwap&&onSwap(payload);this.busy=false}return true},
    step(now){if(!this.busy)return;const t=(now-this.t0)/1000, far=M.W*1.15, near=M.W*0.14, dl=this.kl?far:near, dr=this.kr?far:near;let e;
      if(t<T.out)e=eio(t/T.out);else if(t<T.out+T.hold){e=1;if(!this.sw){this.sw=true;m.ink(...this.to);onSwap&&onSwap(this.p)}}
      else e=1-back(cl((t-T.out-T.hold)/T.back));
      this.rl=-e*dl;this.rr=e*dr;if(t>=T.out+T.hold+T.back){this.rl=this.rr=0;this.busy=false}}};
}
/* headlines rise word by word */
function splitWords(el){let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const parts=c.textContent.split(/([ \t\n\r\f]+)/),f=document.createDocumentFragment();
  parts.forEach(p=>{if(!p)return;if(/^[ \t\n\r\f]+$/.test(p)){f.appendChild(document.createTextNode(p));return}const w=document.createElement('span');w.className='wr';const x=document.createElement('span');x.className='wi';x.textContent=p;x.style.transitionDelay=Math.min(i++*80,1100)+'ms';w.appendChild(x);f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1&&!c.classList.contains('wr'))walk(c)})};walk(el);el.classList.add('sw')}
const heads=$$('h1,.h2.sp');
heads.forEach(splitWords);
const reveal=()=>{if(RM){heads.forEach(h=>h.classList.add('in'));return}const first=$('h1');setTimeout(()=>first&&first.classList.add('in'),200);
  const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');sio.unobserve(e.target)}}),{threshold:.35});
  heads.filter(h=>h!==first).forEach(h=>sio.observe(h))};
/* nav */
const nav=$('#nav'), grounds=$$('[data-g]').filter(e=>e!==nav);
function navGround(){const y=nav.offsetHeight*0.6;let g=grounds[0]?grounds[0].dataset.g:'cob';for(const s of grounds){const r=s.getBoundingClientRect();if(r.top<=y&&r.bottom>y)g=s.dataset.g}nav.dataset.g=g;nav.classList.toggle('scrolled',scrollY>20)}
const menu=$('#menu');
menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu'};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))menu.click()});
/* page changes: pink and yellow meet in the middle, the overlap turns orange, and they part on the next page */
const pt=$('.pt'), root=document.documentElement;
const entering=root.classList.contains('ptin');try{sessionStorage.removeItem('mo-pt')}catch(e){}
if(entering){/* the page starts behind the closed panels (set in the head, so nothing flashes), then they part */
  const open=()=>{root.classList.remove('ptin');pt.classList.add('opening');setTimeout(()=>pt.classList.remove('opening'),900);setTimeout(reveal,380)};
  (document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,400))]):Promise.resolve()).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(open,180))))}
else reveal();
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||RM||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;
  const h=a.getAttribute('href');if(!/^([\w-]+\.html|\/[\w\/-]*)(#[\w-]+)?$/.test(h)||!getConsent().pref)return;const hp=h.split('#')[0];const here=hp.startsWith('/')?location.pathname:(location.pathname.split('/').pop()||'index.html');if(hp===here)return;
  e.preventDefault();let ok=true;try{sessionStorage.setItem('mo-pt','1')}catch(x){ok=false}if(!ok){location.href=h;return}nav.classList.remove('open');menu.textContent='Menu';menu.setAttribute('aria-expanded','false');pt.classList.add('shut');setTimeout(()=>{location.href=h},950)});
addEventListener('pageshow',e=>{if(e.persisted){pt.classList.remove('shut');root.classList.remove('ptin')}});
/* edges: each ground hangs a V into the next and draws it back slowly as the new section arrives */
const BG={org:'var(--org)',cob:'var(--cob)',crm:'var(--crm)',white:'#fff',ink:'var(--ink)',pnk:'var(--pnk)',yel:'var(--yel)'};
const seq=grounds.filter(e=>e.matches('header,section,footer'));const edges=[];
for(let i=1;i<seq.length;i++){const p=seq[i-1].dataset.g,c=seq[i].dataset.g;if((p===c&&!seq[i].dataset.ep)||seq[i-1].contains(seq[i]))continue;
  const d=document.createElement('div');d.className='edge';d.setAttribute('aria-hidden','true');d.style.setProperty('--ep',seq[i].dataset.ep||BG[p]);seq[i].prepend(d);edges.push([seq[i],d])}
function edgeFrame(vh){const hmax=Math.min(innerWidth*0.26,260);
  edges.forEach(([s,d])=>{const r=s.getBoundingClientRect();if(r.top>vh){d.style.setProperty('--eh',hmax+'px');return}if(r.top<-hmax){d.style.setProperty('--eh','0px');return}
    d.style.setProperty('--eh',((1-e3(cl((vh-r.top)/(vh*0.95))))*hmax).toFixed(1)+'px')})}
/* reveals */
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.2});
$$('.rv,.io').forEach(el=>RM?el.classList.add('in'):rv.observe(el));
const frames=[navGround];
/* pinned set pieces: the stage holds still while the scroll drives it */
function pin(el,fn){if(!el)return;if(RM||el.hasAttribute('data-still')){fn(1,true);addEventListener('resize',()=>fn(1,true));return}const en=el.dataset.enter;
  frames.push(vh=>{const r=el.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;const H=el.offsetHeight;
    /* enter mode: the piece starts as the section arrives, so the screen is never empty when it settles */
    fn(en?cl((vh*0.9-r.top)/(vh*0.9+(H-vh)*0.75)):cl(-r.top/Math.max(1,H-vh)),false)})}

/* ---------- home: the combination machine ---------- */
const mach=$('#machine');
if(mach){
  /* keep the M clear of the headline, copy and buttons: if its resting box would reach them, it gets narrower from the left */
  const fitM=()=>{mach.style.width='';if(getComputedStyle(mach).position!=='absolute')return;const g=40,sv=$('#heroM').getBoundingClientRect();
    const ts=[...document.querySelectorAll('.hero h1,.hero .lede,.hero .ctas a')].map(e=>e.getBoundingClientRect()).filter(t=>t.bottom+g>sv.top);
    if(!ts.length)return;const tr=Math.max(...ts.map(t=>t.right))+g;if(sv.left<tr){mach.style.width=Math.max(200,sv.right-tr)+'px'}};
  fitM();addEventListener('resize',fitM);if(document.fonts)document.fonts.ready.then(fitM);
  const hero=$('.hero'), m=buildM($('#heroM')), CB=D.COMBOS, cmb={classList:{add(){},remove(){}},setAttribute(){}};
  let i=0, playing=!RM, vis=true, loop=false, last=0, formed=RM;
  const pairOf=k=>CB[k][3], D0=M.W*0.55, HS={fl:RM?0:-D0,fr:RM?0:D0,px:0,tx:0};
  m.ink(...pairOf(0));
    function show(k){}
  show(0);
  const MT=meeter(m,k=>{i=k;show(k);setTimeout(()=>cmb.classList.remove('out'),250)});
  function next(user){const now=performance.now();if(!formed||MT.busy)return;const n=(i+1)%CB.length;cmb.setAttribute('aria-live',user?'polite':'off');if(!RM)cmb.classList.add('out');MT.start(now,pairOf(i),pairOf(n),n);last=now;kick()}
  const T0=performance.now()+(entering?900:350);
  if(!RM){m.l.style.opacity=0;m.r.style.opacity=0;cmb.classList.add('out')}
  function formation(now){const a=Math.max(0,now-T0);m.l.style.opacity=cl(a/350);m.r.style.opacity=cl((a-260)/350);
    const tl=1-back(cl(a/1500)), tr=1-back(cl((a-260)/1500));HS.fl=-D0*tl;HS.fr=D0*tr;
    if(a>1300)cmb.classList.remove('out');if(a>1800){HS.fl=HS.fr=0;formed=true;last=now}}
  function apply(now){const hh=hero.offsetHeight, sp=cl(scrollY/(hh*0.9)), sx=RM?0:eio(sp)*M.W*0.35;HS.px+=(HS.tx-HS.px)*0.06;
    const br=(RM||!playing||!formed)?0:(1-Math.cos(now/1000*2*Math.PI/7))/2*M.W*0.01, p=HS.px*26;let L=HS.fl-p-sx-br+MT.rl,R=HS.fr+p+sx+br+MT.rr;if(L<0){R-=L;L=0}m.set(L,R)}
  function tick(now){if(!formed)formation(now);MT.step(now);
    if(formed&&playing&&!MT.busy&&now-last>5200&&scrollY<hero.offsetHeight*0.6&&document.visibilityState==='visible')next(false);
    apply(now);if(vis||MT.busy||!formed)requestAnimationFrame(tick);else loop=false}
  function kick(){if(!loop&&!RM){loop=true;requestAnimationFrame(tick)}}
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)kick()}).observe(hero);
  kick(); if(RM)apply(0);
  hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();HS.tx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2))});
  hero.addEventListener('pointerleave',()=>{HS.tx=0});
  $('#heroM').onclick=()=>next(true);
  frames.push(RM?()=>apply(0):kick);
}
/* ---------- the M as the two diagonals (home) ---------- */
const dsvg=$('#diagsvg');
if(dsvg){const dm=buildM(dsvg,[60,120,40,120]);dm.ink(...(dsvg.dataset.pair||'pink yellow').split(' '));
  const k=D.k, ang=Math.atan(k)*180/Math.PI, yl=520, xl=195+yl/k*0.98;
  dsvg.insertAdjacentHTML('beforeend',`<g><text class="tl" text-anchor="middle" dominant-baseline="central">Cost of intelligence</text><text class="tr" text-anchor="middle" dominant-baseline="central">Value of ingenuity</text></g>`);
  const tl=$('.tl',dsvg), tr=$('.tr',dsvg);
  frames.push(vh=>{const r=dsvg.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;
    const p=RM?0.5:cl((vh*0.95-r.top)/(vh*1.1)), sep=Math.sin(p*Math.PI)*M.W*0.2;
    dm.set(-sep,sep);tl.setAttribute('transform',`translate(${xl-sep} ${yl}) rotate(${ang})`);tr.setAttribute('transform',`translate(${M.W-xl+sep} ${yl}) rotate(${-ang})`)});
}
/* ---------- home and story: the name assembles while the stage holds ---------- */
pin($('#trioPin'),p=>{const t=$('#trio'),tM=$('.wd.m',t),tA=$('.wd.a',t),tO=$('.wd.o',t),q=$$('.q',t),W=innerWidth;
  const a=e3(seg(p,.04,.34)), b=e3(seg(p,.3,.6)), c=back(seg(p,.58,.86));
  tM.style.transform=`translate3d(${(-(1-a)*W).toFixed(1)}px,0,0)`;tO.style.transform=`translate3d(${((1-b)*W).toFixed(1)}px,0,0)`;
  tA.style.transform=`scale(${Math.max(0,c).toFixed(3)}) rotate(${((1-cl(c))*-30).toFixed(1)}deg)`;tA.style.opacity=cl(c*2).toFixed(2);
  [[q[0],seg(p,.18,.36)],[q[2],seg(p,.44,.62)],[q[1],seg(p,.72,.9)]].forEach(([el,v])=>{v=e3(v);el.style.opacity=v.toFixed(3);el.style.transform=`translate3d(0,${((1-v)*24).toFixed(1)}px,0)`})});
/* ---------- home: pick a challenge; two disciplines meet in the M and make a third colour ---------- */
const needs=$('#needs');
if(needs){const NE=D.OPPS, X=D.EXP, ans=$('#answer'), am=buildM($('#amM'),[30,30,30,30]), MT=meeter(am,k=>fill(k),{out:.7,hold:.3,back:1.3});let cur=-1,loop=false;
  const inks=k=>[X[NE[k][1]].ink,X[NE[k][2]].ink];
  am.ink('cobalt','pink');
  function fill(k){const [t,a,b,q,how]=NE[k],[ia,ib]=inks(k);
    $('#xa').textContent=X[a].short;$('#xb').textContent=X[b].short.toLowerCase();
    ans.style.setProperty('--ca',C[ia]);ans.style.setProperty('--cb',C[ib]);ans.style.setProperty('--ct',TH(ia,ib));
    $('#xq').innerHTML=nb(q);$('#xhow').innerHTML=nb(how);$('#xgo').href=(window.MO_CONTACT||'contact.html')+'?situation='+encodeURIComponent(t.replace(/&rsquo;/g,'\u2019'))+'#'+a;ans.classList.remove('out','idle')}
  let fullH=0;const idle=()=>{ans.classList.add('idle');if(innerWidth>860){const ch=$('#chips');ans.style.minHeight=Math.max(ch.offsetHeight,0)+'px'}};
  idle();
  const fit=()=>{ans.style.minHeight='';let h=0;NE.forEach((_,k)=>{fill(k);h=Math.max(h,ans.offsetHeight)});fullH=h;if(cur<0)idle();else{fill(cur);ans.style.minHeight=h+'px'}};
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fit);let ft;addEventListener('resize',()=>{clearTimeout(ft);ft=setTimeout(fit,150)});
  function tick(now){MT.step(now);am.set(MT.rl,MT.rr);if(MT.busy)requestAnimationFrame(tick);else loop=false}
  const place=bt=>{if(innerWidth<=860)bt.closest('li').after(ans);else if(ans.parentElement!==needs)needs.append(ans)};
  addEventListener('resize',()=>{if(cur>=0)place($$('#chips button')[cur])});
  $$('#chips button').forEach((bt,k)=>bt.onclick=()=>{if(k===cur){/* tapping the open situation closes it */$$('#chips button').forEach(x=>x.setAttribute('aria-pressed','false'));cur=-1;ans.style.minHeight='';if(ans.parentElement!==needs)needs.append(ans);idle();return}if(MT.busy)return;$$('#chips button').forEach(x=>x.setAttribute('aria-pressed',String(x===bt)));
    if(cur<0){cur=k;place(bt);am.ink(...inks(k));fill(k);if(fullH)ans.style.minHeight=fullH+'px';return}
    const from=inks(cur),to=inks(k);cur=k;place(bt);
    if(RM){am.ink(...to);fill(k);return}
    ans.classList.add('out');MT.start(performance.now(),from,to,k);if(!loop){loop=true;requestAnimationFrame(tick)}});
}
/* ---------- perspective: evidence and interpretation meet; the overlap is the hypothesis ---------- */
const hsvg=$('#hypSvg');
if(hsvg){const hm=buildM(hsvg,[20,20,20,20]);hm.ink('pink','yellow');
  frames.push(vh=>{const r=hsvg.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;
    const p=RM?1:e3(cl((vh*0.92-r.top)/(vh*0.7))), sep=(1-p)*M.W*0.32;hm.set(-sep,sep);
    $$('.hypM .hlb').forEach(el=>el.style.opacity=(el.classList.contains('o')?seg(p,.75,1):seg(p,.2,.6)).toFixed(2))});
}
/* ---------- home: founding story preview ---------- */
const meet=$('#meet');
if(meet){const pa=$('.pa',meet),pb=$('.pb',meet),ov=$('.ov',meet);
  frames.push(vh=>{const r=meet.getBoundingClientRect(),mob=innerWidth<=760;if(r.bottom<-200||r.top>vh+200)return;
    const e=e3(RM?1:cl((vh*0.95-r.top)/(vh*0.85)));
    if(!mob){const W=r.width,pw=W*0.56,shift=(1-e)*W*0.14;pa.style.transform=`translateX(${-shift}px)`;pb.style.transform=`translateX(${shift}px)`;
      const bL=W-pw+shift;Object.assign(ov.style,{left:bL+'px',width:Math.max(0,pw-shift-bL)+'px',right:'auto',top:'0',bottom:'0',height:''})}
    else{const shift=(1-e)*150;pa.style.transform='';pb.style.transform=`translateY(${shift}px)`;const top=pb.offsetTop+shift,bot=pa.offsetTop+pa.offsetHeight;
      Object.assign(ov.style,{left:'0',width:'auto',right:'0',top:top+'px',bottom:'auto',height:Math.max(0,bot-top)+'px'})}});
}
/* ---------- perspective: cost of intelligence falls, value of ingenuity rises, and they cross ---------- */
const cross=$('#crossPin');
if(cross){const svg=$('#crossSvg'),caps=$$('.xcap',cross);let geo=null,lastP=RM?1:0;
  function draw(){const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;const sw=Math.max(30,Math.min(W*0.1,H*0.16)),x0=sw*.8,x1=W-sw*.8,y0=sw*0.75,y1=H-sw*0.75;
    const L=Math.hypot(x1-x0,y1-y0), ang=Math.atan2(y1-y0,x1-x0)*180/Math.PI, fs=Math.max(13,Math.min(22,sw*0.36));
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    svg.innerHTML=`<line class="lc" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${C.pink}" stroke-width="${sw}" stroke-dasharray="${L}" stroke-dashoffset="${L}"/>
      <line class="lv" x1="${x0}" y1="${y1}" x2="${x1}" y2="${y0}" stroke="${C.yellow}" stroke-width="${sw}" stroke-dasharray="${L}" stroke-dashoffset="${L}" style="mix-blend-mode:multiply"/>
      <text class="tc" font-size="${fs}" transform="translate(${x0+sw*1.1} ${y0+sw*0.75}) rotate(${ang})" dominant-baseline="central">Cost of intelligence</text>
      <text class="tv" font-size="${fs}" text-anchor="end" transform="translate(${x1-sw*1.1} ${y0+sw*0.75}) rotate(${-ang})" dominant-baseline="central">Value of ingenuity</text>`;
    geo={L,lc:$('.lc',svg),lv:$('.lv',svg),tc:$('.tc',svg),tv:$('.tv',svg)};paint(lastP)}
  function paint(p){lastP=p;if(!geo)return;const a=eio(seg(p,.04,.36)),b=eio(seg(p,.38,.7));geo.lc.setAttribute('stroke-dashoffset',(geo.L*(1-a)).toFixed(1));geo.lv.setAttribute('stroke-dashoffset',(geo.L*(1-b)).toFixed(1));
    geo.tc.style.opacity=seg(p,.12,.24).toFixed(2);geo.tv.style.opacity=seg(p,.6,.7).toFixed(2);
    const k=p<.37?0:p<.74?1:2;caps.forEach((c,j)=>c.classList.toggle('on',RM||j===k))}
  const fitCaps=()=>{const box=$('.xcaps',cross);box.style.minHeight=Math.max(...caps.map(c=>c.offsetHeight))+'px'};fitCaps();addEventListener('resize',fitCaps);
  draw();new ResizeObserver(draw).observe(svg);
  pin(cross,p=>paint(p));
}
/* ---------- expertise: for each problem, two disciplines slide together ---------- */
const pairPin=$('#pairPin');
if(pairPin){const NE=D.NEEDS,X=D.EXP,n=NE.length,tl=$('#tL'),tr=$('#tR'),ov=$('#tO'),need=$('#pNeed'),why=$('#pWhy'),go=$('#pGo'),cnt=$('#pCnt');let shown=-1;
  const paint=(el,ink)=>{el.style.background=C[ink];el.style.color=DARK.has(ink)?'var(--crm)':'var(--ink)'};
  function setStep(k){if(k===shown)return;shown=k;const [t,a,b,w]=NE[k];need.textContent=t;why.textContent=w;go.href=`${window.MO_CONTACT||'contact.html'}#${a}`;cnt.textContent=`${k+1} of ${n}`;
    $('span',tl).textContent=X[a].short;$('span',tr).textContent=X[b].short;paint(tl,X[a].ink);paint(tr,X[b].ink);const th=TH(X[a].ink,X[b].ink);ov.style.background=th;ov.style.color=darkHex(th)?'var(--crm)':'var(--ink)'}
  pin(pairPin,(p,still)=>{const f=p*n,k=still?0:Math.min(n-1,Math.floor(f)),q=still?.5:f-k;setStep(k);
    let e=k===0?1:e3(cl(q/.32)); if(k<n-1&&q>.8)e=1-eio(cl((q-.8)/.2));
    tl.style.transform=`translate3d(${(-(1-e)*105).toFixed(1)}%,0,0)`;tr.style.transform=`translate3d(${((1-e)*105).toFixed(1)}%,0,0)`;
    const o=cl((e-.75)/.25);ov.style.opacity=o.toFixed(2);ov.style.transform=`scaleY(${(0.6+0.4*o).toFixed(3)})`;
    const tx=k<n-1&&q>.8?1-cl((q-.8)/.12):k===0?1:cl((q-.08)/.2);[need,why,go].forEach(el=>el.style.opacity=tx.toFixed(2))});
}
/* ---------- strategic interventions: one row at a time; the original is struck through, our version replaces it, then the outcome takes the screen ---------- */
$$('.si').forEach(sec=>{const br=$('.brief',sec),rw=$('.sirows',sec),rows=$$('.sirows .rowb',sec),out=$('.siout',sec),head=$('.sihead',sec),ticks=$$('.siticks li',sec),n=rows.length;
  let G=null;const measure=()=>{rw.style.height='';rows.forEach(r=>r.style.position='relative');const h=Math.max(...rows.map(r=>r.offsetHeight));rows.forEach(r=>r.style.position='');rw.style.height=h+'px';G={mob:innerWidth<=900}};
  const draw=p=>{if(!G)measure();const mob=G.mob,t0=mob?.2:.03,t1=mob?.8:.78,d=(t1-t0)/n;
    if(mob){head.style.opacity=(1-seg(p,.08,.14)).toFixed(2);head.style.transform=`translate3d(0,${(-seg(p,.08,.14)*30).toFixed(1)}px,0)`;br.style.opacity=seg(p,.14,.2).toFixed(2)}
    else{head.style.opacity='';head.style.transform='';br.style.opacity=''}
    rows.forEach((r,i)=>{const q=(p-(t0+i*d))/d,last=i===n-1;
      const en=i===0?1:e3(cl(q/.22)),ex=last?0:e3(cl((q-.84)/.16)),v=en*(1-ex);
      r.style.opacity=v.toFixed(3);r.style.transform=`translate3d(0,${((1-en)*26-ex*26).toFixed(1)}px,0)`;r.style.visibility=v>0.001?'visible':'hidden';
      r.style.setProperty('--s',e3(cl((q-.06)/.2)).toFixed(3));r.style.setProperty('--n',e3(cl((q-.18)/.24)).toFixed(3))});
    const k=Math.min(n-1,Math.max(0,Math.floor((p-t0)/d)));ticks.forEach((t,i)=>t.classList.toggle('on',i<=k));
    const o=e3(seg(p,mob?.84:.82,mob?.94:.93));br.style.setProperty('--o',o.toFixed(3))};
  let cur=0,tgt=0,run=false;
  addEventListener('resize',()=>{G=null;if(!RM)draw(cur)});
  const glide=()=>{cur+=(tgt-cur)*.14;if(Math.abs(tgt-cur)<.0008)cur=tgt;draw(cur);if(cur!==tgt)requestAnimationFrame(glide);else run=false};
  pin(sec,(p,still)=>{if(still){rows.forEach(r=>{r.style.setProperty('--s',1);r.style.setProperty('--n',1)});return}tgt=p;if(!run){run=true;requestAnimationFrame(glide)}});
});
/* ---------- story: two economists slide in from the edges, the overlap grows into the & ---------- */
const storyPin=$('#storyPin');
if(storyPin){const st=$('.stage',storyPin),pa=$('.pa',storyPin),pb=$('.pb',storyPin),ov=$('.ov',storyPin),amp=$('.ov span',storyPin),cap=$('#storyCap');
  /* geometry is measured once per resize; scrolling only moves things with transforms and a clip, so it stays smooth */
  let G=null;const measure=()=>{const W=st.clientWidth,H=st.clientHeight,mob=W<760,pad=mob?20:Math.max(20,W*.05);
    G=mob?{W,H,mob,pad,top:H*.16,ph:H*.36,pw:W-2*pad}:{W,H,mob,pad,top:H*.22,h:H*.6,pw:(W-2*pad)*.56};
    if(!mob){Object.assign(pa.style,{left:pad+'px',top:G.top+'px',width:G.pw+'px',height:G.h+'px'});Object.assign(pb.style,{left:(W-pad-G.pw)+'px',top:G.top+'px',width:G.pw+'px',height:G.h+'px'})}
    else{Object.assign(pa.style,{left:pad+'px',top:G.top+'px',width:G.pw+'px',height:G.ph+'px'});Object.assign(pb.style,{left:pad+'px',top:(G.top+G.ph*.9)+'px',width:G.pw+'px',height:G.ph+'px'})}
    Object.assign(ov.style,{left:0,top:0,width:W+'px',height:H+'px'})};
  const draw=p=>{if(!G)measure();const {W,H,mob,pad,top,pw}=G;
    const a=e3(seg(p,0,.28)),b=e3(seg(p,.08,.36)),g=eio(seg(p,.42,.78));let T,R,B,L;
    if(!mob){const dx=(1-a)*(pw+pad),dxb=(1-b)*(pw+pad);pa.style.transform=`translate3d(${-dx.toFixed(1)}px,0,0)`;pb.style.transform=`translate3d(${dxb.toFixed(1)}px,0,0)`;
      const ol=W-pad-pw+dxb,or=pad+pw-dx,w=Math.max(0,or-ol);L=ol;R=W-ol-w;T=top;B=H-top-G.h}
    else{const ph=G.ph,dya=(1-a)*(top+ph),dyb=(1-b)*(H-top);pa.style.transform=`translate3d(0,${-dya.toFixed(1)}px,0)`;pb.style.transform=`translate3d(0,${dyb.toFixed(1)}px,0)`;
      const ot=top+ph*.9+dyb,ob=top+ph-dya,h=Math.max(0,ob-ot);L=pad;R=pad;T=ot;B=H-ot-h}
    const k=1-g;ov.style.clipPath=`inset(${(T*k).toFixed(1)}px ${(R*k).toFixed(1)}px ${(B*k).toFixed(1)}px ${(L*k).toFixed(1)}px)`;
    amp.style.transform=`translate3d(0,${(-g*H*(mob?.2:.17)).toFixed(1)}px,0) scale(${(1+g*(mob?1.1:1.25)).toFixed(3)})`;
    const c=seg(p,.7,.86);cap.style.opacity=c.toFixed(2);cap.style.setProperty('--sy',((1-c)*20).toFixed(1)+'px')};
  addEventListener('resize',()=>{G=null;draw(cur)});
  /* the drawn state glides towards the scroll position, so a light scroll still carries it forward */
  let cur=0,tgt=0,run=false;const glide=()=>{cur+=(tgt-cur)*.14;if(Math.abs(tgt-cur)<.0008)cur=tgt;draw(cur);if(cur!==tgt)requestAnimationFrame(glide);else run=false};
  pin(storyPin,(p,still)=>{if(still){cur=tgt=p;draw(p);return}tgt=p;if(!run){run=true;requestAnimationFrame(glide)}});
}
/* ---------- thinking: the Combinations series relays, one half stays as the other changes ---------- */
const relayPin=$('#relayPin');
if(relayPin){const R=D.RELAY,n=R.length,L=$('#rL'),Rr=$('#rR'),O=$('#rO'),tA=$('#rA'),tB=$('#rB'),tk=$('#rK'),tw=$('#rW');let cur=-1;
  function setT(k){if(k===cur)return;cur=k;const [ka,a,b,w]=R[k];tk.textContent=ka;tA.textContent=a;tB.textContent=b;tw.textContent=w}
  pin(relayPin,(p,still)=>{const f=still?0:p*n,k=Math.min(n-1,Math.floor(f)),q=f-k;let i0=R[k];const nx=R[Math.min(n-1,k+1)];
    let dl=0,dr=0,txt=1;setT(k);
    if(k<n-1&&q>.62){const s=seg(q,.62,1),changeL=nx[4]!==i0[4],e=s<.5?eio(s*2):1-eio((s-.5)*2);
      if(s>=.5){setT(k+1);i0=nx}txt=s<.5?1-s*2:(s-.5)*2;if(changeL)dl=e;else dr=e}
    L.style.background=C[i0[4]];Rr.style.background=C[i0[5]];O.style.background=TH(i0[4],i0[5]);
    L.style.transform=`translate3d(${(-dl*110).toFixed(1)}%,0,0)`;Rr.style.transform=`translate3d(${(dr*110).toFixed(1)}%,0,0)`;O.style.opacity=cl(1-Math.max(dl,dr)*1.6).toFixed(2);
    [tA,tB,tk,tw].forEach(el=>el.style.opacity=cl(txt).toFixed(2))});
}
/* ---------- forms: sent to Formspree, which emails them on ----------
   FORM_ENDPOINT is the one setting. Paste the address Formspree gives you,
   for example https://formspree.io/f/abcdwxyz, between the quote marks. */
const FORM_ENDPOINT='https://formspree.io/f/mjyrgrwp';
/* analytics: CTA clicks and completed forms go to the dataLayer for GTM, only once analytics is agreed */
function track(ev,data){try{if(!getConsent().an)return;(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev,page_path:location.pathname},data||{}))}catch(_){}}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="/contact"]');if(!a)return;
  const zone=a.closest('.links')?'navigation':a.closest('footer')?'footer':a.closest('.hero')?'hero':a.closest('.cta,.wfoot')?'cta band':a.closest('.prod')?'product':a.closest('.dl')?'expertise':'in page';
  track('cta_click',{cta_text:a.textContent.replace(/\s*→\s*/,'').trim(),cta_location:zone,link_url:a.getAttribute('href')})},true);
function sendForm(f,out,thanks,done){
  f.addEventListener('submit',async e=>{
    e.preventDefault();out.classList.remove('err');
    const bad=[...f.querySelectorAll('[required]')].find(x=>!x.value.trim()||(x.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.value.trim())));
    if(bad){out.classList.add('err');out.textContent=bad.type==='email'?'Please check your email address.':'Please fill in your name, email and message.';bad.focus();return}
    if(FORM_ENDPOINT.includes('YOUR_FORM_ID')){out.classList.add('err');out.textContent='This form isn’t connected yet.';return}
    const btn=f.querySelector('button[type=submit]');btn.disabled=true;out.textContent='Sending…';
    try{
      const r=await fetch(FORM_ENDPOINT,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
      if(!r.ok)throw 0;
      const tp=f.querySelector('[name=topic]:checked,select[name=topic]');track(f.id==='form'?'generate_lead':'newsletter_signup',{form_id:f.id||'subscribe',enquiry_topic:tp?tp.value:''});f.reset();f.querySelectorAll('input,textarea,button').forEach(x=>x.disabled=true);out.textContent=thanks;done&&done();
    }catch(_){btn.disabled=false;out.classList.add('err');out.textContent='Sorry, that didn’t send. Please try again in a moment.'}
  });
}
/* ---------- contact: the M closes up as the form is filled in ---------- */
const form=$('#form');
if(form){const svg=$('#formM'),m=buildM(svg,[20,M.W*.36,20,M.W*.36]),cap=$('#formCap');m.ink('pink','yellow');let cur=1,target=1,on=false;
  const req=[...form.querySelectorAll('input[name=name],input[name=email],textarea')];
  const score=()=>req.filter(x=>x.value.trim().length>1).length/req.length;
  const label=s=>cap.textContent=s>=1?'Ready when you are.':s>0?'Coming together.':'Fill in the form and the pieces come together.';
  function tick(){cur+=(target-cur)*0.06;m.set(-cur*M.W*.32,cur*M.W*.32);if(Math.abs(target-cur)>.002)requestAnimationFrame(tick);else{on=false;m.set(-target*M.W*.32,target*M.W*.32)}}
  const upd=()=>{const s=score();target=1-s;label(s);if(RM){m.set(-target*M.W*.32,target*M.W*.32);return}if(!on){on=true;requestAnimationFrame(tick)}};
  form.addEventListener('input',upd);upd();
  const qs=new URLSearchParams(location.search),sitName=['situation','product','engagement'].find(k=>qs.get(k))||'situation',sit=qs.get(sitName);
  if(sit){const v=sit.slice(0,140),hid=document.createElement('input');hid.type='hidden';hid.name=sitName;hid.value=v;form.prepend(hid);
    const note=document.createElement('p');note.className='fsit';note.append('About: ');const b=document.createElement('b');b.textContent=v;note.append(b);form.prepend(note)}
  const pick=()=>{const h=location.hash.slice(1);const el=h&&$(`input[name=topic][value="${h}"]`);if(el)el.checked=true};pick();addEventListener('hashchange',pick);
  sendForm(form,$('#sent'),'Thank you. Your message is with us, and we\u2019ll reply personally.',()=>{target=0;if(RM)m.set(0,0);else if(!on){on=true;requestAnimationFrame(tick)}cap.textContent='Received.'})}
$$('form.sub').forEach(f=>sendForm(f,$('.sent',f),'Thank you. We\u2019ll send you the next piece when it\u2019s published.'));
/* expertise marks and the thinking card */
$$('svg.form').forEach(svg=>{const m=buildM(svg);m.ink(...svg.dataset.pair.split(' '));if(RM)return;m.set(-M.W*.3,M.W*.3);svg.style.opacity=0;
  const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();const t0=performance.now()+200;const go=now=>{const t=cl((now-t0)/1400),e=(1-back(t))*M.W*.3;m.set(-e,e);svg.style.opacity=cl(t*3);if(t<1)requestAnimationFrame(go)};requestAnimationFrame(go)},{threshold:.6});io.observe(svg)});
const bigS=$('.art.big .split');
if(bigS&&!RM)frames.push(vh=>{const r=bigS.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;bigS.style.transform=`translate3d(0,${(((r.top+r.height/2)/vh-.5)*30).toFixed(1)}px,0)`});
/* scroll */
if(!RM)frames.push(edgeFrame);
let tk=false;const run=()=>{const vh=innerHeight;frames.forEach(f=>f(vh));tk=false};
const onS=()=>{if(!tk){tk=true;requestAnimationFrame(run)}};
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);run();if(RM){const all=()=>frames.slice(1).forEach(f=>f(1e9));all();addEventListener("resize",all);document.fonts&&document.fonts.ready.then(all)}
}

/* ---------- cookie choices: nothing optional runs until it is agreed ---------- */
function getConsent(){try{const c=JSON.parse(localStorage.getItem('mo-consent')||'null');if(c&&c.v===1&&Date.now()-c.t<365*864e5)return c}catch(e){}return {pref:false,an:false,none:true}}
(function(){const cc=document.getElementById('cc');if(!cc)return;const opts=document.getElementById('ccopts'),pref=document.getElementById('ccPref'),an=document.getElementById('ccAn'),choose=document.getElementById('ccChoose'),save=document.getElementById('ccSave');
  const set=(p,a)=>{try{localStorage.setItem('mo-consent',JSON.stringify({v:1,pref:!!p,an:!!a,t:Date.now()}))}catch(e){}if(!p){try{sessionStorage.removeItem('mo-pt')}catch(e){}}cc.hidden=true;activate()};
  const show=(detail)=>{const c=getConsent();pref.checked=!!c.pref;an.checked=!!c.an;cc.hidden=false;opts.hidden=!detail;save.hidden=!detail;choose.hidden=!!detail;choose.setAttribute('aria-expanded',detail?'true':'false');if(detail)pref.focus({preventScroll:true})};
  cc.addEventListener('click',e=>{const b=e.target.closest('[data-cc]');if(!b)return;const k=b.dataset.cc;
    if(k==='all')set(1,1);else if(k==='none')set(0,0);else if(k==='choose')show(true);else if(k==='save')set(pref.checked,an.checked)});
  document.addEventListener('click',e=>{if(e.target.closest('.ccopen')){e.preventDefault();show(true)}});
  /* scripts marked type="text/plain" data-consent="an" only run once analytics is agreed */
  /* Google Tag Manager: loads only after analytics consent, never on first visit */
  const GTM_ID='GTM-NV928PTC';let gtmOn=false;
  function loadGTM(){if(gtmOn||!GTM_ID)return;gtmOn=true;window.dataLayer=window.dataLayer||[];
    function gtag(){dataLayer.push(arguments)}
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM_ID;document.head.appendChild(s)}
  /* when analytics is switched off later: remove Google Analytics cookies and reload so the tag is gone */
  function dropGA(){document.cookie.split(';').map(x=>x.split('=')[0].trim()).filter(n=>/^(_ga|_gid|_gat)/.test(n)).forEach(n=>{
    const h=location.hostname,d=h.replace(/^www\./,'');[h,'.'+d,d,''].forEach(dom=>{document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(dom?'; domain='+dom:'')})})}
  function activate(){const c=getConsent();if(c.an)loadGTM();else if(gtmOn){dropGA();location.reload();return}else dropGA();document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(o=>{if(!c[o.dataset.consent])return;const n=document.createElement('script');[...o.attributes].forEach(x=>{if(x.name!=='type'&&x.name!=='data-consent')n.setAttribute(x.name,x.value)});n.text=o.text;o.replaceWith(n)})}
  if(getConsent().none)show(false);else activate()})();
/* working with us: the section button carries the engagement last opened */
{const go=document.getElementById('wgo');if(go)document.querySelectorAll('.wd').forEach(d=>d.addEventListener('toggle',()=>{if(d.open){const a=d.querySelector('a[data-eng]');if(a)go.href=a.getAttribute('href')}}))}

/* accordions: toggle on any tap or click, the same way in every browser */
(function(){
  /* one tap = one toggle. The wanted state is decided on the first click and applied after the browser has finished,
     so a second click, a touch-generated duplicate or the browser's own toggle can't undo it */
  document.addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('summary');if(!s)return;var d=s.parentElement;if(!d||d.tagName!=='DETAILS')return;
    e.preventDefault();var now=Date.now();if(d._moT&&now-d._moT<450)return;d._moT=now;var want=!d.open;d.open=want;
    setTimeout(function(){if(d.open!==want)d.open=want},0);setTimeout(function(){if(d.open!==want)d.open=want},120)},true);
})();

/* How we work: spacing between the principles is set so the list ends level with the headline */
(function(){var g=document.querySelector('.hww-g');if(!g)return;var h=g.querySelector('.hww-h .h2'),l=g.querySelector('.hww-l');
  function fit(){l.style.removeProperty('--pv');if(innerWidth<1100)return;l.style.setProperty('--pv','18px');
    var L0=l.getBoundingClientRect().height,H=g.querySelector('.hww-h').getBoundingClientRect().height,n=l.children.length*2;
    var pv=18+(H-L0)/n;pv=Math.max(18,Math.min(40,pv));l.style.setProperty('--pv',pv.toFixed(1)+'px')}
  fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);addEventListener('load',fit)})();

/* Typesetting: tie the last two words of headings and short text so no line ends on a single word */
(function(){var sel='main h1,main h2,main h3,main h4,main p,main li,main dd,main blockquote,main figcaption,main .fc-h,main summary';
document.querySelectorAll(sel).forEach(function(el){if(el.closest('[aria-hidden=true],svg,.slice'))return;
 var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n,last=null;while(n=w.nextNode()){if(n.nodeValue.trim())last=n}
 if(!last)return;var t=last.nodeValue,full=el.textContent.trim();if(full.split(/\s+/).length<4)return;
 var m=t.match(/^([\s\S]*\S)( +)(\S{1,14}\s*)$/);if(m&&t.indexOf(' ',m[1].length)<0)last.nodeValue=m[1]+' '+m[3]})})();
