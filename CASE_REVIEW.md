# PMx Round 1 | Can the purchase happen on time?

**Decision for Groww.** Pilot an in-app purchase planner for salaried beginners. Surface a shortfall before suggesting investment changes. Judge the pilot on whether people make affordable contributions and recover from shocks without taking additional unsuitable risk.

**Status.** This is an evidence and design review for the team. It does not replace the required PDF. Numbers labelled scenario, proposed or assumed have no claim to measured user behaviour.

## R01–02 • Who needs it and when? (brief pp 2–8)

Start with 21–28-year-olds in their first three earning years with monthly pay, a separate emergency reserve and a date-sensitive 6–36 month goal. A two-wheeler buyer with a fixed purchase date is the first use case. Include first-time investors in Tier 1, 2 and 3 cities. Test English, Hindi and local-language comprehension. Validate smartphone use, cash obligations and pay timing before deriving personas. The following behaviours are hypotheses informed by the brief, not interview findings.

| Moment | Today's workaround and cost | Proposed decision |
|---|---|---|
| Once at setup, again when a quote changes | A saved screenshot may omit on-road charges. A fixed SIP can leave the buyer short. | Confirm city, variant, all-in quote and deadline. Compare a lower purchase ceiling with higher savings. |
| Every payday | A note or bank pot records what was saved. A missed contribution can go uncorrected. | Reconcile funded amounts. Ask what is affordable before increasing the next instalment. |
| Irregular shock close to purchase | A friend suggests selling after a fall. Losses may be locked in or the user may sell unrelated assets. | Show actual exposure. If zero, hold. If a shortfall remains, identify how much predated the shock. |
| Early target achievement | Continuing to chase gains risks the purchase. | Confirm the invoice, show liquid versus linked value and offer an explicit switch to savings. |

## R03 and R08 • Acquisition hurdle (brief pp 8, 10, 14–15)

The brief reports 1,70,00,000 active and 2,20,00,000 transacting users. They overlap. Never add them. Use a bottom-up scenario, then replace assumptions with cohort data.

- **Age-specific payroll benchmark.** [EPFO payroll tables](https://epfindia.gov.in/site_docs/exmpted_est/Payroll_Data_EPFO_February_2025.pdf) report new subscribers for ages 22–25 and 26–28. Combined April–December 2024 totals are 3,35,187, 3,54,516, 3,73,757, 4,02,432, 3,52,176, 3,54,906, 2,87,144, 2,99,731 and 2,91,421. Total 30,51,270. This replaces an extrapolation from one month. Age 21 cannot be isolated from the 18–21 group. Entry does not establish employment tenure or continued membership.
- **TAM sensitivity.** Four nine-month periods yield 1,22,05,080 formal-sector entries at constant pace. Assuming 30%, 50% or 70% have a qualifying goal gives 36,61,524, 61,02,540 or 85,43,556. These are proxy scenarios with no adjustment for ageing or exits. The national addressable cohort is unknown.
- **SAM proxy.** At 70% assumed reach the central estimate is 42,71,778. The 20,00,000 target implies 46.8% penetration. Do not treat an EPFO proxy as Groww's user list.
- **SOM planning base.** Assume 20% of active users qualify, 60% reached via onboarding, GR-1 goal queries and SIP mapping, 50% create a plan, 60% fund it. Multiplying gives 6,12,000 unique funded users. A 10–30% eligibility range gives 3,06,000–9,18,000. These are funnel hypotheses, not Groww analytics.
- **Year-one target bridge.** Months 1–3 test with 1,000 users. Months 4–6, growth PM expands in-app distribution only after the safety gate. Months 7–12, partnerships lead tests employer onboarding and first-salary referrals. The remaining 13,88,000 activations require 30,84,445 additional eligible prospects at a stretch 45% conversion. At 30%, 46,26,667 are needed. Deduplicate across all channels. Even the stretch funnel needs 51,24,445 unique eligible people, exceeding central SAM by 8,52,667. At 20,40,000 internal prospects, external conversion would have to reach 62.2% across every remaining prospect. The base case fails this hurdle. It is a hurdle, not a validated forecast. Do not buy distribution unless incremental contribution covers cost.
- **Year two.** Even with full retention, 80,00,000 more users require 1,60,00,000 new prospects at 50% conversion. The current proxy cannot substantiate that. Test non-EPFO and newly employed cohorts before projecting national demand. For one daily check per 1,00,00,000 goals, average load is 116 checks/second. Test 1,160/second for salary-day bursts using cached per-variant quotes, event queues, idempotent updates and stale-data suppression. No scale test has run.

**Behavioural evidence.** [SEBI Investor Survey 2025, p.45](https://www.sebi.gov.in/sebi_data/commondocs/jan-2026/Investor%20Survey%202025%20Main%20Report.pdf#page=45) reports that 74% of non-investors encountered complexity or difficulty accessing information. That supports testing plain-language comparisons. The denominator differs from young salaried first-time earners. It gives no direct evidence of willingness to adopt Goals. Measure actual conversion before extrapolating.

## R04 • Why this feature?

[GR-1](https://groww.in/updates/gr-1-ai-investing-assistant-groww) handles questions and [MF Prime](https://groww.in/updates/groww-introduces-groww-prime-for-mutual-funds) already considers goals. [INDmoney](https://www.indmoney.com/networth/goals-tracker) maps assets and tracks gaps. [ET Money Genius](https://www.etmoney.com/help/genius/about-genius/what-is-genius) guides investment decisions, [Jar](https://www.myjar.app/daily-saving) supports habitual saving and [iWish](https://leads.icicibank.com/NewSalesWeb/iwishNliForm.htm) offers goal deposits.

The defensible test is whether translating a revised price into a specific affordable response beats a conventional tracker. The same portfolio can serve multiple decisions, but a holding can count only once in total wealth. Price confirmation is manual. Retain a simple tracker if automated matching produces errors or fails to improve user outcomes.

## R05 • Aarav's decision sheet (brief pp 9, 12–13)

Aarav, 23, Indore, sales executive, earns ₹35,000 monthly, has separate emergency savings, ₹40,000 available and a hard ₹3,000 monthly cap. Target = ₹1,20,000 × 1.05² = ₹1,32,300 in 24 months.

**Start** with ₹40,000 in savings and ₹3,000 per month to savings pending loss capacity confirmation. No equity. Even constant 7% debt leaves ₹9,593 short and requires ₹3,375 per month, above his stated limit. Savings at 3% require ₹3,639. With a strict deadline and cap, seek a cheaper variant or confirmed outside funding. The zero-return principal is ₹1,12,000. No scenario authorises extra contributions.

Annual close = opening × (1+r) + deposit × (12+5.5r). Deposits enter at month end. Ignore tax, fees and exit loads as instructed. Solve future extra payments using the incremental terminal value of ₹1 on each remaining funded payday. Round payments up. Each row resets to the initial cash path.

| Event | Target | Gap at deadline | Required monthly total from next funded month | Decision shown for review |
|---|---:|---:|---:|---|
| Start | ₹1,32,300 | ₹15,779 | ₹3,639 | Retain cap unless affordable |
| M18 equity −15% | ₹1,32,300 | ₹15,779 | ₹5,614 | Hold cash. Six months remain. No loss from this shock. |
| M12 equity +25% | ₹1,32,300 | ₹15,779 | ₹4,298 | No equity gains. Verify actual funds before protection. |
| First year price +10% | ₹1,38,600 | ₹22,079 | ₹4,815 | Confirm revised quote or lower-priced variant |
| M6 repo cut 0.5 points | ₹1,32,300 | ₹15,779 | ₹3,859 | No savings change assumed. Debt stress falls to 6.5%, yielding ₹1,22,050. |
| M12 raise +20% | ₹1,32,300 | ₹15,779 | ₹4,298 | Salary becomes ₹42,000. Ask whether ₹1,298 extra is feasible. |
| No salary M13–14 | ₹1,32,300 | ₹21,937 | ₹5,170 | Resume only after confirming affordability in M15 |
| M12 currency −10% | ₹1,34,946 | ₹18,425 | ₹4,515 | Test assumed 20% exposure and full pass-through only after a quote |

The larger catch-up amounts reflect lost time. The rally premise of near-completion is not supported by cash holdings of ₹77,695 at M12. It would take another ₹54,605 then. For a separate ₹10,000 equity exposure a 15% drop loses ₹1,500, a 25% rise gains ₹2,500. Use Portfolio to test shifts on invested demo assets.

**Rules.** Exclude emergency funds. Test weights in 5-point increments, subject to user-replaceable loss with illustrative 5% debt and 25% equity haircuts on planned principal. Unknown stability, absent reserve, already funded or ≤6 months means savings only. Fixed dates exclude equity. Flexible horizons above 24 months can start at up to 20%, capped at 10% with 24 months left, zero at 12. At six months or full coverage simulate shifting to savings. Compare lower-tail historical value, remove duplicate routes and explain downside. Historical ranges are overlapping and selected in sample. The clock and trades are simulations. A funded user can separately approve or decline a direct switch. Linked holdings remain exposed until sold.

## R06 • AI and numerical controls

The browser compares words and phrase pairs with labelled examples using cosine similarity. Require two matches, score ≥0.35 and separation >0.13. Reject some risky or negative instructions, abstain on uncertainty, and always confirm a preset. These thresholds are development choices, not calibrated confidence. It does not extract amounts, recognise arbitrary languages or generate investment advice. The financial engine alone supplies figures. The product trend model compares rolling one-step error with repeating the last price. It cannot justify long-term forecasts.

The local classifier incurs ₹0 external model API charge. Proposed operating allowance per active user per month = four cached checks × ₹0.05 + 1% support escalation × ₹30 = ₹0.50, excluding engineering, licensed feeds and compliance. At 20,00,000 monthly active users this is ₹10,00,000. Doubling escalation gives ₹0.80 per user. These are budget assumptions to meter, not vendor quotes.

## R07, R09–11 • Build, measure, decide

| Priority | Story and acceptance test |
|---|---|
| Must | Beginner confirms cost and timeline. Reject invalid amounts, protect reserves, show any deficit. |
| Must | User describes a shock. Suggest one scenario or abstain. Never move funds from text. |
| Must | User previews old and new allocation. Declining preserves positions. Confirmation records a simulated receipt. |
| Should | Verified variant history, regional translation review and notification deduplication. Require a better error rate than the simple baseline before release. |
| Later | Merchant feeds, alternatives and multiple goals after price rights and double-counting controls. |

Weeks 1–2, researcher observes 24 redacted purchase walkthroughs across tiers and tests comprehension. Weeks 3–14, PM recruits 1,000 consenting eligible earners across city tiers. Stratify by tier and starting affordability, randomise 500 per arm to a manual tracker versus guided recovery with identical disclosures. Compare verified funded paydays using consented records, keeping dropouts in the denominator. The mock ledger alone cannot establish behaviour. Test the scenario matcher separately on unseen multilingual phrases. No participants or outcomes are claimed.

At 50% baseline, approximate detectable lift = (1.96+0.84) × √(2 × 0.5 × 0.5 / 500) = 8.85 percentage points. Scale if funding all three paydays improves ≥9 points, 95% interval excludes zero and no critical incidents occur. If inconclusive simplify and rerun. Stop for unauthorised action or material harm. Pilot cash allowance = 24 × ₹500 + 1,000 × ₹100 + 3 × 1,000 × ₹0.50 = ₹1,13,500 before staff and integrations. Reimburse participation regardless of deposit decisions.

North Star = goals with accessible funds covering the confirmed cost by the original date / all goals originally due. Count dropouts and report substitutions separately. Diagnose activation (first deposit within 30 days / enrolled), adherence (funded / due instalments), recovery (restored within two paydays / flagged). Track wrong accepted event matches, abstentions, unsupported numbers, false alerts and consent breaches. Measure success by withdrawal readiness and repeat goals. Keep basic planning free. At 2 percentage points incremental retention, ₹0.50 variable cost needs ₹25 additional margin per retained user before fixed cost. Subtract support, displaced revenue and acquisition costs once. No incentive for extra trades.

For production, review [SEBI adviser guidance](https://www.sebi.gov.in/sebi_data/faqfiles/aug-2025/1755174193178.pdf), suitability, role separation, licensing, privacy, retention and safeguards with counsel. Consent alone is insufficient. No real account or credential access. A shared-device user can see locally saved data. Use fictional inputs and erase the demo after evaluation.

## R12 • Evidence to place in the submission

Capture goal setup, baseline gap, route comparison, shock decision, direct switch confirmation and receipt. Demonstrate Scooter → middle route → fund from wallet → Move to savings → cancel, then approve. Include the public no-login link on the final slide after verification. PMx pp 16–17 require one PDF up to 12 main slides plus 5 appendix slides with cited sources and assumptions. This review and functional screens do not constitute that deck. Reference information reviewed 27 December 2026.
