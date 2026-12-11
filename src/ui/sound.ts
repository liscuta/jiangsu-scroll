import { useEffect, useRef, useState } from 'react'
import { loadSoundArrayBuffer, soundUrl } from './assets'

const PREF_KEY = 'jiangzuo:sound'
const VOLUME = 0.32 // 江南名曲是主角，但只是阅读的底色——听得清，不抢戏
const FADE_MS = 1400

const SFX_PAGE = ['sfx-page-1.mp3', 'sfx-page-2.mp3'] as const
const SFX_CLICK = 'sfx-click.mp3'

// 全局声音开关：环境声与音效共用同一个偏好
function soundOn(): boolean {
  try {
    return localStorage.getItem(PREF_KEY) !== 'off'
  } catch {
    return true
  }
}

// ── 音效：Web Audio 预加载缓存，零延迟 ──

let ctx: AudioContext | null = null
const buffers = new Map<string, AudioBuffer>()
const loading = new Map<string, Promise<AudioBuffer | null>>()

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    try {
      ctx = new AC()
    } catch {
      return null
    }
  }
  return ctx
}

function loadBuffer(file: string): Promise<AudioBuffer | null> {
  const c = getCtx()
  if (!c) return Promise.resolve(null)
  const hit = buffers.get(file)
  if (hit) return Promise.resolve(hit)
  const inflight = loading.get(file)
  if (inflight) return inflight
  const p = loadSoundArrayBuffer(file)
    .then((b) => c.decodeAudioData(b))
    .then((buf) => {
      buffers.set(file, buf)
      return buf
    })
    .catch(() => null)
  loading.set(file, p)
  return p
}

// 预热：尽早把三个音效解码进内存，第一次点击就不必等网络
export function preloadSfx(): void {
  for (const f of [...SFX_PAGE, SFX_CLICK]) void loadBuffer(f)
}

function play(file: string, volume: number, jitter: number): void {
  if (!soundOn()) return
  const c = getCtx()
  if (!c) return
  if (c.state === 'suspended') void c.resume() // 浏览器未解锁时，首次手势后自动恢复
  void loadBuffer(file).then((buf) => {
    if (!buf || !soundOn()) return
    if (c.state === 'suspended') void c.resume()
    const src = c.createBufferSource()
    src.buffer = buf
    // 极微小的音高浮动，避免连翻/连点时的机械重复
    src.playbackRate.value = 1 + (Math.random() * 2 - 1) * jitter
    const gain = c.createGain()
    gain.gain.value = volume
    src.connect(gain)
    gain.connect(c.destination)
    src.start()
  })
}

let pageIndex = 0
// 翻书声：两段真实录音轮换，±4% 微浮动，音量克制
export function playPageTurn(): void {
  play(SFX_PAGE[pageIndex++ % SFX_PAGE.length], 0.45, 0.04)
}
// 点击声：红木轻叩 / 青玉落案，±3% 微浮动
export function playClick(): void {
  play(SFX_CLICK, 0.38, 0.03)
}

// ── BGM：单曲循环 + 章间交叉渐变 ──
// 浏览器自动播放策略下，首次用户手势（进入/点击）之后才真正出声。
export function useAmbient(file: string | undefined) {
  const [enabled, setEnabled] = useState(() => soundOn())
  const currentRef = useRef<HTMLAudioElement | null>(null)
  const currentFileRef = useRef<string | undefined>(undefined)
  const fadeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const url = file ? soundUrl(file) : undefined
    const prev = currentRef.current
    if (prev && url && currentFileRef.current === file) {
      // 同一首：只跟随开关
      prev.muted = !enabled
      return
    }
    window.clearInterval(fadeTimer.current)
    // 旧声渐隐后停
    if (prev) {
      const out = prev
      const step = out.volume / (FADE_MS / 50)
      const t = window.setInterval(() => {
        out.volume = Math.max(0, out.volume - step)
        if (out.volume <= 0.001) {
          window.clearInterval(t)
          out.pause()
          out.src = ''
        }
      }, 50)
    }
    if (!url) {
      currentRef.current = null
      currentFileRef.current = undefined
      return
    }
    // 新声渐起
    const next = new Audio(url)
    next.loop = true
    next.volume = 0
    next.muted = !enabled
    currentRef.current = next
    currentFileRef.current = file
    const tryPlay = () => next.play().catch(() => undefined) // 无手势时静默失败，手势后重试
    tryPlay()
    const onGesture = () => {
      tryPlay()
      const c = getCtx()
      if (c && c.state === 'suspended') void c.resume()
      window.removeEventListener('pointerdown', onGesture)
      window.removeEventListener('keydown', onGesture)
    }
    window.addEventListener('pointerdown', onGesture)
    window.addEventListener('keydown', onGesture)
    const step = VOLUME / (FADE_MS / 50)
    fadeTimer.current = window.setInterval(() => {
      next.volume = Math.min(VOLUME, next.volume + step)
      if (next.volume >= VOLUME) window.clearInterval(fadeTimer.current)
    }, 50)
    return () => {
      window.removeEventListener('pointerdown', onGesture)
      window.removeEventListener('keydown', onGesture)
    }
  }, [file, enabled])

  const toggle = () => {
    setEnabled((v) => {
      const nv = !v
      try {
        localStorage.setItem(PREF_KEY, nv ? 'on' : 'off')
      } catch { /* 无存储时仅本次会话生效 */ }
      if (currentRef.current) currentRef.current.muted = !nv
      return nv
    })
  }
  return { soundOn: enabled, toggleSound: toggle }
}
