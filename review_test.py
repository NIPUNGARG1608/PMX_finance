from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-gpu'])
 for width in (390,1280):
  t=b.new_page(viewport={'width':width,'height':850},reduced_motion='reduce')
  t.set_default_timeout(3500)
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.goto(Path('index.html').resolve().as_uri())
  def click(x):t.get_by_role('button',name=x,exact=True).first.click()
  click('Try Goals →');t.fill('#concern','I lost my job yesterday');click('Find scenario');click('Preview this scenario')
  assert t.input_value('#shock')=='job' and '5,170' in t.inner_text('#recovery')
  for i in range(8):
   t.select_option('#shock',index=i);click('Review decision');click('Confirm simulation')
   assert 'unchanged' in t.inner_text('#decisionStatus')
  assert t.evaluate('document.body.scrollWidth<=innerWidth')
  click('Scooter · 3 routes');t.click('[data-i="1"]');t.click('#yes');t.check('#terms');click('Continue');click('Verify sample identity');click('Link demo bank & create');t.click('#yes')
  click('Add funds');click('Review transfer');click('Confirm simulation');click('Close');click('Portfolio');click('Fund goal');click('Review transfer');click('Confirm simulation');click('Close');click('Portfolio')
  before=t.evaluate('state.goal.parts')
  click('Move to savings');t.click('#consent .alt');assert t.evaluate('state.goal.parts')==before
  click('Move to savings');click('Confirm simulation');assert t.evaluate('state.goal.parts')==[40000,0,0]
  assert not errors,errors
  print(width,'pass')
