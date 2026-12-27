from pathlib import Path
s=Path('Groww_PMX.html').read_text()
js=Path('studio.js').read_text().replace('FEEDJSON','[[1228.80,-0.50,"2026-12-24T15:38:07+05:30","RELIANCE:NSE","Google Finance"]]').replace('Google Finance • time','Source by row • time').replace("q[3].split(':')[0]","q[3].split(':')[0]+' · '+q[4]").replace("if(!watching)return;\n let count","if(!watching)return;if(!data.length){feedMessage='No provider token • showing dated snapshot';watching=false;clearInterval(intervalId);updateQuotes();feedRows();return}\n let count").replace('Refresh every 5 min','Refresh every 30s').replace('300000','30000').replace('95000','12000').replace("if(!ticking||","if(!ticking||").replace("function pulse(){","function pulse(){$('pulse').hidden=false;")
s=s.replace("go('Stocks')\n</script>",js+"\ngo('Stocks')\n</script>").replace('id=frame>', 'id=frame>').replace('<div id=frame>', '<div id=pulse></div><div id=frame>').replace('id=planner hidden>','id=planner hidden><div id=goalHead></div>').replace('<div id=strip>','<style>'+Path('final.css').read_text()+'</style><div id=strip>')
s=s.replace("'<div class=marketLayout><div>'+left","'<div class=marketLayout><div>'+(k==='Stocks'?'<div class=scope id=heroChart></div>':'')+left").replace('<strong>\'+money(holdValue()', '<strong id=totalInvest>\'+money(holdValue()')
s=s.replace("html+=holdings()+historyView(3)","html=positionSummary()+monitor()+html+holdings()+historyView(3)")
s=s.replace("$('content').innerHTML=html;if(k==='Goals')","$('content').innerHTML=(active&&k==='Goals'?monitor():'')+html;pulse();leadChart();if(k==='Goals')")
s=s.replace(" document.querySelectorAll('[data-i]')"," graphGoal(p,a,costs,routes);document.querySelectorAll('[data-i]')")
s=s.replace("ask('Review virtual order',txt,()=>{h[i]=", """ask('Review virtual order',txt,()=>{state.cost??={};let cost=state.cost[i]||0;
 if(d===1)state.cost[i]=cost+amount;
 else{let removed=cost*q/h[i];state.cost[i]=cost-removed;state.real=(state.real||0)+amount-removed;if(state.goal?.links?.[i])state.goal.links[i]=Math.min(state.goal.links[i],h[i]-q)}
 h[i]=""")
s=s.replace("+' units</small>').join", """+' units</small> '+(state.goal?'<button class=alt onclick="linkStock('+i+')">'+(state.goal.links?.[i]?'Unlink holding':'Track with goal')+'</button>':'')).join""")
s=s.replace("'+money(a[2])+'<br>'+change(i)+'", """<span data-price="'+i+'">'+money(a[2])+'</span><br><span data-pct="'+i+'">'+change(i)+'</span>""")
s=s.replace("+spark(i)+money(assets[i][2])+' &nbsp; '+change(i)+'", """+spark(i)+'<span data-price="'+i+'">'+money(assets[i][2])+'</span> <span data-pct="'+i+'">'+change(i)+'</span>""")
s=s.replace("'<strong>'+a[2].toLocaleString('en-IN')+'</strong>'+change(i)+'", """'<strong>'+a[2].toLocaleString('en-IN')+'</strong>'+change(i)+'""")
s=s.replace("""</b><strong>'+a[2].toLocaleString('en-IN')+'</strong>'+change(i)+'""","""</b><strong data-index="'+i+'">'+a[2].toLocaleString('en-IN')+'</strong><span data-pct="'+i+'">'+change(i)+'</span>""")
s=s.replace(" if($('mv'))", """ document.querySelectorAll('[data-index]').forEach(el=>el.textContent=assets[+el.dataset.index][2].toLocaleString('en-IN'));
 if($('mv'))""")
s=s.replace("function leave(){","function leave(){watching=ticking=false;clearInterval(intervalId);").replace("function graphGoal(p,a,costs,routes){","function graphGoal(p,a,costs,routes){")
s=s.replace("let local=location.origin", "let local=location.origin").replace("Paper prices remain separate.","Paper prices remain separate. Optional read-only provider requests use seven fixed symbols and require a local API configuration.")
s=s.replace("let q=val('qty')","let q=val('qty')").replace("Only scheme codes are requested.","Only scheme codes are requested.")
s=s.replace("go('Stocks')\n</script>", "go('Stocks')\n</script>")
Path('index.html').write_text(s)
