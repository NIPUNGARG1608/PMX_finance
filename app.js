const $=id=>document.getElementById(id),val=id=>+$(id).value,rsf=x=>'₹'+Math.round(x).toLocaleString('en-IN'),pc=x=>Math.round(100*x)+'%',month=[0,18,12,12,6,12,14,12];
let ret=rates(snapshot),pending='',saved='';
function showFeed(a){
 $('market').innerHTML=a.map((s,i)=>'<article><small>'+['HDFC LIQUID • DIRECT GROWTH','UTI NIFTY 50 INDEX • DIRECT GROWTH'][i]+'</small><strong>₹'+Number(s.data[0].nav).toFixed(4)+'</strong>As of '+s.data[0].date+' · '+((s.data[0].nav/s.data[1].nav-1)*100).toFixed(3)+'% vs prior NAV</article>').join('');
}
showFeed(snapshot);
async function refresh(){
 $('refresh').disabled=true;$('feed').textContent='Checking latest daily data…';
 try{
 const data=await Promise.all([119091,120716].map(async id=>{
 let r=await fetch((location.origin==='http://127.0.0.1:8781'?'':'https://api.mfapi.in')+'/mf/'+id,{signal:AbortSignal.timeout(18000),cache:'no-store'});if(!r.ok)throw Error();return r.json()}));
 let next=rates(data),iso=s=>s.data[0].date.split('-').reverse().join('-');
 if(data.some((s,i)=>iso(s)<iso(snapshot[i])||Date.now()-Date.parse(iso(s))>7*86400000))throw Error();
 snapshot=data;ret=next;showFeed(snapshot);$('feed').textContent='Retrieved daily data · '+new Date().toLocaleString('en-IN')+' · daily, not intraday';if(!$('modal').open)render()
 }catch{$('feed').textContent='Refresh unavailable or data rejected. Showing last accepted dated snapshot.'}finally{$('refresh').disabled=false}
}
function render(){
 $('recovery').replaceChildren();$('goalHead').replaceChildren();$('caseResult').replaceChildren();$('repair').replaceChildren();const valid=$('inputs').checkValidity();$('bench').innerHTML=$('routes').innerHTML=$('chart').innerHTML=$('decision').textContent=$('forecast').textContent=$('explain').textContent='';
 $('target').textContent='—';$('subtitle').textContent='';$('msg').textContent='Check the highlighted inputs.';if(!valid){$('inputs').reportValidity();return}
 let n=val('n');Array.from($('shock').options).forEach((o,i)=>o.disabled=month[i]>n);if($('shock').selectedOptions[0].disabled)$('shock').selectedIndex=0;
 let idx=$('shock').selectedIndex,p={n,save:val('save'),pay:val('pay'),inf:val('inf')/100,price:val('price'),loss:val('loss'),event:$('shock').value,after:month[idx],flex:!!$('flex').selectedIndex,stable:!!$('stable').selectedIndex,reserve:!$('reserve').selectedIndex,cashRate:val('cr')/100};
 let a=[0,.5,1].map(d=>benchmark(p,d)),t=a[0].t;
 $('title').textContent=$('name1').value;$('target').textContent=rsf(t);$('subtitle').textContent=n+' months · '+rsf(p.save)+' saved · '+rsf(p.pay)+' per month';
 $('msg').textContent=['Check affordability before taking risk. The three benchmarks below hold their original splits.','No equity in the static benchmarks. No sale prompted. The historical panel uses actual past returns, separately.','No equity gain for cash or debt. Do not count a hypothetical windfall.','Replace first-year inflation with 10%. Catch-up starts in month 13.','Debt assumption falls from 7% to 6.5% after month six. Verify actual rates first.','Illustration: a ₹35,000 salary becomes ₹42,000. Monthly savings are unchanged until confirmed.','Skip months 13–14. Reassess disposable income before resuming.','Illustrative 20% import exposure × 10% currency move. Confirm quote before repricing.'][idx];
 let max=Math.max(t,p.price,...a.flatMap(x=>x.path))*1.1;
 let line=(arr,color)=>'<polyline fill="none" stroke="'+color+'" stroke-width="3" points="'+arr.map((v,i)=>(15+i*670/n)+','+(184-v/max*175)).join(' ')+'"/>';
 let costs=a[0].path.map((_,i)=>p.price*(p.event==='inflation'?1.10**(Math.min(i,12)/12)*(1+p.inf)**(Math.max(i-12,0)/12):(1+p.inf)**(i/12))*(p.event==='fx'&&i>=12?1.02:1));
 $('chart').innerHTML='<svg viewBox="0 0 700 215"><path d="M15 10V184H685" stroke="#cad6de" fill="none"/>'+line(costs,'#4355b2')+line(a[0].path,'#00775e')+line(a[2].path,'#bc6a12')+'<text x="16" y="208">Today</text><text x="584" y="208">Month '+n+'</text></svg><p><b style="color:#4355b2">Purchase price</b> &nbsp; <b>Savings</b> &nbsp; <b style="color:#bc6a12">Debt benchmark</b></p>';
 $('bench').innerHTML=a.map((z,k)=>'<article><small>'+['SAVINGS ONLY','50% SAVINGS / 50% DEBT','DEBT ONLY'][k]+'</small><strong>'+rsf(z.v)+'</strong>Gap '+rsf(z.gap)+'<hr>'+(z.extra===null?'Deadline reached. Review one-off funding.':z.extra?'Needs +'+rsf(z.extra)+'/mo from month '+(p.after+1):'Covers modelled cost')+'</article>').join('');
 if(document.getElementById('repair'))repair();let q=$('quotes').value.trim().split(/[\s,]+/).map(Number),f=q.length<=36&&q.every(x=>x>0&&x<1e10)&&q.at(-1)===p.price&&quoteForecast(q,n,p.price);
 $('forecast').textContent=f?'Mean absolute error '+rsf(f.err)+' vs flat '+rsf(f.flat)+' · '+(f.pass?'Six-month trend estimate ':'Flat fallback ')+rsf(f.price):'Supply 12–36 valid observations ending at the current price.';
 guideNote(p,a);recovery(p,a);let routes=compare({...p,event:'base',after:0},ret),best=routes.at(-1);
 $('explain').textContent='Independent baseline without simulated shocks. '+best.count+' rolling '+n+'-month windows. '+(!p.reserve||!p.stable||!p.loss||n<=6?'Cash only under current constraints. Confirm reserve, stable income and loss capacity to explore other routes.':'Only distinct screened routes shown. Historical range shows the 10th to 90th percentiles.');
 $('routes').innerHTML=routes.map(({mid,d,e,stress,low,high,hit,count},i)=>'<article><small>'+(!i?'CASH REFERENCE':i===routes.length-1?'HIGHEST LOWER-TAIL VALUE':'LOWER STRESS')+'</small><strong>'+rsf(mid.v)+'</strong>Historical median<svg viewBox="0 0 270 65"><path d="M135 0 V25 H40 V39 M135 25 V39 M135 25 H230 V39" fill="none" stroke="#0a987c"/>'+[1-d-e,d,e].map((v,j)=>'<text font-size="12" text-anchor="middle" x="'+(40+95*j)+'" y="56">'+['Cash','Debt','Equity'][j]+' '+pc(v)+'</text>').join('')+'</svg><p>'+rsf(low)+' to '+rsf(high)+'</p>Covered in '+hit+' / '+count+' windows<br>Stress screen '+rsf(stress)+'<p><button data-i="'+i+'">Review split</button></p></article>').join('');
 $('decision').textContent=best.low<best.mid.t?'Even the strongest lower-tail result misses by '+rsf(best.mid.t-best.low)+'. Keep the budget limit. Review a cheaper variant or confirmed top-up.':'At least one route covered the target at its historical 10th percentile. Verify current costs and cash availability.';
 graphGoal(p,a,costs,routes);document.querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>{
 let {d,e,mid}=routes[+el.dataset.i];choice={form:Array.from($('inputs').elements,x=>x.value),name:$('name1').value,n:p.n,t:mid.t,d,e,save:p.save,pay:p.pay,parts:[0,0,0]};let amount=x=>split(x,d,e).map(rsf).join(' / ');
 pending=$('name1').value+' • '+n+' months • '+rsf(p.price)+' today • cash / debt / equity: '+amount(p.save)+' initially, '+amount(p.pay)+' monthly.';
 $('review').textContent=(saved?'Previous: '+saved+' Proposed: ':'Proposed: ')+pending+' Baseline only. '+(mid.trades.length?'Median replay example: '+mid.trades.map(([i,b,c])=>'month '+i+' from '+b.map(rsf).join('/')+' to '+c.map(rsf).join('/')).join('. '):'No scheduled transfer in median replay.')+' Values can fall. Save as your single baseline goal. An unfunded plan will be replaced. Funding is separate. No money moves.';
 $('modal').showModal()})
}
$('yes').onclick=()=>{saved=pending;$('log').textContent='Saved simulation • '+saved;$('modal').close()};
$('no').onclick=()=>$('modal').close();
$('inputs').onsubmit=e=>e.preventDefault();$('inputs').onchange=$('shock').onchange=$('quotes').oninput=render;$('concern').oninput=()=>{$('suggestion').textContent='Use fictional details only.'};
$('refresh').onclick=refresh;
$('reset').onclick=()=>{$('inputs').reset();$('concern').value='';$('suggestion').textContent='Use fictional details only.';$('quotes').value='';$('shock').selectedIndex=0;render()};
$('custom').onclick=()=>{$('reset').click();$('name1').value='My scooter';$('price').value=80000;$('save').value=60000;$('pay').value=1200;$('stable').selectedIndex=1;$('loss').value=3000;render()};

