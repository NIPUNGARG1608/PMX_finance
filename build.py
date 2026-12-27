"""Build the single static entry point from current sources and bundled NAV snapshots."""
from pathlib import Path
import json
root=Path(__file__).resolve().parent
def read(name):
    return (root/name).read_text(encoding='utf-8')
def snapshot(code):
    fund=json.loads(read(str(code)+'.json'))
    assert fund['meta']['scheme_code']==code
    fund['data']=[row for row in fund['data'] if int(row['date'][-4:])>=2016]
    return fund
html=read('layout').replace('{{THEME}}',read('theme')).replace('{{STYLE}}',read('final.css'))
funds=[snapshot(code) for code in (119091,120716)]
data=json.dumps(funds,separators=(',',':')).replace('<',r'\u003c')
scripts=[read('engine.js'),'let snapshot='+data+';']
scripts.extend(read(name+'.js') for name in ['app','flow','market','extras','studio','decisions','journey','assistant'])
scripts.append("go('Stocks')")
assert all('</script' not in script.lower() for script in scripts)
out=html+'<script>\n'+'\n'.join(scripts)+'\n</script></html>\n'
(root/'index.html').write_text(out,encoding='utf-8')
