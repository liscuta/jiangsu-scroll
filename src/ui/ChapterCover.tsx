import { useEffect, useState } from 'react'
import type { Story } from '../stories/schema'
import type { ReaderState } from '../engine/types'
import { REGION_LABEL } from '../data/route'
import Inline from './Inline'
import Seal from './Seal'
import { useLang } from './lang'
import { coverUrl } from './assets'

interface Props {
  story: Story
  state: ReaderState
  canGoBack: boolean
  paused: boolean // 风物笺抽屉 / 地图打开时，不响应全局键
  onEnter: () => void
  onBack: () => void
  onCodex: (id: string) => void
}

export default function ChapterCover({ story, state, canGoBack, paused, onEnter, onBack, onCodex }: Props) {
  const { tr } = useLang()
  const ch = story.chapters[state.chapter]
  const [showNote, setShowNote] = useState(true)
  const [artView, setArtView] = useState(false)

  useEffect(() => {
    if (paused) return
    const onKey = (e: KeyboardEvent) => {
      if (artView) {
        if ([' ', 'Enter', 'Escape', 'ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'].includes(e.key)) {
          e.preventDefault()
          setArtView(false)
        }
        return
      }
      if ((e.key === ' ' || e.key === 'Enter') && document.activeElement instanceof HTMLButtonElement) return
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        onEnter()
        return
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        onBack()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onEnter, onBack, artView, paused])

  const onSurfaceClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return
    if (artView) setArtView(false)
    else onEnter()
  }
  const backBtn = canGoBack && (
    <button className="reader-back" data-sfx="page" onClick={onBack} aria-label={tr('回退上一页')} title={tr('回退上一页')}>←</button>
  )
  const photo = ch.art ? coverUrl(ch.art) : undefined

  if (artView && photo) {
    return (
      <main className="cover cover--photo cover--artview" onClick={onSurfaceClick}>
        <div className="cover-photo" style={{ backgroundImage: `url(${photo})` }} aria-hidden="true" />
        <button className="reader-viewtoggle" onClick={() => setArtView(false)}>{tr('返回')}</button>
        {ch.artCredit && <p className="cover-credit">{tr(ch.artCredit)}</p>}
      </main>
    )
  }

  return (
    <main className={photo ? 'cover cover--photo' : 'cover'} onClick={onSurfaceClick}>
      {photo && <div className="cover-photo" style={{ backgroundImage: `url(${photo})` }} aria-hidden="true" />}
      {backBtn}
      <div className="cover-body">
        {ch.theme && <Seal key={ch.id} text={ch.theme.sealText} size="lg" drop />}
        <p className="cover-index">{tr(`第 ${state.chapter + 1} 章 · 共 ${story.chapters.length} 章`)}</p>
        {ch.theme && (
          <p className="cover-region">{tr(`${REGION_LABEL[ch.theme.region]}文脉 · ${ch.theme.city}`)}</p>
        )}
        <h2 className="cover-title">{tr(ch.title)}</h2>
        {ch.epigraph && <Epigraph text={ch.epigraph} opened={state.codex} onCodex={onCodex} />}
        <button className="cover-enter" data-sfx="page" onClick={onEnter}>{tr('进入本章')}</button>
        {ch.note && (
          <div className="cover-note">
            <button className="cover-note-toggle" onClick={() => setShowNote((v) => !v)}>
              {tr(showNote ? '收起风物注' : '风物注')}
            </button>
            {showNote && (
              <p className="cover-note-body"><Inline text={ch.note} opened={state.codex} onCodex={onCodex} /></p>
            )}
          </div>
        )}
      </div>
      {photo && <button className="reader-viewtoggle" onClick={() => setArtView(true)}>{tr('看全图')}</button>}
      {ch.artCredit && <p className="cover-credit">{tr(ch.artCredit)}</p>}
    </main>
  )
}

// 章引：「——作者《作品》」署名另起一行小字
function Epigraph({ text, opened, onCodex }: { text: string; opened: string[]; onCodex: (id: string) => void }) {
  const { tr } = useLang()
  const i = text.lastIndexOf('——')
  if (i <= 0) return <p className="cover-epigraph"><Inline text={text} opened={opened} onCodex={onCodex} /></p>
  return (
    <p className="cover-epigraph">
      <Inline text={text.slice(0, i)} opened={opened} onCodex={onCodex} />
      <span className="cover-epigraph-source">——{tr(text.slice(i + 2))}</span>
    </p>
  )
}
