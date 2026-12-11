import { canal, lakes, mapExtraCities, MAP_BOUNDS, route, yangtze } from '../data/route'

// 「生成我的江苏游历图」：客户端 Canvas 高清分享海报（1200 × 2100，竖版收藏展签比例）
export interface PosterData {
  storyTitle: string
  tagline: string
  endingTitle: string
  endingEpilogue: string
  visitedChapters: string[]
  openedCodexCount: number
  totalCodexCount: number
  flags: string[]
  tr?: (s: string) => string
  dateLabel?: string
}

export const POSTER_WIDTH = 1200
export const POSTER_HEIGHT = 2100
export const TOTAL_CITIES = 13

const PAPER = '#f3eee2'
const INK = '#22201c'
const DIM = '#7a6f5f'
const SEAL_RED = '#a8322a'
const GOLD = '#b07a3a'
const WATER = '#2e5963'
const CANAL = '#7b5330'
const SERIF = "'Songti SC','STSong','Noto Serif SC','Source Han Serif SC',serif"

const MAP = { x: 80, y: 600, w: 1040, h: 860 }

type Ctx = CanvasRenderingContext2D
type Pt = [number, number]

// ───────── 纯工具函数（可单测） ─────────

// 已到访城市数：ch11 含连云港 + 宿迁两市，故十二章全通为 13 城
export function countVisitedCities(visitedChapters: string[]): number {
  const seen = new Set(visitedChapters)
  let n = 0
  for (const stop of route) {
    if (!seen.has(stop.chapterId)) continue
    n += 1 + mapExtraCities.filter((c) => c.chapterId === stop.chapterId).length
  }
  return n
}

const INTERNAL_FLAG = /^[A-Za-z0-9_:./-]+$/
const ELEGANT_WORD = /^[\u4e00-\u9fa5]{2,4}$/

// 补卷手记词条：去重、滤掉内部技术词，只留典雅的风物抉择词，最多 max 个
export function pickPosterTags(flags: string[], max = 6): string[] {
  const out: string[] = []
  const seen = new Set<string>()
  for (const raw of flags ?? []) {
    const f = (raw ?? '').trim()
    if (!f || seen.has(f)) continue
    if (INTERNAL_FLAG.test(f) || !ELEGANT_WORD.test(f)) continue
    seen.add(f)
    out.push(f)
    if (out.length >= max) break
  }
  return out
}

// ───────── 小工具 ─────────

function mulberry(seed: number): () => number {
  let s = seed | 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function todayLabel(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`
}

function roundRectPath(ctx: Ctx, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

// 带字距的整行文字（逐字排，兼容无 letterSpacing 的画布）
function spacedText(ctx: Ctx, text: string, x: number, y: number, spacing: number, align: 'left' | 'center' | 'right' = 'left'): number {
  const chars = [...text]
  const widths = chars.map((c) => ctx.measureText(c).width)
  const total = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1)
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x
  const prev = ctx.textAlign
  ctx.textAlign = 'left'
  chars.forEach((c, i) => {
    ctx.fillText(c, cx, y)
    cx += widths[i] + spacing
  })
  ctx.textAlign = prev
  return total
}

const NO_LINE_START = '，。、；：！？）」』》…—'

// 中文自动换行：标点不落行首；超出 maxLines 时末行截断加省略号，绝不裁字溢出
function wrapText(ctx: Ctx, text: string, maxWidth: number, maxLines: number): string[] {
  const chars = [...text]
  const lines: string[] = []
  let line = ''
  let i = 0
  while (i < chars.length) {
    const ch = chars[i]
    if (line && ctx.measureText(line + ch).width > maxWidth && !NO_LINE_START.includes(ch)) {
      lines.push(line)
      line = ''
      if (lines.length === maxLines) {
        let last = lines[maxLines - 1]
        while (last.length > 1 && ctx.measureText(last + '……').width > maxWidth) last = last.slice(0, -1)
        lines[maxLines - 1] = last + '……'
        return lines
      }
      continue
    }
    line += ch
    i++
  }
  if (line) lines.push(line)
  return lines.slice(0, maxLines)
}

// 补卷手记词条折行：以词条为单位按行拼接（line.join(' · ')），行首绝不出现中点，行尾不留悬空中点；
// 超出行数时末行直接截断为省略号
function layoutTagLines(ctx: Ctx, tags: string[], maxWidth: number, maxLines: number, spacing: number): string[] {
  const gap = ' · '
  const widthOf = (s: string): number => {
    const chars = [...s]
    let w = 0
    for (const c of chars) w += ctx.measureText(c).width
    return w + spacing * Math.max(0, chars.length - 1)
  }
  const lines: string[] = []
  let cur: string[] = []
  let truncated = false
  for (const tag of tags) {
    const next = cur.length ? [...cur, tag] : [tag]
    if (cur.length && widthOf(next.join(gap)) > maxWidth) {
      if (lines.length + 1 >= maxLines) {
        truncated = true
        break
      }
      lines.push(cur.join(gap))
      cur = [tag]
    } else {
      cur = next
    }
  }
  if (truncated) {
    let tail = cur
    while (tail.length > 1 && widthOf(tail.join(gap) + '……') > maxWidth) tail = tail.slice(0, -1)
    lines.push(tail.join(gap) + '……')
  } else if (cur.length) {
    lines.push(cur.join(gap))
  }
  return lines
}

// 尾声摘句：去行内风物笺标记，压平空白，按句号截断
function excerpt(text: string, max = 124): string {
  const flat = text.replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1').replace(/\s+/g, '')
  if (flat.length <= max) return flat
  let cut = max
  for (let i = max; i > max * 0.5; i--) {
    if ('。！？；'.includes(flat[i - 1])) {
      cut = i
      break
    }
  }
  return flat.slice(0, cut) + '……'
}

// 朱砂方印：红底白文 + 内框 + 残破边角；faded 时为淡墨留白印格
function drawSeal(ctx: Ctx, cx: number, cy: number, size: number, text: string, faded = false, tilt = 0): void {
  const chars = [...text].slice(0, 4)
  if (!chars.length) return
  const half = size / 2
  ctx.save()
  ctx.translate(cx, cy)
  if (tilt) ctx.rotate(tilt)
  if (faded) {
    ctx.strokeStyle = 'rgba(122, 111, 95, 0.5)'
    ctx.fillStyle = 'rgba(243, 238, 226, 0.55)'
    ctx.lineWidth = Math.max(1.5, size * 0.03)
    ctx.setLineDash([size * 0.1, size * 0.07])
    ctx.strokeRect(-half, -half, size, size)
    ctx.setLineDash([])
  } else {
    ctx.fillStyle = SEAL_RED
    roundRectPath(ctx, -half, -half, size, size, size * 0.06)
    ctx.fill()
    ctx.strokeStyle = 'rgba(243, 238, 226, 0.9)'
    ctx.lineWidth = Math.max(1, size * 0.028)
    const inset = size * 0.085
    ctx.strokeRect(-half + inset, -half + inset, size - inset * 2, size - inset * 2)
    // 残破：边角几处纸色缺口
    ctx.fillStyle = PAPER
    const rnd = mulberry(Math.round(size * 31 + chars.length))
    for (let i = 0; i < 6; i++) {
      const onTop = rnd() > 0.5
      const n = size * (0.03 + rnd() * 0.05)
      const px = -half + rnd() * size
      const py = onTop ? -half - n * 0.4 : half - n * 0.6
      ctx.fillRect(px, py, n, n)
    }
  }
  // 印文：自左而右、自上而下
  const n = chars.length
  const cells: { ch: string; x: number; y: number; s: number }[] =
    n === 1
      ? [{ ch: chars[0], x: 0, y: 0, s: size * 0.62 }]
      : n === 2
        ? chars.map((ch, i) => ({ ch, x: (i === 0 ? -1 : 1) * size * 0.2, y: 0, s: size * 0.4 }))
        : n === 3
          ? [
              { ch: chars[0], x: -size * 0.2, y: -size * 0.2, s: size * 0.34 },
              { ch: chars[1], x: size * 0.2, y: -size * 0.2, s: size * 0.34 },
              { ch: chars[2], x: 0, y: size * 0.22, s: size * 0.34 },
            ]
          : chars.map((ch, i) => ({ ch, x: (i % 2 === 0 ? -1 : 1) * size * 0.2, y: (i < 2 ? -1 : 1) * size * 0.2, s: size * 0.34 }))
  ctx.fillStyle = faded ? 'rgba(122, 111, 95, 0.72)' : PAPER
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const c of cells) {
    ctx.font = `700 ${Math.round(c.s)}px ${SERIF}`
    ctx.fillText(c.ch, c.x, c.y)
  }
  ctx.restore()
}

// ───────── 宣纸底与装裱框 ─────────

function drawPaper(ctx: Ctx): void {
  const g = ctx.createLinearGradient(0, 0, 0, POSTER_HEIGHT)
  g.addColorStop(0, '#f7f2e7')
  g.addColorStop(0.5, PAPER)
  g.addColorStop(1, '#ebe3d0')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, POSTER_WIDTH, POSTER_HEIGHT)

  // 宣纸暗丝纹：细碎纸筋
  const rnd = mulberry(20251211)
  ctx.save()
  ctx.lineCap = 'round'
  for (let i = 0; i < 560; i++) {
    const x = rnd() * POSTER_WIDTH
    const y = rnd() * POSTER_HEIGHT
    const len = 12 + rnd() * 46
    const ang = rnd() * Math.PI
    ctx.strokeStyle = rnd() > 0.45 ? `rgba(34, 32, 28, ${0.02 + rnd() * 0.035})` : `rgba(255, 252, 244, ${0.25 + rnd() * 0.3})`
    ctx.lineWidth = 0.6 + rnd() * 0.9
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len)
    ctx.stroke()
  }
  ctx.restore()
}

function drawFret(ctx: Ctx, x: number, y: number, sx: number, sy: number): void {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(sx, sy)
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 2
  ctx.lineJoin = 'miter'
  ctx.beginPath()
  ctx.moveTo(0, 62)
  ctx.lineTo(0, 0)
  ctx.lineTo(62, 0)
  ctx.moveTo(13, 49)
  ctx.lineTo(13, 13)
  ctx.lineTo(49, 13)
  ctx.moveTo(26, 36)
  ctx.lineTo(26, 26)
  ctx.lineTo(36, 26)
  ctx.stroke()
  ctx.restore()
}

function drawFrame(ctx: Ctx): void {
  ctx.save()
  ctx.strokeStyle = INK
  ctx.lineWidth = 3
  ctx.strokeRect(30, 30, POSTER_WIDTH - 60, POSTER_HEIGHT - 60)
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 1.5
  ctx.strokeRect(44, 44, POSTER_WIDTH - 88, POSTER_HEIGHT - 88)
  ctx.restore()
  const o = 54
  drawFret(ctx, o, o, 1, 1)
  drawFret(ctx, POSTER_WIDTH - o, o, -1, 1)
  drawFret(ctx, o, POSTER_HEIGHT - o, 1, -1)
  drawFret(ctx, POSTER_WIDTH - o, POSTER_HEIGHT - o, -1, -1)
}

// ───────── 题头、朱印与结局题签 ─────────

function drawHeader(ctx: Ctx, d: PosterData, t: (s: string) => string): void {
  ctx.save()
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'left'
  ctx.fillStyle = DIM
  ctx.font = `400 26px ${SERIF}`
  // 眉标：简雅存念语，与下方 tagline 副题绝不重复
  spacedText(ctx, t('江苏十三城风物游历存念'), 90, 122, 3)

  ctx.fillStyle = INK
  ctx.font = `700 96px ${SERIF}`
  spacedText(ctx, t(d.storyTitle), 88, 214, 14)

  ctx.fillStyle = DIM
  ctx.font = `400 30px ${SERIF}`
  // 副题：沿用故事 tagline（缺省时回落为风物短句），与眉标不重复
  spacedText(ctx, t(d.tagline || '十二处风物 · 一处一匠 · 沿江淮运河补一卷残画'), 90, 268, 3)

  // 朱砂方印
  drawSeal(ctx, 1040, 178, 150, '江左补卷', false, -0.04)

  // 淡金分隔线
  ctx.strokeStyle = 'rgba(176, 122, 58, 0.75)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(90, 304)
  ctx.lineTo(1110, 304)
  ctx.stroke()
  ctx.fillStyle = GOLD
  ctx.beginPath()
  ctx.moveTo(600, 296)
  ctx.lineTo(610, 304)
  ctx.lineTo(600, 312)
  ctx.lineTo(590, 304)
  ctx.closePath()
  ctx.fill()

  // 结局题签区
  ctx.fillStyle = SEAL_RED
  ctx.font = `700 40px ${SERIF}`
  spacedText(ctx, `${t('终章落款')} · ${t(d.endingTitle)}`, 90, 366, 4)

  ctx.fillStyle = INK
  ctx.font = `400 27px ${SERIF}`
  const lines = wrapText(ctx, excerpt(d.endingEpilogue), 1020, 4)
  lines.forEach((ln, i) => ctx.fillText(ln, 90, 420 + i * 44))
  ctx.restore()
}

// ───────── 水墨青绿《江苏水脉游历图》 ─────────

function proj(lon: number, lat: number): Pt {
  return [
    MAP.x + ((lon - MAP_BOUNDS.lonMin) / (MAP_BOUNDS.lonMax - MAP_BOUNDS.lonMin)) * MAP.w,
    MAP.y + ((MAP_BOUNDS.latMax - lat) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) * MAP.h,
  ]
}

function traceSmooth(ctx: Ctx, pts: Pt[]): void {
  if (pts.length < 2) return
  ctx.beginPath()
  ctx.moveTo(pts[0][0], pts[0][1])
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2
    const my = (pts[i][1] + pts[i + 1][1]) / 2
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my)
  }
  const last = pts[pts.length - 1]
  ctx.lineTo(last[0], last[1])
}

interface CityMark {
  city: string
  seal: string
  chapterId: string
  x: number
  y: number
  nx: number
  ny: number
  visited: boolean
}

// 密集处（镇江/扬州、苏州/无锡）微调印位，避免叠印
const NUDGE: Record<string, Pt> = {
  扬州: [-26, -22],
  镇江: [28, 24],
  苏州: [10, 10],
}

function cityMarks(visited: string[]): CityMark[] {
  const seen = new Set(visited)
  const marks: CityMark[] = []
  for (const stop of route) {
    const [x, y] = proj(stop.lon, stop.lat)
    const city = stop.city.split(' · ')[0]
    const n = NUDGE[city] ?? [0, 0]
    marks.push({ city, seal: stop.sealText, chapterId: stop.chapterId, x, y, nx: n[0], ny: n[1], visited: seen.has(stop.chapterId) })
    for (const extra of mapExtraCities.filter((c) => c.chapterId === stop.chapterId)) {
      const [ex, ey] = proj(extra.lon, extra.lat)
      marks.push({ city: extra.city, seal: extra.city, chapterId: extra.chapterId, x: ex, y: ey, nx: 0, ny: 0, visited: seen.has(extra.chapterId) })
    }
  }
  return marks
}

function drawMap(ctx: Ctx, d: PosterData, t: (s: string) => string): void {
  const marks = cityMarks(d.visitedChapters)
  ctx.save()
  // 图心底色与细框
  ctx.fillStyle = 'rgba(239, 232, 214, 0.72)'
  ctx.fillRect(MAP.x, MAP.y, MAP.w, MAP.h)
  ctx.strokeStyle = 'rgba(176, 122, 58, 0.6)'
  ctx.lineWidth = 1.2
  ctx.strokeRect(MAP.x, MAP.y, MAP.w, MAP.h)

  ctx.save()
  ctx.beginPath()
  ctx.rect(MAP.x, MAP.y, MAP.w, MAP.h)
  ctx.clip()

  // 湖泊：青绿浅晕
  for (const l of lakes) {
    const [cx, cy] = proj(l.lon, l.lat)
    const rx = l.rx * (MAP.w / 5.6)
    const ry = l.ry * (MAP.h / 4.5)
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(1, ry / rx)
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx)
    g.addColorStop(0, 'rgba(134, 170, 180, 0.62)')
    g.addColorStop(1, 'rgba(134, 170, 180, 0.14)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(0, 0, rx, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(93, 133, 144, 0.75)'
    ctx.lineWidth = 1.6
    ctx.stroke()
    ctx.restore()
  }

  // 长江：石青水脉
  const yang = yangtze.map(([lo, la]) => proj(lo, la))
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  traceSmooth(ctx, yang)
  ctx.strokeStyle = 'rgba(79, 122, 134, 0.34)'
  ctx.lineWidth = 18
  ctx.stroke()
  traceSmooth(ctx, yang)
  ctx.strokeStyle = WATER
  ctx.lineWidth = 4.5
  ctx.stroke()

  // 京杭大运河：赭金虚线
  const can = canal.map(([lo, la]) => proj(lo, la))
  traceSmooth(ctx, can)
  ctx.strokeStyle = 'rgba(155, 107, 58, 0.26)'
  ctx.lineWidth = 13
  ctx.stroke()
  traceSmooth(ctx, can)
  ctx.strokeStyle = CANAL
  ctx.lineWidth = 3.5
  ctx.setLineDash([15, 10])
  ctx.stroke()
  ctx.setLineDash([])

  // 已走过的路线轨迹
  const track = marks.filter((m) => m.visited)
  if (track.length >= 2) {
    const pts = track.map((m) => [m.x + m.nx, m.y + m.ny] as Pt)
    traceSmooth(ctx, pts)
    ctx.strokeStyle = 'rgba(168, 50, 42, 0.2)'
    ctx.lineWidth = 9
    ctx.stroke()
    traceSmooth(ctx, pts)
    ctx.strokeStyle = 'rgba(168, 50, 42, 0.78)'
    ctx.lineWidth = 3
    ctx.setLineDash([11, 9])
    ctx.stroke()
    ctx.setLineDash([])
  }

  // 水名注记
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  ctx.font = `400 24px ${SERIF}`
  ctx.fillStyle = 'rgba(46, 89, 99, 0.82)'
  const [yx, yy] = proj(118.9, 31.55)
  spacedText(ctx, t('长江'), yx - 6, yy, 6)
  // 京杭大运河：注记移至运河中段西侧空旷处，右对齐贴西岸，与盐城、洪泽湖、扬州/泰州印零重叠
  const [cx2, cy2] = proj(119.0, 32.92)
  spacedText(ctx, t('京杭大运河'), cx2, cy2, 5, 'right')
  const [hx, hy] = proj(121.3, 34.2)
  spacedText(ctx, t('黄海'), hx, hy, 8)
  ctx.fillStyle = 'rgba(46, 89, 99, 0.9)'
  ctx.font = `400 22px ${SERIF}`
  for (const l of lakes) {
    const [lx, ly] = proj(l.lon, l.lat)
    spacedText(ctx, t(l.name), lx, ly, 4, 'center')
  }
  ctx.restore()

  // 十三城：已到访盖朱砂方印 + 城名，未到访淡墨点
  for (const m of marks.filter((c) => !c.visited)) {
    ctx.fillStyle = 'rgba(179, 169, 148, 0.85)'
    ctx.beginPath()
    ctx.arc(m.x + m.nx, m.y + m.ny, 7, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(155, 145, 127, 0.95)'
    ctx.font = `400 24px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    spacedText(ctx, t(m.city), m.x + m.nx, m.y + m.ny + 30, 2, 'center')
  }
  for (const m of marks.filter((c) => c.visited)) {
    if (m.nx || m.ny) {
      ctx.strokeStyle = 'rgba(34, 32, 28, 0.35)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(m.x, m.y)
      ctx.lineTo(m.x + m.nx, m.y + m.ny)
      ctx.stroke()
    }
    drawSeal(ctx, m.x + m.nx, m.y + m.ny, 46, m.seal)
    ctx.fillStyle = INK
    ctx.font = `700 25px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    spacedText(ctx, t(m.city), m.x + m.nx, m.y + m.ny + 44, 2, 'center')
  }

  // 图名
  ctx.fillStyle = DIM
  ctx.font = `400 22px ${SERIF}`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  spacedText(ctx, t('江苏水脉游历图'), MAP.x + 18, MAP.y + 36, 4)
  ctx.restore()
}

// ───────── 数据栏、十二印格与落款 ─────────

function drawStats(ctx: Ctx, d: PosterData, t: (s: string) => string): void {
  const top = 1500
  ctx.save()
  ctx.strokeStyle = 'rgba(176, 122, 58, 0.6)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(80, top - 16)
  ctx.lineTo(1120, top - 16)
  ctx.moveTo(80, top + 124)
  ctx.lineTo(1120, top + 124)
  ctx.stroke()

  const colW = 1040 / 3
  const centers = [80 + colW * 0.5, 80 + colW * 1.5, 80 + colW * 2.5]
  ctx.strokeStyle = 'rgba(176, 122, 58, 0.35)'
  ctx.beginPath()
  ctx.moveTo(80 + colW, top + 4)
  ctx.lineTo(80 + colW, top + 104)
  ctx.moveTo(80 + colW * 2, top + 4)
  ctx.lineTo(80 + colW * 2, top + 104)
  ctx.stroke()

  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'center'
  ctx.fillStyle = DIM
  ctx.font = `400 24px ${SERIF}`
  const labels = [t('行经城池'), t('收录风物'), t('补卷手记')]
  labels.forEach((l, i) => spacedText(ctx, l, centers[i], top + 32, 6, 'center'))

  // 数值
  const drawNumber = (cx: number, value: string, unit: string) => {
    ctx.font = `700 62px ${SERIF}`
    const vw = ctx.measureText(value).width
    ctx.font = `400 30px ${SERIF}`
    const uw = ctx.measureText(unit).width
    const x0 = cx - (vw + 12 + uw) / 2
    ctx.textAlign = 'left'
    ctx.fillStyle = INK
    ctx.font = `700 62px ${SERIF}`
    ctx.fillText(value, x0, top + 100)
    ctx.fillStyle = DIM
    ctx.font = `400 30px ${SERIF}`
    ctx.fillText(unit, x0 + vw + 12, top + 100)
    ctx.textAlign = 'center'
  }
  drawNumber(centers[0], String(countVisitedCities(d.visitedChapters)), `/ ${TOTAL_CITIES}`)
  drawNumber(centers[1], String(d.openedCodexCount), `/ ${d.totalCodexCount}`)

  // 补卷手记：关键抉择词条
  const tags = pickPosterTags(d.flags)
  ctx.fillStyle = SEAL_RED
  ctx.font = `700 30px ${SERIF}`
  if (!tags.length) {
    spacedText(ctx, t('一卷未记'), centers[2], top + 94, 4, 'center')
  } else {
    const lines = layoutTagLines(ctx, tags, colW - 40, 2, 2)
    const startY = lines.length === 1 ? top + 94 : top + 74
    lines.forEach((ln, i) => spacedText(ctx, ln, centers[2], startY + i * 38, 2, 'center'))
  }
  ctx.restore()
}

function drawSealGrid(ctx: Ctx, d: PosterData, t: (s: string) => string): void {
  const top = 1662
  const cellW = 1040 / 6
  const rowH = 112
  const seen = new Set(d.visitedChapters)
  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  route.forEach((stop, i) => {
    const cx = 80 + cellW * (i % 6) + cellW / 2
    const cy = top + rowH * Math.floor(i / 6) + rowH / 2 - 12
    const on = seen.has(stop.chapterId)
    drawSeal(ctx, cx, cy, 70, stop.sealText, !on)
    ctx.fillStyle = on ? INK : 'rgba(155, 145, 127, 0.95)'
    ctx.font = `${on ? 700 : 400} 20px ${SERIF}`
    spacedText(ctx, t(stop.city.split(' · ')[0]), cx, cy + 52, 2, 'center')
  })
  ctx.restore()
}

function drawFooter(ctx: Ctx, d: PosterData, t: (s: string) => string): void {
  ctx.save()
  ctx.strokeStyle = 'rgba(176, 122, 58, 0.6)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(80, 1912)
  ctx.lineTo(1120, 1912)
  ctx.stroke()
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = INK
  ctx.font = `400 28px ${SERIF}`
  spacedText(ctx, `《${t(d.storyTitle)}》· ${t('江苏十三城互动风物长卷')}`, 600, 1962, 4, 'center')
  ctx.fillStyle = DIM
  ctx.font = `400 23px ${SERIF}`
  spacedText(ctx, `${t('生成于')} ${d.dateLabel ?? todayLabel()}`, 600, 2008, 3, 'center')
  // 落款下方一行细字：制作与开源致谢标识（居中，避开四角回纹与内框）
  ctx.fillStyle = 'rgba(122, 111, 95, 0.85)'
  ctx.font = `400 20px ${SERIF}`
  spacedText(ctx, t('MiniMax M4 纯代码生成渲染 · 架构致谢 rockbenben/shanhe-14'), 600, 2038, 1.5, 'center')
  ctx.restore()
}

// ───────── 对外 API ─────────

export function renderTravelPoster(canvas: HTMLCanvasElement, data: PosterData): void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  canvas.width = POSTER_WIDTH
  canvas.height = POSTER_HEIGHT
  const t = data.tr ?? ((s: string) => s)
  ctx.save()
  drawPaper(ctx)
  drawFrame(ctx)
  drawHeader(ctx, data, t)
  drawMap(ctx, data, t)
  drawStats(ctx, data, t)
  drawSealGrid(ctx, data, t)
  drawFooter(ctx, data, t)
  ctx.restore()
}

export function generateTravelPosterDataUrl(data: PosterData): string {
  const canvas = document.createElement('canvas')
  renderTravelPoster(canvas, data)
  return canvas.toDataURL('image/png')
}

export function downloadTravelPoster(data: PosterData, filename = '江左补卷录-江苏游历图.png'): void {
  const canvas = document.createElement('canvas')
  renderTravelPoster(canvas, data)
  const fallback = () => {
    const a = document.createElement('a')
    a.href = canvas.toDataURL('image/png')
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
  }
  if (typeof canvas.toBlob !== 'function') {
    fallback()
    return
  }
  canvas.toBlob((blob) => {
    if (!blob) {
      fallback()
      return
    }
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1500)
  }, 'image/png')
}
