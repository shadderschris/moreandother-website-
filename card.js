/* More & Other: the Card identity.
   Four pieces of coloured board, joined by three hinges (Dudeney's triangle-to-square dissection).
   One movement only: the pieces turn on their hinges, lift a little as they turn, and settle flat. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const h=Math.sqrt(3)/2,s=Math.pow(3,.25)/2;
const A=[0,0],B=[1,0],C=[.5,h],D=[.25,h/2],E=[.75,h/2];
const fx=.75-Math.sqrt(s*s-(h/2)*(h/2)),F=[fx,0],G=[fx+.5,0];
const foot=(P,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,t=(P[0]-a[0])*ux+(P[1]-a[1])*uy;return [a[0]+t*ux,a[1]+t*uy]};
const M=foot(D,E,F),N=foot(G,E,F);
const P=[[A,F,M,D],[D,M,E,C],[F,G,N],[G,B,E,N]];
const rot=(p,c,a)=>{const co=Math.cos(a),si=Math.sin(a),x=p[0]-c[0],y=p[1]-c[1];return [c[0]+co*x-si*y,c[1]+si*x+co*y]};
const PHI=-Math.atan2(0.618-0.185,0.962-0.467);
const cen=ps=>{let a=0,X=0,Y=0;ps.forEach(Q=>{for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length],c=p[0]*q[1]-q[0]*p[1];a+=c;X+=(p[0]+q[0])*c;Y+=(p[1]+q[1])*c}});return [X/(3*a),Y/(3*a)]};
function state(t,spin){
 const a=Math.PI*t,q1=P[0].map(p=>rot(p,D,-a)),q4=P[3].map(p=>rot(p,E,a)),G2=rot(G,E,a),q3=P[2].map(p=>rot(rot(p,E,a),G2,a));
 const ps=[q1,P[1].map(p=>p.slice()),q3,q4],c=cen(ps),phi=PHI*t+(spin||0);
 const f=p=>{const r=rot(p,c,phi);return [r[0]-c[0],-(r[1]-c[1])]};
 return ps.map(Q=>Q.map(f));
}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const PAPERS={cob:'#1D2CC4',sa:'#F2B233',bo:'#EFE6D6',pe:'#E8613A',ro:'#F0A7A1',ink:'#19172A'};
const SETS={cob:['sa','bo','pe','ro'],ink:['sa','bo','pe','ro'],crm:['sa','cob','pe','ro'],white:['sa','cob','pe','ro'],yel:['cob','bo','pe','ro'],pnk:['sa','bo','cob','pe'],org:['sa','bo','cob','ro']};
let uid=0;
/* a board: four pieces with paper grain and a soft shadow that deepens as they lift */
function board(svg,ground,opt){
 /* drawn at x1000 inside a scaled group, with no SVG filters: WebKit drops filters and patterns in tiny user units */
 opt=opt||{};const id='cb'+(uid++);const cols=(opt.cols||SETS[ground]||SETS.cob).map(k=>PAPERS[k]||k);const K=1000;
 while(svg.firstChild)svg.removeChild(svg.firstChild);
 const defs=document.createElementNS(NS,'defs'),pat=document.createElementNS(NS,'pattern'),im=document.createElementNS(NS,'image');
 pat.setAttribute('id',id+'g');pat.setAttribute('patternUnits','userSpaceOnUse');pat.setAttribute('width','160');pat.setAttribute('height','160');
 im.setAttribute('href','/img/paper-grain.png');im.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href','/img/paper-grain.png');im.setAttribute('width','160');im.setAttribute('height','160');
 pat.appendChild(im);defs.appendChild(pat);svg.appendChild(defs);
 const root=document.createElementNS(NS,'g');root.setAttribute('transform','scale(0.001)');svg.appendChild(root);
 const gs=[0,1,2,3].map(i=>{const g=document.createElementNS(NS,'g');
  const a=document.createElementNS(NS,'polygon'),b=document.createElementNS(NS,'polygon');a.setAttribute('fill',cols[i]);b.setAttribute('fill',`url(#${id}g)`);b.setAttribute('opacity','.9');
  a.setAttribute('stroke-linejoin','round');g.append(a,b);root.appendChild(g);return {g,a,b}});
 const o={t:opt.t||0,spin:opt.spin||0,par:[0,0],depth:opt.depth||[.6,0,1,.8]};
 o.draw=()=>{const st=state(o.t,o.spin);st.forEach((Q,i)=>{const pts=Q.map(p=>(p[0]*K).toFixed(1)+','+(p[1]*K).toFixed(1)).join(' ');gs[i].a.setAttribute('points',pts);gs[i].b.setAttribute('points',pts);
   const d=o.depth[i];gs[i].g.setAttribute('transform',`translate(${(o.par[0]*d*K).toFixed(1)} ${(o.par[1]*d*K).toFixed(1)})`)})};
 o.to=(t,dur,cb)=>{if(RM||!dur){o.t=t;o.draw();cb&&cb();return}const f0=o.t,t0=performance.now();cancelAnimationFrame(o.raf);
   const step=n=>{const k=Math.min(1,Math.max(0,(n-t0)/dur));o.t=f0+(t-f0)*ease(k);o.draw();if(k<1)o.raf=requestAnimationFrame(step);else cb&&cb()};o.raf=requestAnimationFrame(step)};
 o.recolor=c=>{c.map(k=>PAPERS[k]||k).forEach((v,i)=>gs[i].a.setAttribute('fill',v))};
 o.draw();return o;
}
/* the code: every discipline has a colour. A situation or product is a board where its two disciplines take the two large pieces;
   the small triangle, the piece that moves most, is always persimmon: what the combination makes possible. */
const DISC={brand:'#1D2CC4',behaviour:'#F0A7A1',innovation:'#F2B233',growth:'#CDB89A',intelligence:'#2F5D50'};
const OPP=[['brand','behaviour'],['brand','innovation'],['brand','behaviour'],['behaviour','growth'],['brand','growth'],['innovation','behaviour'],['growth','innovation'],['intelligence','brand']];
const code=(a,b,p)=>[p||'#FFFFFF',DISC[a]||a,'#E8613A',DISC[b]||b];
function mini(cols,t,gap){const st=state(t===undefined?1:t);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;st.flat().forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});const w=x1-x0,h=y1-y0,s=Math.max(w,h),pd=s*.06;
 return `<svg class="cmini" viewBox="${(x0-pd).toFixed(3)} ${(y0-pd).toFixed(3)} ${(w+2*pd).toFixed(3)} ${(h+2*pd).toFixed(3)}" style="aspect-ratio:${((w+2*pd)/(h+2*pd)).toFixed(3)}" aria-hidden="true">`+st.map((Q,i)=>`<polygon points="${Q.map(p=>p[0].toFixed(3)+','+p[1].toFixed(3)).join(' ')}" fill="${cols[i]}" stroke="${gap||'#EFE6D6'}" stroke-width="${(s*0.035).toFixed(3)}" stroke-linejoin="round"/>`).join('')+'</svg>'}

window.MOCard={state,board,code,mini};

/* ---- home: the hero. The pieces lie open on the cobalt table, drift with the pointer, and close into the square as you scroll on ---- */
const hs=document.getElementById('cardHero');
if(hs){
 const hero=hs.closest('.hero');const b=board(hs,'cob',{t:.38,spin:.3,blur:.016,dy:.03,dx:.012,sh:.42});
 const PH=innerWidth<700;let base=PH?.86:.62,target={x:0,y:0},cur={x:0,y:0},scrollT=0;
 const settle=()=>{const r=hero.getBoundingClientRect();scrollT=Math.min(1,Math.max(0,-r.top/(r.height*.75)))};
 b.to(base,RM?0:2400,()=>{hero.classList.add('settled')});
 addEventListener('scroll',settle,{passive:true});
 hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();target.x=((e.clientX-r.left)/r.width-.5)*.05;target.y=((e.clientY-r.top)/r.height-.5)*.04},{passive:true});
 hero.addEventListener('pointerleave',()=>{target.x=0;target.y=0});
 if(!RM){(function loop(){if(hero.classList.contains('settled')){cur.x+=(target.x-cur.x)*.06;cur.y+=(target.y-cur.y)*.06;const want=base+(1-base)*scrollT;b.t+=(want-b.t)*.08;b.spin=(PH?.12:.3)*(1-scrollT);b.par=[cur.x,cur.y];b.draw()}requestAnimationFrame(loop)})()}
}

/* ---- every other page opens on the table too, with the pieces in this page's own position ---- */
const POS={'/perspective/':.2,'/expertise/':.46,'/approach/':.32,'/our-story/':.72,'/thinking/':.58,'/contact/':.1};
const SPIN={'/perspective/':.5,'/expertise/':.1,'/approach/':.7,'/our-story/':.2,'/thinking/':.4,'/contact/':.6};
const ART={'/thinking/the-cooling-of-choice/':[.32,'brand','innovation'],'/thinking/when-intelligence-gets-cheap/':[.68,'brand','innovation'],'/thinking/m-pesa/':[.5,'growth','innovation'],'/thinking/the-option-nobody-chooses/':[.92,'behaviour','brand']};
/* on the cobalt table, cobalt pieces turn to bone so they stay visible */
const onTable=c=>c.map(x=>x==='#1D2CC4'?'#EFE6D6':x);
const ph=document.querySelector('header.ph');
const path0=location.pathname.replace(/index\.html$/,'');
const HV={'/expertise/':'disc','/approach/':'seq','/perspective/':'one','/our-story/':'lines','/thinking/':'none','/contact/':'none'};
if(ph&&!ph.querySelector('.phart')&&!HV[path0]&&!(ph.dataset.fam&&ph.dataset.fam!=='board')){
 let t=POS[path0],acols;const art=ART[path0];if(art){t=art[0];acols=onTable(code(art[1],art[2]))}if(t===undefined)t=.94;
 const sp=SPIN[path0]!==undefined?SPIN[path0]:.3;
 const wrap=document.createElement('div');wrap.className='phart';wrap.setAttribute('aria-hidden','true');
 const sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','-1 -1 2 2');wrap.appendChild(sv);ph.appendChild(wrap);ph.classList.add('has-art');
 const b=board(sv,'cob',{t:Math.max(0,t-.2),spin:sp,blur:.016,dy:.03,dx:.012,sh:.42,cols:acols});b.to(t,RM?0:2000,()=>ph.classList.add('settled'));
  let target={x:0,y:0},cur={x:0,y:0},sc=0;
 addEventListener('scroll',()=>{const r=ph.getBoundingClientRect();sc=Math.min(1,Math.max(0,-r.top/(r.height*.8)))},{passive:true});
 ph.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=ph.getBoundingClientRect();target.x=((e.clientX-r.left)/r.width-.5)*.05;target.y=((e.clientY-r.top)/r.height-.5)*.04},{passive:true});
 if(!RM){(function loop(){if(ph.classList.contains('settled')){cur.x+=(target.x-cur.x)*.06;cur.y+=(target.y-cur.y)*.06;const want=t+(1-t)*sc;b.t+=(want-b.t)*.08;b.spin=sp*(1-sc);b.par=[cur.x,cur.y];b.draw()}requestAnimationFrame(loop)})()}
}

/* the coded mark beside an article's label, whichever family its header uses */
{const art=ART[path0];if(ph&&art){const lab=ph.querySelector('.k');if(lab&&!lab.querySelector('.dmk'))lab.insertAdjacentHTML('afterbegin','<span class="dmk">'+mini(code(art[1],art[2]).map(x=>x==='#FFFFFF'?'#EFE6D6':x),.85,'#1D2CC4')+'</span>')}}
/* ---- articles: each section heading carries the article's board, closing a little more with every section ---- */
const artc=ART[path0];
if(artc){const hs=[...document.querySelectorAll('.article h2')],n=hs.length,mid=Math.floor(n/2);const cols=code(artc[1],artc[2],'#19172A');
 hs.forEach((h,k)=>{const t=.72+.28*(k+1)/n;h.insertAdjacentHTML('afterbegin','<span class="amk">'+mini(cols,t,'#F6F1E7')+'</span><span class="sn">'+String(k+1).padStart(2,'0')+'</span>');
  if(k===mid&&n>2){/* one chapter opener per article: the heading set large on the article's own paper, with its board */
   const fam=(ph&&ph.dataset.fam)||'board';
   if(fam!=='board'){/* the other families make their own chapter band: range.js fills it */
    const c=document.createElement('div');c.className='chap fam-'+fam;h.parentNode.insertBefore(c,h);c.appendChild(h);if(fam==='fig')h.classList.add('slice');return}
   const g=DISC[artc[1]]||'#1D2CC4',dark=g==='#1D2CC4'||g==='#2F5D50';const c=document.createElement('div');c.className='chap'+(dark?' dk':'');c.style.setProperty('--g',g);
   const sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','-.8 -.8 1.6 1.6');sv.setAttribute('class','chb');sv.setAttribute('aria-hidden','true');
   h.parentNode.insertBefore(c,h);c.appendChild(h);c.appendChild(sv);const bc=code(artc[1],artc[2]).map(x=>x===g?(dark?'#EFE6D6':'#FFFFFF'):x);const bd=board(sv,'crm',{t:.2,flat:1,cols:bc});
   const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();bd.to(.75,2200)}},{threshold:.4});io.observe(c)}});
 const em=document.querySelector('.article .endm');if(em)em.innerHTML=mini(cols,1,'#F6F1E7')}

/* ---- page change: the four pieces arrive and assemble into the square; on the new page they open out again ---- */
const pt=document.querySelector('.pt');
if(pt){const c=document.createElement('div');c.className='ptc';const sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','-1 -1 2 2');sv.setAttribute('aria-hidden','true');c.appendChild(sv);pt.appendChild(c);
 const b=board(sv,'cob',{t:document.documentElement.classList.contains('ptin')?1:.2,blur:.016,dy:.03,dx:.012,sh:.42});
 let was='';new MutationObserver(()=>{const cl=pt.className;if(cl.includes('shut')&&!was.includes('shut')){b.t=.15;b.draw();b.to(1,820)}if(cl.includes('opening')&&!was.includes('opening')){b.to(.5,900)}was=cl}).observe(pt,{attributes:true,attributeFilter:['class']});
 addEventListener('pageshow',e=>{if(e.persisted){b.t=.2;b.draw()}});
}

/* ---- boards placed in the page: covers, calls to action ---- */
const CAT=[[/Behavioural/i,['behaviour','brand']],[/Commercial observation/i,['growth','innovation']],[/Strategic argument/i,['brand','innovation']]];
document.querySelectorAll('svg.cb').forEach(sv=>{const g=sv.dataset.g||'crm',t=parseFloat(sv.dataset.t||0);
 const cov=sv.closest('.cov');let cols;if(sv.dataset.code){const cc=sv.dataset.code.split(',');cols=code(cc[0],cc[1]);if(sv.closest('.fa-board,.g-cob'))cols=onTable(cols)}if(cov){const ty=(cov.querySelector('.ck')||{}).textContent||'';const m=CAT.find(x=>x[0].test(ty));if(m)cols=code(m[1][0],m[1][1]);if(cols&&cov.classList.contains('g-cob'))cols=onTable(cols)}
 if(sv.dataset.to===undefined){let m=0;state(t).flat().forEach(p=>{m=Math.max(m,Math.abs(p[0]),Math.abs(p[1]))});const hs=Math.max(.4,m*1.12);sv.setAttribute('viewBox',`${-hs} ${-hs} ${2*hs} ${2*hs}`)}
 const b=board(sv,g,{t,flat:1,cols});
 if(sv.dataset.to!==undefined){const to=parseFloat(sv.dataset.to);const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();setTimeout(()=>b.to(to,2600),300)}},{threshold:.45});io.observe(sv);
  sv.style.cursor='pointer';sv.addEventListener('click',()=>b.to(b.t>.5?0:1,2000))}});

/* ---- photographs cut into the four pieces ---- */
const PCT=[[[71.9,25.5],[42.8,0],[0,0],[0,50]],[[0,50],[0,100],[57.2,100],[71.9,25.5]],[[42.8,0],[100,50],[100,0]],[[100,50],[71.9,25.5],[57.2,100],[100,100]]];
document.querySelectorAll('.cutimg[data-src]').forEach(c=>{const src=c.dataset.src;const gap=innerWidth<700?7:14;
 PCT.forEach(Q=>{const cx=Q.reduce((a,p)=>a+p[0],0)/Q.length-50,cy=Q.reduce((a,p)=>a+p[1],0)/Q.length-50,L=Math.hypot(cx,cy)||1;
  const i=document.createElement('i');i.style.clipPath='polygon('+Q.map(p=>p[0]+'% '+p[1]+'%').join(',')+')';i.style.backgroundImage=`url('${src}')`;
  i.style.setProperty('--dx',(cx/L*gap).toFixed(1)+'px');i.style.setProperty('--dy',(cy/L*gap).toFixed(1)+'px');c.appendChild(i)});
 const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();setTimeout(()=>c.classList.add('shut'),500)}},{threshold:.4});io.observe(c)});

/* ---- home selector: each situation has its own position and its own two colours ---- */
const am=document.querySelector('.answer .am');
if(am){const sv=document.createElementNS(NS,'svg');sv.setAttribute('class','amc');sv.setAttribute('viewBox','-.9 -.9 1.8 1.8');sv.setAttribute('aria-hidden','true');am.appendChild(sv);
 const b=board(sv,'white',{t:0,flat:1,cols:['#FFFFFF','#1D2CC4','#E8613A','#F2B233']});
 document.querySelectorAll('#chips button').forEach((btn,i)=>{const c=OPP[i]||['brand','behaviour'];
  btn.insertAdjacentHTML('afterbegin','<span class="chm">'+mini(code(c[0],c[1],'#19172A'),.6+.4*i/7,'#F6F1E7')+'</span>');
  btn.addEventListener('click',()=>{b.recolor(code(c[0],c[1]));b.to((i+1)/8,1000)})});
}

/* ---- disciplines carry their colour as a one-colour mark ---- */
document.querySelectorAll('.dl').forEach(li=>{const c=li.style.getPropertyValue('--c').trim();const sw=li.querySelector('.dlh .sw');if(c&&sw)sw.outerHTML='<span class="dmk">'+mini([c,c,c,c],1,'#F6F1E7')+'</span>'});
document.querySelectorAll('.xlegend a').forEach(a=>{let c=a.style.getPropertyValue('--c').trim();if(c.toUpperCase()==='#1D2CC4')c='#EFE6D6';const i=a.querySelector('i');if(c&&i)i.outerHTML='<span class="dmk">'+mini([c,c,c,c],1,'#1D2CC4')+'</span>'});
/* contact topics carry the same marks */

/* ---- approach, working with us: the bigger the commitment, the more complete the square ---- */
/* Approach: time is shown by how many pieces are on the table. A day or two is one piece; through to launch is the whole square */
document.querySelectorAll('.wgrid .wsc').forEach((c,i,all)=>{const COL=['#F2B233','#1D2CC4','#E8613A','#F0A7A1'],ORD=[2,1,0,3];const n=c.dataset.n?+c.dataset.n:Math.min(4,i+1),last=c.dataset.open?true:(i===all.length-1&&all.length>4&&!c.dataset.n);
 const st=state(1).map(Q=>Q.map(p=>[p[0]*1000,p[1]*1000]));const pts=Q=>Q.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
 let h='<svg class="wpc" viewBox="-560 -560 1120 1120" aria-hidden="true">'+st.map(Q=>`<polygon points="${pts(Q)}" fill="none" stroke="rgba(25,23,42,.22)" stroke-width="10" stroke-dasharray="26 22"/>`).join('');
 ORD.slice(0,n).forEach((k,j)=>{h+=`<polygon class="wp" style="transition-delay:${j*140}ms" points="${pts(st[k])}" fill="${last?'none':COL[k]}" ${last?'stroke="#19172A" stroke-width="14"':'stroke="#F6F1E7" stroke-width="16"'} stroke-linejoin="round"/>`});
 c.innerHTML=h+'</svg>';const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();c.classList.add('in')}},{threshold:.5});io.observe(c)});

/* ---- contact: the pieces close into the square as the form is filled in ---- */
const fm=document.getElementById('formM'),form=document.getElementById('form');
if(fm&&form){const sv=document.createElementNS(NS,'svg');sv.setAttribute('class','fmc');sv.setAttribute('viewBox','-.9 -.9 1.8 1.8');sv.setAttribute('aria-hidden','true');fm.parentNode.insertBefore(sv,fm);
 const b=board(sv,'crm',{t:.05});const req=[...form.querySelectorAll('input:not([type=hidden]):not([name=_gotcha]),textarea,select')].filter(x=>x.type!=='checkbox'&&x.type!=='radio'||x.name==='topic');
 const upd=()=>{const names=new Set(),done=new Set();req.forEach(x=>{names.add(x.name);if((x.type==='radio'||x.type==='checkbox')?x.checked:x.value.trim())done.add(x.name)});b.to(.05+.95*done.size/Math.max(1,names.size),900)};
 form.addEventListener('input',upd);form.addEventListener('change',upd);upd();
}
/* products are defined things, so their mark is the closed square in their two disciplines */
document.querySelectorAll('svg.pm').forEach(s=>{const g=v=>s.style.getPropertyValue(v).trim().toUpperCase();const a=g('--l'),b=g('--r');if(!a)return;const bone=x=>x==='#1D2CC4'?'#EFE6D6':x;
 s.outerHTML='<span class="pmk">'+mini(['#FFFFFF',bone(a),'#E8613A',bone(b)],1,(()=>{const c=(s.closest('.prod')?.style.getPropertyValue('--c').trim()||'#1D2CC4').toUpperCase();return (c===a||c===b)&&c!=='#1D2CC4'?'#F6F1E7':c})())+'</span>'});

/* ---- a wider vocabulary, so the board isn't the answer everywhere ----
   one piece: a single piece at large scale, cropped by the sheet, turning on its hinge
   the cut: only the cut lines, drawn like a die line, with the one missing piece set in
   quiet: no device at all */
const bbox=Q=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;Q.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});return [x0,y0,x1-x0,y1-y0]};
function onePiece(host,idx,col,cls){const Q=state(1)[idx].map(p=>[p[0]*1000,p[1]*1000]),bb=bbox(Q),pts=Q.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');const id='op'+(uid++);
 const w=document.createElement('div');w.className=cls;w.setAttribute('aria-hidden','true');
 w.innerHTML=`<svg viewBox="${bb[0].toFixed(1)} ${bb[1].toFixed(1)} ${bb[2].toFixed(1)} ${bb[3].toFixed(1)}"><defs><pattern id="${id}" patternUnits="userSpaceOnUse" width="160" height="160"><image href="/img/paper-grain.png" width="160" height="160"/></pattern></defs><polygon points="${pts}" fill="${col}"/><polygon points="${pts}" fill="url(#${id})" opacity=".9"/></svg>`;
 host.appendChild(w);const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();setTimeout(()=>w.classList.add('in'),200)}},{threshold:.25});io.observe(host);return w}
const hv=HV[path0];if(ph&&hv==='none'&&path0!=='/contact/')ph.classList.add('no-art');
if(ph&&hv==='one'){ph.classList.add('has-art','hv-one');const st=state(1).map(Q=>Q.map(p=>[p[0]*1000,p[1]*1000]));const P2=st[1],hg=P2[0];const pts=Q=>Q.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
 const w=document.createElement('div');w.className='phlift';w.setAttribute('aria-hidden','true');
 w.innerHTML=`<svg viewBox="-640 -640 1280 1280"><defs><pattern id="lg" patternUnits="userSpaceOnUse" width="160" height="160"><image href="/img/paper-grain.png" width="160" height="160"/></pattern></defs>`+st.map(Q=>`<polygon class="cl" points="${pts(Q)}"/>`).join('')+`<g class="lp"><polygon points="${pts(P2)}" fill="#F2B233"/><polygon points="${pts(P2)}" fill="url(#lg)" opacity=".9"/></g></svg>`;
 ph.appendChild(w);const g=w.querySelector('.lp');const set=k=>g.setAttribute('transform',`translate(${(-60*k).toFixed(1)} ${(-90*k).toFixed(1)}) rotate(${(-16*k).toFixed(2)} ${hg[0].toFixed(1)} ${hg[1].toFixed(1)})`);
 if(RM){set(1)}else{set(0);const t0=performance.now()+500;const step=n=>{const k=Math.min(1,Math.max(0,(n-t0)/2200));set(ease(k));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}}
if(ph&&hv==='lines'){ph.classList.add('has-art','hv-cut');const st=state(1);const w=document.createElement('div');w.className='phcut';w.setAttribute('aria-hidden','true');
 w.innerHTML='<svg viewBox="-.62 -.62 1.24 1.24">'+st.map((Q,i)=>`<polygon class="cl${i===2?' fillp':''}" pathLength="1" points="${Q.map(p=>p[0].toFixed(4)+','+p[1].toFixed(4)).join(' ')}"/>`).join('')+'</svg>';ph.appendChild(w);requestAnimationFrame(()=>setTimeout(()=>w.classList.add('in'),250))}
/* calls to action: one large piece, different on every page; articles stay quiet */
const CTP={'/':[3,'#F2B233'],'/perspective/':[0,'#EFE6D6'],'/expertise/':[1,'#F0A7A1'],'/approach/':[2,'#F2B233'],'/our-story/':[3,'#EFE6D6'],'/thinking/':[1,'#F2B233']};
document.querySelectorAll('.ctaboard').forEach(cb=>{const sec=cb.closest('section');const wr=cb.parentElement;cb.remove();if(wr)wr.classList.add('ct1');
 const c=CTP[path0];if(!c||!sec)return;sec.classList.add('ctp');onePiece(sec,c[0],c[1],'ctpiece p'+c[0])});

/* Expertise: the five disciplines, one piece each, in their own colours, laid loosely on the table */
if(ph&&hv==='disc'){ph.classList.add('has-art');const st=state(1).map(Q=>Q.map(p=>[p[0]*1000,p[1]*1000]));const pts=Q=>Q.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
 const L=[[1,'#EFE6D6',-260,-230,-12],[0,'#F0A7A1',170,-300,18],[3,'#F2B233',290,40,-8],[2,'#E8613A',-40,60,24],[1,'#CDB89A',-300,250,32],[0,'#2F5D50',180,330,-20]];
 /* brand shows as bone on the cobalt table */
 const w=document.createElement('div');w.className='phdisc';w.setAttribute('aria-hidden','true');
 w.innerHTML='<svg viewBox="-720 -720 1440 1440"><defs><pattern id="dg" patternUnits="userSpaceOnUse" width="160" height="160"><image href="/img/paper-grain.png" width="160" height="160"/></pattern></defs>'+L.filter((x,i)=>i!==3).map((x,i)=>{const Q=st[x[0]],cx=Q.reduce((a,p)=>a+p[0],0)/Q.length,cy=Q.reduce((a,p)=>a+p[1],0)/Q.length;const q=Q.map(p=>[p[0]-cx,p[1]-cy]);
  return `<g class="dp" style="--d:${i*120}ms" transform="translate(${x[2]} ${x[3]}) rotate(${x[4]}) scale(.62)"><polygon points="${pts(q)}" fill="${x[1]}"/><polygon points="${pts(q)}" fill="url(#dg)" opacity=".9"/></g>`}).join('')+'</svg>';
 ph.appendChild(w);requestAnimationFrame(()=>setTimeout(()=>w.classList.add('in'),200))}
/* Approach: the same board, frame by frame, from open to closed */
if(ph&&hv==='seq'){ph.classList.add('has-art');const w=document.createElement('div');w.className='phseq';w.setAttribute('aria-hidden','true');const N=5;
 for(let i=0;i<N;i++){const sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','-.75 -.75 1.5 1.5');sv.style.setProperty('--d',(i*160)+'ms');w.appendChild(sv);board(sv,'cob',{t:i/(N-1),spin:0})}
 ph.appendChild(w);requestAnimationFrame(()=>setTimeout(()=>w.classList.add('in'),200))}

document.querySelectorAll('.econ').forEach(e=>{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();setTimeout(()=>e.classList.add('in'),150)}},{threshold:.35});io.observe(e)});

/* keep anchor targets clear of the nav, whatever height it is */
const navEl=document.getElementById('nav');if(navEl){const setH=()=>document.documentElement.style.setProperty('--navh',(navEl.classList.contains('scrolled')?navEl.offsetHeight:Math.min(navEl.offsetHeight,80))+'px');setH();addEventListener('scroll',setH,{passive:true});addEventListener('resize',setH)}

/* Perspective: the two strips part as you scroll past, and the persimmon piece appears where they cross */
document.querySelectorAll('.xing').forEach(x=>{if(RM){x.style.setProperty('--p',1);return}let raf=0;const upd=()=>{raf=0;const r=x.getBoundingClientRect(),vh=innerHeight;const p=Math.min(1,Math.max(0,(vh*.95-r.top)/(vh*.75)));x.style.setProperty('--p',p.toFixed(3))};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});upd()});
})();

