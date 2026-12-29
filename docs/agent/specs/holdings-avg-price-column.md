# Spec: Holdings Ledger Average Price Column (均價)

- **Date**: 2026-12-29
- **Status**: Approved (Stitch desktop + mobile mockups approved by user)
- **Stitch Reference**:
  - Project: `8852418451716557483` (`股票小幫手 (Stock PnL Web) — 庫存總覽均價改版`)
  - Desktop mockup: `.stitch/designs/holdings-avg-price-desktop.png` (Screen `3c372ca70295479b8272eea5b8c1b2e6`)
  - Mobile mockup: `.stitch/designs/holdings-avg-price-mobile.png` (Screen `8f6f7b8be77647dda507d629075929ba`)
- **Design System**: `DESIGN.md` (synced with this spec)

---

## 1. Goal

Show each holding's average cost — **both fee-inclusive and fee-exclusive** — directly on the main `HoldingsLedger` row in 庫存總覽 (Dashboard) so the user can compare cost against current price (`現價`) at a glance without expanding the row, on both desktop and mobile viewports.

---

## 2. Data & Calculation (No Engine Changes)

All required figures already exist on `HoldingRow.holding` (`sources/src/utils/holdingRows.ts` / `pnlEngine.ts`):

| Direction | Primary figure (含費均價) | Secondary figure (未含費均價) |
| --- | --- | --- |
| `LONG` | `h.avgCost` | `h.rawAvgCost` |
| `SHORT` | `h.shortQty > 0 ? h.shortProceeds / h.shortQty : 0` | `h.shortQty > 0 ? h.shortRawProceeds / h.shortQty : 0` |

Formatting:
- Primary: `fmtPrice(avgCost, currency)` (e.g. `NT$986.40`, `US$128.45`).
- Secondary: `fmtPrice(rawAvgCost, currency).replace(/^(NT|US)\$/, '')` (e.g. `985.00`, `128.20`), prefixed with `未含費 `.
- Expanded `RowDetail` remains unchanged (continues to show 投入成本, 券商 App 成本 when applicable, 平均成本, 保本賣出價, 全部賣出約可拿回, 三種算法對照, and recent trades).

---

## 3. Desktop Layout (`> 720px`)

### 3.1 Table Columns (`COLS = 7`)

Insert `均價¹` directly to the left of `現價²`:

| # | Header | `data-c` | Alignment | Notes |
| --- | --- | --- | --- | --- |
| 1 | `股票` | `stock` | left | Expand chevron + ticker + name + optional `空單` tag |
| 2 | `股數` | `qty` | right (`num`) | `fmtQty(row.rowQty)` |
| 3 | `均價¹` | `avg` | right (`num`) | **NEW** — 2-line stacked cell: primary `NT$986.40`, sub-line `未含費 985.00` |
| 4 | `現價²` | `px` | right (`num`) | Superscript shifts `1` → `2` |
| 5 | `漲跌幅` | `chg` | right (`num`) | Unchanged |
| 6 | `市值` | `mv` | right (`num`) | Unchanged |
| 7 | `未實現淨損益³` | `unr` | right (`num`) | Superscript shifts `2` → `3` |

### 3.2 Cell Styling & Alignment
- `.hl-avg` inside `td[data-c="avg"]`: right-aligned flex column (`display: inline-flex; flex-direction: column; align-items: flex-end; line-height: 1.3;`).
- Primary line (`.hl-avg-main`): normal ink (`var(--cds-text-primary)`), `font-weight: 500`, `tabular-nums`.
- Secondary line (`.hl-avg-raw`): helper ink (`var(--cds-text-helper)`), `font-size: var(--type-label-01)` (`0.75rem`), `font-weight: 400`.
- `.hl-row td`: adjust height/padding (`height: 52px` or `min-height: 52px; padding-top: 6px; padding-bottom: 6px;`) so two compact lines sit comfortably with balanced vertical breathing room.
- Subtotal row (`tr.hl-subtotal`): add `<td data-c="avg" />` between `qty` and `px` so all 7 columns align.
- `tr.hl-group-head th`, `tr.hl-subgroup td`, `tr.hl-detail td`: use `colSpan={COLS}` (7).
- `.hl-scroll` container (per `modern-web-guidance` `responsive-table`): add `tabIndex={0}`, `role="region"`, and `aria-label="持股明細表"` so keyboard users can scroll horizontally if needed.

---

## 4. Mobile Layout (`≤ 720px`)

Transform each `.hl-row` into a clean **3-line flat hairline-separated ledger entry** matching `.stitch/designs/holdings-avg-price-mobile.png`:

```
Line 1:  台積電 2330                         +NT$47,310
Line 2:  現 NT$1,085.00  +1.88%               (+9.59%)
Line 3:  500 股 · 均 NT$986.40（未含費 985.00）
```

### CSS Grid Rules (`@media (max-width: 720px)`)
- `.hl-row`:
  ```css
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-areas:
    'stock stock unr'
    'px chg unr'
    'avg avg avg';
  ```
- `td[data-c="px"]`:
  - Remove the old mobile-only `{fmtQty(Math.abs(row.rowQty))} 股 · ` prefix from `px`.
  - Add a mobile-only prefix `<span className="hl-m-only">現 </span>` before the price so line 2 reads `現 NT$1,085.00 +1.88%` (and stays clean when `快取` / `試撮` badges appear).
- `td[data-c="avg"]`:
  - `grid-area: avg; text-align: left; font-size: 0.8125rem; color: var(--cds-text-helper);`
  - Renders inline on mobile as `{fmtQty(Math.abs(row.rowQty))} 股 · 均 {fmtPrice(avgCost, currency)}（未含費 {rawAvgText}）` using `.hl-m-only` / `.hl-d-only` (desktop keeps the 2-line stacked format, mobile displays the single inline line with shares + both average prices).
  - `white-space: normal;` on mobile so long numbers or fractional US shares never cause horizontal overflow at 390px.
- `tr.hl-subtotal td[data-c="avg"]`: `display: none;` on mobile.

---

## 5. Footnotes (`DashboardPage.tsx`)

Update `<ol className="stmt-notes">` to 3 numbered items matching the `¹`, `²`, `³` superscripts:

1. `均價：上行為含手續費平均成本（空單為含稅費建倉均價），下行為未含費成交均價；點一列可看保本賣出價。`
2. `現價：台股接近即時，每分鐘更新；美股最多延遲 20 分鐘。收盤後是當天的收盤價。紅色代表比昨天收盤高、綠色代表比昨天收盤低。標「快取」代表暫時抓不到新價格，不上色。`
3. `未實現淨損益：如果現在全部賣掉，大約會賺賠多少。台股依{basisText}賣出手續費，再扣證交稅；美股只扣買進手續費。算法跟著這個工作區的手續費設定走。點一列可以看三種算法的對照、含費與未含費的成本，以及這檔股票的每一筆交易。`

---

## 6. Files to Modify

1. `sources/src/components/Dashboard/HoldingsLedger.tsx`
2. `sources/src/components/Dashboard/DashboardPage.tsx` (footnotes)
3. `sources/src/styles/dashboard.css` (desktop `.hl-avg*` styles + mobile 3-line grid)
4. `sources/src/components/Dashboard/DashboardPage.test.tsx` (unit tests for 均價 column, LONG/SHORT, TWD/USD, subtotal alignment, footnotes)
5. Version bump (5-file sync to `0.10.45-dev.1` on `dev`):
   - `sources/src/version.ts`
   - `sources/package.json`
   - `sources/package-lock.json`
   - `README.md`
   - `docs/agent/CHANGELOG.md`

---

## 7. Verification Checklist

1. **Unit tests**: `cd sources && npm test` — all existing and new tests pass.
2. **Production build**: `cd sources && npm run build` — zero TypeScript or Vite errors.
3. **Browser / Playwright verification** (local mode, 1280px desktop & 390px mobile):
   - Seed TWD + USD (and optionally SHORT) holdings in `localStorage`.
   - Confirm 7 columns on desktop with `均價¹` immediately left of `現價²`, showing both fee-inclusive and `未含費` values without expanding.
   - Confirm 3-line mobile entry at 390px with zero horizontal overflow (`scrollWidth <= clientWidth`).
   - Confirm expanding a row still opens the full `RowDetail` sub-ledger spanning all 7 columns cleanly.
   - Confirm zero console errors and zero page errors.
