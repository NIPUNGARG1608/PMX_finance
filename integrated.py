from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-gpu'])
 t=b.new_page(reduced_motion='reduce',viewport={'width':1280,'height':900});t.set_default_timeout(3000);errors=[];t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto(Path('index.html').resolve().as_uri())
 def c(x):t.get_by_role('button',name=x,exact=True).first.click()
 c('Demo account');t.check('#terms');c('Continue');c('Verify sample identity');c('Link demo bank & create');c('Add funds');t.fill('#amount','60000');c('Review transfer');c('Confirm simulation');c('Close')
 t.click('#search');t.fill('#find','Infosys');t.click('#matches .stockline');c('Buy');c('Confirm simulation')
 t.click('#primary button:nth-child(3)');t.screenshot(path='/tmp/plan.png');c('Scooter example');t.locator('#routes').screenshot(path='/tmp/map.png');t.click('[data-i="0"]');t.click('#yes');c('Track with goal');c('Confirm simulation');assert t.evaluate('linkedValue()===1518')
 c('Play paper market');t.evaluate('tick()');c('Pause paper market');print(t.inner_text('#covered'),t.inner_text('#upnl'));assert t.evaluate('linkedValue()===holdValue()')
 t.click('#content .stockline');c('Sell');c('Confirm simulation');assert t.evaluate('linkedValue()===0 && Math.abs(state.wallet-60000-state.real)<.01')
 assert not errors,errors
