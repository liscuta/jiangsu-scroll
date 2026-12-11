import { useEffect, useRef } from 'react'
import type { Theme } from '../stories/schema'

type Kind = Theme['atmosphere']

interface P { x: number; y: number; vx: number; vy: number; r: number; a: number; rot: number; vr: number; ph: number; hue: number }

const MAX = 80

function countFor(kind: Kind, w: number, h: number): number {
  const area = w * h
  switch (kind) {
    case 'rain': return Math.min(MAX, Math.floor(area / 16000))
    case 'mist': return Math.min(9, Math.max(5, Math.floor(area / 260000)))
    case 'lanterns': return Math.min(26, Math.floor(area / 60000))
    case 'dust': return Math.min(MAX, Math.floor(area / 18000))
    default: return Math.min(MAX, Math.max(16, Math.floor(area / 26000)))
  }
}

function spawn(kind: Kind, w: number, h: number, initial: boolean): P {
  const rnd = Math.random
  const p: P = { x: rnd() * w, y: initial ? rnd() * h : -20, vx: 0, vy: 0, r: 1, a: 1, rot: rnd() * Math.PI * 2, vr: 0, ph: rnd() * 6.28, hue: rnd() }
  switch (kind) {
    case 'rain':
      p.x = rnd() * (w + 200) - 100; p.vy = 650 + rnd() * 450; p.vx = -90; p.r = 9 + rnd() * 14; p.a = 0.15 + rnd() * 0.25
      break
    case 'mist':
      p.x = rnd() * w; p.y = rnd() * h; p.vx = 6 + rnd() * 10; p.vy = 0; p.r = 160 + rnd() * 220; p.a = 0.05 + rnd() * 0.05
      break
    case 'petals':
      p.vy = 28 + rnd() * 34; p.vx = 10 + rnd() * 18; p.r = 3 + rnd() * 3; p.vr = (rnd() - 0.5) * 2.4; p.a = 0.55 + rnd() * 0.35
      break
    case 'leaves':
      p.vy = 34 + rnd() * 40; p.vx = 8 + rnd() * 20; p.r = 4 + rnd() * 4.5; p.vr = (rnd() - 0.5) * 2.2; p.a = 0.6 + rnd() * 0.3
      break
    case 'lanterns':
      p.y = initial ? rnd() * h : h + 20; p.vy = -(10 + rnd() * 16); p.vx = 0; p.r = 5 + rnd() * 6; p.a = 0.5 + rnd() * 0.4
      break
    case 'snow':
      p.vy = 24 + rnd() * 36; p.vx = 4 + rnd() * 10; p.r = 1.2 + rnd() * 2.4; p.a = 0.5 + rnd() * 0.4
      break
    case 'dust':
      p.x = initial ? rnd() * w : -10; p.y = rnd() * h; p.vx = 14 + rnd() * 30; p.vy = (rnd() - 0.5) * 8; p.r = 0.8 + rnd() * 1.8; p.a = 0.18 + rnd() * 0.3
      break
    default:
  }
  return p
}

const LEAF = ['#c98a3a', '#b8652a', '#d8a94c', '#a8572a']
const LANTERN = ['255,120,70', '255,170,80', '255,90,90']

function draw(ctx: CanvasRenderingContext2D, kind: Kind, p: P, t: number) {
  ctx.save()
  switch (kind) {
    case 'rain':
      ctx.strokeStyle = `rgba(215,232,238,${p.a})`
      ctx.lineWidth = 1
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.vx * 0.02, p.y - p.r); ctx.stroke()
      break
    case 'mist': {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
      g.addColorStop(0, `rgba(235,240,238,${p.a})`); g.addColorStop(1, 'rgba(235,240,238,0)')
      ctx.fillStyle = g; ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2)
      break
    }
    case 'petals':
      ctx.translate(p.x, p.y); ctx.rotate(p.rot)
      ctx.fillStyle = `rgba(250,${200 + Math.floor(p.hue * 35)},${205 + Math.floor(p.hue * 30)},${p.a})`
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill()
      break
    case 'leaves':
      ctx.translate(p.x, p.y); ctx.rotate(p.rot)
      ctx.globalAlpha = p.a; ctx.fillStyle = LEAF[Math.floor(p.hue * LEAF.length) % LEAF.length]
      ctx.beginPath(); ctx.moveTo(-p.r, 0); ctx.quadraticCurveTo(0, -p.r * 0.9, p.r * 1.2, 0); ctx.quadraticCurveTo(0, p.r * 0.9, -p.r, 0); ctx.fill()
      break
    case 'lanterns': {
      const f = 0.75 + 0.25 * Math.sin(t * 2.2 + p.ph)
      const c = LANTERN[Math.floor(p.hue * LANTERN.length) % LANTERN.length]
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2)
      g.addColorStop(0, `rgba(${c},${p.a * f})`); g.addColorStop(0.35, `rgba(${c},${p.a * f * 0.35})`); g.addColorStop(1, `rgba(${c},0)`)
      ctx.fillStyle = g; ctx.fillRect(p.x - p.r * 3.2, p.y - p.r * 3.2, p.r * 6.4, p.r * 6.4)
      break
    }
    case 'snow':
      ctx.fillStyle = `rgba(255,255,255,${p.a})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
      break
    case 'dust':
      ctx.fillStyle = `rgba(200,160,110,${p.a})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
      break
    default:
  }
  ctx.restore()
}

// 极轻 Canvas 2D 氛围微粒：粒子 ≤80，DPR ≤2，页面隐藏时暂停，随章节 atmosphere 切换。
export default function AtmosphereCanvas({ kind }: { kind: Kind }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || kind === 'none') return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let w = 0, h = 0, dpr = 1
    let ps: P[] = []
    let raf = 0
    let last = 0
    let t = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth; h = window.innerHeight
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = countFor(kind, w, h)
      ps = Array.from({ length: n }, () => spawn(kind, w, h, true))
    }
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now; t += dt
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i]
        const sway = kind === 'petals' || kind === 'leaves' || kind === 'snow' ? Math.sin(t * 1.4 + p.ph) * 14 : 0
        p.x += (p.vx + sway) * dt; p.y += p.vy * dt; p.rot += p.vr * dt
        const out = p.y > h + 30 || p.y < -h * 0.2 - 40 || p.x > w + 220 || p.x < -260
        if (out) ps[i] = spawn(kind, w, h, false)
        if (kind === 'mist' && p.x - p.r > w) p.x = -p.r
        if (kind === 'lanterns' && p.y < -30) ps[i] = spawn(kind, w, h, false)
        draw(ctx, kind, ps[i], t)
      }
      raf = requestAnimationFrame(frame)
    }
    const start = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame) }
    const onVis = () => { if (document.hidden) cancelAnimationFrame(raf); else start() }
    resize(); start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [kind])

  if (kind === 'none') return null
  return <canvas ref={ref} className="atmosphere" aria-hidden="true" />
}
