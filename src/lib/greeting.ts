export const DOORS = [
  { id: 'gum', name: 'Gum green', color: '#1f5a4a' },
  { id: 'wattle', name: 'Wattle yellow', color: '#eeb02e' },
  { id: 'jacaranda', name: 'Jacaranda purple', color: '#6d58b8' },
  { id: 'bondi', name: 'Bondi blue', color: '#2187a0' },
] as const

export const WREATHS = [
  { id: 'gum', name: 'Flowering gum' },
  { id: 'banksia', name: 'Banksia' },
  { id: 'bush', name: 'Christmas bush' },
] as const

export type DoorId = (typeof DOORS)[number]['id']
export type WreathId = (typeof WREATHS)[number]['id']

export interface Greeting {
  to: string
  from: string
  door: DoorId
  wreath: WreathId
}

export const NAME_MAX = 24
export const DEFAULT_GREETING: Greeting = { to: '', from: '', door: 'gum', wreath: 'gum' }

/**
 * Names are shown under the company's logo and arrive through a link anyone can edit,
 * so only letters and simple name punctuation get through (no digits, dots or slashes = no URLs).
 */
export const cleanName = (value: string) =>
  value.replace(/[^\p{L}\p{M} &'’,-]/gu, '').replace(/\s+/g, ' ').trimStart().slice(0, NAME_MAX)

/** The greeting lives after the #, which browsers never send to the server. */
export function readGreeting(hash: string): Greeting {
  const p = new URLSearchParams(hash.replace(/^#/, ''))
  const door = DOORS.find((d) => d.id === p.get('door'))?.id ?? DEFAULT_GREETING.door
  const wreath = WREATHS.find((w) => w.id === p.get('wreath'))?.id ?? DEFAULT_GREETING.wreath
  return { to: cleanName(p.get('to') ?? '').trim(), from: cleanName(p.get('from') ?? '').trim(), door, wreath }
}

export function greetingHash(g: Greeting) {
  const p = new URLSearchParams()
  if (g.to.trim()) p.set('to', g.to.trim())
  if (g.from.trim()) p.set('from', g.from.trim())
  p.set('door', g.door)
  p.set('wreath', g.wreath)
  return `#${p.toString()}`
}

export const greetingUrl = (g: Greeting) =>
  `${window.location.origin}${window.location.pathname}${greetingHash(g)}`

/** "1 sleep to go", counted in the visitor's own time zone. */
export function sleepsLine(now = new Date()) {
  const month = now.getMonth()
  const day = now.getDate()
  if (month === 11 && day === 25) return "It's Christmas Day."
  if (month === 11 && day > 25) return 'Hope it was a good one.'
  if (month !== 11) return ''
  const sleeps = 25 - day
  return sleeps === 1 ? 'One more sleep.' : `${sleeps} more sleeps.`
}
