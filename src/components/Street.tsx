import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type RefObject } from 'react'
import { playBoom, playFinale, playHop, playLine, playSqueak, playSquawk, playSwitch } from '../lib/audio'
import type { Greeting } from '../lib/greeting'
import { seeded } from '../lib/random'
import { Clothesline, Cockatoo, Jacaranda, Kangaroo, Palm, Sleigh } from './Critters'
import { HOUSES } from './houses'
import { SkyFx, type SkyFxHandle } from './SkyFx'

interface Props {
  greeting: Greeting
  arrived: boolean
  headingRef: RefObject<HTMLHeadingElement | null>
  sound: boolean
  onToggleSound: () => void
}

const rand = seeded(25)
const STARS = Array.from({ length: 90 }, () => ({ x: rand() * 100, y: rand() * 68, s: 1 + rand() * 1.9 }))
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Position something on the street, in street units measured from the left and the ground line. */
const at = (x: number, w: number, h: number, up = 0) =>
  ({ '--x': x, '--w': w, '--h': h, '--up': up }) as CSSProperties

export function Street({ greeting, arrived, headingRef, sound, onToggleSound }: Props) {
  const [lit, setLit] = useState<string[]>([])
  const [wish, setWish] = useState<string | null>(null)
  const [finale, setFinale] = useState(false)
  const [snowing, setSnowing] = useState(false)
  const [visible, setVisible] = useState(true)
  const [antics, setAntics] = useState<Record<string, boolean>>({})
  const section = useRef<HTMLElement>(null)
  const fx = useRef<SkyFxHandle>(null)
  const allLit = lit.length === HOUSES.length

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 })
    io.observe(section.current!)
    return () => io.disconnect()
  }, [])

  // Leave time to read the last wish before the finale takes over.
  useEffect(() => {
    if (!allLit) return
    const timer = setTimeout(() => {
      setFinale(true)
      playFinale()
    }, 3600)
    return () => clearTimeout(timer)
  }, [allLit])

  useEffect(() => {
    if (!finale || reducedMotion()) return
    const timers = Array.from({ length: 11 }, (_, i) =>
      setTimeout(() => {
        const box = section.current!.getBoundingClientRect()
        // Keep the show clear of the message: beside it on wide screens, below it on phones.
        const wide = box.width > box.height
        fx.current?.burst(
          box.width * (wide ? 0.46 + Math.random() * 0.46 : 0.12 + Math.random() * 0.76),
          box.height * (wide ? 0.1 + Math.random() * 0.36 : 0.5 + Math.random() * 0.12),
        )
        if (i % 2 === 0) playBoom()
      }, 500 + i * 620),
    )
    return () => timers.forEach(clearTimeout)
  }, [finale])

  const tapHouse = (id: string) => {
    const house = HOUSES.find((h) => h.id === id)!
    if (!lit.includes(id)) {
      playSwitch()
      playLine(lit.length)
      setLit([...lit, id])
    }
    if (!finale) setWish(house.wish)
  }

  const antic = useCallback((name: string, ms: number, play: () => void) => {
    setAntics((a) => {
      if (a[name]) return a
      play()
      setTimeout(() => setAntics((b) => ({ ...b, [name]: false })), ms)
      return { ...a, [name]: true }
    })
  }, [])

  const tapSky = (e: MouseEvent) => {
    if (!finale || reducedMotion() || (e.target as Element).closest('button, a')) return
    const box = section.current!.getBoundingClientRect()
    fx.current?.burst(e.clientX - box.left, e.clientY - box.top)
    playBoom()
  }

  const again = () => {
    setLit([])
    setWish(null)
    setFinale(false)
    headingRef.current?.focus({ preventScroll: true })
  }

  const left = HOUSES.length - lit.length
  const headline = finale
    ? `Merry Christmas, ${greeting.to || 'everyone'}.`
    : wish ?? 'Merry Christmas from our street to yours.'

  return (
    <section
      ref={section}
      className={`street ${arrived ? 'has-arrived' : ''} ${finale ? 'is-finale' : ''} ${visible ? '' : 'is-paused'}`}
      style={{ '--night': lit.length / HOUSES.length } as CSSProperties}
      onClick={tapSky}
    >
      <div className="sky" aria-hidden="true">
        <div className="sky-night" />
        <div className="stars">
          {STARS.map((s, i) => <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s }} />)}
        </div>
        <div className="sun" />
        <div className="moon" />
        <svg className="clouds" viewBox="0 0 700 160">
          <path d="M40 60q20 -26 60 -18q24 -34 76 -20q40 -20 78 10q50 -6 66 28Z" />
          <path d="M330 140q24 -30 70 -20q30 -38 90 -20q46 -16 78 16q44 -2 60 24Z" />
        </svg>
        <svg className="hills" viewBox="0 0 1440 260" preserveAspectRatio="none">
          <path d="M0 130C160 60 300 110 460 90C640 66 760 10 940 50C1120 90 1260 60 1440 110V260H0Z" fill="#8c2a5e" />
          <path d="M0 180C200 120 380 190 600 150C820 112 1000 170 1180 140C1300 122 1380 150 1440 160V260H0Z" fill="#6a2154" />
        </svg>
        {finale && <div className="sleigh"><Sleigh /></div>}
      </div>

      <SkyFx ref={fx} snowing={snowing} active={visible} />

      <div className="street-top">
        <div className="street-copy">
          <h2 ref={headingRef} tabIndex={-1} aria-live="polite" className={wish && !finale ? 'is-wish' : ''}>
            <span key={headline}>{headline}</span>
          </h2>
          {finale ? (
            <div className="street-sub" key="finale">
              <p>
                Whether you own, rent, just moved in or are still looking, we hope wherever you spend Christmas feels like home.
                {greeting.from
                  ? ` Love from ${greeting.from}, with best wishes from Best Property Agent.`
                  : ' With love from all of us at Best Property Agent.'}
              </p>
              <div className="row">
                <a className="btn btn-light" href="#send" onClick={(e) => { e.preventDefault(); document.getElementById('send')?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' }) }}>
                  Send a door to someone
                </a>
                <button type="button" className="btn btn-ghost" onClick={again}>Light it again</button>
              </div>
            </div>
          ) : (
            <p className="street-sub">
              {lit.length === 0
                ? <>Six homes are still dark. Tap one to switch on its lights<span className="swipe">, then swipe along the street</span>.</>
                : left > 0
                  ? `${lit.length} lit, ${left} to go.`
                  : 'The whole street is glowing. Look up.'}
            </p>
          )}
          {!finale && (
            <div className="counter" aria-hidden="true">
              {HOUSES.map((h, i) => <i key={h.id} className={i < lit.length ? 'on' : ''} />)}
            </div>
          )}
        </div>
        <div className="controls">
          <button type="button" className="chip" aria-pressed={snowing} onClick={() => setSnowing((s) => !s)}>
            {snowing ? 'Stop the snow' : 'Make it snow'}
          </button>
          <button type="button" className="chip" aria-pressed={sound} onClick={onToggleSound}>
            {sound ? 'Sound on' : 'Sound off'}
          </button>
        </div>
      </div>

      <div className="street-scroller">
        <div className="strip">
          <div className="ground" aria-hidden="true" />
          <div className="prop" style={at(858, 170, 216)}><Jacaranda /></div>
          <div className="prop" style={at(1420, 130, 165)}><Jacaranda /></div>
          <div className="prop" style={at(2050, 170, 280)}><Palm /></div>
          <button type="button" className={`prop critter ${antics.line ? 'is-active' : ''}`} style={at(414, 128, 113)} onClick={() => antic('line', 2400, playSqueak)} aria-label="Spin the clothesline">
            <Clothesline />
          </button>

          {HOUSES.map(({ id, name, x, w, h, Art }, i) => {
            const on = lit.includes(id)
            return (
              <button
                key={id}
                type="button"
                className={`house house-${id} ${on ? 'lit' : ''}`}
                style={at(x, w, h)}
                aria-pressed={on}
                aria-label={on ? `Read the ${name}'s wish again` : `Switch on the ${name}'s lights`}
                onClick={() => tapHouse(id)}
              >
                <span className="pool" />
                <Art />
                {i === 0 && lit.length === 0 && <span className="nudge">Tap me</span>}
              </button>
            )
          })}

          <div className="sign" style={at(412, 134, 200, -46)}>
            <div className="sign-board">
              <img src="/logo-light.webp" width="720" height="396" alt="Best Property Agent" />
              <span>Merry Christmas</span>
              <b className={allLit ? 'slapped' : ''}>All lit!</b>
            </div>
          </div>
          <button type="button" className={`prop critter cockatoo ${antics.bird ? 'is-active' : ''}`} style={at(466, 46, 52, 143)} onClick={() => antic('bird', 3200, playSquawk)} aria-label="Say hello to the cockatoo">
            <Cockatoo />
          </button>
          <button type="button" className={`prop critter roo ${antics.roo ? 'is-active' : ''}`} style={at(1764, 84, 90, -34)} onClick={() => antic('roo', 4300, playHop)} aria-label="Say hello to the kangaroo">
            <span className="roo-hop"><Kangaroo /></span>
          </button>
        </div>
      </div>
    </section>
  )
}
