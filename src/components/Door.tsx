import type { CSSProperties } from 'react'
import { DOORS, type Greeting } from '../lib/greeting'
import { Wreath } from './Wreath'

/** The front door itself. Sized entirely by the --dw (door width) variable of its parent. */
export function Door({ greeting }: { greeting: Greeting }) {
  const color = DOORS.find((d) => d.id === greeting.door)!.color
  return (
    <span className="door" style={{ '--door': color } as CSSProperties}>
      <span className="door-glass" />
      <span className="door-panel door-panel-l" />
      <span className="door-panel door-panel-r" />
      <span className="door-knob" />
      <span className="door-wreath">
        <Wreath kind={greeting.wreath} />
        <span className="tag">
          <span className="tag-line">To {greeting.to.trim() || 'everyone'}</span>
          <span className="tag-line">from {greeting.from.trim() || 'Best Property Agent'}</span>
        </span>
      </span>
    </span>
  )
}
