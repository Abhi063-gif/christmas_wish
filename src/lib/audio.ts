/** All sound is synthesised, so there are no audio files to load or license. */

let ctx: AudioContext | null = null
let master: GainNode | null = null
let muted = false
let musicEnds = 0

function audio() {
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = muted ? 0 : 0.5
    const limiter = ctx.createDynamicsCompressor()
    master.connect(limiter).connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return { ctx, out: master! }
}

export function setMuted(next: boolean) {
  muted = next
  if (ctx && master) master.gain.setTargetAtTime(next ? 0 : 0.5, ctx.currentTime, 0.03)
}

function tone(freq: number, at: number, dur: number, gain: number, type: OscillatorType = 'sine', slideTo?: number) {
  const { ctx, out } = audio()
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, at)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, at + dur)
  g.gain.setValueAtTime(0, at)
  g.gain.linearRampToValueAtTime(gain, at + 0.006)
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
  osc.connect(g).connect(out)
  osc.start(at)
  osc.stop(at + dur + 0.05)
}

function noise(at: number, dur: number, gain: number, cutoff: number) {
  const { ctx, out } = audio()
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const src = ctx.createBufferSource()
  src.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = cutoff
  const g = ctx.createGain()
  g.gain.setValueAtTime(gain, at)
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
  src.connect(filter).connect(g).connect(out)
  src.start(at)
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

function chime(midi: number, at: number, gain = 0.22) {
  const f = hz(midi + 12)
  tone(f, at, 1.5, gain)
  tone(f * 2, at, 0.8, gain * 0.35)
  tone(f * 4.07, at, 0.25, gain * 0.16)
}

/** "We Wish You a Merry Christmas" (traditional), one phrase per house: [midi note, beats]. */
type Phrase = { tune: [number, number][]; bass: [number, number][] }
const CAROL: Phrase[] = [
  { tune: [[62, 1], [67, 1], [67, 0.5], [69, 0.5], [67, 0.5], [66, 0.5], [64, 1], [64, 1]], bass: [[1, 43], [4, 48]] },
  { tune: [[64, 1], [69, 1], [69, 0.5], [71, 0.5], [69, 0.5], [67, 0.5], [66, 1], [62, 1]], bass: [[1, 45], [4, 50]] },
  { tune: [[62, 1], [71, 1], [71, 0.5], [72, 0.5], [71, 0.5], [69, 0.5], [67, 1], [64, 1]], bass: [[1, 47], [4, 52]] },
  { tune: [[62, 0.5], [62, 0.5], [64, 1], [69, 1], [66, 1], [67, 2]], bass: [[1, 48], [3, 50], [4, 43]] },
  { tune: [[62, 1], [67, 1], [67, 1], [67, 1], [66, 2], [66, 1], [67, 1], [66, 1], [64, 1], [62, 2]], bass: [[1, 43], [4, 50], [7, 45], [10, 50]] },
  { tune: [[69, 1], [71, 1], [69, 1], [67, 1], [74, 1], [62, 1], [62, 0.5], [62, 0.5], [64, 1], [69, 1], [66, 1], [67, 2]], bass: [[1, 43], [4, 50], [7, 48], [9, 50], [10, 43]] },
]

function phrase(index: number, at: number, beat: number, octave = 0) {
  const { tune, bass } = CAROL[index]
  let t = 0
  for (const [note, beats] of tune) {
    chime(note, at + t * beat)
    if (octave) chime(note + octave, at + t * beat, 0.09)
    t += beats
  }
  for (const [b, note] of bass) tone(hz(note + 12), at + b * beat, 1.4, 0.16, 'triangle')
  return at + t * beat
}

/** Plays the nth line of the carol, waiting for the previous line if it is still ringing. */
export function playLine(n: number) {
  const { ctx } = audio()
  musicEnds = phrase(n % CAROL.length, Math.max(ctx.currentTime + 0.12, musicEnds), 0.29)
}

export function playFinale() {
  const { ctx } = audio()
  let at = Math.max(ctx.currentTime + 0.5, musicEnds + 0.3)
  for (const i of [0, 1, 2, 3, 4, 5]) at = phrase(i, at, 0.27, 12)
  musicEnds = at
}

export function playSwitch() {
  const { ctx } = audio()
  noise(ctx.currentTime, 0.03, 0.5, 5000)
  tone(1900, ctx.currentTime, 0.04, 0.12, 'square')
}

export function playDoor() {
  const { ctx } = audio()
  const t = ctx.currentTime
  noise(t, 0.05, 0.6, 1800)
  noise(t + 0.07, 0.04, 0.4, 2600)
  ;[79, 83, 86, 91].forEach((n, i) => chime(n - 12, t + 0.35 + i * 0.09, 0.16))
}

export function playBoom() {
  const { ctx } = audio()
  const t = ctx.currentTime
  noise(t, 0.7, 0.4, 420)
  noise(t + 0.18, 0.5, 0.05, 6000)
}

export function playHop() {
  const { ctx } = audio()
  for (let i = 0; i < 5; i++) tone(170, ctx.currentTime + i * 0.42, 0.22, 0.22, 'sine', 380)
}

export function playSquawk() {
  const { ctx } = audio()
  const t = ctx.currentTime
  tone(1500, t, 0.2, 0.07, 'sawtooth', 850)
  tone(1750, t + 0.24, 0.3, 0.07, 'sawtooth', 800)
}

export function playSqueak() {
  const { ctx } = audio()
  for (let i = 0; i < 3; i++) tone(900, ctx.currentTime + i * 0.45, 0.2, 0.04, 'triangle', 1250)
}
