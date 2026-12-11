import { describe, expect, it, vi } from 'vitest'
import { countVisitedCities, pickPosterTags, renderTravelPoster, POSTER_HEIGHT, POSTER_WIDTH, type PosterData } from '../src/ui/PosterGenerator'

const ALL = ['ch01', 'ch02', 'ch03', 'ch04', 'ch05', 'ch06', 'ch07', 'ch08', 'ch09', 'ch10', 'ch11', 'ch12']

describe('countVisitedCities', () => {
  it('空数组为 0', () => {
    expect(countVisitedCities([])).toBe(0)
  })
  it('ch01..ch10 为 10 城', () => {
    expect(countVisitedCities(ALL.slice(0, 10))).toBe(10)
  })
  it('ch11 含连云港与宿迁两市', () => {
    expect(countVisitedCities(['ch11'])).toBe(2)
  })
  it('十二章全通为 13 城', () => {
    expect(countVisitedCities(ALL)).toBe(13)
  })
  it('未知章节 id 不计入', () => {
    expect(countVisitedCities(['ch99', 'ch01'])).toBe(1)
  })
})

describe('pickPosterTags', () => {
  it('去重并保留原序', () => {
    expect(pickPosterTags(['复古', '隐针', '复古', '云山'])).toEqual(['复古', '隐针', '云山'])
  })
  it('截断到上限（默认 6）', () => {
    expect(pickPosterTags(['复古', '隐针', '云山', '素漆', '没骨', '守代', '日用', '古闸'])).toHaveLength(6)
    expect(pickPosterTags(['复古', '隐针', '云山'], 2)).toEqual(['复古', '隐针'])
  })
  it('滤掉内部技术词与空值', () => {
    expect(pickPosterTags(['ch01', 'flag:debug', '_x', '', '  ', '素漆'])).toEqual(['素漆'])
  })
})

// 轻量 2D context mock：任何方法调用都被记录，不抛错
function mockCanvas() {
  const calls: string[] = []
  const texts: string[] = []
  const gradient = { addColorStop: () => {} }
  const ctx = new Proxy({} as Record<string, unknown>, {
    get(_t, prop) {
      if (prop === 'measureText') return (s: string) => ({ width: [...String(s)].length * 20 })
      if (prop === 'createLinearGradient' || prop === 'createRadialGradient') {
        return () => {
          calls.push(String(prop))
          return gradient
        }
      }
      if (prop === 'fillText' || prop === 'strokeText') {
        return (s: string) => {
          calls.push(String(prop))
          texts.push(String(s))
        }
      }
      return (...args: unknown[]) => {
        calls.push(String(prop))
        return args.length ? undefined : undefined
      }
    },
    set() {
      return true
    },
  })
  const canvas = {
    width: 0,
    height: 0,
    getContext: () => ctx,
  } as unknown as HTMLCanvasElement
  return { canvas, calls, texts }
}

const base: PosterData = {
  storyTitle: '江左补卷录',
  tagline: '以江苏十三城风物为经纬的互动叙事',
  endingTitle: '补卷人',
  endingEpilogue: '你把十二处风物一一补全。[[yunjin|云锦]]的光还在，运河的水也还在。你合上卷，卷里的人还在等你。',
  visitedChapters: ALL,
  openedCodexCount: 9,
  totalCodexCount: 12,
  flags: ['复古', '隐针', '云山', '素漆', '没骨', '守代', '日用'],
  dateLabel: '2026.12.11',
}

describe('renderTravelPoster', () => {
  it('零异常渲染并调用关键绘制 API', () => {
    const { canvas, calls, texts } = mockCanvas()
    expect(() => renderTravelPoster(canvas, base)).not.toThrow()
    expect(canvas.width).toBe(POSTER_WIDTH)
    expect(canvas.height).toBe(POSTER_HEIGHT)
    for (const api of ['fillRect', 'strokeRect', 'beginPath', 'stroke', 'fill', 'createLinearGradient', 'createRadialGradient', 'setLineDash', 'save', 'restore']) {
      expect(calls).toContain(api)
    }
    expect(calls.filter((c) => c === 'fillText').length).toBeGreaterThan(40)
  })

  it('绘出题头、印章、水脉、日期与十三城', () => {
    const { canvas, texts } = mockCanvas()
    renderTravelPoster(canvas, base)
    const joined = texts.join('|')
    expect(joined).toContain('江|左|补|卷|录')
    expect(texts.filter((s) => s === '金').length).toBe(2) // 地图朱印 + 印格各一枚
    expect(joined).toContain('金|陵') // 已到访城市朱印印文
    expect(joined).toContain('彭|城')
    expect(joined).toContain('长|江')
    expect(joined).toContain('京|杭|大|运|河')
    expect(joined).toContain('太|湖')
    expect(joined).toContain('黄|海')
    expect(joined).toContain('宿|迁') // 第十一章的补充城市
    expect(joined).toContain('2|0|2|6|.|1|2|.|1|1') // dateLabel
    expect(joined).toContain('生|成|于')
  })

  it('未到访城市不盖朱印（仅淡墨点与印格）', () => {
    const { canvas, texts } = mockCanvas()
    renderTravelPoster(canvas, { ...base, visitedChapters: [] })
    expect(texts.filter((s) => s === '金').length).toBe(1) // 仅印格留白，地图上不盖朱印
    expect(texts.join('|')).toContain('南|京')
  })

  it('tr 回调用于繁简转换', () => {
    const tr = vi.fn((s: string) => (s === '长江' ? '長江' : s))
    const { canvas, texts } = mockCanvas()
    renderTravelPoster(canvas, { ...base, tr })
    expect(tr).toHaveBeenCalled()
    expect(texts).toContain('長')
    expect(texts.join('|')).toContain('長|江')
  })

  it('尾声过长时截断不溢出', () => {
    const { canvas, calls } = mockCanvas()
    const long = '这是一段很长的尾声。'.repeat(40)
    expect(() => renderTravelPoster(canvas, { ...base, endingEpilogue: long })).not.toThrow()
    expect(calls.length).toBeGreaterThan(100)
  })
})
