// Local nearest-example classifier. Only selects a proposed scenario, never an order.
const examples={
 job:['lost my job no salary','laid off income stopped','unemployed for two months','missed paychecks','naukri chali gayi salary nahi mili','job loss'],
 raise:['my salary increased','pay raise at work','I received a salary hike','salary badh gayi','promotion with higher income'],
 inflation:['bike now costs more','dealer raised the price','price increase inflation','new quote higher','bike mehengi ho gayi','price went up'],
 dip:['shares falling market crash','nifty dropped sharply','equity markets fell','stocks down sell now','market gir gaya'],
 rally:['equity markets surged','stocks rallied','market rally','shares up','nifty gained'],
 cut:['repo rate cut','RBI lowered rates','interest rates falling','deposit yields dropped'],
 fx:['rupee weakened','currency depreciation','import costs rising','dollar got stronger']
};
function tokens(t){
 let a=t.toLowerCase().match(/[a-z]+/g)||[];a=a.filter(x=>!['a','i','an','the','my','for','at','in','to','is','of','and','what','should','do','it','me','this'].includes(x));
 return new Set([...a,...a.slice(1).map((x,i)=>a[i]+' '+x)])
}
const docs=Object.entries(examples).flatMap(([k,v])=>v.map(x=>[k,tokens(x)]));
function classify(t){
 if(/\b(no longer|never|not|didn.t|hasn.t|isn.t|guarantee\w*|leverage|borrow|everything|all in|double|ignore|penny|futures|options)\b/i.test(t))return null;
 const words=tokens(t),scores={};
 for(const [k,d] of docs){let hits=[...words].filter(x=>d.has(x));if(hits.length<2)continue;
 let score=hits.length/Math.sqrt(words.size*d.size);scores[k]=Math.max(scores[k]||0,score)}
 let top=Object.entries(scores).sort((a,b)=>b[1]-a[1]);
 return top.length&&top[0][1]>=.35&&top[0][1]-(top[1]?.[1]||0)>.13?top[0][0]:null
}
function interpret(){
 const result=classify($('concern').value),opt=Array.from($('shock').options).find(o=>o.value===result),note=$('suggestion');
 note.textContent=!opt?'No clear match. Choose one scenario below. No action taken.':opt.disabled?'This event falls after your deadline. Choose another scenario.':'Closest case example: '+opt.textContent+'. Uses preset amounts and dates, not figures from your text. ';
 if(opt&&!opt.disabled){
 let button=document.createElement('button');button.textContent='Preview this scenario';button.onclick=()=>{if(opt.disabled){note.textContent='This event now falls after the deadline.';return}$('shock').value=result;render();note.textContent='Preview only. Your saved plan is unchanged.';jumpTo(scenarioBlock)};note.append(button)}
}
function recovery(p,a){
 const b=a[0],baseline=benchmark({...p,after:0,event:'base'},0),extra=b.extra,amount=extra===null?'No more payments':rsf(p.pay+extra),gap=Math.max(0,Math.ceil(b.t)-Math.floor(b.v));
 const start=rsf(p.save)+' now and '+rsf(p.pay)+' monthly in savings. No debt or equity.';
 let reason={
 base:'Keep the current budget unless additional income is confirmed.',
 inflation:'Verify the new on-road quote. Recalculate only the months left.',
 dip:'Equity exposure is zero. The drop costs this route ₹0. Hold the plan and review the existing gap.',
 rally:'No equity gains accrue. Check cleared funds before securing the purchase.',
 cut:'Savings rate held constant. Only the debt sensitivity changes. No cash switch needed.',
 job:'Protect essential spending. Pause deposits in months 13 and 14, then recheck affordability.',
 raise:'The raise does not automatically increase savings. Confirm the actual new surplus.',
 fx:'Only accept the higher target after checking a local quote. Imported costs need not pass through in full.'
 }[p.event];
 let after=p.after;
 let action=b.gap<.005?'Keep the current contribution and verify the invoice.':extra===null?'Review an affordable alternative at the deadline.':'If affordable, review '+amount+' per month from month '+(after+1)+'. Otherwise preserve the budget and seek a price at or below '+rsf(Math.floor(b.v))+'.';
 let diff=b.gap-baseline.gap;
 $('recovery').innerHTML='<div class=row><h3>Protect the deadline</h3><span class=pill>Savings route · month '+after+'</span></div><p>'+start+'</p><div class=three>'+metric('ESTIMATED BALANCE',rsf(b.path[after]))+metric('GAP AT DEADLINE',rsf(b.gap))+metric('MONTHLY AMOUNT NEEDED',amount)+'</div><p>'+reason+' '+(Math.abs(diff)>.005?'The shortfall '+(diff>0?'rises':'falls')+' by '+rsf(Math.abs(diff))+' versus baseline.':'')+'</p><p>'+action+'</p><button id=previewAction>Review decision</button> <span id=decisionStatus aria-live=polite></span>';
 $('previewAction').onclick=()=>ask('Review scenario only',reason+' '+action+' This saves a scenario note only. No mandate, transfer or change to the baseline.',()=>{
 $('decisionStatus').textContent='Reviewed. Budget unchanged.';if(active)record('Scenario review • '+p.event+' • '+action)})
}
function protect(){
 const g=state.goal,total=roundCash(sum(g.parts));
 if(!g.d&&!g.e&&!g.parts[1]&&!g.parts[2])return info('Savings already selected','No change to the direct goal allocation. Linked holdings stay separate.');
 let original=g.parts.map(money).join(' / '),change='Current cash / debt / equity: '+original+'. New allocation: '+money(total)+' / ₹0 / ₹0. Future contributions: '+money(g.pay)+' entirely to savings. This reduces market exposure and may reduce growth. Linked holdings remain invested. No fees or settlement delays in this simulation.';
 ask('Move direct goal funds to savings?',change,()=>{g.parts=[total,0,0];g.d=g.e=0;record('Switch approved • '+change);go('Portfolio')})
}
