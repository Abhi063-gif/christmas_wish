import { useCallback, useEffect, useRef, useState } from 'react'
import { Intro } from './components/Intro'
import { Street } from './components/Street'
import { Maker } from './components/Maker'
import { greetingHash, readGreeting, type Greeting } from './lib/greeting'
import { setMuted } from './lib/audio'

export default function App() {
  const [greeting, setGreeting] = useState(() => readGreeting(window.location.hash))
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>('closed')
  const [visit, setVisit] = useState(0)
  const [sound, setSound] = useState(true)
  const heading = useRef<HTMLHeadingElement>(null)

  const arrive = useCallback((next: Greeting) => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setGreeting(next)
    setPhase('closed')
    setVisit((v) => v + 1)
  }, [])

  useEffect(() => {
    const onHash = () => arrive(readGreeting(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [arrive])

  useEffect(() => {
    document.documentElement.classList.toggle('locked', phase !== 'open')
    // The street can only take focus once it is no longer inert behind the door.
    if (phase === 'open') heading.current?.focus({ preventScroll: true })
  }, [phase])

  useEffect(() => {
    if (phase !== 'opening') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => setPhase('open'), reduce ? 400 : 2000)
    return () => clearTimeout(timer)
  }, [phase])

  const toggleSound = () => {
    setMuted(sound)
    setSound(!sound)
  }

  return (
    <>
      {phase !== 'open' && (
        <Intro key={visit} greeting={greeting} opening={phase === 'opening'} onOpen={() => setPhase('opening')} />
      )}
      <main inert={phase !== 'open'}>
        <Street
          key={visit}
          greeting={greeting}
          arrived={phase !== 'closed'}
          headingRef={heading}
          sound={sound}
          onToggleSound={toggleSound}
        />
        <Maker
          onPreview={(draft) => {
            window.history.replaceState(null, '', greetingHash(draft))
            arrive(draft)
          }}
        />
      </main>
      <footer className="footer" inert={phase !== 'open'}>
        <img src="/logo-dark.webp" width="720" height="396" alt="Best Property Agent" loading="lazy" />
        <p>Merry Christmas and a safe, happy new year.</p>
        <a href="https://www.bestpropertyagent.com.au/">bestpropertyagent.com.au</a>
      </footer>
    </>
  )
}
