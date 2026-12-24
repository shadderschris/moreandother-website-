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
 var EX={name:'Example technology brand',scope:'one',scopeNote:'',model:'b2b',goal:'choice',ca:'40',cb:'20',pbasis:'money',pa:'120000',pb:'100000',ea:'48',eb:'32',etype:'stated',n:'500',v:'120000',u:'',pv:'',pd:'',cur:'USD','m-choice':'actual','m-price':'actual','m-perm':'actual',shift:10};
 var TEXT=['name','scope','scopeNote','model','goal','ca','cb','pa','pb','ea','eb','n','v','u','pv','pd','cur'],RADIOS=['pbasis','etype','m-choice','m-price','m-perm'];
 var MODELS={
  b2b:{a:'Win rate where the buying group knew you before first contact',b:'Win rate where it didn’t',d:'Compare deals where buyers already knew your brand with deals where they didn’t, from the same period and for the same offer.',la:'Knew you beforehand',lb:'Didn’t know you',metric:'win rate',opp:'buying opportunities',rates:'win rates',val:'average contract values',perval:'average contract value',perf:'sales performance'},
  b2c:{a:'Purchase rate among people who already preferred your brand',b:'Purchase rate among people with no prior preference',d:'Compare matched customers who preferred your brand before they shopped with those who didn’t, in the same period and for the same offer.',la:'Preferred you beforehand',lb:'No prior preference',metric:'purchase rate',opp:'purchase opportunities',rates:'purchase rates',val:'revenue per sale',perval:'revenue per sale',perf:'what people buy'},
  sub:{a:'Paid conversion where people knew you before the trial',b:'Paid conversion where they didn’t',d:'Compare conversion to a paid plan for matched customers with and without prior familiarity, on the same plan and in the same period.',la:'Knew you before the trial',lb:'Didn’t know you',metric:'paid conversion rate',opp:'trial or sign-up opportunities',rates:'conversion rates',val:'revenue per customer',perval:'revenue per customer',perf:'paid conversion'},
  mixed:{a:'Purchase or win rate with prior brand preference',b:'Purchase or win rate without it',d:'Pick one buying measure you can compare across the business or segment, then split it by whether people preferred your brand beforehand.',la:'Prior preference',lb:'No prior preference',metric:'purchase or win rate',opp:'buying opportunities',rates:'purchase and win rates',val:'revenue per win',perval:'revenue per win',perf:'commercial performance'}
 };
 var SCOPES={one:'One brand or business',portfolio:'Multi-brand portfolio',unit:'Business unit or product line',market:'Specific market or geography',newbiz:'New business or proposition'};
 var GOALS={choice:'Win customers and grow share',price:'Protect margin and pricing',newmkt:'Enter a new market or launch a proposition',position:'Reposition or compete differently'};
 var CUR=['USD','GBP','EUR','ILS','Other'];
 // Research context, chosen to match the commercial model. B2B gets B2B evidence; consumer, subscription and mixed get consumer evidence.
 var SRC={
  b2b:{
   choice:{fig:'81%',txt:'of the purchases studied went to vendors that almost everyone in the buying group knew at the start.',who:'LinkedIn and Bain & Company, The Principles of Buyability (2026)',url:'https://www.linkedin.com/business/marketing/blog/research-and-insights/the-principles-of-buyability-why-strong-deals-stall-and-what-separates-the-vendors-who-get-chosen',lim:'A description of how buying groups behaved. It isn’t an effect size and says nothing about your win rate.'},
   price:{fig:'+14%',txt:'in the dollar value of a B2B opportunity, on average, for every ten-point rise in how buyers rate a supplier on the factors that decide a purchase. Based on 6,107 interviews with B2B decision-makers.',who:'dentsu B2B and B2B International, The Superpowers Index (2025)',url:'https://insight.dentsu.com/2025-superpowers-index/',lim:'A correlation from regression modelling over two years, controlling for company size, country and category. It shows buyers commit more to suppliers they rate highly. It doesn’t tell you what your business could charge.'},
   perm:{fig:'93 B2B brands',txt:'in the Fortune 500 were studied. Those with more extensions into substitute products made higher profits a year later. Unrelated extensions helped up to about four, then profit fell.',who:'Liu, Foscht, Eisingerich and Tsai, Industrial Marketing Management (2018)',url:'https://eprints.whiterose.ac.uk/125943/',lim:'A pattern across large US companies. It doesn’t show how far your brand can stretch.'}
  },
  consumer:{
   choice:{fig:'47% vs 19%',txt:'of brands gained value share in Kantar’s higher and lower Future Power groups, across a validation set of 350 brands.',who:'Kantar, Blueprint for Brand Growth (2024), pp. 36–37',url:'https://www.kantar.com/nl/Campaigns/Blueprint-for-Brand-Growth-en/-/media/5d3d995e3dea4b218cb714a6eda8b23b.ashx#page=19',lim:'Context for how preference relates to growth. It isn’t a target or an expected lift.'},
   price:{fig:'+14% price',txt:'at a UK skincare brand. Revenue rose 7%; a model of the same brand with weaker pricing power suggested 2%.',who:'Google and Kantar, The Effectiveness Equation (2025)',url:'https://business.google.com/uk/think/measurement/pricing-power-marketing-brand-growth/',lim:'One example of pricing power at work. It isn’t a benchmark or a return you should expect.'},
   perm:{fig:'2,134',txt:'effect sizes in a meta-analysis that found parent brand equity and extension fit both raise the odds of an extension succeeding.',who:'Peng, Bijmolt, Völckner and Zhao, Journal of Marketing (2023)',url:'https://doi.org/10.1177/00222429231164654',lim:'No probability of success is assumed for your business.'}
  }
 };
 var NEXT={
  choice:{p:'Competitive Advantage Review',href:'/what-we-do/#advantage',d:'shows which of your advantages customers still choose you for, what competitors have caught up with and where to invest next.'},
  price:{p:'Competitive Advantage Review',href:'/what-we-do/#advantage',d:'shows what customers are paying for and what you’re giving away in discounts.'},
  position:{p:'Brand & Proposition Strategy',href:'/what-we-do/#strategy',d:'agrees what the business should be known for and gives your teams a brief they can use.'},
  newmkt:{p:'Proof of Demand',href:'/what-we-do/#proof-of-demand',d:'asks real customers to buy, so you can decide whether your idea is ready to launch.'}
 };
 var mode='own',stash=null,choiceStore={},lastModel='b2b',started=false,built=false,shift=10;
 var F=function(id){return $('#f-'+id)};
 function raw(id){var el=F(id);return el?el.value.trim():''}
 function setVal(id,v){var el=F(id);if(el)el.value=v}
 function radio(name){var r=$('input[name="'+name+'"]:checked',A);return r?r.value:''}
 function setRadio(name,v){$$('input[name="'+name+'"]',A).forEach(function(r){r.checked=r.value===v})}
 function parse(id,signedOk){var s=raw(id).replace(/[\s,£$€₪%]/g,'').replace(/^−/,'-');if(s==='')return {blank:true};var n=Number(s);if(!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)||!isFinite(n))return {bad:true};return {n:n}}
 function fmt(n,d){return new Intl.NumberFormat('en-GB',{maximumFractionDigits:d==null?1:d}).format(n)}
 function signed(n,d){var r=Number(n.toFixed(d==null?1:d));return (r>0?'+':r<0?'−':'')+fmt(Math.abs(r),d)}
 function money(n){var c=raw('cur');if(c==='Other'||CUR.indexOf(c)<0)return fmt(n,0);return new Intl.NumberFormat('en-GB',{style:'currency',currency:c,currencyDisplay:'narrowSymbol',maximumFractionDigits:0}).format(n)}
 function smoney(n){return (n>0?'+':n<0?'−':'')+money(Math.abs(n))}
 function words(n){return ['No','One','Two','Three'][n]}
 function and(l){return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1]}

 function fieldError(id,msg){var el=F(id);if(!el)return;var w=el.closest('.fd'),er=$('.er',w);if(msg){w.setAttribute('data-bad','');el.setAttribute('aria-invalid','true');er.textContent=msg}else{w.removeAttribute('data-bad');el.removeAttribute('aria-invalid');er.textContent=''}}
 function pct(id,off){if(off){fieldError(id,'');return null}var p=parse(id);if(p.bad){fieldError(id,'Enter a percentage between 0 and 100.');return null}if(p.blank){fieldError(id,'');return null}if(p.n<0||p.n>100){fieldError(id,'Enter a percentage between 0 and 100.');return null}fieldError(id,'');return p.n}
 function amt(id,positive,off,signedOk){if(off){fieldError(id,'');return null}var p=parse(id);if(p.bad){fieldError(id,signedOk?'Enter an amount, for example 5000 or −5000.':'Enter an amount, for example 120000.');return null}if(p.blank){fieldError(id,'');return null}if(p.n<0&&!signedOk){fieldError(id,'This can’t be negative.');return null}if(positive&&p.n===0){fieldError(id,'The comparator must be more than zero.');return null}fieldError(id,'');return p.n}

 function setModelLabels(){var m=MODELS[raw('model')]||MODELS.b2b;$('#lb-ca').textContent=m.a;$('#lb-cb').textContent=m.b;$('#choice-d').textContent=m.d;
  $('#scope-n').textContent=raw('scope')==='portfolio'?'For a portfolio, pick one comparable brand or segment, or a weighted measure you have built on purpose. Averaging unlike markets hides more than it shows.':'Use figures from the same business, market and period.'}
 function setPriceBasis(){var idx=radio('pbasis')==='index';$('#lb-pa').textContent=idx?'Your weighted net-price index':'What customers pay you after discounts';$('#lb-pb').textContent=idx?'The index you’re comparing with':'What they’d pay for a similar alternative';$('#price-h').textContent=idx?'Use like-for-like weighted indices with documented weighting. Currency doesn’t apply to an index.':'After discounts, in the same currency and on the same unit or contract basis.';
  $('#pscn-in').hidden=idx;$('#pscn-ix').hidden=!idx}
 function setModes(){['choice','price','perm'].forEach(function(k){var none=radio('m-'+k)==='none';$('#in-'+k).hidden=none;$('#nm-'+k).hidden=!none})}

 function compute(){
  var mc=radio('m-choice'),mp=radio('m-price'),me=radio('m-perm');
  var a=pct('ca',mc==='none'),b=pct('cb',mc==='none'),p=amt('pa',false,mp==='none'),q=amt('pb',true,mp==='none'),e=pct('ea',me==='none'),g=pct('eb',me==='none');
  var n=amt('n'),v=amt('v'),u=pct('u'),idx=radio('pbasis')==='index',pv=amt('pv',false,idx),pd=amt('pd',false,idx,true);
  var r={a:a,b:b,p:p,q:q,e:e,g:g,n:n,v:v,u:u,pv:pv,pd:pd,mc:mc,mp:mp,me:me};
  r.c=mc!=='none'&&a!==null&&b!==null;r.pr=mp!=='none'&&p!==null&&q!==null;r.pe=me!=='none'&&e!==null&&g!==null;
  r.cgap=r.c?a-b:null;r.pgap=r.pr?(p/q-1)*100:null;r.egap=r.pe?e-g:null;
  r.max=u!==null?Math.min(20,u):20;r.capped=u!==null&&u<20;
  if(shift>r.max)shift=r.max;r.s=shift;
  r.scen=r.c&&n!==null&&v!==null;
  if(r.scen){r.wins=n*(r.s/100)*(r.cgap/100);r.rev=r.wins*v;r.tiers=[5,10,15].map(function(t){var w=n*(t/100)*(r.cgap/100);return {t:t,over:t>r.max,w:w,rev:w*v}})}
  r.pscen=!idx&&pv!==null&&pd!==null;if(r.pscen)r.prev=pv*pd;
  r.count=[r.c,r.pr,r.pe].filter(Boolean).length;
  r.est=[[r.c,mc],[r.pr,mp],[r.pe,me]].filter(function(x){return x[0]&&x[1]==='est'}).length;
  return r;
 }
 function bars(x,y,la,lb,isPct){var m=isPct?100:Math.max(x,y)||1;function one(val,l,cls){var w=Math.max(0,Math.min(100,val/m*100));return '<div class="bar '+cls+'"><div class="bl"><span>'+esc(l)+'</span><b>'+(isPct?fmt(val)+'%':(radio('pbasis')==='index'?fmt(val,2):money(val)))+'</b></div><div class="tr"><span style="width:'+w.toFixed(1)+'%"></span></div></div>'}
  return '<div class="bars" role="img" aria-label="'+esc(la+' '+(isPct?fmt(x)+'%':fmt(x))+', '+lb+' '+(isPct?fmt(y)+'%':fmt(y)))+'">'+one(x,la,'b1')+one(y,lb,'b2')+'</div>'}
 function three(sign,pos,neg,zero){return sign>0?pos:sign<0?neg:zero}
 function quality(m){return m==='est'?'Indicative, based on your estimate':'Reported figures'}

 // the scenario sentence and figures, shared by the summary and the scenario section
 function scenText(r){var m=MODELS[raw('model')]||MODELS.b2b,w=r.wins;
  return {big:smoney(r.rev),lab:r.rev<0?'Illustrative change in annual revenue':'Illustrative additional annual revenue',
   line:'If '+fmt(r.s)+'% of your annual '+m.opp+' moved into the group already familiar with your brand, assuming current '+m.rates+' and '+m.val+' held.',
   wins:(w===0?'No change in expected wins':fmt(Math.abs(w))+(w<0?' fewer':' more')+' expected '+(Math.abs(w)===1?'win':'wins')+' a year'),
   work:fmt(r.n,0)+' opportunities × '+fmt(r.s)+'% moving × '+signed(r.cgap)+' pp gap = '+fmt(Math.abs(w))+(w<0?' fewer':' more')+' wins, × '+money(r.v)+' per win = '+smoney(r.rev)+'.'}}

 function reading(r,goal){var m=MODELS[raw('model')]||MODELS.b2b,out=[],first='';
  if(!r.count)return '<p>You haven’t measured Choice, Price or Permission yet, so each section below explains what it would help you decide and the simplest way to find&nbsp;out.</p>';
  if(r.c){first=three(r.cgap,'Your figures suggest that people who already know your brand are more likely to choose you.','Your figures suggest that people who knew your brand beforehand chose it less often, which is worth understanding before you invest in being better known.','Your figures show no difference in '+m.metric+' between people who knew your brand and people who didn’t.')}
  var pp=r.pr&&r.pgap>0.05,ep=r.pe&&r.egap>0,also=r.c&&r.cgap>0;
  var tail=pp&&ep?'customers may be willing to pay more for what you sell, and to try something new with your name on it.':pp?'customers may be willing to pay more for what you sell.':ep?'people may be more willing to try something new with your name on it.':'';
  var lead=first;
  if(tail)lead+=(lead?' They also suggest that ':'Your figures suggest that ')+tail;
  var negs=[];if(r.pr&&r.pgap<-0.05)negs.push('customers pay you less than they’d pay for the alternative');if(r.pe&&r.egap<0)negs.push('your brand made the new idea less appealing');
  if(negs.length)lead+=(lead?' On the other side, ':'Your figures show that ')+and(negs)+'.';
  var flat=[];if(r.pr&&Math.abs(r.pgap)<=0.05)flat.push('your prices are level');if(r.pe&&r.egap===0)flat.push('adding your brand made no difference to the new idea');
  if(flat.length)lead+=' '+and(flat).replace(/^./,function(c){return c.toUpperCase()})+'.';
  out.push('<p>'+lead.trim()+'</p>');
  var G={choice:['grow market share','finding out what makes people choose your brand and how to reach more of them','c','Choice'],
   price:['protect margin','finding out what customers value in your offer and why discounts are being given','pr','Price'],
   newmkt:['enter a new market or launch a proposition','testing whether customers will pay you for it, because people often like an idea they’d never buy','pe','Permission'],
   position:['reposition the business','working out what customers would value that your competitors couldn’t easily claim',null,null]}[goal];
  var gs='As you want to '+G[0]+', we’d start by '+G[1]+'.';
  if(G[2]&&!r[G[2]])gs+=' You haven’t measured '+G[3]+' yet, so we’d collect those figures first.';
  out.push('<p>'+gs+'</p>');return out.join('')}

 function lensBody(k,r){var m=MODELS[raw('model')]||MODELS.b2b,b2b=raw('model')==='b2b',idx=radio('pbasis')==='index',est,mm;
  function blk(s,w,n){return '<h4>What your figures suggest</h4><p>'+s+'</p><h4>Why it matters</h4><p>'+w+'</p><h4>What to find out next</h4><p>'+n+'</p>'}
  function nm(dec,how){return '<h4>What it would help you decide</h4><p>'+dec+'</p><h4>How to find out</h4><p>'+how+'</p>'}
  if(k==='choice'){if(!r.c)return nm('Whether to invest in being known to more buyers, and which buyers matter most.',b2b?'Split last year’s won and lost deals by whether the buying group knew you before first contact. Shortlist inclusion is often the clearer first measure in B2B.':'Match people who preferred your brand before they shopped with people who didn’t, and compare what each group bought.');
   est=r.mc==='est'?'Based on your estimate, ':'';
   return blk(est+(est?m.la.toLowerCase():m.la)+': '+fmt(r.a)+'%. '+m.lb+': '+fmt(r.b)+'%. '+three(r.cgap,'People who know you seem more likely to choose you.','People who knew you beforehand chose you less often.','Being known made no difference to the rate.')+' The two groups may differ in deal size, sector or channel, so this doesn’t prove that your brand caused the gap.',
    three(r.cgap,'If that holds, being better known could help you win more business for the same sales effort.','Something in what you promise, or in how customers are treated, may be putting people off.','Buyers may know your name without seeing a reason to prefer it.'),
    'Compare deal size, channel, sector and product mix to see which buyers you’re losing, then find out what stops them choosing you.')}
  if(k==='price'){if(!r.pr)return nm('Whether you can hold or raise price without losing customers.','Compare what customers pay after discounts for similar offers, and record why each discount was given.');
   est=r.mp==='est'?'Based on your estimate, ':'';var pa=idx?fmt(r.p,2):money(r.p),pb=idx?fmt(r.q,2):money(r.q);
   return blk(est+three(Math.round(r.pgap*10),(est?'c':'C')+'ustomers pay you '+fmt(r.pgap)+'% more than the alternative after discounts ('+pa+' against '+pb+').',(est?'c':'C')+'ustomers pay you '+fmt(Math.abs(r.pgap))+'% less than the alternative after discounts ('+pa+' against '+pb+').',(est?'y':'Y')+'our price after discounts matches the alternative ('+pa+').')+' Differences in features, terms and service can explain some or all of the gap.'+(idx?' Both indices need the same documented weighting.':''),
    'If customers will pay more for what you do, you have less need to discount.',
    'Compare similar offers and record the reason for every discount, so you can see what would let you hold or raise your price.')}
  if(!r.pe)return nm('Which new product, service or market customers would trust you in.','Show the same idea to similar buyers with and without your brand on it, and ask for a sign-up or deposit instead of a rating.');
  est=r.me==='est'?'Based on your estimate, ':'';var commit=radio('etype')==='commit';
  return blk(est+fmt(r.e)+'% liked the new idea with your brand on it, compared with '+fmt(r.g)+'% without. '+(commit?'People committed to it, which tells you more than a rating would.':'They only said they were interested, and people often say they’d buy things they don’t.'),
   three(r.egap,'Your name may help you sell something people haven’t bought from you before.','The idea may pull against what people expect from you, which is worth knowing before launch.','A different idea, or a different name on it, might do better.'),
   commit?'Check the result holds with a larger, more representative group before you invest.':'Ask for a sign-up or deposit before you invest, so you can see whether people would pay for it.')}

 function recommend(r,goal){var pos=[],neg=[];
  [['Choice',r.c,r.cgap],['Price',r.pr,r.pgap],['Permission',r.pe,r.egap]].forEach(function(x){if(x[1]){if(x[2]>0.05)pos.push(x[0]);else if(x[2]<-0.05)neg.push(x[0])}});
  var h,b;
  if(goal==='choice'&&r.c&&r.cgap>0){h='Get better known by the people who could buy';b='Your figures suggest you win more often when buyers already know you. We’d find out why those buyers choose you, and what would give more people the same reason.'}
  else if(goal==='choice'){h='Find out whether your brand helps you win';b='Your figures don’t yet show that being known helps you. Before you invest, we’d find out how buyers choose in your market and where your brand helps or gets in the way.'}
  else if(goal==='price'&&r.pr&&r.pgap>0.05){h='Protect the value customers already pay for';b='Your figures suggest customers may pay more for your offer than for the alternative. We’d find out what they’re paying for, and what you’re giving away in discounts.'}
  else if(goal==='price'){h='Find out what customers would pay more for';b='Your figures don’t yet show a price advantage. We’d find out what customers value, why discounts are given and what would let you hold your price.'}
  else if(goal==='newmkt'&&r.pe&&r.egap>0){h='Test how far your brand can take you';b='Your figures suggest people like a new idea more with your name on it. Before you invest, we’d ask customers to pay for it and change the offer until they do, or tell you to stop.'}
  else if(goal==='newmkt'){h='Test how far your brand can take you';b='Your figures don’t yet show whether your brand helps a new idea. We’d ask customers for sign-ups or orders before you invest.'}
  else {h='Decide what your business should be known for';b='We’d develop a few different answers, work out what each would mean for the business and agree on one with you. '+(r.count?'Your figures give us a starting point for what the brand already earns.':'Measuring Choice, Price and Permission first would show what the brand already earns.')}
  if(pos.length&&neg.length)b+=' Your results are mixed: '+and(pos)+' '+(pos.length>1?'look':'looks')+' stronger, '+and(neg)+' weaker. It’s worth finding out why before you choose where to invest.';
  return {h:h,b:b}}

 function status(r){var miss=[];if(!r.c)miss.push('Choice');if(!r.pr)miss.push('Price');if(!r.pe)miss.push('Permission');
  if(!r.count)return 'Nothing measured yet. Each section below shows what to collect first.';
  var src=r.est===0?'reported figures':r.est===r.count?'your estimates':'reported figures and estimates';
  return words(r.count)+' '+(r.count>1?'measures':'measure')+' calculated from '+src+'. We’d still need to check that the groups are comparable and how much is down to your brand.'+(miss.length?' Not yet measured: '+and(miss)+'.':'')}

 function render(){
  setModelLabels();setPriceBasis();setModes();
  var r=compute(),m=MODELS[raw('model')]||MODELS.b2b,model=raw('model'),grp=model==='b2b'?'b2b':'consumer',goal=raw('goal')||'choice',idx=radio('pbasis')==='index';
  var name=raw('name')||(mode==='own'?'Your business':'Example technology brand'),modelLbl={b2b:'B2B',b2c:'Consumer',sub:'Subscription',mixed:'Mixed portfolio'}[model]||'';
  var dataLbl=mode==='example'?'Example figures':mode==='mixed'?'Example figures, partly changed':(r.est?'Your figures, including estimates':'Your figures');
  var H='<p class="rp-k">'+(mode!=='own'?'<span class="ill">Illustrative example, fictional figures</span>':'<span>Brand Value Assessment</span>')+'<span>'+esc(SCOPES[raw('scope')]||'')+'</span></p>'+
   '<h2 class="rp-t" id="rp-t" tabindex="-1">Your brand’s commercial potential</h2><p class="rp-m">'+esc(name+(raw('scopeNote')?', '+raw('scopeNote'):''))+' · '+modelLbl+' · '+dataLbl+'</p>';
  // 1. headline
  var S;
  if(r.scen){S=scenText(r);H+='<div class="hl"><p class="big" id="hl-big">'+S.big+'</p><p class="hl-l" id="hl-l">'+S.lab+'</p><p id="hl-t">'+S.line+'</p></div>'}
  else if(r.count){var pick=({choice:'c',price:'pr',newmkt:'pe'}[goal]),k=r[pick]?pick:(r.c?'c':r.pr?'pr':'pe'),L=k==='c'?['Choice',signed(r.cgap)+' pp','Difference in '+m.metric]:k==='pr'?['Price',signed(r.pgap)+'%','Difference in price after discounts']:['Permission',signed(r.egap)+' pp','Difference in how much people liked the idea'];
   H+='<div class="hl"><p class="big">'+L[1]+'</p><p class="hl-l">'+L[2]+'</p><p>This is your '+L[0]+' result. Add the economics to see what a Choice difference could mean in revenue.</p></div>'}
  else H+='<div class="hl hl-n"><p class="big">Not yet measured</p><p>Below, you’ll find what to collect for each part, and a <a class="tl" href="/find-your-advantage/opportunity-snapshot/?from=assessment">free Opportunity Snapshot</a> can give you an outside view while you&nbsp;do.</p></div>';
  function sig(cls,nm,ok,val,lab,md){return '<div class="sg '+cls+'"><p class="sg-n"><span class="dot" aria-hidden="true"></span>'+nm+'</p>'+(ok?'<p class="sg-v">'+val+'</p><p class="sg-l">'+lab+(md==='est'?'<br><span class="sg-e">Indicative, your estimate</span>':'')+'</p>':'<p class="sg-v nd">Not yet measured</p>')+'</div>'}
  H+='<div class="sgs">'+sig('l-choice','Choice',r.c,r.c&&signed(r.cgap)+' pp','Difference in '+m.metric,r.mc)+sig('l-price','Price',r.pr,r.pr&&signed(r.pgap)+'%','Difference in price after discounts',r.mp)+sig('l-perm','Permission',r.pe,r.pe&&signed(r.egap)+' pp','Difference in how much people liked the idea',r.me)+'</div>';
  H+='<div class="rd"><h3>What we’d take from this</h3>'+reading(r,goal)+'<p class="rd-c">'+(r.scen?'Illustrative scenario based on supplied figures. ':'')+(r.count?'These differences don’t prove that your brand caused them, and they don’t predict a return.':'')+'</p><p class="rd-s"><b>Evidence</b> '+status(r)+'</p></div>';
  // 2. scenarios
  var sc='';
  if(r.scen){S=S||scenText(r);
   sc+='<div class="scb"><h3>What being better known could be worth</h3><p>Based on '+fmt(r.n,0)+' annual '+m.opp+', a '+money(r.v)+' '+m.perval+' and the observed '+fmt(Math.abs(r.cgap))+' percentage-point '+(r.cgap<0?'deficit':'difference')+' in '+m.metric+'.</p>'+
    '<div class="sl"><label for="sc-s">Share of opportunities moving into the familiar group: <b id="sc-o">'+fmt(r.s)+'%</b></label><input type="range" id="sc-s" min="0" max="'+r.max+'" step="1" value="'+r.s+'" list="sc-ticks"><datalist id="sc-ticks">'+[0,5,10,15,20].filter(function(t){return t<=r.max}).map(function(t){return '<option value="'+t+'"></option>'}).join('')+'</datalist><p class="sl-r"><span id="sc-w">'+S.wins+'</span> · <b id="sc-r">'+S.big+'</b></p></div>'+
    '<div class="tiers">'+r.tiers.map(function(t){return '<div'+(t.over?' class="over"':'')+'><p class="t-s">'+t.t+'% shift</p>'+(t.over?'<p class="t-w">Above your unfamiliar share</p>':'<p class="t-w">'+fmt(t.w)+' expected '+(Math.abs(t.w)===1?'win':'wins')+'</p><p class="t-r">'+smoney(t.rev)+'</p>')+'</div>'}).join('')+'</div>'+
    '<p class="wk" id="sc-k">'+S.work+'</p><p class="wk">Assumes opportunity volume, '+m.rates+', mix and '+m.val+' stay as they are. Gross revenue before costs, not profit or brand return. '+(r.capped?'The shift is capped at the '+fmt(r.u)+'% of opportunities that don’t know you today.':'You haven’t said what share of opportunities don’t know you today, so this assumes there are enough of them to move.')+' It doesn’t forecast what brand investment would achieve.</p></div>'}
  else if(r.c)sc+='<div class="scb"><h3>What being better known could be worth</h3><p>Add your yearly '+m.opp+' and net revenue per win under the economics to see what this Choice difference could mean in revenue.</p></div>';
  if(r.pscen)sc+='<div class="scb"><h3>If your price changed</h3><p class="big">'+smoney(r.prev)+'</p><p class="wk">'+fmt(r.pv,0)+' units or contracts × '+smoney(r.pd)+' per unit = '+smoney(r.prev)+' a year. Assumes volume holds. It doesn’t estimate how demand would respond, or how much of any premium comes from the brand.</p></div>';
  if(sc)H+='<div class="scn2"><p class="sec-k">Scenarios</p>'+sc+(r.scen&&r.pscen?'<p class="wk">The two scenarios can overlap, so we never add them together.</p>':'')+'</div>';
  // 3. lens readings
  function lens(cls,k,nmv,ok,val,unit,chart,md){return '<section class="lr '+cls+'"><div><p class="lr-n"><span class="dot" aria-hidden="true"></span>'+nmv+'</p>'+(ok?'<p class="lr-v">'+val+'</p><p class="lr-u">'+unit+'<br><span class="q">'+quality(md)+'</span></p>'+chart:'<p class="lr-v nd">Not yet measured</p>')+'</div><div class="lr-b">'+lensBody(k,r)+'</div></section>'}
  H+='<div class="lrs"><p class="sec-k">The three readings</p>'+
   lens('l-choice','choice','Choice',r.c,r.c&&signed(r.cgap)+' pp','Percentage-point difference in '+m.metric,r.c?bars(r.a,r.b,m.la,m.lb,true):'',r.mc)+
   lens('l-price','price','Price',r.pr,r.pr&&signed(r.pgap)+'%','Difference in price after discounts',r.pr?bars(r.p,r.q,idx?'Your index':'Your price',idx?'Comparator index':'The alternative',false):'',r.mp)+
   lens('l-perm','perm','Permission',r.pe,r.pe&&signed(r.egap)+' pp','Difference in positive response, '+(radio('etype')==='commit'?'commitment':'stated interest'),r.pe?bars(r.e,r.g,'With your brand','Without your brand',true):'',r.me)+'</div>';
  // 4. research
  function ev(sx,nmv){return '<div class="ev"><p class="h">'+nmv+'</p><p class="fig">'+esc(sx.fig)+'</p><p>'+esc(sx.txt)+'</p><p><a href="'+sx.url+'" target="_blank" rel="noopener">'+esc(sx.who)+'<span class="vh"> (opens in a new tab)</span></a></p><p class="lim">'+esc(sx.lim)+'</p></div>'}
  H+='<div class="res"><h3>What other people have found</h3><p>This is published '+(grp==='b2b'?'B2B':'consumer')+' research on Choice, Price and Permission. It isn’t about your&nbsp;business.</p><div class="evs">'+ev(SRC[grp].choice,'Choice')+ev(SRC[grp].price,'Price')+ev(SRC[grp].perm,'Permission')+'</div>'+
   '<details class="how"><summary>How each measure is calculated</summary><p><b>Choice</b> is your '+m.metric+' with prior familiarity minus the rate without it, in percentage points.</p><p><b>Price</b> is your realised price divided by the comparable price, minus one, as a percentage. Indices are treated the same way, on the same basis.</p><p><b>Permission</b> is the positive response with your brand minus the response without it, in percentage points, labelled as stated interest or commitment.</p><p><b>The Choice scenario</b> multiplies yearly opportunities by the share that moves, then by the win-rate difference, to give expected wins, and multiplies those by net revenue per win. Fractional wins are kept until the end. The three readings are never added together, because they can&nbsp;overlap.</p></details></div>';
  // 5. recommendation
  var rc=recommend(r,goal),nx=NEXT[goal]||NEXT.choice,broad=(raw('scope')==='portfolio'&&(goal==='choice'||goal==='price'))?' Across a whole portfolio, a full brand and competitive strategy may fit better.':'';
  H+='<div class="nx"><div class="nx-m"><p class="k">What we’d do</p><h3>'+rc.h+'</h3><p>'+rc.b+'</p><p>We’re happy to go through the results with you and tell you whether we think it’s worth doing&nbsp;more.</p>'+
   '</div>'+
   '<aside class="nx-s"><p class="k">Where we’d start</p><p class="nx-p"><a href="'+nx.href+'">'+nx.p+'</a></p><p>It '+nx.d+broad+'</p><p>We’d agree the brief with you before you commit to&nbsp;anything.</p></aside>'+
   '<div class="nx-a"><button class="btn" type="button" id="dq-open" aria-expanded="false" aria-controls="dq">Discuss my results</button><a class="btn ghost" href="/find-your-advantage/opportunity-snapshot/?from=assessment">Request an Opportunity Snapshot</a></div>'+
   '<div class="nx-f"><button class="tb" type="button" id="cp">Copy my results</button><button class="tb" type="button" id="pr">Print or save as PDF</button><p class="st" id="cp-st" role="status"></p></div></div>'+
   '<p class="rp-f">Your browser worked this out from the figures you typed in. Nobody has checked them against market data, so treat this as a first indication.</p>';
  var out=$('#report-body'),dqWasOpen=$('#dq')&&!$('#dq').hidden;out.innerHTML=H;
  A._r=r;
  $('#cp').addEventListener('click',function(){copyText(summary(A._r,true),$('#cp-st'));track('assessment_copied',props(A._r))});
  $('#pr').addEventListener('click',function(){window.print()});
  $('#dq-open').addEventListener('click',function(){var d=$('#dq');d.hidden=false;this.setAttribute('aria-expanded','true');syncShare();d.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});$('#dq-name').focus({preventScroll:true});track('assessment_enquiry_started',props(A._r))});
  if(dqWasOpen)$('#dq-open').setAttribute('aria-expanded','true');
  var sl=$('#sc-s');if(sl)sl.addEventListener('input',function(){shift=Number(sl.value);var r2=compute();A._r=r2;var t=scenText(r2);$('#sc-o').textContent=fmt(r2.s)+'%';$('#sc-w').textContent=t.wins;$('#sc-r').textContent=t.big;$('#sc-k').textContent=t.work;$('#hl-big').textContent=t.big;$('#hl-l').textContent=t.lab;$('#hl-t').textContent=t.line;syncShare()});
  syncShare();
  var bt=$('#build-st');if(bt)bt.textContent=r.count+' of 3 measured. You can still see a report with none.';
 }
 function summary(r,withFigures){var goal=raw('goal')||'choice',m=MODELS[raw('model')]||MODELS.b2b,rc=recommend(r,goal),nx=NEXT[goal]||NEXT.choice;
  var L=['More & Other: Brand Value Assessment',(raw('name')||'Your business')+(raw('scopeNote')?', '+raw('scopeNote'):''),(mode==='own'?'Your figures':'Illustrative example'+(mode==='mixed'?' with some figures changed':'')),'Scope: '+SCOPES[raw('scope')],'Commercial model: '+({b2b:'B2B',b2c:'Consumer',sub:'Subscription',mixed:'Mixed portfolio'}[raw('model')]),'Priority: '+GOALS[goal],'Evidence: '+status(r)];
  if(withFigures){L.push('Choice: '+(r.c?signed(r.cgap)+' pp ('+fmt(r.a)+'% vs '+fmt(r.b)+'%), '+quality(r.mc).toLowerCase():'not yet measured'));
   L.push('Price: '+(r.pr?signed(r.pgap)+'%, '+quality(r.mp).toLowerCase():'not yet measured'));
   L.push('Permission: '+(r.pe?signed(r.egap)+' pp ('+fmt(r.e)+'% vs '+fmt(r.g)+'%), '+(radio('etype')==='commit'?'commitment':'stated interest')+', '+quality(r.me).toLowerCase():'not yet measured'));
   if(r.scen)L.push('Choice scenario: '+fmt(r.s)+'% shift, '+signed(r.wins)+' expected wins, '+smoney(r.rev)+' gross revenue a year (illustrative, not a forecast)');
   if(r.pscen)L.push('Price scenario: '+smoney(r.prev)+' a year if volume holds (illustrative)')}
  L.push('What we’d do: '+rc.h);L.push('Where we’d start: '+nx.p);L.push('Observed comparisons from the inputs above. Not a brand valuation, a forecast or proof of cause.');
  return L.join('\n')}
 function props(r){return {model:raw('model'),scope:raw('scope'),priority:raw('goal'),valid_lenses:r.count,estimates:r.est,data_mode:mode,entry_route:entry()}}
 function syncShare(){var box=$('#dq-share'),lab=box&&box.closest('.ck');if(!box)return;var demo=mode!=='own';
  box.disabled=demo;if(demo)box.checked=false;lab.setAttribute('aria-disabled',demo?'true':'false');
  $('#dq-share-n').textContent=demo?'Example figures are never sent. Use your own figures to share results.':'Off unless you tick it. We would receive the differences, scenarios and context, not the figures you typed.';
  if(A._r)$('#dq-sum').textContent=summary(A._r,box.checked)}

 function snapshot(){var o={shift:shift};TEXT.forEach(function(k){o[k]=raw(k)});RADIOS.forEach(function(k){o[k]=radio(k)});return o}
 function fill(v){TEXT.forEach(function(k){if(k in v)setVal(k,v[k])});RADIOS.forEach(function(k){if(k in v)setRadio(k,v[k])});if('shift' in v)shift=v.shift;choiceStore={};lastModel=raw('model')}
 function setMode(m){mode=m;var s=$('#exs');s.hidden=m==='own';s.setAttribute('data-mode',m);
  $('#exs-t').innerHTML=m==='example'?'<span class="lg">Example: a fictional enterprise technology business. Every figure is invented.</span><span class="sm">Example. Every figure is invented.</span>':'<span class="lg">You’ve changed some example figures. The result stays labelled as an example.</span><span class="sm">Example, partly changed.</span>'}
 function showExample(){if(mode==='own')stash=snapshot();fill(EX);setMode('example');render();track('example_viewed',{entry_route:entry()})}
 function backToOwn(){fill(stash||{});setMode('own');render();track('own_data_started',{entry_route:entry()})}

 $('#go-ex').addEventListener('click',function(){showExample();$('#report').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});$('#rp-t').focus({preventScroll:true})});
 $('#go-own').addEventListener('click',function(e){e.preventDefault();if(mode!=='own')backToOwn();$('#af').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});F('name').focus({preventScroll:true})});
 $('#exs-back').addEventListener('click',function(){backToOwn();F('name').focus()});
 F('model').addEventListener('change',function(){choiceStore[lastModel]={ca:raw('ca'),cb:raw('cb')};var nm=raw('model'),st=choiceStore[nm]||{ca:'',cb:''};setVal('ca',st.ca);setVal('cb',st.cb);
  $('#model-n').textContent=(st.ca||st.cb)?'We’ve brought back the Choice figures you entered for this model.':'Choice figures are kept separately for each commercial model, so this one starts blank.';lastModel=nm});
 A.addEventListener('input',function(e){if(!e.target.matches('#af input,#af select,#af textarea'))return;
  if(!started){started=true;track('assessment_start',{entry_route:entry(),data_mode:mode})}
  if(mode==='example')setMode('mixed');render()});
 A.addEventListener('change',function(e){if(e.target.matches('#af input[type=radio]')){if(mode==='example')setMode('mixed');render()}});
 $('#build').addEventListener('click',function(){render();$('#report').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});$('#rp-t').focus({preventScroll:true});
  var r=A._r;track('assessment_built',props(r));if(!built){built=true;track('assessment_result_viewed',props(r))}});
 if('IntersectionObserver' in window){var seen=false,io=new IntersectionObserver(function(es){if(!seen&&es[0].isIntersecting){seen=true;track('assessment_result_viewed',props(A._r));io.disconnect()}},{threshold:.15});io.observe($('#report'))}

 var dq=$('#dq-form');
 $('#dq-share').addEventListener('change',syncShare);
 dq.addEventListener('submit',function(e){e.preventDefault();var out=$('#dq-out');out.classList.remove('err');
  var nm=$('#dq-name'),em=$('#dq-email'),co=$('#dq-co'),bad=null;
  [nm,em,co].forEach(function(x){var w=x.closest('.fd'),er=$('.er',w);er.textContent='';w.removeAttribute('data-bad');x.removeAttribute('aria-invalid')});
  if(!nm.value.trim())bad=[nm,'Please add your name.'];else if(!validEmail(em.value.trim()))bad=[em,'Please check your email address.'];else if(!co.value.trim())bad=[co,'Please add your company.'];
  if(bad){var w=bad[0].closest('.fd');w.setAttribute('data-bad','');bad[0].setAttribute('aria-invalid','true');$('.er',w).textContent=bad[1];bad[0].focus();return}
  if($('[name=_gotcha]',dq).value)return;
  syncShare();var ref=refId('BVA'),fd=new FormData(dq);fd.append('request_id',ref);fd.append('assessment',$('#dq-sum').textContent);fd.append('topic','Brand Value Assessment');fd.append('origin','assessment / '+entry());fd.append('_subject','Assessment enquiry '+ref+' from moreandother.com');
  var btn=$('button[type=submit]',dq);btn.disabled=true;out.textContent='Sending…';
  post(fd).then(function(){track('assessment_enquiry_submitted',Object.assign(props(A._r),{shared_results:$('#dq-share').checked}));
   var c=$('#dq-done');$('#dq-ref').textContent=ref;$('#dq-who').textContent=nm.value.trim().split(/\s+/)[0];$('#dq-em').textContent=em.value.trim();$('#dq-shared').textContent=$('#dq-share').checked?'Your results came with it.':'Your results weren’t included, so we only have your message.';out.textContent='';dq.hidden=true;$('#dq-h').hidden=true;$('#dq-i').hidden=true;c.hidden=false;$('h3',c).focus()})
  .catch(function(){btn.disabled=false;out.classList.add('err');out.innerHTML='Sorry, your message didn’t send, and nothing has reached us. Please try again, or email <a href="mailto:'+FALLBACK_EMAIL+'?subject=Brand%20Value%20Assessment">'+FALLBACK_EMAIL+'</a> and paste in your results. Copy my results, above, will copy them for you.'})});

 if(/[?&]example=1/.test(location.search))showExample();else{setMode('own');render()}
})()}

/* =================== Snapshot =================== */
var S=$('#snap');
if(S){(function(){
 track('snapshot_viewed',{entry_route:entry()});
 var tg=$('#smp-tg'),smp=$('#smp');
 tg.addEventListener('click',function(){var open=smp.hidden;smp.hidden=!open;tg.setAttribute('aria-expanded',String(open));tg.textContent=open?'Close the sample':'Open the sample';if(open){track('snapshot_sample_opened',{entry_route:entry()});smp.querySelector('.doc').focus({preventScroll:false})}});
 var so=$('#smp-open');if(so)so.addEventListener('click',function(e){e.preventDefault();if(smp.hidden)tg.click();$('#sample').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})});
 var f=$('#rq-form'),started=false;
 f.addEventListener('focusin',function(){if(!started){started=true;track('snapshot_request_started',{entry_route:entry()})}});
 function err(el,msg){var w=el.closest('.fd'),er=$('.er',w);if(msg){w.setAttribute('data-bad','');el.setAttribute('aria-invalid','true');er.textContent=msg}else{w.removeAttribute('data-bad');el.removeAttribute('aria-invalid');er.textContent=''}}
 function errSet(fs,msg){var er=$('.er',fs);if(msg){fs.setAttribute('data-bad','');er.textContent=msg}else{fs.removeAttribute('data-bad');er.textContent=''}}
 function picked(){return [].map.call(f.querySelectorAll('input[name=ambition_choice]:checked'),function(x){return x.value})}
 function capAmb(){var n=picked().length;[].forEach.call(f.querySelectorAll('input[name=ambition_choice]'),function(x){var off=n>=2&&!x.checked;x.disabled=off;x.closest('.op').toggleAttribute('data-off',off)});$('#h-rq-amb').textContent=n>=2?'Two chosen. Untick one to change your choice.':'Choose up to two.'}
 f.addEventListener('change',function(e){var t=e.target;if(t.name==='ambition_choice'){capAmb();if(picked().length)errSet($('#rq-amb'),'')}if(t.name==='catalyst')errSet($('#rq-cat'),'');var o=$('#rq-out');if(o.classList.contains('err')&&!f.querySelector('[data-bad]')){o.classList.remove('err');o.textContent=''}});
 function normUrl(v){v=v.trim();if(!v)return '';if(!/^https?:\/\//i.test(v))v='https://'+v;try{var u=new URL(v);if(!/\.[a-z]{2,}$/i.test(u.hostname))return null;return u.href}catch(e){return null}}
 f.addEventListener('submit',function(e){e.preventDefault();var out=$('#rq-out');out.classList.remove('err');out.textContent='';
  var req=[['rq-name','Please add your name.'],['rq-email','Please check your email address.'],['rq-company','Please add the company or brand.'],['rq-url','Please add a website, for example company.com.']];
  var first=null;
  req.forEach(function(x){var el=$('#'+x[0]),v=el.value.trim(),ok=!!v;
   if(ok&&x[0]==='rq-email'){ok=validEmail(v);if(ok&&/^(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|me|mac|aol|proton|protonmail|gmx|yandex|btinternet|sky|virginmedia|talktalk)\.[a-z.]+$/.test(v.split('@').pop().toLowerCase())){err(el,'Please use your work email address.');if(!first)first=el;return}}
   if(ok&&x[0]==='rq-url'){var u=normUrl(v);ok=!!u;if(ok)el.value=u}
   err(el,ok?'':x[1]);if(!ok&&!first)first=el});
  var cat=$('input[name=catalyst]:checked',f),amb=picked();
  errSet($('#rq-cat'),cat?'':'Please choose what’s driving the need for change.');if(!cat&&!first)first=$('#rq-cat input');
  errSet($('#rq-amb'),amb.length?'':'Please choose at least one thing you’d like your brand to achieve.');if(!amb.length&&!first)first=$('#rq-amb input');
  if(first){first.focus();out.classList.add('err');out.textContent='Please check the highlighted fields.';return}
  if($('[name=_gotcha]',f).value)return;
  var ref=refId('OPS'),fd=new FormData(f);fd.delete('ambition_choice');fd.append('ambition',amb.join('; '));fd.append('request_id',ref);fd.append('topic','Opportunity Snapshot');fd.append('origin','snapshot / '+entry());fd.append('status','new');fd.append('_subject','Snapshot request '+ref+': '+$('#rq-company').value.trim());
  var btn=$('button[type=submit]',f);btn.disabled=true;out.textContent='Sending…';
  post(fd).then(function(){track('snapshot_requested',{entry_route:entry(),catalyst:cat.value,ambition:amb.join('; ')});
   var sum=$('#rq-sum');sum.textContent='';[['Driving change',cat.value],['Brand to achieve',amb.join('; ')],['Focus',$('#rq-focus').value.trim()],['Biggest competitive threat',$('#rq-threat').value.trim()],['Decision',$('#rq-dec').value.trim()]].forEach(function(r){if(!r[1])return;var d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=r[0];v.textContent=r[1];d.appendChild(t);d.appendChild(v);sum.appendChild(d)});
   var c=$('#rq-done');$('#rq-ref').textContent=ref;$('#rq-who').textContent=$('#rq-name').value.trim().split(/\s+/)[0];$('#rq-em').textContent=$('#rq-email').value.trim();
   f.hidden=true;c.hidden=false;$('h3',c).focus()})
  .catch(function(){btn.disabled=false;out.classList.add('err');out.innerHTML='Sorry, your request didn’t send, and nothing has reached us. Please try again, or email <a href="mailto:'+FALLBACK_EMAIL+'?subject=Opportunity%20Snapshot%20request">'+FALLBACK_EMAIL+'</a> with your company, website and the challenge.'})});
})()}
})();
