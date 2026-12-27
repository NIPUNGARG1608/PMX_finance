let ticking=false,tracker=[],intervalId=null,quotesSeed=[[1228.80,-0.50,"2026-12-24T15:38:07+05:30","RELIANCE:NSE","Google Finance"]],watching=false,feedMessage='Dated quotes • refresh off',chartIndex=10,screenRange=30;
const basePrices=assets.map(a=>a[2]),tracks=assets.map(a=>[a[2]]);
function markToMarket(){return state?.goal?sum(state.goal.parts)+linkedValue():0}
function linkedValue(){return Object.keys(state?.goal?.links||{}).reduce((v,i)=>v+(state.goal.links[i]?Math.min(state.goal.links[i],state.hold?.[i]||0)*Math.round(assets[i][2]*100)/100:0),0)}
function pnl(){return holdValue()-sum(Object.values(state?.cost||{}))}
function seriesSvg(arrays,labels,id){
 const max=Math.max(...arrays.flat()),min=Math.min(...arrays.flat()),range=(max-min)||1,colors=['#57e8bd','#a5b6ff','#ffd082'],x=i=>20+700*i/(arrays[0].length-1),y=v=>178-146*(v-min)/range;
 let svg='<svg viewBox="0 0 740 215" id="'+id+'" role="img" aria-label="'+labels.join(', ')+'"><defs><linearGradient id="fade'+id+'" x2="0" y2="1"><stop stop-color="#38e2be" stop-opacity=".36"/><stop offset="1" stop-color="#38e2be" stop-opacity="0"/></linearGradient></defs>';
 for(let j=0;j<5;j++)svg+='<path stroke="#ffffff21" stroke-dasharray="4 5" d="M20 '+(32+36.5*j)+'h700"/>';
 arrays.forEach((a,j)=>{let points=a.map((v,i)=>x(i)+','+y(v)).join(' ');if(!j)svg+='<polygon points="20,183 '+points+' 720,183" fill="url(#fade'+id+')"/>';
 svg+='<polyline fill="none" stroke-width="3" stroke-linejoin="round" stroke="'+colors[j]+'" points="'+points+'"/><circle cx="720" cy="'+y(a.at(-1))+'" r="5" fill="'+colors[j]+'"/>'});
 svg+='<path id="'+id+'hair" d="M720 20V182" stroke="#fff9"/>';
 return svg+'<text fill="#c0d6de" x="20" y="208" font-size="16">'+labels[0]+'</text><text fill="#c0d6de" text-anchor="end" x="720" y="208" font-size="16">'+labels[1]+'</text></svg>'
}
function cursor(id,N,fn){let svg=$(id);if(!svg)return;function point(i){$(id+'hair').setAttribute('d','M'+(20+700*i/(N-1))+' 20V182');fn(i)}
 mobileChart(id,N,point);svg.onpointermove=e=>{let p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;point(Math.max(0,Math.min(N-1,Math.round((p.matrixTransform(svg.getScreenCTM().inverse()).x-20)/700*(N-1)))))};
 svg.onpointerleave=()=>point(N-1);point(N-1)}
function leadChart(){
 let i=chartIndex,A=assets[i],actual=i===8||i===9,ar=actual?snapshot[i-8].data.slice(0,screenRange).reverse().map(r=>+r.nav):tracks[i].slice(-screenRange);
 if(ar.length<2)ar=Array.from({length:screenRange},(_,j)=>A[2]*(1+(.002*Math.sin(j*.7+i)+.002*Math.sin(j*3.1+i))*(1-j/(screenRange-1))-(A[3]/100)*(1-j/(screenRange-1))));
 let t=$('heroChart');if(!t)return;
 t.innerHTML='<div class=row><div><small>'+ (actual?'PUBLISHED NAV HISTORY':tracks[i].length>1?'PAPER MARKET • SIMULATED TICKS':'PAPER MARKET • ILLUSTRATIVE PATH')+'</small><h2>'+A[0]+'</h2></div><div>'+[10,11,9].map(j=>'<button class="chip '+(i===j?'selected':'')+'" onclick="chartIndex='+j+';leadChart()">'+(['Nifty 50','Sensex','Index fund'][[10,11,9].indexOf(j)])+'</button>').join(' ')+'</div></div><div id=readQuote></div>'+seriesSvg([ar],[actual?'Earlier NAV':'Start',actual?snapshot[i-8].data[0].date:'Latest sample'],'exploreChart')+'<div class=row><span class=note>Move across the chart to inspect values</span><div>'+[15,30,60].map(n=>'<button class="chip '+(screenRange===n?'selected':'')+'" onclick="screenRange='+n+';leadChart()">'+n+' pts</button>').join(' ')+'</div></div>';
 cursor('exploreChart',ar.length,j=>$('readQuote').innerHTML='<b>'+(actual?'₹':'')+ar[j].toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b> &nbsp; '+(actual?snapshot[i-8].data[ar.length-1-j].date:'Sample '+(j+1))+' · '+((ar[j]/ar[0]-1)*100).toFixed(2)+'% from start')
}
function graphGoal(p,a,costs,routes){
 let g=state?.goal,goal=$('goalHead');if(!goal)return;
 goal.innerHTML='<div class=scope><div class=row><div><small>GOALS / '+p.n+' MONTHS</small><h2>'+esc($('name1').value)+'</h2></div><div><small>PROJECTED PRICE</small><h2>'+rsf(a[0].t)+'</h2></div></div><div class=note id=readGoal></div>'+seriesSvg([a[0].path,costs,a[2].path],['Today','Month '+p.n],'fundChart')+'<div class="smallrow note"><span style="color:#57e8bd">● Savings</span><span style="color:#a5b6ff">● Purchase cost</span><span style="color:#ffd082">● Debt benchmark</span></div></div><div class=panel><span class=pill>Plan conditions</span><div class=rule><b>'+rsf(p.pay)+' / month</b>Contribution limit</div><div class=rule><b>'+(!p.reserve?'Reserve missing':!p.stable?'Income unconfirmed':p.loss<=0?'No loss budget':p.n<=6?'Final six months':p.flex&&p.n>24?'Flexible timeline':'Equity excluded')+'</b>'+routes.length+' eligible route(s)</div><div class=rule><b>'+rsf(a[0].gap)+' shortfall</b>Savings at deadline</div><button class=alt onclick="$(\'routes\').scrollIntoView({block:\'center\'})">See mind maps ↓</button></div>';
 cursor('fundChart',p.n+1,i=>$('readGoal').textContent='M'+i+' · Savings '+rsf(a[0].path[i])+' · Price '+rsf(costs[i])+' · Debt '+rsf(a[2].path[i]));
 document.querySelectorAll('#routes article').forEach((card,i)=>{
 let r=routes[i],w=[1-r.d-r.e,r.d,r.e],svg=card.querySelector('svg');svg.querySelectorAll('text').forEach(e=>e.remove());svg.setAttribute('viewBox','0 0 270 40');
 svg.insertAdjacentHTML('beforebegin','<div class=maproot>'+rsf(p.save)+' starting capital</div>');
 svg.insertAdjacentHTML('afterend','<div class=branches>'+w.map((v,j)=>'<div>'+['Cash','Debt','Equity'][j]+' '+pc(v)+'<b>'+rsf(p.save*v)+'</b>'+rsf(p.pay*v)+'/mo</div>').join('')+'</div><div class=bands>'+w.map(v=>'<i style="width:'+pc(v)+'"></i>').join('')+'</div><span class=soft>10th–90th percentile</span>');
 card.querySelector('button').insertAdjacentHTML('beforebegin','<div class=rule>Median path reaches target <b>'+(r.mid.first===null?'Beyond deadline':'Month '+r.mid.first)+'</b></div>')
 })
}
function linkStock(i){
 let g=state?.goal;if(!g)return;g.links??={};let old=g.links[i],q=state.hold[i];
 ask(old?'Unlink holding?':'Track with goal?',(old?'Remove ':'Include ')+q+' units of '+assets[i][0]+' in the progress view only. Selling reduces the linked balance. No transfer or change to risk eligibility.',()=>{g.links[i]=old?0:q;record((old?'Unlinked ':'Linked ')+assets[i][0]);go('Portfolio')})
}
function positionSummary(){return '<section><div class=row><h2>Paper portfolio</h2><button class=alt onclick="go(\'Watchlist\')">Watchlist</button></div><div class=three>'+metric('MARKET VALUE','<span id=mv></span>')+metric('UNREALISED P&L','<span id=upnl></span>')+metric('REALISED P&L',money(state.real||0))+'</div></section>'}
function monitor(){
 if(!state?.goal)return '';
 return '<section class=scope><div class=row><div><small>SAVED GOAL • '+esc(state.goal.name)+'</small><h2 id=covered></h2></div><button onclick="go(\'Portfolio\')">Manage portfolio →</button></div><div class=meter><i id=progress></i></div><div id=alertGoal class=note></div>'+(page==='Goals'?'<p class=note>Planner below is a separate what-if comparison. It will not change this saved target.</p>':'')+'</section>'}
function updateQuotes(){
 document.querySelectorAll('[data-index]').forEach(el=>el.textContent=assets[+el.dataset.index][2].toLocaleString('en-IN'));
 if($('mv')){$('mv').textContent=money(holdValue());$('upnl').textContent=money(pnl())}
 if($('covered')&&state?.goal){let v=markToMarket(),t=state.goal.t;$('covered').textContent=money(v)+' / '+money(t);$('progress').style.width=Math.min(100,100*v/t)+'%';$('alertGoal').textContent='Includes '+money(linkedValue())+' in linked holdings, counted once. '+(v>=t?'Target covered on paper. Review settlement and secure funds before purchase.':'Gap '+money(t-v)+' • '+money(Math.ceil((t-v)/state.goal.n))+'/month at zero growth over the full term.') }
 document.querySelectorAll('[data-price]').forEach(el=>el.textContent=money(assets[+el.dataset.price][2]));
 document.querySelectorAll('[data-pct]').forEach(el=>el.innerHTML=change(+el.dataset.pct));
 if($('totalInvest'))$('totalInvest').textContent=money(holdValue()+(state?.goal?sum(state.goal.parts):0));
 if($('feedNote'))$('feedNote').textContent=(ticking?'Simulated every 3s':'Paper prices paused')+' · '+feedMessage;
}
function tick(){
 if(!ticking||document.hidden||document.querySelector('dialog[open]'))return;
 assets.forEach((a,i)=>{if(i===8||i===9)return;
 let old=a[2],prior=old/(1+a[3]/100);a[2]=Math.max(1,Math.round(old*(1+(Math.random()-.5)*.004)*100)/100);a[3]=100*(a[2]/prior-1);tracks[i].push(a[2]);if(tracks[i].length>90)tracks[i].shift()});
 updateQuotes();if(chartIndex>=10)leadChart()
}
function pulse(){$('pulse').hidden=false;
 $('pulse').innerHTML='<i class=dot></i><small id=feedNote></small><button class=alt onclick="ticking=!ticking;pulse();tick()">'+(ticking?'Pause':'Play')+' paper market</button><button class=alt onclick="feedDialog()">Market quotes ↗</button>';
 updateQuotes()
}
function feedDialog(){
 let local=location.origin==='http://127.0.0.1:8781';
 info('Public market snapshots','<p class=soft>Source by row • time in India • may be delayed. Paper prices remain separate. Optional read-only provider requests use seven fixed symbols and require a local API configuration. Missing quotes are never replaced with simulations.</p><div id=feedRows></div><p id=feedText></p>'+(local?'<button onclick="pollToggle()">'+(watching?'Stop monitoring':'Refresh every 30s')+'</button>':'<p>For refresh, launch the local server included in the ZIP.</p>'));feedRows()
}
function feedRows(){if(!$('feedRows'))return;$('feedRows').innerHTML=quotesSeed.map((q,i)=>q?'<div class=lineitem><a target=_blank rel=noreferrer href="https://www.google.com/finance/quote/'+encodeURIComponent(q[3])+'">'+q[3].split(':')[0]+' · '+q[4]+'</a> <b>'+q[0].toLocaleString('en-IN')+'</b> <span class=soft>'+new Date(q[2]).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+'</span></div>':'').join('')||'No verified snapshots available.';$('feedText').textContent=feedMessage}
async function poll(){
 if(!watching)return;feedMessage='Checking public pages…';updateQuotes();feedRows();
 try{let r=await fetch('/quotes',{signal:AbortSignal.timeout(12000)}),data=await r.json();if(!watching)return;if(!data.length){feedMessage='No provider token • showing dated snapshot';watching=false;clearInterval(intervalId);updateQuotes();feedRows();return}
 let count=0;data.forEach((q,i)=>{if(q&&(!quotesSeed[i]||q[2]>=quotesSeed[i][2])){quotesSeed[i]=q;count++}});
 feedMessage=count?'Checked '+count+' quotes at '+new Date().toLocaleTimeString():'No updates • previous dates retained'
 }catch{feedMessage='Feed unavailable • previous dates retained'}updateQuotes();feedRows()
}
function pollToggle(){watching=!watching;clearInterval(intervalId);if(watching){poll();intervalId=setInterval(poll,30000)}else feedMessage='Refresh off';feedDialog();updateQuotes()}
setInterval(tick,3000)

