import os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv("CHROME_PATH","/tmp/chromium"),args=['--no-sandbox','--disable-gpu'])
 t=b.new_page(reduced_motion='reduce')
 t.set_default_timeout(3500)
 t.route('https://demo.test/',lambda r:r.fulfill(body=Path('index.html').read_text(),content_type='text/html'))
 t.route('https://demo.test/api/price',lambda r:r.fulfill(json={'prices':[{'name':'Demo bike','price':119000}]}))
 t.goto('https://demo.test/')
 t.get_by_text('Try Goals →').click()
 t.get_by_text('Ask about this plan').click()
 def ask(q):
  t.fill('#question',q);t.click('#askPlan');return t.locator('#chatLog aside').last.inner_text()
 assert '4,000' in ask('save 4k monthly')
 assert '4,500' in ask('and ₹500 more?')
 assert '4,500' in ask('what is my gap?')
 assert 'trade' in ask('guarantee a return')
 assert '5,170' in ask('I lost my job')
 t.locator('#chatLog button').last.click()
 assert t.input_value('#shock')=='job'
 assert '5,170' in ask('save 5170 monthly')
 assert '₹0 gap' in ask('how much short?')
 assert t.input_value('#pay')=='3000'
 t.click('#productFold summary')
 t.fill('#product','https://www.amazon.in/example/dp/B012345678')
 t.get_by_role('button',name='Check retailer price').click()
 t.locator('#found button').click()
 assert t.input_value('#price')=='120000'
 t.click('#confirm')
 assert t.input_value('#price')=='119000'
 print('Follow-up, shock, refusal and retailer confirmation passed')
