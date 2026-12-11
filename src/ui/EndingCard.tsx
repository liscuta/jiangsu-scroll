import type { Ending, Story } from '../stories/schema'
import { useEffect } from 'react'
import { useLang } from './lang'

interface Props {
  story: Story
  ending: Ending
  onRestart: () => void
  onRecap: () => void
  onGallery: () => void
  onCodexBook: () => void
}

// 结局页：结局题、尾声正文、去向按钮（有结局照片则整屏为幕）。
export default function EndingCard({ story, ending, onRestart, onRecap, onGallery, onCodexBook }: Props) {
  const { tr } = useLang()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ([' ', 'Enter', 'ArrowRight', 'ArrowDown'].includes(e.key) && !(document.activeElement instanceof HTMLButtonElement)) {
        e.preventDefault(); onRecap()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onRecap])
  return (
    <main className={ending.photo ? 'ending cover--photo' : 'ending'}>
      {ending.photo && (
        <div
          className="cover-photo"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}covers/${ending.photo.file})` }}
          aria-hidden="true"
        />
      )}
      <p className="ending-story">{tr(story.title)}</p>
      <h2 className="ending-title">{tr(ending.title)}</h2>
      <p className="ending-epilogue">{tr(ending.epilogue)}</p>
      <div className="ending-actions">
        <button onClick={onRecap}>{tr('回顾全程')}</button>
        <button onClick={onGallery}>{tr('风物影像')}</button>
        <button onClick={onCodexBook}>{tr('风物图鉴')}</button>
        <button onClick={onRestart}>{tr('重新开始')}</button>
      </div>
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
