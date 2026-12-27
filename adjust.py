from pathlib import Path
f=Path('Groww_Demo.html');s=f.read_text()
s=s.replace('<div id=strip>',Path('theme').read_text()+'<div id=strip>').replace('<div id=brand><i>G</i>Groww Goals <span class=tag>Demo</span></div>','''<div id=brand onclick="go('Stocks')"><svg viewBox="0 0 40 40"><clipPath id=round><circle cx="20" cy="20" r="20"/></clipPath><g clip-path="url(#round)"><rect width="40" height="40" fill="#5367f5"/><path d="M-2 30L12 17L21 25L42 5V42H-2Z" fill="#00bc91" stroke="white" stroke-width="2"/></g></svg>Groww</div><div id=primary></div><button id=search onclick="searchAll()">⌕ <span>Search stocks, funds, goals</span> </button>''')
s=s.replace("const key='pmx.goals.demo3'","const key='pmx.goals.demo4'").replace("key='pmx.goals.demo3'","key='pmx.goals.demo4'").replace("if(!active&&menu.includes(k))k='Welcome';","if(k==='Welcome'||k==='Overview')k='Stocks';if(!active&&menu.includes(k)&&k!=='Goals')k='Start';")
s=s.replace(" $('planner').hidden=k!=='Goals';",""" $('planner').hidden=k!=='Goals';
 syncFunds();$('primary').innerHTML=['Stocks','Mutual Funds','Goals','Portfolio'].map(m=>btn(m+(m==='Goals'?' <span class=navhint>NEW</span>':''),m,k===m?'on':'')).join('');
 $('side').innerHTML=['Stocks','Watchlist','Activity','Add funds','Cash out','Permissions'].map(m=>btn(m==='Stocks'?'Explore':m,m,k===m?'on':'')).join('');
 if(!active)$('profile').innerHTML=btn('Demo account','Start');
 if(['Stocks','Mutual Funds','Watchlist'].includes(k))html=dashboard(k);
 if(k==='Goals'&&!active)html='<aside>Preview any plan. '+btn('Create demo account →','Start')+' to save and fund it.</aside>';
 if(k==='Start'&&active){active=false;go('Start');return}
 """)
s=s.replace("html+=historyView(3)","html+=holdings()+historyView(3)").replace("go('Portfolio')}\nfunction", "go('Portfolio')}\nfunction")
s=s.replace("if(!active||!choice)return;", "if(!active){go('Start');return}if(!choice)return;")
s=s.replace("go('Welcome')\n</script>",Path('market.js').read_text()+"\n"+Path('extras.js').read_text()+"\ngo('Stocks')\n</script>")
s=s.replace("s.wallet+=a||page==='Release'?x:-x","s.wallet=+(s.wallet+(a||page==='Release'?x:-x)).toFixed(2)")
s=s.replace("Math.min(limit,a?40000:f?invested?g.pay:g.save:limit)","Math.floor(Math.min(limit,a?40000:f?invested?g.pay:g.save:limit))")
s=s.replace('id=planner hidden>','''id=planner hidden><section class=entry><div id=illustration></div><div><small>GOALS / PURCHASE PLANNER</small><h2>What are you saving for?</h2><div class=grid><label>Product link · optional<input id=product placeholder="Paste a product URL"></label><label>Photo · local preview<input id=pic type=file accept="image/png,image/jpeg,image/webp"></label></div><p id=hint class=soft>Only the public URL title is read locally. Confirm the product and all-in price below.</p></div></section>''')
s=s.replace('id=bench class=three></div>','id=bench class=three></div><div id=repair></div>').replace("if(k==='Goals')render();","if(k==='Goals'){render();repair()}").replace("state.goal=choice;saved=pending","state.goal=choice;saved=pending")
s=s.replace("onclick=\"reprice()\">Update price</button>","onclick=\"reprice()\">Update price</button><button class=alt onclick=\"moveMarket()\">Simulate market move</button><button onclick=protect()>Move to savings</button>")
s=s.replace("let next=a||w?null:allocate(f?v+x:v-x,g.d,g.e);","let next=a||w?null:allocate(f?v+x:v-x,g.d,g.e);if(next&&v){let add=allocate(x,g.d,g.e);next=f?g.parts.map((u,i)=>+(u+add[i]).toFixed(2)):allocate(v-x,g.parts[1]/v,g.parts[2]/v)}")
s=s.replace("$('name1').value='My scooter'","$('name1').value='My scooter'").replace('id=shock aria-label','id=shock aria-label')
s=s.replace("let q=$('quotes').value", "if(document.getElementById('repair'))repair();let q=$('quotes').value")
s=s.replace('Use fictional inputs.','Use fictional inputs. Product links and local photo previews stay in the open page.').replace('Cash-out in the demo','Stock prices and charts are fictional. Historical fund NAVs are dated. Cash-out in the demo')
s=s.replace('Only the two','Only the two')
Path('Groww_PMX.html').write_text(s)
s=s.replace('function leave(){active=false;',"""function leave(){active=false;state=null;""").replace("function leave(){active=false;state=null;", "function leave(){if(!remember&&!window.confirm('Exit and discard the unsaved demo?'))return;active=false;state=null;")
s=s.replace("if(!active){go('Start');return}if(!choice)return;", "if(!active){go('Start');return}if(!choice)return;")
s=s.replace("if(k==='Start')html=", "if(k==='Start')html=").replace("if(k==='Goals'){render();repair()}", """if(k==='Goals'){render();repair();$('yes').textContent=active?'Save simulation':'Create demo account'}""")
s=s.replace("if(!active)$('profile').innerHTML=btn('Demo account','Start');","if(!active)$('profile').innerHTML=get()?'<button onclick=\"resume()\">Resume</button>':btn('Demo account','Start');")
s=s.replace("function finish(){wipe();","function finish(){if(get()&&!window.confirm('Replace the saved demo profile and activity?'))return;wipe();")
s=s.replace("function go(k){","function go(k){if(k==='Welcome'&&document.getElementById('pic'))clearProduct();")
s=s.replace("function moveMarket(){","function moveMarket(){")
s=s.replace("state.wallet-amount*d","state.wallet-amount*d")
Path('Groww_PMX.html').write_text(s)
