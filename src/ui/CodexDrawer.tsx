import { useEffect, useRef, useState } from 'react'
import type { CodexEntry } from '../stories/schema'
import { useLang } from './lang'

const CATEGORY_LABEL: Record<CodexEntry['category'], string> = {
  craft: '技艺',
  opera: '戏曲',
  cuisine: '饮食',
  architecture: '建筑',
  history: '人文',
  nature: '山水',
}
export { CATEGORY_LABEL }

// 苏韵风物笺：右侧滑出（窄屏为底部抽屉）。Esc / 点遮罩 / 关闭钮 均可关。
export default function CodexDrawer({ entry, onClose }: { entry: CodexEntry; onClose: () => void }) {
  const { tr } = useLang()
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      // 抽屉打开期间吞掉推进类按键，别让后面的阅读页翻页
      if ([' ', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        if (!(document.activeElement instanceof HTMLButtonElement) || e.key.startsWith('Arrow')) e.stopPropagation()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      audioRef.current?.pause()
    }
  }, [onClose])

  const toggleAudio = () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) void a.play().then(() => setPlaying(true)).catch(() => undefined)
    else {
      a.pause()
      setPlaying(false)
    }
  }
  const base = import.meta.env.BASE_URL

  return (
    <>
      <div className="drawer-scrim" data-sfx="click" onClick={onClose} aria-hidden="true" />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={tr(entry.title)}>
        <button ref={closeRef} className="drawer-close" onClick={onClose} aria-label={tr('关闭')}>
          ✕
        </button>
        <p className="drawer-tag">
          {tr('风物笺')} · {tr(CATEGORY_LABEL[entry.category])} · {tr(entry.city)}
        </p>
        <h3>{tr(entry.title)}</h3>
        {entry.subtitle && <p className="drawer-sub">{tr(entry.subtitle)}</p>}
        {entry.image && (
          <figure className="drawer-photo">
            <img src={`${base}covers/${entry.image.file}`} alt={tr(entry.title)} loading="lazy" />
            <figcaption>
              {entry.image.url ? (
                <a href={entry.image.url} target="_blank" rel="noopener noreferrer">{tr(entry.image.credit)}</a>
              ) : (
                tr(entry.image.credit)
              )}
            </figcaption>
          </figure>
        )}
        <p className="drawer-summary">{tr(entry.summary)}</p>
        {entry.highlight && <blockquote className="drawer-highlight">{tr(entry.highlight)}</blockquote>}
        {entry.audioClip && (
          <div className="drawer-audio">
            <audio ref={audioRef} src={`${base}sound/${entry.audioClip.file}`} onEnded={() => setPlaying(false)} />
            <button onClick={toggleAudio}>{playing ? tr('暂停') : tr('试听')}</button>
            <span>{tr(entry.audioClip.label)} · {tr(entry.audioClip.credit)}</span>
          </div>
        )}
        {entry.sourceUrl && (
          <p className="drawer-source">
            ◈ <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer">{tr('出处')}</a>
          </p>
        )}
      </aside>
    </>
  )
}
