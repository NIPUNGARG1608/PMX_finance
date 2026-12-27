from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-gpu'])
 for width in [390,1280]:
  t=b.new_page(viewport={'width':width,'height':830},reduced_motion='reduce')
  t.set_default_timeout(3000)
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.goto(Path('index.html').resolve().as_uri())
  t.get_by_text('Try Goals →').click()
  t.get_by_text('Ask about this plan').click()
  t.fill('#question','What if I save ₹4,000?');t.click('#askPlan')
  assert t.input_value('#pay')=='3000'
  t.click('#chatLog button');assert t.input_value('#pay')=='4000'
  t.fill('#question','what is my gap?');t.click('#askPlan')
  assert '₹0 gap' in t.inner_text('#chatLog')
  t.click('#productFold summary')
  t.fill('#listing','On-road ₹1,26,999 including tax. EMI Rs. 3,500')
  t.click('#extract');assert t.locator('#found button').count()==2
  t.locator('#found button').first.click();t.click('#confirm')
  assert t.input_value('#price')=='126999'
  assert not errors,errors
  assert t.evaluate('document.body.scrollWidth<=innerWidth')
  print(width,'quote and budget checks passed')
