// 从剧本导出待画清单：每个带 art 的拍 → slug + 叙事原文（用于核对 scripts/_art_jobs.json 是否覆盖全部 slug）
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { jiangsu } from '../src/stories/jiangsu'
import { stripInline } from '../src/stories/schema'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const jobsPath = join(ROOT, 'scripts', '_art_jobs.json')
const done = new Set<string>(fs.existsSync(jobsPath) ? (JSON.parse(fs.readFileSync(jobsPath, 'utf8')) as { slug: string }[]).map((j) => j.slug) : [])

const seen = new Map<string, { beats: string[]; zh: string }>()
for (const ch of jiangsu.chapters)
  for (const b of ch.beats) {
    if (!b.art) continue
    const e = seen.get(b.art) ?? { beats: [], zh: stripInline(b.narrative) }
    e.beats.push(`${ch.id}/${b.id}`)
    seen.set(b.art, e)
  }
for (const [slug, e] of seen) console.log(`${done.has(slug) ? 'DONE   ' : 'TODO   '}${slug}  ← ${e.beats.join(', ')}`)
const missing = [...seen.keys()].filter((s) => !done.has(s))
console.log(missing.length ? `\n${missing.length} 张待画` : '\n全部 slug 已有绘制记录')
