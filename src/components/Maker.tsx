import { useState, type CSSProperties } from 'react'
import { cleanName, DEFAULT_GREETING, DOORS, greetingUrl, NAME_MAX, WREATHS, type Greeting } from '../lib/greeting'
import { showSignup } from '../lib/leads'
import { Door } from './Door'
import { Signup } from './Signup'
import { Wreath } from './Wreath'

const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

export function Maker({ onPreview }: { onPreview: (g: Greeting) => void }) {
  const [draft, setDraft] = useState<Greeting>({ ...DEFAULT_GREETING, door: 'wattle' })
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const set = (patch: Partial<Greeting>) => {
    setDraft((d) => ({ ...d, ...patch }))
    setStatus('idle')
  }
  const url = greetingUrl(draft)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }

  const share = async () => {
    try {
      await navigator.share({
        title: "Knock knock. It's Christmas.",
        text: `${draft.to.trim() ? `${draft.to.trim()}, there's` : "There's"} something waiting at your front door.`,
        url,
      })
    } catch (error) {
      // Closing the share sheet is a choice, not a failure.
      if ((error as Error).name !== 'AbortError') void copy()
    }
  }

  return (
    <section className="maker" id="send" aria-labelledby="send-title">
      <div className="maker-inner">
        <div className="maker-side">
        <form className="door-form" onSubmit={(e) => { e.preventDefault(); void copy() }}>
          <h2 id="send-title">Leave a wreath on someone's door.</h2>
          <p>Pick a door, add your names and send the link. They'll hear a knock, then find the street outside.</p>

          <div className="fields">
            <label>
              Who's it for?
              <input value={draft.to} maxLength={NAME_MAX} autoComplete="off" placeholder="Nan and Pop" onChange={(e) => set({ to: cleanName(e.target.value) })} />
            </label>
            <label>
              Who's it from?
              <input value={draft.from} maxLength={NAME_MAX} autoComplete="off" placeholder="The kids" onChange={(e) => set({ from: cleanName(e.target.value) })} />
            </label>
          </div>

          <fieldset>
            <legend>Door</legend>
            {DOORS.map((d) => (
              <label key={d.id} className="swatch" style={{ '--c': d.color } as CSSProperties}>
                <input type="radio" name="door" checked={draft.door === d.id} onChange={() => set({ door: d.id })} />
                <span className="swatch-door" />
                <span className="swatch-name">{d.name}</span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Wreath</legend>
            {WREATHS.map((w) => (
              <label key={w.id} className="swatch swatch-wreath">
                <input type="radio" name="wreath" checked={draft.wreath === w.id} onChange={() => set({ wreath: w.id })} />
                <span className="swatch-ring"><Wreath kind={w.id} /></span>
                <span className="swatch-name">{w.name}</span>
              </label>
            ))}
          </fieldset>

          <div className="row">
            <button type="submit" className="btn btn-light">{status === 'copied' ? 'Link copied' : 'Copy link'}</button>
            {canShare && <button type="button" className="btn btn-ghost" onClick={share}>Share</button>}
            <button type="button" className="btn btn-ghost" onClick={() => onPreview(draft)}>See what they'll see</button>
          </div>
          <p className="status" role="status">
            {status === 'copied' && 'Now paste it into a message to them.'}
            {status === 'manual' && "Your browser blocked copying. Select this link and copy it:"}
          </p>
          {status === 'manual' && <input className="manual" readOnly value={url} aria-label="Greeting link" onFocus={(e) => e.target.select()} />}
        </form>
        {showSignup && <Signup />}
        </div>
        <div className="maker-door" aria-hidden="true">
          <div className="architrave" />
          <div className="door-slot"><Door greeting={draft} /></div>
        </div>
      </div>
    </section>
  )
}
