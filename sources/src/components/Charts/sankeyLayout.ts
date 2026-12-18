/**
 * Layout for a tree-shaped Sankey: every leaf names its path from the first column to the last
 * (e.g. 市場 → 產業 → 股票), so each node has exactly one parent and the flows never merge.
 *
 * Ordering is what keeps the bands from crossing: nodes are laid out depth-first, children under
 * their parent and largest first, and every column keeps that order. A parent's outgoing bands
 * then leave it in the same order its children stand in the next column.
 *
 * Pure geometry, no DOM: `SankeyChart` draws it, the tests check it.
 */

export interface FlowLeaf {
  /** Labels from the first column to the last. Every leaf must have the same length. */
  path: readonly string[]
  /** Values ≤ 0 or non-finite are left out: a Sankey band cannot have a negative width. */
  value: number
  /** Identity of the flow (e.g. the market); colours the bands. Leaves under one root share it. */
  group: string
}

export interface SankeyNode {
  id: string
  label: string
  depth: number
  group: string
  value: number
  x: number
  y: number
  h: number
}

export interface SankeyLink {
  id: string
  source: SankeyNode
  target: SankeyNode
  value: number
  group: string
  width: number
  /** Centre of the band where it leaves the source and where it enters the target. */
  sy: number
  ty: number
}

export interface SankeyLayout {
  nodes: SankeyNode[]
  links: SankeyLink[]
  /** Sum of every drawn leaf: the share denominator. */
  total: number
}

export interface SankeyOptions {
  height: number
  nodeWidth: number
  /** Vertical space between two nodes of one column. */
  gap: number
  /** Left edge of each column's nodes, one entry per depth. */
  columnX: readonly number[]
}

interface TreeNode extends SankeyNode {
  children: TreeNode[]
}

const SEP = '\u0001'

export function sankeyLayout(leaves: readonly FlowLeaf[], opts: SankeyOptions): SankeyLayout {
  const kept = leaves.filter((l) => Number.isFinite(l.value) && l.value > 0 && l.path.length > 0)
  const depth = Math.max(0, ...kept.map((l) => l.path.length))
  const byId = new Map<string, TreeNode>()
  const roots: TreeNode[] = []

  for (const leaf of kept) {
    let parent: TreeNode | null = null
    for (let d = 0; d < leaf.path.length; d++) {
      const id = leaf.path.slice(0, d + 1).join(SEP)
      let node = byId.get(id)
      if (!node) {
        node = { id, label: leaf.path[d], depth: d, group: leaf.group, value: 0, x: 0, y: 0, h: 0, children: [] }
        byId.set(id, node)
        if (parent) parent.children.push(node)
        else roots.push(node)
      }
      node.value += leaf.value
      parent = node
    }
  }

  const sortTree = (list: TreeNode[]) => {
    list.sort((a, b) => b.value - a.value || a.label.localeCompare(b.label))
    for (const n of list) sortTree(n.children)
  }
  sortTree(roots)

  const columns: TreeNode[][] = Array.from({ length: depth }, () => [])
  const walk = (n: TreeNode) => {
    columns[n.depth].push(n)
    for (const c of n.children) walk(c)
  }
  for (const r of roots) walk(r)

  const total = roots.reduce((s, r) => s + r.value, 0)
  const maxCount = Math.max(1, ...columns.map((c) => c.length))
  const k = total > 0 ? Math.max(0, opts.height - (maxCount - 1) * opts.gap) / total : 0

  columns.forEach((col, d) => {
    const used = total * k + (col.length - 1) * opts.gap
    let y = (opts.height - used) / 2
    for (const n of col) {
      n.x = opts.columnX[d] ?? 0
      n.y = y
      n.h = n.value * k
      y += n.h + opts.gap
    }
  })

  const links: SankeyLink[] = []
  for (const col of columns) {
    for (const source of col) {
      let out = 0
      for (const target of source.children) {
        const width = target.value * k
        links.push({
          id: `${source.id}>${target.id}`,
          source,
          target,
          value: target.value,
          group: target.group,
          width,
          sy: source.y + out + width / 2,
          // One parent per node: the only band into a target fills it.
          ty: target.y + width / 2,
        })
        out += width
      }
    }
  }

  const nodes: SankeyNode[] = columns.flat().map(({ children: _children, ...n }) => n)
  // Links keep references to the tree nodes; hand back the same geometry for both.
  const plain = new Map(nodes.map((n) => [n.id, n]))
  return {
    nodes,
    links: links.map((l) => ({ ...l, source: plain.get(l.source.id)!, target: plain.get(l.target.id)! })),
    total,
  }
}

/** The band between two columns as an SVG path (a horizontal cubic, stroked at the band's width). */
export function sankeyLinkPath(l: SankeyLink, nodeWidth: number): string {
  const x0 = l.source.x + nodeWidth
  const x1 = l.target.x
  const mx = (x0 + x1) / 2
  return `M${x0},${l.sy}C${mx},${l.sy} ${mx},${l.ty} ${x1},${l.ty}`
}
