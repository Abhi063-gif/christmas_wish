import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

export interface SkyFxHandle {
  burst: (x: number, y: number) => void
}

interface Spark { x: number; y: number; vx: number; vy: number; life: number; fade: number; color: string }
interface Flake { x: number; y: number; r: number; v: number; phase: number }

const COLORS = ['#ffd66b', '#ff7aa2', '#fff3e2', '#9fe3c4', '#ff9d5c', '#b9a5ff']

/** Fireworks and snow. The loop only runs while there is something to draw. */
export const SkyFx = forwardRef<SkyFxHandle, { snowing: boolean; active: boolean }>(function SkyFx(
  { snowing, active },
  ref,
) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const sparks = useRef<Spark[]>([])
  const flakes = useRef<Flake[]>([])
  const wake = useRef(() => {})

  useImperativeHandle(ref, () => ({
    burst(x, y) {
      const main = COLORS[Math.floor(Math.random() * COLORS.length)]
      const count = 64
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.1
        const speed = (i % 2 ? 5.2 : 3) * (0.85 + Math.random() * 0.3)
        sparks.current.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          fade: 0.011 + Math.random() * 0.008,
          color: i % 2 ? main : '#fff3e2',
        })
      }
      if (sparks.current.length > 900) sparks.current.splice(0, sparks.current.length - 900)
      wake.current()
    },
  }), [])

  useEffect(() => {
    const el = canvas.current!
    const g = el.getContext('2d')!
    let frame = 0
    let last = 0
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = el.clientWidth
      h = el.clientHeight
      el.width = w * dpr
      el.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now: number) => {
      // Normalise to 60fps so speed is the same on 120Hz screens.
      const dt = Math.min((now - (last || now - 16.7)) / 16.7, 3)
      last = now
      g.clearRect(0, 0, w, h)

      g.lineCap = 'round'
      g.lineWidth = 3
      sparks.current = sparks.current.filter((s) => {
        const px = s.x
        const py = s.y
        s.vx *= 0.975 ** dt
        s.vy = s.vy * 0.975 ** dt + 0.045 * dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.life -= s.fade * dt
        if (s.life <= 0) return false
        g.globalAlpha = Math.min(1, s.life * 1.4)
        g.strokeStyle = s.color
        g.beginPath()
        g.moveTo(px - s.vx * 3, py - s.vy * 3)
        g.lineTo(s.x, s.y)
        g.stroke()
        return true
      })

      g.globalAlpha = 0.9
      g.fillStyle = '#fff'
      flakes.current = flakes.current.filter((f) => {
        f.y += f.v * dt
        f.phase += 0.02 * dt
        f.x += Math.sin(f.phase) * 0.4 * dt
        if (f.y > h + 6) {
          if (!snowing) return false
          f.y = -6
          f.x = Math.random() * w
        }
        g.beginPath()
        g.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        g.fill()
        return true
      })
      g.globalAlpha = 1

      const busy = sparks.current.length > 0 || flakes.current.length > 0
      frame = busy ? requestAnimationFrame(draw) : 0
      if (!busy) last = 0
    }

    wake.current = () => {
      if (!frame && active) frame = requestAnimationFrame(draw)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    if (snowing && flakes.current.length === 0) {
      flakes.current = Array.from({ length: Math.min(160, Math.round(w / 8) + 40) }, () => ({
        x: Math.random() * w,
        y: -Math.random() * h,
        r: 1.2 + Math.random() * 2.6,
        v: 0.8 + Math.random() * 1.6,
        phase: Math.random() * 6,
      }))
    }
    if (sparks.current.length || flakes.current.length) wake.current()

    return () => {
      cancelAnimationFrame(frame)
      frame = 0
      observer.disconnect()
    }
  }, [snowing, active])

  return <canvas ref={canvas} className="skyfx" aria-hidden="true" />
})
