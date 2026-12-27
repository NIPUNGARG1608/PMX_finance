const bike='<svg viewBox="0 0 380 180" aria-label="Illustration of a green motorcycle"><rect width="380" height="180" rx="16" fill="#e5f6ef"/><circle cx="281" cy="62" r="46" fill="#bcead6"/><ellipse cx="190" cy="161" rx="154" ry="7" fill="#bbdcd4"/><g fill="#effffa" stroke="#203e4b" stroke-width="12"><circle cx="86" cy="121" r="37"/><circle cx="293" cy="121" r="37"/></g><path d="M86 121L163 123L226 58L143 72Z M293 121L246 35H220" fill="none" stroke="#456475" stroke-width="9" stroke-linejoin="round"/><path d="M127 74L219 62L199 111L169 133L137 118Z" fill="#163749"/><path d="M61 60L154 67Q195 18 240 56L224 77L169 80L123 93L87 77Z" fill="#00a67e"/><path d="M58 54L152 63L144 74L69 67Z" fill="#19354b"/><circle cx="259" cy="56" r="12" fill="#ffe298" stroke="#2a4b53" stroke-width="5"/><path d="M68 133H161" stroke="#72999f" stroke-width="13" stroke-linecap="round"/><circle cx="176" cy="105" r="16" fill="#608893"/></svg>';
const money=x=>'₹'+x.toLocaleString('en-IN',{maximumFractionDigits:2}),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),key='pmx.goals.demo4';
let state=null,page='',active=false,remember=false;
const blank=()=>({who:'Aarav',bank:150000,wallet:0,goal:null,history:[],alerts:true,version:3});
function store(){if(!remember)return;try{state.marks=assets.slice(0,8).map(a=>[a[2],a[3]]);localStorage.setItem(key,JSON.stringify(state))}catch{remember=false;info('Storage unavailable','The simulation stays in this tab only.')}}
function get(){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
function wipe(){try{localStorage.removeItem(key)}catch{}remember=false}
function closePop(){$('popup').close()}
function info(title,body){$('paper').innerHTML='<h2>'+title+'</h2>'+body;if(!$('popup').open)$('popup').showModal()}
const pages={
'Terms':'This independent educational simulation is intended for PMx 2027 evaluation. Groww has not endorsed it. All identities, balances and settlements are fictional. No financial contract, brokerage relationship or ownership results. Do not enter real identifiers or use the illustrations to place trades. Data may be delayed or incomplete. You can leave or erase the demo at any time.',
'Privacy':'The demo does not request passwords, PAN, Aadhaar, card data, camera, location or bank credentials. Use fictional inputs. Photo previews stay on device. Check retailer price sends the product address without tracking parameters to the demo server, which requests a public product page. No portfolio fields are sent. Goal and ledger data stay in browser memory unless you enable local saving. Optional public NAV refresh requests only two fixed scheme identifiers from MFapi. The provider may see ordinary network metadata such as your IP. External reference links have their own policies. No analytics or advertising scripts.',
'Cookies':'No cookies, trackers or advertising pixels are set by this demo. Optional local storage keeps one fictional profile, consent record, saved goal and ledger in this browser until deleted. Anyone using this browser can reopen it. Turn off saving in Permissions or choose Erase demo. Closing the tab removes unsaved session data.',
'Risk disclosure':'Returns can be negative. Historical ranges are illustrative and overlapping. The calculator excludes taxes, loads, fees and delays. Stock prices and charts are fictional. Historical fund NAVs are dated. Cash-out in the demo is immediate and does not represent real settlement times. The simulation has no connection to a broker or merchant.',
'Help':'Start with a fictional profile, verify the sample identity and link the demo bank. Add funds, open Goals and review a route. Fund it from the wallet in Portfolio. Release part or all of a goal before withdrawing. Cash out sends virtual cash to the same demo bank. For fresh public NAVs, approve a one-time refresh in Goals. Use Erase demo to restart.',
'Accessibility':'Keyboard navigation and visible focus indicators are supported. Press Escape to dismiss dialogs. The numeric cards summarise the chart. Device reduced-motion preferences disable page entry animation. This prototype has not received an independent accessibility audit.'};
function policy(i){let k=Object.keys(pages)[i];info(k,'<p>'+pages[k]+'</p>')}
$('links').innerHTML=Object.keys(pages).map((k,i)=>'<button class=link onclick="policy('+i+')">'+k+'</button>').join('')+'<button class=link onclick="erase()">Erase demo</button>';
function ask(a,b,fn){$('action').textContent=a;$('detail').textContent=b;$('confirm').onclick=()=>{$('consent').close();fn()};$('consent').showModal()}
function erase(){ask('Erase demo?','This removes all local demo balances, plans and preferences.',()=>{wipe();location.reload()})}
function btn(x,y,c=''){return '<button class="'+c+'" onclick="go(\''+y+'\')">'+x+'</button>'}
function metric(k,v){return '<article><small>'+k+'</small><strong>'+v+'</strong></article>'}
function check(id,label,yes=false){return '<label class=check><input type=checkbox id="'+id+'" '+(yes?'checked':'')+'><span>'+label+'</span></label>'}
const menu=['Overview','Goals','Portfolio','Add funds','Cash out','Activity','Permissions'];
function go(k){if(k==='Welcome'&&document.getElementById('pic'))clearProduct();
 if(k==='Welcome'||k==='Overview')k='Stocks';if(!active&&menu.includes(k)&&k!=='Goals')k='Start';page=k;let html='',s=state,g=s?.goal;if(!['Verify','Link','Start'].includes(k)&&!active)draftPlan=null;
 $('frame').className=active?'':'solo';$('side').innerHTML=active?menu.map(m=>btn(m,m,k===m?'on':'')).join(''):'';
 $('profile').innerHTML=active?'<span class=tag>'+esc(s.who)+' • Virtual</span> <button class=link onclick="leave()">Exit</button>':'<button class=alt onclick="policy(4)">Demo guide</button>';
 document.body.classList.toggle('planning',k==='Goals'); $('planner').hidden=k!=='Goals';
 syncFunds();$('primary').innerHTML=['Stocks','Mutual Funds','Goals','Portfolio'].map(m=>btn(m+(m==='Goals'?' <span class=navhint>NEW</span>':''),m,k===m?'on':'')).join('');
 $('side').innerHTML=['Stocks','Watchlist','Activity','Add funds','Cash out','Permissions'].map(m=>btn(m==='Stocks'?'Explore':m,m,k===m?'on':'')).join('');
 if(!active)$('profile').innerHTML=get()?'<button onclick="resume()">Resume</button>':btn('Demo account','Start');
 if(['Stocks','Mutual Funds','Watchlist'].includes(k))html=dashboard(k);
 if(k==='Stocks')html='<div id=spotlight><div><strong>Can Aarav buy his bike in 24 months?</strong><p>₹40,000 saved · ₹3,000 per month · See how rising prices change the plan.</p></div>'+btn('Try Goals →','Goals')+'</div>'+html; if(k==='Goals'&&!active)html='';
 if(k==='Start'&&active){active=false;go('Start');return}
 
 if(k==='Start')html='<section class=narrow><small>01 / 03 • DEMO PROFILE</small><h2>Create your practice account</h2><label>Choose a fictional profile<select id=who><option>Aarav</option><option>Riya</option><option>Guest</option></select></label><p>Single-profile sandbox. Creating a new account replaces a previous demo only after the last step.</p>'+check('terms','I accept the <button class=link onclick="policy(0)">demo terms</button> and understand the <button class=link onclick="policy(1)">privacy notice</button> and fictional balances.')+check('persist','Remember this demo on this device (optional).')+check('alerts','Show simulated reminders inside this tab (optional).',true)+'<p class=err id=err></p><button onclick="start()">Continue</button>'+btn('Cancel','Welcome','alt')+'</section>';
 if(k==='Verify')html='<section class=narrow><small>02 / 03 • MOCK VERIFICATION</small><h2>Review sample identity</h2><article>'+sTemp.who+' · Adult demo profile<br>Identity reference DEMO-0007<br>Verification source • fictional test fixture</article><p>No identity document or real verification required.</p><button onclick="go(\'Link\')">Verify sample identity</button>'+btn('Back','Start','alt')+'</section>';
 if(k==='Link')html='<section class=narrow><small>03 / 03 • SAMPLE IDENTITY VERIFIED</small><h2>Connect the fictional bank</h2><article>Demo Bank • 0042<strong>₹1,50,000</strong>Practice balance only. No real bank access.</article><p>The simulator can move virtual funds only after each confirmation.</p><button onclick="finish()">Link demo bank & create</button>'+btn('Cancel','Welcome','alt')+'</section>';
 if(active){
 let invested=g?roundCash(sum(g.parts)):0;
 if(k==='Overview'||k==='Portfolio'){
 html='<div class=row><h2>'+k+'</h2><span class=tag>Demo Bank • 0042 linked</span></div><div class=three>'+metric('VIRTUAL BANK',money(s.bank))+metric('AVAILABLE WALLET',money(s.wallet))+metric('DIRECT GOAL FUNDS',money(invested))+'</div><div class=row><div>'+btn('Add funds','Add funds')+btn('Cash out','Cash out','alt')+'</div>'+btn('Open goal planner →','Goals','alt')+'</div>';
 if(!g)html+='<section class=grid><div>'+bike+'</div><div><small>FIRST GOAL</small><h2>Try the bike challenge</h2><p>Move ₹40,000 into the wallet, compare routes in Goals and save a simulation. You can also start with a different goal.</p>'+btn('Compare plans','Goals')+'</div></section>';
 else html+='<section><small>DIRECTLY FUNDED • '+leftMonths(g)+' MONTHS LEFT</small><h2>'+esc(g.name)+'</h2><div class=row><h2>'+money(invested)+' / '+money(g.t)+'</h2><span class=tag>'+pc(invested/g.t)+' funded</span></div><div class=meter><i style="width:'+Math.min(100,100*invested/g.t)+'%"></i></div><div class=three>'+g.parts.map((x,i)=>metric(['SAVINGS','DEBT','EQUITY'][i],money(x))).join('')+'</div><p>Starting allocation '+money(g.save)+' · monthly plan '+money(g.pay)+' · contributions are manual.</p>'+(s.alerts?'<aside>'+(markToMarket()>=g.t?'Target covered on paper. Verify accessible cash.':'Still required including linked assets '+money(g.t-markToMarket())+'. Check affordability before contributing.')+'</aside>':'')+btn('Fund goal','Fund')+btn('Release to wallet','Release','alt')+'<button class=alt onclick="reprice()">Update price</button><button class=alt onclick="moveMarket()">Simulate market move</button><button onclick=protect()>Move to savings</button><button class=alt onclick=advanceGoal()>Review next month</button></section>';
 html=positionSummary()+monitor()+html+holdings()+historyView(3)
 }
 if(['Add funds','Cash out','Fund','Release'].includes(k)){
 let a=k==='Add funds',w=k==='Cash out',f=k==='Fund',limit=a?s.bank:w||f?s.wallet:invested;
 html='<section class=narrow><small>VIRTUAL TRANSFER</small><h2>'+k+'</h2><p>'+ (a?'Demo Bank 0042 → Wallet':w?'Wallet → Demo Bank 0042':f?'Wallet → Goal • '+split(1,g.d,g.e).map(pc).join(' / ')+' cash, debt, equity':'Goal → Wallet • proportional release')+'</p><label>Amount ₹<input type=number min=0.01 step=0.01 id=amount value="'+roundCash(Math.min(limit,a?40000:f?invested?g.pay:g.save:limit))+'"></label><p>Available '+money(limit)+' · up to two decimals</p><p class=err id=err></p><button onclick="transfer()">Review transfer</button>'+btn('Cancel','Overview','alt')+'</section>'
 }
 if(k==='Activity')html=historyView(10000);
 if(k==='Permissions')html='<section class=narrow><h2>Permissions & privacy</h2><p>Demo profile '+esc(s.who)+' · terms v1 accepted '+esc(s.created)+'</p>'+check('persist','Save this fictional profile and activity in this browser.',remember)+check('alerts','In-app goal reminders. No device notifications.',s.alerts)+'<p>External NAV refresh asks each time. No marketing, device permissions, cookies or background account access.</p><button onclick="prefs()">Apply settings</button><button class=alt onclick="erase()">Erase demo</button></section>';
 }
 $('content').innerHTML=(active&&k==='Goals'?monitor():'')+html;pulse();leadChart();if(k==='Goals'){render();$('yes').textContent=active?'Save simulation':'Create demo account'}window.scrollTo(0,0)
}
let sTemp,choice;
function start(){if(!$('terms').checked){$('err').textContent='Accept the demo terms to continue.';return}
 sTemp={...blank(),who:$('who').value,alerts:$('alerts').checked,local:$('persist').checked};go('Verify')}
function finish(){if(get()&&!window.confirm('Replace the saved demo profile and activity?'))return;wipe();state=sTemp;remember=state.local;state.created=new Date().toLocaleString('en-IN');active=true;record('Demo profile created • terms v1 • sample identity verified • Demo Bank linked');finishReview()}
function resume(){state=state||get();if(!state||state.version!==3)return erase();remember=state.local;active=true;
 if(Array.isArray(state.marks))state.marks.slice(0,8).forEach((m,i)=>{if(Array.isArray(m)&&Number.isFinite(m[0])&&m[0]>0&&Number.isFinite(m[1])&&m[1]>-100){assets[i][2]=m[0];assets[i][3]=m[1];tracks[i]=[m[0]]}});
 restoreDraft();if(draftPlan)finishReview();else go('Overview')}
function leave(){if(!remember&&!window.confirm('Exit and discard the unsaved demo?'))return;store();watching=ticking=false;clearInterval(intervalId);active=false;state=null;choice=draftPlan=sTemp=null;$('concern').value='';$('suggestion').textContent='Use fictional details only.';$('reset').click();$('log').textContent='';saved='';pending='';go('Welcome')}
function prefs(){state.alerts=$('alerts').checked;state.local=$('persist').checked;if(!state.local)wipe();else remember=true;record('Permissions updated');go('Overview')}
function record(txt){state.history.unshift({id:state.history.length+1,txt,date:new Date().toLocaleString('en-IN')});store()}
function historyView(n){return '<section><h2>Activity</h2>'+state.history.slice(0,n).map(h=>'<div class=row><div><small>SIM-'+Number(h.id)+' · '+esc(h.date)+'</small><br>'+esc(h.txt)+'</div><span class=tag>Simulated</span></div><hr>').join('')+'</section>'}
function allocate(v,d,e){let debt=Math.floor(v*d*100+.00001)/100,equity=Math.floor(v*e*100+.00001)/100;return [+(v-debt-equity).toFixed(2),debt,equity]}
function transfer(){
 let x=val('amount'),s=state,g=s.goal,v=g?roundCash(sum(g.parts)):0,a=page==='Add funds',w=page==='Cash out',f=page==='Fund',max=a?s.bank:w||f?s.wallet:v;
 if(!Number.isFinite(x)||x!==roundCash(x)||x<=0||x>roundCash(max)){$('err').textContent='Enter a positive amount within the balance, with up to two decimals.';return}
 let text=page+' · '+money(x)+' · '+(a?'Demo Bank → wallet':w?'wallet → Demo Bank 0042':f?'wallet → '+g.name:g.name+' → wallet');
 let next=a||w?null:allocate(f?v+x:v-x,g.d,g.e);if(next&&v){let add=allocate(x,g.d,g.e);next=f?g.parts.map((u,i)=>+(u+add[i]).toFixed(2)):allocate(v-x,g.parts[1]/v,g.parts[2]/v)}
 if(next)text+=' · resulting cash / debt / equity '+next.map(money).join(' / ');
 ask('Review '+page.toLowerCase(),text,()=>{
 if(a||w)s.bank=roundCash(s.bank+(a?-x:x));else g.parts=next;
 s.wallet=+(s.wallet+(a||page==='Release'?x:-x)).toFixed(2);record(text);go('Activity');info('Simulation complete','<p>'+esc(text)+'</p><p>Receipt SIM-'+s.history.length+' · wallet '+money(s.wallet)+' · demo bank '+money(s.bank)+'</p>')})
}
function reprice(){info('New purchase estimate','<label>Revised final price ₹<input type=number id=revision min=1 max=100000000></label><p id=change></p><button onclick="priceReview()">Review change</button>')}
function priceReview(){let v=val('revision'),g=state.goal;if(!Number.isSafeInteger(v)||v<1||v>1e8){$('change').textContent='Enter a valid whole price.';return}
closePop();let text='Target '+money(g.t)+' → '+money(v)+'. '+gapNote(g,v,markToMarket())+' The existing budget stays unchanged.';
ask('Update target only?',text,()=>{g.t=v;g.repriced=true;record(text);go('Portfolio')})}
$('refresh').onclick=()=>ask('Allow one NAV refresh?','Retrieve two public fund histories through MFapi. Only scheme codes are requested. No profile, goal or ledger is sent. Network metadata may be visible.',refresh);
$('feed').textContent='Bundled daily snapshot. Refresh is optional.';

const roundCash=v=>Math.round(v*100)/100;
const leftMonths=g=>Math.max(0,g.n-(g.elapsed||0));
function gapNote(g,target,total){
 const gap=roundCash(target-total),left=leftMonths(g);
 if(gap<=0)return 'Covered on paper. Check settled funds before purchase.';
 if(!left)return 'Deadline reached. '+money(gap)+' still needed. Review a lower-priced alternative.';
 return 'Gap '+money(gap)+' · '+money(Math.ceil(gap/left))+'/month at zero growth over '+left+' remaining month'+(left===1?'':'s')+'.'
}
function advanceGoal(){
 const g=state.goal,left=leftMonths(g);
 if(!left)return info('Deadline reached',esc(gapNote(g,g.t,markToMarket())));
 const next=left-1,eq=Math.min(g.e,next<=12?0:next<=24?.1:.2),covered=sum(g.parts)>=g.t;
 const d=next<=6||covered?0:g.d,e=next<=6||covered?0:eq;
 const cap=d!==g.d||e!==g.e,parts=cap?allocate(roundCash(sum(g.parts)),d,e):g.parts.slice();
 let text='Advance to month '+(g.n-next)+' of '+g.n+'. No deposits or returns added. '+gapNote({...g,elapsed:g.n-next},g.t,markToMarket());
 if(cap)text+=' Reduce deadline risk. Cash / debt / equity: '+g.parts.map(money).join(' / ')+' → '+parts.map(money).join(' / ')+'. Future contributions: '+split(1,d,e).map(pc).join(' / ')+'. Less market exposure can reduce returns. Linked holdings stay separate.';
 ask('Review next month',text,()=>{g.elapsed=g.n-next;g.parts=parts;g.d=d;g.e=e;record(text);go('Portfolio')})
}
window.addEventListener('pagehide',()=>{if(active&&remember)store()});
