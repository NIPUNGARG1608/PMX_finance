import os,json,math,datetime
from urllib.request import urlopen,Request
from urllib.parse import urlencode
symbols=['RELIANCE','HDFCBANK',None,'INFY','BHARTIARTL','ITC','TCS','SBIN']
isin=['INE002A01018','INE040A01034',None,'INE009A01021','INE397D01024','INE154A01025','INE467B01029','INE062A01020']
def quotes():
 token=os.getenv('UPSTOX_ACCESS_TOKEN')
 if not token:return []
 keys=['NSE_EQ|'+x for x in isin if x]
 url='https://api.upstox.com/v2/market-quote/quotes?'+urlencode({'instrument_key':','.join(keys)})
 req=Request(url,headers={'Accept':'application/json','Authorization':'Bearer '+token})
 with urlopen(req,timeout=10) as r:data=json.load(r)['data']
 result=[None]*13
 for q in data.values():
  name=q.get('symbol') or q.get('tradingsymbol')
  if not name or name not in symbols:continue
  i=symbols.index(name)
  if q['instrument_token']!='NSE_EQ|'+isin[i]:continue
  price=float(q['last_price']);stamp=datetime.datetime.fromisoformat(q['timestamp'])
  if not stamp.tzinfo or not math.isfinite(price) or price<=0:continue
  result[i]=[price,0,stamp.isoformat(),name+':NSE','Upstox']
 return result
