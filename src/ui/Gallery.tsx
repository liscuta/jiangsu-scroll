import type { Story } from '../stories/schema'
import { useEffect } from 'react'
import { useLang } from './lang'

interface Props {
  story: Story
  onBack: () => void
}

// 风物影像：章封影像与风物笺配图的小影像馆——图、题、出处一体呈现
export default function Gallery({ story, onBack }: Props) {
  const { tr } = useLang()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['Escape', 'ArrowLeft', 'ArrowUp', 'Backspace'].includes(e.key)) { e.preventDefault(); onBack() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack])
  return (
    <main className="gallery">
      <button className="reader-back" onClick={onBack} aria-label={tr('返回')} title={tr('返回')}>
        ←
      </button>
      <h2>{tr('风物影像')} · {tr(story.title)}</h2>
      <p className="gallery-sub">
        {tr('章封与风物笺配图取自 Wikimedia Commons 等自由许可来源，或标明为 AI 示意图；出处随图注明。')}
      </p>
      {story.chapters.map((ch, i) => (
        <figure key={ch.id} className="gallery-item">
          {ch.art ? (
            <img src={`${import.meta.env.BASE_URL}covers/${ch.art}`} alt="" loading="lazy" />
          ) : (
            <div className="gallery-empty">{tr('影像从缺')}</div>
          )}
          <figcaption>
            <span className="gallery-title">
              {tr(`第 ${i + 1} 章`)} · {tr(ch.title)}
            </span>
            {ch.artCredit && <span className="gallery-credit">{tr(ch.artCredit)}</span>}
          </figcaption>
          {(() => {
            // 补充影像 + 正文照片拍聚合陈列（按文件名去重——同图不重复入册）
            const seen = new Set<string>(ch.art ? [ch.art] : [])
            const items: { file: string; credit: string }[] = []
            for (const ex of ch.artExtra ?? []) {
              if (!seen.has(ex.file)) {
                seen.add(ex.file)
                items.push(ex)
              }
            }
            for (const b of ch.beats) {
              if (b.photo && !seen.has(b.photo.file)) {
                seen.add(b.photo.file)
                items.push(b.photo)
              }
            }
            return items.map((ex) => (
              <div key={ex.file} className="gallery-extra">
                <img src={`${import.meta.env.BASE_URL}covers/${ex.file}`} alt="" loading="lazy" />
                <span className="gallery-credit">{tr(ex.credit)}</span>
              </div>
            ))
          })()}
        </figure>
      ))}
      {story.codex.some((c) => c.image) && (
        <section>
          <h3>{tr('风物笺配图')}</h3>
          {story.codex.filter((c) => c.image).map((c) => (
            <div key={c.id} className="gallery-extra">
              <img src={`${import.meta.env.BASE_URL}covers/${c.image!.file}`} alt={tr(c.title)} loading="lazy" />
              <span className="gallery-title">{tr(c.title)}</span>
              <span className="gallery-credit">{tr(c.image!.credit)}</span>
            </div>
          ))}
        </section>
      )}
      <button onClick={onBack}>{tr('返回')}</button>
    </main>
  )
}
