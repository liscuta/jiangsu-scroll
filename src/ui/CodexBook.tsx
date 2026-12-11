import { useEffect, useState } from 'react'
import type { CodexEntry, Story } from '../stories/schema'
import { CATEGORY_LABEL } from './CodexDrawer'
import { useLang } from './lang'

// 风物图鉴：全部风物笺，按城市与类别筛选；已翻阅亮显，未翻阅为「未启」
export default function CodexBook({ story, opened, onOpen, onBack }: {
  story: Story
  opened: string[]
  onOpen: (id: string) => void
  onBack: () => void
}) {
  const { tr } = useLang()
  const [city, setCity] = useState<string>('')
  const [cat, setCat] = useState<string>('')
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['Escape', 'ArrowLeft', 'ArrowUp', 'Backspace'].includes(e.key)) {
        e.preventDefault()
        onBack()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack])

  const cities = [...new Set(story.codex.map((c) => c.city))]
  const cats = [...new Set(story.codex.map((c) => c.category))]
  const list = story.codex.filter((c) => (!city || c.city === city) && (!cat || c.category === cat))
  const got = story.codex.filter((c) => opened.includes(c.id)).length

  const chip = (label: string, on: boolean, click: () => void) => (
    <button key={label} className={`cb-chip${on ? ' is-on' : ''}`} onClick={click}>{label}</button>
  )
  const card = (c: CodexEntry) => {
    const open = opened.includes(c.id)
    return open ? (
      <button key={c.id} className="cb-card" data-sfx="page" onClick={() => onOpen(c.id)}>
        <b>{tr(c.title)}</b>
        <span>{tr(CATEGORY_LABEL[c.category])} · {tr(c.city)}</span>
        {c.subtitle && <span>{tr(c.subtitle)}</span>}
      </button>
    ) : (
      <div key={c.id} className="cb-card is-locked" aria-label={tr('未启')}>
        <b>？？？</b>
        <span>{tr('未启')} · {tr(CATEGORY_LABEL[c.category])} · {tr(c.city)}</span>
      </div>
    )
  }

  return (
    <main className="codexbook">
      <button className="reader-back" onClick={onBack} aria-label={tr('返回')} title={tr('返回')}>←</button>
      <h2>{tr('风物图鉴')} · {tr(story.title)}</h2>
      <p className="cb-count">{tr(`已启 ${got} / ${story.codex.length} 条`)}</p>
      <div className="cb-filters">
        {chip(tr('全部城市'), city === '', () => setCity(''))}
        {cities.map((c) => chip(tr(c), city === c, () => setCity(c)))}
      </div>
      <div className="cb-filters">
        {chip(tr('全部类别'), cat === '', () => setCat(''))}
        {cats.map((c) => chip(tr(CATEGORY_LABEL[c]), cat === c, () => setCat(c)))}
      </div>
      <div className="cb-grid">{list.map(card)}</div>
      <button onClick={onBack}>{tr('返回')}</button>
    </main>
  )
}
