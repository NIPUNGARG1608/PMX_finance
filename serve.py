from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from urllib.request import urlopen
import webbrowser
class Handler(BaseHTTPRequestHandler):
 def do_GET(self):
  if self.headers.get('Host')!='127.0.0.1:8781':return self.send_error(403)
  if self.path=='/':
   data=Path(__file__).with_name('index.html').read_bytes()
   typ='text/html; charset=utf-8'
  elif self.path=='/quotes':
   from feeds import quotes,json
   try:data=json.dumps(quotes()).encode()
   except Exception:return self.send_error(502)
   typ='application/json'
  elif self.path in ('/mf/119091','/mf/120716'):
   try:
    with urlopen('https://api.mfapi.in'+self.path,timeout=15) as response:data=response.read(2000000)
   except Exception as e:
    print(e,flush=True)
    return self.send_error(502)
   typ='application/json'
  else:return self.send_error(404)
  self.send_response(200);self.send_header('Content-Type',typ);self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(data)
s=ThreadingHTTPServer(('127.0.0.1',8781),Handler)
print('http://127.0.0.1:8781/',flush=True)
webbrowser.open('http://127.0.0.1:8781/')
s.serve_forever()
