/* Brand Value Assessment. All arithmetic runs in the browser: nothing entered is stored or sent, and analytics never receive figures. */
(function(){'use strict';
var K={
 rate:function(ps,a,b){return ps*a+(1-ps)*b},                                   /* preference share x rate among preferrers + the rest x their rate */
 choice:function(R,g){return R*g},
 price:function(R,p,l){return R*((1+p)*(1-l)-1)},
 even:function(p){return p/(1+p)},                                             /* volume that can go before revenue falls */
 both:function(R,g,p,l){return R*(1+g)*(1+p)*(1-l)-R},
 perm:function(n,a,s,d){return n*a*s-d},
 profit:function(R,m,g,p,l,x){var v=(1+g)*(1-l);return R*v*(1+p)-R*(1-m)*v-R*m+x*m}   /* price goes through in full; volume carries its costs */
};
window.MOcalc=K;
var A=document.getElementById('assess');if(!A)return;
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function consent(){try{var c=JSON.parse(localStorage.getItem('mo-consent')||'null');return!!(c&&c.an)}catch(e){return false}}
function track(ev,d){try{if(consent())(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev,page_path:location.pathname},d||{}))}catch(_){}}
function from(){var m=location.search.match(/[?&]from=([\w-]{1,40})/);return m?m[1]:'direct'}
var W={
 b2b:{won:'contracts',lose:'contracts',price:'average contract value',reach:'Customers you could offer it to',each:'contract',opps:'Tenders and sales opportunities a year'},
 b2c:{won:'purchases',lose:'purchases',price:'average selling price',reach:'Customers you could reach',each:'purchase',opps:'Buying occasions a year'},
 mix:{won:'sales',lose:'sales',price:'average price',reach:'Customers you could reach',each:'sale',opps:'Chances to sell a year'},
 sub:{won:'subscribers',lose:'subscribers',price:'average subscription price',reach:'Subscribers and prospects you could reach',each:'subscription',opps:'Trials and sign-ups a year'},
 int:{won:'orders through your intermediaries',lose:'orders',price:'average price to intermediaries',reach:'Customers your intermediaries could reach',each:'order',opps:'Quotes and orders considered a year'}};
var SC={biz:'your business',brand:'this brand',line:'this product line'};
var RG={'1':[5e5,'Under 1 million'],'2':[3e6,'1 to 5 million'],'3':[15e6,'5 to 25 million'],'4':[625e5,'25 to 100 million'],'5':[3e8,'100 to 500 million'],'6':[5e8,'More than 500 million']};
var OP={
 product:{t:'a new product or service',q:['Which problem do customers already ask you to help with, even though you don’t sell an answer?','What would they have to believe about you before they bought it?','Who do they use at the moment, and what do they put up with?']},
 market:{t:'a new market',q:['Which part of your reputation would still mean something to people who’ve never bought from you?','Who already serves them, and what are they poor at?','What’s the smallest version you could sell there first?']},
 extra:{t:'something more for existing customers',q:['What do customers buy immediately before or after they buy from you?','Which part of your advice or service do you give away?','How much of what they’d spend with you would replace something they already buy?']},
 model:{t:'a new business model',q:['Would customers rather pay for the outcome, the access or the use?','Which costs would move from them to you, and could you carry them?','How long would it take for the new income to overtake what it replaces?']},
 none:{t:'an idea you haven’t had yet',q:['What does your business know that customers would pay to know as well?','What have people asked you for that you’ve turned down?','Where would your name make a new product easier to trust than a stranger’s?']}};
var step=1,started=false,seen=false,act='mid',S=null,touch={g:0,p:0,l:0},own={low:null,high:null};
function v(id){var e=$('#b-'+id);return e?e.value.trim():''}
function pick(n){var r=$('input[name="b-'+n+'"]:checked',A);return r?r.value:''}
function num(id,max,neg){var e=$('#b-'+id),w=e.closest('.fd'),er=$('.er',w),s=e.value.trim().replace(/[\s,£$€₪%]/g,''),m=/^(\d*\.?\d+)(k|m|bn)?$/i.exec(s),bad='',n=null;
 if(s!==''){if(!m)bad='Enter a number, for example '+(max?'20':'250,000')+'.';else{n=+m[1]*({k:1e3,m:1e6,bn:1e9}[(m[2]||'').toLowerCase()]||1);if(max&&n>max){bad='Enter a percentage between 0 and '+max+'.';n=null}}}
 er.textContent=bad;if(bad)e.setAttribute('aria-invalid','true');else e.removeAttribute('aria-invalid');return n}
function money(n,sign){var c=v('cur'),o={},a=Math.abs(n),x='';if(a>=999500){a=a/1e6;x=' million';o.maximumFractionDigits=a<10?2:a<100?1:0}else if(a>=1e4){a=Math.round(a/100)*100;o.maximumFractionDigits=0}else o.maximumFractionDigits=0;
 if(c!=='Other'){o.style='currency';o.currency=c;o.currencyDisplay='narrowSymbol';o.minimumFractionDigits=0}
 return(n<-.5?'−\u2060':sign&&n>.5?'+\u2060':'')+new Intl.NumberFormat('en-GB',o).format(a)+x}
function pc(n,d){return new Intl.NumberFormat('en-GB',{maximumFractionDigits:d==null?1:d}).format(n*100)+'%'}
function word(){return W[pick('model')]||W.b2b}

function read(){var s={},src=pick('rev'),r=num('rev'),g=num('g',100),p=num('p',100),l=num('l',100);
 s.R=1e6;s.kind='ill';if(src==='exact'&&r){s.R=r;s.kind='exact'}else if(src==='range'&&RG[v('range')]){s.R=RG[v('range')][0];s.kind='range'}
 s.useC=!$('#b-skip-c').checked;s.useP=!$('#b-skip-p').checked;
 s.g=(g==null?0:g)/100;s.p=(p==null?0:p)/100;s.l=(l==null?0:l)/100;
 /* customer research, if every figure is there */
 var a=['ps1','ps2','ra','rb'].map(function(k){return num(k,100)}),o=num('opp'),sv=num('val');s.adv=null;
 if(a.every(function(x){return x!=null})){var r1=K.rate(a[0]/100,a[2]/100,a[3]/100),r2=K.rate(a[1]/100,a[2]/100,a[3]/100);
  if(r1>0){s.adv={r1:r1,r2:r2,g:r2/r1-1};if(o!=null&&sv!=null){s.adv.inc=o*(r2-r1)*sv;if(s.kind!=='ill')s.adv.g=s.adv.inc/s.R}s.g=s.adv.g}}
 var me=num('me'),th=num('th');s.idx=me!=null&&th?me/th:null;
 s.op=pick('op');var n=num('n'),ad=num('a',100),sp=num('s'),d=num('d');s.n=n;s.a=ad==null?null:ad/100;s.s=sp;s.d=d||0;
 s.useE=!!s.op&&s.op!=='none'&&n!=null&&ad!=null&&sp!=null;
 var i1=num('i1',100),i2=num('i2',100);s.at=i1&&i2!=null?Math.max(0,(i1-i2)/i1):null;s.i=[i1,i2];
 var gm=num('gm',100);s.m=gm==null?null:gm/100;return s}
/* a scenario: the assumptions that move */
function base(){return{g:S.useC?S.g:0,p:S.useP?S.p:0,l:S.useP?S.l:0,a:S.useE?S.a:0}}
function scen(k){var b=base();if(k==='mid')return b;if(own[k]){var o=own[k];return{g:S.useC?o.g:0,p:S.useP?o.p:0,l:S.useP?o.l:0,a:S.useE?o.a:0}}var f=k==='low'?.5:1.5;return{g:b.g*f,p:b.p*f,l:b.l,a:Math.min(1,b.a*f)}}
function out(x){var o={c:K.choice(S.R,x.g),p:K.price(S.R,x.p,x.l),b:K.both(S.R,x.g,x.p,x.l),e:S.useE?K.perm(S.n,x.a,S.s,S.d):0};var e=apart()?0:o.e;o.t=o.b+e;if(S.m!=null)o.gp=K.profit(S.R,S.m,x.g,x.p,x.l,e);return o}
/* Permission is in real money, so it never joins a total that is shown per million of revenue */
function apart(){return S.kind==='ill'&&S.useE&&(S.useC||S.useP)}
function per(){return S.kind==='ill'&&(S.useC||S.useP||!S.useE)?' for every '+money(1e6)+' of revenue':' a year'}

function words(){var w=word(),sc=SC[pick('scope')]||SC.biz;$$('[data-w]',A).forEach(function(e){e.textContent=w[e.dataset.w]});$$('[data-sc]',A).forEach(function(e){e.textContent=sc});
 $$('[data-when]',A).forEach(function(e){var k=e.dataset.when.split(':');e.hidden=k[1].split(',').indexOf(pick(k[0]))<0})}
function set(id,h){var e=$('#'+id);if(e&&e.innerHTML!==h)e.innerHTML=h}
function live(){
 var R=S.R;set('rev-say',S.kind==='exact'?'We’ll work from '+money(R)+' a year.':S.kind==='range'?'We’ll work from '+money(R)+', '+(v('range')==='6'?'the bottom of that range.':'the middle of that range.'):'We’ll show what each change would be worth for every '+money(1e6)+' of revenue, so you can scale it yourself.');
 set('lv-c',S.useC?'<b>'+money(K.choice(R,S.g),true)+'</b><span>in revenue'+per()+(S.adv?', from your customer research':' if you won '+pc(S.g)+' more '+word().won)+'</span>':'<b class="off">Left out</b><span>You can add Choice back at any time.</span>');
 var be=K.even(S.p),x=K.price(R,S.p,S.l);
 set('lv-p',S.useP?'<b>'+money(x,true)+'</b><span>in revenue'+per()+(S.p?'. You could lose '+pc(be)+' of '+word().lose+' before the increase reduced your total revenue':'')+'</span>':'<b class="off">Left out</b><span>You can add Price back at any time.</span>');
 set('idx',S.idx?'Your price index is '+Math.round(S.idx*100)+', so you charge '+(Math.abs(S.idx-1)<.005?'about the same as':pc(Math.abs(S.idx-1),0)+(S.idx>1?' more than':' less than'))+' the alternative. That tells you where you’re starting from. It doesn’t show how much further customers would go.':'');
 var ad='';if($('#b-adv-c').open){ad=S.adv?'Your overall purchase rate would move from '+pc(S.adv.r1)+' to '+pc(S.adv.r2)+'.'+(S.adv.inc==null?' Add the last two figures to turn that into revenue. Until then we’ve applied the same relative change to your baseline.':S.kind==='ill'?' As you haven’t given us your revenue, we’ve applied the same relative change to the illustrative baseline.':' Across those opportunities, that’s '+money(S.adv.inc,true)+' a year.'):'Add all four percentages and we’ll use your research in place of the scenario above.'}set('adv-say',ad);
 var o=OP[S.op];
 set('lv-e',!o?'<b class="off">Your choice</b><span>Pick the kind of opportunity you’d like to explore. It’s fine not to have one.</span>':S.useE?'<b>'+money(K.perm(S.n,S.a,S.s,S.d),true)+'</b><span>in revenue a year from '+o.t+(S.d?', after what it would replace':'')+'</span>':'<b class="off">'+(S.op==='none'?'Start here':'No figures needed')+'</b><span>'+(S.op==='none'?'Three questions that tend to lead somewhere.':'Add three estimates if you have them, or take the questions with you.')+'</span>');
 set('ask',o?'<h4>'+(S.op==='none'?'Where to start looking':'Worth asking before you put a number on it')+'</h4><ul>'+o.q.map(function(q){return'<li>'+q+'</li>'}).join('')+'</ul>':'');$('#ask').hidden=!o;
 set('at-say',S.at!=null&&S.useE?'If both ideas were tested the same way, '+pc(S.at,0)+' of the interest came with your name. That would put '+money(S.n*S.a*S.s*S.at)+' of the revenue down to your brand. People say yes in research more often than they buy, so treat it as a ceiling.':S.at!=null?'If both ideas were tested the same way, '+pc(S.at,0)+' of the interest came with your name. People say yes in research more often than they buy.':'')}

function tag(k){return'<span class="tg '+k+'">'+{d:'Known data',a:'Your assumption',i:'Illustrative scenario'}[k]+'</span>'}
function assume(){var L=[],w=word();
 L.push(['Annual revenue',S.kind==='ill'?money(1e6)+' as an example':money(S.R),S.kind==='exact'?'d':S.kind==='range'?'a':'i',S.kind==='range'?RG[v('range')][1]+'. We used '+(v('range')==='6'?'the bottom':'the middle')+' of the range':S.kind==='ill'?'Scale every result to your own revenue':'The figure you entered']);
 if(S.useC)L.push(['More '+w.won,pc(S.g),S.adv?'a':touch.g?'a':'i',S.adv?'Worked out from your preference and purchase rates':'A relative increase in sales volume']);
 if(S.useP){L.push(['Higher '+w.price,pc(S.p),touch.p?'a':'i','What customers really pay, so fewer discounts count too']);L.push(['Volume lost to the higher price',pc(S.l),touch.l?'a':'i','Revenue breaks even at '+pc(K.even(S.p))])}
 if(S.useE){L.push(['People you could reach',new Intl.NumberFormat('en-GB').format(S.n),'a','For '+OP[S.op].t]);L.push(['Share who’d buy',pc(S.a),'a','Actual purchases, which are usually fewer than people who say they’re interested']);L.push(['What each would spend a year',money(S.s),'a','Before any costs']);if(S.d)L.push(['Existing revenue it would replace',money(S.d),'a','Taken off the total'])}
 if(S.m!=null)L.push(['Gross margin',pc(S.m),'a','Used for all three areas']);
 return L}
var FIND={g:['Whether you could win that many more WON','Compare how often you win when people already prefer you with how often you win when they don’t.'],p:['Whether customers would pay the higher price','Test two or three prices on real quotes or live offers.'],l:['How much business a price rise would cost you','Look at what happened to volume after your last increase, by customer type.'],a:['How many people would really buy the new offer','Ask for a commitment, such as a deposit or a signed pilot. Interest alone isn’t enough.'],n:['How many customers you could realistically reach','Count the ones you can name or already have a route to.'],s:['What they’d spend each year','Look at what they pay now to solve the same problem another way.']};
function sway(){var b=base(),L=[];function add(k,f){L.push([k,Math.abs(f(1.5)-f(.5))])}
 ['g','p','l'].forEach(function(k){if(b[k])add(k,function(m){var x=Object.assign({},b);x[k]=b[k]*m;return out(x).t})});
 if(S.useE&&!apart())['a','n','s'].forEach(function(k){add(k,function(m){return K.perm(S.n,S.a,S.s,0)*m})});
 L.sort(function(a,b){return b[1]-a[1]});
 /* the three Permission estimates sway the total equally, so name one of them before repeating the rest */
 var lead=[],rest=[],one=0;L.forEach(function(q){if('ans'.indexOf(q[0])>=0&&one++)rest.push(q);else lead.push(q)});return lead.concat(rest).slice(0,3)}

function results(){var N={low:'Conservative',mid:'Your assumptions',high:'Ambitious'},x=scen(act),o=out(x),any=S.useC||S.useP||S.useE;
 $('#rs-none').hidden=any;$('#rs-all').hidden=!any;if(!any)return;
 set('rs-v',money(o.t,true));set('rs-u',(o.t<0?'less':'potential additional')+' revenue'+per());
 $$('[data-act]',A).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.act===act)});
 /* sliders show the scenario on screen */
 [['g',S.useC&&!S.adv,20],['p',S.useP,20],['l',S.useP,20],['a',S.useE,50]].forEach(function(q){var r=$('#s-'+q[0]);r.closest('.sl').hidden=!q[1];var n=x[q[0]]*100;r.max=Math.max(q[2],Math.ceil(n*1.5));if(document.activeElement!==r)r.value=n;$('#o-'+q[0]).textContent=pc(x[q[0]]);r.style.setProperty('--f',Math.min(100,n/r.max*100)+'%')});
 /* bars */
 var P=[['c','saf','Choice','Winning more of the demand that exists',S.useC,o.c],['p','per','Price','Earning more from each sale',S.useP,o.p],['e','ros','Permission','Selling something new',S.useE,o.e]],mx=Math.max.apply(0,['low','mid','high'].map(function(k){var q=out(scen(k));return Math.max(Math.abs(q.c),Math.abs(q.p),Math.abs(q.e))}))||1;
 set('rs-b',P.map(function(q){return'<li><div class="h"><h4>'+q[2]+'</h4><p>'+q[3]+'</p></div><div class="m">'+(q[4]?'<b>'+money(q[5],true)+'</b><span class="bar g-'+q[1]+'" style="width:'+Math.max(1.2,Math.abs(q[5])/mx*100).toFixed(1)+'%"></span>':'<p class="no">'+(q[0]==='e'?'No revenue estimate, because we haven’t made one up. <button type="button" class="lk" data-go="4">Add your estimates</button>':'Left out. <button type="button" class="lk" data-go="'+(q[0]==='c'?2:3)+'">Add it back</button>')+'</p>')+'</div></li>'}).join(''));
 var bo=S.useC&&S.useP;$('#rs-ov').hidden=!bo&&!S.useE;set('rs-ov',(bo?'Choice and Price affect the same sales, so we work them out together: '+money(o.b,true)+', against '+money(o.c+o.p,true)+' if you simply added them up. ':'')+(apart()?'Permission comes from your own estimates and the other two are for every '+money(1e6)+' of revenue, so we keep it out of the total. Add your revenue to see them together.':S.useE?'Permission is new revenue, so it’s added separately'+(S.d?' after taking off what it would replace.':'.'):''));
 /* side by side */
 var cs=['low','mid','high'],O=cs.map(function(k){return out(scen(k))}),X=cs.map(scen),row=function(t,f,c){return'<tr'+(c?' class="'+c+'"':'')+'><th scope="row">'+t+'</th>'+cs.map(function(k,i){return'<td'+(k===act?' class="on"':'')+'>'+f(O[i],X[i])+'</td>'}).join('')+'</tr>'};
 set('rs-t','<thead><tr><td></td>'+cs.map(function(k){return'<th scope="col"'+(k===act?' class="on"':'')+'>'+N[k]+'</th>'}).join('')+'</tr></thead><tbody>'+(S.useC?row('Choice',function(q){return money(q.c,true)}):'')+(S.useP?row('Price',function(q){return money(q.p,true)}):'')+(bo?row('Choice and Price together',function(q){return money(q.b,true)}):'')+(S.useE?row('Permission',function(q){return money(q.e,true)}):'')+row('Potential revenue',function(q){return money(q.t,true)},'tot')+(S.m!=null?row('Potential gross profit',function(q){return money(q.gp,true)},'tot'):'')+'</tbody>');
 set('rs-a',assume().map(function(q){return'<li><div><h4>'+q[0]+'</h4><p>'+q[3]+'</p></div><b>'+q[1]+'</b>'+tag(q[2])+'</li>'}).join(''));
 set('rs-f',sway().map(function(q){var f=FIND[q[0]];return'<li><h4>'+f[0].replace('WON',word().won)+'</h4><p>'+f[1]+'</p></li>'}).join(''))}
function all(){S=read();words();live();if(step===5||seen)results()}
function props(){return{model:pick('model'),scope:pick('scope'),areas:[S.useC,S.useP,S.useE].filter(Boolean).length,entry_route:from()}}
function go(n,quiet){step=n;for(var i=1;i<=5;i++){$('#st-'+i).hidden=i!==n;var b=$('#pg-'+i);if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.parentNode.classList.toggle('done',i<n)}
 $('#bk').hidden=n===1;$('.nx',A).hidden=n===5;$('#nx').hidden=n===5;$('#nx').textContent=n===4?'See my results':'Continue';all();
 if(!quiet){$('#af').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});$('h2',$('#st-'+n)).focus({preventScroll:true});track('assessment_step',{step:n});if(n===5){track('assessment_built',props());if(!seen)track('assessment_result_viewed',props());seen=true}}}
A.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.dataset.go){go(+b.dataset.go)}
 else if(b.dataset.set){var q=b.dataset.set.split(':');$('#b-'+q[0]).value=q[1];touch[q[0]]=0;own={low:null,high:null};all();chips()}
 else if(b.dataset.act){act=b.dataset.act;results()}
 else if(b.id==='nx'||b.id==='bk'){var x=b.id==='nx'&&$('[aria-invalid]',$('#st-'+step));if(x){x.focus();return}go(step+(b.id==='nx'?1:-1))}
 else if(b.id==='rs-copy')copy();
 else if(b.id==='rs-print')window.print();
 else if(b.id==='rs-reset'){own={low:null,high:null};act='mid';results()}});
function chips(){$$('[data-set]',A).forEach(function(b){var q=b.dataset.set.split(':');b.setAttribute('aria-pressed',$('#b-'+q[0]).value.trim()===q[1])})}
function changed(e){var t=e.target;if(!t.closest('#assess'))return;if(!started){started=true;track('assessment_start',{entry_route:from()})}
 if(/^s-/.test(t.id)){var k=t.id.slice(2),n=+t.value/100;if(act==='mid'){$('#b-'+k).value=String(+(+t.value).toFixed(1));touch[k]=1;S=read()}else{own[act]=scen(act);own[act][k]=n}results();chips();return}
 if(/^b-[gpl]$/.test(t.id))touch[t.id.slice(2)]=1;
 if(t.id==='b-rev'&&t.value&&pick('rev')!=='exact')$('input[name="b-rev"][value=exact]').checked=true;
 all();chips()}
A.addEventListener('input',changed);A.addEventListener('change',changed);
A.addEventListener('toggle',function(e){if(e.target.matches('details'))live()},true);
A.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches('input[type=text]')){e.preventDefault();$('#nx').click()}});
function copy(){var o=['Brand Value Assessment, More & Other',''],N={low:'Conservative',mid:'Your assumptions',high:'Ambitious'};['low','mid','high'].forEach(function(k){var q=out(scen(k));o.push(N[k]+': '+money(q.t,true)+' potential revenue'+per()+(q.gp!=null?', '+money(q.gp,true)+' gross profit':''))});var q=out(scen(act));o.push('',N[act]+' in detail');if(S.useC)o.push('Choice: '+money(q.c,true));if(S.useP)o.push('Price: '+money(q.p,true));if(S.useC&&S.useP)o.push('Choice and Price together: '+money(q.b,true));if(S.useE)o.push('Permission: '+money(q.e,true));
 o.push('','Assumptions behind “Your assumptions”');assume().forEach(function(a){o.push(a[0]+': '+a[1]+' ('+{d:'known data',a:'your assumption',i:'illustrative scenario'}[a[2]]+')')});o.push('','What to find out first');sway().forEach(function(a){o.push(FIND[a[0]][0].replace('WON',word().won)+'. '+FIND[a[0]][1])});o.push('',$('#rs-d').textContent.trim());
 var t=o.join('\n'),st=$('#rs-st'),no=function(){st.textContent='Copying isn’t available in this browser. Try printing instead.'};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){st.textContent='Copied. Paste it wherever you need it.';track('assessment_copied',props())},no);else no()}
go(1,true);chips();
})();
