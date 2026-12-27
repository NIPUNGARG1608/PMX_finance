# PMx 2027 • Groww Goals

Independent student prototype. No connection to Groww accounts, brokerage, identity systems or money. Use fictional inputs only.

## Run

Open index.html directly. It contains the app, styles and historical data, so no install is required. For optional public NAV requests run `python3 serve.py` (Python 3.10+) and open http://127.0.0.1:8781/. Stop with Ctrl+C. A static deployment can serve index.html without the optional Python features. GitHub Pages can use main and the repository root.

## Jury walkthrough

1. Choose Demo account, accept the demo terms, verify a fictional identity and link the practice bank. Add ₹80,000 virtual funds.
2. Use Stocks to buy one sample share. Search other assets or add a watchlist entry.
3. In Goals explore Aarav’s 24-month case and hover over the price and funding paths. Select an independent shock. Scenario comparisons are separate from saved baseline plans.
4. Try Scooter example for three split diagrams. Choose a plan, review, save and fund through Portfolio. Funds are reserved once. Track with goal tags an existing holding separately. Its value contributes to the displayed goal progress but does not increase the wallet or change the original planner assumptions.
5. Play paper market to see the tracked position change every three seconds while the tab is visible and dialogs are closed. Pause, sell the share and check realised P&L. Use the market stress button to simulate separate changes to goal assets.
6. Release funds and cash out. Inspect Activity and erase the local profile.

## Boundaries

- Fictional prices and random ticks are for simulation only. Equity watchlists and linked paper positions use those prices. Static mini charts are illustrative. No live exchange execution. Linked assets are subject to loss even on a cash-only plan. Paper orders fill immediately in whole units at prices rounded to paise. Goal transfers use whole rupees. No fees, tax, automatic SIP or settlement delay.
- Optional Google Finance reference snapshot for RELIANCE:NSE on 24 December 2026. Optional local read-only Upstox full quotes require a valid UPSTOX_ACCESS_TOKEN environment variable on the local server. Never commit credentials. The quotes window polls selected instruments every 30s only after opt-in. It does not replace paper execution prices. No token was available to verify a live server response. The public static version has no provider token. No Groww account is needed.
- Historical data from https://api.mfapi.in/mf/119091 and https://api.mfapi.in/mf/120716, latest snapshots checked against AMFI on 27 December 2026. Incomplete months excluded. Historical replay starts in 2016 due to a 2015 NAV discontinuity. See in-app methodology for stress assumptions. Past window coverage is not a probability. Live NAV refresh may fail offline or with network restrictions.
- Product links provide a local name suggestion only. Images are local previews. Paste public listing text in the product panel to extract candidate rupee amounts. Choose one and confirm. A URL by itself does not retrieve a retailer page. Prices are manually confirmed. Price trend uses user-entered observations. Local nearest-example scenario matching and numerical models, with optional browser-native intent interpretation. Financial outputs are always calculated locally. One fictional goal per profile. No real personal or financial data should be entered.

## Rebuild and verify

Run `python3 build.py` to regenerate the single standalone index.html from the source modules. No intermediate websites are required. Deploy the root index.html. Run `node check.js` for numerical tests. validation.txt contains eight overlapping historical tests with hypothetical stable income and ₹4,000 loss capacity. Columns are preceding return months, selected debt fraction, final value, difference from savings. Last line gives test count, wins, minimum and maximum advantage. No trial reached the bike target.

Browser QA uses Python Playwright. Run qa.py, market_test.py and integrated.py separately, with Chromium at /tmp/chromium or set its local path in those scripts. No credentials are required.

## Guided planning review
Use Try Goals on the market dashboard. Bike opens the competition case, Scooter shows three distinct routes and Camera demonstrates a flexible timeline. The jump controls lead to inputs, independent stress scenarios, historical route maps and fund references. Product URL and image controls are under Build your goal. The planner is a sandbox separate from an already funded goal. A guest who selects a route can set up a demo profile and then explicitly confirm the pending plan. Optional local profile storage restores the saved baseline inputs. Product images and URL text are not retained.
Run journey_test.py for desktop and phone regression checks (CHROME_PATH selects your browser executable).

See [case review](CASE_REVIEW.md) for the 12 requirements, model limits and proposed pilot. Run python3 review_test.py for shock matching and allocation consent regression tests.

Ask about this plan compares changes to monthly savings and explains the budget, target, gap and risk. Unknown phrasing can use an already-installed browser LanguageModel to select one of four intents. No model download is triggered. Unsupported browsers use the local controls. Run release_test.py for quote extraction and follow-up checks.

## Connected release
Use Cloudflare Workers with the included wrangler.jsonc (entry.mjs embeds index.html). Run python3 build.py before deployment. A static-only deployment supports calculations but not POST /api/price. On the configured Worker, use a full Amazon India /dp/ or Flipkart /p/ URL and select Check retailer price. Only public INR Product offers in JSON-LD are supported. Short links, redirects, unstructured listings and verification pages require manual confirmation through pasted text. No external retailer price history is assumed. Never send private links.
Ask about this plan supports follow-ups such as “save 4k monthly”, “₹500 more?” and “what is my gap?”. After an event, a preview changes remaining payments only. It cannot change a saved plan. Optional browser AI supports classification on compatible devices and model download only after explicit selection. Model availability depends on the browser. No hosted generative assistant or authenticated stock feed is bundled. Run node worker_test.mjs and python3 followup_test.py for controlled fixture tests. Fixture success does not establish retailer availability.
