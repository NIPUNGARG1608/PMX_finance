from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-gpu'])
 for width in (1280,390):
  t=b.new_page(reduced_motion='reduce',viewport={'width':width,'height':880});t.set_default_timeout(2500);errors=[];t.on('pageerror',lambda e:errors.append(str(e)))
  t.goto(pathlib.Path('index.html').resolve().as_uri())
  def click(x):t.get_by_role('button',name=x,exact=True).first.click()
  def confirm():t.click('#confirm')
  def transfer(x):
   t.fill('#amount',str(x));click('Review transfer');confirm();click('Close')
   assert t.evaluate('state.wallet+state.bank+(state.goal?sum(state.goal.parts):0)===150000')
  t.wait_for_timeout(100);t.screenshot(path='/tmp/land'+str(width)+'.png')
  click('Create demo account →');click('Continue');assert t.inner_text('#err')
  t.check('#terms');t.check('#persist');click('Continue');click('Verify sample identity');click('Link demo bank & create')
  click('Add funds');t.fill('#amount','200000');click('Review transfer');assert t.inner_text('#err')
  transfer(40000);t.click('#primary button:nth-child(3)');t.locator('[data-i="0"]').click();t.click('#yes');click('Fund goal');transfer(40000)
  click('Portfolio');t.wait_for_timeout(350);t.screenshot(path='/tmp/wallet'+str(width)+'.png')
  click('Update price');t.fill('#revision','138600');click('Review change');confirm()
  click('Release to wallet');transfer(40000);click('Cash out');transfer(40000)
  t.reload();click('Resume demo');assert t.evaluate('state.bank===150000&&state.goal.t===138600')
  click('Permissions');click('Erase demo');confirm();t.wait_for_timeout(100);assert t.evaluate('!get()')
  for p in ['Privacy','Cookies','Terms','Help','Accessibility','Risk disclosure']:click(p);click('Close')
  print(width,errors,t.evaluate('document.body.scrollWidth'));assert not errors
