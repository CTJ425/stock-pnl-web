/**
 * 持倉配置 (2026-12-18): the market value of every long position, as Sankey leaves
 * 市場 → 產業 → 股票.
 *
 * - Short rows are left out: a borrowed position is not part of what the portfolio holds.
 * - 產業 is the official TWSE/TPEx industry from the quote when there is one, then the same
 *   rule-based fallback the rest of the app uses (`getStockCategory`: ETF kinds, the common-stock
 *   table). US quotes carry no industry, so US holdings read 「未分類」 rather than a guess.
 * - Both markets are combined in TWD only when a USD rate is known. Without one each market gets its
 *   own chart in its own currency, the same rule the totals follow: never guess a conversion.
 */
import type { PriceMap } from '../../services/priceProxy'
import type { Currency } from '../../types/models'
import type { HoldingRow } from '../../utils/holdingRows'
import { getStockCategory } from '../../utils/stockCategory'
import type { FlowLeaf } from '../Charts/sankeyLayout'

export const MARKET_LABEL: Record<Currency, string> = { TWD: '台股', USD: '美股' }
export const US_UNCLASSIFIED = '未分類'

export interface AllocationChart {
  currency: Currency
  leaves: FlowLeaf[]
}

function leafOf(row: HoldingRow, prices: PriceMap, factor: number): FlowLeaf | null {
  if (row.direction !== 'LONG' || row.mktVal === null || !(row.mktVal > 0)) return null
  const h = row.holding
  const market = MARKET_LABEL[h.currency]
  const industry =
    h.currency === 'TWD' ? (getStockCategory(h.ticker, h.name, prices[h.key]?.industry) ?? '其他') : US_UNCLASSIFIED
  // US names are long ("Vanguard S&P 500 ETF"); the ticker is what an investor reads there.
  const label = h.currency === 'TWD' ? h.name || h.ticker : h.ticker
  return { path: [market, industry, label], value: row.mktVal * factor, group: market }
}

export function allocationCharts(rows: readonly HoldingRow[], prices: PriceMap, usdTwd: number | null): AllocationChart[] {
  const tw = rows.filter((r) => r.holding.currency === 'TWD')
  const us = rows.filter((r) => r.holding.currency === 'USD')
  const leaves = (list: readonly HoldingRow[], factor: number) =>
    list.map((r) => leafOf(r, prices, factor)).filter((l): l is FlowLeaf => l !== null)

  if (tw.length > 0 && us.length > 0 && usdTwd !== null && usdTwd > 0) {
    return [{ currency: 'TWD', leaves: [...leaves(tw, 1), ...leaves(us, usdTwd)] }]
  }
  return [
    { currency: 'TWD' as const, leaves: leaves(tw, 1) },
    { currency: 'USD' as const, leaves: leaves(us, 1) },
  ].filter((c) => c.leaves.length > 0)
}
