let draftPlan=null;
const goalSections=Array.from($('planner').querySelectorAll(':scope > section'));
const [productBlock,marketBlock,inputBlock,scenarioBlock,mapBlock]=goalSections;
function foldBlock(block,id,title){
 const wrap=document.createElement('details');wrap.id=id;wrap.innerHTML='<summary>'+title+'</summary>';block.before(wrap);wrap.append(block);return wrap
}
const sourcesFold=foldBlock(marketBlock,'sourcesFold','Fund data & refresh');
$('planner').append(sourcesFold);
const extra=foldBlock(productBlock,'productFold','Add a product link or photo');
$('inputs').after(extra);
const guide=document.createElement('div');guide.id='guide';
guide.innerHTML='<div class=caseRow><strong>Goal planner</strong><button class=chip onclick="example(0)">Aarav · bike</button><button class=chip onclick="example(1)">Scooter · 3 routes</button><button class=chip onclick="example(2)">Camera · 36 months</button></div><div class=jump><button onclick="jumpTo(inputBlock)">Edit goal</button><button onclick="jumpTo(scenarioBlock)">Stress test</button><button onclick="jumpTo(mapBlock)">Compare routes</button><button onclick="jumpTo(sourcesFold)">Data</button></div>';
$('goalHead').before(guide);
function jumpTo(block){if(block.tagName==='DETAILS')block.open=true;block.scrollIntoView({block:'start'})}
function example(n){
 if(n===1)$('custom').click();else $('reset').click();
 if(n===2){
 for(const [k,v] of Object.entries({name1:'Studio camera',n:36,save:30000,price:110000,loss:9000,pay:2300}))$(k).value=v;
 $('stable').selectedIndex=$('flex').selectedIndex=1;render()
 }
 $('goalHead').scrollIntoView({block:'start'})
}
function startReview(){
 if(!active){draftPlan={choice,pending};go('Start');return}
 if(!choice)return;
 if(state.goal&&(sum(state.goal.parts)>0||linkedValue()>0))return info('Existing funds protected','Release current goal funds and unlink any holdings before replacing this plan.');
 state.goal=choice;saved=pending;record('Plan saved • '+saved);go('Portfolio')
}
function finishReview(){
 if(!draftPlan){$('reset').click();go('Overview');return}
 const prior=draftPlan;draftPlan=null;go('Goals');choice=prior.choice;pending=prior.pending;
 $('review').textContent=pending+' Review your original plan before saving. No money moves.';$('modal').showModal()
}
$('yes').onclick=()=>{$('modal').close();startReview()};
function guideNote(p,b){
 const u=$('caseResult'),debt=b[2],remaining=p.n-p.after,deficit=debt.gap>.005&&b[0].gap>.005;
 u.innerHTML='<div><small>'+esc($('shock').selectedOptions[0].textContent)+'</small><h3>'+(deficit?'Neither benchmark covers the purchase':'At least one benchmark covers the purchase')+'</h3><p>'+(deficit?'Even at the assumed debt rate, the gap is <b>'+rsf(debt.gap)+'</b>. '+(debt.extra?'Closing it takes an extra <b>'+rsf(debt.extra)+'/month</b> on each of the '+remaining+' remaining payment dates.':'The deadline has arrived. Review the purchase amount.'):'Verify the invoice and available funds before acting.')+'</p></div><button onclick="jumpTo(scenarioBlock)">Test a change ↓</button>';
 $('routeContext').textContent=p.event==='base'?'Compare the original plan using actual historical NAVs.':'These maps use the original baseline. The stress test above does not change your saved plan.';
}
function restoreDraft(){
 let f=state?.goal?.form;if(!f)return;
 for(let [i,x] of Array.from($('inputs').elements).entries())if(f[i]!=null)x.value=f[i];
 $('shock').selectedIndex=0;render()
}
function mobileChart(id,max,fn){
 let svg=$(id);svg.setAttribute('tabindex',0);let pos=max-1;
 svg.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();pos=Math.max(0,Math.min(max-1,pos+(e.key==='ArrowLeft'?-1:1)));fn(pos)}
}
