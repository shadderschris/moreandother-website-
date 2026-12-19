/* Free tools: Brand Value Assessment and Opportunity Snapshot request.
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
function post(fd){return fetch(FORM_ENDPOINT,{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw new Error('send');return r})}

/* =================== hub =================== */
if($('#hub')){track('brand_advantage_viewed',{entry_route:entry()})}

/* =================== assessment =================== */
var A=$('#assess');
if(A){(function(){
 var EX={name:'Example technology brand',scope:'one',scopeNote:'',model:'b2b',goal:'choice',ca:'40',cb:'20',pbasis:'money',pa:'120000',pb:'100000',ea:'48',eb:'32',etype:'stated',n:'500',v:'120000',s:'10',u:'',cur:'USD'};
 var MODELS={
  b2b:{a:'Win rate where the buying group knew you before first contact',b:'Win rate where it didn’t',d:'Compare deals where buyers already knew your brand with deals where they didn’t, from the same period and for the same offer.',la:'Knew you beforehand',lb:'Didn’t know you'},
  b2c:{a:'Purchase rate among people who already preferred your brand',b:'Purchase rate among people with no prior preference',d:'Compare matched customers who preferred your brand before they shopped with those who didn’t, in the same period and for the same offer.',la:'Preferred you beforehand',lb:'No prior preference'},
  sub:{a:'Paid conversion where people knew you before the trial',b:'Paid conversion where they didn’t',d:'Compare conversion to a paid plan for matched customers with and without prior familiarity, on the same plan and in the same period.',la:'Knew you before the trial',lb:'Didn’t know you'},
  mixed:{a:'Purchase or win rate with prior brand preference',b:'Purchase or win rate without it',d:'Pick one buying measure you can compare across the business or segment, then split it by whether people preferred your brand beforehand.',la:'Prior preference',lb:'No prior preference'}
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
  choice:{p:'Competitive Strength Review',href:'/what-we-do/#pd-review',d:'We would establish which of your advantages customers value, which are vulnerable and which are underused, and what to change in the offer, the position or the experience.'},
  price:{p:'Competitive Strength Review',href:'/what-we-do/#pd-review',d:'We would establish which of your advantages customers pay for, which are being given away in discounts and which are underused.'},
  position:{p:'Positioning Futures',href:'/what-we-do/#pd-futures',d:'We would develop competing positions, set out the commercial consequences of each and agree the one to take to market.'},
  newmkt:{p:'Proof of Demand',href:'/what-we-do/#pd-demand',d:'If you already have an idea, we would test it with real customers and give you a recommendation to back it, change it or stop. If the opportunity is still open, we would start with growth and innovation strategy.'}
 };
 var mode='example',choiceStore={},lastModel=EX.model,started=false,built=false,exampleTouched=false;
 var F=function(id){return $('#f-'+id)};
 function raw(id){var el=F(id);return el?el.value.trim():''}
 function setVal(id,v){var el=F(id);if(el)el.value=v}
 function radio(name){var r=$('input[name="'+name+'"]:checked',A);return r?r.value:''}
 function setRadio(name,v){$$('input[name="'+name+'"]',A).forEach(function(r){r.checked=r.value===v})}
 // parse a number typed with thousands separators, a % or a currency sign; blank means unknown
 function parse(id){var s=raw(id).replace(/[\s,£$€₪%]/g,'');if(s==='')return {blank:true};var n=Number(s);if(!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)||!isFinite(n))return {bad:'Enter a number, for example 40.'};return {n:n}}
 function fmt(n,d){return new Intl.NumberFormat('en-GB',{maximumFractionDigits:d==null?1:d}).format(n)}
 function signed(n,d){var r=Number(n.toFixed(d==null?1:d));return (r>0?'+':r<0?'−':'')+fmt(Math.abs(r),d)}
 function money(n){var c=raw('cur');if(c==='Other'||CUR.indexOf(c)<0)return fmt(n,0);return new Intl.NumberFormat('en-GB',{style:'currency',currency:c,currencyDisplay:'narrowSymbol',maximumFractionDigits:0}).format(n)}

 function fieldError(id,msg){var el=F(id);if(!el)return;var w=el.closest('.fd'),er=$('.er',w);if(msg){w.setAttribute('data-bad','');el.setAttribute('aria-invalid','true');er.textContent=msg}else{w.removeAttribute('data-bad');el.removeAttribute('aria-invalid');er.textContent=''}}
 function pct(id){var p=parse(id);if(p.bad){fieldError(id,'Enter a percentage between 0 and 100.');return null}if(p.blank){fieldError(id,'');return null}if(p.n<0||p.n>100){fieldError(id,'Enter a percentage between 0 and 100.');return null}fieldError(id,'');return p.n}
 function amt(id,positive){var p=parse(id);if(p.bad){fieldError(id,'Enter an amount, for example 120000.');return null}if(p.blank){fieldError(id,'');return null}if(p.n<0){fieldError(id,'This can’t be negative.');return null}if(positive&&p.n===0){fieldError(id,'The comparator must be more than zero.');return null}fieldError(id,'');return p.n}

 function setModelLabels(){var m=MODELS[raw('model')]||MODELS.b2b;$('#lb-ca').textContent=m.a;$('#lb-cb').textContent=m.b;$('#choice-d').textContent=m.d;
  $('#scope-n').textContent=raw('scope')==='portfolio'?'For a portfolio, pick one comparable brand or segment, or a weighted measure you have built on purpose. Averaging unlike markets hides more than it shows.':'Use figures from the same business, market and period. Any measure can be left blank.'}
 function setPriceBasis(){var idx=radio('pbasis')==='index';$('#lb-pa').textContent=idx?'Your weighted net-price index':'Your realised net price or contract value';$('#lb-pb').textContent=idx?'Comparator index':'Comparable alternative, same basis';$('#price-h').textContent=idx?'Use like-for-like weighted indices with documented weighting. Currency doesn’t apply to an index.':'After discounts, in the same currency and on the same unit or contract basis.'}

 function compute(){
  var a=pct('ca'),b=pct('cb'),p=amt('pa'),q=amt('pb',true),e=pct('ea'),g=pct('eb'),n=amt('n'),v=amt('v'),s=pct('s'),u=pct('u');
  if(s!==null&&u!==null&&s>u){fieldError('s','The shift cannot exceed the current unfamiliar share.');s=null}
  var c=a!==null&&b!==null,pr=p!==null&&q!==null,pe=e!==null&&g!==null;
  var r={a:a,b:b,p:p,q:q,e:e,g:g,n:n,v:v,s:s,u:u,c:c,pr:pr,pe:pe};
  r.cgap=c?a-b:null;r.pgap=pr?(p/q-1)*100:null;r.egap=pe?e-g:null;
  r.scen=c&&n!==null&&v!==null&&s!==null;
  if(r.scen){r.wins=n*(s/100)*(r.cgap/100);r.rev=r.wins*v}
  r.count=[c,pr,pe].filter(Boolean).length;
  r.econAny=['n','v','s','u'].some(function(id){return raw(id)!==''});
  return r;
 }
 function bars(x,y,la,lb,isPct){var m=isPct?100:Math.max(x,y)||1;function one(val,l,cls){var w=Math.max(0,Math.min(100,val/m*100));return '<div class="bar '+cls+'"><div class="bl"><span>'+esc(l)+'</span><b>'+(isPct?fmt(val)+'%':(radio('pbasis')==='index'?fmt(val,2):money(val)))+'</b></div><div class="tr"><span style="width:'+w.toFixed(1)+'%"></span></div></div>'}
  return '<div class="bars" role="img" aria-label="'+esc(la+' '+(isPct?fmt(x)+'%':fmt(x))+', '+lb+' '+(isPct?fmt(y)+'%':fmt(y)))+'">'+one(x,la,'b1')+one(y,lb,'b2')+'</div>'}
 function evid(s){var g=raw('model')==='b2b'?'B2B research':'consumer research';return '<aside class="ev"><p class="h">Context from published '+g+'</p><p class="fig">'+esc(s.fig)+'</p><p>'+esc(s.txt)+'</p><p><a href="'+s.url+'" target="_blank" rel="noopener">'+esc(s.who)+'<span class="vh"> (opens in a new tab)</span></a></p><p class="lim">'+esc(s.lim)+'</p></aside>'}
 function lens(cls,name,metric,unit,chart,body,src){return '<section class="lr '+cls+'"><div><p class="lr-n"><span class="dot" aria-hidden="true"></span>'+name+'</p>'+metric+(unit?'<p class="lr-u">'+unit+'</p>':'')+chart+'</div><div class="lr-b">'+body+'</div>'+evid(src)+'</section>'}
 function three(sign,pos,neg,zero){return sign>0?pos:sign<0?neg:zero}

 function render(){
  setModelLabels();setPriceBasis();
  var r=compute(),m=MODELS[raw('model')]||MODELS.b2b,model=raw('model'),grp=model==='b2b'?'b2b':'consumer',goal=raw('goal')||'choice',idx=radio('pbasis')==='index';
  var name=raw('name'),scopeLbl=SCOPES[raw('scope')]||'',note=raw('scopeNote');
  var title=(name||'Your business')+(note?', '+note:'');
  var modeLbl=mode==='example'?'<span class="ill">Illustrative example, fictional figures</span>':mode==='mixed'?'<span class="ill">Illustrative example with some figures changed</span>':'Your figures';
  var cbody,pbody,ebody,etype=radio('etype');
  // Choice
  if(r.c){var cs=r.cgap;cbody='<p>'+three(cs,'In your figures, people who knew the brand beforehand convert more often. Before giving the brand the credit, check whether the two groups differ in size, sector or the channel they came through.','The group that knew the brand beforehand converts less often. Look at whether the promise, the experience or the kind of customer explains the gap.','Both groups convert at the same rate. Check the sample size, and whether the brand is distinctive enough to influence choice at all.')+'</p><h4>Watch for</h4><p>Familiar buyers can differ in other ways, such as larger accounts, warmer referrals or better distribution. The gap is an observation, and it doesn’t prove the brand caused it.</p><h4>What to do next</h4><p>Match the groups on deal size, sector and source, then compare again. If the gap holds, you know what being known is worth at the point of choice.</p>'}
  else cbody='<p>'+(model==='b2b'?'Pull won and lost deals from your CRM and split them by whether the buying group knew you before first contact. Shortlist inclusion is often the better first measure in B2B, because that is where familiarity tends to show.':'Use panel or survey data to match people who preferred your brand before they shopped with people who didn’t, then compare what each group bought. Purchase preference is the better first measure for most consumer businesses.')+'</p><h4>Why it matters</h4><p>Choice is where a brand earns preference and conversion. Without a with-and-without comparison, any figure for it is a guess.</p>';
  // Price
  if(r.pr){var ps=r.pgap;pbody='<p>'+three(Math.round(ps*10),'Your offer sells for more than the comparator after discounts. Separate what the brand earns from differences in features, terms, service and cost before calling it a premium.','Your offer sells for less than the comparator. Find out whether the discount is a deliberate choice, a sign that the offer looks weaker, or the price of winning the business.','Realised prices are level. A useful next question is whether customers would stay if a competitor cut its price.')+'</p><h4>Watch for</h4><p>This is a difference in realised price. It isn’t a pure brand premium or a margin, and it can’t tell you how demand would respond to a price change.'+(idx?' Check that both indices use the same documented weighting.':'')+'</p><h4>What to do next</h4><p>Record the reason for each discount and compare equivalent offers with service and fulfilment held constant.</p>'}
  else pbody='<p>Compare realised net prices for equivalent offers, using transaction prices instead of list prices, and record why each discount was given. If there is no fair comparator, a price-sensitivity study is the better first step.</p><h4>Why it matters</h4><p>Price is where a brand captures the value it creates. Discounts that nobody needed to give are usually the first place to look.</p>';
  // Permission
  if(r.pe){var es=r.egap;ebody='<p>'+three(es,'The brand makes the new offer more appealing in this test. Before backing it, find out whether people will commit with a sign-up, a deposit or an order.','The brand makes the offer less appealing here. The idea may pull against what people expect from you, which is worth knowing before launch.','Adding the brand made no difference. A different offer, or a different brand architecture, might create more demand.')+' '+(etype==='commit'?'You measured actual commitment, which is the stronger evidence.':'You measured stated interest, which usually runs ahead of what people do.')+'</p><h4>Watch for</h4><p>A concept test isn’t a sales forecast. Both versions need the same audience, measure and sample design, ideally randomised.</p><h4>What to do next</h4><p>'+(etype==='commit'?'Check the result holds with a larger or more representative group before you invest.':'Repeat the test with a meaningful action attached, such as a sign-up or a deposit.')+'</p>'}
  else ebody='<p>Test the same concept with and without your brand on equivalent buyers. Where you can, ask for a commitment such as a sign-up or a deposit instead of a rating.</p><h4>Why it matters</h4><p>Permission is what customers would trust the business to offer next. It decides how far the brand can carry you into a new market or proposition.</p>';
  var cv=r.c?'<p class="lr-v">'+signed(r.cgap)+' pp</p>':'<p class="lr-v nd">No comparable figures</p>';
  var pv=r.pr?'<p class="lr-v">'+signed(r.pgap)+'%</p>':'<p class="lr-v nd">No comparable figures</p>';
  var ev=r.pe?'<p class="lr-v">'+signed(r.egap)+' pp</p>':'<p class="lr-v nd">No comparable figures</p>';
  var supplied=[],calc=[],need=[];
  [['Choice',r.c],['Price',r.pr],['Permission',r.pe]].forEach(function(x){(x[1]?supplied:need).push(x[0])});
  function and(l){return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1]}
  var supTxt=supplied.length?'Figures for '+and(supplied)+(r.scen?', plus the economics':''):(r.scen?'The economics':'No figures yet');
  var calcTxt=supplied.length?(supplied.length>1?'Differences for ':'A difference for ')+and(supplied)+(r.scen?', and a revenue scenario':''):'Nothing yet';
  if(!r.scen&&r.econAny)need.push('the rest of the economics');
  var needTxt=need.length?and(need).replace(/^./,function(c){return c.toUpperCase()}):'Nothing in this assessment';
  // scenario
  var scen;
  if(r.scen){var w=r.wins,neg=w<0;scen='<div><h3>If more of your opportunities came from people who know you</h3><p class="big">'+(neg?'−':r.rev>0?'+':'')+money(Math.abs(r.rev))+'</p><p>'+(w===0?'No change in expected wins':fmt(Math.abs(w))+(neg?' fewer':' more')+' expected '+(Math.abs(w)===1?'win':'wins')+' a year')+(neg?', so gross revenue would fall':'')+'.</p></div><div><p>This assumes '+fmt(r.s)+'% of your '+fmt(r.n,0)+' yearly opportunities move into the group that already knows you, and that both conversion rates stay where they are.</p><p class="wk">'+fmt(r.n,0)+' opportunities × '+fmt(r.s)+'% moving × '+signed(r.cgap)+' pp gap = '+fmt(Math.abs(w))+(w<0?' fewer':' more')+' wins, × '+money(r.v)+' per win = '+(r.rev<0?'−':'')+money(Math.abs(r.rev))+'.</p><p class="wk">Gross revenue before costs. You chose the shift, so treat this as a sensitivity. It doesn’t forecast what brand investment would achieve.</p></div>'}
  else scen='<div><h3>If more of your opportunities came from people who know you</h3><p>'+(r.c?'Add yearly opportunities, net revenue per win and the shift you want to test to see the revenue sensitivity.':'This needs both Choice figures, plus yearly opportunities, net revenue per win and the shift you want to test.')+'</p></div><div><p class="wk">No uplift is ever assumed. The calculation only uses figures you enter.</p></div>';
  var nx=NEXT[goal]||NEXT.choice,broad=(raw('scope')==='portfolio'&&(goal==='choice'||goal==='price'))?' Across a whole portfolio, a full brand and competitive strategy may fit better.':'';
  var html='<p class="rp-k">'+modeLbl+'<span>'+esc(scopeLbl)+' · '+esc({b2b:'B2B',b2c:'Consumer',sub:'Subscription',mixed:'Mixed portfolio'}[model]||'')+'</span></p>'+
   '<h2 class="rp-t" id="rp-t" tabindex="-1">'+esc(title)+': commercial assessment</h2>'+
   '<p class="rp-s">'+r.count+' of 3 lenses have comparable figures. Each difference is an observed comparison from your inputs. None of them is a valuation of your brand, and they are never added together.</p>'+
   '<div class="rp-3"><div><h3>You supplied</h3><p>'+supTxt+'</p></div><div><h3>We calculated</h3><p>'+calcTxt+'</p></div><div><h3>Still needs evidence</h3><p>'+needTxt+'</p></div></div>'+
   lens('l-choice','Choice',cv,r.c?'Percentage-point difference in conversion':'',r.c?bars(r.a,r.b,m.la,m.lb,true):'',cbody,SRC[grp].choice)+
   lens('l-price','Price',pv,r.pr?'Relative difference in realised price':'',r.pr?bars(r.p,r.q,idx?'Your index':'Your realised price',idx?'Comparator index':'Comparable alternative',false):'',pbody,SRC[grp].price)+
   lens('l-perm','Permission',ev,r.pe?'Percentage-point difference in positive response':'',r.pe?bars(r.e,r.g,'With your brand','Without your brand',true):'',ebody,SRC[grp].perm)+
   '<div class="scn">'+scen+'</div>'+
   '<div class="nx"><p class="k">Where we would start</p><h3><a href="'+nx.href+'">'+nx.p+'</a></h3><p>'+nx.d+broad+'</p><p class="small">A starting point based on the priority you chose. We agree the brief together, and nobody has to buy a product first. If you have a live brief with a lot riding on it, talk to us about the full commission.</p>'+
   '<div class="acts"><button class="btn" type="button" id="dq-open" aria-expanded="false" aria-controls="dq">Discuss my assessment</button><button class="tb" type="button" id="cp">Copy assessment</button><button class="tb" type="button" id="pr">Print or save as PDF</button></div><p class="st" id="cp-st" role="status"></p></div>'+
   '<p class="rp-f">Calculated in your browser from what you entered, with no live market data and no independent check. It is an initial indication, not advice on a company we have researched. For a reading of your competitive position from the studio, <a class="tl" href="/free-tools/opportunity-snapshot/?from=assessment">request an Opportunity Snapshot</a>.</p>';
  var out=$('#report-body');var dqWasOpen=$('#dq')&&!$('#dq').hidden;
  out.innerHTML=html;
  // summary text for copy and enquiry
  A._r=r;A._sum=summary(r,title,scopeLbl,goal,nx,false);
  $('#cp').addEventListener('click',function(){copyText(summary(r,title,scopeLbl,goal,nx,true),$('#cp-st'));track('assessment_copied',props(r))});
  $('#pr').addEventListener('click',function(){window.print()});
  $('#dq-open').addEventListener('click',function(){var d=$('#dq');d.hidden=false;this.setAttribute('aria-expanded','true');syncShare();d.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});$('#dq-name').focus({preventScroll:true});track('assessment_enquiry_started',props(r))});
  if(dqWasOpen)$('#dq-open').setAttribute('aria-expanded','true');
  syncShare();
  var bt=$('#build-st');if(bt)bt.textContent=r.count+' of 3 lenses have figures.';
 }
 function summary(r,title,scopeLbl,goal,nx,withFigures){
  var L=['More & Other: commercial value assessment',title,(mode==='own'?'Your figures':'Illustrative example'+(mode==='mixed'?' with some figures changed':'')),'Scope: '+scopeLbl,'Priority: '+GOALS[goal],r.count+' of 3 lenses have comparable figures'];
  if(withFigures){L.push('Choice: '+(r.c?signed(r.cgap)+' pp ('+fmt(r.a)+'% vs '+fmt(r.b)+'%)':'no comparable figures'));
   L.push('Price: '+(r.pr?signed(r.pgap)+'%':'no comparable figures'));
   L.push('Permission: '+(r.pe?signed(r.egap)+' pp ('+fmt(r.e)+'% vs '+fmt(r.g)+'%)':'no comparable figures'));
   if(r.scen)L.push('Choice sensitivity: '+signed(r.wins)+' expected wins, '+(r.rev<0?'−':'')+money(Math.abs(r.rev))+' gross revenue (a scenario, not a forecast)')}
  L.push('Suggested starting point: '+nx.p);L.push('Observed comparisons from the inputs above. Not a brand valuation, a forecast or proof of cause.');
  return L.join('\n')}
 function props(r){return {model:raw('model'),scope:raw('scope'),priority:raw('goal'),valid_lenses:r.count,data_mode:mode==='own'?'own':mode==='mixed'?'mixed':'example',entry_route:entry()}}

 function syncShare(){var box=$('#dq-share'),lab=box&&box.closest('.ck');if(!box)return;var demo=mode!=='own';
  box.disabled=demo;if(demo)box.checked=false;lab.setAttribute('aria-disabled',demo?'true':'false');
  $('#dq-share-n').textContent=demo?'Example figures are never sent. Use your own figures to share results.':'Off unless you tick it. We would receive the differences and the scenario, not the figures you typed.';
  var r=A._r;if(!r)return;var goal=raw('goal')||'choice',nx=NEXT[goal]||NEXT.choice;
  $('#dq-sum').textContent=summary(r,(raw('name')||'Your business')+(raw('scopeNote')?', '+raw('scopeNote'):''),SCOPES[raw('scope')],goal,nx,box.checked)}

 function setMode(m){mode=m;var s=$('#exs');s.setAttribute('data-mode',m);
  $('#exs-t').innerHTML=m==='example'?'<span class="lg">Illustrative example: a fictional enterprise technology business. Every figure below is invented.</span><span class="sm">Illustrative example. Every figure is invented.</span>':m==='mixed'?'<span class="lg">You’ve changed some example figures. The result stays labelled illustrative until you clear the example.</span><span class="sm">Example figures, partly changed by you.</span>':'<span class="lg">Your own assessment. Leave anything blank that you don’t have.</span><span class="sm">Your own figures.</span>';
  $('#exs-own').hidden=m==='own';$('#exs-ex').hidden=m==='example'}
 function fill(v){Object.keys(v).forEach(function(k){if(k==='pbasis'||k==='etype')setRadio(k,v[k]);else setVal(k,v[k])});choiceStore={};lastModel=raw('model')}
 function clearAll(){['name','scopeNote','ca','cb','pa','pb','ea','eb','n','v','s','u'].forEach(function(id){setVal(id,'')});setRadio('pbasis','money');setRadio('etype','stated');choiceStore={};lastModel=raw('model')}

 $('#exs-own').addEventListener('click',function(){clearAll();setMode('own');render();track('own_data_started',{entry_route:entry()});F('name').focus()});
 $('#exs-ex').addEventListener('click',function(){fill(EX);setMode('example');render();track('example_viewed',{entry_route:entry(),restored:true})});
 // model change keeps separate Choice figures for each model and never reinterprets old ones
 F('model').addEventListener('change',function(){choiceStore[lastModel]={ca:raw('ca'),cb:raw('cb')};var nm=raw('model'),st=choiceStore[nm]||{ca:'',cb:''};setVal('ca',st.ca);setVal('cb',st.cb);
  $('#model-n').textContent=(st.ca||st.cb)?'We’ve brought back the Choice figures you entered for this model.':'Choice figures are kept separately for each commercial model, so this one starts blank.';lastModel=nm});
 $('#ec-tg').addEventListener('click',function(){var w=$('#ecw'),open=w.hidden;w.hidden=!open;this.setAttribute('aria-expanded',String(open));this.textContent=open?'Hide the economics':'Add the economics';if(open)F('n').focus()});
 A.addEventListener('input',function(e){if(!e.target.matches('input,select,textarea'))return;
  if(!started){started=true;track('assessment_start',{entry_route:entry(),data_mode:mode})}
  if(mode==='example'&&e.target.id!=='dq-share'&&!e.target.closest('#dq')){setMode('mixed')}
  if(!e.target.closest('#dq'))render()});
 A.addEventListener('change',function(e){if(e.target.name==='pbasis'||e.target.name==='etype'){if(mode==='example')setMode('mixed');render()}});
 $('#build').addEventListener('click',function(){render();var t=$('#rp-t');$('#report').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});t.focus({preventScroll:true});
  var r=A._r;track('assessment_built',props(r));if(!built){built=true;track('assessment_result_viewed',props(r))}});
 // report viewed when it scrolls into sight
 if('IntersectionObserver' in window){var seen=false,io=new IntersectionObserver(function(es){if(!seen&&es[0].isIntersecting){seen=true;track('assessment_result_viewed',props(A._r));io.disconnect()}},{threshold:.15});io.observe($('#report'))}

 // enquiry
 var dq=$('#dq-form');
 $('#dq-share').addEventListener('change',syncShare);
 dq.addEventListener('submit',function(e){e.preventDefault();var out=$('#dq-out');out.classList.remove('err');
  var nm=$('#dq-name'),em=$('#dq-email'),bad=null;
  [nm,em].forEach(function(x){var w=x.closest('.fd'),er=$('.er',w);er.textContent='';w.removeAttribute('data-bad');x.removeAttribute('aria-invalid')});
  if(!nm.value.trim())bad=[nm,'Please add your name.'];else if(!validEmail(em.value.trim()))bad=[em,'Please check your email address.'];
  if(bad){var w=bad[0].closest('.fd');w.setAttribute('data-bad','');bad[0].setAttribute('aria-invalid','true');$('.er',w).textContent=bad[1];bad[0].focus();return}
  if($('[name=_gotcha]',dq).value)return;
  syncShare();var fd=new FormData(dq);fd.append('assessment',$('#dq-sum').textContent);fd.append('topic','Commercial value assessment');fd.append('origin','assessment / '+entry());fd.append('_subject','Assessment enquiry from moreandother.com');
  var btn=$('button[type=submit]',dq);btn.disabled=true;out.textContent='Sending…';
  post(fd).then(function(){track('assessment_enquiry_submitted',Object.assign(props(A._r),{shared_results:$('#dq-share').checked}));
   $$('input,textarea,button',dq).forEach(function(x){x.disabled=true});out.textContent='Thank you. Your message is with us, and we’ll reply personally.'})
  .catch(function(){btn.disabled=false;out.classList.add('err');out.innerHTML='Sorry, that didn’t send. Please try again, or email <a href="mailto:'+FALLBACK_EMAIL+'">'+FALLBACK_EMAIL+'</a> and paste your assessment in. Use Copy assessment above to grab it.'})});

 fill(EX);setMode('example');render();track('example_viewed',{entry_route:entry(),restored:false});
})()}

/* =================== Snapshot =================== */
var S=$('#snap');
if(S){(function(){
 track('snapshot_viewed',{entry_route:entry()});
 var tg=$('#smp-tg'),smp=$('#smp');
 tg.addEventListener('click',function(){var open=smp.hidden;smp.hidden=!open;tg.setAttribute('aria-expanded',String(open));tg.textContent=open?'Close the sample':'View sample Snapshot';if(open){track('snapshot_sample_opened',{entry_route:entry()});smp.querySelector('.doc').focus({preventScroll:false})}});
 var so=$('#smp-open');if(so)so.addEventListener('click',function(e){e.preventDefault();if(smp.hidden)tg.click();$('#sample').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})});
 var f=$('#rq-form'),started=false;
 f.addEventListener('focusin',function(){if(!started){started=true;track('snapshot_request_started',{entry_route:entry()})}});
 function err(el,msg){var w=el.closest('.fd'),er=$('.er',w);if(msg){w.setAttribute('data-bad','');el.setAttribute('aria-invalid','true');er.textContent=msg}else{w.removeAttribute('data-bad');el.removeAttribute('aria-invalid');er.textContent=''}}
 function errSet(fs,msg){var er=$('.er',fs);if(msg){fs.setAttribute('data-bad','');er.textContent=msg}else{fs.removeAttribute('data-bad');er.textContent=''}}
 function picked(){return [].map.call(f.querySelectorAll('input[name=ambition_choice]:checked'),function(x){return x.value})}
 function capAmb(){var n=picked().length;[].forEach.call(f.querySelectorAll('input[name=ambition_choice]'),function(x){var off=n>=2&&!x.checked;x.disabled=off;x.closest('.op').toggleAttribute('data-off',off)});$('#h-rq-amb').textContent=n>=2?'Two chosen. Untick one to change your choice.':'Choose up to two.'}
 f.addEventListener('change',function(e){var t=e.target;if(t.name==='ambition_choice'){capAmb();if(picked().length)errSet($('#rq-amb'),'')}if(t.name==='catalyst')errSet($('#rq-cat'),'');var o=$('#rq-out');if(o.classList.contains('err')&&!f.querySelector('[data-bad]')){o.classList.remove('err');o.textContent=''}});
 function normUrl(v){v=v.trim();if(!v)return '';if(!/^https?:\/\//i.test(v))v='https://'+v;try{var u=new URL(v);if(!/\.[a-z]{2,}$/i.test(u.hostname))return null;return u.href}catch(e){return null}}
 function refId(){var d=new Date(),a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',s='';var buf=new Uint8Array(4);(window.crypto||{getRandomValues:function(x){for(var i=0;i<x.length;i++)x[i]=Math.floor(Math.random()*256);return x}}).getRandomValues(buf);for(var i=0;i<4;i++)s+=a[buf[i]%a.length];
  return 'OPS-'+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+s}
 f.addEventListener('submit',function(e){e.preventDefault();var out=$('#rq-out');out.classList.remove('err');out.textContent='';
  var req=[['rq-name','Please add your name.'],['rq-email','Please check your email address.'],['rq-company','Please add the company or brand.'],['rq-url','Please add a website, for example company.com.']];
  var first=null;
  req.forEach(function(x){var el=$('#'+x[0]),v=el.value.trim(),ok=!!v;
   if(ok&&x[0]==='rq-email')ok=validEmail(v);
   if(ok&&x[0]==='rq-url'){var u=normUrl(v);ok=!!u;if(ok)el.value=u}
   err(el,ok?'':x[1]);if(!ok&&!first)first=el});
  var cat=$('input[name=catalyst]:checked',f),amb=picked();
  errSet($('#rq-cat'),cat?'':'Please choose what’s driving the need for change.');if(!cat&&!first)first=$('#rq-cat input');
  errSet($('#rq-amb'),amb.length?'':'Please choose at least one thing you’d like your brand to achieve.');if(!amb.length&&!first)first=$('#rq-amb input');
  if(first){first.focus();out.classList.add('err');out.textContent='Please check the highlighted fields.';return}
  if($('[name=_gotcha]',f).value)return;
  var ref=refId(),fd=new FormData(f);fd.delete('ambition_choice');fd.append('ambition',amb.join('; '));fd.append('request_id',ref);fd.append('topic','Opportunity Snapshot');fd.append('origin','snapshot / '+entry());fd.append('status','new');fd.append('_subject','Snapshot request '+ref+': '+$('#rq-company').value.trim());
  var btn=$('button[type=submit]',f);btn.disabled=true;out.textContent='Sending…';
  post(fd).then(function(){track('snapshot_requested',{entry_route:entry(),catalyst:cat.value,ambition:amb.join('; ')});
   var sum=$('#rq-sum');sum.textContent='';[['Driving change',cat.value],['Brand to achieve',amb.join('; ')],['Focus',$('#rq-focus').value.trim()],['Biggest competitive threat',$('#rq-threat').value.trim()],['Decision',$('#rq-dec').value.trim()]].forEach(function(r){if(!r[1])return;var d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=r[0];v.textContent=r[1];d.appendChild(t);d.appendChild(v);sum.appendChild(d)});
   var c=$('#rq-done');$('#rq-ref').textContent=ref;$('#rq-who').textContent=$('#rq-name').value.trim().split(/\s+/)[0];$('#rq-em').textContent=$('#rq-email').value.trim();
   f.hidden=true;c.hidden=false;$('h3',c).focus()})
  .catch(function(){btn.disabled=false;out.classList.add('err');out.innerHTML='Sorry, your request didn’t send, and nothing has reached us. Please try again, or email <a href="mailto:'+FALLBACK_EMAIL+'?subject=Brand%20Advantage%20Snapshot%20request">'+FALLBACK_EMAIL+'</a> with your company, website and the challenge.'})});
})()}
})();
