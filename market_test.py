from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-gpu'])
 t=b.new_page(reduced_motion='reduce',viewport={'width':1280,'height':900});t.set_default_timeout(3000);errors=[];t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto(pathlib.Path('index.html').resolve().as_uri())
 def c(x):t.get_by_role('button',name=x,exact=True).first.click()
 t.screenshot(path='/tmp/new.png');c('Demo account');t.check('#terms');c('Continue');c('Verify sample identity');c('Link demo bank & create');c('Add funds');c('Review transfer');c('Confirm simulation');c('Close')
 t.click('#search');t.fill('#find','Infosys');t.click('#matches .stockline');c('Buy');c('Confirm simulation');assert t.evaluate('state.wallet===38482')
 t.click('#content .stockline');c('Sell');c('Confirm simulation');assert t.evaluate('state.wallet===40000')
 c('Mutual Funds');t.click('#content .stockline');c('Add to watchlist');c('Close');c('Watchlist');assert t.evaluate('watch().includes(8)')
 t.click('#primary button:nth-child(3)');t.click('#productFold summary');t.fill('#product','https://example.org/product/electric-scooter-green');t.press('#product','Tab');assert t.input_value('#name1')=='electric scooter green'
 c('Scooter example');t.fill('#save','40000');t.press('#save','Tab');t.locator('[data-i]').last.click();t.click('#yes');c('Fund goal');c('Review transfer');c('Confirm simulation');c('Close');c('Portfolio');c('Simulate market move');t.select_option('#stress',index=2);c('Review impact');c('Confirm simulation');assert t.evaluate('sum(state.goal.parts)<40000')
 print('holdings, watchlist, product and shock passed',errors);assert not errors
