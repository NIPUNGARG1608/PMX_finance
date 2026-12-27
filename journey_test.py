from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv("CHROME_PATH","/tmp/chromium"),args=['--no-sandbox','--disable-gpu'])
 for width in [390,1280]:
  t=b.new_page(viewport={'width':width,'height':830},reduced_motion='reduce')
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.set_default_timeout(3000)
  t.goto(Path('index.html').resolve().as_uri())
  def click(x):t.get_by_role('button',name=x,exact=True).first.click()
  click('Try Goals →')
  assert '9,593' in t.inner_text('#caseResult')
  t.select_option('#shock',value='inflation')
  assert '15,893' in t.inner_text('#caseResult')
  click('Camera · 36 months')
  assert t.input_value('#n')=='36'
  click('Scooter · 3 routes')
  assert t.locator('[data-i]').count()==3
  t.click('[data-i="1"]');t.click('#yes')
  t.check('#terms');t.check('#persist');click('Continue');click('Verify sample identity');click('Link demo bank & create')
  assert 'scooter' in t.inner_text('#review')
  t.click('#yes')
  assert t.evaluate("state.goal.name==='My scooter'&&state.goal.save===60000")
  t.reload();click('Resume demo');t.click('#primary button:nth-child(3)')
  assert t.input_value('#name1')=='My scooter'
  assert t.evaluate('document.body.scrollWidth<=innerWidth')
  assert not errors,errors
  print(width,'guest signup, restore, presets, scenarios passed')
