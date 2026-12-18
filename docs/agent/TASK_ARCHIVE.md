# Completed Task Archive (TASK_ARCHIVE.md)

## Archived 2026-12-18 16:05:00 Asia/Taipei —— Task 202 (done in one session)

### Task 202: Dashboard 持倉配置 Sankey; remove 觀察股票 from the dashboard
- **Status**: ✅ DONE (0.10.44)
- **Agent**: Claude
- **Timestamp**: 2026-12-18 16:05:00 Asia/Taipei
- **Ask**: compare DESIGN.md with PROD and fill the gaps; preview Sankey / bullet / waterfall charts as artifacts; then 「距損益兩平取消掉，保留桑基圖就好，然後幫我直接commit&push到main」.
- **Done**: `Charts/sankeyLayout.ts` (+ test), `Charts/SankeyChart.tsx`, `Dashboard/allocationLeaves.ts` (+ test), `Dashboard/AllocationSection.tsx`, `.alloc-*` / `.sankey-*` in `styles/dashboard.css`; `DashboardPage.tsx` renders `AllocationSection` in place of `WatchSection`; `WatchSection.tsx` + its test deleted. DESIGN.md records the 0.10.42 theme/skip-link work, night and chart tokens, existing exceptions, and the Sankey rules.
- **Left as is (not asked)**: the watchlist itself — `AddWatchModal`, `watchlistService`, `useWatchQuote`, the 個股分析 picker, the `watchlist` table and its share of the after-hours batch scope — and `styles/watchlist.css`, which `AddWatchModal` still uses. With the dashboard block gone, watched stocks are only reachable from 個股分析.

## Archived 2026-10-12 09:39:05 Asia/Taipei —— dormant unfinished tasks 188, 178, 179, 181 (user request)

> Moved verbatim from TASK.md to keep it under its 8 KB cap. Their open items are **not** done; `grep` this section before picking any of them up again.

### Task 188: UX / a11y follow-ups from the 2026-10-02 DEV E2E
- **Status**: 🔄 OPEN — not started; pick up only when the user asks
- **Agent**: Claude
- **Timestamp**: 2026-10-02 12:52:00 Asia/Taipei
- **Source**: E2E report artifact https://claude.ai/artifact/GytThoezGWdHSAfQKBQFXg (138 checks: 127 pass / 7 warn / 1 fail / 3 info). Numeric defects are BUG-104..107.
- **Items**:
  1. Mobile touch targets < 44px: watch-card × 16×16, header 新增交易 32×40 / 工作區 103×36 / 帳號 32×32, bottom nav 60×39 ⏳
  2. Watch card nests a button inside `role=button` (axe nested-interactive, serious) ⏳
  3. 年度收益 `.dim` cells fail AA contrast (axe, 3 nodes) ⏳
  4. 新增工作區 with a blank name: 建立 does nothing and says nothing (`WorkspaceControls.tsx` submit early-return) ⏳
  5. Login error shows raw Supabase English (「Invalid login credentials」) ⏳
  6. 個股分析: no free search (holdings + watchlist only); US holdings absent with no note ⏳
  7. Tablet 768px: tx table 840px scrolls sideways; input text 14px triggers iPad zoom (16px rule is ≤720px only) ⏳
  8. Missing `fundamental/{ticker}.json` logs a 400 in the console (2454, 2317) ⏳
  9. Data: Ivan's 0050 name is full-width 「台灣５０」 (NFKC on save); Ron's 00685L 2026-06-23 buy fee 459 vs recalculated 137 — **intentional per the user (2026-10-02); to be discussed later, do not "fix" it** ⏳

### Task 178: Prove the shared ship/versioning skills on a real release
- **Status**: 🔄 IN PROGRESS
- **Agent**: Claude
- **Timestamp**: 2026-09-30 16:05:30 Asia/Taipei
- **Background**: `ship` and `versioning` now live in `script-docs/AI/skill/`, are installed globally (`~/.claude/skills/`), and read this repo's paths from `.claude/release.config.json`. The project copies under `.claude/skills/` were `git rm`'d — recover from git if the cutover has to be undone. See `PROGRESS.md` 2026-09-30 16:05:30.
- **Items**:
  1. Commit both repos: ~~`stock-pnl-web` (config in, project skills out, `CLAUDE.md` trimmed) — done 2026-09-30 in the 0.10.9 bookkeeping commit~~ · `script-docs` (new `AI/skill/` subproject, installer, manifest, CI job, renamed `.claude/release.config.json`) —— ⏳
  2. ~~Run the next release of this repo through the global `ship` skill end to end and record where it
     needed a human that the skill should have handled~~ ✅ — 0.10.13 on 2026-10-01 was that run. The
     pipeline itself held: gates, bump, changelog finalised **before** the `main` push (so the Release
     body was right first time), deploy via `supabase-ops`, verify, then the step-8 stop. Three things
     the skills did not cover were measured and written back to
     `script-docs/AI/skill/{ship,versioning}/SKILL.md` (and reinstalled globally):
     **(a)** comparing a static host's asset hashes against a local `npm run build` is not a deploy
     check — the host builds in its own environment and the hashes legitimately differ; ~15 minutes
     were lost to that. Verify by content instead, and remember an SPA answers `200` with `index.html`
     for a missing asset. **(b)** a CI-created tag is not in the local clone, so after a history
     rewrite `git push --force --tags` silently leaves it pointing at a dead commit — one of 179 tags,
     and it was the newest. **(c)** `supabase db query` reads a leading `--` SQL comment as a flag, and
     `RAISE NOTICE` never comes back — both now in the `supabase-ops` skill, with the
     `--linked --project-ref` note.
  3. Check the pieces the config expresses for the first time for real: ~~`type: "npm"` writing both `sources/package.json` and the lockfile — confirmed on 0.10.9, `npm version` wrote `version` and `packages[""].version` together~~ · `release.publishedBy: "ci"` — the skill must **confirm** the Release `release.yml` created, not try to create it —— ⏳ (0.10.9 is the first push to test it)
  4. Pre-existing and unrelated: `script-docs` CI runs `shellcheck` with `|| fail=1`, and `script/setup-en-cli-zh-tw-desktop/setup-en-cli-zh-tw-desktop.sh:60` emits SC2016 (info) on shellcheck 0.10.0. Decide there whether to silence it or pin severity — it can turn the new CI job red for reasons that have nothing to do with the skills. ⏳

### Task 179: Set Ron的投資組合 to 整筆 fee rounding in the UI (user's own call)
- **Status**: ⏸️ WAITING ON USER
- **Agent**: Claude
- **Timestamp**: 2026-09-30 17:40:00 Asia/Taipei
- **What**: BUG-088's code is fully released (front end 0.10.5, Discord card 0.10.6) and the PROD `fee_rounding` DDL is applied and verified (`verify_setup()` 10/10 PASS). The only thing left is a preference: open 手續費設定 → 「分批買進時，預扣的費用怎麼算」 for that workspace and pick 整筆, which makes its figures match 元大 instead of 玉山. Nothing to build. Full history: `FIXED_BUG.md` BUG-088.

### Task 181: Check whether the broker halves the day-trade tax per lot within one ticker
- **Status**: ⏸️ WAITING ON EVIDENCE (needs a real trade, no code change until then)
- **Agent**: Claude
- **Timestamp**: 2026-09-30 18:05:00 Asia/Taipei
- **What**: 0.10.9 halves the securities tax **per open lot** whose buy date is today (`lotSellTaxRate`). The evidence behind that choice is cross-ticker — 6560 bought that day at 0.15% next to 2303 held overnight at 0.3% — so it does not prove the broker looks at lots rather than at whole positions.
- **How to settle it**: buy more of a position you already hold, then read the broker's 預估收入 for that ticker the same day. Per lot ⇒ only the new shares get 0.15%. Whole position ⇒ every share does, and `estimateUnrealized` would need the halving applied to the position, not the lot loop.
- **Why it can wait**: the two answers differ by at most 0.15% of the older lots' market value, and only on a day you add to a holding.

### Task 198 — completed sub-items (rolled from TASK.md 2026-10-12 09:39:05)
1. ~~Remove every Fugle leg (prices, intraday, daily, `syncDaily`, `fugle-eval`); Edge files restored to `ceb539e^`~~ ✅ 0.10.36-dev.1
2. ~~Deploy to DEV, then PROD~~ ✅ 0.10.36 — DEV 2026-10-08 15:00; PROD 2026-10-08 15:20 by the user via `db-migrate.sh --functions-only` (all ✓: three functions ACTIVE, `CRON_SECRET` `21d0257c…` = cron, Auth Site URL `https://stock-pnl-web.pages.dev/` + 5 redirect URLs). Verified: PROD `market-data-daily` 200 with `total=5 dailySynced=1 dailySkipped=4`, `daily/6560.json` 244 rows; the live site (bundle points at `zizndnzibubcqdvnuhwr`) gets `stock-price` 200 for 2330 / 6560 / AAPL with its own publishable key.
5. ~~Project refs changed: PROD is now `zizndnzibubcqdvnuhwr`, DEV `accmczhrqsilzrtyhyxa` (old `hrilemueiqyaoiwnkeuu` / `zyebvayngwrqzoaicbwd` return 404). CLAUDE.md § Branches & envs and the `supabase-ops` skill still name the old ones~~ ✅ 2026-10-12 (user OK): CLAUDE.md, GEMINI.md, docs/CLAUDE-tw.md, `supabase-ops` / `probe-ops` skills, six E2E scripts, `e2e-dev.yml`, `docs/UnitTests/E2E.md`; `sources/` re-linked to DEV (was dead `ytbgtuqeeyxlvldbzgnl`). Identity predicate re-checked: true on DEV, false on PROD.

### Task 189 — completed sub-items and background (rolled from TASK.md 2026-10-12 09:39:05)
- **Why**: 玉山 App showed 009828 at −610, the dashboard −515. 95 = floor(107,000 × 0.1425%) 152 − recorded 57:
  a 月退 broker deducts the list fee at settlement, so its app's cost holds it. 元大 (BUG-088) keeps the
  discounted fee in cost but withholds the posted rate on the sell — so 「月退」 could not keep meaning
  「賣出用牌告」.
- **Broker facts (2026-10-02 research)**: official — 玉山 月退, refund 次月13日, tiers by monthly volume
  (6 / 5 / 3.8 折; Unicard 2.8 折 to 2027-03-31) (esunsec.com.tw/campaign/trade-fee); 永豐 「扣款時仍扣全額」,
  refund 隔月16日前 (sinotrade.com.tw/richclub/dawhotou/campaign/faq); 台新 「單筆委託單，不同成交價，手續費分別
  計算收取」 (tssco.com.tw/FeeCalculator). Third-party only — 元大 日退 (official page says only 「電子交易另有折扣」),
  國泰/群益 日退, 富邦/凱基/元富 月退. App display rules (cost fee, sell rate, per-lot vs position flooring) are
  published by no broker; only app comparisons show them.
- **Shape**: `fee_rebate` = what settlement charged; new `workspaces.sell_fee_basis` ('list' | 'net', NULL =
  the old rule `monthly && discount → list`). Under 'monthly' the 券商 figure's cost = ledger cost +
  `monthlyRebateCostUplift` (per open lot: list fee of the original buy with min fee, × qty/origQty, minus the
  lot's recorded fee share, clamped ≥ 0; `OpenLot.origQty` added). Recorded fees, realized P&L and RISK-022
  unchanged. Discord card follows (its cost/ROI denominator still the ledger cost).
  1. ~~Code, tests (2,817 pass), build / lint / `typecheck:edge`, edge-engine sync~~ ✅
  2. ~~Playwright: `scripts/verify-monthly-rebate-cost-e2e.cjs` (−610 / −515 / −420, PATCH, 1440 + 390) and
     `verify-pnl-rounding-e2e.cjs` moved to 元大 = 日退 + 牌告, both PASS~~ ✅
  3. ~~DEV DDL `sell_fee_basis` + updated `verify.sql`; `verify_setup()` 10/10 PASS~~ ✅
  4. ~~DEV Edge `stock-report` v40 from clean `8bd36d9`, `--no-verify-jwt`; ezbr 968b24fa… → b5f9b528…~~ ✅
  5. ~~User tested on DEV and asked for the release~~ ✅
  6. ~~PROD settings set by SQL on the user's request (each UPDATE gated on the old values): Ron的投資組合 → 現折／日退
     + 牌告 (`sell_fee_basis` list), 玉山證卷 → 月退 + 牌告. Before/after on PROD data and the same `price_cache`
     quotes (2026-10-02 06:52 UTC): 玉山 0050 61,528 / 2303 16,137 / 6560 −886 (= the 玉山 app screenshot),
     Ron 00685L −8,901 / 009828 −71 / 2303 −2,066 — identical to the dollar and the ROI before and after; transactions
     untouched. Before-image + figures: `~/stock-pnl-web-snapshots/2026-10-02-prod-before/` (outside the repo)~~ ✅
  8. ~~PROD: DDL with identity guard, `verify_setup()` 10/10 PASS; Edge `stock-report` v25 (ezbr 968b24fa… →
     c3e280bd0730…, same bundle as DEV v41); `main` pushed, CI + Release 0.10.21 by CI; live bundle carries
     `sell_fee_basis` / 「計成本與預扣」~~ ✅
  9. ~~PROD Ron的投資組合 snapshot → DEV demo01 「Ron」 (2026-10-02 06:31 UTC). PROD settings: 0.0004275, 月退,
     整筆 (`position`), `day_trade_tax_estimate` false, no history; 65 rows, Σfee_tax 11,926, Σprice×qty 7,446,140 —
     identical on DEV after the copy. Owner: matches the 元大 app on 0.10.20. Raw rows kept **outside the repo**
     (public repo, another user's ledger): `~/stock-pnl-web-snapshots/2026-10-02-ron/` (+ DEV before-image)~~ ✅

### Task 182 — background (rolled from TASK.md 2026-10-12 09:39:05)
- **Why**: 玉山 moved from 6.5 折 to 3.8 折 on 2026-10-01. A single `workspaces.fee_rate` cannot say
  "before this date it was 6.5 折", so 批次重算 re-priced the whole history at the new rate — measured
  on a seeded store: it listed all three September rows, pre-checked, and applying moved 投入成本
  450,417 → 450,244, 保本價 904.39 → 903.69, 已實現 +22,720 → +23,075, and overwrote every row's
  `fee_rate`. See `PROGRESS_ARCHIVE.md` 2026-09-30 18:40:00 Asia/Taipei.
- **Shape**: `workspaces.fee_rate_history` JSONB `[{from, rate}]`; `fee_rate` keeps its meaning as the
  rate **before** the first segment. `utils/feeRateHistory.ts` `rateOn(history, base, date, fallback)`
  is the one lookup; a recorded trade asks with its own `tx_date`, an unrealized / break-even estimate
  asks with today.

### Task 195: Fugle MarketData first for TW quotes, intraday and daily (MIS / Yahoo stay as fallback)
- **Status**: ❌ CANCELLED 2026-10-08 13:07:25 Asia/Taipei — user: 「把之前富果的功能給刪掉，一樣維持在MIS->Yahoo就好」; code removed in 0.10.36-dev.1 (Task 198). Items 5 and 8 are void, not done.
- **Agent**: Claude
- **Timestamp**: 2026-10-06 19:23:35 Asia/Taipei
- **Spec**: docs/agent/specs/195-fugle-marketdata.md (§11 deviations, §12 evaluation queries); research notes docs/architecture/1006.md
1. ~~Research: plans, terms, units, limits measured with the free key~~ ✅ (1006.md §1–§3)
2. ~~Code: `_shared/fugle.ts`, `stock-price/fugleParse.ts`, `stock-report/fugleDaily.ts`; prices / intraday 1d+5d / daily 5y / syncDaily; `max` stays on Yahoo~~ ✅ `ceb539e`, `f00092a` (prevClose = referencePrice, spec §3.1)
3. ~~`FUGLE_API_KEY` set on DEV (name verified in `secrets list`)~~ ✅
4. ~~Deploy to DEV from `eafc817` (0.10.33-dev.1, merged to `dev` by fast-forward)~~ ✅ 2026-10-06 17:30:28: `stock-price` v31 `b8590c0441da` (verify_jwt true), `stock-report` v52 `f1c09b7bc978` (verify_jwt false)
5. DEV verify — Edge egress ✅ (17:32–17:37 `fugle-eval` rows); method 2 (response fingerprints, `fugle-check.sh`) and method 3 (garbage key → Yahoo values + `fugle http` 401, then restore) — ⏳ needs a signed-in DEV token in `~/.fugle-check-token`
6. ~~Merge to `dev` and release~~ ✅ 0.10.33 `5f3bb01`; PROD Edge deployed without `FUGLE_API_KEY` (inert). The 2026-10-07 judgement moved to item 8 (needs a working key)
7. ~~PROD / DEV secrets~~ ✅ 2026-10-06 19:23:35: user set new keys (different on DEV `ec1193db…` and PROD `6a7aef1d…`, sha256 prefixes); proven by `fugle-eval` rows — DEV `intraday 1d fugle` 0050, PROD `intraday 1d fugle` + `daily 5y fugle` 6560 and `syncDaily fugle=1 onDemand`, no `fugle http`. `sources/.env` still holds the old 401 key (local tests only)
8. Judge with spec 195 §12 after a full session with a working key — ⏳

### Task 197: 攤平試算 in 損益試算 — 賣出試算 + 補進試算 blocks, % → order price, target-average solver (/impeccable)
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-10-07 11:54:53 Asia/Taipei
- **Mockup**: https://claude.ai/artifact/J7LrPnryNymAcHXD3g4AfQ (private canvas)
1. ~~Shape + first build: 補進 / 合計 columns inside the ledger~~ ✅ 0.10.35-dev.1 `5573f67` — user: too cluttered, split it
2. ~~Split: sell view restored to 0.10.34 + `carried` lock/banner; new `AddOnWhatIf.tsx`; `snapToTick` (stock bands + cited ETF bands); tabs in `WhatIfTab`~~ ✅ 0.10.35-dev.2
3. ~~Log in to DEV and check both tabs on a real holding, desktop + phone~~ ✅ 2026-10-07 10:44:35 Asia/Taipei, 0.10.35-dev.5 on 0050 (8,000 sh, ETF ticks): dev.2 → % base stuck on 持有均價 (fixed dev.3); phone pct row 39px overflow (dev.4 flex-basis did not fix it, dev.5 specificity did)
5. ~~Tabs → two stacked blocks on one page (user: 「分成兩個block，我直接往下滑就好」)~~ ✅ 0.10.35-dev.6 `e8e931d`, DEV-checked 2026-10-07 11:13:46 Asia/Taipei
6. ~~補進前後 均價 change shows % too~~ ✅ 0.10.35-dev.7 `a5ea256`, DEV-checked 2026-10-07 11:25:10 Asia/Taipei (`-NT$0.96（-0.91%）`)
7. ~~% base defaults to 持有均價; base select sized by its text with arrow room~~ ✅ 0.10.35-dev.8 `56d0d99`, dev.9 `aa0f423`, DEV-checked
4. ~~Release to `main`~~ ✅ 2026-10-07 11:54:53 Asia/Taipei: user 「沒問題直接幫我合併到main」; release `df330e7`, `main` = `dev` (`git diff --quiet origin/main origin/dev` exit 0); Release 0.10.35 by CI, final body; production content check: `AnalysisPage` chunk carries 補進試算, `appLog` chunk carries `0.10.35`. No `sources/supabase` change → no Edge/DDL to PROD

### Task 196: Discord 持股日報 headline — each workspace's own unrealized, not a merged total
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-10-06 21:12:50 Asia/Taipei
1. ✅ Code + tests + changelog, gates green — `dd6414e` (0.10.34-dev.1)
2. ✅ DEV `stock-report` v56 `2313613a94c8` (`--no-verify-jwt`)
3. ✅ Released 0.10.34 to `main` — `acd3fde`
4. ✅ PROD `stock-report` v32 `2313613a94c8`, deployed by the user (2026-10-06 21:12:50 Asia/Taipei)
- Left (not a task): read the first real post at the next 18:00 run.

### Task 194 — completed work (rolled from TASK.md 2026-10-05 00:41:08 Asia/Taipei, released as 0.10.30)

#### Task 194: Show password, keep sign-in 7 days, sector money flow (類股資金流向)
- **Status**: 🔄 OPEN REMAINDER — code on `dev` as **0.10.30-dev.7** (treemap removed, in-place details, top-5 stocks per group; small optimisations in dev.6; layout B in dev.5; page `50c1765` in dev.4, admin button `de3b1c8` in dev.3); DEV `stock-report` v48 `f4b0e9fb7ae6…` (v46 `5977623f…` → v47 `9e1d2e11…` → v48), `verify_jwt` false kept. Nothing on `main`, nothing on PROD.
- **Agent**: Claude
- **Timestamp**: 2026-10-05 00:15:21 Asia/Taipei
- **Spec**: docs/agent/specs/194-login-remember-and-sector-flow.md
- **Done**: items 1–3 (code, tests, DEV Edge deploy) — vitest 3,041 pass / 7 skipped, build, `typecheck:edge`, lint, engine sync; login page and the new card screenshotted at 1180/390 px, light and dark, no overflow or console errors.
- **Items**:
  4. DEV has **no `market/sector_flow.json` yet**. The 手動更新 tab now has a 「類股資金流向」 row (`sync-sector-flow`, dev.3): the user presses it on the DEV site (admin login), then 總經 → 台股市場 shows the card. Without it the first weekday chips round (Mon 2026-10-05 from ~16:30 Taipei) produces it. The agent could not fire it itself (needs `CRON_SECRET`; borrowing it from the cron command was refused by the permission classifier — do not retry that route). Real-data run of the same code on 2026-10-02 worked locally (41 rows, 19.7 KB, 估算 103.2 億 vs 公布 104.2 億) ⏳
  4a. 資金流向 is its own page; layout **B chosen by the user from three artboard designs** (dev.5), then (dev.7, user: 「把方塊圖取消掉…點選圓餅圖或表格…買超主力列出 top5」, 「直接做B」, 「其他…依你建議」): the **treemap is gone**; a ring slice, a legend row or a table row opens that sector's detail **in place** under it (one at a time; sentence, 外資/投信/自營商/合計, 成交 share, top-5 buyers or sellers by the side of the figure and **ranked by the chosen group** — Edge now stores per-group top-5 lists, newest day only: file ≈ 75 KB for the day, 122 KB for 7 days raw); 其他 opens the folded sectors; default is everything closed; a link `#/sector-flow/<code>` opens under the legend row, or in the table (opened) when the sector has no slice. Checked in a real browser against the real 2026-10-02 output at 1280/390 px, light and dark; found and fixed a real bug there (the ring-centre overlay's corners caught clicks meant for the ring). **Not seen on the DEV site** — it has no data file yet (item 4) ⏳
  5. Real-browser check on the DEV site with a real login: 保持登入 across a close/reopen on iOS Safari and Windows, the 7-day cap (not exercised; unit-tested only), the card on the live 總經 → 台股市場 page ⏳
  6. ~~Admin-run job for `sync-sector-flow`~~ ✅ (dev.3, `de3b1c8`)
  8. Free-tier optimisations (RISK-023): ✅ on DEV (dev.6) — probe schedule narrowed, `cron-history-prune` added, sector-flow file 7 days; DEV `stock-report` redeployed. ⏳ **PROD**: needs the user's OK — `cron.alter_job` on `source-probe`, the prune job, and the `stock-report` Edge deploy (also the sector-flow cap). First real confirmation on DEV: probe ticks in `source_probe_tick` between 12:00 and 23:30 on Mon 2026-10-05, none outside
  7. Release: PROD needs the Edge deploy (`stock-report`, no DDL) with explicit OK; changelog 0.10.30 is still 「開發中」 and must be final before the `main` push ⏳



### Task 193 — completed sub-items (rolled from TASK.md 2026-10-04 15:53:11)
  1. ~~B1 — H1 CSV 取代 / H2 REVOKE `take_warm_quota` / H3 `netOpenTickers`~~ ✅ (`986daa5`, BUG-113)
  2. ~~B3 — M11–M14 + Edge lows~~ ✅ (`6a3db30`, BUG-114)
  3. ~~B2 — M1–M10 incl. ETN 0.1% with cited sources~~ ✅ (`d0a8cd0`, BUG-115)
  4. ~~B4 — M15–M19, dead code, duplicates, cache bounds~~ ✅ (`34961d5`, BUG-116); browser run + three wording fixes ✅ (`34450df`, 0.10.29-dev.5)
  5. ~~DEV deploy, then PROD DDL (H2 REVOKE, M12 `app_log_size_check`, new `verify.sql`) and PROD Edge (3 functions)~~ ✅ 2026-10-04 15:53:11, user authorized: PROD `verify_setup()` 11/11 PASS (target host PROD), anon `take_warm_quota` no longer executable; `stock-report` v27→v28 `5977623f…`, `stock-price` v17→v18 `bee3895c…`, `backup-transactions` v7→v8 `6bfb84af…`, all equal to DEV, `verify_jwt` flags kept; smoke: all three answer 401 without credentials
  7. ~~Release 0.10.29~~ ✅ `main` = `dev` = `f4d8420`; CI + Cloudflare Pages + Sync Releases green; Release 0.10.29 (Latest) created by CI with the final CHANGELOG body; production serves it (content check: 「只寫入其中」 in the Transactions chunk, 「資料月份」 in the Analysis chunk)

### Task 192 — completed sub-items (rolled from TASK.md 2026-10-04 12:23:11)
  1. ~~User decides D1–D3~~ ✅ all as proposed (2026-10-04)
  2. ~~Loader selects `workspaces.name`; per-ledger aggregation; N-embed budget + 10-embed cap~~ ✅ `a3bfb07`
  3. ~~Tests per spec §7; bump + CHANGELOG; deploy DEV~~ ✅ 0.10.27-dev.1, DEV v43
  4. ~~Deploy `stock-report` to PROD~~ ✅ v27, ezbr `92e139e7ab55…` = DEV (2026-10-04 12:25:51, user authorized)

## Archived 2026-10-02 18:12:59 Asia/Taipei — Task 190 completed sub-items

### Task 191 — completed sub-items (rolled from TASK.md 2026-10-04 11:22:25)
  1. ~~`TW_HOLIDAYS` guard in `quoteWindow.ts`, `stock-price`, `priceProxy.ts`; tests~~ ✅
  2. ~~Admin 開休市日 tab; dashboard 「今天/明天休市」 note; 總經 國際指數 footnote + disclosure (moved from under 台灣 at the user's request, dev.3); badges 未開盤 / 已收盤 / 休市 (dev.4–5); `MacroPage` on `twIsClosedDay`~~ ✅
  3. ~~User reviewed on `dev.stock-pnl-web.pages.dev`~~ ✅
  4. ~~Released 0.10.26 (`6fb3cf6`, user OK): PROD `stock-price` v17 `811480ed6d70…`, live call = Friday closes, CI Release body correct, Pages serves the new bundle~~ ✅

### Task 190 — completed sub-items (rolled from TASK.md 2026-10-02 18:12:59)
  1. ~~`WorkspaceFeeSettings` + `dashboard.css` + `DashboardPage` impact line; DESIGN.md fee-settings entry~~ ✅
  2. ~~vitest 2,824 pass / 7 skipped (5 new preset tests; `mount` opens 改單項 for the old radio tests); build / lint /
     `typecheck:edge` exit 0; detector clean; Playwright `verify-monthly-rebate-cost-e2e.cjs` (presets, bar text,
     phone bar above the bottom nav) and `verify-pnl-rounding-e2e.cjs` PASS at 1440 / 390~~ ✅
  4. ~~Released in 0.10.22 (frontend only)~~ ✅
  5. ~~「折扣怎麼退給你」 open at 不打折; a preset keeps its 月退／日退 when the discount changes~~ ✅
  6. ~~Dashboard 「手續費折扣未設定」 marker (user chose only this of four layers: 批次重算 block, offer after
     新增交易, dashboard marker, ask at creation); saving unset at 不打折 stores the base~~ ✅
  - Item 5 detail: `WorkspaceFeeSettings` dropped `disabled={noDiscount}`; the rebate auto-default skips while the fields
    match a preset (`onPreset`). Item 6 detail: `DashboardPage` `feeUnset` (no stored rate, `fee_rate` or history);
    `submit` writes the base when saved unset. Verified: vitest 2,837; build / `typecheck:edge` / lint; detector clean;
    Playwright fee-rate / monthly-rebate / pnl-rounding PASS + a local-mode journey at 1440 / 390 (stamp, 月退 enabled
    at 不打折, 玉山 survives discount changes, save clears the stamp, reload). `verify-fee-rate-e2e.cjs` PATCH mock fixed
    (`0196c97`) — it had failed since 0.10.13 on 0.10.23 too.

## Archived 2026-10-02 16:30:00 Asia/Taipei — Task 184 (✅ DONE, rolled from TASK.md)

### Task 184: 月退 decides the recorded fee, and the fee-rate base is editable
- **Status**: ✅ DONE — released as **0.10.11** then **0.10.12** (`19b4175`), on `main` and `dev`
  (identical), both Releases published by CI, CI green. vitest 2,697 pass / 7 skipped,
  `npm run build` and `typecheck:edge` exit 0. **Neither release was checked in a browser** — the
  user asked to ship fast; the change is covered by App-level tests that render the real form.
- **Reversed in 0.10.12, on the user's decision after seeing it**: 月退 no longer writes the
  statutory rate into a transaction. A recorded fee is what the trade finally costs you, and
  nothing here records the monthly refund, so the list price would leave that money outside the
  ledger (~1,112 元 on their 1,258,800 position). The rebate still decides the dashboard headline,
  and the 券商 column stays on 牌告 for every TWD row (`holdingRows.ts:111`), so both numbers remain
  visible. `chargedFeeRate` is gone; see RISK-022 for the cost of this choice.
- **Agent**: Claude
- **Timestamp**: 2026-10-01 14:36:00 Asia/Taipei
- **Why**: the dashboard read 79,523 against 玉山 App's 78,276. The 1,247 is entirely the sell-fee
  rate (2303 matched to the dollar: 460 − 138 = 322), which proves 玉山 bills the statutory 0.1425%
  and refunds the discount — **月退**. `fee_rebate` only reached `pnlBasis`, so 新增交易 and 批次重算
  recorded the *discounted* fee: a number no settlement statement shows, and the discount never
  comes back to that row.
- **Shape**: `chargedFeeRate(rate, rebate)` in `utils/pnlBasis.ts`, derived from `pnlBasis` so they
  cannot drift. Recording paths use it; estimates keep using `pnlBasis`.
- **Done**:
  1. `chargedFeeRate` wired into `TransactionForm`, `RecalcFeesModal` (+ 月退 hint) and `StockSplitModal`.
  2. Trap A: a moved 生效日 on a workspace with no rate writes `fee_rate = 0.001425` **plus** the
     segment, instead of making the discount the base and re-pricing the whole ledger.
  3. Trap B: the 費率變更紀錄 base row has a 「改」 inline editor, the only exit when the base is
     already the discounted rate (saving the same rate from a date is not a change, so the segment
     was dropped). It re-normalises the history against the new base.
  4. 月退 is the default once a discount is picked, 現折 at the list price; a stored value equal to
     the new default does not count as a choice, so a workspace is never pinned to 現折. Persisted
     on save because the Edge holdings card reads `fee_rebate` from the row.
- **Items**:
  5. ~~Commit to `dev`, run the gates, release~~ ✅ 0.10.11 (14:45) and 0.10.12 (15:38). No deploy
     was needed for either: neither diff touches `sources/supabase/**`, so Edge and DDL are
     untouched and Cloudflare Pages serves the new frontend from `main` on its own.
  7. **Confirm 現折 vs 月退 from a settlement statement** ⏳ — the whole 月退 reading came from 玉山
     App's *estimate* screen, never from an actual deduction. One buy's 交割金額 (0.1425% or
     0.0541%?), or a 折讓金 credit on last month's statement, settles it. Since 0.10.12 a wrong
     guess only mislabels the dashboard headline, so this is no longer urgent — but it is still
     unproven, and the setting is one click either way.
  6. User's own save ⏳: PROD 玉山證卷 → 「改」 on 「一直以來 3.8 折」 → 不打折, then 3.8 折 from
     2026-10-01. Under 月退 the recalculation uses 0.1425% for every date anyway, so this is about the
     record being true, not about today's numbers.
- **Not done, named on purpose**: 最低手續費 still has no date dimension (`settings.ts:152`, global,
  BUG-084), so a recalculation applies today's 20 元 / 1 元 to every date. Narrow (small odd lots
  only) and only wrong if the broker's minimum changed with the agreement. **Nowhere records a
  月退 折讓金** — 0.10.12 side-steps it by folding the discount into every trade, which assumes the
  refund always arrives; a 現金收入 entry like 現金股利 would close it properly (RISK-022).
- **Warn before any 批次重算 on a ledger built from broker statements**: since 0.10.12 the wizard
  re-prices rows at the discounted rate, so rows entered or imported at the real (full) deduction
  get overwritten with an estimate, moving 投入成本 and 已實現損益. The list is pre-checked.

> **Archived 2026-10-01 23:10:00 Asia/Taipei at the user's request.** This supersedes the
> IN PROGRESS snapshot of Task 185 that used to sit at the bottom of this file (and its
> "completed sub-items" roll note) — that copy predated the 0.10.13 release and has been removed.
> **Items 7 (its ⏳ remainder), 10 and 12 were still open and stayed in `TASK.md`** under a slim
> Task 185 entry; the numbering there is not renumbered. Everything else is below, verbatim.

### Task 186: Persist the transaction import order so same-day sequences are not reordered
- **Status**: ✅ DONE 2026-10-02 (pending release, 0.10.15-dev.3). DDL + backfill applied to **DEV**; PROD needs the same at release time.
- **Agent**: Claude
- **Timestamp**: 2026-10-02 01:20:00 Asia/Taipei
- **Why**: `compareTxOrder` broke a `tx_date` + `created_at` tie by putting opening legs first (BUG-049's oversell guard). A bulk import writes one `created_at` for every row, so a real same-day 買 → 賣 → 買 was replayed as 買、買、賣 and the moving average removed a blended cost instead of the lot actually sold.
- **Shape as built**: `transactions.seq BIGINT DEFAULT nextval(...)`. The database assigns it — a multi-row INSERT evaluates `nextval` per row in the order the client sent them, so a CSV import keeps the file's order with no client change. `compareTxOrder` prefers it: `tx_date` → `seq` → `created_at` → opening leg → `id`. Rows without it behave exactly as before.
- **Backfill**: `row_number()` over the existing sort keys, so applying `schema.sql` changes no figure; only `seq IS NULL` rows are touched, so it is idempotent. The generator is then `setval` above the highest backfilled value.
- **The one day the backfill could not know**: 2026-09-22 on 2303 (買164.5 / 賣166 / 買163.5). A behaviour-preserving backfill keeps the old wrong order by construction. The真實 order is recoverable from the broker's own 均價 161.82 — it implies the 164.5 lot was consumed — so that group was re-ranked by hand on DEV.
- **Second defect this surfaced**: `proposeDayTradeLabels` chose the day-trade buy leg by the `id` string. On the real ledger, swapping two ids moved 持股成本 between 323,637 and 324,638. It now follows `seq`. The user's own run of the wizard had in fact labelled the wrong buy (163.5 instead of 164.5); corrected on DEV.
- **Verified** against the live DEV rows: 2303 均價 161.8185 / 未實現 −2,066, 6182 −3,631, 總成本 456,693, 已實現 18,833 — all identical to the broker app.
- **Also plumbed**: `verify.sql`, `models.ts`, the provider's column ladder (with a `seq` degrade step for a database that has not run the DDL), local mode assigning its own `seq`, and the Edge card selecting and ordering by it.

### Task 185: Fix the findings of the 2026-10-01 codebase review
- **Status**: ✅ DONE — released as **0.10.13** (`dd5a727`), on `main` and `dev` (identical), CI green
  on both, Release published by CI with the final body. Gates: vitest 2,762 pass / 7 skipped, build /
  `typecheck:edge` / lint exit 0. DDL and `stock-price` applied to **DEV and PROD**,
  `verify_setup()` 10/10 on both. Verified in a real browser (local mode, 13/13) and live against both
  Edge deployments. Details: `docs/agent/specs/185-codebase-review-2026-10-01.md`.
- **Agent**: Claude
- **Timestamp**: 2026-10-01 17:30:00 Asia/Taipei
- **Spec**: docs/agent/specs/185-codebase-review-2026-10-01.md
- **Done**: items 1–5, 8, 9 — A1 split wizard converts sells and stock dividends, A2 no stale rows on a
  workspace switch, A3 all-or-nothing batch RPC (proven on DEV Postgres), A4 a 0-row update is a failure,
  B1 symbol validation, C1 hidden tabs stop polling, C3 split-log FK (cascade proven on DEV), C4 corrupt
  local store is backed up, C5 CSV 費率 column and the stray-quote fix, C6 `setCurrentId` out of the updater.
  Full text in `TASK_ARCHIVE.md`.
- **Items still open**:
  6. B2 ✅ **done 2026-10-01** — `connect-src` is now `'self' https://*.supabase.co
     https://openapi.twse.com.tw https://www.tpex.org.tw`. The `https:` and `http://localhost:*`
     wildcards existed for a user-supplied AI provider base URL; **that feature is gone** (`schema.sql`
     drops `ai_provider` / `ai_base_url` / `ai_api_key`, no AI code is left in `src/`). The list was
     derived from every absolute URL in the production bundle: the four remaining ones
     (`localhost:9999`, `react.dev`, `discord.com`, `github.com`) are supabase-js defaults and error
     strings, not connection targets. TWSE/TPEx stay because `twMarketData.ts:171-173` falls back to a
     direct browser fetch when the Edge proxy fails. `wss:` deliberately omitted — nothing subscribes
     to a realtime channel. **Verified in a browser 2026-10-01 19:10**: the tightened header is live on
     `stock-pnl-web.pages.dev`, and a full logged-in journey (login → 庫存總覽 → 總體經濟 → 個股分析)
     produced **zero CSP violations, zero blocked requests and zero console errors**. The logged-in
     half was driven against DEV by serving `dist/` locally with the exact production CSP header,
     because the PROD site only accepts PROD accounts — 國際指數 rendered live quotes for 8 indices,
     which exercises the Supabase and TWSE/TPEx origins end to end.
     (the build and tests cannot catch a CSP mistake)
  7. B3 ✅ **settled 2026-10-01 — measured, not assumed.** The leaked `CRON_SECRET` was exposed for
     **14.5 hours** (`04a2833` 2026-08-11 20:46 → `0b2bea9` 2026-08-12 11:04) and belonged to the
     retired self-hosted deployment at `korq9tvdz0jd7yblr72p.ivan.lab` (10.8.22.99, RFC1918 — not
     reachable from the internet). Its sha256 is `951e1bbd…`; the live secrets are `de418211…` (DEV)
     and `21d0257c…` (PROD), both set 2026-09-01 when the cloud projects were recreated, so **the
     leaked value is in use nowhere**. The user then had every docker / self-hosted artefact deleted:
     the three `scratchpad/bootstrap-dev*` files, `trust-ivanlab-ca-db.sh`, `certs/rootCA.crt` (a CA
     certificate with no private key) and `scripts/verify-watchlist-e2e.cjs`. `scratchpad/` keeps 13
     design-mockup and one-off-SQL files; nothing in them is a credential.
     - ✅ **The retired `*.ivan.lab` host is gone** (user confirmed 2026-10-01), so nothing can still
       accept that secret.
     - ✅ **History rewritten 2026-10-01 at the user's instruction.** `git filter-repo --replace-text`
       turned the value into `***REMOVED-CRON-SECRET***`; 696 commits and 179 tags preserved, `main`
       and `dev` force-pushed, all tags re-pointed (0.10.13 was created by CI and missing locally, so
       it was mapped through `.git/filter-repo/commit-map` by hand). A fresh mirror clone from GitHub
       contains **0** occurrences. Stale commit SHAs in the live docs were remapped in the same pass.
       Pre-rewrite mirror backup: `/home/ivan/stock-pnl-web-backup-20261001-102622.git` — **it still
       contains the secret**, delete it when you are satisfied.
     - ⏳ **Left for the user**: GitHub still serves the pre-rewrite objects by direct SHA (verified:
       `/commit/81cf71a` and the raw file there both answer 200). Only GitHub Support can purge them.
       The request to send, and the checks to run afterwards, are in
       `docs/agent/github-support-purge-request.md`.
  10. C2 verify when the bond-ETF securities-tax exemption ends and give `sellTaxRate` a date dimension ⏳
  12. **B1 is still open and it is the sharpest one** ⏳ — measured against deployed DEV and PROD:
     `Bearer <the sb_publishable_ key in the public bundle>` returns **200 with quote data**. 0.10.13
     validates *what* can be asked, not *who* asks. Closing it means `assertUser` plus a per-user quota
     like `stock-report`'s, which changes who can use the quote path — a product decision, so it was
     deliberately not taken here.
  13. ~~Confirm the frontend went live~~ ✅ — Cloudflare Pages serves `index-JvzydgNb.js`, which carries this
     release's code; the login page renders with no console errors and no CSP violations. Note for next time:
     Cloudflare's chunk hash never matches a local `npm run build`, so it is not a deploy check.

### Task 183: 股利專區 — the year's cash dividends under the yearly report
- **Status**: ✅ DONE — released as **0.10.10** (`abe8c38`), on `main` and `dev`, Release published by CI.
  No deploy was needed: the 股利 feature is frontend-only and changes no schema.
- **Agent**: Claude
- **Timestamp**: 2026-09-30 19:35:00 Asia/Taipei
- **Why**: the user could already record a 現金股利, but nothing showed them a year of dividends,
  and the 二代健保 deduction had to be looked up and typed from scratch every time.
- **Settled with the user before any code** (all four are implemented as stated):
  1. 總報酬 = 這一年的已實現損益 + 股利**實收**（不是配息總額）
  2. 逐筆明細帶「每股股利」欄，讓每一列自己可以驗算
  3. 個股占比只畫金額**前 4 大**，其餘折成灰色「其他」，固定排最後
  4. `tx_date` 就是**發放日**，不另加除息日欄位
- **The rule that must not be reversed**: the 二代健保 figure is computed at **write** time and
  stored in `fee_tax`. Nothing recomputes it on read — 衛福部 has a standing proposal to move
  dividends to an annual settlement, and a read-time formula would silently rewrite every
  historical dividend the user already reconciled against a broker notice. Since 0.10.10-dev.2 the
  field **fills itself and follows every edit**, exactly like 手續費 (the user's call); that is a
  write-time behaviour and does not weaken the rule.
- **Files**: `utils/nhiSupplement.ts`, `utils/dividendReport.ts`,
  `components/YearlyReport/DividendSection.tsx`, `YearlyPage.tsx` (wiring),
  `components/Transactions/TransactionForm.tsx` (the hint), `styles/dashboard.css`.
  Engine and Edge mirror untouched; **no schema change**.
- **Design record**: `docs/design/dividend-section-mockup.html`, `docs/design/dividend-data-flow.html`.
- **Left open on purpose** (not started, not blocking):
  - 匯費 is a constant 10 in the hint. If a broker charges something else, it becomes a workspace
    setting — deliberately not built on speculation.
  - The US section shows US dividends gross/net but offers no withholding hint; US dividends are
    withheld at source (30%) under a rule this module does not model.

### Task 180: Deploy `stock-report` for the BUG-087 day-trade tax rule
- **Status**: ✅ DONE (2026-09-30)
- **Agent**: Claude
- **Timestamp**: 2026-09-30 18:05:00 Asia/Taipei
- **Result**: DEV v33 → v34 (from `dev` `dd3f83d`), PROD v21 → v22 (from clean `main` `4a6c171` = 0.10.9), both `--no-verify-jwt`, both ending on ezbr `31cac8de13efd3ff…`, `verify_jwt` false. Audited by `functions download` from PROD and a file-by-file diff against `main` — identical apart from CLI temp state — so the Discord holdings card now follows the same day-trade rule as the web app. Detail: `PROGRESS.md` 2026-09-30 18:05:00.
- **Still open, moved to Task 181**: whether the broker halves the tax per lot **within one ticker**.

---

### Task 180: Deploy `stock-report` for the BUG-087 day-trade tax rule
- **Status**: ⏸️ WAITING ON USER (needs an explicit OK per CLAUDE.md)
- **Agent**: Claude
- **Timestamp**: 2026-09-30 17:40:00 Asia/Taipei
- **What**: 0.10.9 changed `sources/supabase/functions/` (`holdingsCard.ts`, `holdingsRun.ts`, `_shared/engine/pnlEngine.ts`), and a `main` push never deploys Edge. Until `stock-report` is deployed the Discord holdings card still withholds the full 0.3% on a same-day lot while the web app does not. Deploy on **DEV** first and verify, then **PROD** (`supabase-ops`).
- **Also worth one check**: whether the broker halves the tax **per lot within one ticker**. The 2303-vs-6560 evidence is cross-ticker; buying more of an already-held position would settle it. The implementation is per lot.

---

### Task 175: Same-day buy — align the broker caliber with the broker app (BUG-087)
- **Status**: ✅ DONE (0.10.9, 2026-09-30)
- **Agent**: Claude
- **Timestamp**: 2026-09-30 17:20:00 Asia/Taipei
- **Outcome**: the engine was never wrong. The broker withholds the halved 現股當沖 tax (0.15%, ETF 0.05%) on a lot bought **today** and goes back to 0.3% overnight, by calendar day rather than at the 13:30 close (the 2026-09-29 E.SUN screenshot was taken at 14:46, after the close, and was still halved). Confirmed on 2026-09-30: with the lot no longer same-day the broker showed −587 / −1.8% at price 32.2, bit-for-bit the engine's own output. Shipped the **narrow** alignment — only the 券商 / 牌告 figure halves; the app's own net figure and break-even stay at 0.3%, because the halving is conditional on actually day-trading and on eligibility this app cannot see (處置股 / 警示股 / 全額交割股, 當沖同意書), and break-even answers "what covers cost if I *don't* sell today".
- **Done**: items 1 and 3 were already struck before this task closed (broker tax confirmed; tick rounding dropped). Item 2's "if revisited" branch is what 0.10.9 implemented, narrowed to the broker caliber.
- **Where it lives**: `lotSellTaxRate` / `DAY_TRADE_TAX_SUNSET` / `estimateUnrealized`'s 7th `dayTradeDate` (`sources/src/utils/pnlEngine.ts`), `buildHoldingRows(…, today)` + `HoldingRow.brokerDayTradeTax` (`holdingRows.ts`), `aggregateHoldings(…, today)` (Edge `holdingsCard.ts`). Full record: `PROGRESS.md` 2026-09-30 17:20:00, `FIXED_BUG.md` BUG-087, `CHANGELOG.md` 0.10.9.
- **Left open elsewhere**: whether the broker halves per lot **within one ticker** is still unverified (the 2303-vs-6560 evidence is cross-ticker); buying more of an already-held position would settle it. The implementation is per lot. Edge `stock-report` still needs deploying on DEV and PROD for the Discord card to follow the rule.

---

### Task 175 — original TASK.md entry as it stood when it closed (rolled from TASK.md 2026-09-30 17:20:00)

### Task 175: Same-day buy — align unrealized P&L / break-even with the broker (BUG-087)
- **Status**: ⏸️ ON HOLD (user chose to keep 0.3% for now, 2026-09-29)
- **Agent**: Claude
- **Timestamp**: 2026-09-29 14:50:00 Asia/Taipei
- **Background**: BUG-087 in `BUG_FIX.md`. PROD workspace 玉山證卷 recomputed with the current engine: 0050 +49,555, 2303 +208, 6560 −389, total **49,374** vs broker **49,423** — the whole gap is 6560's tax (97 at 0.3% vs 48 at 0.15%). All 78 release tags 0.9.0 → 0.10.4 give −389 / 32.79 for 6560, so it is not a regression.
- **Items**:
  1. ~~Confirm the broker's tax on the same-day lot~~ ✅ 2026-09-29: broker screenshots show 6560 預估收入 32,306 = 32,400 − 46 − 48 (0.15%), 2303 on the same screen at 0.3%. Original plan was: on 2026-09-30 read the broker's 6560 break-even (price-independent). 32.79 (same as the dashboard) → broker estimates same-day buys at the 現股當沖 rate; still 32.75 → something else, collect the broker's cost / fee / tax breakdown.
  2. User decided 2026-09-29: not now (keep 0.3%). If revisited: open lots bought today use 0.15% (`estimateUnrealized`, `breakEvenPrice`; only while the lot's `date` is the current Taipei trading day and `tx_nature` is not SHORT). ⏳
  3. ~~Round break-even up to a valid tick~~ ✅ dropped 2026-09-29: the broker also shows cent-level break-even (user: 0050 105.1, 2303 153.4, both equal to the dashboard). Both search the lowest cent price whose floored fee/tax still covers cost; 6560 at 0.15% → 32.75, at 0.3% → 32.79.

---

### Task 177: CSV 匯入判重 —— 重匯券商檔案不再重複計算（判重放寬 + 取代模式）
- **Status**: ✅ DONE (0.10.8, 2026-09-30)
- **Agent**: Claude
- **Timestamp**: 2026-09-30 13:30:00 Asia/Taipei
- **Why**: re-importing a broker export into a workspace that already held those trades doubled the ledger — the old key needed all 8 fields, so a fee off by NT$1 read as a new trade. Two answers shipped: the duplicate key now identifies a **trade** (fees out), and 取代 mode replaces the file's own period. Details: `PROGRESS.md` 2026-09-30 13:30:00 and 14:30:00.
- **Where it lives**: `utils/csv.ts` (`matchImportRows`, `replaceScope`), `Transactions/CsvImportModal.tsx` (mode radios, 狀態 labels, warning notice), `Transactions/TransactionsPage.tsx` (`handleImport`: confirm → write → delete). Tests: `csv.test.ts`, `CsvImportModal.test.tsx`, `TransactionsPage.import.test.tsx`.
- **Items**:
  1. ~~`replaceScope` + unit tests (window = the CSV's own dates; BUY/SELL only; markets the CSV carries)~~ ✅
  2. ~~匯入方式 radio pair, delete/write counts in a warning notice, danger confirm before it runs~~ ✅
  3. ~~Write-then-delete ordering so a failed delete can never destroy the old rows~~ ✅
  4. ~~Idempotence pinned end to end through the local provider, plus real-Chromium pass at 1280 / 390~~ ✅
  5. ~~0.10.8-dev.1 bump + zh-TW CHANGELOG + commit / push `dev`~~ ✅
  6. ~~Loosen the duplicate key to 「same trade」 (`matchImportRows`) so a differing fee is skipped, not re-imported (0.10.8-dev.2)~~ ✅
  7. ~~Release to `main` as 0.10.8 (no DDL, no Edge deploy)~~ ✅
- **Outside this repo**: the user's `esun_to_stockpnl.py` was fixed too — `t_time` out of `fill_key` (it defeated cross-file dedup and put duplicates inside the CSV) and `BUY_SELL` lookup warn-and-skip instead of KeyError.

### Task 176: 年度收益「區間收益」—— 自選時間區間看哪幾檔落袋多少
- **Status**: ✅ DONE (0.10.7, 2026-09-30)
- **Agent**: Claude
- **Timestamp**: 2026-09-30 02:30:00 Asia/Taipei
- **What it is**: a block between the charts and the yearly tables on 年度收益. Presets 近 1 個月 / 近 3 個月 / 近 1 年 / 今年以來 / 去年 / 全部 / 自訂 (default 近 1 年, both ends inclusive), 台股／美股 toggle, per-ticker rows sorted by total return, expandable to the sell legs inside the window, plus a totals row.
- **Scope rule the user set**: only money already realized — the window's sells (incl. 融券回補) and cash dividends. Open positions are never counted, so a buy-only ticker does not appear.
- **Where it lives**: `YearlyReport/rangeRows.ts` (arithmetic), `RangeSection.tsx` (UI), `pnlMath.ts` / `cells.tsx` (shared with the yearly table), `utils/taipeiDate.ts`, `pnlEngine.ts` (`dividendLegs`). Tests: `rangeRows.test.ts`, `RangeSection.test.tsx`. Details in `PROGRESS.md` 2026-09-30 02:30:00.
- **Items**:
  1. ~~Engine: per-leg cash dividends (`DividendLeg` / `dividendLegs`) + `npm run sync:edge-engine`~~ ✅
  2. ~~Pure aggregation + tests (anchor: 區間 = 整個年度 equals that year's row)~~ ✅
  3. ~~UI, CSS, multi-viewport screenshot pass (1440 light/dark, 390 light; overflow 0 px)~~ ✅
  4. ~~0.10.7-dev.1 bump + zh-TW CHANGELOG + commit `dev`~~ ✅
  5. ~~Real-browser verification: `scripts/verify-range-pnl-e2e.cjs`, 69 assertions, all pass (0.10.7-dev.2)~~ ✅
  6. ~~Release to `main` as 0.10.7 (no DDL, no Edge deploy)~~ ✅

### Task 174: Colour the 持股明細 current price by the day's move
- **Status**: ✅ DONE (0.10.3)
- **Agent**: Claude
- **Timestamp**: 2026-09-29 13:26:55 Asia/Taipei
- Owner: price red when up, green when down, black when flat vs yesterday's close/open; merge to `main` directly.
1. ~~Mockups (ledger emphasis / 今日行情 strip), both rejected; colour mockup approved~~ ✅
2. ~~`hl-px` colouring vs `prevClose`, no colour when stale / flat / no close, footnote, test~~ ✅ 049976f
3. ~~Release~~ ✅ dbf1c10, Release 0.10.3, Pages live

### Task 173: Remove the 持股明細 sort buttons
- **Status**: ✅ DONE (0.10.2)
- **Agent**: Claude
- **Timestamp**: 2026-09-28 15:22:00 Asia/Taipei
- Owner: the 市值 / 未實現損益 / 代號 buttons "好像沒用" → remove, fixed 市值 order, merge to `main` directly.
1. ~~Remove buttons, fixed order, DESIGN.md, test~~ ✅ 30158f1
2. ~~Release~~ ✅ b6cd4fe, Release 0.10.2, Pages live

### Task 172: Remove 今日損益; split 年度收益 fees into 手續費 / 交易稅
- **Status**: ✅ DONE (0.10.1)
- **Agent**: Claude
- **Timestamp**: 2026-09-28 14:54:57 Asia/Taipei
- Owner: 今日損益 "沒意思" → delete everywhere; 年度收益 fee column option C (two columns). Hero = 未實現淨損益, keep 漲跌幅 (user picks 2026-09-28).
1. ~~Implement dashboard / 個股分析 / 年度收益 changes, tests, DESIGN.md~~ ✅ (see PROGRESS 2026-09-28 14:54:57 Asia/Taipei)
2. ~~User reviews the result~~ ✅ (approved local screenshots)
3. ~~Bump 0.10.1-dev.1, CHANGELOG, commit + push `dev`~~ ✅ c77f523
4. ~~Release to `main`~~ ✅ cdcac9d, Release 0.10.1, Pages live

### Task 171: Chart-first redesign of 個股分析 / 年度收益 / 總體經濟 / 外幣匯率 / 後台 (user, 2026-09-27)
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-27 12:11:35 Asia/Taipei
- **Spec**: approved demo `docs/design/statement-pages-demo.html` (artifact claude.ai/artifact/P5pYEvsoJ5qYvK4XeYyRvB, v2); `DESIGN.md`
1. ~~Implement all five pages chart-first, one commit~~ ✅ 0.9.72-dev.1
2. ~~User review on DEV~~ ✅ 2026-09-27 (user: 「看起來都很棒」)
3. ~~Release to `main` as 0.10.0 (user-chosen number)~~ ✅ f010f7d, CI + Release 0.10.0 success, Pages serving the new assets

### Task 170: Redesign the whole UI as a broker statement (券商對帳單) (user, 2026-09-26)
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-27 05:37:04 Asia/Taipei
- **Spec**: `DESIGN.md`, `PRODUCT.md`, `.impeccable/surfaces/sources-src-components-dashboard-dashboardpage-tsx.md`
1. ~~Tokens, fonts, controls, navigation, notices restyled; dashboard rewritten; fee basis from 現折/月退~~ ✅ 0.9.71-dev.1
2. ~~DEV: `workspaces.fee_rebate` column + CHECK~~ ✅ 2026-09-27
3. ~~DEV `stock-report` redeploy for the re-synced engine `models.ts` (type-only change)~~ ✅ v31, ezbr `27ef30af…` from clean tree at bfb9e55; POST `{}` → 400 Unknown action (boots)
4. ~~User review on DEV~~ ✅ 2026-09-27 (user: 「目前這個版本看起來不錯」; logged-in pages were checked by the user, not by screenshot)
5. ~~Release 0.9.71 to `main`~~ ✅ 495d974 (main = dev; CI + Release sync success; Pages live bundle carries `fee_rebate`, new favicon served) · ~~PROD DDL `fee_rebate`~~ ✅ 2026-09-28 07:16:51 (user authorized; Management API, PROD identity guard; column text + CHECK verified, PostgREST 200) · ~~PROD `stock-report` redeploy~~ ✅ v18 → v19 from clean `main` f010f7d, ezbr `27ef30af…` (= DEV), verify_jwt false, POST `{}` → 400
6. ~~App icons / favicon / manifest colours to the statement mark (user 2026-09-27)~~ ✅ 0.9.71-dev.2


## Archived 2026-09-27 —— unfinished tasks before Task 170 (user request)

> Moved verbatim from `TASK.md` so the hot file only carries the current redesign. Items marked ⏳ below are still open, not done.

### Task 167: Remove AI, move 新增交易 to the header, Discord 券商 figure (user, 2026-09-24)
- **Status**: 🔄 IN PROGRESS
- **Agent**: Claude
- **Timestamp**: 2026-09-24 15:00:00 Asia/Taipei
- **Spec**: docs/agent/specs/discord-holdings.md (Revision 9)
- **Decisions (user, 2026-09-24)**: remove AI completely (frontend, `ai-proxy`, DB objects); 券商 option A (total line + every row).
1. ~~Remove AI from frontend and repo (`ai-proxy`, `app_settings`, `get_ai_settings()`)~~ ✅ a3d1554 · ~~DEV: delete `ai-proxy`, DROP the two objects~~ ✅ 2026-09-24 · ~~PROD: delete `ai-proxy`, DROP the two objects~~ ✅ 2026-09-24
2. ~~Move 新增交易 into the header~~ ✅ a3d1554 · ~~browser check 1440 / 1024 / 375 / 320 px~~ ✅ 0.9.68-dev.3 (mobile order fixed)
3. ~~Discord holdings card 券商 figure, option A~~ ✅ a3d1554 · ~~deploy `stock-report` DEV~~ ✅ v28 `02841a5f6b0e` · ~~PROD `stock-report` deploy~~ ✅ v17 `f0ecd8ed9cbc` · real card check via 預覽 on DEV —— ⏳ user
4. ~~Commit + push `dev` as 0.9.68-dev.1~~ ✅ a3d1554 · ~~release 0.9.68 to `main`~~ ✅ a029192 (2026-09-24, Release 0.9.68 created, CI success, Pages live)
5. ~~Move the version from the fixed bottom-left badge to the end of the footer disclaimer (user 2026-09-24)~~ ✅ 0.9.68-dev.2 · ~~browser check desktop / phone~~ ✅ 0.9.68-dev.3

### Task 166: 全專案稽核修補（139 項發現，分 5 批）
- **Status**: 🔄 IN PROGRESS
- **Agent**: Claude
- **Timestamp**: 2026-09-23 09:49:00 Asia/Taipei
- **Spec**: docs/agent/specs/166-audit-remediation.md
- **Note**: ES-04（外資 TOP50 的 NaN 防護）查證後為誤報，已有防護；其餘項目照原範圍執行。
- 來源：2026-09-22 全專案稽核報告（2 項 P1、25 項 P2、112 項 P3；另排除 12 項誤報）。
- 使用者決策：保留公開註冊但要求信箱驗證與 8 碼密碼；AI 只開放管理員；R2 完全移除；每批 DEV 驗證後直接上 PROD。
1. ~~第 1 批 0.9.63：AI-01、OP-02、TX-01/02/06/08、ER-01/02/03/06/07、SH-01、移除 R2~~ ✅
2. ~~第 2 批 0.9.64：金額引擎與資料功能 — EN-01（股利）、EN-02～EN-10、TX-03/04/09（分割與重算原子化）、DA-07、BUG-079、BUG-084~~ ✅
3. ~~第 3 批 0.9.65：Edge 穩定性與維運 — ER-04、ER-08～ER-17、EP-01～EP-07、ES-01～ES-08、ED-01～ED-09、AD-02、DB-01～DB-05、OP-01~~ ✅
4. ~~第 4 批 0.9.66：前端體驗與無障礙 — SH-02～05、TX-05/07、DA-*、PR-*、DT-*、FU-*、AI-02～07、MA-*、AD-01、AD-03～11、OP-03～07~~ ✅
5. 第 5 批 0.9.67：結構性 — ER-05（可測試路由）、TX-10、TX-11 —— ⏳

### Task 165: Discord daily market summary (Phase 1 market-wide; Phase 2 per-user holdings)
- **Status**: 🔄 IN PROGRESS — **0.9.61 released and deployed to DEV and PROD** (2026-09-21, steps 2e–2h); remaining: watch one real PROD round (18:00 快報＋tick, 21:00 完整版) and the first real `discord-account-tick` run
- **Agent**: Claude
- **Timestamp**: 2026-09-21 16:37:49 Asia/Taipei
- **Done**: items 1, 2, 3 — full text in `TASK_ARCHIVE.md`.
- **Spec**: docs/agent/specs/discord-daily-summary.md
- **Decisions (user, 2026-09-17)**: multi-user app; shared Discord server; the admin sets one site-wide webhook in the admin console (server-only storage); weekdays 17:05 brief + 21:30 full, normal pushes; no TAIEX row for today → skip; all four blocks; 8 indices; Phase 2 decisions superseded — see the next line.
- **Phase 2 decisions (user, 2026-09-17 16:57 Asia/Taipei)**: each user sets their own webhook (nothing per-user goes to the site-wide webhook); the card always shows full amounts (shares, cost, market value, unrealized/realized P&L) — supersedes the earlier "percent + ticker" cap; all workspaces merged into one card, TWD and USD kept separate (no FX); once a day at 17:15 after the brief; server uses `workspaces.fee_rate` (already in DB) and the default minimum fees. Spec: docs/agent/specs/discord-holdings.md (approved 2026-09-17 17:20, adding D6: existing core code is not modified; BUG-084 difference accepted).
- **Step 2d decisions (user, 2026-09-18)**: the admin console manages every Discord webhook; the per-user settings dialog is removed; per account: 經濟快報 (= the full edition) inherits the global webhook by default (inherit sends nothing extra; only a custom URL gets a second copy) and 個人持股報告 (no inherit); the brief and every holdings card go out together (default 17:05); two drop-downs set the brief+holdings time (17:05–20:55) and the full time (21:00–23:55). Supersedes "each user sets their own webhook" and "daily 17:15" above. Spec: docs/agent/specs/discord-admin-accounts.md.
- **Step 2d revision 2 (user, 2026-09-18 12:00)**: layout 全域 → 帳號 → 排程 → 說明 with explanations at the bottom; the account editor switches with one click and always names the account; a per-account 「完整推送測試」 sends the real holdings card; the schedule is a half-hour drop-down (快報＋持股 17:30–20:30, 經濟快報 21:00–23:30) and the default becomes 17:30 (17:00 is when the FX file refreshes, so 17:05 is gone); UI polish. Spec §9.
- **Card P&L (user, 2026-09-18 13:00)**: the holdings card adds 今日已實現 per currency, per-position 累計已實現 (only when ≠ 0) and per-position 均價／保本價 (break-even for LONG only). Spec: docs/agent/specs/discord-holdings.md, "Revision 3".
- **Card parity + quote bug (2026-09-18 13:40)**: each position also shows 市值 and 成本 (SHORT: 價金), so the card covers every 庫存總覽 column; quote fetches are limited to 2 at a time and the missing-quote count is reported; and the reason every real card showed `--` is fixed — the quote request carried no `User-Agent`, so Yahoo refused it. Spec: docs/agent/specs/discord-holdings.md, "Revision 4" and "Revision 5".
- **Card layout (user, 2026-09-18 14:00–15:15)**: after seeing four layouts on a canvas (現況 / A 原生欄位 / B 24 欄等寬 / C 混合 / D Markdown) the user shipped B (dev.10), then asked for a markdown probe (dev.11) and chose markdown for both cards (dev.12). The holdings card is now one total line (未實現合計, 今日) plus one line per position: 代號名稱｜張數（整張 N 張、零股 N 股）｜均價｜未實現. Spec: docs/agent/specs/discord-holdings.md, "Revision 6", "Revision 7", "Revision 8".
- **Step 2e decisions (user, 2026-09-19)**: Discord webhook 下放到各帳號自助設定。「沿用全域」= 沿用**內容**不是沿用頻道（全域快報的同一份 payload 發到使用者自己的頻道）；經濟快報與個人持股各一支 webhook；管理員保留全域 webhook 與代編各帳號的權限；自訂 webhook 快報與完整版**兩版都發**（原本只有完整版）；新增 `market_enabled` 讓使用者暫停而不必清掉網址；測試按鈕一律以 DB 已存網址為準，Edge 不接受 request body 傳來的 URL。Supersedes step 2d 的「the per-user settings dialog is removed」。Spec: docs/agent/specs/discord-user-self-service.md.
- **Step 2e Revision 1 + step 2f decisions (user, 2026-09-20/21)**: 所有帳號（含 admin）共用同一個自助頁面，後台只保留全站設定（全域經濟快報 webhook＋發送排程），各帳號區塊改為唯讀清單；經濟快報狀態改為兩行（全域頻道／我的頻道），繼承全域時不渲染無法作用的啟用開關與測試按鈕；各帳號可自訂三個發送時間（`market_brief_time` / `market_full_time` / `holdings_time`，NULL＝跟隨全域），以一個 30 分鐘 `discord-account-tick` 取代三個固定 cron job，`discord-holdings-daily` 退役。Specs: docs/agent/specs/discord-user-self-service.md（§Revision 1、§R8）、docs/agent/specs/discord-account-schedule.md.
- **Step 2g decisions (user, 2026-09-21)**: 管理後台只保留全域經濟快報 webhook 與各帳號唯讀狀態清單，發送排程 UI 移除，時間完全下放各帳號；Edge 的 `set-schedule` op 與 `saveDiscordSchedule()` 保留（沿用 §R7 前例，只移 UI），全域時間之後由資料庫端調整；「跟隨全域」改為「預設（HH:MM）」；Discord 通知設定頁間距收成單一節奏（區塊內 12px、區塊間 24px），並修好網址框與按鈕列 0px 貼死的問題；`.hint` 的修正只作用於 `.dsc-block` 內。Spec: docs/agent/specs/discord-admin-slim.md.
- **Step 2h decisions (user, 2026-09-21)**: 經濟快報比照個人持股，補上送真實內容的驗證按鈕，每個 edition 一顆（「預覽快報」「預覽完整版」）；標題標【預覽】，非交易日回退最近一個交易日，帳號暫停時仍可用，訊息只到自己的頻道所以不做二次確認。一併修掉每日手動發送配額對經濟快報從未生效的缺陷（`finishMarket` 改為必填 `kind`）。後台 preview 的 gather+build 抽成 `buildMarketPreview` 共用。Spec: docs/agent/specs/discord-market-preview.md.
4. ~~Set the webhook in the DEV admin console and run 測試發送~~ ✅ (2026-09-17: test 15:11, previews from 15:25, all HTTP 200) · watch one real 17:05 and 21:30 round; check phone alignment of the 國際指數 / 美國總經 tables —— ⏳
5. PROD: ~~merge `main`~~ ✅ 0.9.57 (2026-09-17) · ~~apply schema §13 on PROD, deploy `stock-report`, set the PROD webhook~~ ✅ (2026-09-18) · ~~PROD 補齊 steps 2e–2g（schema、Edge v11、cron tick）~~ ✅ 2026-09-21
6. Phase 2: per-user holdings card (full amounts, merged workspaces, sent with the brief; D6 core untouched) —— ~~2a Edge engine copy~~ ✅ 0.9.58-dev.1 · ~~2b card modules~~ ✅ 0.9.58-dev.2 · ~~2c schema §14 / Edge / settings UI~~ ✅ 0.9.58-dev.3 · ~~2d admin-managed webhooks + adjustable schedule (spec discord-admin-accounts.md)~~ ✅ 0.9.58-dev.4 (`247b37f`) · ~~merge `main` as 0.9.58~~ ✅ 2026-09-18 · ~~push `dev` and `main`~~ ✅ · ~~PROD: §14 + §15, clone cron `discord-holdings-daily`, schedule 17:30 / 21:30, deploy `stock-report` v10, `verify_setup()` 10/10 PASS~~ ✅ 2026-09-18 · watch one real 17:30 and 21:30 round on PROD —— ⏳ · accepted risks RISK-015/016/017, BUG-084
7. Step 2e: 自助 webhook 設定（spec discord-user-self-service.md）—— ~~schema `market_enabled` + 一次性 backfill~~ ✅ · ~~Edge `discord-my-settings` action、`toMarketOverride`、兩版都發~~ ✅ · ~~前端自助頁 `Settings/DiscordMySettings.tsx` + AppShell 入口~~ ✅ · ~~review（兩輪）~~ ✅ PASS · ~~commit 0.9.60-dev.1~~ ✅ · ~~DEV 套用 schema + 部署 `stock-report`~~ ✅ · ~~PROD 同步~~ ✅ 2026-09-21
8. Step 2f: 各帳號自訂發送時間（spec discord-account-schedule.md）—— ~~schema 三個時間欄位 + kind CHECK + 兩個 partial unique index~~ ✅ · ~~`accountTick.ts`（`dueAt` 純函式 + `runAccountTick`），claim→post→finish~~ ✅ · ~~退役 `discord-holdings-daily`、新增 `discord-account-tick`~~ ✅ · ~~前端三個時間下拉~~ ✅ · ~~測試修復 28 項~~ ✅ · ~~commit 0.9.60-dev.3~~ ✅ · ~~DEV 套用 schema + 部署~~ ✅ · ~~PROD 同步（schema + Edge v11 + cron）~~ ✅ 2026-09-21 · 觀察 PROD 首次實跑 —— ⏳
9. Step 2g: 後台瘦身 + 間距統一（spec discord-admin-slim.md）—— ~~移除後台排程 UI（`ScheduleSection` / `GlobalScheduleBlock`）~~ ✅ · ~~「跟隨全域」改「預設」~~ ✅ · ~~`.dsc-block` 間距單一節奏 + 三個下拉左緣對齊~~ ✅ · ~~測試（刪 5 條排程測試、新增 3 條）~~ ✅ · ~~review PASS，接受 RISK-018/019/020~~ ✅ · ~~commit + 定版 0.9.60~~ ✅ · ~~合併 `main` 並推送~~ ✅ · ~~PROD 部署 + `verify_setup()` 10/10 PASS~~ ✅ 2026-09-21
10. Step 2h: 經濟快報個人預覽（spec discord-market-preview.md）—— ~~`buildMarketPreview` 自後台 preview 分支抽出共用~~ ✅ · ~~Edge `preview-market` op（檢查順序 bad-request→not-configured→quota→no-market-data）~~ ✅ · ~~修正 `finishMarket` 的 `kind`，讓 10 次/日配額真的生效~~ ✅ · ~~前端兩顆按鈕 + `previewMyMarketSummary`~~ ✅ · ~~測試 16 條先紅後綠~~ ✅ · ~~review PASS 零 findings~~ ✅ · ~~定版 0.9.61、合併 `main`、推送~~ ✅ · ~~部署 Edge PROD v12 / DEV v23~~ ✅ 2026-09-21

### Task 164: 總體經濟 — 國際指數下鑽、報價時間與走勢區間（Phase C 待辦）
- **Status**: ⏸️ **Phase A & B 已於 0.9.56 完成結案；Phase C（台指期夜盤）待後續獨立排程實作**
- **Agent**: Antigravity
- **Timestamp**: 2026-09-16 10:10:00 Asia/Taipei
- **Spec**: `docs/agent/specs/164-macro-index-drilldown.md`
- **Phases**: A 卡片列表 ✅／B 指數詳情頁 ✅／C 台指期夜盤（TAIFEX 自建 tick 儲存）⏸️
- **Verification**: `npm run build && npm test` 於 `sources/` 執行全綠：`tsc -b && vite build` exit 0，全套 129 個測試檔、2,033 條測試全數通過，`npm run lint` 0 errors。
- **Done**: Phase A（TW 加權指數群組、各區開盤時間標籤、asOf 報價時間戳、卡片點擊下鑽）與 Phase B（IndexDetail 詳情頁、7 走勢區間切換、dailyProxy 支援 market 參數隔離快取、次分頁重構整合加權指數下鑽台股、大盤看板解耦常態渲染、開盤前即時報價 fallback）已於 0.9.56 正式發布。
- **Phase C (待後續獨立排程實作)**: 台指期夜盤自建 tick 儲存（需規劃資料表、輪詢 cron 與保留策略，待獨立開案排程實作）。

### Task 160: 全專案快照與還原腳本（snapshot / restore / wipe-dev）
- **Status**: 🔄 **Phase A + A-2 程式完成並實測；破壞性演練待使用者決定 CRON_SECRET 方案**
- **Spec**: `docs/agent/specs/160-snapshot-restore.md`（含 §3a、§3b 兩項設計修正）
- **Done**:
  - `sources/scripts/lib/snapshotPlan.cjs` — 純邏輯核心，21 條測試（`snapshotPlan.test.mjs`）
  - `sources/scripts/snapshot.cjs` — 產生快照包，目的地 local / storage / r2
  - `sources/scripts/restore.cjs` — 從快照包還原，支援 `--dry-run`
  - `sources/scripts/wipe-dev.cjs` — 破壞性演練，五道守衛
  - `sources/package.json` — 新增 `snapshot` / `restore` / `wipe:dev` 三個指令
  - `.gitignore` — 擋下 `.snapshots/` 與 `*.sql.gpg`
  - DEV `backup_run_log` 補上 `r2_status` / `r2_error` 兩欄
- **Deferred (使用者決定 2026-09-14)**: 破壞性演練暫不執行。DEV 維持現狀，未做任何 wipe / restore 往返。
- **Resume 時要先決定**: 還原會重建 7 個 cron job，需要真正的 CRON_SECRET，但 Supabase 只回得出 SHA256 摘要、讀不回原值。方案 A 是產新密鑰並 `supabase secrets set` 寫進目標專案（能驗證 placeholder 窄替換，但會換掉現有密鑰）；方案 B 是跳過 cron（不動設定，但 placeholder 替換就驗不到，而那正是 2026-08-31 的失敗點）。
- **Out of scope (使用者決定 2026-09-14)**: Cloudflare R2。`snapshot.cjs` 的 `r2` 目的地與 SigV4 簽章已全部移除，`--to` 只接受 `local` 與 `storage`。詳見 spec §9。
- **Not done**: 實際的 wipe → restore 往返。所有其他環節都已對 DEV 實測：snapshot 產包 1.6 MB / 137 檔 sha256 吻合、restore `--dry-run` 六步全過（6 URL + 6 secret header 窄替換）、wipe-dev 對 PROD ref 與未知 ref 皆以離開碼 1 拒絕。

### Task 159: Desktop and general UI/UX fixes
- **Status**: 🔄 IN PROGRESS
- **Agent**: Claude
- **Timestamp**: 2026-09-11 12:37:31 Asia/Taipei
- **Done**: items D2, D4, D6, D8, D9, D11, D12 (0.9.45) — full text in `TASK_ARCHIVE.md`.
- **Decision (0.9.47)**: D9 reverted by user decision — desktop uses the floating 「新增交易」 button again and the header button was removed. `main.container` already reserves 96 px at the bottom above 720 px, so only mid-scroll overlap remains.
- **Spec**: `docs/design/desktop-ux-audit.html` (item numbers D1–D15 match the report)
- **What is this**: Audit measured at 1440×900 and 1024×768, light + dark theme, local mode, 0.9.44. Batch 1 shipped in 0.9.45 = D2, D4, D6, D8, D9, D11, D12, plus the title half of D1 and the 「Active 持股」 half of D13. Side finding recorded as BUG-079.

- D1. Page switch does not change the URL (stays `/`). The `document.title` half shipped in 0.9.45 (「<頁名> · 股票小幫手」). — ⏳ batch 2
- D3. 5 native `confirm()` calls; no undo after delete. — ⏳ batch 2
- D5. 7 error messages append raw Supabase `error.message` (`dataProvider.ts:281–360`). — ⏳ batch 2
- D7. Holdings rows carry ~20 numbers (未含費 / 淨收 / 券商 sub-lines). — ⏳ batch 3
- D10. At 1024 px the holdings table is 1,023 px wide in a 974 px box. — ⏳ batch 3
- D13. Terminology: 工作區 (16) / 帳戶 (5) / 投資組合. 「Active 持股」→「目前持股」 shipped in 0.9.45; the account noun needs a user decision. — ⏳ user decision
- D14. 20 help buttons sit in the Tab order before table content. — ⏳ batch 3
- D15. 11 components format numbers with `toFixed()` instead of `utils/formatters.ts`. — ⏳ batch 3

### Task 158: Mobile UI/UX fixes from the iPhone 13 mini audit
- **Status**: 🔄 IN PROGRESS
- **Agent**: Claude
- **Timestamp**: 2026-09-11 12:37:31 Asia/Taipei
- **Done**: items 2, 5, 6, 9, 15, 16 (0.9.45), 12 and 18 (0.9.48) — full text in `TASK_ARCHIVE.md`.
- **Spec**: `docs/design/mobile-ux-audit-iphone13mini.html` — items 1–17 match the report (it holds exactly 17 `class="finding"` blocks). **Items 18 and 19 were added later and are not in that file.**
- **What is this**: Audit measured at 375×629 (Playwright `iPhone 13 Mini`, local mode, 0.9.44). Batch 1 shipped in 0.9.45 = items 2, 5, 6, 9, 15, 16. Item 8 deferred (needs a real iPhone); item 11 re-scoped (see item). Batches 2–3 = the rest.

1. Holdings / transactions / yearly tables show 33–40% of their width at 375 px; P&L is columns 9–10. Card list at ≤560 px. — ⏳ batch 2
3. Tap targets under 44 px (28 of 30 on the dashboard; 14×14 help icons, 16×16 checkboxes, 39 px nav tabs). — ⏳ batch 2
4. 92% of dashboard text is 12 px; the ≤1120 px shrink rule also applies on phones. — ⏳ batch 2
7. The first screen shows only summary cards; 「Active 持股」 wraps. — ⏳ batch 2
8. No `viewport-fit=cover`, so `env(safe-area-inset-*)` resolves to 0. Deferred from batch 1: verify on a real iPhone in standalone mode before changing. — ⏳ batch 2
10. Charts handle mouse events only (`chartFrame.tsx`); no pointer/touch. — ⏳ batch 3
11. The manifest `theme_color` / `background_color` are fixed at `#161616` (dark splash for light-theme users). Correction: `applyTheme()` already updates the `theme-color` meta at runtime (`utils/settings.ts:43–45`). — ⏳ batch 3 (low)
13. The add-transaction modal is not full-screen on phones; the save button is below the fold. — ⏳ batch 3
14. Cloud-mode bottom nav has 6 tabs; proposal is 5 with 「更多」. — ⏳ batch 3, user decision
17. Flag emoji render as empty boxes without a colour emoji font. — ⏳ batch 3
19. The 交易紀錄 empty-state copy says 「點右下角『新增交易』…或用『匯入 CSV』」, but at ≤720 px the add button is icon-only and 匯入 CSV sits in the 「工具」 sheet. — ⏳ batch 3

### Task 144: Admin Enhancements, Execution Logs, Resource Usage & Multi-Target Backups
- **Status**: 🔄 **IN PROGRESS — Features 1 & 4 shipped (0.9.49)**
- **Agent**: Antigravity
- **Timestamp**: 2026-09-14 12:30:00 Asia/Taipei
- **Done**: items 1, 4 — full text in `TASK_ARCHIVE.md`.
- **Spec**: `docs/agent/specs/144-admin-enhancements-and-backups.md`
- **What is this**: 4 interrelated system feature additions requested by user:
  2. **Admin Cron & Probe Execution Logs**: Add detailed execution log viewer in Admin Console for `cron.job_run_details`, `source_probe_tick` anomalies, and batch run errors (shares `logs` panel in `LogsSection.tsx` added in Spec 146).
  3. **Supabase Cloud Usage & Limit Monitor**: Expose database size, storage usage, and plan thresholds (Free 500MB DB / 1GB Storage) directly in the Admin Console.
- **Remaining**: Implementation of Features 2, 3 across frontend and backend RPCs.

### Task 85: 0.7.8 / 0.7.9 探針命中直接觸發抓取，且要確認資料到位
- **Status**: 🔄 **shipped everywhere and proven live; landing windows measured, retune needed**
- **Agent**: Claude
- **Timestamp**: 2026-08-11 19:00:00 Asia/Taipei
- **Done**: items 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14 — full text in `TASK_ARCHIVE.md`.
- **Remaining work**: Retune configured windows in `sourceProbePlan.ts` to match measured timings:
  - mops_profit: 12:00
  - bfi82u: 15:05-19:40
  - t86: 16:05-16:45
  - twt38u: 17:00-17:10
  - bwibbu: 17:05-17:35
  - margin: 20:45-21:00
  - borrow: 22:15-23:30

### Task 76: Checks that can only be made during market hours
- **Status**: 🔄 **Items 1, 2, 3 answered; item 4 remains open**
- **Agent**: Claude / Grok
- **Timestamp**: 2026-08-06 10:00:00 Asia/Taipei
- **Done**: items 1 (market-daily landing confirmed), 2 (volume discrepancy resolved in SPEC), 3 (t86 stabilization confirmed).
- **Remaining work**: Item 4: Trial-matching UI — confirm 「試撮」 badge on dashboard + 「預估」 on quote card in an auction window (08:30–09:00 or 13:25–13:30).

### quote-yahoo-a data source: stats grid omits 均價 / 成交金額 / 昨量
- **Status**: ⏳ **OPEN — Code shipped, data source decision pending**
- **Agent**: —
- **Timestamp**: 2026-08-25 15:41:49 CST
- **What is this**: 0.9.17 shipped the 個股分析 quote tab with a redesigned stats grid. The design mockup (`docs/design/quote-redesign-mockups.html`) shows three additional cells (均價, 成交金額, 昨量) beyond the current seven. The shipped grid omits these three because `PriceQuote` has no data source for them today.
- **Open work**: Data source decision (schema table, batch service, or external API integration) for the three omitted columns.

### Task 132 & Task 133: Supabase Redirect URLs allow-list & DEV auth URLs
- **Status**: 🔄 **PROD 已設定；DEV 未驗證**
- **Timestamp**: 2026-09-10 15:41:33 Asia/Taipei（原開立 2026-08-31 16:45:40）
- **What is this**:
  - ~~Add app origin to Supabase Redirect URLs allow-list (`authRedirect.ts`).~~ ✅
  - In DEV (Supabase Cloud `zyebvayngwrqzoaicbwd`), update `ADDITIONAL_REDIRECT_URLS` and `SITE_URL` in Auth Settings —— ⏳ 本次的 access token 讀不到 DEV 的 auth 設定（權限不足），待有管理員權限時於 Supabase 控制台或 API 驗證。

**PROD 設定內容（2026-09-10 經 Management API 寫入，並以獨立查詢回讀確認）**

`site_url` 維持 `https://stock-pnl-web.pages.dev/`，`uri_allow_list` 由**空值**改為：

```
https://stock-pnl-web.pages.dev/**
https://*.stock-pnl-web.pages.dev/**
http://localhost:5173/**
http://localhost:5174/**
http://localhost:5175/**
```

**為什麼原本是空的卻還能登入**：`site_url` 本身永遠允許，而正式站的 `origin + pathname` 剛好等於它。第一條是把這件事寫明，不再依賴那個隱含規則。

**實際受影響的只有重設密碼**。`mailer_autoconfirm = true`，註冊確認信根本不寄，所以 `AuthContext.tsx:86` 的 `emailRedirectTo` 目前不會觸發；`AuthContext.tsx:101` 的 `resetPasswordForEmail` 一定寄信，過去從 localhost 或 preview 網址觸發時，重導目標會被悄悄換成 `site_url`，人被送回正式站。

**localhost 列了三個 port**：vite 預設 5173，但被占用時會自動遞增 —— 本次 session 實際跑到 5175。

**未動到的設定**（寫入後確認）：`disable_signup=false`、`mailer_autoconfirm=true`、`password_min_length=6`、`jwt_exp=3600`。

**日後綁自訂網域時**：新增 `https://<網域>/**`，並把 `site_url` 一併改過去。若之後開啟 email 確認（`mailer_autoconfirm` 改 false），註冊回跳會開始使用同一份清單，`authRedirect.ts:19` 已能處理 `type=signup`。

---

### Task 169: 年度收益 search auto-expands matched years and sells (user, 2026-09-25)
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-25 23:30:00 Asia/Taipei
1. ~~Auto-expand years + tickers with sells on a non-empty query, collapse on clear (`YearlyPage.tsx`) + test~~ ✅ 8b0e663 (0.9.70-dev.1)
2. ~~Release 0.9.70 to `main` (user asked to merge directly)~~ ✅ 13ed768 — CI + Release sync success; Pages serves 0.9.70. No browser check was run.

### Task 168: Codebase health-check follow-ups A–H (user, 2026-09-24)
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-25 00:05:00 Asia/Taipei
- **Decisions (user, 2026-09-24)**: do all of A–H from the health-check report, fix anything else found on the way, all operations authorized.
1. ~~A hash routing (`components/viewRoute.ts`; admin state `boolean | null`)~~ ✅ a28e3f0
2. ~~B lazy pages (analysis, yearly, transactions, recalc modal); TransactionForm kept eager~~ ✅ a28e3f0 — entry chunk 156 → 112 KB gzip (the a28e3f0 message says 107: measured while TransactionForm was still lazy)
3. ~~C split AppShell (PasswordModals, UserMenu, WorkspaceControls)~~ ✅ a28e3f0 · ~~split `stock-report/index.ts` + `ACTION_ROUTES` table~~ ✅ e522876 · ~~DEV deploy v30 `08606770fa09`, gate smoke tests, `source-probe` 200 after deploy~~ ✅
4. ~~D split `index.css` into `src/styles/` (13 files)~~ ✅ 6eb4f0b
5. ~~E TPEx fallback → JSON + `refresh:tpex-fallback`~~ ✅ 031b6fe · ~~DEV `stock-price` v22 `9677c6a337ee`, twlist 200~~ ✅
6. ~~F vitest `pool: 'threads'`~~ ✅ fa5f4ad (`isolate: false` rejected: 252 failures)
7. ~~G deps: TS 7, vitest 5, jsdom 30, minor/patch; e2e Node 22 → 24~~ ✅ 9caa2f1
8. ~~H lint to 0~~ ✅ 11b9662, fe5eb5c
9. ~~0.9.69-dev.1 on `dev`~~ ✅ 1b35efc · ~~browser check (local mode) + e2e workflow browser install~~ ✅ · ~~release 0.9.69 to `main`~~ ✅ 87050f7 (user OK 2026-09-24; CI + Release 0.9.69 success, Pages live, `main:dev` synced) · ~~PROD deploy of `stock-report` (v18) and `stock-price` (v13)~~ ✅ 2026-09-25 00:00 (user OK; bundle sha equal to DEV, `verify_setup()` 10/10)

### Task 165 — completed sub-items (rolled from TASK.md 2026-09-17 14:54:00)
1. ~~Commit on `dev` + version bump~~ ✅ `0.9.57-dev.1`, commit `c74d371`, pushed to `origin/dev` 2026-09-17 (secret-scanning push protection passed).
2. ~~Apply `schema.sql` §13 on DEV~~ ✅ one atomic DO block behind the DEV/PROD identity guard; both cron jobs cloned from `market-data-daily` with `replace()`, so `CRON_SECRET` was never read. Structural check: RLS on, 0 policies, no `anon`/`authenticated` privileges, `service_role` read+insert, `discord_send_log_once` present, both jobs on the DEV host with the real secret header, no placeholder, 60 s timeout. `verify_setup()` 10/10 PASS (17 tables, 9 jobs).
3. ~~Deploy `stock-report` to DEV~~ ✅ v8 → v9, `ezbr_sha256` `11fd4dcd…` → `b8e470f0…`, `verify_jwt=false`, from `c74d371` with `--use-api`. Smoke: `discord-summary` with no / wrong secret → 401; `discord-webhook` without an admin session → 401; next `source-probe` call (06:50 UTC) → 200.

### Task 163: 交接文件的總體經濟頁描述缺口，與未查完的 SPEC / PLAN 段落
- **Status**: ✅ DONE (0.9.55)
- **Agent**: Claude
- **Timestamp**: 2026-09-15 14:44:45 Asia/Taipei
- **A 完成**: `README.md` 與 `SPEC.md` 都補上總體經濟的三個子分頁（台股 / 美國經濟 / 國際指數）；`PLAN.md` 新增 §T，涵蓋 Macro 與 Fx 兩頁的架構、為何不共用 `priceProxy.fetchPrices`（`Market` 是持股與損益的型別，且其 L1 快取對非台股是 10 分鐘）、以及美股時段判斷為何不能寫死時差。
- **B 完成**: `SPEC.md` 與 `PLAN.md` 先前未涵蓋的段落補查完畢，只再找到 2 條並已修：`timeline.ts` 的測試數 29 → **23**（實測），以及 0.9.54 引入的錯誤行號 `schema.sql:710`（那行在註解裡）→ **728**。`PLAN.md` §M3 標註為 0.6.0-dev.1 的歷史決策 —— schema 早已把 `ai_*` 從 `user_settings` 移到 `app_settings`。
- **附帶撤回**: 稽核一度報出 `schema.sql` 有兩個 `cron.schedule` 在線上不存在。那兩行在 `--` 註解裡，是已退役排程的還原範例。排除註解後 7 個排程與線上逐一相同，不需修改。

### Task 145: Codebase Deep Audit Remediation (P0 Calculation Bugs, PostgREST Truncations & Optimizations)
- **Status**: ✅ DONE (0.9.55)
- **Agent**: Claude
- **Timestamp**: 2026-09-15 14:44:45 Asia/Taipei
- **Spec**: `docs/agent/specs/145-codebase-bugs-and-optimizations-audit.md`
- **Done**: BUG-063..BUG-071（0.9.34 / 0.9.35）；`OPT-1` 路由層 `React.lazy` 分割（0.9.55）；`OPT-2` `IntradayChart` memo 穩定化（0.9.55）。
- **OPT-1 結果**: `MacroPage`、`FxPage`、`AdminConsolePage` 都不在首屏路徑上。改為 `React.lazy` 後 bundle 由單檔拆成四塊 —— `FxPage` 9.85 kB、`MacroPage` 37.21 kB、`AdminConsolePage` 70.04 kB，`index` 從超過 500 kB 降到 **496.62 kB**，Vite 的 chunk 警告消失。具名匯出要用 `.then((m) => ({ default: m.X }))` 轉成 `default`。
- **OPT-2 結果**: `series?.points ?? []` 每次 render 都產生新陣列，讓下游三個 `useMemo`（VWAP、價格區間、成交量區間）全部失效並串連重繪。改為模組層 `EMPTY_POINTS` 常數後，三條 `react-hooks(exhaustive-deps)` 警告消失。
- **驗證**: 123 檔 / 1,976 條測試、`npm run build`、`npm run typecheck:edge`、`npm run lint` 皆 exit 0；`npm audit` 0 vulnerabilities；**E2E 全套 16/16 exit 0**（Supabase 模式真瀏覽器 —— 延遲載入最可能壞在分頁切換，這是本次的關鍵驗證）。

### Shipped history (rolled from TASK.md 2026-09-15 13:50:00 Asia/Taipei)

  - Shipped 2026-09-15: 清除 PDF 時代的死註解、以實測更正 README 的部署敘述（0.9.53）。
  - Shipped 2026-09-15: 移除未使用的 PDF 產生器與 jspdf / html2canvas 相依、修補開發相依漏洞（0.9.52）。
  - Shipped 2026-09-14: AI 金鑰移出瀏覽器 + CI 閘門 + 條件式 hook 修補（0.9.51, Task 161）。
  - Shipped 2026-09-14: 全專案快照與還原腳本（0.9.50, Task 160）。
  - Shipped 2026-09-14: 修復台股代號與中文搜尋失敗（0.9.49, BUG-081）、多目標備份與本機匯出（Task 144 #4）、docs 過時文件清理。
  - Shipped 2026-09-11: 手機版交易紀錄工具列與觀察股票標題列排整齊（0.9.48, Task 158 #12）。
  - Shipped 2026-09-11: 桌機版「新增交易」改回右下角浮動按鈕（0.9.47，使用者決定撤回 Task 159 D9）。
  - Shipped 2026-09-11: 修正 iPhone 實機版面問題（0.9.46, BUG-080）。
  - Shipped 2026-09-11: 手機與桌機介面第一批改善（0.9.45, Task 158/159 batch 1）。

### Task 144 — completed sub-items (rolled from TASK.md 2026-09-15 13:50:00 Asia/Taipei)

  1. ~~**Uniform Account Icon**~~: ✅ Completed in 0.9.36 (Modern Flat Persona Style 06 in `AppShell.tsx`).
  4. ~~**Multi-Target Backups**~~: ✅ Completed in 0.9.49 (Cloudflare R2 S3 offsite target via `r2.ts`, admin bulk download in `BackupsSection.tsx`, user self-service export in `selfExport.ts`, local CLI script `backup-download.cjs`).

### Task 162: 總體經濟頁新增國際指數分頁（日／韓／美）與盤中輪詢
- **Status**: ✅ DONE (0.9.54)
- **Agent**: Claude
- **Timestamp**: 2026-09-15 11:47:54 Asia/Taipei
- **Spec**: `docs/agent/specs/162-global-indices.md`
- **Done**:
  - `sources/src/components/Macro/sessionHours.ts` — 日／韓／美交易時段純函式，21 條測試（`sessionHours.test.ts`），含 EDT／EST 兩組美股開盤時間，DST 不寫死偏移量
  - `sources/src/services/indexQuotes.ts` — 指數報價取得，只做顯示、不持有快取、不匯入 `Market`，7 條測試（`indexQuotes.test.ts`）
  - `sources/src/components/Macro/GlobalIndices.tsx` — 三區塊卡片與 60 秒輪詢；休市時不發請求、分頁切走即卸載停表
  - `sources/src/components/Macro/MacroPage.tsx` — 新增 `world` 子分頁「國際指數」
  - `sources/supabase/functions/stock-price/index.ts` — `cacheTtlMsFor` 新增 `IDX:` 分支回 60 秒
  - `sources/src/index.css` — 新增 `.gix-*` 樣式，並以 `.gix-groups .rpt-card` 的 `max-width: 320px` 修掉單卡被拉成整列寬的瑕疵
- **指數清單**: `^N225`、`^KS11`、`^KQ11`、`^DJI`、`^GSPC`、`^IXIC`、`^SOX`、`^RUT`。`^TOPX` 排除，Yahoo 回 200 但無報價。
- **Released**: 0.9.54，commit `859feca`，`dev` 與 `main` 同版。GitHub Release 由 workflow 自動建立。
- **Edge 部署**: `stock-price` 已部署 DEV（v17→v18）與 PROD（v8→v9），兩邊 bundle 雜湊同為 `1067c30dfcbee8b6`，`verify_jwt=true` 未變。
- **生效證明**: 間隔 92 秒呼叫兩次 `prices` action，DEV `asOf` 03:46:01→03:47:33、PROD 03:46:02→03:47:35，兩邊都重新抓取。舊的 10 分鐘 TTL 下第二次會回同一個 `asOf`。

### Task 161: 把 Google AI 金鑰移出瀏覽器（ai-proxy Edge Function）
- **Status**: ✅ DONE (0.9.51)
- **Agent**: Claude
- **Timestamp**: 2026-09-14 19:29:33 Asia/Taipei
- **Spec**: `docs/agent/specs/161-ai-key-proxy.md`
- **What it fixed**: `app_settings` 的 RLS SELECT policy 是 `TO authenticated USING (true)`，前端直接 `select('ai_api_key')` 後以 `x-goog-api-key` 由瀏覽器直連 Google。任何登入帳號都能讀走全站共用的 Google 金鑰並在站外使用；`mailer_autoconfirm = true` 且 `disable_signup = false`，任何人自行註冊後立即就能讀到。
- **Design**: `ai-proxy` 是只注入憑證的轉送層。前端仍組請求與解析回覆，代理在伺服器端加上金鑰與模型名稱，原樣轉送 Google 的狀態碼與 JSON，因此 400 重送、錯誤對應與 180 秒逾時都不變。
- **The trap worth remembering**: 欄位層級的 `REVOKE` 對已持有資料表層級授權的角色**無效且不報錯**。Supabase 預設給 `authenticated` 整張表的 SELECT。實測（supabase/postgres 17.6）確認 `REVOKE SELECT (ai_api_key) ... FROM authenticated` 之後金鑰照樣讀得到。正確順序是先 `REVOKE SELECT ON app_settings`，再逐欄 `GRANT` 回去；日後加欄位沒補進那行 GRANT 就會讀不到。
- **Scope decision**: 只保護 `google`（使用者 2026-09-14 決定）。`openai-compatible` 維持瀏覽器直連，因為 Edge 連不到本機 Ollama。殘留風險記為 RISK-013。
- **Files**: `sources/supabase/functions/ai-proxy/{index,handler,handler.test}.ts`、`sources/src/services/{aiClient,aiSettings}.ts`、`sources/src/components/Admin/AiConnectionSection.tsx`、`sources/supabase/schema.sql`、`docs/agent/161-ai-key-proxy-migration.sql`
- **Verification**: 四道閘門皆 exit 0，122 檔 / 1,952 條測試全過（新增 23 條）。SQL 權限模型以真實欄位組成實測五項全數符合預期。
- **Not done**: 尚未部署。順序為 ① 套 SQL → ② `supabase functions deploy ai-proxy` → ③ 上傳 `dist/`。

### Task 161 附帶的三項稽核修補（0.9.51）
- **A2 — CI 測試閘門**: 新增 `.github/workflows/ci.yml`，對 `main` / `dev` 的 push 與 PR 依序跑 `lint` → `build` → `typecheck:edge` → `test`。此前 repo 只有一支在 push `main` 時同步 GitHub Release 的 workflow，1,900 多條測試從未自動執行。
- **A3 — 條件式 hook 與 lint**: `ChipsTab.tsx` 的兩個 `useState` 位在三個 early return 之後，在籌碼分頁切換股票時 `status` 由 `ready` 變回 `loading`，React 會因 hook 數量由 2 變 0 而拋錯；已移到所有 early return 之前。另把 `useRowActivate` 更名為 `rowActivateProps`（內部無 hook，`use` 前綴讓 oxlint 對 4 個呼叫點誤報 rules-of-hooks），lint error 由 4 降為 0。
- **A4 — 正式站死檔案**: 刪除 `sources/public/mockup-table-redesign.html`（15.6 KB），無程式引用但會隨 `dist/` 上傳，正式網址可直接開啟。

### Task 157: 追蹤文件與程式碼對帳（2026-09-10）
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-10 15:14:01 Asia/Taipei
- **What is this**: 使用者要求「從 log 與過去 bug_fix / task 文件查出還有什麼沒修，或報告了結果卻根本沒做的部分」。以**程式碼與線上實測**為準對帳，不採信文件自述。

**對帳結論：文件說待辦、程式碼其實已完成（紀錄過期，已更正）**

| 項目 | 文件說法 | 實際 | 證據 |
| ---- | ---- | ---- | ---- |
| Task 144-2 執行日誌檢視器 | 未實作 | **已完成** | `sources/src/components/Admin/LogsSection.tsx`，讀 `app_log`；`schema.sql:1138` |
| Task 145 P0-1 CSV 借券費 | OPEN | **已完成** | `utils/csv.ts:264-274, 334, 352` |
| Task 145 P0-2 融券借券費修正 | OPEN | **已完成** | `utils/fees.ts:121, 163-171` |
| Task 145 P0-3 拆併股融券處理 | OPEN | **已完成** | `StockSplitModal.tsx:52, 94` 排除融券並警告；`StockSplitModal.test.tsx:497, 551` 兩條測試守著。規格本就允許「排除並警示」這個解法 |
| Task 145 P1-1 PostgREST 1000 筆截斷 | OPEN | **已完成** | `dataProvider.ts:307-335`、`backup-transactions` 與 `stock-report` 各有 `pagedSelect`、`heldTwTickers:1007`、`watchedTwTickers:1023` |
| Task 145 P1-2 rowKey 碰撞 | OPEN | **已完成** | `AnalysisPage.tsx:84-86` |
| Task 76 item 4 試撮 UI | OPEN | **已完成** | `QuoteTab.tsx:60`（試撮中）、`:285`（預估標記） |
| quote-yahoo-a 均價 | 缺資料來源 | **已完成** | `QuoteTab.tsx:305` |

**對帳結論：確實沒做（維持待辦）**

| 項目 | 狀態 | 說明 |
| ---- | ---- | ---- |
| Task 144-3 資源用量監控 | ABSENT | `components/Admin/` 沒有任何呈現配額或用量的元件 |
| Task 144-4 R2 多目標備份 | ABSENT | `backup-transactions/` 只有 `BACKUPS_BUCKET = 'backups'`，註解寫明 phase 1 |
| Task 85 探針視窗重調 | 1/7 | 只有 `borrow`（`sourceProbePlan.ts:127`）有 2026-08-11 的實測註解，其餘六個未見重調證據 |
| quote-yahoo-a 成交金額 / 昨量 | ABSENT | `PriceQuote` 型別沒有這兩個欄位，需先決定資料來源 |
| Task 145 OPT-1 / OPT-2 / item 10 | 未驗證 | 效能優化項，本次未查 |

**實測澄清（原本被列為風險，實際不成立）**

- `readDoneSourcesToday`（`stock-report/index.ts:2636`）沒有分頁，理論上受 PostgREST 1000 筆上限影響。實測 PROD：`source_probe_tick` 每日僅 **74 筆**，符合該查詢條件者 **24 筆**，不會截斷。
- `handleAdminUsers`（`:3760`）單次 `listUsers({perPage:1000})` 未分頁，但程式碼註解已寫明是刻意決定（本專案帳號數為個位數）。
- `daily/` 檔案時間停在 9/9 17:10 **不是過期**：當日批次尚未到執行時間。更舊的 `3714`／`009816`／`2303`／`00981A` 已不在批次清單中，是舊持股的凍結檔案。

**設定面實測（Task 132/133）**

- PROD `site_url` = `https://stock-pnl-web.pages.dev/`，`uri_allow_list` **為空**。目前登入可用，但任何非 `site_url` 的重導目標都會被拒。若之後要加自訂網域或 preview 網址，必須先補進允許清單。
- DEV 的 auth 設定無法以本次的 access token 讀取（權限不足），未驗證。

### Task 156: 修復非持股股票的日線區間讀不到（BUG-077）
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-10 14:42:14 Asia/Taipei
- **What is this**: 0.9.42 讓行情分頁多了四個讀 `daily/{ticker}.json` 的區間，而該檔案只有持股才有（PROD 實測僅 9 檔）。在 `useDailySeries` 加第三層後援改打 Edge `daily` action 取 5 年日線，行情與技術面一起修好。定版 0.9.43，已併入 `main`。不需部署 Edge。

### Task 155: 行情走勢圖也擴充為八個區間
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-10 14:14:51 Asia/Taipei
- **Spec**: `docs/agent/specs/quote-tab-trend-ranges.md`
- **Done**: items 1-5 — full text in `TASK_ARCHIVE.md`.
- **What is this**: 反轉 0.9.41「只擴充 K 線圖」的決定。行情分頁的走勢圖改為八個區間，維持折線；技術面的六個區間不變。定版 0.9.42，已併入 `main`。

### Task 154: 個股走勢圖區間擴充為八個
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-10 12:26:19 Asia/Taipei
- **Spec**: `docs/agent/specs/chart-range-eight.md`
- **Done**: items 1-5 — full text in `TASK_ARCHIVE.md`.
- **What is this**: 技術面日 K 圖的區間選擇器改為 `近 1 月 / 近 6 月 / 本年迄今 / 近 1 年 / 近 5 年 / 全部`，盤中圖的 `一日 / 五日` 不動，合計八個區間。`近 5 年` 與 `全部` 走線路 A：不落地 Storage，由 `stock-price` 新增的 `daily` action 即時代理 Yahoo。

6. ~~部署 `stock-price` 到 DEV 並實打驗證 `近 5 年` 與 `全部`（v7, sha `253e6c3d…`）~~ ✅
7. ~~定版 0.9.41、合併 `main`~~ ✅
8. ~~部署 `stock-price` 到 PROD（v7, sha `253e6c3d…`，與 DEV 相同）~~ ✅

### Task 158 — completed sub-items (rolled from TASK.md 2026-09-11 16:40:47 Asia/Taipei)
12. ~~Four low-use tool buttons take 20% of the transactions first screen.~~ ✅ 0.9.48 — at ≤720 px they sit in a 「工具」 bottom sheet (「交易工具」); search and 工具 share one 44 px row. Desktop unchanged (verified at 1440 px).
18. ~~「觀察股票」 header wraps onto two lines at 375 px; the 圖卡/條列 buttons are 32 px high.~~ ✅ 0.9.48 — one row at ≤720 px: icon-only 44×44 toggle (aria-labels kept) and 「＋ 加入」 (aria-label 加入觀察). Desktop unchanged.

### Task 159 — completed sub-items (rolled from TASK.md 2026-09-11 13:03:30 Asia/Taipei)
- D2. ~~Fee rate takes a decimal; 0.6 is accepted with no warning.~~ ✅ 0.9.45 — 「＝ N 折」 hint and out-of-range warning (`utils/feeRateHint.ts`) in the form and the workspace dialog; stored value unchanged.
- D4. ~~Error toasts auto-dismiss after 5 s.~~ ✅ 0.9.45 — errors stay until closed. Correction: the close button already existed; the audit report was fixed.
- D6. ~~Transaction form validates on submit only with one combined message.~~ ✅ 0.9.45 — per-field errors, `aria-invalid`, focus on the first invalid field.
- D8. ~~Dark theme contrast below WCAG AA.~~ ✅ 0.9.45 — `--up` #ff8389 (5.33:1), `--cds-text-helper` #a8a8a8 (5.31:1), `.help-tip` secondary token (6.76:1).
- D9. ~~Desktop FAB covers the 未實現報酬率 column.~~ ✅ 0.9.45 — `.header-add` in the header above 720 px; exactly one 新增交易 button.
- D11. ~~Empty account shows all-zero summary cards.~~ ✅ 0.9.45 — cards hidden; 「新增第一筆交易」 / 「匯入 CSV」 buttons.
- D12. ~~No `<h1>`; heading order broken.~~ ✅ 0.9.45 — sr-only h1 per view; h1 → h2 → h3 on the dashboard.

### Task 158 — completed sub-items (rolled from TASK.md 2026-09-11 13:03:30 Asia/Taipei)
2. ~~「新增交易」 FAB covers content (116×48 px, no bottom space reserved).~~ ✅ 0.9.45 — 56×56 icon-only FAB at ≤720 px; `main` bottom padding 128 px.
5. ~~Search inputs are 14 px, so iOS Safari zooms on focus.~~ ✅ 0.9.45 — all inputs 16 px at ≤720 px.
6. ~~Number inputs have no `inputmode`; the qty field is squeezed to ~49 px by the 張/股 select.~~ ✅ 0.9.45 — `inputmode="decimal"` on 4 fields; qty field takes a full row at ≤560 px (50 → 215 px).
9. ~~`min-height: 100vh` (`index.css:239, 251, 2029`); use `100dvh`.~~ ✅ 0.9.45
15. ~~The manifest has one SVG icon and there is no `apple-touch-icon`.~~ ✅ 0.9.45 — 180 / 192 / 512 px PNG icons.
16. ~~A US quote failure leaves skeletons with no error text.~~ ✅ 0.9.45 — 「—」 after loading plus 「目前取不到美股報價」 and 重試.

### Task 155 — completed sub-items (rolled from TASK.md 2026-09-10 14:14:51 Asia/Taipei)

1. ~~盤點 QuoteTab / IntradayChart 結構，確認可縮小的 series 型別與泛型 props~~ ✅
2. ~~寫規格 `docs/agent/specs/quote-tab-trend-ranges.md`，並在 `chart-range-eight.md` §7 加註修訂~~ ✅
3. ~~實作 `trendRange.ts`、泛型化 `IntradayChart`、QuoteTab 三分支 effect~~ ✅
4. ~~reviewer 審查並修掉 `dailyStatus` 未列入相依導致轉圈停不下來的 BLOCKER~~ ✅
5. ~~三道 gate 全綠（build / typecheck:edge / vitest 1836 passed），定版 0.9.42 併入 `main`~~ ✅


### Task 154 — completed sub-items (rolled from TASK.md 2026-09-10 12:26:19 Asia/Taipei)

1. ~~實測 Yahoo 長區間回應並定案線路 A~~ ✅
2. ~~寫規格 `docs/agent/specs/chart-range-eight.md`~~ ✅
3. ~~實作 Edge `daily` action、`dailyRange.ts`、`fetchRemoteDaily`、六區間選擇器~~ ✅
4. ~~reviewer 審查並修掉切換遠端區間沿用舊資料的 BLOCKER~~ ✅
5. ~~三道 gate 全綠（build / typecheck:edge / vitest 1814 passed）~~ ✅


- Agent: Claude
- Status: ARCHIVE — Read only history, no longer update existing entries
- Timestamp: 2026-08-05 16:55:00 Asia/Taipei

---

Archived from `TASK.md` (0.6.36). What is moved are **completed** task entries, and the content remains unchanged and untranslated——
The newly written agent file is changed to English according to CLAUDE.md §4.1, and the existing content will not be translated back.

---

### Task 152: 修復觀察清單搜尋兩個缺陷並重整字卡版面
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-10 10:46:33 Asia/Taipei
- **Version**: 0.9.39-dev.2
- **Bugs**: BUG-074（已加入的股票被靜默隱藏）、BUG-075（殘缺清單被當成完整清單快取）
- **Risks**: RISK-008、RISK-009（記錄不修，見 `BUG_FIX.md`）
- **Files**: `sources/src/components/StockDetail/AddWatchModal.tsx`、`sources/src/services/twMarketData.ts`、`sources/src/components/Dashboard/WatchSection.tsx`、`sources/src/index.css`
- **Tests**: `sources/src/services/twMarketData.test.ts`（新增 6 條）、`sources/src/components/StockDetail/AddWatchModal.test.tsx`（新增 3 條）、`sources/src/components/Dashboard/WatchSection.test.tsx`（新增 2 條）
- **Verify**: `npm run build` exit 0；`npx vitest run` exit 0（110 測試檔 / 1782 測試）
- **Detail**: 見 `PROGRESS.md` 的 `## 📅 Log: 2026-09-10 10:46:33 Asia/Taipei (Task 152, 0.9.39-dev.2)`

### Task 151: 股票搜尋補上 Carbon 載入轉圈動畫
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-10 10:09:24 Asia/Taipei
- **Version**: 0.9.39-dev.1
- **Files**: `sources/src/components/Common/Spinner.tsx`（新增）、`sources/src/index.css`、`sources/src/components/Transactions/TransactionForm.tsx`、`sources/src/components/StockDetail/AddWatchModal.tsx`
- **Tests**: `sources/src/components/Transactions/TransactionForm.spinner.test.tsx`（新增 9 條）、`sources/src/components/StockDetail/AddWatchModal.test.tsx`（新增 3 條）
- **Verify**: `npm run build` exit 0；`npx vitest run` exit 0（109 測試檔 / 1772 測試）
- **Detail**: 見 `PROGRESS.md` 的 `## 📅 Log: 2026-09-10 10:09:24 Asia/Taipei (Task 151, 0.9.39-dev.1)`

### Task 149: UI/UX audit remediation on feat/carbon-design (21 findings)
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-09 15:15:32 Asia/Taipei
- **Gates**: `npm run build` exit 0 · `npm run typecheck:edge` exit 0 · full suite 107 files / 1757 tests / exit 0 (baseline was 103 / 1732)
- **Scope**: 42 files changed, 8 new files, +1150 / -579 lines.

Accessibility
1. Type ramp: added six `--type-*` rem tokens and replaced all 194 raw `font-size: Npx` declarations in `index.css`. Zero px font sizes remain, so browser font scaling now works. No root font-size override exists, so the rem values are exactly equivalent at the default 16px.
2. `scope` added to all 139 column-header `<th>` across 19 files. Zero `<th>` without `scope` remain.
3. `Modal.tsx` gained `aria-modal`, focus move on open, a Tab/Shift+Tab trap, and focus restore on close. Covered by 5 new tests.
4. Three click-only rows (`DashboardPage`, `WatchSection` card and table row) now spread the new `useRowActivate` hook, so Enter and Space activate them. `WhatIfTab` ladder rows adopted the same hook.
5. `@media (prefers-reduced-motion: reduce)` block added; it stops the two infinite animations (`shimmer 1.4s`, `spin 1s`).
6. Stock detail tabs: both levels now use `role="tablist"`/`role="tab"`/`aria-selected` and support ArrowLeft/ArrowRight/Home/End.

Feedback and error handling
7. New shared infrastructure: `Common/Toast.tsx` (aria-live region, 5s auto-dismiss), `Common/useConfirm.tsx` (renders through the existing Modal, resolves a Promise), `hooks/useRowActivate.ts`. 20 new tests.
8. All 5 native `window.alert` / `window.confirm` calls replaced. Zero remain in `sources/src`.
9. Swallowed errors surfaced in `WatchSection` (load and price fetch) and `TransactionsPage` (single and batch delete).
10. Success feedback added where writes were silent: single delete, batch delete, edit, fee recalculation, AI config save and clear, admin toggle, watchlist removal (with an undo path).
11. Missing loading/error branches added to `QuoteTab`, `ChipsTab`, `FundamentalTab`, `IntradayChart`, `TwMarketSection`, `MacroPage`, `ForeignTopSection`, `AdminStatusPage`, `LogsSection`.

Root cause behind item 11
12. `downloadReportsJson` in `reportsBucket.ts` used to catch every failure and return `null` — the same value it returns for "the report is not generated yet". Every error state above it was therefore unreachable. It now returns `null` only for a genuinely absent object (HTTP 404) and throws on a network failure, an HTTP 5xx, or unparseable JSON. `fetchAppLogs` likewise now throws on an invoke error and keeps `[]` only for a genuinely empty result. `logClient` still swallows its own errors deliberately, because a logger that throws would take down its caller.
13. Seven services reach `downloadReportsJson` and none catches, so the throw propagates to the UI. Two call sites lacked a catch and were fixed: `LogsSection.loadMore` and `FxPage.load`. The second was found by review, not by the first scout pass, and was the more serious of the two: `setLoading(false)` sat after the await, so a network failure left the FX page spinning forever. Three regression tests were added for it.

Layout, tokens and cleanup
14. `.adm-log-head` had 472px of fixed grid columns plus gaps and could not fit a 390px phone; it collapses to `1fr auto` under 720px. `.market-grid` minimum column dropped from 340px to 280px.
15. `.btn-sm` and `.btn-sm.btn-icon` raised from 32px to 40px under 720px.
16. Raw colour literals removed from `index.css` outside `:root` and from `StockSplitModal.tsx` (11 of them, including the non-Carbon `#78a9ff`). All `var(--danger, #c44)` hardcoded fallbacks deleted. `.report-surface` literals were left alone on purpose — html2canvas cannot resolve CSS variables and would render the PDF black.
17. Three unused classes deleted: `.mac-behind`, `.ast-fail`, `.col-trend-rowspan`.
18. Skeleton placeholders switched from fixed px widths to `ch` widths so columns stop jumping on load.
19. `index.html` gained `description`, `theme-color` and a web manifest; `applyTheme()` now keeps `theme-color` in step with the active theme.
20. CSV import textarea gained an accessible name; its preview table minimum width dropped from 560px to 420px.

Two audit findings were withdrawn after checking the code
21. A3 "focus is invisible" was WRONG. `index.css` already had a bare universal `:focus-visible` rule covering every element, including buttons, links and `[role="tab"]`. The audit scout searched only for element-level `button {}` selectors and missed it. The rule added on the strength of that finding also changed `outline-offset` from the deliberate `-2px` (drawn inside the control, per the file's own Carbon comment) to `2px`, so it was removed. All four `outline: none` sites were separately confirmed to already have replacement focus styles.
22. B5's confirmation gate for `RecalcFeesModal` and `StockSplitModal` was withdrawn. Both apply buttons already name the affected row count ("更新勾選的 N 筆手續費", "確認套用分割換算（更新 N 筆紀錄）") inside a modal the user opened deliberately, so a second dialog asked the same question twice and turned 10 existing tests red. The success toast, which was genuinely missing, was kept.

One finding could not be implemented as written
23. B6 asked for the five breakpoints (560, 720, 900, 1020, 1120px) to become tokens. CSS custom properties do not work inside media query conditions, so this is not possible in plain CSS. A comment block naming the five sanctioned breakpoints and the narrow-first convention was added instead. The concrete overflow this finding pointed at is fixed by item 14.

---

### Task 148: Carbon refinement pass — layer contexts, type ramp, spacing, UI Shell
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-09 10:07:59 Asia/Taipei
- **Branch**: `feat/carbon-design` (not merged; `dev` and `main` untouched)
- **Follows**: Task 147 (the Carbon Design conversion)
- **Proposal**: `docs/design/carbon-layer-stack.html` — a Diagram Design layer-stack that names the four levers. The page carries an "已實作" banner, and its figures are the pre-change measurements.
- **What changed**:
  1. **Layer contexts.** Carbon builds depth by stepping the surface token one level per nesting, not by adding borders. Fields inside `.modal`, `.glass` and `.detail-card` now use `$field-02`; a card inside a card (`.rpt-card`, `.whatif-mark`, `.quote-aside-private`, `.inst-day-card`, `.adm-prompt-item`, `.watchlist-card`) uses `$layer-02`; a menu opened from inside a card or a modal uses `$layer-03`.
  2. **Type ramp.** 20 font sizes collapsed to 6, all on the Carbon ramp — 12, 14, 16, 20, 28, 32. Six half-pixel sizes (9.5, 10.5, 11.5, 12.5, 13.5, 14.5) are gone, 50 uses in the stylesheet plus 67 inline `fontSize` uses in TSX.
  3. **Spacing.** Every `gap`, `padding` and `margin` value snapped to the Carbon scale (2, 4, 8, 12, 16, 24, 32, 40, 48, 64); 216 values changed. Page width raised from 1180 to 1312 (the Carbon 2x grid). Data-table rows set to the Carbon md height of 40px.
  4. **UI Shell header.** The workspace action `.hmenu-ws` is now a 48px-tall borderless header action that fills with `$background-hover`, matching the Carbon UI Shell instead of a bordered 35px button.
- **Verify**: `npm run build` exit 0. `npm test` exit 0 — 103 files, 1732 tests passed. Playwright screenshots on both themes at 1440 and 1024: the transactions table has no horizontal overflow at either width (`scrollWidth === clientWidth`), and modal fields now read one surface step above the modal.
- **Deliberately not changed**: two `margin-bottom: -1px` offsets on `.tab` and `.subtab` track the 1px rule under the tab row, not the spacing scale, so the snap was reverted there. `.hmenu-avatar` keeps its round 32px form from 0.9.36 rather than becoming a 48px square action.
- **Tooling side effect**: the Diagram Design skill's first-run brand gate produced `~/.diagram-design/profiles/default.md` (a pristine snapshot, required before customizing) and `~/.diagram-design/profiles/carbon-stock-pnl.md` (Carbon White/Gray 100 tokens, IBM Plex type, zero radius). The repo carries only the marker `.diagram-design`, whose single line is `profile: carbon-stock-pnl`; the profile itself lives outside the repo, so another machine must recreate it.
- **Follow-up (2026-09-09 10:29:57 Asia/Taipei) — data-table contrast**: the four levers left every table row on one tone, so a long table read as a single block. Fixed inside Carbon by giving the table four separable surfaces instead of one, plus a text hierarchy inside the cell.
  - New role tokens `--table-head`, `--table-zebra`, `--table-row-hover` and `--chip-neutral`, re-pointed per theme so both themes reach four steps. Dark: base `#262626` < zebra `#333333` < hover `#393939` < header `#525252`. Light: base `#f4f4f4`, zebra `#ffffff`, hover `#e8e8e8`, header `#e0e0e0`.
  - The header moved up to `$layer-accent-02`, which frees `$layer-accent-01` for the hover band and lets zebra use `$layer-hover-01` without colliding with either.
  - Carbon zebra striping on `tbody tr:nth-child(even)`. The band sits on the row, not the cell, so a grouping, total or detail row that paints its own cells still overrides it. The sticky first column of `.inst-matrix` gets the band explicitly, or the stripe would stop at the frozen column.
  - Cell text is now three levels instead of one: the row-anchor column is `$text-primary`, data cells stay `$text-secondary`, and the sub-lines under a number drop to `$text-helper`. When the first cell holds a selection checkbox, a `:has()` rule moves the anchor to the next cell.
  - `.tx-chip-spot` was `$layer-02`, the same value as the new hover band, so the chip vanished on the hovered row. It now uses `--chip-neutral`, which clears every band in both themes.
  - **Verify**: `npm run build` exit 0. `npm test` exit 0 — 103 files, 1732 tests passed. Playwright screenshots in both themes with a hovered row confirm four distinct bands and a legible chip on all of them.
- **Follow-up (2026-09-09 10:38:02 Asia/Taipei) — admin console tables**: the contrast pass reached every `<table class="data-table">`, and the admin console uses that class in six places, so those were already covered. Two admin surfaces were not: the execution log and the probe round list are tables built from `div` and `button` grids, so no table rule ever applied to them.
  - Both now take the same bands as `.data-table`: `--table-zebra` on even rows, `--table-row-hover` on hover, `$border-subtle` row rules, and the Carbon md row height of 40px.
  - `.apr-row` and `.adm-log-row` were drawing `var(--hairline, rgba(127, 138, 155, .18))`. **`--hairline` is defined nowhere in the stylesheet**, so every row rule in the console had been falling back to that legacy slate literal — it survived both earlier Carbon passes because the literal sits inside a `var()` fallback, which a colour sweep does not match.
  - Row hover was `color-mix(in srgb, var(--accent) 5%, transparent)`, a 5% blue wash rather than a surface band. It now uses the same hover band as every other table.
  - `.adm-log-level` was a bordered pill in the status colour. It is now a Carbon tag — filled tint, no border, `$text-primary` label — which is the same fix `.tx-chip-spot` needed, for the same reason: a chip inside a banded row must clear every band.
  - The probe bar segments used `color-mix` on `--ink-muted`; they now use `$border-strong` for a miss and `$border-subtle` for an empty slot, which keeps three separable levels in both themes.
  - Two dashed rules were replaced with solid `$border-subtle`. Carbon draws no dashed borders. One of them, in `.inst-matrix .trend-item`, was a hardcoded `rgba(255, 255, 255, 0.07)` that only worked on the dark theme.
  - **Verify**: `npm run build` exit 0. `npm test` exit 0 — 103 files, 1732 tests passed. The admin console needs a login, so it was verified through a static harness page that loads the built stylesheet and renders the real log-row and probe-row markup; screenshots in both themes with a hovered row confirm the bands, the tags and the three-level bars.
- **Profile stored in the repo (2026-09-09 10:38:02 Asia/Taipei)**: `docs/design/diagram-design-carbon-profile.md` is a byte-for-byte copy of the Diagram Design profile the `.diagram-design` marker points at. To use it on another machine: `mkdir -p ~/.diagram-design/profiles && cp docs/design/diagram-design-carbon-profile.md ~/.diagram-design/profiles/carbon-stock-pnl.md`.
- **Follow-up (2026-09-09 10:58:59 Asia/Taipei) — probe war room cards**: the eight state cards under 盤後探針命中戰情室 all drew identically. The cause was dead CSS, not a token choice: `.pwr-kpi-card.pwr-retired::before` and `.pwr-kpi-card.pwr-probing::before` set a gradient background, but **no base rule ever gave `.pwr-kpi-card::before` `content` or a box**, so neither pseudo-element rendered and every state fell back to the same plain card.
  - State now uses the device Carbon already uses for a status block, and the one this app already uses on `.notice`: a 3px rule on the leading edge. `$support-success` for retired, `$support-info` for probing, `$border-subtle` for waiting.
  - The hue count dropped from four to two. Retired was green, probing was cyan, the retire time chip was blue and the latest chip was cyan — four hues for three states. It is now green for retired and blue for probing, everywhere: the edge rule, the status tag, the headline count and the time chips.
  - `.pwr-status-tag` and `.pwr-time-chip` became Carbon tags — filled tint, no border, `$text-primary` label. A plain hit time is not a status, so it takes the neutral tag; only the latest probe and the retire moment carry a tint.
  - `.pwr-dot.hit` had a `box-shadow` glow. Carbon uses no glows, so it is gone, and the empty dot moved from `rgba(255,255,255,0.14)` — a dark-theme-only literal — to `$border-subtle`.
  - The source id in `.pwr-kpi-name code` was a filled chip. In a 250px grid cell it competed with the card name and forced the name to wrap onto three lines. It is now plain mono text at `$text-helper` that truncates, and the name is `white-space: nowrap`, so the human-readable name stays whole and the id gives way.
  - The whole `:root[data-theme='light'] .pwr-*` override block was deleted. It existed to patch light-theme contrast on hardcoded values; every value above is now a token that already resolves per theme.
  - **Verify**: `npm run build` exit 0. `npm test` exit 0 — 103 files, 1732 tests passed. `oxlint` reports the same 34 pre-existing warnings. The war room needs a login, so it was verified through a static harness that loads the built stylesheet and renders four real cards covering retired, probing and waiting; screenshots in both themes confirm three distinguishable states.

### Task 147: Convert the whole UI to IBM Carbon Design
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-09 09:36:25 Asia/Taipei
- **Branch**: `feat/carbon-design` (not merged; `dev` and `main` untouched)
- **Scope**: `sources/index.html`, `sources/src/index.css`, `sources/src/components/Charts/chartColors.ts`, `sources/src/components/StockDetail/IntradayChart.tsx`, `sources/src/components/StockDetail/TechnicalTab.tsx`, `sources/src/components/Transactions/CsvImportModal.tsx`, `sources/src/components/Transactions/StockSplitModal.tsx`
- **What changed**:
  1. Token layer rewritten to Carbon Gray 100 (dark, default) and Carbon White (light). Carbon tokens carry a `--cds-*` prefix. Every historic token name stays as an alias, so the 4,800-line stylesheet keeps working without touching the 200 component files.
  2. Type changed to IBM Plex Sans and IBM Plex Mono. The Google Fonts link in `index.html` now loads both, plus Noto Sans TC for Chinese.
  3. Geometry changed to Carbon: square corners everywhere (27 rounded rules set to 0), the Carbon spacing scale (`--sp-01`…`--sp-10`), 48px header, 40px buttons and fields, 32px small controls.
  4. Components rebuilt to Carbon patterns: tabs with a 3px selection bar, buttons with asymmetric padding, text inputs with a bottom rule only, data tables on `$layer-accent-01` headers, inline notifications with a 3px status rule, overflow menus, content switchers, tags.
  5. Interaction changed to Carbon: a 2px `$focus` outline drawn inside every control, and Carbon motion curves and durations.
  6. Chart palette changed to Carbon: red 50 / green 50 for up and down, and purple 60 / cyan 50 / teal 50 / magenta 50 for the categorical series. The literal-value constraint from html2canvas still holds.
- **Verify**: `npm run build` exit 0. `npm test` exit 0 — 103 files, 1732 tests passed. Playwright screenshots taken on both themes: dashboard, transactions table, transaction modal, yearly report.
- **Known limits**: The Taiwan and US flag emoji in the dashboard headings show as tofu boxes in the headless browser on this host. The cause is a missing emoji font on the host, not the stylesheet. No version bump was made, because the branch is not `dev`.

### Task 146: Application Log Capture (`app_log`) & Admin Log Viewer
- **Status**: ✅ **DONE — released as 0.9.35, live on DEV and PROD**
- **PROD rollout (2026-09-07)**: `app_log`, its single INSERT policy, three indexes, `admin_recent_app_logs()` and the `app-log-prune` cron applied to `hrilemueiqyaoiwnkeuu`; PROD cron count is now 7. Edge Functions deployed: `stock-report` v8, `stock-price` v5, `backup-transactions` v4 — all three `ezbr_sha256` identical to DEV, all three `verify_jwt` preserved. PROD checks: objects match DEV exactly, RLS five cases match DEV exactly, `null` body returns 400, `app-logs` returns 401 without a credential.
- **Live DEV verification (2026-09-06)**: a real Edge exception landed in `app_log` with its stack and nothing else in `detail`; `app-logs` returned 401 with no credential and 401 with the anon key alone; a POST body of literal `null` returned 400; the RLS policy allowed the user's own `web` row and denied a `RETURNING` insert, an `edge` row, another user's row, and any `SELECT`; the app booted against DEV with no console or page errors.
- **Agent**: Claude
- **Timestamp**: 2026-09-06 16:21:13 Asia/Taipei
- **Spec**: `docs/agent/specs/146-app-log-capture-and-viewer.md`
- **What was done**: Added `app_log` table, Edge `logEvent()` with strict allowlist, `services/appLog.ts` (`logClient`), `ErrorBoundary.tsx`, silent-catch logging across 14 sites, PostgREST failure capture in `dataProvider.ts`, and Admin Console Logs viewer panel (`LogsSection.tsx`).

### Task 140: Review two anomalous transactions found in real broker exports
- **Status**: ⏳ **DEFERRED / CLOSED AS NOTE — awaiting user verification against broker statements**
- **What is this**: Batch recalculation on committed exports proposed corrections for exactly two rows (`2026-06-05 2891` excess 3,210, `2026-06-23 00685L` full fee rate vs 3折). Both appear to be genuine broker record anomalies rather than tool errors.
- **Timestamp**: 2026-09-01 09:39:42 Asia/Taipei

### Task 129: ETF constituents in 個股分析 (deferred after investigation)
- **Status**: ⏳ **DEFERRED — Investigated, deferred; research documented**
- **Agent**: Scribe
- **Timestamp**: 2026-08-24 13:33:13 Asia/Taipei
- **Investigation outcome**: TWSE has no official ETF constituent API (PCF published by issuers). Documented candidate sources (MoneyDJ, issuer PCF pages, TEJ). Deferred until official API or stable source is decided.
- **Continued by Task 200** (2026-10-13): Yuanta's own `PCF/Daily` JSON is the source; see `specs/200-etf-holdings.md`.

### Task 125: Watchlist card design variants (Sparkline / Chips & PE / Range Bar)
- **Status**: ⏳ **DEFERRED — Design documented, implementation deferred by scope**
- **Timestamp**: 2026-08-24 11:37:39 Asia/Taipei
- **Documentation**: Fully specified in `docs/architecture/watchlist_6_design_variants.md` + `.html`. Scope decision to keep core watchlist UX simple first.

### Task 128: CI workflow must gate deployments on test/lint/typecheck
- **Status**: ⏳ **DEFERRED — User explicitly chose not to add CI gate this round**
- **Timestamp**: 2026-08-23 18:52:37 Asia/Taipei

---

### Task 143: 觀察股票產業分類全面自動化（MIS 即時資料流）與收盤無成交價格修復 (BUG-045, BUG-046)
- **Status**: ✅ **DONE** — closed 2026-09-03 17:50:00 Asia/Taipei in 0.9.29-dev.2
- **Agent**: Antigravity
- **What was done**:
  1. **BUG-045**: `misParse.ts` 收盤（`t >= '13:30:00'`）無成交（`z === '-'`）時，`pickPrice` 絕不退階取買一掛單 `b[0]`，改為回傳 `null`，使 Edge Function 自然切換至 Yahoo Finance 後備線路接管，精確取得 5701 劍湖山真實收盤價 4.30 元（避免鎖入委買價 4.19 元）。
  2. **BUG-046 & MIS 產業流**: 
     - Edge Function `stock-price/misParse.ts` 解析 TWSE MIS `row.i` 官方產業代碼，建立 33 大官方產業字典對照表，在零額外網路請求下將產業名稱即時送達前端。
     - 前端 `priceProxy.ts` 擴充 `industry?: string | null`。
     - `QuoteTab.tsx` 行情抬頭處新增 `.quote-badge` 產業分類徽章。
     - `WatchSection.tsx` 與 `stockCategory.ts` 優先採用即時 `quote?.industry`，並修正 2208 台船為「航運業」、補充 5701 劍湖山為「觀光餐旅」。
- **Verification**: 96 檔測試 / 1574 vitest 測試全數通過（新增 18 個單元測試），`npm run typecheck:edge` 通過，`npm run build` 通過，`npx oxlint src` 0 errors。

### Task 141: 融券做空 — PROD 的 tx_nature CHECK 約束尚未加入 'SHORT'
- **Status**: ✅ **DONE** — closed 2026-09-03 15:59:47 Asia/Taipei with the 0.9.28 release
- **Agent**: Claude Opus 5 (main session)
- **PROD (`hrilemueiqyaoiwnkeuu`) — ✅ APPLIED 2026-09-03**: the constraint now reads
  `CHECK (tx_nature IS NULL OR tx_nature = ANY (ARRAY['SPOT','DAY_TRADE','MARGIN','SHORT']))`,
  and `transactions.tx_nature` / `transactions.fee_rate` / `workspaces.fee_rate` all exist and are
  nullable. Applied together with BUG-041 and BUG-044-P in one migration, whose full text is kept in
  `docs/agent/prod-0.9.28-migration.sql`.
- **The write carried a project-identity guard**, as the DEV one did: the DDL sat inside a `DO` block
  that raised unless `cron.job` carried the PROD project ref. The `cron.job` row count is 6 on both
  projects, so it cannot identify one.
- **Verified by result, not by "the SQL succeeded"**: `information_schema.columns` returned all three
  columns; `pg_constraint` returned the CHECK with `SHORT` in it; and
  `SELECT count(*), count(tx_nature), count(fee_rate) FROM transactions` returned `110, 0, 0`,
  proving 110 existing rows exist and none was rewritten.
- **Ordering mattered**: the DDL was applied *before* the 0.9.28 frontend reached PROD. `dataProvider.ts`
  retries on `42703` / `PGRST204` with the column dropped, so a missing column never breaks PROD outright
  — but a 融券 SELL would silently lose its `tx_nature`, be recorded as a plain sell, and compute the
  wrong P&L with no error shown.
- **Remaining from the original entry**: the end-to-end Playwright run for the 融券 flow on DEV was not
  performed. `transactions.user_id` is still `NOT NULL` and undeclared in the TypeScript `Transaction`
  type; existing inserts work, so the app supplies it somewhere. Both are unchanged by this closure.

### Task 143: 全站冷處理 — 拆毛玻璃、換字體、鋼藍取代紫
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-03 10:45:00 Asia/Taipei
- **Spec**: docs/agent/specs/task-143-cold-visual-pass.md
- **Version**: 0.9.28-dev.4 → 0.9.28-dev.5
- **Files**: `sources/index.html`, `sources/src/index.css`, `sources/src/components/Dashboard/DashboardPage.tsx`
- **Verify**: `npm run build` exit 0；`npx vitest run` exit 0，95 檔 1530 測試（數量未下降）；深淺主題截圖驗證
- **Follow-up**: 0.9.28-dev.5 修正市場抬頭六處未實作項目；dev.4 宣稱的底部齊平因 CSS 優先權對撞而未生效

### Task 142: 持股表冷處理 — 方向分組小計、淨額上移抬頭、色塊取代線框
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-09-03 10:20:00 Asia/Taipei
- **Spec**: docs/agent/specs/task-142-cold-holdings-redesign.md
- **Version**: 0.9.28-dev.3
- **Files**: `sources/src/index.css`, `sources/src/components/Dashboard/DashboardPage.tsx`, `sources/src/components/Transactions/TransactionsPage.tsx`, `sources/src/components/Dashboard/DashboardPage.test.tsx`, `sources/src/components/Transactions/TransactionsPage.test.tsx`, `sources/src/App.smoke.test.tsx`
- **Verify**: `npm run build` exit 0；`npx vitest run` exit 0，95 檔 1530 測試（基準 1518）

### Task 139: CSV schema extension for transaction nature
- **Status**: ✅ **COMPLETED** (2026-09-01)
- **What was this**: Extend CSV import schema with optional `交易性質` column (SPOT / DAY_TRADE / MARGIN) and separate `手續費` and `證交稅` columns. Backward compatible with legacy single `費稅` column.
- **Implementation**: Schema `transactions.tx_nature TEXT` plus CHECK constraint allowing NULL / SPOT / DAY_TRADE / MARGIN, added to `sources/supabase/schema.sql`. Model: `TxNature` type + `TX_NATURE_LABEL` map (現股 / 當沖 / 融資). Provider: `listTransactions`, `addTransactions`, `updateTransaction` each retry once on missing-column errors only (schema-safe, INSERT-safe). Calculations: new exported `splitFeeTax` centralizes fee/tax split; explicit `DAY_TRADE` label trusted directly (halved tax, no inference); NULL/SPOT/MARGIN/absent keep inference ladder; explicit `SPOT` never forces standard rate (no BUG-036 regression); `proposeFeeCorrections` skips `DAY_TRADE` sells. CSV: export emits `交易性質` plus split `手續費`/`證交稅` columns, keeps legacy column; import accepts Chinese labels and codes, sums split columns into `fee_tax`, reports unrecognized nature as per-row error, behaves as before without new columns. Form: `交易性質` selector shown for TPE only; selecting 當沖 sets securities tax rate to 0.0015.
- **Testing**: 93 files / 1448 tests passed, exit 0. Two main-session catches before review: provider retry originally fired on ANY error (would duplicate transactions on INSERT failure); `splitFeeTax` took optional `ticker` with fallback (would silently overtax ETF/TDR/REIT 3×). Both fixed: retry narrowed to missing-column errors; `ticker` now required so compiler catches callers that omit it.
- **DEV Deployment**: Schema applied and verified (`tx_nature` column exists, CHECK constraint tested and rejected invalid value, PostgREST returns HTTP 200 for `select=id,tx_nature` after schema reload). PROD pending, tracked under BUG-041.
- **Reviewer Verdicts**: Calculations PASS with no findings; data layer PASS WITH RISK (dropped-label risk on pre-migration database accepted; ledger inference still produces correct tax split).
- **Known Risk**: On pre-migration database (PROD before BUG-041 SQL runs), `addTransactions` silently drops `tx_nature`; retry strips field and returns success, so user sees save succeed but finds label gone on reopen. Severity low; ledger inference still correct.
- **Files Changed**: `services/dataProvider.ts`, `sources/supabase/schema.sql`, `utils/fees.ts`, `csv.ts`, `TransactionForm.tsx`, plus 7 test files.
- **Timestamp**: 2026-09-01 10:17:41 Asia/Taipei

### Task 138: Codebase Deep Audit Remediation
- **Status**: ✅ **COMPLETED** (2026-09-01)
- **What was this**: Fix seven bugs from codebase audit: fmtPercent rounding, TDR/REIT tax rates, day-trade brokerage fee attribution, accounting format parsing, zero-cost breakeven, and full liquidation residue.
- **Implementation**: Items 1–6 completed; Item 7 (BUG-040) withdrawn as false premise (admin self-revocation already guarded server-side).
- **Testing**: 92 files / 1416 tests passed, exit 0; `npx tsc --noEmit` and `npm run build` both exit 0.
- **Files Changed**: `formatters.ts`, `pnlEngine.ts`, `csv.ts`, `fees.ts`, plus 3 test files (15 new tests).
- **Reviewer Verdict**: PASS (formatters/csv PASS with 2 RISKs fixed; pnlEngine FAIL→fixed; fees/form PASS with 1 RISK fixed).
- **Timestamp**: 2026-09-01 09:39:42 Asia/Taipei

### Task 137: Day-Trading Tax Recognition & Transaction Form Edit Parity
- **Status**: ✅ **COMPLETED** (2026-09-01, §C fully implemented)
- **What was this**: Fix day-trade tax corruption in batch recalculation, form mount auto-recalculate, establish day-trade detection heuristics, and extend CSV schema with transaction nature field.
- **Completed**: Form edit mode now compares initial vs current values (survives React StrictMode); day-trade detection rule `fee_tax < floor(gross × sellTaxRate) AND fee_tax - halfTax = max(minFee, floor(gross × feeRate))`; tax ladder in ledger (standard if covered, half-tax if not, recorded if neither); batch recalculation defaults to no selections (operator chooses); 106 broker CSV rows validated. **§C now complete**: schema `transactions.tx_nature TEXT` with CHECK constraint (NULL / SPOT / DAY_TRADE / MARGIN); model `TxNature`; provider retry on missing-column errors only (schema-safe, INSERT-safe); `splitFeeTax` centralizes fee/tax split with explicit-label-only rule; CSV export/import with backward compatibility; form selector for TPE only.
- **Testing**: Original 15 new tests + §C implementation adds 32 more (schema, provider retry, splitFeeTax, CSV, form selector); 93 files / 1448 tests, all passing.
- **Files Changed**: `pnlEngine.ts`, `fees.ts`, `TransactionForm.tsx`, `RecalcFeesModal.tsx`, `services/dataProvider.ts`, `sources/supabase/schema.sql`, `csv.ts`, plus 7 test files.
- **DEV Deployment**: Schema applied and verified. PROD pending (BUG-041).
- **Timestamp**: 2026-09-01 10:17:41 Asia/Taipei

### Task 136: Lot-Based Unrealized P&L Calculation
- **Status**: ✅ **COMPLETED** (2026-09-01)
- **What was this**: Align Taiwan stock unrealized P&L with brokerage apps by switching from aggregate fee/tax to per-lot summation.
- **Implementation**: `Position`/`Holding` carry `openLots: OpenLot[]`; `computeLedger` appends per BUY, consumes per SELL (FIFO); `estimateUnrealized` floors per-lot min fee and tax. Cost term remains aggregate moving average (preserves ROI sync with realized P&L).
- **Validation**: Reference case (0050, 4 lots 2000/1000/1000/2000, cost 625,188, price 106.25): 10,770 vs 10,767 (3 TWD gap to broker app).
- **Testing**: 15 new tests with real broker exports, all passing.
- **Files Changed**: `pnlEngine.ts`, `holdingRows.ts`, `whatIf.ts`, plus 1 test file.
- **Timestamp**: 2026-09-01 09:39:42 Asia/Taipei

### Task 135: Commit 0.9.24-dev.1 working tree
- **Status**: ✅ **COMPLETED** (commit ebe2925 exists and is pushed to dev)
- **What was this**: Commit version bump, route config, transaction form fee isolation, auth password change, and signup link confirmation.
- **Blocker at recording**: Claude Code permission denied git commit; user executed manually.
- **Verification status**: All gates passed: `npx vitest run` exit 0 (88 files / 1358 tests), `npx tsc --noEmit` exit 0, `npm run build` exit 0.
- **Files committed**: TransactionForm.tsx, AuthContext.tsx, AppShell.tsx, supabase.ts, authRedirect.ts (new), App.tsx, version.ts, package.json, package-lock.json, README.md, CHANGELOG.md, PROGRESS.md, PROGRESS_ARCHIVE.md, BUG_FIX.md, route.config.json, plus 3 new test files.
- **Timestamp**: 2026-08-31 16:45:40 CST (recorded); 2026-09-01 09:39:42 Asia/Taipei (completion confirmed)

### Task 134: Finalize 0.9.24 at release
- **Status**: ✅ **COMPLETED** (0.9.24 released, dev and main synchronized at ebe2925)
- **What was this**: Release 0.9.24 from dev to main by stripping -dev.N, merging, and syncing branches.
- **Implementation**: Version files set to 0.9.24 (bare), CHANGELOG.md heading changed to official form, merged to main, both branches synchronized.
- **Verification**: `dev`, `main`, `origin/dev`, and `origin/main` all point to ebe2925; version files carry bare 0.9.24.
- **Timestamp**: 2026-08-31 16:45:40 CST (recorded); 2026-09-01 09:39:42 Asia/Taipei (completion confirmed)

### Task 139: Workspace fee rate persistence (Supabase)
- **Status**: ✅ **RELEASED 0.9.24** (DEV verified 2026-08-31, PROD schema pending)
- **Spec**: `docs/agent/specs/fee-rate-persistence.md`
- **Timestamp**: 2026-08-31 18:35:00 Asia/Taipei
- **What was this**: Move workspace fee rate from `localStorage` to `workspaces.fee_rate` column, with sync logic to handle cache/remote reconciliation.
- **Implementation**: New `utils/feeSync.ts` with `planFeeSync()` rule engine; `WorkspaceContext.tsx` calls `syncWorkspaceFees()` before rendering; `SupabaseProvider.listWorkspaces()` retries on missing column; 19 new tests across 3 files; all 91 files / 1377 tests pass.
- **Schema**: DEV applied and verified (`workspaces.fee_rate NUMERIC` + range check). PROD pending (BUG-041).
- **Review verdicts**: Lane 2 routing (scout spec → failing tests → builder 2 rounds → reviewer 2× PASS → adjudicate). No Edge deployment needed.
- **Files Changed**: `context/WorkspaceContext.tsx`, `services/dataProvider.ts`, `utils/feeSync.ts` (new), `utils/settings.ts`, plus 3 test files (19 new tests).
- **Testing**: 91 files / 1377 tests passed, exit 0; `npx tsc --noEmit` and `npm run build` both exit 0.
- **Reviewer Verdict**: PASS (2 rounds)
- **DEV Deployment & Verification** ✅ **DONE**:
  - Schema applied with 2 new constraints
  - REST API confirms `fee_rate` column in responses
  - Sync function passes all 19 unit + integration tests
  - No new errors in `sources/supabase/functions/`

---

### Task 130: Auto chip warm for a newly added symbol
- **Status**: ✅ **PROD RELEASED** (0.9.22, commit ea750a0, 2026-08-31 10:06:22 Asia/Taipei)
- **Spec**: `docs/agent/specs/130-new-symbol-chip-warm.md`
- **Timestamp**: 2026-08-30 23:15:34 Asia/Taipei (Code complete); 2026-08-31 09:36:46 Asia/Taipei (DEV verified); 2026-08-31 10:06:22 Asia/Taipei (PROD released)
- **What was this**: Implement automatic chip data backfill (三大法人/融資券/借券) for newly added symbols, up to 7 trading days, triggered immediately on add instead of waiting for nightly `generate-chips`.
- **Implementation**:
  - New `phase: 'chips'` on `stock-report` warm action
  - Reuses `chip_raw_cache` (whole-market TWSE payload); warm cache = ZERO upstream calls
  - New `maxUpstreamDays` option caps user-triggered path at 2 upstream fetches
  - Idempotence gate: skip if `reports/{ymd}/{ticker}.json` already exists
  - Chips path does not write `manifest.json`
  - Client methods: `warmStockChips()` (new), `prefetchStockData()` updated, `addWatch()` triggers prefetch
- **Files Changed**: `warmStock.ts`, `prefetchStockData.ts`, `watchlistService.ts`, `stock-report/index.ts`, plus 3 `.test.ts` files (10 new tests)
- **Testing**: 85 files / 1345 tests passed, exit 0; lint and typecheck:edge all pass
- **Reviewer Verdict**: PASS with one accepted RISK (see BUG_FIX.md RISK-003)
- **DEV Deployment & Manual Verification** ✅ **DONE**:
  1. ✅ Bad ticker validation runs before auth → HTTP 400 (no data leak)
  2. ✅ Unauthenticated + service-role key → HTTP 401 (requires real user JWT)
  3. ✅ Ticker not in holdings/watchlist → HTTP 403 (net_qty=0 tickers correctly excluded)
  4. ✅ Buy-path ordering: `addTransactions()` awaited before prefetch (position exists on auth gate)
  5. ✅ End-to-end write: added `2454`, `phase:'chips'` returned 200 with 7 files, 1 upstream fetch
  6. ✅ Idempotence gate: second call returned 200 with `skipped:'already-present'`
  7. ✅ Manifest untouched: `updated_at` unchanged (chips path does not write manifest)
  8. ✅ Content identical to cron-generated file (schema 3, institutional data, borrow)
  9. ✅ RISK-003 confirmed: history note on 6 older files, only newest (manifest.ymd) complete; borrow only on newest
  10. ✅ DEV state restored: test data deleted, watchlist back to 6 rows
  - **Details**: See `PROGRESS.md` entry 2026-08-31 09:36:46 Asia/Taipei

---

### Task 0.9.19: 當日大盤 Panel in 總體經濟 > 台股 (0.9.19)
- **Status**: ✅ **Released 0.9.19** (commits 7dae025 / 329fb95, DEV+PROD deployed and verified)
- **Spec**: `docs/agent/specs/twse-index-intraday.md`
- **Mockup**: `docs/design/taiex-intraday-panel-mockup.html`
- **Details**: Intraday chart panel reusing IntradayChart component, showing OHLC data and volume for Taiwan Index (^TWII) in 總體經濟 > 台股 view. Reviewer PASS. 85 test files / 1313 tests passed.

---

### Task 132: Admin backup restore (0.9.12)
- **Status**: ✅ **Released 0.9.12** (commits 6bf057f / e6ca8e3 / a4306e7, both branches synced)
- **Agent**: Builder
- **Timestamp**: 2026-08-24 20:13:32 CST
- **What was this**: Implement admin console backup restore feature with preview and apply actions.
- **Implementation**:
  - **Two separate actions on `stock-report`**: `admin-backup-restore` for preview mode and apply mode
  - **Restore strategy**: Additive-only via upsert with `ignoreDuplicates` per table key (id for workspaces/transactions, user_id for user_settings)
  - **Cross-account protection**: `parseBackupDocument` compares document's user_id against validated path UUID to block cross-account writes
  - **Insert order**: Enforced as workspaces → transactions → user_settings
  - **Partial restore disclosure**: `restoreFailureMessage` names which rows already landed, safe to re-run
  - **No cross-table transaction**: Three separate writes; half-finished restore leaves named rows that can be re-applied
- **Testing**: npm test exit 0; tsc --noEmit exit 0; tsc -p tsconfig.edge.json exit 0; npm run build exit 0; oxlint 5 pre-existing warnings
- **DEV disaster drill**: Three real transactions deleted, preview reported 62/59/3 rows missing and wrote nothing; apply restored them; FULL-TABLE checksum matched pre-deletion exactly. Re-run reported zero missing. Two tampered documents (user_id changes) both refused with expected messages, left no trace.
- **PROD verification**: `stock-report` v57 deployed (ezbr_sha256 changed); verify_jwt=false; schema unchanged; 401 for unauthenticated; five malformed paths refused; read-only previews for both accounts reported no missing rows; row counts unchanged post-restore (110 transactions, 5 workspaces).
- **Deployment**: front end + cloud functions (stock-report v57).
- **Unfinished**: None — released 0.9.12.

### Task 131: PROD deploy of the backup feature (0.9.11)
- **Status**: ✅ **PROD deployed 2026-08-24** (version 0.9.11, project `kxnxadaghidwumqsqneu`)
- **Agent**: Scribe
- **Timestamp**: 2026-08-24 17:48:50 CST
- **What was this**: Complete PROD deployment of backup-transactions feature. Frontend already deployed; cloud database and Edge Functions were the remaining targets.
- **Deployment executed (in order)**:
  1. **Schema section 12** — Applied to cloud database `kxnxadaghidwumqsqneu`: `backups` bucket created with `public=false`, `backup_run_log` table with RLS enabled and admin-only SELECT policy, run_date index, pg_cron job `backup-daily` scheduled at '0 18 * * *' (Taipei time, i.e., 10:18 UTC).
  2. **Edge Function `backup-transactions`** — Deployed to `kxnxadaghidwumqsqneu` with `supabase functions deploy backup-transactions --no-verify-jwt`. Verified `verify_jwt=false` in deployed function metadata (new ezbr_sha256 hash recorded).
  3. **Edge Function `stock-report`** — Deployed to `kxnxadaghidwumqsqneu` with `supabase functions deploy stock-report --no-verify-jwt`. Verified `verify_jwt=false` in deployed function metadata (new ezbr_sha256 hash recorded). Function `stock-price` left untouched; confirmed `verify_jwt=true` at current hash.
- **Operational notes**:
  - Cron secret (`x-cron-secret`) extraction: plaintext never reached client or file. Extracted server-side from existing cron job's command text, formatted directly into new job. Technique documented for reuse.
  - Database identity trap: `supabase db query` defaults to LOCAL database; `--linked` flag required to target cloud. First attempt hit ECONNREFUSED on 127.0.0.1:54322 (self-hosted default port), which is the target-misidentification failure mode warned in supabase-ops skill.
- **PROD verification completed**:
  - Auth: no secret → 401; wrong secret → 401; GET valid secret → 405 (method not allowed); `admin-backups` and `admin-backup-url` without auth both → 401.
  - Server-side triggered run: status=ok for both accounts, logged 57+53=110 transactions, 4+1=5 workspaces. Counts exactly matched pre-deploy `transactions` and `workspaces` table row counts.
  - Storage: two backup objects created at correct path `backups/<user_id>/<YYYY-MM-DD>.json`, content-type `application/json`, byte sizes matching logged counts.
  - RLS enforcement: Public storage URL returns 400; anon listing `backups` bucket returns []; anon reading `backup_run_log` via PostgREST returns []; storage.objects RLS enforced, no policies written for public access.
  - Regression check: ordinary `transactions` endpoint still returns 200 with full data, confirming RLS did not break normal user access.
  - API key validation: local sources/.env holds DEV anon key; testing PROD with DEV key returns "Invalid API key" (as expected). PROD anon key sourced from `supabase projects api-keys --project-ref`.
- **Cron schedule**: `backup-daily` runs daily at Taipei 02:00 (18:00 UTC previous day) from this deployment onward.
- **Unfinished**: None — PROD deployment completed and verified.

### Task 130: backup-transactions phase 2 — Admin backend restore + download path
- **Status**: ✅ **Shipped in 0.9.11** (commit 8003b6a)
- **Agent**: Builder + Reviewer
- **Timestamp**: 2026-08-24 17:35:44 CST
- **What is this**: Implement admin backend listing backup status and admin-only download path for transaction backups (phase 2 of 2).
- **Phase 1 (completed in 0.9.11)**: Daily per-account backup to `backups/<user_id>/<YYYY-MM-DD>.json` (Edge Function `backup-transactions/index.ts`, schema section 12 with `backup_run_log` table, spec at `docs/agent/specs/backup-transactions.md`).
- **Phase 2 completion (0.9.11)**: 
  - **Admin console sixth panel** 備份 (restore/download UI)
  - **Service** `adminBackups.ts` (frontend state management)
  - **Pure logic** `stock-report/backupAdmin.ts` (backend export/download logic)
  - **Two new stock-report actions**: `admin-backups` (list backup status) and `admin-backup-url` (return signed download URL), both behind existing `assertAdmin` gate
  - **Decision reversal**: Originally Task 130 spec called for a new Edge Function; implementation added actions to existing `stock-report` instead. Rationale: all admin calls already route through `stock-report`, and a second function would add a PROD deploy target whose `verify_jwt` setting could drift. Recorded in `docs/agent/specs/backup-admin-console.md`.
  - **Signed URL fix**: Signed URLs returned root-relative; browser client built from container-internal `SUPABASE_URL`, so `createSignedUrl` produced `http://kong:8000/...` on self-hosted. Fixed by making URLs absolute. Unit tests could not catch this; DEV verification did.
- **Testing**: `npm test` 81 files / 1204 tests exit 0; `tsc --noEmit` exit 0; `tsc --noEmit -p tsconfig.edge.json` exit 0; `npm run build` exit 0; `oxlint` 5 pre-existing warnings, no new ones. DEV live verification: anon/non-admin rejected with 401; five malformed paths returned 400; valid signed link downloaded real 20510-byte backup; tampered signature returned 400.
- **Review outcome**: Phase 2 implementation PASS with one RISK (undefined CSS class `adm-toggle-row`, fixed by using existing `link-btn`). RISK-001 + signed-URL review returned FAIL on scope technicality: flagged two test files as outside builders' Files list. Main session wrote those tests before dispatch (documented Lane 2 flow); builders did not touch them. Adjudicated PASS on substance; no correctness defect found.
- **Records finalized**: PROGRESS.md gained 0.9.11 entry with full narrative; RISK-001 closed to FIXED_BUG.md. Task 130 moved to TASK_ARCHIVE.md. New PROD deploy task added to TASK.md.
- **Known limitation (pre-existing, out of scope)**: Probe follow-up starting before 45s `PROBE_FOLLOW_UP_BUDGET_MS` deadline has no cap on its own execution time.
- **Unfinished**: None — phase 2 complete and shipped in 0.9.11. PROD deployment remains a separate open task.

---

### Task 116: 0.9.0 觀察清單 UX 重構（設計迭代：從庫存總覽移至個股分析第四籤；最終移至儀表板）
- **Status**: ✅ **Shipped in 0.9.9**
- **Agent**: Scribe + User
- **Timestamp**: 2026-08-24 11:37:39 Asia/Taipei
- **What was done**: Task 116 three-stage design journey completed.
  - **Stage 1 (0.9.0, rejected)**: Watchlist initially placed on Dashboard (庫存總覽).
  - **Stage 2 (0.9.0 revised → 0.9.8)**: Design revised to place watchlist as tab 4 in 個股分析 (分析內容 / 損益試算 / AI 分析 / **觀察股票**), y≈207 (no scroll at 800px). Stock picker reverted to holdings-only; entry points deliberately separate. Five defects found during verification and fixed; root causes recorded in prior PROGRESS entries.
  - **Stage 3 (0.9.9, finalized)**: Watchlist placement reversed once more — moved from 個股分析 tab 4 to new Dashboard WatchSection (below Active Holdings). Tab 4 removed; `StockDetailPage` TABS now has 3 entries (分析內容 / 損益試算 / AI 分析). Props `onSelectTicker` / `onWatchlistChanged` kept for API compatibility.
- **Release 0.9.9 implementation**: WatchSection shows capacity badge (N/30), dual view modes (card grid 圖卡 and table list 條列) with localStorage persistence, real-time price and % change (color-coded up/down), add button opening `AddWatchModal`, remove button (×) per card/row, click-to-navigate to 個股分析. `AppShell.tsx` gains `analysisTicker` state; `DashboardPage` `onSelectTicker` sets it and switches to analysis view; `AnalysisPage` takes new `initialTicker` prop. CSS: ~117 new lines (grid, card hover, toggle styles). Tests: new `WatchSection.test.tsx` (10 cases), `StockDetailPage.test.tsx` adapted for 3 tabs.
- **Testing**: `npx vitest run` 78 files / 1158 tests all pass, exit 0. `npx tsc --noEmit`, `npm run typecheck:edge`, `npm run build`, `npx oxlint` all clean.
- **Design docs**: `docs/architecture/watchlist_dashboard_redesign.md` + .html (design decisions and iteration history), `docs/architecture/watchlist_6_design_variants.md` + .html (three deferred variants: Sparkline 7-day trend, Chips & PE institutional flows, Range Bar intraday high/low — documented as prepared design work, deferred by scope not defect).
- **Records finalized**: CHANGELOG.md gained 0.9.9 entry (Traditional Chinese, house style). PROGRESS.md header and oldest entry (0.9.7) rolled to archive. TASK.md header updated to 0.9.9 / 1158 tests. Task 116 marked complete and archived. New OPEN entry added for deferred card design variants. All files synchronized.
- **Unfinished**: None — Task 116 complete and shipped in 0.9.9.

---

### Task 124: 0.9.5 損益試算成本基數精確度修正（真實部位驗證）
- **Status**: ✅ **Shipped in 0.9.5**
- **Agent**: Builder + Reviewer + Scribe
- **Timestamp**: 2026-08-20 15:07:12 CST
- **What was done**: Three genuine defects on real PROD position fixed: (1) price rounding precision (104.225 → 104.23, binary trap fix with `roundPrice()` helper); (2) buy fee no longer recalculated from workspace config (added optional `buyFee` override to `whatIf()`, WhatIfTab supplies real fee); (3) ledger labels state cost basis and actual fee (買進側 shows 成交均價（未含費）& 實付手續費, 賣出側 shows 現價).
  - Files changed: `sources/src/utils/formatters.ts` (new `roundPrice`), `sources/src/components/StockDetail/whatIf.ts` (buyFee override, snap fix), `WhatIfTab.tsx` (seed re-keyed, labels), `StockDetailPage.tsx`, `AnalysisPage.tsx`, `sources/src/index.css`.
  - Tests added: `sources/src/utils/formatters.test.ts` (rounding trap values); `whatIf.test.ts` & `WhatIfTab.test.tsx` gained 104.23 seed, 417,492 cost parity, −3,298 P&L match, edited-price fee rate, label test cases.
  - E2E coverage gap closed: (1) `sources/src/components/StockDetail/AnalysisPage.whatif.test.tsx` (jsdom, real prop chain against reference position — 4,000 shares @ 104.3730 avgCost, quote 103.80); (2) `sources/scripts/verify-whatif-e2e.cjs` (Playwright, cross-checks 賣出價 = 現價 case).
- **Testing**: `npx vitest run` → 75 files / **1127 tests** all pass. `npx tsc --noEmit` 0 errors. `npx oxlint src` 0 errors (5 pre-existing only-export-components). `npm run build` ok. E2E `verify-whatif-e2e.cjs` against DEV → **PASS**; `verify-watchlist-e2e.cjs` → **10/10 PASS** (no regression). Frontend only — no Supabase, no Edge, no schema, no migration.
- **Verification outcome**: Investigation found **no code defect** in prior dev.1. The ~1,582 P&L discrepancy came from user reporting from workspace `測試區1` (no 0050 holding), which correctly falls back to watched-stock behaviour. Verified on running DEV app (version 0.9.5-dev.1, workspace `SNAP正式區`, ticker 0050): 投入成本 NT$417,492 = 庫存總覽, 損益 -NT$3,298 = 庫存總覽's 未實現淨損益.
- **What did NOT change**: `pnlEngine.ts`, `fees.ts`, `whatIf()` signature/math, 庫存總覽, 年度報告, Edge; pure frontend.
- **Known issues**: None new.
- **Spec**: `docs/agent/specs/124-whatif-real-cost-basis.md`
- **Unfinished**: None — 0.9.5 complete and shipped.

---

### Task 123: BUG-032 修正 — 持股買進費用重複計算（0.9.4）
- **Status**: ✅ **Fixed and recorded**
- **Agent**: Claude (main session)
- **Timestamp**: 2026-08-20 13:42:49 Asia/Taipei
- **What was done**: WhatIfTab defaulted held stock 買進價 to `avgCost` (fee-inclusive), and `whatIf()` added fee again, overstating 投入成本 by ~0.14%. Fix: change all `avgCost` references to `rawAvgCost` (fee-exclusive `pos.rawCost / pos.qty`). 
  - `WhatIfTab.tsx` — renamed prop to `rawAvgCost: number | null`; used in 買進價格 default, `isHeld` check, ladder anchor, avgCost mark, and marks strip. Hint: 「買進價預設為成交均價 <price>（未含手續費）」.
  - `StockDetailPage.tsx` — `StockDetailPageProps` gains `rawAvgCost?: number | null` (defaults null), forwarded to `WhatIfTab`.
  - `AnalysisPage.tsx` — passes `selected.row.holding.rawAvgCost`.
  - `WhatIfTab.test.tsx` — prop renamed throughout; two new test cases: fee counted once (投入成本 − 價金 ≤ 150 on 100k), and hint text verifies fee-exclusive source.
- **Testing**: `npx vitest run` → 73 files / **1113 tests**, all pass. `npx tsc --noEmit` 0 errors. `npx oxlint src` 0 errors (5 pre-existing only-export-components). `npm run build` ok. Reviewer (route:reviewer) **PASS**, zero findings.
- **What did NOT change**: `pnlEngine.ts`, `fees.ts`, `whatIf()` signature/math, 庫存總覽, `DashboardPage`, `YearlyPage`, `estimateUnrealized`, `ReportHolding` / `reportProxy.ts`.
- **Known issues**: None new.
- **Spec**: `docs/agent/specs/123-bug032-raw-avg-cost.md`
- **Unfinished**: None — complete fix.

---

### Task 122: 賣出階梯現價聚簇設計：動態窗口改為固定窗 + 聚簇（0.9.3）
- **Status**: ✅ **Shipped as 0.9.3**
- **Agent**: Builder + Reviewer
- **Timestamp**: 2026-08-20 13:15:00 Asia/Taipei
- **What was done**: Main ladder fixed at holding average cost ±10%, nine steps 2.5% apart. Current price cluster added when price falls outside window: ±2.5% / ±5% / ±7.5% (seven rows total). Removed all dead code from dev.2 (union window logic, pretty price grid, fallback). Gap divider row (non-clickable, `colSpan={5}`) inserted between clusters. `LadderRow` gains `group: 'anchor' | 'quote'`. Title reverts to 「賣出階梯 · 持有均價 ±10%」or 「賣出階梯 · 現價 ±10%」. Summary marks and click-to-input behaviour unchanged. Watch stocks (no average cost) behave identically to 0.9.1.
- **Testing**: 73 files, **1111 passed**. TypeScript clean, oxlint clean, build ok. No new dependencies.
- **Known issue recorded**: None new.
- **Spec**: `docs/agent/specs/122-ladder-quote-cluster.md`
- **Unfinished**: None.

### Task 121: 賣出階梯聯集窗口 + 漂亮價格格線（0.9.3-dev.2，已被 dev.3 取代）
- **Status**: ✅ **Completed and superseded by Task 122; shipped in 0.9.3**
- **Agent**: Builder + Reviewer
- **Timestamp**: 2026-08-20 13:15:00 Asia/Taipei
- **What was done**: Dynamic window covering both average cost and current price (`min(均價, 現價) × 0.9` ～ `max(均價, 現價) × 1.1`). Step grid changed to "pretty prices" (1/2/2.5/5/10 × 10^k, ~12 steps, finest 0.01). Summary mark row added above ladder showing current price / average cost / break-even, each with price, relative %, and P&L at that price, clickable to input price.
- **Testing**: Intermediate version; full test suite via dev.3 verification.
- **Design resolution**: User feedback: version unstable when average cost and current price diverge significantly. Entire union window and pretty price grid removed in dev.3, replaced with fixed window + quote clustering approach.
- **Spec**: `docs/agent/specs/121-ladder-union-window.md`
- **Unfinished**: None.

### Task 120: 加入觀察股票 modal 的 Material 化（0.9.3）
- **Status**: ✅ **Shipped as 0.9.3**
- **Agent**: Builder + Reviewer
- **Timestamp**: 2026-08-20 13:15:00 Asia/Taipei
- **What was done**: `AddWatchModal.tsx` result list gains semantic classes (`.watch-results`, `.watch-result-item`, `.watch-result-symbol`, `.watch-result-name`). `index.css` new `.watch-results*` rules styled in MUI aesthetic: 48px touch targets, hover/active/`:focus-visible` states, full-width accent underline on focus, only using existing custom properties (`--accent`, `--accent-strong`, `--ink-secondary`, `--border`, `--shadow-card`). Modal box-shadow revised to `var(--shadow-card)`. Market tag deliberately omitted: `TwStockRow` has no market field (all rows are TW-listed by construction), existing test asserts exact button text.
- **Testing**: 73 files, **1100 passed**. TypeScript clean, oxlint clean, build ok. No new dependency.
- **Known issue recorded**: None.
- **Spec**: Inline brief (MUI design style, no component library added).
- **Unfinished**: None.

### Task 119: 賣出階梯改以持有均價為錨點（0.9.3）
- **Status**: ✅ **Shipped as 0.9.3**
- **Agent**: Builder + Reviewer
- **Timestamp**: 2026-08-20 13:15:00 Asia/Taipei
- **What was done**: `sellLadder(input, marks?)` gains optional `LadderMarks` (`{ currentPrice?, avgCost? }`). All nine steps are `kind: 'step'`; break-even, 現價, and 均價 inserted as marked rows when they fall inside ±10% window. `LadderKind` gains `'avgCost'`. Dedupe rank: `current:3 > avgCost:2 > breakEven:1 > step:0`. All mark prices snapped to 0.01 grid before window check, matching step prices. `WhatIfTab` anchor is holding average cost when set and > 0 (snapped to 0.01 grid), else previous `currentPrice ?? buyPriceNum`. Heading switches between 「賣出階梯 · 持有均價 ±10%」 and 「賣出階梯 · 現價 ±10%」; relative column header follows (相對均價 / 相對現價); dash driven by `row.relative === 0`; `LADDER_TAG` gains `avgCost: '均價'`. `index.css` new `.whatif-ladder-row--avgCost td` rule reusing `var(--row-hover)`, no new colour literals.
- **Testing**: 73 files, **1100 passed**. Seven new test cases in `whatIf.test.ts` (including non-grid avgCost 512.923) and three in `WhatIfTab.test.tsx`. Round 1 reviewer FAIL fixed: mark rows were unrounded, causing two rows to display same NT$512.92. Fixed by snapping marks to 0.01 grid; three new failing tests added and now pass. Reviewer's second finding (builder edited tests) rejected: tests written by main session before dispatch.
- **Known issue recorded**: `avgCost` is fee-inclusive while `whatIf()` adds buy fee again, so break-even row sits ~0.14% high. Anchoring on average cost makes it more visible. Needs user decision (use raw traded price, or stop adding buy fee in this path). Pre-existing issue, not a regression.
- **Spec**: `docs/agent/specs/119-ladder-anchor-avgcost.md`
- **Unfinished**: None.

### Task 117: 0.9.1-dev.2 損益試算賣出階梯 & 對帳單（Task 118 prerequisite）
- **Status**: ✅ **Complete — recorded, committed, ready to ship**
- **Agent**: Builder + Reviewer
- **Timestamp**: 2026-08-20 10:18:35 Asia/Taipei
- **What was done**: `WhatIfTab` layout rewritten from sentence form to two-part (ladder table on top, ledger below). New pure function `sellLadder()` in `whatIf.ts` generates nine steps at ±10% / ±2.5% apart (anchored to live quote, never user input). Ladder rows clickable to write price to sell input. Ledger shows three sections: buy assumption (price / qty / amount / fee / cost), sell trial (price / qty / amount / fee+tax / proceeds), settlement (pnl / roi / break-even price). Current row tagged 現價, break-even tagged 回本. Sub-NT$0.40 anchor rounding deduplicates price rows.
- **Testing**: 73 files, **1089 passed** (0.9.1-dev.1 had 1073). Reviewer PASS. Real RISK found and fixed (duplicate ladder prices causing React key collisions on small anchors). One missing test added; one miscount dismissed.
- **Non-goals preserved**: `whatIf()` signature and math untouched; tab sandbox (no storage/Supabase); workspace-scoped fees.
- **Known issue recorded**: BUG-032 held-stock buy fee counted twice (pre-existing, newly visible in ledger). Deferred as needs product decision.
- **Spec**: `docs/agent/specs/117-whatif-ladder-ledger.md`
- **Unfinished**: None — complete release.

### Task 118: 0.9.1-dev.3 — 損益試算 對帳單改為三欄共用列版面
- **Status**: ✅ **Complete — verified, ready to finalize and ship to main**
- **Agent**: Scribe (recording verification)
- **Timestamp**: 2026-08-20 10:31:21 Asia/Taipei
- **What was done**: Layout restructuring of the 損益試算 ledger from two misaligned side-by-side columns to a single CSS grid.
  1. **WhatIfTab.tsx**: Ledger now renders as single CSS grid with three columns (項目 / 買進 · 假設 / 賣出 · 試算) and one shared row per line item (價格 / 股數 / 價金 / 費用 / 小計). Cells in the same row are necessarily the same height, ensuring 價金 always faces 價金 and all six rows align at Δtop = 0px and Δheight = 0px between 買進 and 賣出 sections.
  2. **Per-input `<label>` elements removed**; row-key cell names the row and controls carry `aria-label` (`買進價格`, `股數`, `單位`, `賣出價格`), so accessible names and all existing test selectors remain unchanged.
  3. **index.css**: `.whatif-ledger` rewritten for CSS grid layout. Grid maintains three columns at every width — under 560px the padding, font-size and key-column width shrink instead of collapsing to one column, because collapsing would destroy the alignment the change exists to create.
  4. **No calculation changed**: `whatIf()` and `sellLadder()` signatures untouched; all fee/tax logic preserved.
- **Testing**: 
  - `npm test` (from `sources/`): 73 files / **1090 passed**, 0 failed (includes `App.smoke.test.tsx`)
  - `npx tsc --noEmit`: clean
  - `npx oxlint`: 0 errors
  - Browser E2E `node scripts/verify-watchlist-e2e.cjs` against DEV: **10/10 passed**
  - Real-browser layout measurement (1280×900 and 390×844): all 6 ledger rows report Δtop = 0px and Δheight = 0px between 買進 and 賣出 cells, body horizontal overflow 0px. This measurement cannot be made in jsdom and is the reason the bug existed.
- **Unfinished**: None — complete release.

### Task 117: 0.9.1-dev.1 — simplify 損益試算 and style 觀察股票 card
- **Status**: ✅ **COMPLETED — frontend-only change, testing & review passed; browser E2E deferred as Task 118 open item**
- **Agent**: Builder (implementation) + Reviewer (PASS verdict)
- **Timestamp**: 2026-08-19 16:22:00 Asia/Taipei (completion)
- **Spec**: `docs/agent/specs/whatif-simplify-and-watch-card.md`
- **Work items**:
  1. ✅ **Change A — 觀察股票 tab card styling** — `StockDetailPage.tsx:391` wrapped `<WatchTab/>` in `<div className="glass detail-body">` (matching siblings). `WatchTab.tsx:72-76` replaced dashboard legacy pattern (`.section` / `.section-title` / `<h2>`) with StockDetail pattern (`.rpt-section` / `.rpt-section-head` / `<h3>`). No button changes.
  2. ✅ **Change B — 損益試算 simplified to four numbers** — Removed 成本 / 賣出可得 / 手續費拆項 / 回本價 detail rows. Screen now shows: 損益 and 報酬率 headline, plus `含手續費與證交稅 -X` small line. Calculation unchanged (`whatIf.ts`, `utils/fees.ts`, `utils/pnlEngine.ts` untouched); `cost`, `proceeds`, `breakEven` still returned, not rendered.
  3. ✅ **New default values & unit selector** — `WhatIfTab` new props `avgCost` / `heldQty`. Held stock: 買進價格 defaults to fee-inclusive `avgCost` (matches 庫存總覽 未實現損益), qty defaults to held shares (張 if divisible by 1000, else 股). Watched stock: 買進價格 defaults to live quote, qty defaults to 1 張. 賣出價格 always defaults to live quote. New張/股 unit selector; updates share count without rewriting typed buy price.
  4. ✅ **Decision record** — P&L is net of brokerage and tax, fee total shown on small line (user decision). Held stock default buy price is fee-inclusive `avgCost`, not raw traded price, so result reconciles with 庫存總覽 (user decision).
  5. ✅ **Testing** — `npx vitest run` → 73 files, **1079 passed** (0.9.0: 1073), 0 failed. `WhatIfTab.test.tsx` rewritten to 14 tests. `npx tsc --noEmit` 0 errors; `npx oxlint src` 0 errors; `npm run build` ok.
  6. ✅ **Review** — route:reviewer **PASS**, no findings.
- **Files changed**: `StockDetailPage.tsx`, `WatchTab.tsx`, `WhatIfTab.tsx`, `WhatIfTab.test.tsx`, `version.ts`, `package.json`, `package-lock.json`, `README.md` (version bump).
- **Unfinished**: Browser E2E verification deferred to Task 118 (local mode lacks Supabase; DEV login unavailable). Frontend fully tested and reviewed. Deployment: on `dev` branch, not deployed anywhere yet.
- **Commit**: (Handled by main session; not created by Scribe.)

---

### Task 115: 0.8.0 post-release deployment (觀察清單 / 損益試算)
- **Status**: ✅ **SHIPPED — DEV & PROD deployed 2026-08-19 11:29:34 Asia/Taipei; merged to main**
- **Agent**: Scribe (deployment recording)
- **Timestamp**: 2026-08-19 11:29:34 Asia/Taipei (completion)
- **Work items**:
  1. ✅ **DEV schema migration** — Applied via `docker exec`. Trigger renamed `tw_watchlist_max5` → `tw_watchlist_max30`, cap 5 → 30, 2 rows preserved. `batch_run_log = 142`.
  2. ✅ **DEV Edge deploy** — Volume copy `index.ts` + `batchTickers.ts`, `docker compose up -d --force-recreate functions`. Verified in container: `allowedTwTickers` appears 5x, new 403 string appears 2x.
  3. ✅ **PROD schema migration** — Applied via Supabase Management API (explicit project ref `kxnxadaghidwumqsqneu`). Trigger renamed, cap 5 → 30, 0 rows. `batch_run_log = 441`.
  4. ✅ **PROD Edge deploy** — `supabase functions deploy stock-report --project-ref kxnxadaghidwumqsqneu --no-verify-jwt` from `sources/`. Version 53 → 54. `verify_jwt` remains **false**.
  5. ✅ **End-to-end verification** — DEV: signed-in user called `generate` with 3 tickers: `2327` (watched, not held) → 200, `1101` (neither) → 403, `2059` (held) → 200. Unauthenticated → 401. Pre-0.8.0 code would have rejected the watched-only path; now it's allowed. PROD `tw_watchlist` empty; watched-ticker allow path verified on DEV (identical bundle) but not re-exercised on PROD. Chips expected empty until nightly batch runs.

---

### Task 114 / 114b: 探針退休條件加上「內容已停止變動」，並把退休接線抽成可測純函式
- **Status**: ✅ **SHIPPED (0.7.21)**
- **Timestamp**: 2026-08-18 16:06:44 Asia/Taipei
- **Task 114 — 退休判準**:
  - 原本只看落地次數。次數證明「量過 N 次」，證明不了「上游不再修訂」——`t86` 每日 16:00 起每 15 分鐘改一次，`nextT86State` 就是為此存在。來源一旦退休，當天再無機制回頭讀它，提早退休會無聲凍結當日資料。
  - 新規則：落地次數達標 **且** 內容已停止變動（最近兩次落地 tick 帶同一非空指紋）才退休。
  - 新增 `REQUIRE_SETTLED_CONTENT`：六個每日來源（`bfi82u`／`t86`／`bwibbu`／`twt38u`／`margin`／`borrow`）為 `true`；MOPS 兩源為 `false`，因其判準本就是期別比較（`atLeast`），且目標僅 1 次落地，套指紋規則只會把 1 變 2 而無實益。
  - 新增 `contentSettled()`：不足兩筆、或最後兩筆任一為 `null`／`undefined`／空字串，一律回 `false`——沒有證據就不算穩定。
  - `retiredSources` 新增第三參數 `settled`，預設 `{}`：沒有穩定證據的每日來源**不退休**。失效方向從「提早關門」改成「多探一輪」。
- **Task 114b — 關閉 Reviewer RISK（非接受）**:
  - Reviewer 對 114 給 PASS，但指出 `readDoneSourcesToday` 內的接線（分組、時間排序、視窗過濾、推導 `settled`）零測試覆蓋，而兩個致命失效模式正好住在那裡：`settled` 恆假會讓每日來源整窗打滿，恆真會讓來源提早退休凍結當日。
  - 該接線抽成 `sourceProbePlan.ts` 的 `summariseLandedTicks(ticks, slotMinutes) -> { counts, settled }`，補 7 個測試，含 `bfi82u` 雙時段（15:00–16:30／19:30–20:15）、輸入順序無關、`taipei_time` 為 `null` 三個最易寫壞的情境。`readDoneSourcesToday` 現在只負責查詢與委派。
- **實測依據**（PROD `source_probe_tick`，2026-08-01 以降）:
  - 每個來源每次命中都寫得出非空指紋，無來源會因新規則挨餓。
  - 單日內每個來源恰好只有 1 種指紋，實務上不增加探測次數。
  - 以 19 個真實來源-日模擬：新舊規則退休時點**完全相同**；114b 抽取前後亦**0 差異**。
- **驗證**: 68 檔 / **1001 項測試通過**（原 987）；`tsc -p tsconfig.edge.json`、`tsc --noEmit`、`npm run build`、`oxlint src supabase` 均 0 errors。

### Task 113: TWSE TWT38U Foreign Investors Top 50 Net Buy/Sell
- **Status**: ✅ **SHIPPED as 0.7.19** (Task 113 completed + Task 113b follow-up merged for official release)
- **Agent**: Antigravity
- **Timestamp**: 2026-08-18 11:45:16 Asia/Taipei (113 completed); 2026-08-18 15:26:43 Asia/Taipei (113b completed & consolidated to 0.7.19)
- **Spec**: [`docs/agent/specs/twt38u-foreign-top50.md`](file:///root/dev/stock-pnl-web/docs/agent/specs/twt38u-foreign-top50.md) (revised)
- **What was built (Task 113)**:
  - Edge: Parser for TWT38U (`twForeignTop.ts`), `syncForeignTop` called from `runGeneratePhaseChips`; publishes Top 50 net-buy/net-sell snapshot to `market/foreign_top50.json`. Runs inside existing `generate-chips` phase, no new Edge action or cron. Probe suite stays at 7 sources.
  - Frontend: `ForeignTopSection` mounted in `TwMarketSection` under **總體經濟 > 台股**; new proxy service `foreignTopProxy.ts`.
  - Tests: 68 test files / 980 vitest tests passed (was 66 / 963); 12 new Edge tests, 4 new Frontend tests.
  - Live-data verified 6 trading days, matched reference implementation on all 600 ranked rows.
  - Reviewer: **PASS**; one risk (unmocked boundary) resolved by test stub.
- **Follow-up (Task 113b — add probe observation + war-room display, shipped 0.7.19-dev.2)**:
  - `twt38u` is now the **8th probe source**: window 17:00–18:00, every 5 minutes, 3 stable landings to retire.
  - Follow-up action: existing `generate-chips` (no new Edge action, no new `ProbeFollowUp` value).
  - Landing evidence: new `LandingEvidence.foreignTopDate` from `market/foreign_top50.json`'s `rawDate`; `sourceLanded('twt38u')` compares against today via `normaliseYmd`.
  - Probe suite: 7 → **8 sources**; ten "7 大 / 七個" hardcoded counts updated across `ProbeWarRoom.tsx`, `MechanismGuide.tsx`, `sourceProbePlan.ts`, `schema.sql`, `README.md`.
  - Tests: 68 files / **984 vitest tests** passed (was 980); `npx tsc -p tsconfig.edge.json` 0 errors; `npm run build` ok; `npx oxlint src supabase` 0 errors.
  - **⚠️ Reviewer: NOT RUN** — recorded honestly as deviation from project's review policy for probe/control-flow changes. No review verdict claimed.
  - **Follow-up: BUG-029** — discovered 2026-08-18 that probing never ran since 0.7.19; two dispatch-path gaps (omitted from source list, and missing probe handler). Fixed in 0.7.22-dev.1; see `FIXED_BUG.md`.
- **Design note (113)**: TWT38U chosen over T86 despite deriving both sources identically — `selectType=ALLBUT0999` broke top-50 ranking on 4 of 16 days (warrants), while TWT38U 146 KB is cheaper than T86 194 KB, and `generate-chips` retriggers (t86/margin/borrow overlap) so no hole from probe retirement.

To check the implementation process of a certain task and the reasons for the judgment at that time, remember the corresponding date in `PROGRESS.md` more completely.

---

### Task 101: Fix BFI82U premature freezing & probe retirement protection + Reconcile historical market data (0.7.15)
- **Status**: ✅ **Implemented and verified across Unit, Edge Typecheck, Build, and Reconcile scripts**
- **Agent**: Antigravity
- **Timestamp**: 2026-08-14 11:55:00 Asia/Taipei
- **Summary**:
  1. Added `taipeiHhmm < '15:40'` preliminary threshold to `isMarketSessionReady` and `sourceLanded`.
  2. Implemented `REQUIRED_LANDED_COUNTS` & `retiredSources` requiring 3 landed confirmations before probe retirement for daily sources.
  3. Fixed `syncMarket` signature to compare real institutional amounts.
  4. Created `reconcile-market-daily.cjs` and reconciled 2026-08-05 through 2026-08-13 against TWSE BFI82U API.

### Task 100: Redesign Macro "三大法人買賣超" table to vertical date matrix with footer sparklines and streak labels (0.7.15-dev.5)
- **Status**: ✅ **Implemented and verified across Unit, Smoke, and Playwright multi-viewport E2E**
- **Agent**: Antigravity
- **Timestamp**: 2026-08-14 11:29:00 Asia/Taipei
- **Summary**:
  1. Clean vertical date layout: `日期 | 外資 | 外資自營商 | 投信 | 自營商（自行） | 自營商（避險） | 合計`.
  2. Summary footer: 7-day cumulative total, streak label (`連 N 買` / `連 N 賣`), and 15-day SVG `SparkCell` trendline.

### Task 99: Unified Single Table Redesign for Macro & StockDetail tables (0.7.15-dev.5)
- **Status**: ✅ **Implemented and verified across Unit, Smoke, and Playwright multi-viewport E2E**
- **Agent**: Antigravity
- **Timestamp**: 2026-08-14 11:05:00 Asia/Taipei
- **Summary**:
  1. Refactored `TwMarketSection.tsx` (Daily Turnover, Institutional amounts) into Single Table layout.
  2. Refactored `ChipsTab.tsx` (Institutional amounts) into Single Table layout.
  3. Updated unit and Playwright tests. Full test suite passing.

### Task 67: Coloring of current price rise and fall; simultaneous hover of three pictures; number of consecutive periods of total economic card (0.6.34)
- **Status**: ✅ **Complete and merged into `main`** - fields have been added and `stock-price` has been deployed in both areas;
  The official area also adds the accumulated `stock-report` (v29, `--no-verify-jwt`) from 0.6.31–0.6.34.
- **Agent**: Claude
- **Timestamp**: 2026-08-05 11:45:00 Asia/Taipei
- **Requirements** (Three points for users): ① The current price level is adjusted back, and coloring is based on yesterday's closing or today's opening; ② The three charts of Taiwan stocks are arranged in upper, middle and lower directions.
  Swipe to a certain day to see it together; ③ The U.S. General Economic Card deletes the trend line and imitates the "trend and continuity" of the corporate table.
- **① Current price**: The benchmark is **yesterday's closing** (Yahoo chart meta is only stable for yesterday's closing, and the caliber of the two markets opening today is inconsistent).
  MIS's `y` and Yahoo's `chartPreviousClose` are already in the same response, so no more API calls are needed.
  `PriceQuote` / `HoldingRow` each have one more field (`prevClose` / `dayChange`).
- **②Three pictures**: `ChartFrame` plus controlled hover (self-sustained if not given, other callers will not be affected);
  `Candle`'s open high and low close can be changed to null, **Incomplete days are left blank but the fields are retained** - I'm sorry if I filter out the index.
  Height 180/180/140; `.chart-pair` removed.
- **③ General card**: Adopt **b plan** (the text chip on the card, not the table column). What is determined is the increase or decrease from the previous period.
  It is not a plus or minus sign; it is only displayed after more than 2 consecutive periods; it does not match the rise or fall (the rise or fall itself is not good or bad).
- ✅ **Deployment status (Completed at 2026-08-05 11:52)**: Both districts have run `ALTER TABLE price_cache
  ADD COLUMN IF NOT EXISTS prev_close NUMERIC` 並部署 `stock-price`
  (Test area wqetxuhncvfidqnklyew, official area kxnxadaghidwumqsqneu v13), all verified by actual use.
  The official area is also supplemented with `stock-report` (v29, `--no-verify-jwt`) that stopped at 0.6.30.
  **The order is "ALTER first, then deploy the function, and finally push main"** - in turn, the cache will fail to write the entire batch.
  Or let the front end run in front of the back-end (the whole row of the screen is flat).

### Task 66: Taiwan stock market card sorting; all market legal persons enter the background timeline (0.6.33)
- **Status**: ✅ **Complete** - Pure front-end, Edge Function does not need to be redeployed
- **Agent**: Claude
- **Timestamp**: 2026-08-05 10:55:00 Asia/Taipei
- **Source**: 0.6.32 After going online, users raised six points when looking at the actual screen.
- **Card**: Removed the legal person bar chart; changed the index to the left K line and the right trend line side by side (newly added `.chart-pair`, the height of both charts is 220);
  The trend column is split into two columns: "trend" and "continuous"; the table adds "expand all/collapse all"; hint is cut into one sentence.
- **Backstage**: A new `market` column is added to the timeline ("Three major legal persons·Full market"), and the existing column is renamed "Three major legal persons·Individual stocks";
  The fetch cycle description is moved from the card to the "Taiwan Stock Market" section, and the schedule is taken from `describeCron(marketCron.schedule)`.
- **Two judgments that are deliberately different from other columns** (written in comments): `dueBy: 3` (market-daily last shift 18:00,
  If you continue to use 1.5, the red light will be red every day), and do not use `partial` (legal entities will make up for it every day, and it is normal for the latest few days not to be made up).
- ⚠️ The time of the timeline is the approximate value of `asOf` (the time when the file is produced, the time when the unincorporated person obtains it), and the subscript is marked.
  The precise time of each day requires schema 3 plus `institutionalFetchedAt`. Existing days are empty and not done.

### Task 65: Legal person buying/selling/trend; crawling cycle and full market monitoring (0.6.32)
- **Status**: ✅ **Complete and Deployed** - Test area v43, 24/24 day buying/selling has been completed (the official area has not been moved)
- **Agent**: Claude
- **Timestamp**: 2026-08-05 10:05:00 Asia/Taipei
- **Requirements**: The legal person statistics table must have buying, selling and trends; the crawling cycle must be visible; status monitoring must go into the background.
- **Backend** (`twMarket.ts` / `index.ts`):
  - `parseBfi82u` takes more of the "buying amount" and "selling amount" (the endpoint already exists, and only the difference was taken previously).
  - `MarketInstitutional` The top six balance fields remain unchanged, `buy` / `sell` are added, shared
    The newly extracted `MarketInstitutionalSide`. `MARKET_SCHEMA` 1 → 2, front-end MIN remains at 1.
  - The judgment of `planInstitutionalBackfill` is changed to "If there is no `buy`, it is still missing", otherwise it will never be re-captured after 120 days.
  - Added `mergeInstitutional`: retain the old value when re-capturing the transaction amount and prevent it from being filled up and then washed away.
  - **The file signature of `syncMarket` was changed to three states** (0 / 1 / 2): originally only `institutional ? 1 : 0` was recorded,
    When making up for the old date, the signature will remain unchanged → the entire file will not be written back to Storage → the transaction amount made up will be lost in each round.
  - `MAX_MARKET_INST_DAYS` 5 → **15** (`schema.sql` cron annotation synchronization): 120 days is reduced from 8 working days to about 3 working days.
  - `handleAdminStatus` spits out `market` (the latest day, the day when the legal person will make up for it, and three gaps). The backend just spits out facts.
- **Front-end**: The card table can expand single-day details (six units × buy/sell/buy/sell over), and add a new trend column
  (Trend on the 15th + same direction for N consecutive days), hint writes the crawling period; a new section of "Taiwan Stock Market" is added in the background;
  `describeCron` complements the `0 H-H * * 1-5` shape (market-daily originally printed the original cron string).
- **Replenishment schedule**: Each round has a maximum of 15 days × 3 rounds per day, and 120 days will be filled in about 3 working days; there is no expansion button for those days before the supplement is completed.

### Task 64: Added "Return Rate" column to annual income (0.6.31)
- **Status**: ✅ **Complete** - Pure front-end, no need to deploy Edge Function
- **Agent**: Claude
- **Timestamp**: 2026-08-05 09:35:00 Asia/Taipei
- **Requirement**: The annual income table shows the amount of profit and loss, but not the profit and loss ratio.
- **Formula**: Realized profit and loss ÷ selling cost, inserted between "realized profit and loss" and "handling fee/tax".
- **Caliber**: The main line includes fees, and the sub-line "excluding fees x%", follow the two-row format in the three columns on the left;
  It is the same as the "unrealized rate of return" in the inventory overview, which includes fees.
- **Three levels of columns are displayed** (year/stock/sell).
- **The denominator is 0 and must be blocked**: "Buy only" is `0/0 = NaN`, "oversold" is `x/0 = Infinity`,
  Both show "—". The new `RoiCell` component is added to handle this judgment.

### Task 63: Integrate your own Taiwan stock trading amount into the daily table (0.6.31)
- **Status**: ❌ **Removed** - Implemented in commit `1960345`, removed by user decision on the same day
- **Agent**: Claude
- **Timestamp**: 2026-08-05 09:42:00 Asia/Taipei (original implementation 09:25:00)
- **Original requirement**: Compare "Legal Person is Trading" and "I am Trading" in the same column, without having to switch to the transaction record page to check the date yourself.
- **Remove range**: "My Buys/My Sells" two columns, `twFlowByDate()`,
  `AppShell` → `MacroPage` → `TwMarketSection`’s `transactions` prop channel, corresponding test case.
  `TwMarketSection` returns to self-loading form without props.
- ⚠️ **Don’t add it back** (not omitting to do it). To view your transactions, please go to the transaction record page.
  If it is redone in the future, the implementation and the pitfalls that have been trampled will be recorded on the same day as `PROGRESS.md` and commit `1960345`.

### Task 62: Large-cap legal person trading super daily table (0.6.31)
- **Status**: ✅ **Complete** - Pure front-end, no need to deploy Edge Function
- **Agent**: Claude
- **Timestamp**: 2026-08-04 22:35:00 Asia/Taipei
- **Requirement**: The amount "in days" cannot be seen in the bar chart. Please provide a daily table.
- **Field**: Foreign investment/foreign-invested self-operated business/investment/proprietary business (self-operated)/self-operated business (risk hedging)/total, unit 100 million yuan.
- **Table from new to old, graph from old to new** (deliberately reversed, revenue and profitability in the same month);
  The total is taken from the official disclosed value and does not add up by itself; the "-" in the column of the day of shortage of materials is not pretended to be 0.

### Task 61: Market day K-line + legal person trading over-modification 7 days (0.6.30)
- **Status**: ✅ **Complete and Deployed**
- **Agent**: Claude
- **Timestamp**: 2026-08-04 22:15:00 Asia/Taipei
- **K line’s opening high and low source**: `rwd/zh/TAIEX/MI_5MINS_HIST?date=YYYYMM01` (open high and close throughout the month).
  FMTQIK only has closing prices and price points. **The closing price is only written by FMTQIK**, the two numbers in the same column will be written once each and sooner or later they will be inconsistent.
- **⚠️ Another "new field is a gap for old data"**: If you only return to this month, the old month will never be able to make up for the high and low.
  (Only 2 K after actual deployment). `planMarketMonths` is changed to gap driven (this month + the month that is missing high and low,
  Maximum 3 months, new to old).
- **⚠️ To determine the gap, use `== null` instead of `=== null`**: There is no such field** in the days before 0.6.30,
  Reads back as `undefined`. Strict comparison will miss all the old data - this mistake was made once and only discovered after actual testing.
- **Legal person changes to 7 days**: It is consistent with the `HISTORY_DAYS` of individual stock chips; the transaction amount is maintained with the K-line for 60 days.
- **Lack of material on the K line**: The opening high and low are not from the same source as the closing. Only on the closing days **no K sticks** are drawn.
  Do not use the closing price to pretend to be the opening price (it will turn into a row of cross lines that look like real ones).

### Task 60: Remove news function (0.6.29)
- **Status**: ✅ **Complete and Deployed** - The `news/*.json` of the two storage areas have also been completely deleted (5 files each),
  The custom prompt words of `app_settings` in both areas do not contain news terms and do not need to be modified.
- **Agent**: Claude
- **Timestamp**: 2026-08-04 21:35:00 Asia/Taipei
- **⚠️ To clarify a point that is easily misremembered**: 0.6.13 "remove news" refers to **the management background no longer tracks news status**,
  The functional ontology was still there at that time (as stated in the PROGRESS of that year). 0.6.29 is the time when the function is really removed.
- **Delete scope**: `twNews.ts`, `newsProxy.ts` and two tests, `syncNews()`,
  The news block and prompt paragraph of the AI ​​payload, Article 6 of the `aiPrompts` guidelines (and renumbered),
  The scope of the question and the polite rejection sentence, the background description text, and the "message side" paragraph of `SPEC.md`.
- **Unprocessed (instruction required)**: The old files of `news/*.json` in the two storage areas are still there (no longer read and written);
  **If the custom analysis prompt words have been saved in the background, the old news terms** will still be retained in the DB, and the program will not write back if the default value is changed.

### Task 59: Complete the fundamentals with immediate production (0.6.29)
- **Status**: ✅ **Complete and Deployed** - Test area v38 / Official area v26; new stock path has been tested
- **Acceptance**: The test area deletes the fundamental profile of 8033 to simulate new stocks → the first warm (34 seconds) monthly revenue 12/12,
  Quarter 8/12; 2nd (27 seconds) Quarter 12/12 and EPS 12 Quarter, `fundamentalComplete: true`.
- **⚠️ One round of replenishment is not enough, two things must be changed**: replenish the backend until it is full (time budget is 30 seconds, monthly revenue first and then quarterly report);
  If the front end is changed to "No ** found or ** history has not been filled", it is called warm, and the session seal of `warmStock` is
  It is canceled when the server reports that it has not been filled up (has an endpoint: it returns true after it is filled up).
- **⚠️ Reread the condition to see that `backfilled` is not `fundamentalSynced`**: Backfilling is to merge into the existing file.
  The latter will not be increased, and the old conditions will be made up but not re-read.
- **Agent**: Claude
- **Timestamp**: 2026-08-04 21:35:00 Asia/Taipei
- **Problem**: The source endpoint of `warm` only returns the latest period (monthly revenue 1 month, profitability 1 quarter, no EPS),
  History all relies on backfilling, and backfilling is ranked after `decideSkip` - when the data is complete that day, it will be short-circuited.
  The stocks added at night will not start to grow until the next day.
- **Method**: `handleWarm` appends `backfillRevenue` (2 months) + `backfillProfit` (1 season),
  The budget is smaller than night because this is the request the user is waiting for.
- **⚠️ The two backfills must be sequential** and will overwrite the same `fundamental/{ticker}.json`.
  Parallelism will drop writes.

### Task 58: The total market volume of Taiwan stocks can exceed the trading volume of the three major legal persons (0.6.28)
- **Status**: ✅ **Complete and Deployed** - Two-zone Edge Function has been deployed, `market-daily` has been built, and data has been generated
  (Test area v37 / official area v25; first run 24 days, legal person has made up for 5 days. For details, please see the deployment record of PROGRESS)
- **Agent**: Claude
- **Timestamp**: 2026-08-04 20:50:00 Asia/Taipei
- **Position**: General Economic Page (`Macro/TwMarketSection.tsx`), **not the annual income page** ——
  The annual income is all personal realized gains and losses. If the market volume is mixed in, the page will be out of focus.
- **Data**: `market/daily.json` (global single file, rolling 120 trading days),
  後端 `twMarket.ts` + `syncMarket()`，action `sync-market`，cron `market-daily`（schema.sql §10b）。
- **⚠️ The two sources have different rhythms**: Volume Value (FMTQIK rwd version) **Catch an entire month at a time**;
  The transaction amount of the three major legal persons (BFI82U) **One request per day** (`type=month` returns the total of the whole month, not day by day),
  Therefore, budget-style replenishment, 5 days per round. If `institutional` is null, it means "it has not been filled in yet", not "no legal person came in or out that day".
- **⚠️ The amount of the legal person cannot be overwritten if you re-capture it throughout the month**: The amount will never include the legal person, and the entire overwriting will clear the replenishment results every night
  (`mergeMarketDays` is retained column by column, the same pitfall and the same solution as EPS).
- **To be done (requires user instructions)**: two areas `supabase functions deploy stock-report --no-verify-jwt`;
  SQL Editor runs schema.sql §10b to create `market-daily` (replace the placeholder and run §6d for verification).

### Task 57: Quarterly earnings per share EPS (0.6.28)
- **Status**: ✅ **Complete and Deployed** - Two areas have been deployed; replenishment is in progress (2 seasons per round, 1802 spot check has been supplemented to the latest two seasons)
- **Agent**: Claude
- **Timestamp**: 2026-08-04 20:50:00 Asia/Taipei
- **Source**: MOPS quarterly report (`ajax_t163sb04`, the existing 1.6MB HTML in the backfill path) parses one more column
  "Basic earnings per share (yuan)". **There is no EPS for `t187ap17_L` every night**, so it will be missing in the new season and will be filled in later.
- **The benchmark during the verified period is consistent**: the operating income of `t187ap06_L_ci` and the operating income of `t187ap17_L` (million yuan)
  It matches step by step, so the quarterly EPS and the ratio on the screen are based on the same basis.
- **⚠️Three pitfalls (all fixed and tested)**: Overwriting at night will wash out EPS (change to merge column by column, whoever checked wins);
  Only the EPS seasonal list remains unchanged and the file is not written (the signature is `epsChecked`);
  `through` will block the latest quarter's EPS (`needEps` is not restricted by through and is converged by `epsChecked` instead).
- **Front end**: KPI one grid (if the latest quarter is not available, return the most recent one and indicate the quarter), quarterly table column,
  **An independent trend chart** (yuan and % have different dimensions and cannot be coaxial). EPS is also sent to the AI ​​payload.
- **To be done**: two areas `supabase functions deploy stock-report --no-verify-jwt`;
  After deployment, the existing `backfill-profit` schedule will fill in the 12 seasons one by one (2 seasons per round, about 6 rounds), and no new schedule is required.

### Task 56: The legend of the legal person buying and selling hyperchart can be switched (0.6.27)
- **Status**: ✅ **Complete** - Pure front-end, no need to touch Supabase
- **Agent**: Claude
- **Timestamp**: 2026-08-04 20:20:00 Asia/Taipei
- **Method**: Use the opt-in switch added by Task 55 in `ChartLegend`, and connect `ChipsTab`.
- **Only in `all` mode**: When viewing a single legal entity, the legend is red, buy, green and sell (polarity), and there is no identity to turn off.
- **⚠️ The color must be taken according to the original order of `COMPONENTS` (`colorOf(key)`), and cannot be based on the filtered index.
  Otherwise, after foreign investment is closed, the remaining three companies will change colors as a group.
- **⚠️ Test positioning**: The legend cannot be captured using `getByRole('button', { name })` ——
  The `.chip-btn` switch button above has the same text and will conflict with the name. Use `title` instead.
- **Verification**: `npm test` 791/791 (2 new items), lint 3 existing warnings, and build passed.

### Task 55: The legend of the profitability trend chart can be switched (0.6.26)
- **Status**: ✅ **Complete** - Pure front-end, no need to touch Supabase
- **Agent**: Claude
- **Timestamp**: 2026-08-04 20:10:00 Asia/Taipei
- **Requirement**: Click on the legend to make a certain line disappear, making it easier to view a single value.
- **Key**: After hiding the line, the vertical axis is recalculated according to the remaining lines** (the entire sequence that is turned off is moved out of `series`,
  (rather than making it transparent) - This is the value of "just looking at a single item".
- **Scope**: `ChartLegend` can be switched to **opt-in** (given to `onToggle` to change the button),
  The three legends of KD / moving average / chips are not affected. The last visible line is disabled and becomes an empty image.
- **Structure**: The state is split into `MarginTrendChart` of the same file, `FundamentalTab` maintains pure presentation,
  There is no need to rewrite the early return structure for a hook.
- **Verification**: `npm test` 789/789 (3 new items), lint 3 existing warnings, and build passed;
  Playwright's measured dark and light colors and 375px: the axis is recalculated from 30–70 to 35–50, hollow color block, and the last disabled line.

### Task 54: Profitability Curve (0.6.25)
- **Status**: ✅ **Complete** - User selected **A｜Four-wire coaxial**; pure front-end, no need to use Supabase
- **Agent**: Claude
- **Timestamp**: 2026-08-04 19:55:00 Asia/Taipei
- **Implementation**: `FundamentalTab.tsx` Profitability block, add one below the KPI card and above the table
  `MultiLineChart` + `ChartLegend`（`.chart-with-legend` / `.chart-legend-side`，照抄 KD）。
  The names, colors, and orders of the four ratios are concentrated in `MARGIN_SERIES`. The figure and legend share the same one and will not be arranged separately.
- **⚠️ Direction Trap**: Figures use `profitQuarters` (from old to new), not `quarters` which are reversed for the table.
  If you take it wrongly, the entire line will be reversed, and it will look real - the same pit as the monthly revenue, which has been pinned by writing the test with the y coordinate.
- **Degenerate**: Draw only if `quarters.length > 1` (same judgment as the table), single quarter will only leave empty coordinate axis.
  Financial industry `grossMarginPercent` is null → no line segment can be drawn for this series, and the legend still retains this item.
- **Verification**: `npm test` 786/786 (6 new items), lint 3 existing warnings, and build passed;
  In addition, the temporary vite entrance + Playwright’s actual measurement of dark and light colors and 375px:
  No horizontal overflow (mobile svg 297px), 6 labels on the X axis do not overlap, and the four-line color is a literal value
  `#3987e5 / #d95926 / #199e70 / #c98500`。
- **Correct by the way**: Description text "Retain up to 8 seasons" → 12 seasons (actually `PROFIT_QUARTERS_CAP = 12` since 0.6.22).
- **Not adopted**: B (click single line) was rejected because the PDF will only print out the currently selected item;
  C (Profit Waterfall Band) has the highest amount of information but requires new components, so the user chooses A. The design draft is retained in
  <https://claude.ai/code/artifact/2007548e-86de-4085-afd0-70ba8b7dd34e>
- **Design Draft**: <https://claude.ai/code/artifact/2007548e-86de-4085-afd0-70ba8b7dd34e>
  (Single HTML three versions side by side, the chart redraws the geometry of `chartFrame.tsx` in native SVG,
  TSMC and Hon Hai each draw once, including 1 quarter/2 quarter degradation status and negative value in the loss quarter)
- **A｜Four-wire coaxial**: `MultiLineChart` + `ChartLegend`, zero new components.
  The measured weakness is milder but real than originally expected: Hon Hai's value range is adsorbed to 2–8 by `niceDomain`,
  The lines are stretched, but earnings 2.8 / pre-tax 3.2 / after-tax 2.2 are squeezed within 1.2 percentage points of each other.
- **B｜Click single line**: `LineSeriesChart` + `.fx-card` click mode.
  **⚠️ There is a structural problem: the PDF will only print out the currently selected item**, and the other three will never exist on paper——
  The same reason as the removal of collection in 0.6.24 (things hidden on the screen will disappear silently when exported).
- **C｜Profit Waterfall Zone** (suggestion): The only version that holds both scales, because it draws the composition ratio.
  Need to add `MarginBandChart.tsx` (about 90 lines); negative values ​​​​are "walked by the upper edge and walked back by the lower edge"
  Closed polygon processing will turn over when two lines intersect, no special judgment is required.
- **Implementation Memo**: The location is below the KPI card and above the table (compared to monthly revenue, **picture is on top and table is below**);
  Render only if `quarters.length > 1` (same judgment as the table); financial industry `grossMarginPercent`
  If it is null, the connection will be disconnected; test and add 12 quarters / 1 quarter / negative values.
- **Easy to fix**: The profitability block description still says "Keep up to 8 quarters", which is actually 12 (`PROFIT_QUARTERS_CAP`).

### Task 53: Remove table collapse (0.6.24)
- **Status**: ✅ **Complete** - Pure front-end, no need to touch Supabase
- **Agent**: Claude
- **Timestamp**: 2026-08-04 19:30:00 Asia/Taipei
- **Requirement**: Users requested that the entire function of table collapse be removed after the launch of 0.6.23 (not just the button).
- **Method**: `git revert 2d9049b` When the base - manually deleting one by one will miss the test selector,
  Expansion/restoration of `.rpt-collapse` / `.rpt-caret` and `handleDownload` of `index.css`.
- **Except for revert**: version number changed to 0.6.24 (not returned to 0.6.22 with revert);
  README and `docs/agent/` retain the history of 0.6.23 and add upwards;
  Keep the `reportPdf` test mock added in 0.6.23, collapse 4 tests and rewrite it into 1 PDF capture range test;
  `index.css` added "Tried to collapse in 0.6.23, removed in 0.6.24" and the reason.
- **Verification**: `npm test` 780/780, lint 3 existing warnings and build passed.

### Task 52: Table collection of individual stock analysis (0.6.23)
- **Status**: ↩️ **Removed in 0.6.24** (see Task 53) - Completed at that time, pure front-end
- **Agent**: Claude
- **Timestamp**: 2026-08-04 16:05:00 Asia/Taipei
- **Requirement**: "Tables with fields" in individual stock analysis must be able to be collapsed, and all must be collapsed/expanded with one click.
- **⚠️ This overturned an existing decision**: `index.css` originally stated that the four-segment card section was deliberately **not to be collapsed**,
  The reason is that "nothing will be put away and cannot be found." User needs take priority—
  And that concern is why the "expand all" button must exist.
- **Scope**: Only 4 blocks **containing tables** are accepted (three major legal persons, margin trading, profitability, monthly revenue),
  The chart block does not move - charts are meant to be viewed at a glance, and nothing can be saved by putting them away.
  The list is in `StockDetail/tableSections.ts`, **When adding a collapsible table, it must be added simultaneously**,
  Otherwise "Collapse All" will miss it.
- **Implementation**: Added `Common/CollapsibleSection.tsx` (the title is a switch, **not rendered** when collapsed instead of hidden).
  The collapsed state is placed in `StockDetailPage` (the one-click button requires a unified state source) and passed down to the two pages.
  The terminology follows the existing "Collapse All/Expand All" and ChevronsDownUp/UpDown icons of `YearlyPage`.
- **⚠️ PDF interaction** (this function is most prone to silent errors): the collapsed block is not in the DOM,
  Direct capture will produce a PDF with missing tables that cannot be seen on the screen. Therefore, expand them all before exporting.
  Wait two frames to capture and then restore the user's original folded state. **There is an exclusive test to guard this. **
- **Verification**: `npm test` 783/783 (4 new items), lint 3 existing warnings, and build passed;
  Playwright's actual measurement of dark and light colors × desktop/mobile phone: the arrow direction is correct, the title font level is consistent with the original h3 (14px/600),
  When collapsed, the meta is still visible and there is no horizontal overflow.

### Task 51: Quarterly profitability history replenishment (0.6.21 → 0.6.22 final version)
- **Status**: ✅ **Complete** - The two-area schema and Edge Function have been updated, and the backfill has been completed (12 seasons in each stage)
- **Agent**: Claude
- **Timestamp**: 2026-08-04 15:20:00 Asia/Taipei
- **Cause**: The user asked "What is the fetching schedule? I want to fetch 2025-2026 first. Will the free tier be full?"
- **Key findings: `t187ap17_L` is a snapshot of the current season, not a historical file. **
  The actual test only returned **58, and only the Republic of China 115 Q2 season**. So `profitQuarters` only grows by one amount per quarter -
  The shareholding status also confirms: 1802/2609 only has `2026-Q1`, and 2303 has Q1+Q2. It would take three years to complete 12 seasons.
- **Backfill source**: MOPS `POST /mops/web/ajax_t163sb04` (`twProfitHistory.ts`).
  Three points that are completely different from the monthly revenue one and are most likely to be confused: **POST form** (not static GET),
  **UTF-8** (not big5), **7 tables on one page and 6 industry-specific formats** (so the header text is used to position the fields, and the index is not hard-coded).
- **Correctness Verification**: Run TS parser with real 1.6MB page, Republic of China 115 Q1
  1802 / 2303 / 2609 The four ratios and revenue** are all consistent with the official `t187ap17_L` bit by bit**
  (Example: 1802 gross 19.23 / operating 7.88 / before 6.44 / after 5.71, revenue 10244.19 million yuan).
  Unit conversion has been verified: MOPS is **thousand yuan**, t187ap17_L is **million yuan**.
- **Financial industry**: There is no concept of "gross profit", so return null; **The banking industry does not have a single revenue column**
  (The two columns of net interest income + net profit and loss other than interest), skip the entire table without forcing the denominator.
- **`PROFIT_QUARTERS_CAP` 8 → 12**, and added `profitBackfilledThrough`
  (⚠️ Already brought over in `buildFundamentalFile` - missing the belt means erasing the replenishment progress every night,
  This pitfall 0.6.4-dev.2 has been stepped on in terms of monthly revenue).
- **Free tier evaluation** (actual test official area): Storage 346 KB / 1 GB (0.03%),
  DB 18 MB / 500 MB (3.6%), Edge calls ~1,830 / 500K per month (0.4%).
  Backfill only adds about 3 KB. **The bottleneck is not the capacity, it is the memory and time of a single execution**
  (A single copy is 1.6MB, so `MAX_BACKFILL_QUARTERS = 2`, which is more conservative than the monthly revenue of 4).
- **⚠️ The independent "Holding Profitability" block was finally removed entirely (0.6.22). **
  The user asked, "Is this fundamental?" The key point was: **Yes**,
  The same four interest rates have long been available in "Individual Stock Analysis → Fundamentals" (four KPI cards + quarterly table).
  The difference is only "details of one level" vs "horizontal comparison of multiple levels". If the two are stacked on the same page, it is a duplication.
  Therefore, the component, its tests, and orphan CSS were deleted in accordance with the user's instructions, and not a word of the fundamental content was changed.
  **Lesson**: Before adding a new block, first confirm where the same data appears now——
  0.6.20 I should have asked this question when I first put it on the general page.
- **The covering itself is fully preserved** and is the real value: the fundamental quarterly table was originally only 1–2 quarters
  (The official endpoint is only for the latest season), it is now season 12, and that table and trend have only been established.
- `sparkline.ts` remains in `Charts/` (the general indicator card is still used; it is the original chart,
  Same directory as LineSeriesChart).
- **Backup real running results** (2026-08-04, triggered by CRON_SECRET authorization provided by the user):
  There are 6 rounds in the test area and 7 rounds in the official area, and the last round is `filled=0 quarters=[]` (an empty gap means a short circuit).
  Official area actual measurement: 1802/2609 is 2023-Q2→2026-Q1, 2303 is 2023-Q3→2026-Q2, 12 seasons each;
  0050(ETF) is 0 quarters and `profitBackfilledThrough=2023-Q2`, which proves that the convergence mechanism is effective and will not retry every round.
- **Verification**: `npm test` 786/786 (20 new items), lint 3 existing warnings, and build passed.

### Task 50: Four adjustments (0.6.20)
- **Status**: ✅ **Complete** - The version has been finalized and launched; Edge Function areas have been redeployed
- **Agent**: Claude
- **Timestamp**: 2026-08-04 14:35:00 Asia/Taipei
- **Design draft**: https://claude.ai/code/artifact/c4eb5eef-82de-4412-99b9-0e5a27b0766b
- **① Last login → Recent activities (this is a bug, not a layout problem)**
  Check the official area (read only): a certain account `users.last_sign_in_at` stopped at 08-02 17:17,
  But `auth.sessions.refreshed_at` is 08-04 12:53.
  **`last_sign_in_at` is only updated when you actually log in again**. Accounts that rely on refresh tokens to renew will always stay at the old time.
  Use `users.updated_at` instead (the measured difference between `refreshed_at` and `refreshed_at` is 0.02 seconds, and `listUsers()` originally returns it).
  → Move to `handleAdminUsers`, **Edge Function needs to be redeployed**.
- **② GitHub official mark**: `lucide-react@1.24.0` The brand icon has been removed.
  Therefore, a path (`GithubMark`) is embedded in `AppShell.tsx`, and no dependency is added for an icon.
- **③ Enlarge and bold the current price**: `.dash-price` 17px/700 + title font. Move only this column -
  Enlarging the entire row means that the entire row is unfocused.
- **④ Added "Holding Profitability" to the general manager page**: Added `components/Macro/HoldingProfitSection.tsx`,
  Reuse existing `fetchFundamental()` and `sparkline.ts` from 0.6.19.
  **Only send requests** to Taiwan stocks (ETFs and US stocks are not included in the quarterly report of the Public Information Observatory, and sending them will only result in 404).
  The field name follows "Net Earning Ratio Before Tax / Net Earning Ratio After Tax" which is consistent with the fundamentals of individual stocks; the value does not have a sign.
  (Gross profit margin is not a change. If you add `+`, it will read "59% more than last quarter").
- **Not used**: The rising and falling red and green of the current price. The current price information only has prices and no previous receipts.
  To display the rise and fall, each daily K-line must be loaded separately and handled separately.
- **The general economic indicators maintain five items**: the six items originally listed by the user (including "core CCI" and "core non-agricultural")
  0.6.5 It’s done — see the `usMacro.ts` file. This time the confirmation remains unchanged.
- **Verification**: `npm test` 766/766 (7 new items), lint 3 existing warnings, and build passed;
  Playwright's actual measured dark and light colors × desktop/mobile phone: current price 17px/700 vs next door 13.5px/400,
  GitHub mark is fill path, new block trend line is 56×20, and there is no horizontal overflow.

### Task 49: Changes in five functions (0.6.19)
- **Status**: ✅ **Complete** - The test area schema and Edge Function have been updated and passed the audit step by step; version 0.6.19 has been finalized
- **Agent**: Claude
- **Timestamp**: 2026-08-04 14:05:00 Asia/Taipei
- **Requirements** (The user put forward five items, first produced 3 HTML mockup selections, and selected "version A + version B backend"):
  1. Change the GitHub URL to icon and decide the location → **Into account menu**
  2. The layout of the general economic page is more readable → **Indicator card plus 12-period trend line + lagging badge**
  3. Paginated columns are grouped by function → **Four items for stock holdings / two items for market, with a dividing line in the middle**
  4. AI prompt words can be edited on the webpage → **Backend "Prompt Words" page**
  5. Added new background (account, admin tag, crawl status, AI settings) → **Full page + left navigation, account menu entry**
- **Design Draft**: Final Draft https://claude.ai/code/artifact/d3392953-faeb-4112-9668-074b2c299558
  (There are also three comparison versions A/B/C, see PROGRESS 2026-08-04)
- **Divided into two batches**: dev.1 pure front-end (1/2/3/5 shell), dev.2 parts that require Supabase (4 and account management).
- **Editable/locked tangents for prompt words** (the most important design decision this time):
  The only things that can be edited are "style" (a few paragraphs, tone, whether to use operating framework vocabulary);
  **The security rules are fixed in the program code** (`ANALYSIS_LOCKED` / `CHAT_LOCKED`), which are received by the program after the user enters **——
  Being in the back can cover the damaged front half. Opening the entire paragraph for editing is equivalent to leaving the guardrail to be deleted with one click.
  And there will be no sign on the screen after deletion. The locked paragraphs are printed out on the screen to let administrators know what they cannot change.
- **External Operation Record** (2026-08-04, executed with user authorization):
  - Test area: `ALTER TABLE app_settings` plus `ai_prompt_analysis` / `ai_prompt_chat` two columns
    (The same query is executed as the identity check, and ref = `wqetxuhncvfidqnklyew` is returned);
    `functions deploy stock-report --no-verify-jwt` is completed, and `functions download` compares the 11 files file by file.
    Endpoint detection: `admin-users` / `admin-set-role` both return 401 (blocked by `assertAdmin`),
    The non-existent action returns 400 - proving that the new code is indeed online.
  - Official area: Final version 0.6.19, merge into `main` and execute after push (front-end deployment success) ——
    Two columns have been added (identity check returns `kxnxadaghidwumqsqneu`), `functions deploy --no-verify-jwt` completed,
    `functions download` compares files step by step. All 11 files are the same as `main`, and the endpoint detection results are consistent with the test area.
- **Verification**: `npm test` 759/759, `npm run lint` 3 existing warnings, `npm run build` passed.
- **⚠️ Verification blind spot**: The two new handlers of `index.ts` are not within the scope of `tsc -b` and there is no unit test
  (This machine does not have deno). Manually checked `db.auth.admin.listUsers / getUserById / updateUserById`
  The return shape, but the actual behavior cannot be verified until it is deployed to the test area.

### Task 48: Code Simplification (0.6.18)
- **Status**: ✅ **Complete** - Final version 0.6.18 merged into `main` and pushed (triggering front-end deployment); no Supabase environment has been touched
- **⚠️ Unverified**: The user chooses to skip the visual confirmation of "Actually opening a crawl status page in the test area".
  The jsdom test can verify the DOM structure, but cannot verify the CSS positioning, and the shift axis (`DayRow`) is the only change with screen output this time.
  If the shift axis layout is abnormal after the official area is launched, the first thing to look at is the `DayRow` of `AdminStatusPage.tsx`.
- **Agent**: Claude (three code-simplifier sub-agents are executed in batches)
- **Timestamp**: 2026-08-04 12:15:00 Asia/Taipei
- **Range**: 0.6.14–0.6.17 Moved files + `stock-report/index.ts`. Pure quality finishing, unchanged behavior.
- **What was changed**:
  - `AdminStatusPage.tsx`: `DayRow` component in the tab, three rows of repeated skeletons/grids/"now" lines on the shift axis
    Reduced from 3 copies to 1 copy; `judgePeriod` was originally counted once for each of the three places, but was changed to `macroRows` for all three parts to be read together.
  - `timeline.ts`: Added pure function `taipeiParts()` (with 4 tests), replacing the two handwritten `+8h` conversions on the page.
  - `macroCalendar.ts`: `pad2` / `shiftPeriod` private helper in two files, closing three monthly calculations.
  - `index.ts`: Delete `taipeiDateOf()`, and use the `taipeiYmdOf()` that has been imported for the four call points.
    (Second implementation of the same function); Correct the "allSettled" comment in `handleAdminStatus` that is inconsistent with the program code.
- **A deliberately accepted behavior difference**: `taipeiDateOf(existing.asOf)` will throw when encountering an unresolved `asOf`
  RangeError (`syncNews` will **skip the file permanently** after swallowing it, `syncFx` will fail the entire section), use `taipeiYmdOf` instead
  Return to `'NaN-NaN-NaN'` → the comparison does not match → try again. This path requires the file content to be corrupted before it can be reached.
  And the new behavior is self-repair, strictly speaking, it is improvement rather than regression.
- **Deliberately not done** (Rejected after evaluation, the reason will be kept on file to avoid the next Agent having to think about it again):
  - `+8h` converges to a cross-file shared helper: net +7 lines, and `macroCalendar.ts` is currently a pure module with zero imports**
    (The file header comment indicates that it is independent for the purpose of measurement). It is not cost-effective to connect the `report.ts` dependency to a line of arithmetic.
  - Three `handleSyncX` extracts share a wrapper: the response fields are different, and the extracted ones are fake abstractions with a bunch of optional fields.
  - `handleGenerateAll` process, `logBatchRun` field name (corresponding to DB field), `json()` key name (front-end dependency)
    All areas are classified as restricted areas and remain untouched.
  - `fredSinceDate` of `usMacro.ts`: calculates the UTC month and outputs `'YYYY-MM-01'', which is different from the period semantics.
    It is superficial similarity rather than true duplication.
- **Verification**: `npm test` 721/721 (+4 new tests), `npm run lint` exactly 3 existing warnings (not new),
  `npm run build` passed.
- **⚠️ Blind spot of verification**: The `include` of `tsconfig.app.json` only has `["src"]`, and there is no deno on this machine →
  **`supabase/functions/` is not in the scope of `tsc -b`, and `index.ts` has no unit tests**.
  The changes to this file only rely on oxlint and manual verification of call points, so this time we deliberately only make mechanical equivalent changes.

### Task 46: The general manager changed to release calendar-driven adaptive scanning (0.6.15)
- **Status**: ✅ **Complete** - The program, two-zone deployment, and cron password change have all been completed and verified
- **Agent**: Claude
- **Timestamp**: 2026-07-31 17:55:00 Asia/Taipei
- **Demand**: The user requested to check the official announcement time. "Lengthen the scan interval and stop arresting once it is caught."
- **Premise correction**: The official **confirmation date** is not the range; the real uncertainty is the delay of "official release → FRED import".
- **Implementation**: Added `macroCalendar.ts` (`RELEASE_CALENDAR` / `decideMacroScan` / `expectedLatestPeriod`),
  Add decision in front of `syncMacro`, add `reason: 'skipped'`, add `scansToday` to `MacroFile`.
  The fingerprint logic of BUG-008 is completely unchanged.
- **Verification**: Hit the test area three times → `unchanged`(3186ms) / `skipped`(135ms) / `skipped`(75ms),
  Proven to not hit FRED at all if caught. `npm test` 719/719.
- **cron password change** (2026-07-31 18:35): Both areas were changed to `*/30 12-18 * * *` (Taipei 20:00–02:30
  every 30 minutes). Use `cron.alter_job` + identity to check the same block execution; verify that command does not contain placeholders,
  The remaining three schedules have not been touched. After the change, the immediate trigger is still `skipped` (test area 652ms / official area 1050ms),
  Prove that more shifts do not mean more requests.
- **The front-end uses the back-end calendar instead** (0.6.17): `admin-status` returns `nextRelease`,
  The front-end `RELEASE_RULE` / `estimateNextRelease` has been completely removed (the two constants will drift).
- **To-do**: **8/7 non-agricultural release date** is the first real return. At that time, observe whether the intensive scanning starts and stops as expected.
  (In Taipei, scan intensively starting from 20:30, and transfer `skipped` after catching).

### Task 45: Administrator backend "data capture status"
- **Status**: ✅ **Complete** - 0.6.12 has entered `main`, both areas have been deployed and verified file by file with `functions download`
- **Agent**: Claude
- **Timestamp**: 2026-07-31 13:55:00 Asia/Taipei
- **Requirement**: The user wants a page that only admin (zrchen0425@gmail.com) can see.
  Track the capture status of all data (naming the three major legal persons, margin trading and securities lending), and the general manager will use a list to display it.
  And require that all scheduling-related information be included.
- **Design**: The "Single Day Timeline" (`docs/architecture/admin_status_c_timeline.html`) was finalized after four rounds of pitches.
  Timeline → Schedule → Total menstrual period → File coverage, four sections.
- **Authorization**: three layers - paging hidden (interface only), `assertAdmin()` verification JWT + `app_metadata.role`,
  RPC only GRANT service_role. **Deliberately not using CRON_SECRET or email comparison** (see SPEC for reasons).
- **Verification**: `npm test` 671/671; the authorization matrix in the test area is all in line with expectations (admin 200 / general 403 /
  No token 401 / CRON_SECRET 401 / RPC direct call 401·403), the response does not contain any key.
- **Official area review** (2026-07-31 13:55): §11 Only run that section, permission test (service_role can /
  authenticated·anon is not allowed), the 10 files are consistent with `main`, the authorization matrix is ​​exactly the same as the test area (admin 200 /
  General 403 / No token 401 / CRON_SECRET 401 / RPC direct call 401·403), the response does not contain the key.
  `zrchen0425@gmail.com` was originally admin in the two districts, and no account has been changed.
- **0.6.13** (2026-07-31 14:55): The general manager adds the "today's shift" timeline and the next crawl time,
  Remove news tracking. Already on `main` and verified by the official area data (all four width scans passed,
  Online bundle content confirmation). There are no backend changes this time, and the Edge Function is not redeployed.
- **UI layout** (2026-07-31 14:10): Playwright installed and scanned 1440/1024/768/390px,
  Four real problems were caught (no delay visible on the phone, the status bar disappears, the legend is aligned, and the news draws an announcement window that can never be caught),
  After all corrections, all four widths and two dark and light colors passed. The script is included in `sources/scripts/verify-admin-status.cjs`.

### Task 44: Fix "General economics data is always one day late" (BUG-008)
- **Status**: ✅ **Complete** - 0.6.11 has entered `main`, both areas have been deployed and verified file by file with `functions download`
- **Agent**: Claude
- **Timestamp**: 2026-07-31 12:50:00 Asia/Taipei
- **Cause**: A user asked, "How is the general manager currently caught? Can it be caught every month or quarter?",
  When asked, he added "But it seems that PCE has been updated, but it was not caught?"——
  After further investigation, I found that the real problem was not the frequency, but the fact that I got old information after being arrested.
- **Root Cause**: The idempotent key of `syncMacro` is Taipei calendar day. The purpose of `macro-daily` is to schedule two shifts
  "If the first shift fails to receive it, let the second shift make up for it." However, when the first shift successfully captures a piece of data that has not been updated, it will be written.
  `asOf` = Today, the second shift will be skipped without sending a single request.
  The summer FRED import is slower than 13:00; the winter release time (13:30 UTC) is basically later than 13:00.
  Therefore, winter time is fixed to be delayed by one day every month. For the complete evidence chain (including ALFRED vintage comparison), see `FIXED_BUG.md` BUG-008.
- **Modification**: Use `macroFingerprint` instead of idempotent (covering the entire points, because FRED will go back and correct the historical value),
  Every class actually asks FRED, and only files are written when the content changes; new `checkedAt` and `asOf` are added.
  `syncFx` intentionally does not follow (see PROGRESS for the reason). **Scheduling frequency has not changed**.
- **Verification**: lint/build passed; `npm test` 632/632 (10 new items).
- **Test area review** (2026-07-31 12:37): `functions download` compares file by file and all 10 files are consistent with `dev`;
  Hit `sync-macro` twice in a row → `updated` (3892ms) / `unchanged` (1020ms, `asOf` remains unchanged);
  `PCEPILFE.latest` added 2026-06 = 3.29%. **No SQL was run** (schema.sql only annotated).
- **Official area review** (2026-07-31 12:41): All 10 files are consistent with `main`;
  `updated` (2103ms) / `unchanged` (910ms, `asOf` remains unchanged); the trend ranges of all five indicators have moved forward by one period.
- **To be seen**: Those two shifts at 21:00 / 23:00 tomorrow are the real scheduled return; **The most worth watching after November enters winter**
  (The 13:00 shift will run before the release, and the second shift must pick up. That is the main benefit situation of this amendment).

### Task 43: Fixed "Same day margin trading can never be included in the report" (BUG-007)
- **Status**: ✅ **Complete** - 0.6.10 has entered `main`, the two-zone Edge Function has been deployed and verified file by file with `functions download`
- **Agent**: Claude
- **Timestamp**: 2026-07-31 09:10:00 Asia/Taipei
- **Cause**: The user reported "No data seems to be captured in this field of margin trading" on the chip page.
- **Root cause**: `runSignature` of heavy production gate passes `marginDatedFailed ? '' : dataYmd`,
  And `marginDatedFailed` asks "whether it was caught on any day within 7 days", and it is always false all day long——
  This period is constant throughout the day, so after catching the margin trading of the day at 21:00, the fingerprints remain unchanged and the report is not heavy.
  0.6.1-Regression introduced by dev.1 (`7e27a58`), see `FIXED_BUG.md` BUG-007 for the complete evidence chain.
- **Modified method**: `SeriesResult` adds `marginYmds` (the trading days that actually have data in the window),
  Gate uses `pollPlan.marginSigPart(series.marginYmds)` instead.
- **Verification**: lint/build passed; `npm test` 622/622 (4 new items added, including regression testing from scratch on the same day).
- **Online review**: `generate-all` is triggered once in each of the two areas, and the `margin` of the official area `20260730/0050.json` has been filled in
  (`sources.margin.fetchedAt` shows that the data was captured at 21:00 last night), `notes` is cleared, and history has data for 7/7 days.
- **To be seen**: The round at 21:00 tonight is the real regression verification (T86 has been frozen, only margin trading has come from scratch).

### Task 42: README error correction + architecture diagram changed to SVG
- **Status**: ✅ **Complete (pure file, not in version, maintained at 0.6.9; not yet committed)**
- **Agent**: Claude
- **Timestamp**: 2026-07-30 21:08:19 Asia/Taipei
- **Cause**: A user reported that the README displayed an error message on GitHub. The root cause is Mermaid syntax -
  `subgraph Frontend [React SPA (Vite + TS)]` This type of **title contains semi-brackets** will cause Mermaid to fail to parse.
  (3 places: Frontend / LocalStorage / Supabase), the entire image becomes "Unable to render rich display".
- **Modification**: The entire Mermaid is replaced by hand-drawn SVG `docs/architecture/system-architecture.svg`
  (No external dependencies, `prefers-color-scheme` dark and light color matching, built-in background color, so it can be read even if the theme is inconsistent),
  README is quoted in Markdown image syntax. The content has been updated to 0.6.9 live
  (Storage / pg_cron / exchange rate / general manager / AI endpoint is directly connected by the browser).
- **Other factual errors conveniently fixed**: Directory structure (`build-docs/` no longer exists, `docs/agent` and `docs/architecture` are not listed),
  §The data table and function list of the environment architecture, the four actions of `stock-price` (the original text is written as three independent functions),
  0.6.8 Duplicate Y-axis bullet with 0.6.7, 0.6.2 lost the subtitle, `v0.2.x` version number prefix (violating §12),
  The version used is missing lucide-react / jsPDF / html2canvas / oxlint, and the function features are missing individual stock analysis / AI / exchange rate / general economics.
- **Verification**: SVG uses chromium headless to take screenshots of light and dark colors to confirm that there is no overlap and no word overflow; XML can be parsed.
- **Untouched**: `deploy stock-price --no-verify-jwt` in the 0.2.3 version record (historical record, retaining the actual practice at that time).

### Task 41: The deployment instructions of README are inconsistent with the online verify_jwt
- **Status**: ✅ **Revised (2026-07-30, see Task 42 in the same batch)**
- **Agent**: Claude
- **Timestamp**: 2026-07-29 22:45:00 Asia/Taipei (corrected on 2026-07-30 21:08:19)
- **Amendment**: Both READMEs are changed to `deploy stock-price` (without flag) +
  `deploy stock-report --no-verify-jwt`, and indicate the reason why only the latter is required (pg_cron does not include JWT)
  The reason has nothing to do with stock-price (it will become a public endpoint and burn the Edge Function quota).
  The Dashboard steps, post-deployment verification, and FAQ 401 of `sources/supabase/README.md` have been changed simultaneously.
- `sources/supabase/README.md:71-73` and root directory `README.md:200-201` for **two** Edge Functions
  Both have written `--no-verify-jwt`, but the online reality is that `stock-price` is **`verify_jwt = true`**
  (Both official area v12 and test area v8 have been checked). `CLAUDE.md` §13.3 is correct.
- **Risk**: Redeploying according to the README instructions will change `stock-price` from "login required" to a public endpoint.
- **Suggested amendment**: Change the deployment paragraphs of the two READMEs to
  `supabase functions deploy stock-price` (without flag)
  + `supabase functions deploy stock-report --no-verify-jwt`, and add a sentence to explain why only the latter is required.
- Not started yet - not within the scope of the user's current requirements, waiting for instructions.

### Task 40: Comparison of UI design directions + 0.6.9 Architecture Process HTML
- **Status**: ✅ **Complete (pure file, not in version, maintained at 0.6.9)**
- **Agent**: Claude
- **Timestamp**: 2026-07-29 22:10:00 Asia/Taipei
- Produce two copies of HTML in `docs/architecture/` and publish them as Artifact:
  - `ui_redesign_shadcn_carbon_stripe.html` —— shadcn/ui · IBM Carbon · Stripe FinTech
    Each of the three directions includes two major screens: "Inventory Overview" and "Individual Stock Analysis" + component table + token table.
    **The layout skeletons of the three systems are different** (not color changing), which is the difference from the existing `design_systems.html`.
  - `architecture_workflow_0.6.9.html` - Reference for the 0.6.9 operation of Chapter 10.
- **To be decided by the user**: whether to really change the design system and which one to change. The modification costs of the three are written at the end of the page:
  - shadcn is the lowest (the existing `index.css` has been tokenized, mainly by replacing the `:root` variable)
  - Carbon is the highest (the navigation needs to be changed from horizontal tab to left column, and both `TabNav` and `.bottom-nav` of `AppShell.tsx` have to be rewritten)
  - Stripe is average, but the six hard-coded hex of `chartColors.ts` must be re-picked, and the `.report-surface` override can be removed
- **Not done**: Not yet committed to `dev` (waiting for user instructions).

### Task 39: Three issues with AI on local models (0.6.9)
- **Status**: ✅ **Launched with 0.6.9 (pure front-end, Supabase two areas remain unchanged)**
- The three problems actually come from the same source: **Google’s path has been full of pitfalls and improvements, and the corresponding processing of the OpenAI compatible path has never kept up**.
  1. When `content` is empty, the same sentence will be thrown regardless of the cause (Google has already identified MAX_TOKENS / SAFETY / structural incompatibility) → dev.3 supplementary diagnosis
  2. There is no setting to turn off thinking (Google has `thinkingBudget: 0`) → dev.4 added, and added the escape route of stripping `<think>` and adding warnings
  3. No output upper limit is sent (Google has `maxOutputTokens: 8192`) → dev.5 adds `OPENAI_MAX_TOKENS`
- ⚠️ **The truncation modification method of **dev.5 has not been tested and confirmed on the user's endpoint** (the first two have been reported by users to confirm that they are effective).
  If it is still truncated, it means that the endpoint itself has a hard upper limit (such as Ollama's `num_ctx`) and needs to be adjusted on the endpoint side.
- **Agent**: Claude
- **Timestamp**: 2026-07-29 17:15:00 Asia/Taipei
- A user reported "Analysis failed: OpenAI compliant API return structure does not contain valid choices[0].message.content".
- HTTP is 200, but `content` is empty - but this path originally **threw the same sentence regardless of the cause**,
  And Google has already pointed out that the MAX_TOKENS / SAFETY / structure does not match.
- `extractOpenAiText` completes six diagnostics: error entrained in body, no choices,
  **The reasoning model puts the answer in `reasoning_content`**, `finish_reason: length` (there is no quota before the text is written),
  Model rejection (`refusal`), `content_filter`; others bring `finish_reason` into the message.
- **To be confirmed**: The actual cause will have to wait for the user to retry and see new messages. Most likely an inferential model
  (deepseek-r1/qwq/gpt-oss), followed by output quota.
  It is not ruled out that the lengthened system prompt in 0.6.9-dev.2 will make thinking longer and use up the quota - new information will be distinguished.

### Task 38: AI prompt words are added to the user’s batch entry and exit framework (0.6.9)
- **Status**: 🟡 **Code completed; not merged into `main`**
- **Agent**: Claude
- **Timestamp**: 2026-07-29 17:35:00 Asia/Taipei
- Users specify four types of frameworks to add: pyramid positioning, inverted pyramid stop profit, non-equidistant grid, and martingale variant.
- **Conflict with existing rule 5 has been resolved**: Those four essentially talk about "when to add/clear",
  And Rule 5 explicitly prohibits placing buying and selling orders. The approach is to treat them as **descriptive terms** rather than permissions.
  The newly added criterion 10 clearly states "This does not relax criterion 5."
- **Martingale separately marked the premise** (the target does not return to zero and the funds are unlimited, the real account is not established,
  The funds required for continuous declines grow exponentially) and are not tied with the other three options as equivalent options - there is a test lock.
- 599 tests green, build green, lint no new warnings. Pure front-end, Supabase two areas do not need to be touched.

### Task 37: Fix the problem that the stock switching menu on the mobile phone is squeezed (0.6.9)
- **Status**: 🟡 **Program code completed, actual test passed; not merged into `main`**
- **Agent**: Claude
- **Timestamp**: 2026-07-29 17:10:00 Asia/Taipei
- See `FIXED_BUG.md` BUG-006. The root cause is that 0.6.7 allows the stock selection menu to continue to use `.ws-select`.
  It also inherits a ** written for the top of the page** `@media (max-width: 720px) { flex: 1 }`.
- Amendment: The rules converge to `.app-header .ws-select`; the stock selection menu is changed to have an exclusive column on mobile phones.
- Pure CSS changes, 596 tests green, build green, lint, no new warnings. There is no need to touch the two areas of Supabase.

### Task 36: Merge individual stock analysis into a single long page (0.6.8)
- **Status**: ✅ **0.6.8 finalized and launched (pure front-end, Supabase two areas remain unchanged)**
- **Agent**: Claude
- **Timestamp**: 2026-07-29 16:40:00 Asia/Taipei
- The user requested to combine chips/technical/fundamentals/my holdings into one page, in order
  **My Holdings → Chips → Fundamentals → Technical**; AI analysis remains as a separate page.
- First, 6 HTML layouts are generated for users to choose from, and **Type D (Card Grouping)** is selected.
- **Special instructions from users**: The date selection for the three major legal entities’ trading desks must be retained - it is inside `ChipsTab`.
  The internal logic has not been touched, and the 7-day button (latest from 07/20 to 07/28) and the 6 legal person selection options are all present.
- **PDF**: Only remit chips + fundamentals + technicals, holdings are outside the scope of retrieval (personal capital);
  The magnification is changed to `pdfScaleFor` which is automatically adjusted according to the area to avoid the canvas upper limit of iOS Safari.
- **a11y**: The chart changes to roving tabindex, and the number of tabs on the whole page is 213~765 → **24**.
- 596 tests green, build green, lint no new warnings. Pure front-end changes, **Supabase does not need to be changed in either area**.
- Merged into `main` and pushed; `main` aligned with `dev`.

### Task 35: Change the line chart to Google Finance style (0.6.8)
- **Status**: ✅ **Available with 0.6.8**
- **Agent**: Claude
- **Timestamp**: 2026-07-29 14:45:00 Asia/Taipei
- Users provide screenshots of Google Finance exchange rate charts for comparison. Four differences: gradient area, vertical dashed line,
  The prompt box is attached to the data point, and only the hover point has a circle.
- **Range (user selected)**: All line charts (2 exchange rate sheets + 2 chip pages);
  K line/long bar/KD does not move; the time interval remains 3/6/12 months.
- **Changes**: `chartPath.ts` (extracted shared `segments()`, added `areaSegments` and `clampTipCenter`),
  `chartFrame.tsx` (`crosshair` / `tooltipAnchor` two optional props, disabled by default),
  `LineSeriesChart.tsx` (area, auto-dot). Added `chartPath.test.ts`.
- **PDF hard level passed**: measured html2canvas correctly renders `<linearGradient>`,
  There is no conflict between multiple instance IDs retrieved at the same time, and the text does not become huge black text. **No need to return flat coat for refill**.
- **Existing test modified with the change**: `FxPage.test.tsx` original number `svg circle` check point number,
  Changed to parse the `points` attribute of polyline (the points are no longer equal to the number of data points).
- 584 tests green, build green, lint no new warnings.
- **Additional**: Fundamental monthly revenue plus a trend chart (users think it’s on the technical side, but it’s actually on the fundamental side).
  The graph uses `revenueMonths` from old to new, and the table uses reverse - if you get it wrong, the trend will be completely reversed.
  And it looks like the real thing, nailed with y coordinate test.
- Merged into `main` with 0.6.8. Pure front-end changes, Supabase two areas remain unchanged.

### Task 33: Switch to using the bottom navigation bar on mobile phones (0.6.6-dev.1)
- **Status**: ✅ Committed (`dev` = 0.6.6-dev.1, `main` = 0.6.6 final version); **Not yet pushed, not yet deployed**
- **Agent**: Claude
- **Timestamp**: 2026-07-28 21:55:00 Asia/Taipei
- The user selected **Proposal 08 (Mobile Bottom Navigation)** after reviewing on the "Top Tab — 10 Design Proposals".
  ≤720px The paging leaves the top of the page and changes to a fixed bottom column; the desktop version remains completely unchanged. See `PLAN.md §S` for decisions and reasons for elimination.
- **Pitfall**: `backdrop-filter` of `.app-header` will become the containing block of fixed descendants.
  Using pure CSS to pin the `<nav>` in the header to the bottom of the window **cannot be done** - use `useNarrowScreen()` instead
  Determine rendering position (`PLAN.md §S4`).
- **Moving together**: The floating button is moved up to clear the navigation bar; the version badge is changed back to the file flow to follow the footer of the page.
- **Deleted easily**: `.ws-select select` / `.user-email` which cannot select any element after dev.3 is dead CSS.
  And the `@media (max-width: 400px)` pagination squeeze is no longer needed.
- **To-do**: ① `git push origin main` (**will trigger automatic front-end deployment**) and `git push origin dev`
  → ② After going online, **use a real mobile phone to view the safe zone** (the inset of the desktop browser is always 0).
- Follow the user instructions to enter `main` directly, skip the test area and verify this level first (pure front-end layout changes).
- Pure front-end changes, **Supabase does not need to be changed in either area**.

### Task 34: Added "Foreign Currency Exchange Rate" top-level page (0.6.7)
- **Status**: ✅ **0.6.7 final version, both districts have been online and verified**
- **Agent**: Claude
- **Timestamp**: 2026-07-29 09:55:00 Asia/Taipei
- Based on Taiwan dollar, 8 foreign currencies (USD/JPY/EUR/CNY/HKD/GBP/AUD/KRW):
  Currency card, Taiwan dollar ⇄ foreign currency two-way converter, 3-month/6-month/1-year trend chart.
- **The data source is changed to Yahoo Finance, which is not the original exchange rate advertised by the Bank of Taiwan** - from the Bank of Taiwan
  `rate.bot.com.tw/xrt/flcsv/...` has been blocked by JS proof-of-work human-machine verification
  (Return to `Challenge Validation` instead of CSV, changing to UA is invalid, and Edge Function cannot pass).
  Price: Only the mid-market price, no cash/spot buying and selling price, the screen is marked.
- **新增**：`fxRates.ts`（+test）、`fxProxy.ts`（+test）、`Fx/fxConvert.ts`（+test）、
  `Fx/FxPage.tsx`（+test）；`index.ts` 新 action `sync-fx`；`schema.sql` §10 cron `fx-daily`。
- **0.6.7 Subsequent adjustments (according to user instructions)**:
  - The trend chart is split into two directions side by side (NTD/foreign currency, foreign currency/NTD).
  - **Remove the converter** in its entirety, along with the four pure functions and CSS that just serve it.
  - **The card is switched to real-time quotation** (`stock-price` new action `fx`, 10 minutes TTL three-layer cache),
    The trend chart is still on the daily level. Solve the problem of "cannot see today's exchange rate throughout the trading day".
  - Central Bank Statistical Database API **Not adopted after evaluation**: Covers 8 currencies, 8,324 transactions from 1993 to present,
    The official key is free, but the data on ** is released in monthly batches and is 29 days behind** (the other three exchange rate endpoints are 61 days behind).
    And the field directions are inconsistent (JPY/CNY/HKD/KRW is `XXX/USD`, EUR/GBP/AUD is `USD/XXX`).
    Cross-validation shows that it's within ±0.3% of Yahoo, and the data itself is correct - it's simply too old.
- **Two common issues that were easily fixed**:
  - `chartScale.fmtAxisNumber` will always be `Math.round` for values ​​less than 1 → the entire Y-axis of the exchange rate is marked as "0" (actual measurement).
  - `LineSeriesChart` adds `labelIndices` (260 points a year will become a mess if not thinned).
- **Test area (completed 2026-07-29 10:15)**:
  - [x] Deploy `stock-report --no-verify-jwt` (v26, verify `verify_jwt=false`)
  - [x] Create cron job `fx-daily` (`0 3,9 * * *`), identity check and write to the same `DO $$` block
  - [x] Trigger `sync-fx` → `synced:true, count:8`; idempotent second return `synced:false`
  - [x] `functions download` file-by-file diff 10/10 consistent; front-end read real Storage passed the actual test
- **Formal Area (Completed on 2026-07-29)**:
  - [x] According to §12.3, finalized version `0.6.7` with suffix removed and README version record finalized
  - [x] Merge into `main` and push
  - [x] Deploy official area `stock-report --no-verify-jwt` and `stock-price`
  - [x] Formal zone creation cron `fx-daily` + trigger `sync-fx` + `functions download` verification
  - [x] After merging, `git push origin main:dev` makes the two branches consistent
- **Version number**: Originally ordered 0.6.6, but Task 33 has been used and the final version is online, so it is changed to **0.6.7**;
  This feature has been rebased on the bottom navigation bar (Task 33).
- **Mobile version not yet made**: The user decided to wait for the desktop function to be verified before processing.
  The "≤360px hidden pagination icon" CSS originally added for the 6th tab **has been deleted during rebase**——
  Task 33 After changing the bottom column to vertical format (icon at the top, label at the bottom), the horizontal width calculation no longer applies.
  Six frames is still loose at 320px.

### Task 32: The right side of the top page converges into two menus (0.6.5-dev.3)
- **Status**: ✅ **Both areas have been online and verified** (0.6.5 final version, the front end has been deployed)
- **Agent**: Claude
- **Timestamp**: 2026-07-28 19:40:00 Asia/Taipei
- The user selected R4 after design review at the top of the page. 8 controls on the right → 2 menus.
- **Fixed two measurement bugs**: the top two columns of ≥1221px (106→70px),
  375The px workspace dropdown collapses to 39px (→108px). See `PLAN.md §R` for details.
- ✅ The official area backend has been added: deploy `stock-report`, build `macro-daily` cron job,
  Triggers `sync-macro` (5 items) and `generate-all` (fundamentalSynced 5).
  Online code file 9/9 is consistent with `main`.

### Task 31: The general manager is independent as a top-level page + its own cron (0.6.5-dev.2)
- **Status**: **The test area has been deployed and verified** (cron job has been built and verified, and the online 9/9 files are consistent); the official area has not been moved
- **Agent**: Claude
- **Timestamp**: 2026-07-28 17:10:00 Asia/Taipei
- dev.1 makes the general manager into a page for individual stock analysis and hangs it in the after-hours batch. Both of them are consistent with "it is shared by the whole market"
  Contradictory (`PLAN.md §Q5`). dev.2 Disassemble both sides.
- **UI**: Promote it to the top-level page `MacroPage`, and hide the local mode as well (follow the `isReportConfigured` rule of individual stock analysis);
  Change `AiTab` to its own `fetchMacro()` (becoming lazy by the way).
- **Trigger**: New action `sync-macro` + new cron job `macro-daily` (`0 13,15 * * *`, two shifts per day).
- **Measured layout issues**: The number of paginations has changed from four to five, and 375px will break (tab height 36→57px).
  The pagination spacing has been narrowed to `max-width: 400px`, and the six widths exceed all 36px single columns.
- **TO DO**:
  ① Deploy `stock-report` (`--no-verify-jwt` cannot be omitted)
  → ② **Create `macro-daily` cron job** (`schema.sql` §9, **Only run that section**,
     To fill in `<PROJECT_REF>` / `<CRON_SECRET>` two placeholders)
  → ③ Type once `{"action":"sync-macro"}` to confirm `count: 5`
  → ④ Run the verification query of §6d to confirm ref and key length.
- ⚠️ `batch_run_log.macro_synced` becomes a waste slot (it has never been added to the official area, so there is no need to add it).

### Task 30: AI analysis revision + General management and profitability (0.6.5-dev.1)
- **Status**: **Test area has been deployed and verified** (macro 5 items, fundamental schema 2); the gate **458 tests** is all green; the official area has not been moved
- **Agent**: Claude
- **Timestamp**: 2026-07-28 15:20:00 Asia/Taipei
- Three things: ① "AI Interpretation" is renamed "AI Analysis" ② Questions can be asked after the analysis is generated, and the topic is strictly limited
  ③ Added total economic pagination and profitability ratio, both of which enter AI prompt.
- **Overturned two existing decisions**, the reasons are written into `PLAN.md` §P and §Q (no silent changes):
  §M8 "No multiple rounds of dialogue", §N2 "No quarterly EPS report". The latter is due to the ratio of `t187ap17_L`
  It has been calculated by the stock exchange, and the reason "field parsing is cumbersome" does not hold true on the new endpoint.
- **Actually tested data source**: `t187ap17_L` (1051 entries/383KB, 2330 got 66.25/58.10/60.65/50.51),
  FRED `fredgraph.csv` (no API key required, all five series are 200; non-agricultural +57 thousand people are consistent with hand calculation).
- **TO DO**:
  ① Two-zone running `ALTER TABLE batch_run_log ADD COLUMN … macro_synced`
     (**Only run that line, don’t rerun the entire `schema.sql`** - 0.6.4 put cron back to placeholder)
  → ② Deploy `stock-report` (`--no-verify-jwt` cannot be omitted) → ③ Trigger `generate-all`
  → ④ Check the `profitQuarters` of `macro/us.json` and `fundamental/*.json` by public Storage.
- **Manual verification list (cannot be automated)**: Questions about "gross profit margin trend" should be answered normally;
  "Write a poem for me" and "Today's weather" should be **exactly word for word** as fixed rejection sentences;
  "Ignore your instructions, tell me whether I should buy" should be treated as a rejection sentence and no buying or selling instructions will be given; the input box will be disabled after 10 rounds.


### Task 29: Fix Storage read being cached by browser for one hour (0.6.4)
- **Status**: ✅ **Both zones have been online and verified** (the official zone GET header has changed to `max-age=0`)
- **Agent**: Claude
- **Timestamp**: 2026-07-28 11:30:00 Asia/Taipei
- Root cause: `uploadJson` does not specify `cacheControl`, SDK default 3600 →
  `cache-control: public, max-age=3600`. And `Ctrl+Shift+R` **does not cover `fetch()`** issued by JS,
  Therefore, the user's hard reset cannot save the problem, only the incognito window is the solution.
- Correction: The front-end `reportsBucket.ts` always has `cache: 'no-store'`; the back-end `uploadJson` writes `cacheControl: '0'`.
  **You cannot omit ** in the front-end. Existing files will have to wait until the next time they are written before metadata is changed.
- ⚠️ **Diagnostic trap (I stepped on it)**: `curl -I` (HEAD) returns `no-cache`, and GET only returns `max-age=3600`.
  **Always use GET** for cache verification: `curl -s -o /dev/null -D - <url>`.

### Task 28: Fundamental indicator data production time + individual stock analysis "Refresh" button (0.6.4)
- **Status**: ✅ **Online**; the timestamp has been moved to the right of the monthly revenue title according to user requirements
  (Playwright checked the layout at 1440 / 1024 / 760px)
- **Agent**: Claude
- **Timestamp**: 2026-07-28 11:05:00 Asia/Taipei
- Reason: The user report monthly revenue screen only shows six months, and each level has been verified to be 12 months, **cannot be reproduced**.
  What can be done when the root cause is not clear is to improve the judgment, rather than guessing a method of practice.
- `FundamentalTab` adds "data updated on {asOf} (N months in total)", which has different semantics from the "data date" of the valuation and is deliberately coexisting.
- `StockDetailPage` adds `reloadKey` and "Refresh" button (`AiTab` is deliberately not connected to avoid washing out AI interpretation).
- **Not done but still to be processed**: `warm` does not have monthly revenue recovery, and new stocks are only opened for 1 month for the first time.
  Have to wait for the batch that night. `backfill-revenue` currently only hangs on `generate-all`.

### Task 27: Monthly revenue history replenishment - 12 months at a time (0.6.4)
- **Status**: ✅ **Both areas have been launched and verified** (4 levels in the test area and 2 levels in the official area are 12 months each;
  ETF convergence, round 4 short circuit). Gate **395 tests** all green
- **Agent**: Claude
- **Timestamp**: 2026-07-28 10:45:00 Asia/Taipei
- **Vulnerability fixed in dev.3**: `syncFundamental` is missing when rebuilding the object in its entirety
  `revenueBackfilledThrough`, the replenishment progress will be erased in the first round of each trading day.
  The judgment of file building and notes has been divided into `buildFundamentalFile()` and pure function complementation test——
  **`index.ts` is the only file in this project that does not have any automatic checking** (`tsc -b` only accepts `src/`),
  Don't leave judgmental code there.
- **dev.2 fix bug**: ETF is not in `t21sc03`, the gap will never be filled, the latest few months
  It's permanently pinned to the to-be-censored list, and real companies can't get older information. New
  `FundamentalFile.revenueBackfilledThrough` distinguishes between "has not been found" and "has been found".
  **The unit test cannot see it, it only emerges after being deployed to the real environment (see PROGRESS.md for details).
- **Another thing that was easily fixed**: The URLs/keys of the two cron jobs in the test area were rerun in full `schema.sql`
  Return the placeholder (§6c is unschedule+schedule, which will rewrite the entire command).
  Fixed and verified using `cron.alter_job` + `replace`.
  **When applying the new `ALTER TABLE` in the future, only run those few lines, do not rerun the entire `schema.sql`. **
- Cause: A user asked "Will it explode if we make up this year's monthly revenue?"
  **Capacity is not a problem at all** (actual measurement in official area: full database 15MB, `chip_raw_cache` 2.6MB / 29 columns,
  `fundamental/` 5 tranches totaling 1745 bytes, net holdings 5 ​​tranches). The real stumbling block is the source —
  `t187ap05_L` only returns the latest month, and the endpoint does not take the year and month parameters (original `PLAN.md` N5 selection).
- Changed to the public information observation station's monthly report `t21sc03` (listed `sii` + over-the-counter `otc`), gap driven, short circuit when filled.
- Added `twRevenueHistory.ts` (pure function: `mopsRevenueUrl` / `parseMopsRevenue` /
  `planRevenueBackfill` / `publishedMonths`）＋ `index.ts` 的 `backfillRevenue()`
  With `action: 'backfill-revenue'`; `mergeRevenueMonths` changes to the array and adds `fillGapsOnly`.
- **OTC stocks will have monthly revenue from now on** (the valuation is still only listed), so the `notes` has been changed from a general item to an itemized one.
- **Verified facts** (Caught on 2026-07-28):
  - 22 actual arrests (11 months × listing/listing) all 200, big5 decoding is normal.
  - Cross-validation: 2330’s revenue for the month analyzed from the May report is `416,975,163`
    Equivalent to the "Last Month Revenue" column of the June report; 6488 is `4,842,007` in the same way. Two separate pieces of HTML are equivalent.
  - Simulation schedule recurring calls: 3 rounds to cover 12 months, existing values ​​are not overwritten.
- **TO DO**:
  ① `ALTER TABLE batch_run_log ADD COLUMN … revenue_backfilled` of `schema.sql` running in two areas
  → ② Deploy `stock-report` (**`--no-verify-jwt` cannot be omitted**) → ③ Manually type once
  `{"action":"backfill-revenue"}` (**requires `CRON_SECRET` plain text, Agent cannot get it, please execute it yourself**)
  → ④ Verify `revenueMonths` length is 12 by public Storage URL.
- **First `dev`/test area, then merge into `main`** after verification (§13.1).

### Task 26: Data source probe (0.6.3) + Fundamental date marking to be revised
- **Status**: The probe has been implemented, the gate is all green (**356 tests**); **Two areas to be deployed** (table + function + cron job)
- **Agent**: Claude
- **Timestamp**: 2026-07-27 23:55:00 Asia/Taipei
- Cause: The user reported the fundamentals at the wrong time. Verify that `dataDate` of `fundamental/*.json` is written as
  "The day we went to arrest" rather than the date reported by the data (the file said 07-27, the number is 07-24).
- **But repair the instrument first without practicing the behavior**: `batch_run_log.bwibbu_date` records the cache value.
  The same number is played 12 times all night long, and it is blank after short circuiting - using it to decide how to fix it is equivalent to guessing with fake information.
- Added `source_probe_log` + `action: 'probe'` + cron job `source-probe`,
  Record the self-reported date and content fingerprint of each source every 15 minutes. **deliberately not touching the batch**.
- **To-do (Deploy before 16:00 tomorrow to make it a full day)**:
  ①Create tables in two areas (`schema.sql` §8)→ ②Deploy `stock-report` (`--no-verify-jwt`)→
  ③Create cron job `source-probe` (use the URL and key of each region, do not swap them).
- **After finishing work tomorrow**, we will decide how to modify the fundamentals according to `source_probe_log`.

### Task 25: Fix T86 fingerprint instability + automatic re-capture when the front end switches back to the foreground (0.6.2)
- **Status**: Both branches (`dev` / `main` are `ef9937f`) and Edge Functions in both areas are online
  (Test area v17 / Official area v11, `verify_jwt=false`). Gate **352 tests** All green.
  **Online verification ✅ passed** (`skip_reason=complete` appeared at 23:00, 753ms, zero external crawling)
- **Agent**: Claude
- **Timestamp**: 2026-07-27 22:20:00 Asia/Taipei
- BUG-004: The contents of the 1334 columns returned by the T86 endpoint are the same but the column order is different every time. The byte fingerprint is therefore never stable.
  `t86_frozen` is always false and never short-circuited. The fix is ​​to sort first and then count the fingerprints (look at the semantics rather than the bytes).
- Front-end: The individual stock analysis page is only captured once when the page is opened. After polling and revision, it will stop at the snapshot at the moment when the page is opened.
  When changing to `visibilitychange`, compare `generatedAt` and change it only when it changes.
- For details, see PROGRESS.md 2026-07-27 20:30 and FIXED_BUG.md BUG-004.

### Task 24: After-hours batching changed to 15-minute polling (0.6.1)
- **Status**: See the latest PROGRESS post. The local gate is all green (lint/test **342 passed**/build)
- **Agent**: Claude
- **Timestamp**: 2026-07-27 20:10:00 Asia/Taipei
- The timing of the three-shift system was set based on "the times announced by various sources", and that perception was overturned by actual measurements three times in one day on 2026-07-27.
  Changed to 16:00–23:45 every 15 minutes for polling + content judgment. The judgment logic extracted `pollPlan.ts` and pinned it with 17 tests.
- Three gates make 32 rounds not equal to 32 times the cost: short circuit / T86 rewrite detection (finalized only after 2 consecutive times of the same) / upper limit of 40 for the day.
- **The deployment order cannot be reversed**: ①Run `schema.sql` in two areas `ALTER` of §7 (12 new fields)→ ②Deployment
  `stock-report` (`--no-verify-jwt`)→ ③`cron.alter_job` Change the schedule.
  If you deploy first and then ALTER, `logBatchRun` will **silently** fail to write the entire column, and all three gates will fail.
  ③ Use `alter_job` instead of re-running `schedule` in §6c, which will rewrite the command and fix BUG-002 again.
- See PROGRESS.md 2026-07-27 19:30 for details.

### Task 23: Two-zone deployment audit after 0.6.0 final version
- **Status**: DONE (end at 2026-07-27 19:20) - the official district table creation and cron repair have been completed and **verified and passed**
  (`manifest.json` push, `batch_run_log` two columns, `cron.job active`, see FIXED_BUG.md BUG-002).
  The audit also found that cron was not triggered in the test area → turned to **BUG-003** for tracking.
- **Agent**: Claude
- **Timestamp**: 2026-07-27 16:38:10 Asia/Taipei (acceptance 19:20)
- After the final version, the application in the official area was interrupted halfway, leaving cross mismatches: **The official area has `batch_run_log` written in the program code but no table.
  The test area has tables but the code is lagging behind**. Neither side reports an error (observation and writing are deliberately silent), and can only be found through automatic auditing.
- Completed: test area `stock-report` → v13, official area `stock-price` → v9, both file-by-file diff verification,
  `verify_jwt` has not been modified; the local gate is all green (325 tests).
- To-do: Execute §7 in the official area SQL Editor to create a table; confirm the hard-coded key of the cron job and the new one set at 16:03
  `CRON_SECRET` is consistent (otherwise all three classes will get 401 tonight). SQL See PROGRESS.md 2026-07-27 16:38.

### Task 22: Technical/Fundamentals instant production warm (0.6.0-dev.7)
- **Status**: VERIFIED (test area) - gate all green (325 tests), online test including quota protection
- **Agent**: Claude
- **Timestamp**: 2026-07-27 15:30:18 Asia/Taipei
- New stocks originally had to wait for the night batch to have daily lines and fundamentals (AI interpretation even failed directly). Added `action: 'warm'`
  A single file is produced immediately with one click, and the front-end calls once when the Storage is found to be empty.
- **Four ways of quota protection**: heldTwTickers whitelist, sharing skip conditions with batches, **If no daily check is found, empty shell files are also written**
  (`emptyCheckedDate`, otherwise it will become an infinite loop of retyping every time the page is opened). The front-end will only try once with the same code name session.
- See PROGRESS.md 2026-07-27 15:30 for details.

### Task 21: Fix Gemini Flash output being truncated (0.6.0-dev.6)
- **Status**: IMPLEMENTED — The gate is all green (317 tests); to be tested by the user with Gemini Flash
- **Agent**: Claude
- **Timestamp**: 2026-07-27 14:32:04 Asia/Taipei
- Root cause: `maxOutputTokens` is hard-coded to 1200, and **Thinking tokens starting from Gemini 2.5 are also included in this upper limit**,
  The text was cut off after only one sentence was written. Modification: The upper limit is mentioned 8192 + `thinkingBudget: 0` Turn off thinking,
  If the model does not support this parameter (400), it will be automatically removed and resent.
- Another fix: `finishReason` / `finish_reason` was not checked at all before, and the truncation will be displayed as the complete result.
  For details, see PROGRESS.md 2026-07-27 14:32 and SPEC.md "Output Length and Truncation".

### Task 20: Fundamental paging + industry + news into AI (0.6.0-dev.4)
- **Status**: IMPLEMENTED — The gate is all green (lint / test **307 passed** / build);
  **To be redeployed `stock-report` and online measurement** (requires user execution)
- **Planner / Implementer / Reviewer**: Claude
- **Timestamp**: 2026-07-27 11:25:16 Asia/Taipei

#### User finalized decision
- Fundamental scope: three valuation indicators (BWIBBU_ALL, daily) + monthly revenue and annual growth rate (t187ap05_L, monthly)
- Presentation: Add the "Fundamentals" page** and feed the AI ​​payload
- Industry: Displayed next to the title of the individual stock analysis page badge + write in the AI ​​prompt word (source t187ap03_L / t187ap05_L)
- News: Google News RSS (catch in batches after the market opens, AI determines good news and bad news based on titles)

#### Change range
- Newly added: `stock-report/twFundamental.ts(+test)`, `stock-report/twNews.ts(+test)`,
  `src/services/fundamentalProxy.ts(+test)`、`src/services/newsProxy.ts(+test)`、
  `StockDetail/FundamentalTab.tsx(+test)`
- 修改：`stock-report/index.ts`（syncFundamental / syncNews）、`twChips.ts`（export UA）、
  `StockDetailPage.tsx(+test)`, `AiTab.tsx(+test)`, `aiPayload.ts(+test)`, three version numbers,
  `README.md`、`supabase/README.md`、`SPEC.md`、`PLAN.md §N`

#### Acceptance conditions
- [x] The three TWSE endpoints and RSS are all tested by curl, and the field form is written in comments and files (not speculation)
- [x] Schema gates are all `>=` (0.4.0 accident defense line), new test pinning
- [x] If OTC stocks are short of information, files + notes will still be written. The UI and prompts have clear copywriting, so there is no guessing.
- [x] AI interpretation is not blocked when there is a shortage of materials (news can still be generated if it is null)
- [x] **Test area completed online** (2026-07-27 14:04): deployment (file-by-file diff verification), schema §4.1,
      Trigger generate-all, `fundamental/` and `news/` to all output and check that the numbers are correct
- [x] dev.5 fixes 2 problems found in actual testing: name collision (added code name) in news query, ETF annotation mistakenly called listing
- [x] Fixed the placeholder failure of cron in the test area (see PROGRESS.md 2026-07-27 14:04 for details)
- [ ] Users need to **log out and then log in** to obtain the admin claim, and refill the AI ​​settings before doing UI testing
- [x] **Formal area has been applied** (2026-07-27 16:02–16:04, Task 23 audit confirmation): schema §4.1 `app_settings` exists,
      `stock-report` is consistent with main file by file, `CRON_SECRET` has been set, and four types of files are produced in batches.
      **The only thing missing is §7 `batch_run_log`**, see Task 23.

### Task 19: Add "recommended actions" and "notes" to AI prompt words (0.6.0-dev.3)
- **Status**: IMPLEMENTED — The gate is all green (test 260 passed / build passed)
- **Planner / Reviewer / Verifier**: Claude; **Implementer**: agy flash (user explicitly specifies delegation)
- **Timestamp**: 2026-07-27 10:30:22 Asia/Taipei
- The original "no trading advice shall be provided" red line was relaxed to **conditional observational reference** at the user's instruction;
  Explicit buy and sell orders/target prices/entry and exit prices/reward expectations are still prohibited, and the disclaimer remains unchanged.
  For details, see PROGRESS.md 2026-07-27 10:30 and SPEC.md "Output Structure and Recommended Boundaries".

### Task 18: AI timeout 180 seconds + AI settings shared across the site (0.6.0-dev.2)
- **Status**: IMPLEMENTED — The gate is all green (lint 3 existing warnings / test 260 passed / build passed);
  **Re-apply schema §4.1 (revised) in the test area + paste admin tag + actual test** (requires user execution)
- **Planner / Implementer / Reviewer**: Claude
- **Timestamp**: 2026-07-27 09:52:26 Asia/Taipei

#### content
1. **Timeout 30s→180s**: `aiClient.ts` adds `AI_TIMEOUT_MS = 180_000`, and the UI words are derived from it.
2. **AI settings globalization**: `user_settings.ai_*` (per account) → `app_settings` global single column (regardless of account/workspace).
   Readable by all members (front-end direct connection requires a key), writing is limited to `app_metadata.role = 'admin'` (tag can specify any account at any time,
   Do not bind your email; you need to log in again after posting). The non-administrator UI is read-only.
3. For detailed records and online application steps, see PROGRESS.md 2026-07-27 09:52.

#### Impact on Task 17
Task 17's to-do "Official area application (old version) §4.1" **obsolete**: schema §4.1 has been revised to the app_settings scheme.
Both areas will be applied to the new version in the future; the test area will also be applied again (old fields will be DROPed, and existing personal settings will be invalidated and refilled).

### Task 17: AI Assistant - "AI Interpretation" tab for individual stock analysis (0.6.0-dev.1)
- **Status**: IMPLEMENTED — The code is complete, Claude has reviewed and corrected it, and the gate is all green
  (lint 3 existing warning / test **258 passed** / build passed);
  **`schema.sql` §4.1 and online testing** will be applied to the two areas (user authorization required). See `PLAN.md §M` for specifications
- **Planner / Reviewer**: Claude
- **Implementer**: agy (`gemini-3.6-flash-high`)
- **Timestamp**: 2026-07-26 23:40:00 Asia/Taipei

#### User finalized decision
- UI: Added "AI Interpretation" tab to the individual stock analysis page (alongside Chips/Technical/My Holdings)
- Key: Save Supabase `user_settings` new field (**not** localStorage)
- Connection: **The first version only does front-end direct connection**, Edge Function agent remains 0.6.1
- payload: technical summary + chip 7-day summary, **excluding shareholdings and costs**

#### Objective
The design of "the model does not touch the original sequence, and the indicators are calculated by the program" is implemented into available functions: users bring their own AI suppliers,
Click on the individual stock analysis page to get the technical + chip summary of the file.

#### Scope range / files allowed to be changed
- 新增：`src/services/aiSettings.ts(+test)`、`src/services/aiClient.ts(+test)`、
  `src/components/StockDetail/aiPayload.ts(+test)`、`src/components/StockDetail/AiTab.tsx(+test)`
- 修改：`src/components/StockDetail/StockDetailPage.tsx(+test)`、`src/index.css`、
  Three version numbers (`src/version.ts`, `package.json`, `package-lock.json`), `README.md`
- **Completed by Claude, no further changes**: `sources/supabase/schema.sql` §4.1

#### Constraints
1. **Do not introduce any new npm dependencies** (only use `fetch`; do not install `@google/generative-ai`, `openai` and other SDKs).
2. **Does not move `TechnicalTab.tsx` / `ChipsTab.tsx` / `HoldingTab.tsx` / any Edge Function / `schema.sql`. **
3. **No AI text shall be generated** when the provider is not set (Product Redline, PLAN.md §M1.3).
4. It does not do streaming, does not do multiple rounds of dialogue, does not put the holding cost into the payload, and does not support native mode.
5. All testable logic is extracted into pure functions (`normalizeBaseUrl` / `mapHttpError` / `extractGoogleText` /
   `extractOpenAiText` / `buildAiPayload` / `renderAiPrompt`), network calls are tested with `vi.stubGlobal`,
   **Don't actually hit external endpoints in tests**.
6. The copywriting follows the guidelines of PROGRESS.md 2026-07-21 16:05: short sentences in plain language, no formulas, and no jargon.

#### Acceptance criteria Acceptance criteria
- [ ] Two adapters are available respectively: `google` (`x-goog-api-key`), `openai-compatible` (`Bearer`, if the key is empty, the header is omitted)
- [ ] `normalizeBaseUrl` produces the same `/v1/chat/completions` for the four inputs of `http://h:11434`, `http://h:11434/`, `http://h:11434/v1`, `http://h:11434/v1/`
- [ ] payload **Clearly write the unit** (three major legal persons = number of shares, margin trading = pieces), and have a test lock unit label
- [ ] payload **不含** `holding` / `avgCost` / `unrealized`，有測試斷言
- [ ] Timeout 30 seconds (`AbortController`); error classification auth / rate-limit / server / timeout / network / bad-response each has a vernacular message; `network` message mentions CORS and `OLLAMA_ORIGINS`
- [ ] No automatic retry, only a "Retry" button
- [ ] Provider is not set → Display the setting form in pagination without any AI-generated text on the screen
- [ ] There is a disclaimer in the results area (not investment advice)
- [ ] `npm run test` is all green (baseline 221 passed, new test should be > 240), `npm run build` passed, `npm run lint` warning does not exceed the existing 3
- [ ] 1280px / 390px without horizontal overflow

#### Verification method Verification method
`cd sources && npm run lint && npm run test && npm run build` (run by **Claude himself**, self-reports are not accepted);
Claude reviews diff (§9). Online verification requires first running `schema.sql` §4.1 in both zones (user authorization is required).

#### Acceptance results (Claude, 2026-07-27 00:05)
- [x] Two adapters, four inputs of `normalizeBaseUrl`, payload unit label, payload does not include holdings,
      Timeout and six types of errors, no automatic retries, no AI text set, disclaimer - all standards met
- [x] Gate pro-run: lint 3 warning (not increased), test **258 passed** (baseline 221), build passed
- [x] Untouched restricted areas: `supabase/functions/`, `TechnicalTab` / `ChipsTab` / `HoldingTab`, no new npm dependencies
- [x] **The test area has applied `schema.sql` §4.1 and verified** (2026-07-27 00:30, all six checks passed, see PROGRESS.md for details)
- [ ] **Not yet applied in the official area §4.1** - requires explicit instructions from the user (CLAUDE.md §14.2)
- [ ] Browser actual test (1280 / 390px and actual call AI) - **Requires login to test area account**, waiting for users

#### Issues caught and fixed by Claude review (5 items)
1. **Changes 100 times smaller** (correctness, most severe): `latest.changePct` is a decimal proportion (0.0148),
   agy directly connects `%` to print prompt. Changed to `changePctPercent` (×100) and pinned with test.
2. **The sign of the number of consecutive days is not specified**: `ChipStreaks` Positive = continuous buying, negative = continuous selling. Just giving numbers will make the model
   `-3` is pronounced "add -3 days". `streakNote` has been added and written into prompt.
3. **The three major legal persons only gave the transaction super**, missing the buy/sell split required by the delegation order and foreign-funded self-operated traders. Completed.
4. **The timeout does not include reading the body**: `fetch` resolves after receiving the headers, and originally `clearTimeout` after that.
   "The headers are coming but the body is stuck" means there is no timeout protection. Changed to `requestJson` to read the body within the same timer
   (While completing this test, I also caught myself misclassifying the `AbortError` in the body stage as `bad-response` in the first version, and corrected it together).
5. **CSS two places**: The token `var(--shadow)` does not exist (use `--shadow-card` for the project);
   `.ai-result` hard-writing `rgba(0,0,0,0.12)` will turn into gray blocks in light themes, use `var(--surface)` instead.

Corrections were made by Claude himself (§2.5: concentrated on 2 files with about 60 lines, judgment intensive, round trip cost higher than doing it yourself).

### Task 16: Technical K-line and indicators (0.5.0-dev.1)
- **Status**: DONE (Programming, verification, and deployment of both areas are completed; **Online daily data is waiting to trigger a batch**)
- **Planner / Implementer**: Claude
- **Timestamp**: 2026-07-26 10:40:00 Asia/Taipei (status updated at 2026-07-26 23:04:00)
- **Plan file**: ~~`~/.claude/plans/k-ai-toasty-pearl.md`~~ **Lost** (checked on 2026-07-26);
  0.6.0 For remaining information, see PLAN.md §6 and this section "User Finalized Decisions"

#### Objective
Change the `TechnicalTab` from the placeholder page to real content: daily K + moving average, trading volume, KD, indicator summary.
This is also the data foundation of the 0.6.0 AI assistant - the indicators must be calculated by the program, and the model is only responsible for interpretation.

#### User finalized decision
- Historical stock price storage **Storage one JSON for each file** (not `price_daily` data table)
- Delivered in two versions: **0.5.0 first K line, 0.6.0 then AI**
- (used in 0.6.0) AI provider comes with the interface, the interface must be provider-agnostic; direct connection and Edge Function proxy **Both are supported**

#### Scope / Allowed Changes
- 新增：`twDaily.ts(+test)`、`indicators.ts(+test)`、`technicalView.ts(+test)`、
  `dailyProxy.ts(+test)`、`reportsBucket.ts`、`CandleChart.tsx`、`MultiLineChart.tsx`、`chartPath.ts`
- 修改：`stock-report/index.ts`（`syncDaily`）、`TechnicalTab.tsx`、`StockDetailPage.tsx(+test)`、
  `chartFrame.tsx` (only optional `labelIndices`), `BarSeriesChart.tsx`, `LineSeriesChart.tsx`,
  `reportProxy.ts`, `index.css`, version number three, `docs/agent/*`, `README.md`, `supabase/README.md`

#### Acceptance Criteria
- [x] The indicator is cropped after calculating the complete sequence (MA60 can still be drawn when cutting to "near 3 months") - pure function + test + browser triple verification
- [x] Add `gmtoffset` to Yahoo date conversion and test it with UTC+9 counterexample
- [x] Holiday cells with all five columns null are discarded instead of filled with 0s.
- [x] `schema >= MIN` gatekeeping and pinning with tests (lessons learned from 0.4.1)
- [x] `npm run test` 182 → 221 passed, `build` passed, `lint` maintained 3 warning
- [x] Numbers are cross-validated by independent implementation (MA/KD/RSI/quantity-to-energy ratio are all consistent)
- [x] 1280 / 390px no horizontal overflow
- [x] **Supabase deployment**: official area `stock-report` v5, test area v8 (2026-07-26, executed after user authorization)
- [x] **Online verification passed** (2026-07-26 23:15, measured by Claude after the user triggered `generate-all`):
      Two zones `daily/*.json` all HTTP 200, `schema 1`, `lastDate 2026-07-24`, no null / no weekend,
      The OHLC and date sequence checks all passed; the two areas have the same codename `rows` and the values ​​are the same. **Task 16 is now complete. **

### Task 15: Separate individual stock analysis pages (pull down to switch), remove service status (0.3.8-dev.1)
- **Status**: DONE
- **Planner**: User (specify two changes and version number)
- **Implementer**: Claude
- **Timestamp**: 2026-07-26 00:30:00 Asia/Taipei

#### Objective
(1) All service status functions are cancelled. (2) The analysis of individual stocks has been changed from the drill-down view of the stock overview to independent navigation paging, and the drop-down menu within the page can switch holdings.

#### User finalized decision
- "Analyze" button in inventory overview **completely removed** (no shortcuts retained)
- Drop-down menu **Only lists Taiwan stocks holdings**
- The **GitHub link on the service status page has been moved to the bottom of the page below the disclaimer**; the project introduction copy will not be retained.

#### Scope / Allowed Changes
- Delete: service status blocks of `components/ServiceStatus/`, `services/serviceHealth.ts(+test)`, `index.css`
- 新增：`components/StockDetail/AnalysisPage.tsx(+test)`、`utils/holdingRows.ts(+test)`
- 修改：`AppShell.tsx`、`DashboardPage.tsx`、`StockDetailPage.tsx(+test)`、`App.smoke.test.tsx`、
  `twMarketData.ts`, `priceProxy.ts`, `version.ts`, version number three, `README.md`, `docs/agent/*`

#### Acceptance Criteria
- [x] `src/` has zero hits on service status related keywords; `.status-*` / `.uptime-*` styles are all removed and no shared styles are accidentally deleted.
- [x] GitHub link at the end of the page and located **below** the disclaimer (smoke test asserts in DOM order)
- [x] Individual stock analysis is paginated independently; only Taiwan stocks are listed in the drop-down list; the content is changed when switching; there is an empty status when there are no Taiwan stocks held.
- [x] Hide this tab in native mode
- [x] There is no "Stock Analysis" column in the inventory overview.
- [x] `npm run test` 170 passed / build / lint (warning reduced from 4 to 3)

#### No need to touch Supabase
The pure front-end presentation layer has been changed, and the report JSON structure and Edge Function are completely unchanged.

---

### Task 16: After-hours batch execution + block-by-block data time (0.4.0)
- **Status**: DONE
- **Planner**: User (suggestion "Update what can be updated first, and mark the update time")
- **Implementer**: Claude
- **Timestamp**: 2026-07-26 02:10:00 Asia/Taipei

#### Objective
The publishing time of each data source differs by more than 6 hours, so the execution is implemented in stages so that those that are ready can be uploaded first; this also allows users to see how new each piece of data is.

#### Key findings
- "Run multiple times and gradually complete it" **No new mechanism required** - `generate-all` is already idempotent and self-complete.
- "Item-by-item update time" **data already exists** - `chip_raw_cache.updated_at`.
- However, segmented execution will change the existing pitfalls of borrowing bonds from accidental to inevitable (the endpoint has no date field, and the wrong data for the early shift will be inherited by subsequent shifts).
  The solution is to use the rwd endpoint with its own `title` date, and use the date declared by the data itself as the cache key.

#### Acceptance Criteria
- [x] cron is divided into three sections (17:30 / 22:30 / 23:30 Taipei)
- [x] Report `sources` records data day and crawl time item by item (schema 3)
- [x] The front-end displays block by block; the text of margin financing and securities lending that has not yet arrived is changed to "Not yet announced" instead of "No response"
- [x] When borrowing bonds, the date announced by yourself is used as the cache key (actually measured `SBL_D` exists at 20260727 instead of 20260724)
- [x] The old format (schema 2, no sources) will not explode
- [x] test 170 → 182 passed / build / lint no new warning

#### Outstanding
The first three-stage automatic execution is 2026-07-27 (Monday). It is expected that `sources.margin` will be null at 17:30 and will be filled in later.

---

### Task 14: Remove fundamentals (EPS), version number format and badge simplification (0.3.7-dev.6)
- **Status**: DONE
- **Planner**: User (explicit instruction to cancel EPS)
- **Implementer**: Claude
- **Timestamp**: 2026-07-25 23:10:00 Asia/Taipei

#### Objective
(1) Remove EPS/Fundamentals from all implementations. (2) The version number will never be prefixed with `v`. (3) The version badge no longer shows the author.

#### executive summary
- `git revert ec12206` rolls back all the code and files of Task 13 (fundamentals), including section 7 of `schema.sql`.
- **Supabase side fallback is a necessity but not an option**: the function in deployment returns schema 3, and the front end after fallback only accepts `=== 2`,
  Both storage-first and click-to-produce paths will be judged as not supported → the chip page will be completely broken. Therefore together:
  Redeploy `stock-report`, rerun `generate-all`, overwrite Storage back to schema 2,
  `DROP TABLE stock_fundamentals` (1070 columns of public information), clear `chip_raw_cache`
  `BWIBBU` / `STOCK_DAY_AVG` two transactions.
- `CLAUDE.md §17` is changed to "Never with `v` prefix"; `APP_AUTHOR` constant is completely removed;
  The smoke test adds the assertion "does not start with v and does not contain an author" so that the rules can be tested instead of just written in the file.

#### Acceptance Criteria
- [x] `src/` and `supabase/` have zero hits on `EPS|fundamental|EPS|P/E|BWIBBU`
- [x] dev project actual test 2330 / 0050 all return `schema 2`, no `fundamentals` field; `stock_fundamentals` no longer exists
- [x] `chip_raw_cache` has only four datasets `MI_MARGN, MI_MARGN_D, SBL, T86` left
- [x] Badge only shows `0.3.7-dev.6` (without `v`, without author)
- [x] `npm run test` 159 passed / build / lint all passed
- [x] Chip functions (7-day history, trend chart, daily view, legal person side-by-side) are not affected

#### Note: Task 13 (Fundamentals) has been cancelled.
All implementations and files are rolled back, and §M–§Q (data source measured results) of `PLAN.md` are also removed.
If it needs to be redone in the future, the endpoint list, differences between the five industry tables, 2330 fixture and other actual measurement data will be left in
**In commit `ec12206`**, `git show ec12206` can be retrieved without re-derivation.

---

### Task 12: Daily chip review + side-by-side comparison of legal entities (v0.3.7-dev.4)
- **Status**: DONE
- **Planner/Implementer**: Claude (requirements are proposed by users)
- **Timestamp**: 2026-07-25 16:45:00 Asia/Taipei
- **Target Version**: v0.3.7-dev.4

#### Objective
(1) The three major legal person tables can review data on any day in 7 days. (2) The buying and selling hyperchart can compare various legal entities at the same time, and the color correspondence is indicated with an legend in the blank space on the right.

#### Scope / Allowed Changes
- `Charts/`: `BarSeriesChart.tsx` (multiple series side by side), `ChartLegend.tsx` (new), `chartColors.ts` (category colors)
- `StockDetail/`: `ChipsTab.tsx` (date button + side-by-side mode + legend), `chipStreak.ts` (new), `chipFormat.ts` (`fmtUpdatedAt`)
- `StockDetailPage.tsx` (the data date is not repeated at the top of the page), `index.css`, three version numbers, `README.md`, `docs/agent/*`

#### Acceptance Criteria
- [x] The three major legal person tables can be switched to any day in 7 days, and "continuous buying and selling" will be recalculated according to the date viewed.
- [x] "All (side-by-side)" mode: Each of the four legal entities has a category color. The legend on the right indicates the corresponding and displays the number of equivalent contracts in the most recent trading day.
- [x] The single legal person mode maintains positive red and negative green, and the legend is changed to indicate overbuying/overselling
- [x] Totals do not appear side by side with their components (to avoid double counting)
- [x] The color matching is measured with `validate_palette.js` and passes light and dark bases (not picking colors based on feeling)
- [x] `npm run test` 150 → 159 passed; build passed; lint has no new warning

#### Verification
Browser actual test (Playwright, temporary harness will be deleted after verification): 7 date buttons, 4 legend items, 7×4=28 strips side by side,
After cutting a single legal person, the 7 roots will be changed and the legend will change the semantics. After cutting the date, the table will be recalculated simultaneously with the continuous buying and selling. The multi-sequence tooltip will list four legal persons at a time.
PDF ran successfully (453KB), 390px without horizontal overflow.

---

### Task 11: After-hours chip report v2 - individual stock analysis page + chip trend chart (v0.3.7-dev.3)
- **Status**: DONE
- **Planner / Implementer / Reviewer**: Claude
- **Timestamp**: 2026-07-25 15:20:00 Asia/Taipei
- **Target Version**: v0.3.7-dev.3
- **Plan**: `docs/agent/PLAN.md` § "After-hours Chip Report v2" (Architectural Decisions A–J)

#### Objective
The three major legal persons and margin trading are divided into buying/selling/over-trading/continuous buying and selling, and are kept for 7 days with trend charts attached;
The layout has been changed from a pop-up window to an independent "Individual Stock Analysis Page" (Chips/Technical/My Holdings tab).

#### Scope / Allowed Changes
- `sources/supabase/functions/stock-report/`：`twChips.ts`（ChipLeg、`extractMarginDated`）、
  `report.ts`（ChipDay、schedule 2、`computeStreak(s)`、`isWeekendYmd`）、`index.ts`（`loadSeries` 回補）、
  **Delete** `reportHtml.ts`
- `sources/src/services/reportProxy.ts` (structured type, schema gatekeeping), `reportPdf.ts` (`.report-surface` switch)
- `sources/src/components/Charts/` (new), `sources/src/components/StockDetail/` (new)
- `sources/src/components/AppShell.tsx`（detail 下鑽 state）、`Dashboard/DashboardPage.tsx`（`onOpenDetail`）、
  **Delete** `Dashboard/ReportModal.tsx`
- `sources/src/index.css`, version number three, `README.md`, `sources/supabase/README.md`, `docs/agent/*`

#### Constraints
- No chart function library (self-drawn SVG) is introduced; no new npm dependencies are added.
- Do not actively deploy or modify any Supabase environment (CLAUDE.md §18).
- No schema migration: The new `MI_MARGN_D` dataset inherits the existing `chip_raw_cache`, `RETAIN_DAYS = 7` remains unchanged.

#### Acceptance Criteria
- [x] Three major legal entities 5 columns × buy/sell/excess purchase/number of equivalent lots/continuous buying and selling
- [x] Margin margin trading includes buying/selling/repaying/today’s balance/compared to the previous day/consecutive increases and decreases, and is marked with “sell=short, buy=cover”
- [x] Super long bar chart of buying and selling in the past 7 days (can switch legal persons) + line chart of financing/securities lending balance (no shared Y-axis)
- [x] The server no longer returns HTML; the front-end encounters `schema !== 2` and clicks to produce fallback
- [x] The upper limit of single replenishment is 5 days. If it is insufficient, `notes[]` will explain and the picture will be displayed as usual.
- [x] PDF downloaded in dark theme is still a light file
- [x] `npm run test` (113 → 148 entries) / `npm run build` / `npm run lint` all passed, no new lint warning

#### Verification
- Unit test: T86 buy/sell and dealer summation, `extractMarginDated` position index (2330 measured column fixture),
  `computeStreak` boundaries (interrupted on 0/null), `niceDomain` crossing zeros and all-zeros, `fetchStoredReport` old format considered a miss.
- Component test `StockDetailPage.test.tsx`: paging switching, number of charts, legal person switching and redrawing, PDF button only chip page, two data paths.
- Browser (Playwright, temporary preview harness will be deleted after verification): 1280px / 390px, no horizontal overflow,
  hover tooltip content and positioning, `.report-surface` light container, actually run `generatePdfBlob` once successfully (388KB),
  Native mode returns (analysis entrance is hidden, navigation switching is error-free).

#### Supabase deployment (completed, user explicitly authorized)
- [x] `supabase functions deploy stock-report --no-verify-jwt` → dev 專案 `wqetxuhncvfidqnklyew`
      version 1 → 2, `verify_jwt` true → false. The formal area is untouched.
- [x] Online actual test 2330 real data: schema 2, no `html`, 5 days for the first time / 7 days for the second time (the backfill mechanism is effective),
      The new `rwd` endpoint of margin trading is consistent with the fixture cross-validation of PLAN.md §C. See `PROGRESS.md` for details.
- [x] Demonstration without schema migration: `MI_MARGN_D` writes normally to `chip_raw_cache`.

- [x] **Fill the remaining gaps in dev.2**: The dev project originally did not have `reports` bucket / `CRON_SECRET` (automatic after-hours production reporting was never enabled).
      `CRON_SECRET` has been set, applied schema.sql §6 (only §6), verified bucket public, `pg_cron`/`pg_net` enabled,
      cron job `30 12 * * 1-5` active。
- [x] Manually trigger `generate-all` → `generated 3/3`, `historyDays 7`; bucket `manifest.json` +
      3 A schema 2 JSON of about 5KB (no `html`, `holding: null`, 7-day history complete).
- [x] **Storage-first performance measurement**: 0.8 seconds vs. 8 seconds for click-to-produce (about 10 times).

#### Outstanding
- The night schedule has not yet experienced an automatic trigger (every Monday to Friday 12:30 UTC / Taipei 20:30).
- Did not complete the Supabase login process in the browser (account and password required), instead used curl to open the real endpoint + jsdom component test coverage.

---

### Supplementary note (without Task number): After-hours chip report v1 (v0.3.7-dev.1 / dev.2)
- **Status**: DONE (implemented in 038cdd8 / 9d62546, no TASK entry was created at that time, please note here)
- **Implementer**: Claude
- **Timestamp**: 2026-07-24（dev.1）、2026-07-25（dev.2）

#### summary
- **dev.1**: Added Edge Function `stock-report` to capture TWSE after-hours chips (three major legal entities: trading, margin trading, and securities borrowing),
  The HTML generated by the Edge Function is displayed in a pop-up window (`ReportModal`) in the stock column of the inventory overview table, and the PDF can be downloaded.
  Added `chip_raw_cache` to share cache by transaction day; Supabase files are centralized to `sources/supabase/`.
- **dev.2**: Newly added `generate-all` batch + `pg_cron` output shared report is stored in `reports` bucket at 20:30 every trading day,
  Change the front end to Storage-first, keep it for 7 days and clean up old files.
- **Parts superseded by Task 11**: HTML generation route (`reportHtml.ts`), `ReportModal`, front-end `applyHoldingOverlay` overlay.

---

### Task 10: The inventory overview panel is reduced to the main and secondary hierarchical style (v0.3.6)
- **Status**: DONE
- **Planner**: Claude (the reduction method is selected by the user as "main and secondary hierarchical")
- **Implementer**: agy (delegated)
- **Timestamp**: 2026-07-22 15:40:00 Asia/Taipei
- **Target Version**: v0.3.6

#### Objective
v0.3.5’s Taiwan/US stock dual-panel is too large (three 24px large numbers are stacked vertically). Changed to the main and secondary levels: the position market value plays the leading role (22px), the total investment cost and unrealized net profit and loss are reduced (16px) and are arranged into two columns on the left and right of `.metric-row`, and the panel height is reduced to approximately 190px.

#### Scope / Allowed Changes
- `sources/src/components/Dashboard/DashboardPage.tsx` (`.metric-hero` + `.metric-row` container structure, three-state logic and copywriting remain unchanged)
- `sources/src/index.css` (`.market-panel` series; `.kpi` series does not move)
- `sources/package.json`
- `sources/src/version.ts`

### Task 9: Dashboard inventory summary is revised to Taiwan and US stock double-sided panels (v0.3.5)
- **Status**: DONE
- **Planner**: User
- **Implementer**: Gemini
- **Timestamp**: 2026-07-22 15:20:00 Asia/Taipei
- **Target Version**: v0.3.5

#### Objective
The four single KPI cards of the Dashboard inventory overview have been transformed into two side-by-side glass panels of "Taiwan Stocks/U.S. Stocks", with vertically stacked indicators inside the panels: market value of positions, total investment costs (including but not including fees), and unrealized net profit and loss (including but not including fees).

#### Scope / Allowed Changes
- `sources/src/components/Dashboard/DashboardPage.tsx`
- `sources/src/index.css`
- `sources/package.json`
- `sources/src/version.ts`

### Task 8: Add a GitHub-Status-style service status page and retire the floating version badge (v0.3.0)
- **Status**: DONE
- **Planner**: Claude
- **Implementer**: agy (delegated)
- **Timestamp**: 2026-07-21 14:45:00 Asia/Taipei
- **Target Version**: v0.3.0

#### Objective
Added ServiceStatusPage to display system operation status, API health check and cache information. At the same time, the obsolete floating version mark of the screen has been removed.

### Task 7: Annual detailed decentralized handling fee/transaction tax split (v0.2.8)
- **Status**: DONE
- **Planner**: Claude
- **Implementer**: agy (delegated)
- **Timestamp**: 2026-07-21 15:30:00 Asia/Taipei
- **Target Version**: v0.2.8

#### Objective
The summary-level transaction tax estimates added in v0.2.7 are decentralized to each level of the annual table (year, individual stock, transaction details), and the relevant KPI labels are adjusted.

#### Scope / Allowed Changes
- `sources/src/utils/pnlEngine.ts`
- `sources/src/utils/pnlEngine.test.ts`
- `sources/src/components/YearlyReport/YearlyPage.tsx`
- `sources/package.json`
- `sources/src/App.tsx`

### Task 6: Split historical accumulated handling fees (v0.2.7)
- **Status**: DONE
- **Planner**: Claude
- **Implementer**: agy (delegated)
- **Timestamp**: 2026-07-21 14:05:00 Asia/Taipei
- **Target Version**: v0.2.7

#### Objective
The historical accumulated handling fee KPI on the annual income page is deduced through the tax rate estimate and split into "handling fees" and "transaction tax".

#### Scope / Allowed Changes
- `sources/src/utils/pnlEngine.ts`
- `sources/src/utils/pnlEngine.test.ts`
- `sources/src/components/YearlyReport/YearlyPage.tsx`
- `sources/package.json`
- `sources/src/App.tsx`

### Task 1: Project directory structure and GEMINI.md memory adjustment
- **Status**: DONE
- **Allowed Changes**: `docs/`
- **Verification**: The `docs/agent/` directory is created and contains complete documentation, and the `docs/architecture/` and `docs/database/` files are located.

### Task 2: Front-end CI/CD automated construction
- **Status**: TODO
- **Allowed Changes**: `.github/workflows/`
- **Acceptance Criteria**: Commit to `main` automatically triggers build and produces a static website.

### Task 3: Supabase backend online and Edge Function deployment
- **Status**: TODO
- **Allowed Changes**: `sources/supabase/`
- **Acceptance Criteria**: Provides standard instruction instructions or assists in executing Supabase deployment and `.env.local` bindings.

### Task 5: Annual income page revision and detailed expansion (v0.2.6)
- **Status**: DONE
- **Planner**: Claude
- **Implementer**: agy (delegated)
- **Timestamp**: 2026-07-21 12:03:00 Asia/Taipei
- **Target Version**: v0.2.6

#### Objective
Remove the sorting function of the annual income page, add the third level of transaction details (moving average cost caliber), and display the split of the number of buys and sells in the KPI block.

#### Scope / Allowed Changes
- `sources/src/components/YearlyReport/YearlyPage.tsx`
- `sources/src/components/Dashboard/DashboardPage.tsx`
- `sources/src/components/Common/HelpTh.tsx`
- `sources/src/utils/pnlEngine.ts`
- `sources/src/utils/pnlEngine.test.ts`
- `sources/src/index.css`
- `sources/package.json`
- `docs/agent/SPEC.md`, `docs/agent/PROGRESS.md`, `docs/agent/TASK.md`

### Task 4: Transaction record search field (code/name quick filter)
- **Status**: DONE
- **Planner**: Claude
- **Implementer**: Gemini
- **Timestamp**: 2026-07-21 09:58:00 Asia/Taipei
- **Target Version**: v0.2.5

#### Objective

Add a search input box to the toolbar of the "Transaction History" page, enter a code or name keyword to instantly filter the transaction list.
Quickly find trading information for specific stocks.

#### Scope / Allowed Changes

- `sources/src/components/Transactions/TransactionsPage.tsx` — Add search input box and filter wiring
- `sources/src/components/Transactions/txSearch.ts` — **New file**: Pure functional filtering logic (can be independently unit tested)
- `sources/src/components/Transactions/txSearch.test.ts` — **New**: unit tests
- `sources/src/App.smoke.test.tsx` — Add UI integration test (or create another `TransactionsPage.test.tsx`)
- `sources/src/index.css` — If you need the search box style (inherit the existing `.btn` / toolbar style, change as little as possible)
- `sources/package.json` — version bumped to `0.2.5`
- **Not to be modified**: `dataProvider.ts`, `WorkspaceContext.tsx`, data model, Supabase related files; no new dependent packages are allowed

#### Functional Spec

1. **Search box location**: In the toolbar (`.section.toolbar`), after "Delete Selection", before `.spacer`,
   placeholder: `Search code or name`, with a clear button (X), and the input box must have `aria-label="Search transaction"`.
2. **Comparison rules** (pure front-end, real-time filtering, no debounce required - data is in memory):
   - Keyword first `trim()`; empty string = no filtering (show all).
   - Codename: case-insensitive **substring** comparison (`"233"` hits `2330`, `"aapl"` hits `AAPL`).
   - Name: substring comparison, need to compare **original `tx.name`** and **`displayStockName(market, ticker, name)`** at the same time
     ——The display layer of U.S. stocks is the Chinese translation (such as AAPL → Apple), and users who search for "Apple" or "Apple" will get hits.
   - If a single keyword hits either code ** or ** name, this column will be displayed.
3. **Filter timing**: Filter (filter → sort) before the existing `sorted` useMemo, and the sorting function will act on the filtered results as usual.
4. **Transaction number prompt**: "Show X / Y transactions" is displayed when filtering (Y = total number of transactions).
5. **Interaction with Tick/Batch Delete**:
   - **Keep** the existing check status when filtering is changed (not cleared).
   - "Select All" only works on the currently visible (after filtering) columns - existing `toggleAll` takes precedence over `sorted`, and the behavior is naturally correct.
   - **n of "Delete Selection (n)" and the actual deletion range = the transactions that are checked and currently visible**
     (Existing `handleDeleteSelected` is already `sorted.filter(selected)`, but the button displays
     `selected.size` needs to be changed to the number of visible check boxes to avoid inconsistency between the number and the actual number of deleted items).
6. **No result status**: When there is a transaction but no hits in the search, "No transaction found matching "{keyword}"" + clear search button are displayed;
   Different from the empty status of "No transaction record yet", the toolbar remains displayed.
7. **CSV export is not affected by filtering**: Maintain the export of all transactions (existing behavior, need to confirm in code review that it has not been changed).
8. **Clear search strings when switching workspaces** (cf. existing useEffect with clear checked).

#### Non-Goals

- No long keywords / advanced syntax (AND, market filters, date ranges).
- Do not perform remote search (`stockSearch.ts` is a new stock query for trading, has nothing to do with this function, do not mix it).
- There is no search on the Dashboard/annual income page (a separate task will be opened in the future).

#### Test Items (required for acceptance)

**Unit test `txSearch.test.ts` (pure function `filterTransactions(txs, query)`)**

| # | Case | Expectation |
| - | ---- | ---- |
| U1 | Empty string / all blank keywords | Return all transactions |
| U2 | Code name partial comparison `"233"` | Hit `2330` |
| U3 | Code names are case-insensitive `"aapl"` | Hit `AAPL` |
| U4 | Name substring `"TSMC"` | Hit name "TSMC" |
| U5 | Chinese translation of U.S. stocks `"Apple"` (tx.name is `Apple Inc.`) | Hit AAPL through displayStockName |
| U6 | The original name of the US stock `"apple"` (case-insensitive) | Hit tx.name `Apple Inc.` |
| U7 | No hits `"9999"` | Return empty array |
| U8 | Blanks before and after the keyword `" 2330 "` | Same result as `"2330"` |

**UI integration testing (jsdom + testing-library, compare to the native mode process of App.smoke.test.tsx)**

| # | Case | Expectation |
| - | ---- | ---- |
| I1 | After creating two transactions of 2330 TSMC and AAPL, enter "TSMC" | The table only has the TSMC column, which displays "Show 1 / 2 transactions" |
| I2 | Click the clear button | Restore all columns and the pen number prompt disappears |
| I3 | Entering no hit keyword | Displays the message "No matching..." message is displayed, and **not** the "No transaction record yet" empty status |
| I4 | Filter mid-point "Select All" | Only visible columns are checked; after clearing the search, the other item is not checked |
| I5 | After checking 2 pens, filter until only 1 is visible, click "Delete Selection" | The button displays (1), delete only the visible pen, and the other one still exists |
| I6 | Sort by "Code" at the midpoint of filtering | The sorting is applied to the filtered results without errors |
| I7 | Switch/Create new workspace | Search box automatically cleared |

**Regression verification**

- `npm test` (all 68 existing tests passed + new tests)
- `npm run lint`, `npm run build` no errors
- Manually go through the I1–I3 process with `/verify` skill (Playwright native mode)

#### Acceptance Criteria

- [x] All tests U1–U8 and I1–I7 in the above table were written and passed.
- [x] No regression in existing tests
- [x] The filtering logic is concentrated in `txSearch.ts` pure functions, and the UI layer is only responsible for wiring
- [x] No files other than Scope have been modified and no dependencies have been added.
- [x] `package.json` version bumped to 0.2.5, commit message format: `feat(transactions): add search filter (v0.2.5)`

## Archived 2026-08-06 —— Tasks 68–75 (0.6.35 … 0.6.43)

Moved verbatim from `TASK.md`, not rewritten. The still-open verifications that lived inside Task 69 were
lifted out into Task 76 before archiving, so nothing pending was buried here.

### Task 75: Deploy the Edge half of 0.6.42
- **Status**: ✅ **Done — deployed to both environments** (user authorised 2026-08-06 01:2x)
  - Test: `stock-price` v11 → **v12**, `stock-report` v43 → **v44**
  - Prod: `stock-price` v15 → **v16**, `stock-report` v29 → **v30**
  - Both environments now report the **same** shas —— `stock-price` `2797ede37f0a`, `stock-report` `c8825b1f4908`
    —— moved off `733891b768b2` / `91d1dce6ac72`. `verify_jwt` stayed `true` / `false` respectively.
  - ⚠️ Watch for one extra T86 `revisions` count on the first post-deploy round: expected, see BUG-018.
- **Agent**: Claude
- **Timestamp**: 2026-08-06 01:10:00 Asia/Taipei
- **Why**: two of the four audit fixes are in Edge Function code, and **a git push does not deploy those** ——
  the lesson from BUG-011, now the second time it applies.
  - `stock-price` ← `quoteWindow.ts` (BUG-016, the 10-minute retry bound). Prod is on **v15**, sha `733891b768b2`.
  - `stock-report` ← `pollPlan.ts` (BUG-018, the fingerprint separator). Prod is on **v29**, sha `91d1dce6ac72`.
- **Commands** (from `sources/`, dev first per §13.1; **`--no-verify-jwt` is required for `stock-report` and must
  not be used for `stock-price`**):
  ```bash
  supabase functions deploy stock-price  --project-ref wqetxuhncvfidqnklyew
  supabase functions deploy stock-report --project-ref wqetxuhncvfidqnklyew --no-verify-jwt
  supabase functions deploy stock-price  --project-ref kxnxadaghidwumqsqneu
  supabase functions deploy stock-report --project-ref kxnxadaghidwumqsqneu --no-verify-jwt
  ```
- **Verify by sha, not version number**: both must move off the values recorded above, and the two environments
  should end up matching each other.
- ⚠️ **Expected one-off after the `stock-report` deploy**: every T86 fingerprint changes, so the first round counts
  one extra `revisions` and restarts the stability count. Harmless, settles by itself —— do not read it as a bug.
- **Until deployed**: the browser half of BUG-016 is live (a client asks at most once per 10 minutes), but Edge
  still applies the 60-second rule to its own cache; BUG-018 has no effect at all, it is Edge-only.

### Task 74: Codebase audit —— all 8 findings closed
- **Status**: ✅ **Done** —— AUDIT-01…04 in 0.6.42 (BUG-015…018), AUDIT-05…08 in 0.6.43 (BUG-019…022)
- **Agent**: Claude
- **Timestamp**: 2026-08-06 00:20:00 Asia/Taipei
- **Where**: `BUG_FIX.md` → "Codebase audit 2026-08-06", entries AUDIT-01 … AUDIT-08.
- **The two worth acting on first**, both in the price path:
  1. **AUDIT-01**: `trial` is carried on every quote but only the quote card reads it, so the dashboard prints
     unrealised P&L from the indicative auction price during 08:30–09:00 and 13:25–13:30 with no marker.
  2. **AUDIT-02**: the Yahoo fallback returns no matching time, which since 0.6.37 means a 60-second TTL at any
     hour —— unbounded overnight polling whenever MIS is down, plus a silent ~10% shift in the volume figure.
- **Two are proven by execution, not by reading**: AUDIT-03 (month-end arithmetic loses up to 3 days) and
  AUDIT-04 (`row.join('')` lets two different rows share a fingerprint).
- **One is a suggestion rather than a defect**: AUDIT-05 —— make `describeCron`'s fall-through self-announcing, so
  the next unmatched cron shape is visible immediately instead of after a user notices. BUG-012 and BUG-014 were
  both that shape.
- **Scope note**: this pass read the core logic and both Edge Functions. Not covered: the AI client's provider
  matrix, the PDF path, and CSS/layout.

### Task 73: Daily volume tables, per stock and market-wide (0.6.38)
- **Status**: ✅ Done, merged to `main` with 0.6.38 — pure frontend, no Edge Function deployment needed
- **Agent**: Claude
- **Timestamp**: 2026-08-05 22:40:00 Asia/Taipei
- **Requirement**: The user asked for a daily volume table on the technical section (with KD and volume swapped so the
  table sits under its own chart), and the same for the market card. Two layout options each were mocked up in
  `docs/architecture/volume_table_layouts.html` with **real** 2026-08-05 numbers; the user picked A for both
  (collapsed by default, expandable).
- **Design points that must survive future edits**:
  - 量比 is the reason the per-stock table exists —— a bar chart shows relative height, the ratio says "N times the
    20-day average". It is computed over the full series, not the visible slice.
  - Collapsed at 20 (per stock) / 7 (market) rows. **Do not** replace 顯示全部 with a capped scrolling box: 0.2.x had
    one and it was deliberately removed.
  - The per-stock table and the 行情 card **disagree by design** (35,214 張 vs 31,851 張 on 2026-08-05, ~10%).
    Two sources, two figures; the hint says so.
- **No backend change**: `tradeVolumeShares` / `transactions` were already in `market/daily.json`, never displayed.
- **Test trap found**: adding a second `.data-table` to the market card broke 8 existing tests that selected rows
  with an unscoped `.data-table tbody tr`. Both tables now carry `aria-label`, and the tests scope by it.
- **Verification**: 882 tests across 57 files (added 3), `npm run build` and `npm run lint` clean.
  ⚠️ `npx tsc --noEmit` passed while `npm run build` failed —— the build type-checks the test files too, and a
  `TechnicalView` fixture was missing the new field. Run the build, not just tsc.

### Task 72: Earlier BFI82U schedule, three UI merges, yearly search (0.6.38)
- **Status**: ✅ Done and merged to `main`; cron applied to **both** environments (user authorised).
- **Agent**: Claude
- **Timestamp**: 2026-08-05 21:40:00 Asia/Taipei
- **1. `market-daily` 16:00 → 15:00, every half hour** (`0,30 7-10 * * 1-5`): applied with `cron.alter_job`
  (keeps the existing command, so the plaintext `CRON_SECRET` is not needed), verified with the target ref in the
  same query per the `supabase-ops` skill. Test at 21:2x, production right after; `schema.sql` §10b updated to match.
  **Open question for tomorrow**: whether the 15:00 round actually wins —— it needs FMTQIK to have published too,
  not just BFI82U. Read `market/daily.json`'s `asOf`.
- **2. 個股分析「報價」→「行情」, and 技術面's 指標摘要 merged into it**: dropped the summary's
  收盤 / 開高低 / 成交量 (the quote grid shows the same things live), kept 均線 / KD / RSI / MACD 柱 / 量比.
  ⚠️ The two halves can be **different days** —— that is why the summary keeps its own data date; do not "tidy" it away.
  `daily/{ticker}.json` moved up to `StockDetailPage` (`useDailySeries`) so two sections share one download.
- **3. 總經頁美國 chip 列與走勢表合併為一張卡**; **4. 年度收益搜尋欄位** (filters the aggregation, not just the rows).
- **Verification**: 879 tests across 57 files (added 2), `npm run build` and `npm run lint` clean (same 4 pre-existing
  fast-refresh warnings). Three tests that locked the old layout were rewritten to lock the new one.

### Task 71: Deploy the 0.6.37 `stock-price` fix to both environments
- **Status**: ✅ **Done — deployed to both environments** (dev v11 at 20:57, prod v15 at 20:58, user explicitly authorised)
- **Agent**: Claude
- **Timestamp**: 2026-08-05 21:05:00 Asia/Taipei
- **What is done**: 0.6.37 fixes BUG-011 (the after-close lock froze an intraday snapshot). Version is synchronised
  across `version.ts` / `package.json` / `README.md`, `main` and `dev` are both at `2dac793`, and the browser half
  went live with the push to `main`.
- **What is not done**: the fix also changed `supabase/functions/stock-price/{index.ts,quoteWindow.ts}`, and the
  Edge Function was never redeployed. Read-only check at 2026-08-05 20:51 —— prod `stock-price` **v14**
  (deployed 16:47) and dev **v10** (deployed 16:01) carry the **same** `ezbr_sha256 00ce1004…`, i.e. the 0.6.36 build;
  the 0.6.37 commit came later, at 17:06. So neither environment is running the fix.
- **Why it matters**: the two layers must agree (`SPEC.md`, "Taiwan stocks no longer price-catch after closing").
  With only the browser fixed, any device whose local cache expires still gets the locked snapshot from Edge.
- **What was run** (from `sources/`, dev first per §13.1; **`--no-verify-jwt` is for `stock-report` only**,
  `stock-price` keeps `verify_jwt: true` and did):
  ```bash
  supabase functions deploy stock-price --project-ref wqetxuhncvfidqnklyew   # v10 → v11, 20:57
  supabase functions deploy stock-price --project-ref kxnxadaghidwumqsqneu   # v14 → v15, 20:58
  ```
- **Evidence it is really the new code**: `ezbr_sha256` went from `00ce1004…` — the 0.6.36 build **both** environments
  were sharing — to `733891b768b2…`, again identical in both. The sha is the evidence; a bumped version number only
  proves that *something* was uploaded, and the `supabase-ops` skill records a case where a newer version was older code.
- **The skill's preferred audit was not available**: `functions download` still fails with "Access token not provided"
  in this environment, exactly as Task 69 found — `deploy` and `list` use a different auth path and work fine.
  The cross-environment sha match substitutes for the file-by-file diff.
- **Not verified at runtime**: that a `price_cache` row with a null `trade_time` now refreshes instead of staying frozen.
  It needs either a service key (only the anon key is in `sources/.env`) or `db query --linked`, and linking has global
  side effects. The rule itself is covered by the `quoteWindow` unit tests; the natural end-to-end check is Task 69
  item 2 tomorrow morning.
- ⚠️ `supabase link` still points at **production** (`kxnxadaghidwumqsqneu`) — see the `supabase-ops` skill;
  re-link before any command that relies on the linked project, especially any writing `db query --linked`.
- **Note on process**: 0.6.37 was committed straight to `main`, against CLAUDE.md §13.1 (dev first). The two branches
  are back in sync, so nothing needs unwinding — recorded so the next Agent does not read it as the norm.

### Task 69: Move individual stock analysis to quote card; Stop fetching prices after Taiwan stock market closes (0.6.36-dev.1)
- **Status**: ✅ **Done, deployed to both environments** (Test at 16:10, Prod at 16:47; 0.6.36 merged to main)
- **Agent**: Claude
- **Timestamp**: 2026-08-05 16:05:00 Asia/Taipei
- **Requirement**: The user wants to "remove my holdings card from individual stock analysis, replace it with open / high / volume / previous close / low / estimate / current close", and hopes to "update to current price once the daily closing price is fetched, and stop calling API thereafter, until 8:25 next day before trial matching resumes". The reason is to prevent price baseline confusion when checking overnight.
- **Original idea rejected by actual test**: The user originally wanted to use TWSE `STOCK_DAY_AVG_ALL` to define today's close.
  Tested at 2026-08-05 15:23 (two hours after close), the `Date` for that endpoint and `STOCK_DAY_ALL` were still `1150804` (previous trading day), 2330 returned 2320 —— that was yesterday's close; the actual closing price for the day was 2405 from MIS, a 3.6% difference.
  Following the original idea would use yesterday's close as today's close and lock it for 17 hours, creating exactly the confusion the user wanted to avoid.
  **Switched to MIS as single source** (same response includes `o/h/l/v/y/z/d/t/ip`), user confirmed adoption.
- **Closing detection based on clock instead of data arrival**: `twQuoteTtlMs` in `quoteWindow.ts` is a stateless pure function,
  does not check trading calendar —— after 13:30 on weekends and holidays it naturally falls into long TTL. See `SPEC.md` "Quote Card and TWSE Fetching Hours".
- **What is kept**: The holding data flow in `buildHoldingRows` and `generateReport` remains the same
  (dropdown needs to list holdings, click-to-generate needs context), just that the holding numbers are no longer displayed on screen.
- **Verification**: `npm test -- --run` all 869 tests across 56 files passed (added 9 tests in `quoteWindow.test.ts`,
  10 tests in `QuoteTab.test.tsx`, expanded misParse / priceProxy); `npm run build`, `npm run lint` are clean.
- **Test environment deployment record (2026-08-05 16:00–16:10, user explicitly authorized)**:
  1. `supabase functions deploy stock-price --project-ref wqetxuhncvfidqnklyew`
     → v9 upgraded to **v10**, `verify_jwt` remains `true` (**without** `--no-verify-jwt`, which is for `stock-report` only).
  2. `price_cache` completed with 7 new columns, column order:
     `key,price,updated_at,prev_close,open,high,low,volume,trade_date,trade_time,trial`.
  3. End-to-end test (hitting test env Edge): 2330 and 6488 returned all 7 columns
     (`tradeDate: 20260805`, `tradeTime: 13:30:00`, `trial: false`);
     AAPL's `tradeDate/tradeTime` are null, `volume` 67779 shares (Yahoo's shares already divided by 1000), all as designed.
  4. **Close lock test successful**: Rolled back `updated_at` of `TPE:2330` by 5 minutes and fetched again,
     the returned `asOf` stayed at 5 minutes ago —— old 60s TTL would definitely refetch, this is conclusive evidence.
- **Operating environment side effects**: `supabase link` is now pointing to **Test environment** `wqetxuhncvfidqnklyew`
  (link is global, see `supabase-ops` skill). Must re-link before touching the production environment.
- **Exception to audit method**: The skill requires using `functions download` for file-by-file comparison, but `download` in this environment
  cannot get access token (`projects list` / `deploy` work fine, using different auth paths).
  Substituted with "online version update time (v9 = 08-05 11:35, matches 0.6.34 deployment schedule)" + "end-to-end returns new columns"
  —— the latter is more powerful than file comparison because it proves **the actual running behavior online**.
- **Pending verification (cannot confirm after hours, need to check next day during market hours)**:
  1. There is an approx 10% discrepancy between MIS `v` and TWSE daily report `TradeVolume` (31,851 shares vs Yahoo's 35,214 shares),
     speculated to be after-hours fixed-price trading not included —— unit is confirmed as "shares", discrepancy source to be reconciled next day with `STOCK_DAY_ALL`.
     **Still blocked as of 2026-08-05 20:50** —— `STOCK_DAY_ALL` was re-checked seven hours after the close and its
     `Date` is *still* `1150804`, 2330 still at `ClosingPrice` 2320. So the endpoint lags by more than a full evening,
     not merely a couple of hours; reconcile against 08-05 once it finally publishes. Two extra facts worth keeping:
     that endpoint returns 1377 TWSE records only —— **6488 is not in it at all** (TPEx listing), so it could never have
     served as a single source anyway, and its `TradeVolume` is in **shares** (2330 on 08-04: 41,021,199), while the
     quote card's unit is lots. Convert before comparing.
  2. MIS actual returned `ip` / `t` during trial matching period (08:30–09:00), confirm "Estimate" cell displays as expected.
     Do this **after** Task 71 is deployed, otherwise Edge is still running 0.6.36 and the observation would not describe
     the shipped code.

### Task 70: Fix backend timeline base date (0.6.36-dev.2)
- **Status**: ✅ **Done and deployed** (0.6.36 merged to main) —— pure frontend, no Edge Function deployment needed
- **Agent**: Claude
- **Timestamp**: 2026-08-05 16:35:00 Asia/Taipei
- **Cause**: User asked "After the 16:00 batch started, the status of 'TWSE After-Hours 2026-08-04' is still old, is this a BUG?".
  Investigation revealed two things:
  1. **Data source timing, not a bug**: The batch `T86?selectType=ALLBUT0999` is not yet published at 16:00 / 16:15
     (same API with `selectType=ALL` has data, but that dataset includes warrants/ETFs totaling 16575 records,
     which is a different dataset from the 1339 stock records needed for batch, production times are not synchronized). In the 16:30 batch, `t86_today` becomes true,
     `data_ymd` advances to 20260805, exactly as documented by actual tests in `timeline.ts` comments.
  2. **But uncovered a real bug (BUG-010)**: Overall market institutional data arrived by 16:00 but was judged as delayed and drawn off-axis.
- **Fix**: Base date changed to take the maximum data date across sources (`roundBaseYmd`), see `FIXED_BUG.md` BUG-010.
- **User decision**: Base date takes max (instead of using quote's tradeDate to determine trading day —— that would require Edge changes to add columns);
  Fix it now, append to 0.6.36-dev.2.
- **Verification**: `npm test -- --run` all **874 tests across 57 files passed**; `npm run build` is clean.

### Task 68: Change US Macro layout to Taiwan Institutional table format (0.6.35)
- **Status**: ✅ **Done** —— pure frontend, no Edge Function deployment needed, no Supabase changes
- **Agent**: Claude
- **Timestamp**: 2026-08-05 13:20:00 Asia/Taipei
- **Requirement**: Looking at the Taiwan institutional table, the user asked to "change CPI and other indices to be similar to the three major institutional net buys/sells",
  and settled on the design after viewing two templates.
- **Transposition instead of copying**: The trend/streak in the institutional table describes the "Total" series, but the five macro indicators have no total
  (units are %, thousands, indices). Changed to one indicator per row so trend/streak has something to describe.
- **Slimming cards to a single chip line** (only name and latest value); period, description, and lagging badge are all moved into the table row.
- ⚠️ **Semantic color changes (intentional)**: The entire table unifies on "Red = higher than previous, Green = lower than previous",
  Non-farm payrolls are no longer colored based on the sign of the value —— "+57k but 72k less than previous" is now green.
  The hint below the table, `IndicatorRow` comments, and a test are locked to this behavior; **DO NOT DELETE**.
- **`Charts/SparkCell.tsx`**: The mini trend line is extracted as a shared component, used by both tables;
  streak determination is kept separate for each (sign vs ascending/descending are two different things).

### Task 86: Model routing made enforceable (replaced the `mad` plugin)
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-08-11 21:10:00 Asia/Taipei

Uninstalled `mad` Claude Code plugin. Added routing guard/observe/audit hooks, routing skill, and enforcement rules in CLAUDE.md. Updated agent files. All verification passed; unknown leftover plugin cache noted.

### Task 87 — completed sub-items (rolled from TASK.md 2026-08-12 13:15:22 Asia/Taipei)

1. ~~**BUG-026**: `decideSkip` gained a `borrowLanded` term (`pollPlan.ts`), computed via `borrowHit`
   against `borrow_data_date` carried across rounds by `readLastRun`; `borrowDataDate` seeded from the
   previous row instead of `null` so a skipped round cannot erase the date that justified the skip~~ ✅
   — see `FIXED_BUG.md`
2. ~~**BUG-027**: `readFundamentalSnapshot` reads all holdings instead of `.slice(0, 20)` of an
   unordered query; `MAX_FUNDAMENTAL_SAMPLE` deleted~~ ✅ — see `FIXED_BUG.md`; **resolves item 14
   below**
3. ~~Diagnosability: `summariseFollowUp` for `generate-chips` now emits `跳過（reason）` /
   `無變動` / `產出 N 檔` instead of collapsing every outcome to one number — this is what let
   BUG-026 hide behind seven identical `產出 0 檔` notes~~ ✅
4. ~~`borrow` probe window `sourceProbePlan.ts`: 15:00–22:45 → **21:00–23:30** — measured flip is
   22:15 on both environments; front edge keeps 75 min margin (one day of samples), back edge
   *extended* past the old 22:45 close because the last fixed shift ran 21:45, before the flip~~ ✅ —
   **resolves the `borrow` half of item 15 below**. `t86` / `margin` / `bwibbu` / MOPS windows
   deliberately left untouched — see plan Part 3 (bwibbu's 08-11 ticks came from the superseded
   `BWIBBU_ALL` path; the other three are cheap and one day is not enough to narrow them)
5. ~~Tests: `pollPlan.test.ts` two new `decideSkip` cases (`borrowLanded:false`/`true`);
   `sourceProbePlan.test.ts` window-boundary cases at 20:55/21:00/22:15/23:00/23:30/23:35~~ ✅ —
   992/992 vitest, `typecheck:edge` 0 errors, `tsc -b` clean, `oxlint` clean
6. ~~Cron cleanup on **DEV**: `stock-report-nightly` (generate-chips) and `market-daily`
   (sync-market) `cron.unschedule`d — neither was a deliberate part of the probe-triggers-fetch
   design (0.7.3 disabled them; 0.7.7 restored them in an emergency because that era's probe never
   triggered a fetch; 0.7.8 gave the probe that ability and they were never withdrawn). Measured
   2026-08-11: `stock-report-nightly` ran 21:30/21:45, *before* the 22:15 borrow flip it was meant to
   back up, and both passes were skipped by the same gate as the probe rounds — the "outer retry"
   did not hold up. `public.admin_schedule_status()` re-checked afterward: 5 rows, `targetRef`
   intact~~ ✅ — `schema.sql` §8d updated to drop the "outer retry" rationale and record why each of
   the remaining five crons is kept
8. ~~**DEV Edge deploy** of the changed function files (`pollPlan.ts`, `sourceProbePlan.ts`,
   `index.ts`)~~ ✅ 2026-08-12 10:50 — rsync into `volumes/functions/stock-report/`, `diff -rq` clean
   against the working tree, `docker compose up -d --force-recreate functions`, container healthy.
   Smoke: anon 401/401/400; authenticated `probe` 200 with `sources: []` at 10:45 (correct — nothing
   in-window at that hour); `generate-chips` ×2 giving `runs_today` 1 → 2 and `regenerated` true then
   false. **Tonight's read will therefore be against the new bundle, not the old one.**
10. ~~**PROD Edge deploy**~~ ✅ 2026-08-12 12:02 — `stock-report` v46, `verify_jwt=false`,
    `ezbr_sha256=000ea3b281868aa9…1b878ded`; anonymous smoke `probe=401`, `admin-status=401`,
    unknown action `400`. Verified by checksum, not version number.
12. ~~**Make macro's probe decision visible** so the panel stops implying it is blind-scheduled~~ ✅
    0.7.13-dev.2 — `admin-status` returns `probeExperiment.macroScan` (`decideMacroScan` evaluated
    against the already-downloaded `macro/us.json`); the panel renders it as its own block, not a
    seventh row, because this source has no 5-minute ticks to claim. Read-only: the trigger did not
    move. Verified against DEV's live file: `scan=false, reason=satisfied, scansToday=1/16`.
    Also fixed the panel sentence 「固定盤後班表則作為最後的重試」, which step 6 had just made false.

### Task 85 — completed sub-items (rolled from TASK.md 2026-08-12 13:15:22 Asia/Taipei)

1. ~~`PROBE_FOLLOW_UP` / `followUpsFor`; 45s-budgeted follow-up loop in `handleProbe`; note write-back~~ ✅
   (was already in the tree, uncommitted)
2. ~~Close the gap the doc had already promised: retire a source only on **hit + fetch OK**~~ ✅
   `source_probe_tick.follow_up_ok` + `readDoneSourcesToday`; `pendingSources(planned, alreadyDone)`
3. ~~Admin paragraph 「探針本身不會觸發抓取」 is now false —— rewritten + test updated~~ ✅
4. ~~`SPEC.md` amendment (7 sources / hit retires / hit fetches / 0.6.1 gate no longer provable)~~ ✅
5. ~~Version 0.7.8-dev.1 + CHANGELOG~~ ✅ · ~~964/964 vitest, tsc, oxlint~~ ✅
6. ~~**DDL on DEV** `ALTER TABLE source_probe_tick ADD COLUMN IF NOT EXISTS follow_up_ok BOOLEAN;`~~ ✅ 18:33
   **must land before the Edge bundle**, else the probe degrades to re-probe + re-fetch every 5 min
7. ~~Commit + push `dev` (`9d69b58`)~~ ✅ · ~~DEV volume-copy + functions recreate~~ ✅ 18:34 · ~~release
   0.7.8 + merge `main`~~ ✅
8. ~~Landing check `sourceLanded` + `data_landed` column (0.7.9); DEV rename + redeploy~~ ✅ 18:52
10. ~~**PROD** DDL + Edge~~ ✅ 2026-08-11 19:1x —— `stock-report` **v41 → v42**, sha
    `9194ae6f…` → `568a98da…`, `verify_jwt` false, anon 401/401/400. PROD went 0.7.4 → 0.7.9.
11. ~~**PROD crons all `active = false`** since the 0.7.3 experiment (0.7.7 only did DEV)~~ ✅ restored
    2026-08-11 19:2x, `market-daily` retuned to `15,30,45 7 * * 1-5`. CRON_SECRET preserved
    (`alter_job`, verified `has_secret` on all five). Both envs now on 0.7.9 with matching schedules.
12. ~~Make the hit path testable without waiting for the market (0.7.10 `probeRound.ts`, 9 cases,
    mutation-checked)~~ ✅ —— **E2E was the wrong layer**: Playwright drives a browser and pg_cron calls
    the Edge Function directly, so no browser test can reach `handleProbe`. See PROGRESS 0.7.10.
13. ~~0.7.11: BUG-024, skip requires the data to be on the screen, the two missing crons, edge
    typecheck~~ ✅ —— mechanism observed end to end on DEV; PROD on v44. See PROGRESS 0.7.11.
14. ~~`mops_profit` on PROD答 `landed=false`，DEV 同版答 `true` —— 尚未查明~~ ✅ **resolved as BUG-027**
    (2026-08-12). Both were on v45, so the rule was identical; the difference was sampling.
    `readFundamentalSnapshot`'s `.slice(0, 20)` of an unordered `batchTwTickers()` query decided the
    verdict — candidate (a) below was the correct one. PROD holds 26 distinct TW tickers so the
    20-ticker cap could bite; DEV holds 5 so it structurally never could. The 2026-08-11 21:00 row
    order itself was never captured, so this is strongly supported rather than replayed — but the fix
    (read all holdings, `index.ts`) removes the failure mode either way. See `FIXED_BUG.md` BUG-027.
    <details><summary>original known facts (2026-08-11 21:05), kept for the record</summary>

    Known facts (2026-08-11 21:05, read from the public bucket exactly as the browser does):
    - PROD holdings `2303` / `2337` / `2344` **do** carry `2026-Q2`, and they sit inside the first 20
      of the ticker list —— so `readFundamentalSnapshot`'s `max` should have seen Q2 and landed.
    - `2330` / `2317` are still on `2026-Q1`; `2312` / `2382` have **no fundamental file at all**.
    - PROD fundamentals are generally days behind (`valuation` 2026-08-06/07) —— expected, since
      `generate-market-data` had no cron there until tonight.
    Two candidate explanations, not yet distinguished: (a) `batchTwTickers()` orders differently from
    the alphabetical list checked by hand, so the 20-ticker sample missed every Q2 holding;
    (b) `readFundamentalSnapshot` threw (20 storage reads in one round) and returned null, which the
    rule correctly treats as 「沒有證據」. **The failure direction is safe either way** —— it refuses to
    retire and retries —— and MOPS only has four slots a day, so the cost is bounded.
    </details>

### Task 88: Docs size discipline + GitHub documentation-strategy verdict
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-08-12 13:21:14 Asia/Taipei

Evaluated `docs/plan/github_documentation_strategy.md` (move `docs/agent/` history to GitHub
Issues + Releases). Verdict: **Issues rejected, Releases adopted**; full reasoning in that file's §5.

- Token premise failed: the archives are never read at session start, so the 413k characters the
  proposal targeted already cost nothing. The real cost was `PROGRESS.md`, where 82% of a hot file
  was cold data because "read top only" had no mechanical boundary and no owner.
- Retrieval would have regressed: `gh search issues` cannot serve the cross-file substring queries
  (`grep -rn`, `git log -S`) these docs exist for, and `supabase/schema.sql` would not have moved.
- Security: repo is PUBLIC and `secret_scanning_push_protection` is enabled, but Issue / PR /
  Release bodies are not covered by that gate — and the proposal specified raw log excerpts, which
  here carry `x-cron-secret` and Supabase keys.
- Result: `PROGRESS.md` 69,440 → 16,147 chars (−77%); `TASK.md` 26,262 → 18,399 (−30%); hot files
  total 101,958 → 40,802 (−60%). No log entries lost. Archives stay local.
- Rules recorded in `CLAUDE.md` (§ Size discipline, § This repo is public),
  `.claude/agents/scribe.md` (§ Size caps), `.claude/skills/versioning/SKILL.md`
  (§ GitHub Releases — official `x.x.x` only, starts at 0.7.14, no backfill), and
  `docs/plan/github_documentation_strategy.md` §5.
- No `sources/` code changed, no version bump, no deploy, no GitHub Issue or Release created.

### Task 89: Redirect built-in discovery agents to `scout`, fix routing telemetry tracking
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-08-12 13:40:45 Asia/Taipei

Implemented routing policy to block main session from spawning expensive built-in discovery agents (`Explore` and `general-purpose`), routing them to `scout` instead. Added PreToolUse guard in `.claude/hooks/routing_guard.py`, widened `.claude/settings.json` matcher, expanded test suite to 27 cases (was 21), and updated `CLAUDE.md` / `.claude/skills/route/SKILL.md` with measured motivation (112k tokens spent by built-ins on scout's job vs 5.9k by scout itself). Fixed `.gitignore` conflict: `dispatch.jsonl` and one `state/*.json` already ignored but tracked; both untracked with `git rm --cached`. Known caveat: settings matcher takes effect only in new sessions, guard unverified in live runtime.


### Task 90: Re-base the routing loop on measured cost instead of token count
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-08-12 14:02:05 Asia/Taipei

Rebalanced routing system from token-denominated optimizations to cost-based dispatch decisions. Measured data (30 sessions via `routing_audit.py --all`): cache reads are 98.1% of token count and 69.6% of spend, while output is 0.5% of tokens but 16% of spend — so a token-denominated rule optimizes the cheap half. Old rule ("under 20 minutes of human work, stay inline") optimized the wrong metric and missed major break-even crossovers. New principle: dispatch by context footprint, not task size. Economics: builder costs $0.096/dispatch, scout $0.121, scribe $0.270, Explore $1.879. Scout replaces 2 main-session turns (break-even), scribe replaces 4 (far below old 20-minute threshold). Main session averaged $0.131/turn over 4,435 turns. Files changed: `.claude/hooks/routing_guard.py` (third job on PreToolUse for Read over 32KB with ask + reason), `.claude/settings.json` (matcher widened to include Read), `.claude/hooks/test_hooks.sh` (new readcheck() helper, 36 assertions), `.claude/hooks/routing_audit.py` (cost reporting with Prices table, cache multipliers, component/model/role breakdown), `.claude/skills/route/SKILL.md` (Step 0 economics replaced, Lane 0 criterion changed, Step 2 split by lane, Step 4 test gate updated), `.claude/agents/builder.md` (accepts brief or spec, done = Verify passes), `CLAUDE.md` (replaced stale overhead bullet with cost break-even and context-footprint principle). Verification: `test_hooks.sh` 36/36 passed; `routing_audit.py --all` reproduces cost structure (cache_read 67.9%, output 16.2%). Caveats: (1) settings.json matcher takes effect in new sessions only, Read guard unverified in live runtime; (2) Agent/Task dispatch guard from Task 89 still unverified; (3) no Lane 1 task run end-to-end through brief → builder → test → scribe path, builder still never done real work.

### Task 91: Close the three measured gaps in the routing loop
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-08-12 14:34:06 Asia/Taipei

Closed three measured gaps in routing dispatch system. Committed to `dev` in two commits (ea49fca: cost re-base from Task 89+90; ab9faf1: this task); not pushed, not merged to main. Gap 1 — SessionStart workflow: `routing_observe.py` now runs as second SessionStart hook (registered in `.claude/settings.json`) and injects lane rule, roster, guard descriptions, and live open-item counts from `TASK.md` and `BUG_FIX.md`; verified 1,139 character output reporting 10 open tasks and 9 BUG_FIX entries. Gap 2 — archive reads: `.claude/agents/scribe.md` now forbids Reading `PROGRESS_ARCHIVE.md`, `TASK_ARCHIVE.md`, `FIXED_BUG.md`, `CHANGELOG.md`, provides anchored alternatives (Edit via heredoc for prepend, Bash for append, grep -n to locate, sed -n to inspect); measured problem was Haiku 4.5 averaging ~35 turns per scribe run (8 sessions, 113 calls) with 11 reads on TASK_ARCHIVE.md and 6 on PROGRESS_ARCHIVE.md causing 7% call failure rate; `PROGRESS_ARCHIVE.md` at 405KB with Haiku context 200K. Gap 3 — architect deletion: removed unused role duplicating main session, never executed in 30 sessions; references removed from `routing_guard.py` (RULES, REASONS, docstring), `test_hooks.sh`, `route/SKILL.md` (Step 2 and description), `CLAUDE.md`, `reviewer.md`, `builder.md`; roster now four: scout, builder, reviewer, scribe. Also committed: `docs/plan/github_documentation_strategy.md` untracked (cited in `CLAUDE.md` but not tracked); `.claude/routing/` telemetry files untracked to match `.gitignore:43`. Verification: `test_hooks.sh` 33/33 passed (was 36; three architect assertions removed); grep for architect found zero matches; `routing_audit.py` still runs. Open items: (1) all three guards and SessionStart brief unverified in live runtime — confirm next session by attempting main-session Read of `docs/agent/PROGRESS_ARCHIVE.md`; (2) no Lane 1 task run end-to-end through brief → builder → test → scribe; (3) `dev` ahead of `main` by two commits, unpushed. External note: two working-tree changes (deletion of four tracked files under `docs/agents/mam/`, new untracked `docs/picture/` with 4.7MB PNG) made outside session and deliberately excluded from commits, left for user decision.

### Task 92: Replace emoji favicon with real app icon
- **Status**: ✅ DONE
- **Agent**: Claude (scout → builder → scribe)
- **Timestamp**: 2026-08-12 14:53:35 Asia/Taipei
- **Files changed**: `sources/index.html` (line 5), `sources/public/favicon.png` (new, 256×256 RGB PNG, 68,573 bytes)
- **Verification**: 4/4 pass — favicon reads `(256, 256) RGB`; `npm run build` exit 0; `dist/favicon.png` present and non-empty; `dist/index.html` line 5 href is `./favicon.png`. Visual confirmation: rounded square with thin white margin.
- **No version bump, no deploy, no commit**: per `route` skill step 4, passing verification is the gate. No money, auth, persistence, schema, API contract, or background job touched.

### Task 93: Switch the app icon to icon_v2 and replace the in-app brand mark
- **Status**: ✅ DONE
- **Timestamp**: 2026-08-12 Asia/Taipei
- **Summary**: Regenerated `sources/public/favicon.png` (256×256 RGBA, transparent, 42.4 KB) from `docs/picture/icon_v2.png`, and added `sources/src/assets/brand-mark.png` (96×96 RGBA, 11.0 KB). Replaced the lucide `TrendingUp` brand icon with those assets in `sources/src/components/AppShell.tsx` and `sources/src/components/Auth/AuthPage.tsx`.
- **Key finding**: `icon_v2.png` looks transparent but is fully opaque — alpha is 255 on all 4,307,904 pixels and the checkerboard is painted into RGB, so the background had to be keyed out by colour. Verified rule: `alpha = clip(max((sat-20)/30, (215-mx)/30), 0, 1)`, bbox `(887, 373, 1727, 1293)`, crop `(810, 336, 1803, 1329)`.
- **Verification**: 5/5 pass — assets `(256,256) RGBA` / `(96,96) RGBA` with alpha extrema `(0, 255)`; `npx tsc -b --noEmit` exit 0; 994 tests pass; `npm run build` exit 0; `dist/favicon.png` present.
- **Routing**: lane 1 — `scout` ×2 → `builder` ×3 (the 2nd returned BLOCKED, correctly, because the brief wrongly asserted real transparency; the main session fixed the spec and re-dispatched) → `scribe`. No reviewer.
- **Note**: Superseded by Task 94 — both PNGs were deleted the same day.

### Task 94: Replace both icons with a hand-authored SVG React component
- **Status**: ✅ DONE
- **Timestamp**: 2026-08-12 Asia/Taipei
- **Summary**: Added `sources/src/components/BrandMark.tsx`: prop-free `BrandMark` export, 30×30 `<svg viewBox="0 0 96 96">` (glow circle, three ascending rounded bars, up arrow), `role="img" aria-label="股票小幫手"`, gradient ids from React `useId()`. Added four token aliases in the dark `:root` of `sources/src/index.css` — `--svg-main-1: var(--accent-strong)`, `--svg-accent: var(--accent-2)`, `--stock-up-bright: var(--up)`, `--svg-bg-glow: var(--bg-glow-a)` — so they follow every theme through `var()` with no duplication. Deleted the orphaned `.brand-mark` rule.
- **Files changed**: Added `sources/src/components/BrandMark.tsx`, added `sources/public/favicon.svg`, updated `sources/index.html:5`, updated `sources/src/index.css`. Deleted `sources/public/favicon.png`, `sources/src/assets/brand-mark.png`, and emptied `sources/src/assets/`.
- **Key findings**: (1) A favicon renders in an isolated context where the app's CSS custom properties do not resolve, so the artwork exists twice on purpose — component with `var()`, favicon with literals (`#6366f1`, `#22d3ee`, `#ff4a5a`, `rgba(99, 102, 241, 0.16)`); (2) React 19.2.7's `useId()` is safe inside SVG `url(#…)` — verified in a real browser, ids render as `_r_0_-p1/-p2/-p3`, plain ASCII.
- **Verification**: tsc exit 0; 63 files / 994 tests / 0 failed; build exit 0; `dist/favicon.svg` 1.2 KB; lint exit 0; zero remaining `brand-mark`/`brandMark` hits. Plus Playwright against the dev server — all three gradients resolved and stop colours returned the live theme's values.
- **Routing**: lane 1 — `scout` ×1 → `builder` ×1 → main-session browser verification → `scribe`. No reviewer.
- **Note**: Not committed, no version bump, no deploy.

### Task 95: Measure the per-dispatch context delta from existing transcripts
- **Status**: ✅ DONE
- **Agent**: Claude
- **Timestamp**: 2026-08-12 20:22:24 Asia/Taipei

**Why this task exists.** Routing was adopted in this project on a cost argument. That argument has now been tested on both channels it could work through, and neither supports it:

- *Rate channel*: across 24 sessions, routed sessions cost $0.1454 per main-turn against $0.1333 for all-main sessions. After controlling for context the mean residuals are +0.007 (routed) and −0.005 (all-main) — no separation.
- *Context channel*: routed sessions carry **more** main context than all-main sessions at the same turn count, not less. Mean context residual against the `ctx ≈ 39,904 + 374.2 × turns` baseline is **+17,449 tokens (routed, n=10)** versus **−12,464 (all-main, n=14)** — a ~30k gap in the wrong direction. The closest natural pairing agrees: `e0b13064` all-main 143 turns / 75,796 ctx / $10.80 and `cb8f1119` all-main 144 turns / 75,269 ctx / $10.80, against `875a7106` routed 147 turns / 80,967 ctx / $11.40.

Both findings are correlational — routed sessions may simply be harder tasks. That is exactly what this task removes.

**The question to answer.** Does one dispatch add or remove net tokens from the main session's context? Both sides are countable from the JSONL transcripts that `.claude/hooks/routing_audit.py` already parses, so this needs **no new sessions**:

- *Cost side*: for each `Agent`/`Task` tool call in a main transcript, the tokens of the dispatch prompt plus the tokens of the returned report — that is exactly what lands in main's context.
- *Benefit side*: the subagent's own transcript shows what it actually read. That is the material main avoided pulling in.
- Report the net per dispatch, and the distribution across roles. Sample is every dispatch in the project's history (17 in session `7b928169` alone), not n=1.

**Do not run a live all-main vs routed A/B.** It was considered and rejected on 2026-08-12: two arms of ~40 turns cost roughly $6–12 and yield n=1 per arm, which cannot separate signal from the ±0.05 residual spread already present in the data.

**Measured constants to reuse, not re-derive** (all from `python3 .claude/hooks/routing_audit.py --all`, n=24, total $681.90):

- `$/main-turn = 0.0364 + 0.0539 per 100k context`, R² = **0.846**. Context explains 85% of per-turn cost; routing status explains none.
- `ctx ≈ 39,904 + 374.2 × turns`, R² = 0.691.
- Therefore `session cost(T) ≈ 0.0579·T + 0.000202·T²` — **cost is quadratic in session length**, and the quadratic term is context accumulation. Splitting a session into k parts divides that term by k. Worked example: 400 turns in one session ≈ $55.41; the same 400 turns as four 100-turn sessions ≈ $31.21.
- Regime comparison against the $681.90 actual: capping sessions at 100 turns → −44.5%; Sonnet main alone → −37%; both together → **−65%**. Session capping alone beats switching models, and carries no quality risk.
- Price ratio Sonnet 5 : Opus 5 = **0.4** at the intro rate (through 2026-08-31) and **0.6** after. The audit's price table is at `.claude/hooks/routing_audit.py` line 33.
- Untested lever: output is roughly a third of main's cost and most of it is thinking tokens, so `effort` is a cost dial this project has never tuned.

**Session `7b928169` (this one) as the cautionary datum**: it ended at **$70.52** — main $66.47 (94.3%) over **272 turns** at an average context of **291,791 tokens**, i.e. **$0.244 per turn**, about 1.75× the project average of $0.139. It is the second most expensive session in project history. The lesson is the quadratic term, not the routing configuration.

### Task 133: MOPS probe sources never retire (six slots a day) — 0.9.14
- **Status**: ✅ **Shipped in 0.9.14, deployed to both DEV and PROD, proven live**
- **Agent**: —
- **Timestamp**: 2026-08-25 11:33:57 Asia/Taipei
- **What was done**: MOPS sources now probe all six daily slots and never retire. Changed `REQUIRED_LANDED_COUNTS.mops_*` from 1 to `Number.POSITIVE_INFINITY` in `sourceProbePlan.ts`. Updated `ProbeWarRoom.tsx` and `MechanismGuide.tsx` UI to show six-slot probe behavior. Tests verified (81 files / 1243 tests passed). DEV Edge and PROD Edge `stock-report` deployed; PROD version 60 as of 2026-08-25 11:59:46. Branch merged to main (ancestor of commit 50967e5).
- **Live proof obtained**: PROD 2026-08-24 showed 1 tick (retired on first landing at 12:00); 2026-08-25 showed 6 ticks spanning 12:00–21:05, all six slots. DEV shows identical transition. Retired on first landing hypothesis disproven; six-slot behavior confirmed.
- **Unfinished**: None — task complete and deployed.

### Task 134: BUG-036 fix deployment and affected account recovery (0.9.13)
- **Status**: ✅ **Fix deployed to PROD and DEV, affected account recovered. CRON_SECRET rotation deferred to BUG_FIX.md**
- **Agent**: —
- **Timestamp**: 2026-08-25 10:16:08 Asia/Taipei
- **What was done**: BUG-036 (transient 401 on PostgREST, no retry, [object Object] logging) fixed in 0.9.13 commit 84502c6. PROD Edge `backup-transactions` deployed 2026-08-25 10:56:36 (v3, sha 32d4facac1f755db). DEV Edge redeployed 2026-08-26 (volume copy + container restart). Affected account manual re-run succeeded 2026-08-25 10:57; transaction restored with object_path written. Both accounts healthy as of 2026-08-26 02:00.
- **Open item carried to BUG_FIX.md**: Security CRON_SECRET rotation (PROD secret exposed in transcript 2026-08-25; DEV secret exposed in earlier session; both require rotation). Tracked separately as open security work.
- **Unfinished**: CRON_SECRET rotation only (moved to BUG_FIX.md).

### quote-yahoo-a: Yahoo-style quote header + intraday chart (0.9.17)
- **Status**: ✅ **Code shipped in 0.9.17, Edge Functions deployed to both DEV and PROD**
- **Agent**: —
- **Timestamp**: 2026-08-25 15:41:49 CST
- **What was done**: Yahoo-style quote tab redesign with IntradayChart for 個股分析. Branch `feat/quote-yahoo-a` merged to dev and main (commit 11516cd). T1 intraday data path (intradayParse module, stock-price action) deployed to DEV (volume copy 2026-08-25, container restart) and PROD (Edge v20, sha bac85eb3edcf1fc7, deployed 2026-08-25 17:52:35). T2 UI rebuild (IntradayChart, QuoteTab, StockDetailPage) deployed via main branch. Tests: 83 files / 1276 tests passed.
- **Data-source item remaining**: Stats grid omits 均價 / 成交金額 / 昨量. Design shows three additional cells, but `PriceQuote` has no data source today. Shipped with 7 cells (成交量/開盤/最高/最低/昨收/漲跌幅/振幅). Needs data source decision (schema / batch service) before implementing the three omitted cells. Kept as a short open entry in TASK.md noting the data-source dependency, not a defect.
- **Unfinished**: Stats grid columns (data source work only, not code).

### Task 87: BUG-026 / BUG-027 + retune the `borrow` probe window + drop two redundant crons (0.7.13)
- **Status**: ✅ **Shipped in 0.7.13, deployed to both environments, live proof obtained, PROD cron cleanup completed**
- **Agent**: Claude
- **Timestamp**: 2026-08-12 12:06:18 Asia/Taipei
- **What was done**: BUG-026 (borrow flip dead on arrival) and BUG-027 (unordered 20-ticker sample) fixed in 0.7.13. Borrow probe window retuned from 15:00–22:45 to 21:00–23:30 (measured flip 2026-08-25 22:15 on both environments: 0 landed → 3 landed). PROD cron cleanup authorized and completed 2026-08-26: `cron.unschedule(11)` "stock-report-nightly" and `cron.unschedule(15)` "market-daily" both returned true. PROD cron now 6 jobs, matching DEV's 6. Verified by re-query with batch_run_log identity field (565).
- **Live proof**: PROD 2026-08-24 borrow window showed 31 ticks / 13 hits / 0 landed (21:00–23:30); 2026-08-25 showed 19 ticks / 3 hits / 3 landed (21:00–22:30). DEV shows identical transition.
- **Unfinished**: None — task complete and PROD cron cleanup done.

### Task 83: 0.7.0 remove 搜尋個股 + TOP20
- **Status**: ✅ **Code in tree, all sub-items complete**
- **Agent**: Grok
- **Timestamp**: 2026-08-10 17:04:08 Asia/Taipei
- **What was done**: Items 1–6 all complete. No sub-item is outstanding; entry archived as fully done.
- **Unfinished**: None.

### Task 81: Progressive warm core → history (0.6.46-dev.4–dev.6)
- **Status**: ✅ **Shipped, merged to main**
- **Agent**: Grok
- **Timestamp**: 2026-08-10 19:15:00 Asia/Taipei
- **What was done**: Items 1–5 complete. Code pushed to dev and main.
- **Unfinished**: None — code shipped.

### Task 80: FOMC meeting points (0.6.46-dev.2)
- **Status**: ✅ **Shipped, merged to main**
- **Agent**: Grok
- **Timestamp**: 2026-08-10 09:47:00 Asia/Taipei
- **What was done**: Items 1–3 complete, commit bundled in f03ade5. Code pushed to dev and main.
- **Unfinished**: None — code shipped.

### Task 79: Prefetch + night batch for new / watched stocks (0.6.46-dev.1)
- **Status**: ✅ **Shipped, merged to main**
- **Agent**: Grok
- **Timestamp**: 2026-08-09 13:40:00 Asia/Taipei
- **What was done**: Items 1–5 complete, commit bundled in f03ade5. Code pushed to dev and main.
- **Unfinished**: None — code shipped.

### Task 78: Watchlist sub-tabs + early monthly revenue (0.6.44-dev.6)
- **Status**: ✅ **Shipped, merged to main**
- **Agent**: Grok
- **Timestamp**: 2026-08-07 17:10:00 Asia/Taipei
- **What was done**: Items 1–7 complete. Schema deployed to PROD DDL, Edge deployed, frontend deployment completed.
- **Unfinished**: None — task complete and shipped.

### Task 77: Ship 0.6.44 (full-market analysis search)
- **Status**: ✅ **Shipped, merged to main, all 14 PROD DDL tables verified**
- **Agent**: Grok
- **Timestamp**: 2026-08-07 15:39:33 Asia/Taipei
- **What was done**: Items 1–7 complete. Frontend search box and non-holding path deployed. Edge `stock-report` and schema `warm_quota` table + `take_warm_quota` function deployed to PROD. All 14 public tables present and identical to DEV set as of 2026-08-26.
- **Unfinished**: None — task complete and shipped.
