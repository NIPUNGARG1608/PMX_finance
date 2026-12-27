const assets=[
 ['Reliance Industries','RI',1274,1.38,'#a6701e'],['HDFC Bank','HB',946,-.54,'#204f9a'],['Tata Motors','TM',726,2.15,'#0057ba'],['Infosys','IN',1518,.86,'#147cab'],['Bharti Airtel','BA',1740,-1.23,'#ce213d'],['ITC','IT',426,.74,'#32367c'],['TCS','TC',3230,-.68,'#643bb4'],['SBI','SB',887,1.05,'#057eb8'],
 ['HDFC Liquid Fund','HL',+snapshot[0].data[0].nav,0,'#154994'],['UTI Nifty 50 Index','UT',+snapshot[1].data[0].nav,0,'#bc5109'],
 ['NIFTY 50','N',24618.55,.45,'#008760'],['SENSEX','S',80735.2,.38,'#008760'],['BANK NIFTY','B',55650.6,-.24,'#be5139']];
let guestWatch=[0,1,3],filterMode=0;
const watch=()=>state?(state.watch??=[0,1,3]):guestWatch;
function syncFunds(){snapshot.forEach((s,i)=>{assets[i+8][2]=+s.data[0].nav;assets[i+8][3]=(s.data[0].nav/s.data[1].nav-1)*100})}
function change(i){let p=assets[i][3];return '<span class="'+(p>=0?'up':'down')+'">'+(p>=0?'+':'')+p.toFixed(2)+'%</span>'}
function spark(i){
 let up=assets[i][3]>=0,arr=i===8||i===9?snapshot[i-8].data.slice(0,32).reverse().map(r=>+r.nav):Array.from({length:35},(_,x)=>Math.sin(x*.43+i)*4+Math.cos(11*x+i*9)*3+Math.sin(x*12.3+i*2)*4+(up?1:-1)*x*.42);
 let low=Math.min(...arr),range=Math.max(...arr)-low||1;
 return '<svg viewBox="0 0 130 38" aria-hidden="true"><polyline fill="none" stroke="'+(up?'#00a979':'#df644c')+'" stroke-width="1.65" stroke-linejoin="round" points="'+arr.map((v,j)=>j*129/(arr.length-1)+','+(35-31*(v-low)/range)).join(' ')+'"/></svg>'
}
function mark(i){return '<span class=mark style="color:'+assets[i][4]+'">'+assets[i][1]+'</span>'}
function line(i){let a=assets[i];return '<button class=stockline onclick="instrument('+i+')">'+mark(i)+'<span>'+a[0]+'</span>'+spark(i)+'<span><span data-price="'+i+'">'+money(a[2])+'</span><br><span data-pct="'+i+'">'+change(i)+'</span></span></button>'}
function indexCard(i){let a=assets[i];return '<button onclick="instrument('+i+')">'+spark(i)+'<b>'+a[0]+'</b><strong data-index="'+i+'">'+a[2].toLocaleString('en-IN')+'</strong><span data-pct="'+i+'">'+change(i)+'</span> <span class=soft>today</span></button>'}
function card(i){return '<button onclick="instrument('+i+')">'+mark(i)+'<b>'+assets[i][0]+'</b>'+spark(i)+'<span data-price="'+i+'">'+money(assets[i][2])+'</span> <span data-pct="'+i+'">'+change(i)+'</span></button>'}
function instrument(i){
 let a=assets[i],held=state?.hold?.[i]||0;
 info(a[0],'<small>'+(i===8||i===9?'NAV • '+snapshot[i-8].data[0].date:'FICTIONAL MARKET SNAPSHOT')+'</small><h2>'+(i>=10?a[2]:money(a[2]))+' '+change(i)+'</h2>'+spark(i)+'<p>'+(i>=10?'Illustrative index • points':i>=8?'32 published NAV observations. Demo orders use one full unit or more.':'Illustrative intraday path. Prices are simulated.')+'</p><button class=alt onclick="toggleWatch('+i+')">'+(watch().includes(i)?'Remove from watchlist':'Add to watchlist')+'</button>'+(i<10?'<div class=lineitem>Units held <b>'+held+'</b></div><label>Units<input id=qty type=number min=1 value=1></label><p id=orderError class=err></p><button onclick="order('+i+',1)">Buy</button> <button class=alt onclick="order('+i+',-1)">Sell</button><p>Virtual wallet • '+money(state?.wallet||0)+'</p>':''))
}
function toggleWatch(i){let w=watch();if(w.includes(i))w.splice(w.indexOf(i),1);else w.push(i);if(active)store();go(page);instrument(i)}
function order(i,d){
 if(!active){closePop();go('Start');return}
 let q=val('qty'),h=state.hold??={},a=assets[i],amount=+(Math.round(a[2]*100)*q/100).toFixed(2);
 if(!Number.isSafeInteger(q)||q<1||q>1000000||d===1&&amount>state.wallet||d===-1&&q>(h[i]||0)){$('orderError').textContent='Check whole units, available funds and units held.';return}
 closePop();let txt=(d===1?'Buy ':'Sell ')+q+' × '+a[0]+' for '+money(amount)+' at the displayed demo price rounded to paise.';
 ask('Review virtual order',txt,()=>{state.cost??={};let cost=state.cost[i]||0;
 if(d===1)state.cost[i]=cost+amount;
 else{let removed=cost*q/h[i];state.cost[i]=cost-removed;state.real=(state.real||0)+amount-removed;if(state.goal?.links?.[i])state.goal.links[i]=Math.min(state.goal.links[i],h[i]-q)}
 h[i]=(h[i]||0)+q*d;state.wallet=+(state.wallet-amount*d).toFixed(2);record(txt);go('Portfolio')})
}
function searchAll(){
 info('Search Groww demo','<input aria-label="Search" id=find placeholder="Try HDFC, Infosys or Goals" oninput="results()"><div id=matches></div>');results();$('find').focus()
}
function results(){let q=$('find').value.toLowerCase();$('matches').innerHTML=(['Goals','Portfolio','Add funds','Cash out','Activity','Watchlist'].filter(k=>k.toLowerCase().includes(q)).map(k=>'<button class=link onclick="closePop();go(\''+k+'\')">'+k+'</button>').join('')+assets.map((a,i)=>a[0].toLowerCase().includes(q)?line(i):'').join(''))||'<p>No demo results</p>'}
function toolsPanel(){return '<div class=block><h2>Quick access</h2><div class=shortcut>'+['Portfolio','Watchlist','Add funds','Cash out'].map((k,i)=>btn('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="'+['M3 20V11H7V20Z M10 20V4H14V20Z M17 20V8H21V20Z','M5 3H19V21L12 16L5 21Z','M3 6H21V20H3Z M7 13H17 M12 8V18','M3 6H21V20H3Z M7 13H17'][i]+'"/></svg>'+k,k)).join('')+'</div></div>'}
function dashboard(k){
 let fund=k==='Mutual Funds',g=state?.goal;
 let left=fund?'<h2>Explore mutual funds</h2><div class=panel>'+[8,9].map(line).join('')+'</div><p class=soft>Direct growth plans • dated NAVs • tap a fund to view history</p>':k==='Watchlist'?'<h2>My watchlist</h2>'+ (watch().map(line).join('')||'Open an instrument to save it here.'):'<div class=row><h2 style="margin:0">Indices</h2><span class=soft>Illustrative market • demo</span></div><div class=indices>'+[10,11,12].map(indexCard).join('')+'</div><div class=block><h2>Most traded on Groww <span class=soft>• sample</span></h2><div class=stocks>'+[0,1,2,3].map(card).join('')+'</div></div>';
 return '<div class=marketLayout><div>'+(k==='Stocks'?'<div class=scope id=heroChart></div>':'')+left+toolsPanel()+(k==='Stocks'?'<div class=row><h2>Market movers</h2><button class=alt onclick="filterMode=1-filterMode;go(page)">'+(filterMode?'View gainers':'View losers')+'</button></div>'+assets.slice(0,8).map((a,i)=>i).filter(i=>filterMode?assets[i][3]<0:assets[i][3]>0).sort((a,b)=>Math.abs(assets[b][3])-Math.abs(assets[a][3])).map(line).join(''):'')+'</div><div><div class=panel><div class=row><b>Your investments</b><span class=soft>Virtual</span></div><strong id=totalInvest>'+money(holdValue()+(g?sum(g.parts):0))+'</strong><p class=soft>Wallet balance &nbsp; '+money(state?.wallet||0)+'</p>'+(active?btn('Add funds','Add funds')+btn('Portfolio','Portfolio','alt'):btn('Create demo account →','Start')+(get()||state?' <button class=alt onclick="resume()">Resume demo</button>':''))+'</div><div class="panel tease"><small>GOALS &nbsp; / &nbsp; NEW</small><h2>'+(g?esc(g.name):'Plan your first bike')+'</h2><p>'+(g?money(sum(g.parts))+' of '+money(g.t):'Compare saving and investing for a purchase.')+'</p>'+btn('Open Goals →','Goals')+(!g?bike:'')+'</div><div class=panel><h3>My watchlist</h3>'+watch().slice(0,4).map(line).join('')+btn('Manage watchlist','Watchlist','link')+'</div></div></div>'
}
function holdValue(){return Object.entries(state?.hold||{}).reduce((v,[i,q])=>v+q*Math.round(assets[i][2]*100)/100,0)}
function holdings(){let ids=Object.keys(state.hold||{}).filter(i=>state.hold[i]>0);return ids.length?'<section><h2>Market holdings · '+money(holdValue())+'</h2>'+ids.map(i=>line(+i)+'<small>'+state.hold[i]+' units</small> '+(state.goal?'<button class=alt onclick="linkStock('+i+')">'+(state.goal.links?.[i]?'Unlink holding':'Track with goal')+'</button>':'')).join('')+'</section>':''}

