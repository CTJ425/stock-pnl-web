/**
 * 持倉配置 (2026-12-18): where the portfolio's market value sits, 市場 → 產業 → 股票, as a Sankey,
 * with the exact figures one `details.chart-more` below it (charts first, DESIGN.md).
 * It replaced the 觀察股票 block at the foot of 庫存總覽.
 */
import { useMemo } from 'react'
import type { PriceMap } from '../../services/priceProxy'
import type { HoldingRow } from '../../utils/holdingRows'
import { fmtMoney } from '../../utils/formatters'
import { SankeyChart } from '../Charts/SankeyChart'
import { allocationCharts, MARKET_LABEL, US_UNCLASSIFIED, type AllocationChart } from './allocationLeaves'

const BAND_COLORS: Record<string, string> = { 台股: 'var(--chart-c1)', 美股: 'var(--chart-c3)' }

function pct(v: number, total: number): string {
  return total > 0 ? `${((v / total) * 100).toFixed(1)}%` : '—'
}

/** The one sentence a reader should take away: the largest holding and the largest industry. */
function finding(chart: AllocationChart): string {
  const total = chart.leaves.reduce((s, l) => s + l.value, 0)
  const top = chart.leaves.toSorted((a, b) => b.value - a.value)[0]
  const byIndustry = new Map<string, number>()
  for (const l of chart.leaves) {
    if (l.path[1] === US_UNCLASSIFIED) continue
    const key = `${l.path[0]}・${l.path[1]}`
    byIndustry.set(key, (byIndustry.get(key) ?? 0) + l.value)
  }
  const [indName, indValue] = [...byIndustry].toSorted((a, b) => b[1] - a[1])[0] ?? []
  const parts = [`最大一檔 ${top.path[2]} 佔 ${pct(top.value, total)}`]
  if (indName !== undefined && indValue !== undefined) parts.push(`最大產業 ${indName} 佔 ${pct(indValue, total)}`)
  return `${parts.join('；')}。`
}

function AllocationChartBlock({ chart, title }: { chart: AllocationChart; title: string | null }) {
  const total = chart.leaves.reduce((s, l) => s + l.value, 0)
  const rows = chart.leaves.toSorted((a, b) => b.value - a.value)
  const money = (v: number) => fmtMoney(v, chart.currency, 0)
  return (
    <div className="alloc-chart" data-testid={`alloc-${chart.currency}`}>
      {title && <h3 className="alloc-title">{title}</h3>}
      <p className="alloc-finding">{finding(chart)}</p>
      <SankeyChart
        leaves={chart.leaves}
        colors={BAND_COLORS}
        format={money}
        ariaLabel={`持倉配置桑基圖：${title ?? '台幣合計'}，由市場分到產業再到個股`}
      />
      <details className="chart-more">
        <summary>數字明細</summary>
        <div className="alloc-table-wrap">
          <table className="alloc-table">
            <thead>
              <tr>
                <th scope="col">市場</th>
                <th scope="col">產業</th>
                <th scope="col">股票</th>
                <th scope="col" className="num">市值</th>
                <th scope="col" className="num">佔比</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.path.join('/')}>
                  <td>{l.path[0]}</td>
                  <td>{l.path[1]}</td>
                  <td>{l.path[2]}</td>
                  <td className="num">{money(l.value)}</td>
                  <td className="num">{pct(l.value, total)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={3}>
                  合計
                </th>
                <td className="num">{money(total)}</td>
                <td className="num">100%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </details>
    </div>
  )
}

export function AllocationSection({
  rows,
  prices,
  usdTwd,
}: {
  rows: readonly HoldingRow[]
  prices: PriceMap
  usdTwd: number | null
}) {
  const charts = useMemo(() => allocationCharts(rows, prices, usdTwd), [rows, prices, usdTwd])
  if (charts.length === 0) return null
  const combined = charts.length === 1 && charts[0].leaves.some((l) => l.group === '美股') && charts[0].leaves.some((l) => l.group === '台股')
  const split = charts.length > 1
  const hasShort = rows.some((r) => r.direction === 'SHORT')
  const hasUs = charts.some((c) => c.leaves.some((l) => l.group === '美股'))

  return (
    <section className="section stmt-alloc" aria-label="持倉配置">
      <div className="hl-head">
        <h2>持倉配置</h2>
        {combined && usdTwd !== null && <span className="alloc-note">台幣市值，美股依匯率 {usdTwd.toFixed(2)} 換算</span>}
        {split && <span className="alloc-note">沒有美元匯率，台股、美股分開列</span>}
      </div>
      {charts.map((c) => (
        <AllocationChartBlock
          key={c.currency}
          chart={c}
          title={split ? `${MARKET_LABEL[c.currency]}（${c.currency}）` : null}
        />
      ))}
      {(hasShort || hasUs) && (
        <ol className="stmt-notes">
          {hasUs && <li>美股報價沒有產業資料，先歸「{US_UNCLASSIFIED}」。</li>}
          {hasShort && <li>空單（融券）不列入持倉配置。</li>}
        </ol>
      )}
    </section>
  )
}
