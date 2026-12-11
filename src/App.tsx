import { useCallback, useEffect, useState } from 'react'
import { builtinStories } from './stories'
import type { Story } from './stories/schema'
import type { ReaderState } from './engine/types'
import { advance, choose, enterChapter, openCodex, startStory } from './engine/reader'
import { clearProgress, loadProgress, saveProgress, validProgress } from './engine/storage'
import { route } from './data/route'
import Home from './ui/Home'
import Reader, { type Reaction } from './ui/Reader'
import ChapterCover from './ui/ChapterCover'
import EndingCard from './ui/EndingCard'
import Recap from './ui/Recap'
import Gallery from './ui/Gallery'
import About from './ui/About'
import CodexBook from './ui/CodexBook'
import CodexDrawer from './ui/CodexDrawer'
import MapModal from './ui/MapModal'
import AtmosphereCanvas from './ui/AtmosphereCanvas'
import { LangProvider, useLang } from './ui/lang'
import { useAmbient, playPageTurn, playClick, preloadSfx } from './ui/sound'

interface Session {
  story: Story
  state: ReaderState
}

// 终卷之后的去处：结局卡 / 命运长卷 / 风物影像 / 风物图鉴
type EndView = 'card' | 'recap' | 'gallery' | 'codexbook'

const ATMO_KEY = 'jiangzuo:atmo'
const DEFAULT_ACCENT = route[0].accent

function readAtmoPref(): boolean {
  try {
    const v = localStorage.getItem(ATMO_KEY)
    if (v === 'on') return true
    if (v === 'off') return false
  } catch { /* 无存储时走默认 */ }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// 已走到的章节 id：随存档/会话推出（用于水脉图盖印）
function visitedOf(story: Story | undefined, st: ReaderState | null): string[] {
  if (!story || !st) return []
  if (st.ended) return story.chapters.map((c) => c.id)
  return story.chapters.filter((_, i) => i < st.chapter || (i === st.chapter && st.beatId !== null)).map((c) => c.id)
}

// 仅开发期：?beat=ch01/b5&flags=复古,受托 直达某拍；?cover=ch01 直达章封；?end=e-trust 直达结局；?codex=yunjin / ?map=1 直接开抽屉/地图（用于截图自检）
function debugInit(): { session: Session; codex: string | null; map: boolean; poster: boolean } | null {
  if (!import.meta.env.DEV) return null
  const q = new URLSearchParams(window.location.search)
  const story = builtinStories[0]
  const beat = q.get('beat'), cover = q.get('cover'), end = q.get('end')
  if (!beat && !cover && !end) return null
  const flags = (q.get('flags') ?? '').split(',').filter(Boolean)
  const base = { ...startStory(story), flags, codex: (q.get('opened') ?? '').split(',').filter(Boolean) }
  let state: ReaderState = base
  if (cover) state = { ...base, chapter: Math.max(0, story.chapters.findIndex((c) => c.id === cover)), beatId: null }
  else if (beat) {
    const [cid, bid] = beat.split('/')
    state = { ...base, chapter: Math.max(0, story.chapters.findIndex((c) => c.id === cid)), beatId: bid }
  } else if (end) state = { ...base, chapter: story.chapters.length - 1, beatId: null, ended: { endingId: end } }
  return { session: { story, state }, codex: q.get('codex'), map: q.get('map') === '1', poster: q.get('poster') === '1' }
}

function Shell() {
  const { mode, toggle } = useLang()
  const [dbg] = useState(debugInit)
  const [session, setSession] = useState<Session | null>(dbg?.session ?? null)
  const [endView, setEndView] = useState<EndView>('card')
  const [reaction, setReaction] = useState<Reaction | null>(null)
  const [artOnly, setArtOnly] = useState(false)
  const [history, setHistory] = useState<ReaderState[]>([])
  const [showAbout, setShowAbout] = useState(false)
  const [codexId, setCodexId] = useState<string | null>(dbg?.codex ?? null)
  const [showMap, setShowMap] = useState(dbg?.map ?? false)
  const [atmoOn, setAtmoOn] = useState(readAtmoPref)

  const story = session?.story ?? builtinStories[0]
  const chapter = session && !session.state.ended ? session.story.chapters[session.state.chapter] : undefined
  const theme = chapter?.theme
  // 卷首与终卷也流淌同一首江南名曲：未进章节时沿用首章曲目
  const ambientFile = chapter?.sound ?? story.chapters[0]?.sound
  const { soundOn, toggleSound } = useAmbient(ambientFile)
  const modalOpen = codexId !== null || showMap

  // 音效预热 + 点击音效事件委托：按钮与显式标记的元素统一走这里；
  // 翻页类按钮标了 data-sfx="page"，由各自的回调触发翻书声，避免叠音
  useEffect(() => {
    preloadSfx()
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('button, [data-sfx="click"]') as HTMLElement | null
      if (!el || el.closest('[data-sfx="page"]')) return
      playClick()
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  // 章节主色写入根节点：@property 注册后 1.2s 平滑过渡；结局页沿用最后一章
  const lastTheme = session ? session.story.chapters[Math.min(session.state.chapter, session.story.chapters.length - 1)]?.theme : undefined
  const accent = (theme ?? lastTheme)?.accent ?? DEFAULT_ACCENT
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent)
  }, [accent])

  const update = (st: Story, state: ReaderState) => {
    saveProgress(state)
    setSession((prev) => {
      if (prev) setHistory((h) => [...h.slice(-199), prev.state])
      return { story: st, state }
    })
  }

  const goBack = () => {
    setHistory((h) => {
      if (!h.length) return h
      playPageTurn()
      const prev = h[h.length - 1]
      setReaction(null)
      setSession((s) => {
        if (!s) return s
        // 回退不丢已翻阅的风物笺
        const merged = { ...prev, codex: [...new Set([...prev.codex, ...s.state.codex])] }
        saveProgress(merged)
        return { story: s.story, state: merged }
      })
      return h.slice(0, -1)
    })
  }

  // 翻阅风物笺：不入回退栈，只记已读并存档
  const onCodex = useCallback((id: string) => {
    if (!story.codex.some((c) => c.id === id)) return
    playPageTurn() // 翻开一张风物笺
    setSession((s) => {
      if (!s) return s
      const next = openCodex(s.state, id)
      if (next !== s.state) saveProgress(next)
      return next === s.state ? s : { story: s.story, state: next }
    })
    setCodexId(id)
  }, [story])
  const closeCodex = useCallback(() => {
    setCodexId(null)
    ;(document.activeElement as HTMLElement | null)?.blur?.()
  }, [])
  const closeMap = useCallback(() => {
    setShowMap(false)
    ;(document.activeElement as HTMLElement | null)?.blur?.()
  }, [])

  const toggleAtmo = () => {
    setAtmoOn((v) => {
      try { localStorage.setItem(ATMO_KEY, v ? 'off' : 'on') } catch { /* 忽略 */ }
      return !v
    })
  }

  const saved = !session ? validProgress(story, loadProgress(story.id)) : null
  const visitedIds = visitedOf(story, session?.state ?? saved)
  const writtenIds = story.chapters.map((c) => c.id)

  let screen: React.ReactNode
  if (!session) {
    screen = showAbout ? (
      <About onBack={() => setShowAbout(false)} />
    ) : (
      <Home
        stories={builtinStories}
        onAbout={() => setShowAbout(true)}
        onStart={(s) => {
          playPageTurn()
          clearProgress(s.id)
          setHistory([])
          update(s, startStory(s))
        }}
        onContinue={(s) => {
          const st = validProgress(s, loadProgress(s.id))
          if (st) {
            playPageTurn()
            setHistory([])
            setSession({ story: s, state: st })
          }
        }}
      />
    )
  } else {
    const { story: sv, state } = session
    if (state.ended) {
      const ending = sv.endings.find((e) => e.id === state.ended!.endingId)!
      if (endView === 'recap') {
        screen = <Recap story={sv} log={state.log} ending={ending} onBack={() => setEndView('card')} />
      } else if (endView === 'gallery') {
        screen = <Gallery story={sv} onBack={() => setEndView('card')} />
      } else if (endView === 'codexbook') {
        screen = <CodexBook story={sv} opened={state.codex} onOpen={onCodex} onBack={() => setEndView('card')} />
      } else {
        screen = (
          <EndingCard
            story={sv}
            ending={ending}
            visitedChapters={visitedOf(sv, state)}
            openedCodexCount={state.codex.length}
            flags={state.flags}
            initialPosterOpen={dbg?.poster ?? false}
            onRestart={() => {
              const fresh = startStory(sv)
              setEndView('card')
              setHistory([])
              clearProgress(sv.id)
              saveProgress(fresh)
              setSession({ story: sv, state: fresh })
            }}
            onRecap={() => setEndView('recap')}
            onGallery={() => setEndView('gallery')}
            onCodexBook={() => setEndView('codexbook')}
          />
        )
      }
    } else if (state.beatId === null) {
      screen = (
        <ChapterCover
          story={sv}
          state={state}
          canGoBack={history.length > 0}
          paused={modalOpen}
          onEnter={() => {
            playPageTurn()
            update(sv, enterChapter(sv, state))
          }}
          onBack={goBack}
          onCodex={onCodex}
        />
      )
    } else {
      screen = (
        <Reader
          story={sv}
          state={state}
          reaction={reaction}
          artOnly={artOnly}
          canGoBack={history.length > 0}
          paused={modalOpen}
          onCodex={onCodex}
          onBack={goBack}
          onToggleArt={() => setArtOnly((v) => !v)}
          onChoose={(i) => {
            playClick()
            const beat = sv.chapters[state.chapter].beats.find((b) => b.id === state.beatId)
            const c = beat?.choices?.[i]
            const next = choose(sv, state, i)
            setReaction(next.beatId !== null && !next.ended && c?.reaction ? { choiceText: c.text, text: c.reaction } : null)
            update(sv, next)
          }}
          onAdvance={() => {
            playPageTurn()
            if (reaction) {
              setReaction(null)
              return
            }
            update(sv, advance(sv, state))
          }}
        />
      )
    }
  }

  const atmosphere = theme?.atmosphere ?? 'none'
  return (
    <>
      {screen}
      {atmoOn && !artOnly && !modalOpen ? <AtmosphereCanvas kind={atmosphere} /> : null}
      <button className="corner-btn lang-toggle" onClick={toggle} aria-label="简繁切换">{mode === 's' ? '繁' : '简'}</button>
      {ambientFile && (
        <button className={`corner-btn sound-toggle${soundOn ? '' : ' is-off'}`} onClick={toggleSound} aria-label="环境声开关">
          {soundOn ? '声' : '静'}
        </button>
      )}
      {atmosphere !== 'none' && (
        <button className={`corner-btn atmo-toggle${atmoOn ? '' : ' is-off'}`} onClick={toggleAtmo} aria-label="氛围开关">氛</button>
      )}
      <button className="corner-btn map-toggle" onClick={() => setShowMap(true)} aria-label="江苏水脉图">图</button>
      {codexId && story.codex.find((c) => c.id === codexId) && (
        <CodexDrawer entry={story.codex.find((c) => c.id === codexId)!} onClose={closeCodex} />
      )}
      {showMap && <MapModal writtenIds={writtenIds} visitedIds={visitedIds} onClose={closeMap} />}
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  )
}
