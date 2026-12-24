import { memo } from 'react'
import { r1, seeded } from '../lib/random'
import type { WreathId } from '../lib/greeting'

const LEAVES: Record<WreathId, string[]> = {
  gum: ['#6f9c86', '#8fb8a0', '#557f6c', '#a9cbb4'],
  banksia: ['#4b7a57', '#6a9a5f', '#39624a', '#86ad72'],
  bush: ['#3f7d5a', '#5a9a6c', '#2f6349', '#7db07f'],
}

const polar = (angle: number, radius: number) => [r1(100 + Math.cos(angle) * radius), r1(100 + Math.sin(angle) * radius)]

function Blossom({ kind, size }: { kind: WreathId; size: number }) {
  if (kind === 'gum') {
    // Flowering gum: a burst of fine crimson stamens around a small cup.
    return (
      <g transform={`scale(${size})`}>
        {Array.from({ length: 18 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 20})`}>
            <path d="M0 0V-11" stroke={i % 2 ? '#e0457a' : '#f4668f'} strokeWidth="1.5" strokeLinecap="round" />
            <circle cy="-11.5" r="1.2" fill="#ffd66b" />
          </g>
        ))}
        <circle r="3.6" fill="#c9d77e" />
      </g>
    )
  }
  if (kind === 'banksia') {
    return (
      <g transform={`scale(${size})`}>
        <rect x="-7" y="-14" width="14" height="27" rx="7" fill="#f0a02c" />
        {[-10, -6, -2, 2, 6, 10].map((y) => (
          <path key={y} d={`M-7 ${y}Q0 ${y - 4} 7 ${y}`} stroke="#fbd06a" strokeWidth="1.7" fill="none" />
        ))}
      </g>
    )
  }
  return (
    <g transform={`scale(${size})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d="M0 0C-4 -4 -3 -10 0 -12C3 -10 4 -4 0 0Z" fill="#dc2f5c" transform={`rotate(${a})`} />
      ))}
      <circle r="2" fill="#ffe3a6" />
    </g>
  )
}

/** A wreath of native leaves and flowers, scattered with seeded randomness. */
export const Wreath = memo(function Wreath({ kind }: { kind: WreathId }) {
  const rand = seeded(kind.length * 97 + kind.charCodeAt(0))
  const flowers = kind === 'bush' ? 22 : 9
  return (
    <svg viewBox="0 0 200 200" className="wreath" aria-hidden="true">
      <circle cx="100" cy="100" r="66" fill="none" stroke="#5b3d2c" strokeWidth="9" />
      {Array.from({ length: 78 }, (_, i) => {
        const angle = (i / 78) * Math.PI * 2 * 3 + rand() * 0.2
        const [x, y] = polar(angle, 56 + rand() * 22)
        const turn = r1((angle * 180) / Math.PI + 90 + (rand() - 0.5) * 110)
        const fill = LEAVES[kind][Math.floor(rand() * 4)]
        return (
          <path
            key={i}
            d={kind === 'banksia' ? 'M0 0L5 -6L4 -10L7 -15L4 -20L4 -26L0 -31L-4 -26L-4 -20L-7 -15L-4 -10L-5 -6Z' : 'M0 0C8 -8 8 -22 -1 -33C-7 -22 -7 -9 0 0Z'}
            fill={fill}
            transform={`translate(${x} ${y}) rotate(${turn})`}
          />
        )
      })}
      {Array.from({ length: flowers }, (_, i) => {
        const angle = (i / flowers) * Math.PI * 2 + rand() * 0.25
        const [x, y] = polar(angle, 60 + rand() * 14)
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r1(rand() * 360)})`}>
            <Blossom kind={kind} size={r1(kind === 'bush' ? 0.9 + rand() * 0.5 : 0.95 + rand() * 0.35)} />
          </g>
        )
      })}
      <g transform="translate(100 34)">
        <path d="M-4 4L-20 40L-11 37L-7 44L4 8Z" fill="#96173f" />
        <path d="M4 4L20 40L11 37L7 44L-4 8Z" fill="#a81c49" />
        <path d="M0 0C-14 -20 -36 -18 -35 -2C-34 14 -14 13 0 0Z" fill="#c4265a" />
        <path d="M0 0C14 -20 36 -18 35 -2C34 14 14 13 0 0Z" fill="#c4265a" />
        <path d="M-5 -1C-14 -8 -26 -9 -28 -2C-24 3 -14 4 -5 -1ZM5 -1C14 -8 26 -9 28 -2C24 3 14 4 5 -1Z" fill="#8e1740" />
        <rect x="-7" y="-8" width="14" height="16" rx="5" fill="#de3f74" />
      </g>
    </svg>
  )
})
