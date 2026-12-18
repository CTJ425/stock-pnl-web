# Progress Log (PROGRESS.md)

- Agent: Claude
- Action: **Release 0.10.44** — 庫存總覽 gains a 持倉配置 Sankey (市場 → 產業 → 股票); the 觀察股票 block is removed; DESIGN.md synced with PROD (Task 202).
- Status: ✅ `main` = `dev` = 0.10.44; frontend only, no Edge / DDL.
- Timestamp: 2026-12-18 16:05:00 Asia/Taipei

---

## 📅 Log: 2026-12-18 16:05:00 Asia/Taipei (Task 202, release 0.10.44)
- **Ask**: 「幫我看一下目前此專案的DESIGN.md與實際PROD的有沒有差異?」 → 「把缺的部分補進 DESIGN.md…先用 /artifacts 我看看效果」 → 「我要有桑基圖與子彈圖，且把原本的觀察股票刪除，但原本的持股明細保持不變」 → 「距損益兩平取消掉，保留桑基圖就好，然後幫我直接commit&push到main」.
- **Findings**: PROD (`stock-pnl-web.pages.dev`) CSS was byte-identical to a local `npm run build` of `main` (0.10.43); every DESIGN.md token matched `tokens.css`. Gaps were docs-only (0.10.42 theme/skip-link, night + chart tokens) plus a few rule exceptions in code (999px avatar/admin toggle, 4px chart-bar ends, admin `HelpCircle`), now listed in DESIGN.md.
- **Done**: see Task 202 in `TASK_ARCHIVE.md`. Bullet chart (距損益兩平) was previewed and dropped by the user. Previews: claude.ai artifacts 「股票小幫手 新圖表預覽」 and 「庫存總覽改版預覽」.
- **Verified**: `npm test` 3,243 passed / 7 skipped (195 files + 1 skipped), `npm run build`, `npm run typecheck:edge`; Playwright local mode at 1280px and 390px — section renders, no 觀察股票, no console errors, no horizontal overflow (US quotes do not load in local mode, so only the TW chart was seen in the browser; the two-market paths are covered by unit tests).
- **Not done**: the watchlist feature outside the dashboard (see Task 202 "Left as is").

## 📅 Log: 2026-11-24 10:03:00 Asia/Taipei (release 0.10.43, limit-up quote parsing & display fixes)
- **Ask**: 「目前此codebase如果該股票漲停，在顯示上就會有點問題…目前看到漲停的 跌幅都沒有資料，導致限價跟未時間損益都不對」 → 「好，直接幫我進行調整，其中需用到 /modern-web-guidance /egm 等相關skill進行 spec 、reviwer，且直接和我說結果與相關驗證」 → 「版本號碼進行調整，然後先幫我commit&push到dev去」 → 「幫我直接合併到main 然後直接上線」。
- **Spec & EGM Review**: Created `docs/agent/specs/limit-up-quote-and-display.md` after two parallel EGM Goldfish passes (`egm-codebase-details`, `egm-design`, `egm-zoom-out`). Captured live TWSE MIS payload for locked limit-up `2330` (`z: "-"`, `b: "0.0000_2230.0000_..."`, `a: "-"`, `u: "2230.0000"`, `y: "2030.0000"`, `trade: { z: "2230.0000" }`).
- **Done**:
  - `sources/supabase/functions/stock-price/misParse.ts`: added `parseBook()` (skipping empty tokens and `'-'`) and updated `pickPrice()` precedence: `row.z` → BUG-045/EP-01 time guards → `!trial && volume !== 0 && row.trade?.z` → `bid.firstPositive` (skips `"0.0000"` market orders) → `!trial` lock inference (100% market-order bid → `row.u`; no-bid + market-ask or `ask[0] === w` → `row.w`) → `row.y`. Preserved `price_cache` schema (no DDL migration per YAGNI).
  - `sources/src/styles/stock-detail.css`: fixed `.quote-limit-badge` (`padding: 3px 6px`, `margin-bottom: 4px`, `line-height: 1.2`, `white-space: nowrap`, `text-box: trim-both cap alphabetic` per `modern-web-guidance` `precise-text-alignment`).
  - `sources/src/components/StockDetail/whatIf.ts`, `QuoteTab.tsx`, `IntradayChart.tsx`: unified `tickSizeFor(price, ticker?)` for `00*` ETFs, suppressed `漲停`/`跌停` badge during `quote.trial`, and restricted `IntradayChart` `limits` lines to `market === 'TPE' && range === '1d'`.
  - Synced 5 version files to `0.10.43-dev.1` and added unit tests in `misParse.test.ts`, `whatIf.test.ts`, `QuoteTab.test.tsx`, `IntradayChart.test.tsx`.
- **Verified**: `npm test` 3,257 passed / 7 skipped (194+1 files), `npm run build`, `npm run typecheck:edge`, EGM post-impl audit (`VERDICT: PASS`). DEV Edge `stock-price` deployed (`accmczhrqsilzrtyhyxa`, v17, `ACTIVE`, `verify_jwt: true`, `ezbr_sha256` `14b5ca2a6d60f1d633ca9e5560e92180929f79278c4de483758e6eeacc49243a`).
