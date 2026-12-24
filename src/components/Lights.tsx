import { memo } from 'react'
import { r1 } from '../lib/random'

const BULBS = ['#ffd66b', '#ff5f8f', '#7fe0b4', '#ffa04d', '#b7a4ff']

type Point = [number, number]

/** Christmas lights strung between points, sagging by `sag` in each span. */
export const Lights = memo(function Lights({ points, sag = 8, gap = 15, r = 3.1 }: { points: Point[]; sag?: number; gap?: number; r?: number }) {
  const bulbs: Point[] = []
  let wire = `M${points[0]}`
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, ay] = points[i]
    const [bx, by] = points[i + 1]
    const cx = (ax + bx) / 2
    const cy = (ay + by) / 2 + sag * 2
    wire += `Q${cx} ${cy} ${bx} ${by}`
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / gap))
    for (let k = i ? 1 : 0; k <= n; k++) {
      const t = k / n
      const u = 1 - t
      bulbs.push([r1(u * u * ax + 2 * u * t * cx + t * t * bx), r1(u * u * ay + 2 * u * t * cy + t * t * by + r * 0.8)])
    }
  }
  return (
    <g className="lights">
      <path d={wire} fill="none" stroke="#1d1030" strokeWidth="1.1" opacity=".7" />
      {/* Three groups blink in turn: only three things animate, however many bulbs there are. */}
      {[0, 1, 2].map((group) => (
        <g key={group} className={`blink blink-${group}`}>
          {bulbs.map(([x, y], i) =>
            i % 3 === group ? (
              <g key={i} fill={BULBS[i % BULBS.length]}>
                <circle className="glow" cx={x} cy={y} r={r * 2.7} />
                <circle className="bulb" cx={x} cy={y} r={r} />
              </g>
            ) : null,
          )}
        </g>
      ))}
    </g>
  )
})
