import { useState } from 'react'
import { playDoor } from '../lib/audio'
import { sleepsLine, type Greeting } from '../lib/greeting'
import { Door } from './Door'
import { Lights } from './Lights'

export function Intro({ greeting, opening, onOpen }: { greeting: Greeting; opening: boolean; onOpen: () => void }) {
  const [sleeps] = useState(() => sleepsLine())
  const open = () => {
    if (opening) return
    playDoor()
    onOpen()
  }
  return (
    <section className={`intro ${opening ? 'is-opening' : ''}`} aria-label="Front door">
      <div className="room">
        <div className="wall" />
        <div className="architrave" />
        <svg className="door-lights" viewBox="0 0 300 60" aria-hidden="true">
          <Lights points={[[4, 40], [76, 12], [150, 6], [224, 12], [296, 40]]} sag={7} gap={14} r={3.6} />
        </svg>
        <button type="button" className="door-slot" onClick={open} aria-label="Open the front door">
          <Door greeting={greeting} />
        </button>
        <Gifts />
        <div className="intro-copy">
          <h1>
            <span>Knock knock{greeting.to ? ',' : '.'} </span>
            <span>{greeting.to ? `${greeting.to}.` : "It's Christmas."}</span>
          </h1>
          <p>
            {greeting.from ? `${greeting.from} left something at your door. ` : "There's something waiting outside. "}
            {sleeps}
          </p>
          <button type="button" className="btn btn-light" onClick={open}>Open the door</button>
        </div>
      </div>
    </section>
  )
}

function Gifts() {
  return (
    <svg className="gifts" viewBox="0 0 260 170" aria-hidden="true">
      <ellipse cx="130" cy="164" rx="124" ry="6" fill="#2a0c22" opacity=".35" />
      <rect x="16" y="66" width="112" height="98" fill="#ffd66b" />
      <path d="M72 66V164M16 112H128" stroke="#fff6ea" strokeWidth="13" />
      <path d="M72 66C50 34 26 48 40 60C48 66 62 66 72 66C94 34 118 48 104 60C96 66 82 66 72 66Z" fill="#fff6ea" />
      <rect x="112" y="98" width="88" height="66" fill="#1f5a4a" />
      <path d="M156 98V164" stroke="#ff8fb0" strokeWidth="12" />
      <path d="M156 98C138 74 118 82 128 94C136 99 148 98 156 98C174 74 194 82 184 94C176 99 164 98 156 98Z" fill="#ff8fb0" />
      <rect x="194" y="120" width="54" height="44" fill="#8d72d2" />
      <path d="M194 142H248" stroke="#ffd66b" strokeWidth="9" />
    </svg>
  )
}
