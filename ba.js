/* Find Your Advantage: Brand Value Assessment and Opportunity Snapshot request.
   Arithmetic is deterministic and runs in the browser. Nothing entered here is stored or sent
   unless the visitor submits one of the forms, and analytics never receive figures. */
(function(){'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var FORM_ENDPOINT='https://formspree.io/f/mjyrgrwp';
var FALLBACK_EMAIL='chris@moreandother.com';
function consent(){try{var c=JSON.parse(localStorage.getItem('mo-consent')||'null');return !!(c&&c.an)}catch(e){return false}}
function track(ev,data){try{if(!consent())return;(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev,page_path:location.pathname},data||{}))}catch(_){}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function entry(){var m=location.search.match(/[?&]from=([\w-]{1,40})/);return m?m[1]:'direct'}
function copyText(t,out){function fallback(){out.textContent='Copying isn’t available in this browser. Select the text of the report and copy it instead.'}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){out.textContent='Copied to your clipboard.'},fallback)}else fallback()}
function validEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)}
function refId(pre){var d=new Date(),a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',s='';var buf=new Uint8Array(4);(window.crypto||{getRandomValues:function(x){for(var i=0;i<x.length;i++)x[i]=Math.floor(Math.random()*256);return x}}).getRandomValues(buf);for(var i=0;i<4;i++)s+=a[buf[i]%a.length];
  return pre+'-'+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+s}
function post(fd){return fetch(FORM_ENDPOINT,{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw new Error('send');return r})}

/* =================== hub =================== */
if($('#hub')){track('advantage_hub_viewed',{entry_route:entry()})}

/* =================== assessment =================== */
var A=$('#assess');
if(A){(function(){
 var MODELS={
  b2b:{a:'Win rate when buyers already knew you',b:'Win rate when they didn’t',h:'Out of every 100 deals, how many do you win?',k:'buyers who already know you',opp:'deals and tenders',metric:'win rate'},
  b2c:{a:'Purchase rate when people already preferred you',b:'Purchase rate when they didn’t',h:'Out of every 100 shoppers, how many buy from you?',k:'people who already prefer you',opp:'chances to sell',metric:'purchase rate'},
  sub:{a:'Trials that convert when people already knew you',b:'Trials that convert when they didn’t',h:'Out of every 100 trials or sign-ups, how many become paying customers?',k:'people who already know you',opp:'trials and sign-ups',metric:'conversion rate'},
  mixed:{a:'Purchase or win rate when people already preferred you',b:'Purchase or win rate when they didn’t',h:'Out of every 100 chances to sell, how many do you win?',k:'people who already prefer you',opp:'chances to sell',metric:'purchase or win rate'}
 };
 var SCOPES={one:'One brand or business',portfolio:'Several brands',unit:'One product line or business unit',market:'One market or region',newbiz:'A new business or proposition'};
 var GOALS={choice:'Win customers and grow share',price:'Protect margin and pricing',newmkt:'Enter a new market or launch something new',position:'Reposition or compete differently'};
 var CUR=['USD','GBP','EUR','ILS','Other'],PCT='percentage points';
 var step=1,started=false,built=false,shift=10,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var F=function(id){return $('#f-'+id)};
 function raw(id){var el=F(id);return el?el.value.trim():''}
 function setVal(id,v){var el=F(id);if(el)el.value=v}
 function radio(name){var r=$('input[name="'+name+'"]:checked',A);return r?r.value:''}
 function parse(id,signedOk){var s=raw(id).replace(/[\s,£$€₪%]/g,'').replace(/^−/,'-');if(s==='')return {blank:true};var n=Number(s);if(!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)||!isFinite(n))return {bad:true};return {n:n}}
 function fmt(n,d){return new Intl.NumberFormat('en-GB',{maximumFractionDigits:d==null?1:d}).format(n)}
 function signed(n,d){var r=Number(n.toFixed(d==null?1:d));return (r>0?'+':r<0?'−':'')+fmt(Math.abs(r),d)}
 function and(l){return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1]}
 function fieldError(id,msg){var el=F(id);if(!el)return;var w=el.closest('.fd'),er=$('.er',w);if(msg){w.setAttribute('data-bad','');el.setAttribute('aria-invalid','true');er.textContent=msg}else{w.removeAttribute('data-bad');el.removeAttribute('aria-invalid');er.textContent=''}}
 function pct(id,off){if(off){fieldError(id,'');return null}var p=parse(id);if(p.bad){fieldError(id,'Enter a percentage between 0 and 100.');return null}if(p.blank){fieldError(id,'');return null}if(p.n<0||p.n>100){fieldError(id,'Enter a percentage between 0 and 100.');return null}fieldError(id,'');return p.n}
 function three(sign,pos,neg,zero){return sign>0?pos:sign<0?neg:zero}
 function amt(id,positive,off,signedOk){if(off){fieldError(id,'');return null}var p=parse(id);if(p.bad){fieldError(id,signedOk?'Enter an amount, for example 5000 or −5000.':'Enter an amount, for example 120000.');return null}if(p.blank){fieldError(id,'');return null}if(p.n<0&&!signedOk){fieldError(id,'This can’t be negative.');return null}if(positive&&p.n===0){fieldError(id,'This needs to be more than zero.');return null}fieldError(id,'');return p.n}
 function money(n){var c=raw('cur'),o={maximumFractionDigits:0},big=Math.abs(n)>=1e6;if(big){n=n/1e6;o={maximumFractionDigits:2}}if(c!=='Other'&&CUR.indexOf(c)>=0){o.style='currency';o.currency=c;o.currencyDisplay='narrowSymbol';o.minimumFractionDigits=0}return new Intl.NumberFormat('en-GB',o).format(n)+(big?'&nbsp;million':'')}
 function smoney(n){return (n>0?'+':n<0?'−':'')+money(Math.abs(n))}
 function plain(h){return h.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()}

 function labels(){var m=MODELS[raw('model')]||MODELS.b2b,idx=radio('pbasis')==='index';
  $('#lb-ca').textContent=m.a;$('#lb-cb').textContent=m.b;$('#h-ca').textContent=m.h;
  $('#lb-pa').textContent=idx?'Your price index':'What customers pay you, after discounts';$('#lb-pb').textContent=idx?'The index you’re comparing with':'What a similar alternative costs';
  $('#h-pa').textContent=idx?'Both indices need the same weighting. An index has no currency, so it can’t be turned into revenue.':'For the same thing, whether that’s a unit, a contract or a year.';
  ['choice','price','perm'].forEach(function(k){var none=radio('m-'+k)==='none';$('#in-'+k).hidden=none;$('#nm-'+k).hidden=!none;$('#ec-'+k).hidden=none||(k==='price'&&idx)});
  $('#ec-none').hidden=!!$$('.ec:not([hidden])',A).length}

 function compute(){
  var mc=radio('m-choice'),mp=radio('m-price'),me=radio('m-perm'),idx=radio('pbasis')==='index',nc=mc==='none',np=mp==='none',ne=me==='none';
  var a=pct('ca',nc),b=pct('cb',nc),p=amt('pa',false,np),q=amt('pb',true,np),e=pct('ea',ne),g=pct('eb',ne);
  var n=amt('n',false,nc),v=amt('v',false,nc),u=pct('u',nc),pv=amt('pv',false,idx||np),pd=amt('pd',false,idx||np,true),en=amt('en',false,ne),ev=amt('ev',false,ne);
  var r={a:a,b:b,p:p,q:q,e:e,g:g,n:n,v:v,u:u,pv:pv,pd:pd,en:en,ev:ev,mc:mc,mp:mp,me:me};
  r.c=!nc&&a!==null&&b!==null;r.pr=!np&&p!==null&&q!==null;r.pe=!ne&&e!==null&&g!==null;
  r.cgap=r.c?a-b:null;r.pgap=r.pr?(p/q-1)*100:null;r.egap=r.pe?e-g:null;
  r.max=u!==null?Math.min(20,u):20;if(shift>r.max)shift=r.max;r.s=shift;
  r.scen=r.c&&n!==null&&v!==null;if(r.scen){r.wins=n*(r.s/100)*(r.cgap/100);r.rev=r.wins*v}
  r.pscen=pv!==null&&pd!==null;if(r.pscen)r.prev=pv*pd;
  r.escen=r.pe&&en!==null&&ev!==null;if(r.escen){r.ewins=en*(r.egap/100);r.erev=r.ewins*ev}
  r.count=[r.c,r.pr||r.pscen,r.pe].filter(Boolean).length;
  return r}

 function reading(r,goal){var m=MODELS[raw('model')]||MODELS.b2b,out=[],first='';
  
  if(r.c){first=three(r.cgap,'Your figures suggest that people who already know your brand are more likely to choose you.','Your figures suggest that people who knew your brand beforehand chose it less often, which is worth understanding before you invest in being better known.','Your figures show no difference in '+m.metric+' between people who knew your brand and people who didn’t.')}
  var pp=r.pr&&r.pgap>0.05,ep=r.pe&&r.egap>0,also=r.c&&r.cgap>0;
  var tail=pp&&ep?'customers may be willing to pay more for what you sell, and to try something new with your name on it.':pp?'customers may be willing to pay more for what you sell.':ep?'people may be more willing to try something new with your name on it.':'';
  var lead=first;
  if(tail)lead+=(lead?' They also suggest that ':'Your figures suggest that ')+tail;
  var negs=[];if(r.pr&&r.pgap<-0.05)negs.push('customers pay you less than they’d pay for the alternative');if(r.pe&&r.egap<0)negs.push('your brand made the new idea less appealing');
  if(negs.length)lead+=(lead?' On the other side, ':'Your figures show that ')+and(negs)+'.';
  var flat=[];if(r.pr&&Math.abs(r.pgap)<=0.05)flat.push('your prices are level');if(r.pe&&r.egap===0)flat.push('adding your brand made no difference to the new idea');
  if(flat.length)lead+=' '+and(flat).replace(/^./,function(c){return c.toUpperCase()})+'.';
  if(lead.trim())out.push('<p>'+lead.trim()+'</p>');
  var G={choice:['grow market share','finding out what makes people choose your brand and how to reach more of them','c','Choice'],
   price:['protect margin','finding out what customers value in your offer and why discounts are being given','pr','Price'],
   newmkt:['enter a new market or launch a proposition','testing whether customers will pay you for it, because people often like an idea they’d never buy','pe','Permission'],
   position:['reposition the business','working out what customers would value that your competitors couldn’t easily claim',null,null]}[goal];
  var gs='As you want to '+G[0]+', we’d start by '+G[1]+'.';
  if(G[2]&&!r[G[2]])gs+=' You haven’t explored '+G[3]+' yet, so we’d begin with that.';
  out.push('<p>'+gs+'</p>');return out.join('')}

 function sales(w){return w===0?'no change in sales':fmt(Math.abs(w))+(w<0?' fewer ':' more ')+(Math.abs(w)===1?'sale':'sales')}
 function choiceWork(r,m){return fmt(r.n,0)+' '+m.opp+' a year × '+fmt(r.s)+'% × '+fmt(r.cgap)+' '+PCT+' is '+sales(r.wins)+', at '+money(r.v)+' each.'}
 function tag(cls,t){return '<span class="tg '+cls+'">'+t+'</span>'}
 function src(md){return md==='est'?tag('tg-e','Your estimate'):tag('tg-o','Observed data')}
 function pillar(k,g,nm,line,o){
  var h='<article class="bp '+g+'"><h3>'+nm+'</h3><p class="bp-l">'+line+'</p>';
  if(o.rev!=null)h+='<p class="bp-v" id="v-'+k+'">'+smoney(o.rev)+'</p><p class="bp-u">'+(o.rev<0?'Lower':o.rev>0?'Potential':'No change in')+' revenue a year</p><p class="bp-t">'+tag('tg-m','Modelled scenario')+'</p>';
  else if(o.gap)h+='<p class="bp-v">'+o.gap+'</p><p class="bp-u">'+o.unit+'</p><p class="bp-t">'+src(o.md)+'</p>'+(o.add?'<p class="bp-n">'+o.add+'</p><button type="button" class="tb" data-go="5">Add the&nbsp;economics</button>':'');
  else h+='<p class="bp-v bp-0">Not explored&nbsp;yet</p><p class="bp-n">'+o.need+'</p><button type="button" class="tb" data-go="'+o.step+'">Add '+nm+'&nbsp;figures</button>';
  return h+'</article>'}
 function row(nm,md,told,model,more){return '<div class="bw"><h4>'+nm+'</h4><div>'+src(md)+'<p>'+told+'</p></div><div>'+tag('tg-m','Modelled scenario')+model+'</div><div>'+tag('tg-n','More evidence needed')+'<p>'+more+'</p></div></div>'}

 function render(){labels();var r=compute(),m=MODELS[raw('model')]||MODELS.b2b,idx=radio('pbasis')==='index';A._r=r;if(!built)return;
  var nm=raw('name'),sell=raw('scopeNote'),pp=idx?'a price index of '+fmt(r.p||0,2)+' against '+fmt(r.q||0,2):null;
  var H='<div class="wrap"><p class="u-k">'+[nm||'Your business',sell].filter(Boolean).map(esc).join(', ')+'</p><h2 id="rp-t" tabindex="-1">Your brand’s commercial potential</h2></div>';
  if(!r.count){$('#report-body').innerHTML=H+'<div class="wrap"><p class="bv-none">There’s nothing to show at the moment. Add figures or estimates for Choice, Price or Permission above and your results will appear&nbsp;here.</p></div>';return}
  H+='<div class="bps">'+
   pillar('c','g-saf','Choice','Winning more of the demand that already&nbsp;exists',{rev:r.scen?r.rev:null,gap:r.c?signed(r.cgap)+' points':'',unit:'Difference in '+m.metric+' when people already know&nbsp;you',md:r.mc,add:'Add your yearly chances to sell and what each sale is worth to see this as&nbsp;revenue.',need:'You’d need a '+m.metric+' for people who already know you, and one for people who&nbsp;don’t.',step:2})+
   pillar('p','g-per','Price','Being paid more for what makes you&nbsp;different',{rev:r.pscen?r.prev:null,gap:r.pr?signed(r.pgap)+'%':'',unit:'What customers pay you compared with the&nbsp;alternative',md:r.mp,add:idx?'':'Add your yearly sales and a price change to see this as&nbsp;revenue.',need:'You’d need what customers pay you and what a similar alternative&nbsp;costs.',step:3})+
   pillar('e','g-ros','Permission','Selling something new to people who trust&nbsp;you',{rev:r.escen?r.erev:null,gap:r.pe?signed(r.egap)+' points':'',unit:'Difference in interest with your name&nbsp;on&nbsp;it',md:r.me,add:'Add how many customers you could offer it to and what they’d spend to see this as&nbsp;revenue.',need:'You’d need to know how many people want a new idea with your name on it, and&nbsp;without.',step:4})+'</div>';
  H+='<div class="wrap bv-r"><div class="bv-s"><h3>What your figures&nbsp;suggest</h3><div>'+reading(r,raw('goal')||'choice')+'</div></div>';
  var W='';
  if(r.c)W+=row('Choice',r.mc,m.a+': '+fmt(r.a)+'%.<br>'+m.b+': '+fmt(r.b)+'%.',r.scen?'<label class="bv-sl" for="sc-s">If <b id="sc-o">'+fmt(r.s)+'%</b> of your chances to sell moved to '+m.k+'</label><input type="range" id="sc-s" min="0" max="'+r.max+'" step="1" value="'+r.s+'"><p id="sc-k">'+choiceWork(r,m)+'</p>':'<p>Nothing yet. This needs your yearly chances to sell and what each sale is&nbsp;worth.</p>','Whether the two groups were alike in size, sector and channel, and how much of the gap is down to your&nbsp;brand.');
  if(r.pr||r.pscen)W+=row('Price',r.mp,r.pr?(idx?pp.replace(/^a/,'A'):'Customers pay you '+money(r.p)+', against '+money(r.q)+' for the alternative')+'.':'You haven’t compared your price with an alternative.',r.pscen?'<p>'+fmt(r.pv,0)+' sales a year × '+money(r.pd)+' a sale is '+smoney(r.prev)+', if you sold the same&nbsp;number.</p>':'<p>Nothing yet. '+(idx?'An index can’t be turned into&nbsp;revenue.':'This needs your yearly sales and a price change to&nbsp;explore.')+'</p>','How many customers you’d lose or gain at the new price, and what they believe they’re paying&nbsp;for.');
  if(r.pe)W+=row('Permission',r.me,fmt(r.e)+'% wanted the new idea with your name on it, and '+fmt(r.g)+'% without.',r.escen?'<p>'+fmt(r.en,0)+' customers × '+fmt(r.egap)+' '+PCT+' is '+sales(r.ewins)+', at '+money(r.ev)+' a year each. This is the part your name&nbsp;adds.</p>':'<p>Nothing yet. This needs how many customers you could offer it to and what they’d&nbsp;spend.</p>',radio('etype')==='commit'?'Whether the result holds with a larger group, and what the new offer would cost to&nbsp;deliver.':'Whether people would pay. More people say they’re interested than go on to buy, so this figure is likely to be&nbsp;high.');
  H+='<div class="bws"><h3>What’s behind the&nbsp;numbers</h3>'+W+'</div>';
  H+='<details class="bv-how"><summary>How we work these&nbsp;out</summary><div><p><b>Choice</b> compares your '+m.metric+' among '+m.k+' with everyone else. The scenario multiplies your yearly chances to sell by the share that moves, then by that difference, then by revenue per&nbsp;sale.</p><p><b>Price</b> divides what customers pay you by what the alternative costs. The scenario multiplies yearly sales by the price change and assumes the number of sales stays the&nbsp;same.</p><p><b>Permission</b> compares interest in a new idea with and without your name on it. The scenario multiplies the customers you could offer it to by that difference, then by what each would&nbsp;spend.</p><p>All figures are revenue before costs. The three can overlap, so we don’t add them&nbsp;together.</p></div></details>';
  H+='<p class="bv-d">This is an exploration of commercial potential based on the figures you entered. It isn’t a formal brand valuation or a guarantee of future&nbsp;revenue.</p></div>';
  $('#report-body').innerHTML=H;
  var sl=$('#sc-s');if(sl)sl.addEventListener('input',function(){shift=Number(sl.value);var x=compute();A._r=x;$('#sc-o').textContent=fmt(x.s)+'%';$('#sc-k').innerHTML=choiceWork(x,m);$('#v-c').innerHTML=smoney(x.rev)})}

 function summary(){var o=['More & Other: Brand Value Assessment'];$$('.u-k,.bp,.bv-s,.bw,.bv-d',$('#report-body')).forEach(function(x){if(x.matches('.bw,.bp')){o.push('');[].forEach.call(x.children,function(c){if(!c.matches('button')){var t=plain(c.innerHTML);if(t)o.push(t)}})}else{o.push('');o.push(plain(x.innerHTML))}});return o.join('\n')}
 function props(r){return {model:raw('model'),scope:raw('scope'),priority:raw('goal'),valid_lenses:r.count,entry_route:entry()}}

 function bad(s){return $('[data-bad] input',$('#st-'+s))}
 function go(n,quiet){step=n;for(var i=1;i<=5;i++){$('#st-'+i).hidden=i!==n;var b=$('#pg-'+i);if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.parentNode.toggleAttribute('data-done',i<n)}
  $('#pg-n').textContent='Step '+n+' of 5';$('#bk').hidden=n===1;$('#nx').hidden=n===5;$('#build').hidden=n!==5;$('#build-st').textContent='';
  if(!quiet){$('#af').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});$('h2',$('#st-'+n)).focus({preventScroll:true});track('assessment_step',{step:n})}}
 A.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b)go(Number(b.getAttribute('data-go')))});
 $('#nx').addEventListener('click',function(){var x=bad(step);if(x){x.focus();return}go(step+1)});
 $('#bk').addEventListener('click',function(){go(step-1)});
 $('#af').addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches('input[type=text]')){e.preventDefault();(step<5?$('#nx'):$('#build')).click()}});
 function changed(e){if(!e.target.closest('#af'))return;if(!started){started=true;track('assessment_start',{entry_route:entry()})}render()}
 A.addEventListener('input',changed);A.addEventListener('change',function(e){if(!e.target.matches('input[type=text],input[type=range]'))changed(e)});
 $('#build').addEventListener('click',function(){var r=compute();for(var i=1;i<=5;i++){var x=bad(i);if(x){go(i);x.focus({preventScroll:true});return}}
  if(!r.count){$('#build-st').textContent='Add figures or estimates for at least one of Choice, Price or Permission to see your results.';return}
  var first=!built;built=true;render();$('#report').hidden=false;$('#report').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});$('#rp-t').focus({preventScroll:true});track('assessment_built',props(r));if(first)track('assessment_result_viewed',props(r))});
 $('#cp').addEventListener('click',function(){copyText(summary(),$('#cp-st'));track('assessment_copied',props(A._r))});
 $('#pr').addEventListener('click',function(){window.print()});
 $('#dq-open').addEventListener('click',function(){track('assessment_enquiry_started',props(A._r))});
 go(1,true);render();
})()}

/* =================== Snapshot =================== */
var S=$('#snap');
if(S){(function(){
 track('snapshot_viewed',{entry_route:entry()});
 var f=$('#rq-form'),started=false;
 f.addEventListener('focusin',function(){if(!started){started=true;track('snapshot_request_started',{entry_route:entry()})}});
 function err(el,msg){var w=el.closest('.fd'),er=$('.er',w);if(msg){w.setAttribute('data-bad','');el.setAttribute('aria-invalid','true');er.textContent=msg}else{w.removeAttribute('data-bad');el.removeAttribute('aria-invalid');er.textContent=''}}
 function errSet(fs,msg){var er=$('.er',fs);if(msg){fs.setAttribute('data-bad','');er.textContent=msg}else{fs.removeAttribute('data-bad');er.textContent=''}}
 function picked(){return [].map.call(f.querySelectorAll('input[name=ambition_choice]:checked'),function(x){return x.value})}
 function capAmb(){var n=picked().length;[].forEach.call(f.querySelectorAll('input[name=ambition_choice]'),function(x){var off=n>=2&&!x.checked;x.disabled=off;x.closest('.op').toggleAttribute('data-off',off)});$('#h-rq-amb').textContent=n>=2?'Two chosen. Untick one to change your choice.':'Choose up to two.'}
 f.addEventListener('change',function(e){var t=e.target;if(t.name==='ambition_choice'){capAmb();if(picked().length)errSet($('#rq-amb'),'')}var o=$('#rq-out');if(o.classList.contains('err')&&!f.querySelector('[data-bad]')){o.classList.remove('err');o.textContent=''}});
 function normUrl(v){v=v.trim();if(!v)return '';if(!/^https?:\/\//i.test(v))v='https://'+v;try{var u=new URL(v);if(!/\.[a-z]{2,}$/i.test(u.hostname))return null;return u.href}catch(e){return null}}
 f.addEventListener('submit',function(e){e.preventDefault();var out=$('#rq-out');out.classList.remove('err');out.textContent='';
  var req=[['rq-name','Please add your name.'],['rq-email','Please check your email address.'],['rq-company','Please add the company or brand.'],['rq-url','Please add a website, for example company.com.']];
  var first=null;
  req.forEach(function(x){var el=$('#'+x[0]),v=el.value.trim(),ok=!!v;
   if(ok&&x[0]==='rq-email'){ok=validEmail(v);if(ok&&/^(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|me|mac|aol|proton|protonmail|gmx|yandex|btinternet|sky|virginmedia|talktalk)\.[a-z.]+$/.test(v.split('@').pop().toLowerCase())){err(el,'Please use your work email address.');if(!first)first=el;return}}
   if(ok&&x[0]==='rq-url'){var u=normUrl(v);ok=!!u;if(ok)el.value=u}
   err(el,ok?'':x[1]);if(!ok&&!first)first=el});
  var amb=picked();
  errSet($('#rq-amb'),amb.length?'':'Please choose at least one place for us to look first.');if(!amb.length&&!first)first=$('#rq-amb input');
  if(first){first.focus();out.classList.add('err');out.textContent='Please check the highlighted fields.';return}
  if($('[name=_gotcha]',f).value)return;
  var ref=refId('OPS'),fd=new FormData(f);fd.delete('ambition_choice');fd.append('would_like_to_explore',amb.join('; '));fd.append('request_id',ref);fd.append('topic','Opportunity Snapshot');fd.append('origin','snapshot / '+entry());fd.append('status','new');fd.append('_subject','Snapshot request '+ref+': '+$('#rq-company').value.trim());
  var btn=$('button[type=submit]',f);btn.disabled=true;out.textContent='Sending…';
  post(fd).then(function(){track('snapshot_requested',{entry_route:entry(),explore:amb.join('; ')});
   var c=$('#rq-done');
   f.hidden=true;$('.rq-h',S.parentNode).hidden=true;c.hidden=false;$('h2',c).focus({preventScroll:true});$('#request').scrollIntoView({block:'start'})})
  .catch(function(){btn.disabled=false;out.classList.add('err');out.innerHTML='Sorry, your request didn’t send, and nothing has reached us. Please try again, or email <a href="mailto:'+FALLBACK_EMAIL+'?subject=Opportunity%20Snapshot%20request">'+FALLBACK_EMAIL+'</a> with your company, website and where you’d like us to look first.'})});
})()}
})();
