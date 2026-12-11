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
 opt=opt||{};const id='cb'+(uid++);const cols=(opt.cols||SETS[ground]||SETS.cob).map(k=>PAPERS[k]||k);
 svg.innerHTML=`<defs><pattern id="${id}g" patternUnits="userSpaceOnUse" width=".16" height=".16"><image href="/img/paper-grain.png" width=".16" height=".16"/></pattern>
 <filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="${opt.blur||.012}" result="b"/><feOffset dx="${opt.dx||.006}" dy="${opt.dy||.016}" result="o"/><feComponentTransfer in="o" result="sh"><feFuncA type="linear" slope="${opt.sh||.38}"/></feComponentTransfer><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
 const gs=[0,1,2,3].map(i=>{const g=document.createElementNS(NS,'g');g.setAttribute('filter',`url(#${id}s)`);
  const a=document.createElementNS(NS,'polygon'),b=document.createElementNS(NS,'polygon');a.setAttribute('fill',cols[i]);b.setAttribute('fill',`url(#${id}g)`);
  a.setAttribute('stroke-linejoin','round');g.append(a,b);svg.appendChild(g);return {g,a,b}});
 const o={t:opt.t||0,spin:opt.spin||0,par:[0,0],depth:opt.depth||[.6,0,1,.8]};
 o.draw=()=>{const st=state(o.t,o.spin);st.forEach((Q,i)=>{const pts=Q.map(p=>p[0].toFixed(4)+','+p[1].toFixed(4)).join(' ');gs[i].a.setAttribute('points',pts);gs[i].b.setAttribute('points',pts);
   const d=o.depth[i];gs[i].g.setAttribute('transform',`translate(${(o.par[0]*d).toFixed(4)} ${(o.par[1]*d).toFixed(4)})`)})};
 o.to=(t,dur,cb)=>{if(RM){o.t=t;o.draw();cb&&cb();return}const f0=o.t,t0=performance.now();cancelAnimationFrame(o.raf);
   const step=n=>{const k=Math.min(1,(n-t0)/dur);o.t=f0+(t-f0)*ease(k);o.draw();if(k<1)o.raf=requestAnimationFrame(step);else cb&&cb()};o.raf=requestAnimationFrame(step)};
 o.draw();return o;
}
window.MOCard={state,board};

/* ---- home: the hero. The pieces lie open on the cobalt table, drift with the pointer, and close into the square as you scroll on ---- */
const hs=document.getElementById('cardHero');
if(hs){
 const hero=hs.closest('.hero');const b=board(hs,'cob',{t:.38,spin:.3,blur:.016,dy:.03,dx:.012,sh:.42});
 let base=.62,target={x:0,y:0},cur={x:0,y:0},scrollT=0;
 const settle=()=>{const r=hero.getBoundingClientRect();scrollT=Math.min(1,Math.max(0,-r.top/(r.height*.75)))};
 b.to(base,RM?0:2400,()=>{hero.classList.add('settled')});
 addEventListener('scroll',settle,{passive:true});
 hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();target.x=((e.clientX-r.left)/r.width-.5)*.05;target.y=((e.clientY-r.top)/r.height-.5)*.04},{passive:true});
 hero.addEventListener('pointerleave',()=>{target.x=0;target.y=0});
 if(!RM){(function loop(){if(hero.classList.contains('settled')){cur.x+=(target.x-cur.x)*.06;cur.y+=(target.y-cur.y)*.06;const want=base+(1-base)*scrollT;b.t+=(want-b.t)*.08;b.spin=.3*(1-scrollT);b.par=[cur.x,cur.y];b.draw()}requestAnimationFrame(loop)})()}
}

/* ---- inner page headers: the same four pieces, placed in a different position on every page ---- */
const POS={'/perspective/':.18,'/expertise/':.46,'/approach/':.3,'/our-story/':.72};const SKIP=['/contact/','/thinking/'];
const ph=document.querySelector('header.ph');
const path0=location.pathname.replace(/index\.html$/,'');
if(ph&&!ph.querySelector('.phart')&&SKIP.indexOf(path0)<0){
 const path=path0;let t=POS[path];
 if(t===undefined&&/^\/thinking\/.+/.test(path))t=.86;
 if(t===undefined)t=.94;
 const g=ph.dataset.g||'crm';const wrap=document.createElement('div');wrap.className='phart';wrap.setAttribute('aria-hidden','true');
 const sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','-.9 -.9 1.8 1.8');wrap.appendChild(sv);ph.appendChild(wrap);ph.classList.add('has-art');
 const b=board(sv,g,{t:Math.max(0,t-.16),spin:-.2});b.to(t,RM?0:1800);
 const onS=()=>{const r=ph.getBoundingClientRect();const k=Math.min(1,Math.max(0,-r.top/r.height));b.t=t+(1-t)*k*.6;b.draw()};
 setTimeout(()=>addEventListener('scroll',onS,{passive:true}),1900);
}

/* ---- home selector: each situation is a different position of the pieces ---- */
const am=document.querySelector('.answer .am');
if(am){const sv=document.createElementNS(NS,'svg');sv.setAttribute('class','amc');sv.setAttribute('viewBox','-.9 -.9 1.8 1.8');sv.setAttribute('aria-hidden','true');am.appendChild(sv);
 const b=board(sv,'white',{t:0,blur:.01,dy:.012});
 document.querySelectorAll('#chips button').forEach((btn,i)=>btn.addEventListener('click',()=>b.to((i+1)/8,900)));
}

/* ---- approach, working with us: the bigger the commitment, the more complete the square ---- */
document.querySelectorAll('.wgrid .wsc').forEach((c,i,all)=>{const sv=document.createElementNS(NS,'svg');sv.setAttribute('class','wcb');sv.setAttribute('viewBox','-.85 -.85 1.7 1.7');sv.setAttribute('aria-hidden','true');c.innerHTML='';c.appendChild(sv);
 const b=board(sv,'crm',{t:0,blur:.008,dy:.01,dx:.004});const t=all.length>1?i/(all.length-1):1;
 const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();setTimeout(()=>b.to(t,1400),i*120)}},{threshold:.6});io.observe(c)});

/* ---- contact: the pieces close into the square as the form is filled in ---- */
const fm=document.getElementById('formM'),form=document.getElementById('form');
if(fm&&form){const sv=document.createElementNS(NS,'svg');sv.setAttribute('class','fmc');sv.setAttribute('viewBox','-.9 -.9 1.8 1.8');sv.setAttribute('aria-hidden','true');fm.parentNode.insertBefore(sv,fm);
 const b=board(sv,'crm',{t:.05});const req=[...form.querySelectorAll('input:not([type=hidden]):not([name=_gotcha]),textarea,select')].filter(x=>x.type!=='checkbox'&&x.type!=='radio'||x.name==='topic');
 const upd=()=>{const names=new Set(),done=new Set();req.forEach(x=>{names.add(x.name);if((x.type==='radio'||x.type==='checkbox')?x.checked:x.value.trim())done.add(x.name)});b.to(.05+.95*done.size/Math.max(1,names.size),900)};
 form.addEventListener('input',upd);form.addEventListener('change',upd);upd();
}
})();
