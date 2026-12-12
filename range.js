/* More & Other: the range. Three of the five families need a little code.
   CUT    photographs taken apart along the board's seams     <figure class="cutp" data-src data-v="whole|open|lift">
   FIGURE headlines and numbers sliced along one seam          <h1 class="slice">
   SEAM   is drawn in the page (inline SVG); BOARD lives in card.js; DOCUMENT is photographed.
   No SVG filters anywhere (WebKit drops them in small user units); everything is drawn at x1000. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
/* the closed square, x1000, centred on 0: piece 1 top left, 2 lower left, 3 the small triangle, 4 lower right */
const SQ=[[[144.2,-161.5],[-47.3,-329],[-328.9,-329.2],[-329,-0.2]],[[-329,-0.2],[-329.2,328.9],[47.3,329],[144.2,-161.5]],[[-47.3,-329],[329,0.2],[329.2,-328.9]],[[329,0.2],[144.2,-161.5],[47.3,329],[328.9,329.2]]];
const R=329.1;
const cen=q=>{let x=0,y=0;q.forEach(p=>{x+=p[0];y+=p[1]});return [x/q.length,y/q.length]};
const pts=q=>q.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
const el=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
let uid=0;

/* CUT: one photograph, four pieces.
   whole = the seams engraved as fine lines; open = the pieces eased apart; lift = the small triangle lifted off, showing the persimmon beneath */
function cut(fig){
 if(fig.dataset.done)return;fig.dataset.done=1;
 const v=fig.dataset.v||'whole',src=fig.dataset.src,ar=fig.dataset.ar||'xMidYMid slice';
 const gap=v==='open'?22:0, pad=v==='lift'?110:(v==='open'?40:0);
 const id='cp'+(uid++);
 const vb=[-R-pad,-R-pad-(v==='lift'?30:0),2*(R+pad),2*(R+pad)+(v==='lift'?30:0)];
 const svg=el('svg',{viewBox:vb.join(' '),'aria-hidden':'true',preserveAspectRatio:'xMidYMid meet'});
 const defs=el('defs',{});svg.appendChild(defs);
 const seam=getComputedStyle(fig).getPropertyValue('--seam').trim()||'#F6F1E7';
 const under=getComputedStyle(fig).getPropertyValue('--under').trim()||'#E8613A';
 SQ.forEach((q,i)=>{const c=el('clipPath',{id:id+i,clipPathUnits:'userSpaceOnUse'});c.appendChild(el('polygon',{points:pts(q)}));defs.appendChild(c)});
 const off=SQ.map(q=>{const c=cen(q),L=Math.hypot(c[0],c[1])||1;return [c[0]/L*gap,c[1]/L*gap]});
 if(v==='lift'){
  svg.appendChild(el('polygon',{points:pts(SQ[2]),fill:under}));
 }
 SQ.forEach((q,i)=>{
  const g=el('g',{});
  if(v==='lift'&&i===2){
   /* shadow first, then the lifted piece: moved up and out along its hinge, turned a little */
   const sh=el('polygon',{points:pts(q),fill:'rgba(4,8,70,.18)',transform:'translate(48 -6) rotate(-24 329 -329)'});
   const sh2=el('polygon',{points:pts(q),fill:'rgba(4,8,70,.10)',transform:'translate(62 10) rotate(-24 329 -329)'});
   svg.append(sh2,sh);
   g.setAttribute('transform','translate(26 -40) rotate(-24 329 -329)');
  } else if(gap){g.setAttribute('transform',`translate(${off[i][0].toFixed(1)} ${off[i][1].toFixed(1)})`)}
  const im=el('image',{x:-R,y:-R,width:2*R,height:2*R,preserveAspectRatio:ar,'clip-path':`url(#${id+i})`});
  im.setAttribute('href',src);im.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',src);
  g.appendChild(im);
  if(v==='whole'){g.appendChild(el('polygon',{points:pts(q),fill:'none',stroke:seam,'stroke-width':5,'stroke-linejoin':'round'}))}
  svg.appendChild(g);
 });
 if(v==='whole'){svg.appendChild(el('rect',{x:-R,y:-R,width:2*R,height:2*R,fill:'none',stroke:seam,'stroke-width':8}))}
 fig.prepend(svg);
}

/* FIGURE: a headline sliced along a seam. The right-hand part slips down the cut by a fraction of an em.
   The seam's angle is the board's own: the long cut through the square leans 11 degrees from upright. */
const LEAN=Math.tan(11.2*Math.PI/180);
function slice(h){
 if(!h.dataset.txt){h.dataset.txt=h.innerHTML;
  h.innerHTML=`<span class="sl-a">${h.dataset.txt}</span><span class="sl-b" aria-hidden="true">${h.dataset.txt}</span><span class="sl-c" aria-hidden="true"></span>`}
 const a=h.querySelector('.sl-a'),b=h.querySelector('.sl-b'),c=h.querySelector('.sl-c');
 const W=a.offsetWidth,H=a.offsetHeight;if(!W)return;
 /* where the slipped half is switched off (phone headers), the headline stays whole */
 if(getComputedStyle(b).display==='none'){a.style.clipPath='';return}
 const at=parseFloat(h.dataset.at||'.56'),x0=W*at+H*LEAN/2,x1=W*at-H*LEAN/2;
 a.style.clipPath=`polygon(0 -20%, ${x0}px -20%, ${x1}px 120%, 0 120%)`;
 b.style.clipPath=`polygon(${x0}px -20%, 100% -20%, 100% 120%, ${x1}px 120%)`;
 /* the cut itself, a fine line run a little past the type */
 const e=Math.min(40,H*.14),w=Math.max(2,H*.007);c.style.top=(-e)+'px';c.style.height=(H+2*e)+'px';c.style.clipPath=`polygon(${x0+e*LEAN}px 0, ${x0+e*LEAN+w}px 0, ${x1-e*LEAN+w}px ${H+2*e}px, ${x1-e*LEAN}px ${H+2*e}px)`;
}
function slices(){document.querySelectorAll('.slice').forEach(slice)}

/* SEAM: the construction drawing. The open triangle, dashed, behind the closed square, drawn in fine line; the small triangle filled persimmon */
const TRI=[[[-500,288.7],[-245.5,288.7],[-33.5,103.4],[-250,-144.3]],[[-250,-144.3],[-33.5,103.4],[250,-144.3],[0,-577.4]],[[-245.5,288.7],[254.5,288.7],[38,40.9]],[[254.5,288.7],[500,288.7],[250,-144.3],[38,40.9]]];
function construct(line,acc){
 const svg=el('svg',{viewBox:'-560 -640 1120 1000','aria-hidden':'true'});
 TRI.forEach(q=>svg.appendChild(el('polygon',{points:pts(q),fill:'none',stroke:line,'stroke-width':3,'stroke-dasharray':'10 12',opacity:.55})));
 const g=el('g',{transform:'translate(0 -150)'});
 SQ.forEach((q,i)=>g.appendChild(el('polygon',{points:pts(q),fill:i===2?acc:'none',stroke:line,'stroke-width':4,'stroke-linejoin':'round'})));
 svg.appendChild(g);return svg;
}
function chapters(){
 const ph=document.querySelector('header.ph');
 document.querySelectorAll('.chap.fam-seam').forEach(c=>{if(c.querySelector('.chs'))return;const s=construct('#19172A','#E8613A');s.setAttribute('class','chs');c.appendChild(s)});
 document.querySelectorAll('.chap.fam-cut').forEach(c=>{if(c.querySelector('.chc')||!ph||!ph.dataset.chapimg)return;
  const f=document.createElement('figure');f.className='cutp chc';f.dataset.src=ph.dataset.chapimg;f.dataset.v='open';f.setAttribute('aria-hidden','true');c.appendChild(f);cut(f)});
}
function init(){
 chapters();
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cut(e.target);io.unobserve(e.target)}}),{rootMargin:'600px 0px'}):null;
 document.querySelectorAll('.cutp').forEach(f=>io?io.observe(f):cut(f));
 slices();
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(slices);
 let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(slices,120)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.MORange={cut,slice,SQ,construct};
})();
