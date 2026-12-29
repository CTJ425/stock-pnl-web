# Progress Log (PROGRESS.md)

- Agent: Antigravity (coordinated implementation with Claude Code via `hc`)
- Action: **Release 0.10.45** — 庫存總覽持股明細 adds a `均價¹` column directly left of `現價²`, showing both fee-inclusive average cost and `未含費` average price without expanding (desktop 7-col stacked cell + mobile 3-line entry); SPEC + `DESIGN.md` synced with Stitch mockups.
- Status: ✅ `main` = `dev` = 0.10.45; frontend only, no Edge / DDL.
- Timestamp: 2026-12-29 11:55:00 Asia/Taipei

---

## 📅 Log: 2026-12-29 11:55:00 Asia/Taipei (release 0.10.45, holdings ledger average price column)
- **Ask**: 「幫我看一下目前的codebase，我想要在庫存總覽把我目前持股的平均價格也放上明細，不用展開就能看的到，我們討論看看，然後用 stitch 相關 skill 我先看看畫面」 → 「1. 我想要同時看到 含稅費跟未含費的 2. 依照你的建議 3. 一樣依照你的建議 一樣先把預計的畫面放到 stitch我看」 → 「好，這個版本看起來很棒，把相關SPEC與Desig.md寫出來，且一定要使用相關skill確保我看到的和md一樣，然後用hc ls 找閒置的cc，請cc做，請cc做完要先初步依照spec內容驗證，他確認沒問題後你再驗證一次 都OK就直接合併到main」.
- **Design & Spec**: Created Stitch project `8852418451716557483` with `股票小幫手 (Stock PnL Web)` Design System (`assets/4253896979853036439`) and generated desktop (`3c372ca70295479b8272eea5b8c1b2e6`) & mobile (`8f6f7b8be77647dda507d629075929ba`) mockups. Wrote `docs/agent/specs/holdings-avg-price-column.md` and synced `DESIGN.md` (7-col ledger, `均價` stacked pair exception, mobile 3-line entry, 52px `ledger-row` height).
- **Done** (implemented by idle Claude Code `t2c` via `hc`, independently verified by Antigravity):
  - `sources/src/components/Dashboard/HoldingsLedger.tsx`: `COLS = 7`, added `均價¹` column (`data-c="avg"`) left of `現價²`, rendering `avgCost` + `未含費 rawAvgCost` (LONG) and `shortProceeds/shortQty` + `未含費 shortRawProceeds/shortQty` (SHORT); updated subtotal row to 7 cells; added `tabIndex={0} role="region" aria-label="持股明細表"` on `.hl-scroll` per `modern-web-guidance` `responsive-table`.
  - `sources/src/components/Dashboard/DashboardPage.tsx`: added footnote #1 for `均價` matching superscripts `1/2/3`.
  - `sources/src/styles/dashboard.css`: added `.hl-avg`, `.hl-avg-main`, `.hl-avg-raw`, `.hl-d-only`, adjusted `.hl-row td` to 52px height, and updated mobile `≤ 720px` grid to 3-line entry (`'stock stock unr' / 'px chg unr' / 'avg avg avg'`).
  - `sources/src/components/Dashboard/DashboardPage.test.tsx` & `sources/src/App.smoke.test.tsx`: added 8 unit tests covering 7-column headers, LONG/SHORT & TWD/USD average prices, missing-quote display, subtotal alignment, footnotes, and keyboard-focusable table container; scoped smoke test assertion to both main row and expanded detail.
  - Synced 5 version files to `0.10.45`.
- **Verified**: `npm test` 3,251 passed / 7 skipped (195 files + 1 skipped), `npm run build` (`tsc -b && vite build`), Playwright local-mode visual check at 1280px and 390px (zero console/page errors, zero horizontal overflow, pixel-faithful to Stitch mockups).

## 📅 Log: 2026-12-18 16:05:00 Asia/Taipei (Task 202, release 0.10.44)
- **Ask**: 「幫我看一下目前此專案的DESIGN.md與實際PROD的有沒有差異?」 → 「把缺的部分補進 DESIGN.md…先用 /artifacts 我看看效果」 → 「我要有桑基圖與子彈圖，且把原本的觀察股票刪除，但原本的持股明細保持不變」 → 「距損益兩平取消掉，保留桑基圖就好，然後幫我直接commit&push到main」.
- **Findings**: PROD (`stock-pnl-web.pages.dev`) CSS was byte-identical to a local `npm run build` of `main` (0.10.43); every DESIGN.md token matched `tokens.css`. Gaps were docs-only (0.10.42 theme/skip-link, night + chart tokens) plus a few rule exceptions in code (999px avatar/admin toggle, 4px chart-bar ends, admin `HelpCircle`), now listed in DESIGN.md.
- **Done**: see Task 202 in `TASK_ARCHIVE.md`. Bullet chart (距損益兩平) was previewed and dropped by the user. Previews: claude.ai artifacts 「股票小幫手 新圖表預覽」 and 「庫存總覽改版預覽」.
- **Verified**: `npm test` 3,243 passed / 7 skipped (195 files + 1 skipped), `npm run build`, `npm run typecheck:edge`; Playwright local mode at 1280px and 390px — section renders, no 觀察股票, no console errors, no horizontal overflow (US quotes do not load in local mode, so only the TW chart was seen in the browser; the two-market paths are covered by unit tests).
- **Not done**: the watchlist feature outside the dashboard (see Task 202 "Left as is").
