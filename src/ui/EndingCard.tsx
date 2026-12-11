import type { Ending, Story } from '../stories/schema'
import { useCallback, useEffect, useState } from 'react'
import { downloadTravelPoster, generateTravelPosterDataUrl, type PosterData } from './PosterGenerator'
import { useLang } from './lang'
import { coverUrl } from './assets'

interface Props {
  story: Story
  ending: Ending
  onRestart: () => void
  onRecap: () => void
  onGallery: () => void
  onCodexBook: () => void
  visitedChapters?: string[]
  openedCodexCount?: number
  flags?: string[]
  initialPosterOpen?: boolean
}

// 结局页：结局题、尾声正文、去向按钮（有结局照片则整屏为幕）；可一键生成高清游历海报。
export default function EndingCard({ story, ending, onRestart, onRecap, onGallery, onCodexBook, visitedChapters, openedCodexCount, flags, initialPosterOpen = false }: Props) {
  const { tr } = useLang()
  const [posterUrl, setPosterUrl] = useState<string | null>(null)

  const posterData = useCallback((): PosterData => ({
    storyTitle: story.title,
    tagline: story.tagline,
    endingTitle: ending.title,
    endingEpilogue: ending.epilogue,
    visitedChapters: visitedChapters ?? story.chapters.map((c) => c.id),
    openedCodexCount: openedCodexCount ?? 0,
    totalCodexCount: story.codex.length,
    flags: flags ?? [],
    tr,
  }), [story, ending, visitedChapters, openedCodexCount, flags, tr])

  const openPoster = useCallback(() => {
    try {
      setPosterUrl(generateTravelPosterDataUrl(posterData()))
    } catch (err) {
      console.error('生成游历海报失败', err)
      setPosterUrl(null)
    }
  }, [posterData])
  const closePoster = useCallback(() => setPosterUrl(null), [])

  // 开发期截图自检：?end=xx&poster=1 直接开海报预览
  useEffect(() => {
    if (initialPosterOpen) openPoster()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 海报弹窗打开时：ESC 关闭，并让结局页的翻页快捷键失效
  useEffect(() => {
    if (!posterUrl) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        closePoster()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [posterUrl, closePoster])

  useEffect(() => {
    if (posterUrl) return
    const onKey = (e: KeyboardEvent) => {
      if ([' ', 'Enter', 'ArrowRight', 'ArrowDown'].includes(e.key) && !(document.activeElement instanceof HTMLButtonElement)) {
        e.preventDefault(); onRecap()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onRecap, posterUrl])
  return (
    <main className={ending.photo ? 'ending cover--photo' : 'ending'}>
      {ending.photo && (
        <div
          className="cover-photo"
          style={{ backgroundImage: `url(${coverUrl(ending.photo.file)})` }}
          aria-hidden="true"
        />
      )}
      <p className="ending-story">{tr(story.title)}</p>
      <h2 className="ending-title">{tr(ending.title)}</h2>
      <p className="ending-epilogue">{tr(ending.epilogue)}</p>
      <div className="ending-actions">
        <button className="ending-btn--primary" onClick={openPoster}>{tr('生成我的江苏游历图')}</button>
        <button onClick={onRecap}>{tr('回顾全程')}</button>
        <button onClick={onGallery}>{tr('风物影像')}</button>
        <button onClick={onCodexBook}>{tr('风物图鉴')}</button>
        <button onClick={onRestart}>{tr('重新开始')}</button>
      </div>
      {posterUrl && (
        <div className="poster-modal" data-sfx="click" onClick={closePoster}>
          <div className="poster-sheet" role="dialog" aria-modal="true" aria-label={tr('我的江苏游历图')} onClick={(e) => e.stopPropagation()}>
            <button className="drawer-close" onClick={closePoster} aria-label={tr('关闭')}>✕</button>
            <img className="poster-preview" src={posterUrl} alt={tr('我的江苏游历图')} />
            <div className="poster-actions">
              <button className="ending-btn--primary" onClick={() => downloadTravelPoster(posterData())}>{tr('保存高清海报 (PNG)')}</button>
              <button onClick={closePoster}>{tr('关闭')}</button>
            </div>
          </div>
        </div>
      )}
      {ending.photo && (
        <p className="cover-credit">
          {ending.photo.url ? (
            <a href={ending.photo.url} target="_blank" rel="noopener noreferrer">{tr(ending.photo.credit)}</a>
          ) : (
            tr(ending.photo.credit)
          )}
        </p>
      )}
    </main>
  )
}
