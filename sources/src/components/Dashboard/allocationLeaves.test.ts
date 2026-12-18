import { describe, expect, it } from 'vitest'
import type { PriceMap } from '../../services/priceProxy'
import type { Transaction } from '../../types/models'
import { buildHoldingRows } from '../../utils/holdingRows'
import { computeLedger } from '../../utils/pnlEngine'
import { allocationCharts } from './allocationLeaves'

const quote = (price: number, industry: string | null = null): PriceMap[string] => ({
  price,
  prevClose: null,
  open: null,
  high: null,
  low: null,
  volume: null,
  tradeDate: null,
  tradeTime: null,
  trial: false,
  industry,
  asOf: '2026-12-18T05:30:00.000Z',
  source: 'edge',
  stale: false,
})

let seq = 0
function tx(p: Partial<Transaction>): Transaction {
  seq += 1
  return {
    id: `t${seq}`,
    workspace_id: 'ws',
    tx_date: '2026-03-02',
    market: 'TPE',
    ticker: '2330',
    name: '台積電',
    tx_type: 'BUY',
    price: 100,
    qty: 1000,
    fee_tax: 20,
    created_at: '2026-03-02T01:00:00.000Z',
    ...p,
  }
}

const TXS = [
  tx({}),
  tx({ ticker: '0050', name: '元大台灣50' }),
  tx({ market: 'US', ticker: 'VOO', name: 'Vanguard S&P 500 ETF', qty: 10, fee_tax: 0 }),
]
const PRICES: PriceMap = {
  'TPE:2330': quote(1000, '半導體業'),
  'TPE:0050': quote(200),
  'US:VOO': quote(500),
}
const rowsOf = (prices: PriceMap) => buildHoldingRows(computeLedger(TXS).holdings, prices, 0.001425)

describe('allocationCharts', () => {
  it('combines both markets in TWD when a USD rate is known', () => {
    const charts = allocationCharts(rowsOf(PRICES), PRICES, 32)
    expect(charts).toHaveLength(1)
    expect(charts[0].currency).toBe('TWD')
    const voo = charts[0].leaves.find((l) => l.path[2] === 'VOO')
    expect(voo).toEqual({ path: ['美股', '未分類', 'VOO'], value: 5000 * 32, group: '美股' })
  })

  it('keeps the markets apart without a rate, never guessing a conversion', () => {
    const charts = allocationCharts(rowsOf(PRICES), PRICES, null)
    expect(charts.map((c) => c.currency)).toEqual(['TWD', 'USD'])
    expect(charts[1].leaves[0].value).toBe(5000)
  })

  it('takes the official industry from the quote, then the ETF rule', () => {
    const [chart] = allocationCharts(rowsOf(PRICES), PRICES, 32)
    expect(chart.leaves.find((l) => l.path[2] === '台積電')?.path[1]).toBe('半導體業')
    expect(chart.leaves.find((l) => l.path[2] === '元大台灣50')?.path[1]).toBe('股票型 ETF')
  })

  it('leaves out short rows and rows with no price yet', () => {
    const rows = rowsOf({ 'TPE:2330': PRICES['TPE:2330'] })
    const short = { ...rows.find((r) => r.holding.ticker === '2330')!, direction: 'SHORT' as const, rowKey: 'x:SHORT' }
    const charts = allocationCharts([...rows, short], PRICES, null)
    expect(charts).toHaveLength(1)
    expect(charts[0].leaves.map((l) => l.path[2])).toEqual(['台積電'])
  })
})
