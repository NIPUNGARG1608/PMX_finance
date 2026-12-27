from pathlib import Path
s=Path('Groww_Goals_Engine.html').read_text()
a=s[:s.index('<nav>')]+Path('shell').read_text()+s[s.index('<header>'):s.index('<script>')]+Path('bottom').read_text()+s.split('<script>')[1].split('</script>')[0]
a=a.replace('render();refresh();setInterval(refresh,3600000);','').replace('let {d,e,mid}=routes[+el.dataset.i],','let {d,e,mid}=routes[+el.dataset.i];choice={name:$(\'name1\').value,n:p.n,t:mid.t,d,e,save:p.save,pay:p.pay,parts:[0,0,0]};let ').replace('Approval saves this illustration locally for this session only.','Save as your single baseline goal. An unfunded plan will be replaced. Funding is separate.').replace('Sample identity','Sample identity').replace('Groww Goals • Planning lab','Groww Goals | Independent PMx simulation')
a=a.replace('<label>Goal<input','<label>Fictional goal<input').replace('id=custom>Editable goal','id=custom>Scooter example')
Path('Groww_Demo.html').write_text(a+Path('flow.js').read_text()+'</script></html>')
