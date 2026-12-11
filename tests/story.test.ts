import { describe, expect, it } from 'vitest'
import { jiangsu } from '../src/stories/jiangsu'
import { resolveEnding } from '../src/engine/finale'
import { advance, choose, currentBeat, enterChapter, startStory } from '../src/engine/reader'
import type { ReaderState } from '../src/engine/types'

// 穷举（章, 拍, 已落下 flag 集合）状态空间：验证全书 12 章可完整通关，并统计真实通关路径能命中的结局。
function explore() {
  const endings = new Map<string, string[]>()
  const chapters = new Set<number>()
  const beats = new Set<string>()
  const seen = new Set<string>()
  const queue: ReaderState[] = [startStory(jiangsu)]
  while (queue.length) {
    const st = queue.shift()!
    if (st.ended) {
      const prev = endings.get(st.ended.endingId) ?? []
      endings.set(st.ended.endingId, [...prev, [...st.flags].sort().join('+') || '(无 flag)'])
      continue
    }
    const key = `${st.chapter}|${st.beatId}|${[...st.flags].sort().join(',')}`
    if (seen.has(key)) continue
    seen.add(key)
    if (st.beatId === null) {
      queue.push(enterChapter(jiangsu, st))
      continue
    }
    const beat = currentBeat(jiangsu, st)
    chapters.add(st.chapter)
    beats.add(`${jiangsu.chapters[st.chapter].id}/${beat.id}`)
    if (beat.choices) beat.choices.forEach((_, i) => queue.push(choose(jiangsu, st, i)))
    else queue.push(advance(jiangsu, st))
  }
  return { endings, chapters, beats, states: seen.size }
}

const r = explore()

describe('《江左补卷录》全书通关与五大结局', () => {
  it('十二章可从卷首一路通关到终章', () => {
    expect(jiangsu.chapters).toHaveLength(12)
    expect([...r.chapters].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    expect(jiangsu.chapters.map((c) => c.id)).toEqual(['ch01', 'ch02', 'ch03', 'ch04', 'ch05', 'ch06', 'ch07', 'ch08', 'ch09', 'ch10', 'ch11', 'ch12'])
  })

  it('resolveEnding 真实命中全部 5 个结局', () => {
    expect(resolveEnding(jiangsu, ['归托']).id).toBe('e-trust')
    expect(resolveEnding(jiangsu, ['复古', '终守']).id).toBe('e-gu')
    expect(resolveEnding(jiangsu, ['新意', '终新']).id).toBe('e-new')
    expect(resolveEnding(jiangsu, ['两可']).id).toBe('e-between')
    expect(resolveEnding(jiangsu, []).id).toBe('e-unfinished')
    expect(jiangsu.endings.map((e) => e.id)).toEqual(['e-trust', 'e-gu', 'e-new', 'e-between', 'e-unfinished'])
  })

  it('真实通关路径可命中四个条件结局（兜底结局需无 复古/新意，当前通关不可达）', () => {
    const hit = [...r.endings.keys()].sort()
    for (const id of ['e-trust', 'e-gu', 'e-new', 'e-between']) expect(hit).toContain(id)
    // 记录：第一章秦淮河的选择必落 复古 或 新意，终章 j9 因此永不落 j10c，
    // 兜底结局 e-unfinished 在真实通关中不可达（仅 resolveEnding 直接求值可命中）。
    expect(hit.includes('e-unfinished')).toBe(false)
  })

  it('风物笺 45 条且全部配图', () => {
    expect(jiangsu.codex).toHaveLength(45)
    expect(jiangsu.codex.every((c) => !!c.image)).toBe(true)
  })
})
