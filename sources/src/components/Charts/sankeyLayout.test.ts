import { describe, expect, it } from 'vitest'
import { sankeyLayout, type FlowLeaf } from './sankeyLayout'

const OPTS = { height: 300, nodeWidth: 10, gap: 10, columnX: [0, 200, 400] }

const LEAVES: FlowLeaf[] = [
  { path: ['台股', '金融', '富邦金'], value: 100, group: '台股' },
  { path: ['台股', '半導體', '台積電'], value: 600, group: '台股' },
  { path: ['美股', '未分類', 'VOO'], value: 200, group: '美股' },
  { path: ['台股', '半導體', '聯發科'], value: 100, group: '台股' },
]

const col = (l: ReturnType<typeof sankeyLayout>, d: number) => l.nodes.filter((n) => n.depth === d)

describe('sankeyLayout', () => {
  it('sums each node from its leaves and keeps the total in every column', () => {
    const l = sankeyLayout(LEAVES, OPTS)
    expect(l.total).toBe(1000)
    for (const d of [0, 1, 2]) {
      expect(col(l, d).reduce((s, n) => s + n.value, 0)).toBe(1000)
      expect(col(l, d).reduce((s, n) => s + n.h, 0)).toBeCloseTo(col(l, 0).reduce((s, n) => s + n.h, 0))
    }
    expect(col(l, 1).find((n) => n.label === '半導體')?.value).toBe(700)
  })

  it('lays every column out in tree order, largest first, so bands never cross', () => {
    const l = sankeyLayout(LEAVES, OPTS)
    expect(col(l, 0).map((n) => n.label)).toEqual(['台股', '美股'])
    expect(col(l, 1).map((n) => n.label)).toEqual(['半導體', '金融', '未分類'])
    expect(col(l, 2).map((n) => n.label)).toEqual(['台積電', '聯發科', '富邦金', 'VOO'])
    // Between two columns, the band order at the source equals the band order at the target.
    for (const d of [0, 1]) {
      const between = l.links.filter((k) => k.source.depth === d)
      const bySource = between.toSorted((a, b) => a.sy - b.sy).map((k) => k.id)
      const byTarget = between.toSorted((a, b) => a.ty - b.ty).map((k) => k.id)
      expect(bySource).toEqual(byTarget)
    }
  })

  it('gives a band the height of its target and keeps the column inside the chart', () => {
    const l = sankeyLayout(LEAVES, OPTS)
    for (const k of l.links) expect(k.width).toBeCloseTo(k.target.h)
    for (const n of l.nodes) {
      expect(n.y).toBeGreaterThanOrEqual(-1e-9)
      expect(n.y + n.h).toBeLessThanOrEqual(OPTS.height + 1e-9)
      expect(n.x).toBe(OPTS.columnX[n.depth])
    }
  })

  it('leaves out values that cannot be a band', () => {
    const l = sankeyLayout(
      [...LEAVES, { path: ['台股', '航運', '長榮'], value: 0, group: '台股' }, { path: ['美股', '未分類', 'X'], value: Number.NaN, group: '美股' }],
      OPTS,
    )
    expect(l.total).toBe(1000)
    expect(l.nodes.some((n) => n.label === '長榮' || n.label === '航運' || n.label === 'X')).toBe(false)
  })

  it('returns an empty layout for no leaves', () => {
    expect(sankeyLayout([], OPTS)).toEqual({ nodes: [], links: [], total: 0 })
  })
})
