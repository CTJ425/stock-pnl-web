/**
 * Tree-shaped Sankey (2026-12-18, 持倉配置): bands are identity, not polarity, so they take the
 * categorical `--chart-c*` colours and never red or green. Nodes are square ink bars; every label
 * carries its value share and sits on a paper-coloured halo so a band behind it cannot hide it.
 *
 * Drawn 1:1 at the measured width like `ChartFrame`, so 12px labels stay 12px on any screen.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { sankeyLayout, sankeyLinkPath, type FlowLeaf } from './sankeyLayout'

const NODE_W = 10
/** Width before the first measurement (first render, or tests without ResizeObserver). */
const FALLBACK_W = 640

function useWidth(): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement | null>(null)
  const [width, setWidth] = useState(FALLBACK_W)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => setWidth(el.clientWidth || FALLBACK_W))
    ro.observe(el)
    setWidth(el.clientWidth || FALLBACK_W)
    return () => ro.disconnect()
  }, [])
  return [ref, width]
}

export interface SankeyChartProps {
  leaves: readonly FlowLeaf[]
  /** Band colour per `FlowLeaf.group`, e.g. `var(--chart-c1)`. */
  colors: Readonly<Record<string, string>>
  /** Formats a node value for its label and a band's tooltip. */
  format: (v: number) => string
  ariaLabel: string
}

export function SankeyChart({ leaves, colors, format, ariaLabel }: SankeyChartProps) {
  const [ref, width] = useWidth()
  const narrow = width < 560
  const leafCount = leaves.length
  const height = Math.min(480, Math.max(220, leafCount * 40))

  const layout = useMemo(() => {
    const room = width - NODE_W
    // The last column's labels sit to its right, so it stops short of the edge by a label's width.
    const columnX = narrow ? [0, room * 0.36, room - 100] : [0, room * 0.4, room * 0.74]
    return sankeyLayout(leaves, { height, nodeWidth: NODE_W, gap: narrow ? 10 : 14, columnX })
  }, [leaves, width, narrow, height])

  const share = (v: number, digits: number) =>
    layout.total > 0 ? `${((v / layout.total) * 100).toFixed(digits)}%` : '—'
  const lastDepth = Math.max(0, ...layout.nodes.map((n) => n.depth))

  return (
    <div ref={ref} className="sankey">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={ariaLabel}>
        <g>
          {layout.links.map((l) => (
            <path
              key={l.id}
              className="sankey-link"
              d={sankeyLinkPath(l, NODE_W)}
              stroke={colors[l.group]}
              strokeWidth={Math.max(1, l.width)}
            >
              <title>{`${l.source.label} → ${l.target.label}：${format(l.value)}（${share(l.value, 1)}）`}</title>
            </path>
          ))}
        </g>
        {layout.nodes.map((n) => {
          const tx = n.x + NODE_W + 6
          const cy = n.y + n.h / 2
          const pct = share(n.value, n.depth === lastDepth ? 1 : 0)
          return (
            <g key={n.id}>
              <rect className="sankey-node" x={n.x} y={n.y} width={NODE_W} height={Math.max(1, n.h)} />
              {n.h > 28 ? (
                <>
                  <text className="sankey-label" x={tx} y={cy - 2}>
                    {n.label}
                  </text>
                  <text className="sankey-value" x={tx} y={cy + 12}>
                    {narrow ? pct : `${format(n.value)} · ${pct}`}
                  </text>
                </>
              ) : (
                <text className="sankey-label" x={tx} y={cy + 4}>
                  {`${n.label} ${pct}`}
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
