import type { CSSProperties } from 'react'
import type { Story } from '../stories/schema'
import { REGION_LABEL, route } from '../data/route'
import { loadProgress, validProgress } from '../engine/storage'
import { getHomeEntry } from './homeState'
import { useLang } from './lang'
import Seal from './Seal'
import { coverUrl } from './assets'

export default function Home({ stories, onStart, onContinue, onAbout }: {
  stories: Story[]
  onStart: (story: Story) => void
  onContinue: (story: Story) => void
  onAbout: () => void
}) {
  const { tr } = useLang()
  const story = stories[0]
  const saved = story ? validProgress(story, loadProgress(story.id)) : null
  const entry = getHomeEntry(saved)
  const resumable = entry === 'resume'
  const finished = entry === 'ending'
  const written = story ? story.chapters.length : 0
  return (
    <main className="home home--photo">
      <div className="home-strip" aria-hidden="true">
        {route.map((r, i) => {
          const ch = story?.chapters.find((c) => c.id === r.chapterId)
          const art = ch?.art
          return (
            <div
              key={r.chapterId}
              className={`home-slice${art ? '' : ' home-slice--void'}`}
              style={{ animationDelay: `${i * 80}ms`, '--slice': r.accent } as CSSProperties}
            >
              {art ? <img className="home-slice-art" src={coverUrl(art)} alt="" loading="lazy" /> : <div className="home-slice-art" />}
              <span className="home-slice-city">
                <b>{tr(r.city.split(' · ')[0])}</b>
                <i>{tr(art ? REGION_LABEL[r.region] : '待启卷')}</i>
              </span>
              <span className="home-slice-poem"><em>{tr(r.poem)}</em></span>
            </div>
          )
        })}
      </div>
      {story && (
        <section className="home-story">
          <Seal text="江苏风物" size="lg" drop />
          <h1 className="home-title--spine">{tr(story.title)}</h1>
          <p className="home-sub">{tr(story.tagline)}</p>
          <p className="home-progress">{tr(`已启 ${written} / ${route.length} 卷`)}</p>
          <div className="story-actions">
            {resumable && (
              <button className="story-primary" data-sfx="page" onClick={() => onContinue(story)}>
                {tr(`继续 · 第 ${saved!.chapter + 1} 章`)}
              </button>
            )}
            {finished && (
              <button className="story-primary" data-sfx="page" onClick={() => onContinue(story)}>{tr('重看结局')}</button>
            )}
            {(resumable || finished) && <button data-sfx="page" onClick={() => onStart(story)}>{tr('重新开始')}</button>}
            {!resumable && !finished && <button className="story-primary" data-sfx="page" onClick={() => onStart(story)}>{tr('展卷')}</button>}
          </div>
        </section>
      )}
      <div className="home-foot">
        <button className="home-about" onClick={onAbout}>{tr('关于本作')}</button>
        <p className="home-badge">
          {tr('核心代码与 44 张青绿工笔插画由 MiniMax M4 纯代码生成渲染 · 架构致谢开源项目 ')}
          <a href="https://github.com/rockbenben/shanhe-14" target="_blank" rel="noopener noreferrer">rockbenben/shanhe-14</a>
        </p>
      </div>
    </main>
  )
}
