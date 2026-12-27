import json
a=[]
for c in [119091,120716]:
 j=json.load(open(str(c)+'.json'))
 j['data']=[r for r in j['data'] if r['date'][-4:]>='2016']
 a.append(j)
open('Groww_Goals_Engine.html','w').write(open('layout').read()+open('engine.js').read()+'\nlet snapshot='+json.dumps(a)+';\n'+open('app.js').read()+'</script></html>')
