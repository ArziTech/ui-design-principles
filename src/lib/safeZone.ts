export interface Pt { x: number; y: number }
export interface Box { left: number; top: number; right: number; bottom: number }

const cross = (o: Pt, a: Pt, b: Pt) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x)

/** Convex hull (monotone chain), counter-clockwise in a y-up system (clockwise on screen). */
export function hull(points: Pt[]): Pt[] {
  const p = [...points].sort((a, b) => a.x - b.x || a.y - b.y)
  const build = (pts: Pt[]) => {
    const h: Pt[] = []
    for (const q of pts) {
      while (h.length >= 2 && cross(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop()
      h.push(q)
    }
    h.pop()
    return h
  }
  return [...build(p), ...build([...p].reverse())]
}

export const inBox = (p: Pt, b: Box) => p.x >= b.left && p.x <= b.right && p.y >= b.top && p.y <= b.bottom

/**
 * Five-point safe zone: the pointer's previous position plus the 4 corners of the target.
 * `p` is safe if it stays inside that polygon, i.e. the pointer is still heading toward the target.
 */
export function inSafeZone(prev: Pt, p: Pt, target: Box): boolean {
  const poly = hull([prev, { x: target.left, y: target.top }, { x: target.right, y: target.top }, { x: target.right, y: target.bottom }, { x: target.left, y: target.bottom }])
  return poly.every((a, i) => cross(a, poly[(i + 1) % poly.length], p) >= 0)
}
