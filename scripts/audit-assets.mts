// 素材审计：beat/章封/风物笺引用的文件是否都在；public 下每个文件是否都在 CREDITS.md 登记。有缺失即非 0 退出。
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { jiangsu } from '../src/stories/jiangsu'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const ART = join(ROOT, 'src', 'assets', 'art')
const COVERS = join(ROOT, 'public', 'covers')
const SOUND = join(ROOT, 'public', 'sound')
const problems: string[] = []
const has = (p: string) => fs.existsSync(p)

const artExists = (slug: string) => ['webp', 'png', 'jpg'].some((e) => has(join(ART, `${slug}.${e}`)))

for (const ch of jiangsu.chapters) {
  if (ch.art && !has(join(COVERS, ch.art))) problems.push(`MISSING chapter.art ${ch.id}: ${ch.art}`)
  if (ch.sound && !has(join(SOUND, ch.sound))) problems.push(`MISSING chapter.sound ${ch.id}: ${ch.sound}`)
  for (const ex of ch.artExtra ?? []) if (!has(join(COVERS, ex.file))) problems.push(`MISSING artExtra ${ch.id}: ${ex.file}`)
  for (const b of ch.beats) {
    if (!b.art && !b.photo) problems.push(`NO-ART ${ch.id}/${b.id}`)
    if (b.art && !artExists(b.art)) problems.push(`MISSING beat.art ${ch.id}/${b.id}: ${b.art}`)
    if (b.photo && !has(join(COVERS, b.photo.file))) problems.push(`MISSING beat.photo ${ch.id}/${b.id}: ${b.photo.file}`)
  }
}
for (const e of jiangsu.endings) if (e.photo && !has(join(COVERS, e.photo.file))) problems.push(`MISSING ending.photo ${e.id}: ${e.photo.file}`)
for (const c of jiangsu.codex) {
  if (c.image && !has(join(COVERS, c.image.file))) problems.push(`MISSING codex.image ${c.id}: ${c.image.file}`)
  if (c.audioClip && !has(join(SOUND, c.audioClip.file))) problems.push(`MISSING codex.audio ${c.id}: ${c.audioClip.file}`)
}

// public 下所有素材文件都须在 CREDITS.md 提到（文件名逐个出现）
const credits = has(join(COVERS, 'CREDITS.md')) ? fs.readFileSync(join(COVERS, 'CREDITS.md'), 'utf8') : ''
if (!credits) problems.push('MISSING public/covers/CREDITS.md')
for (const dir of [COVERS, SOUND]) {
  for (const f of fs.readdirSync(dir)) {
    if (f === 'CREDITS.md' || f.startsWith('.')) continue
    if (!credits.includes(f)) problems.push(`UNCREDITED ${dir.replace(ROOT + '/', '')}/${f}`)
  }
}
// 反向：CREDITS 里提到的 cx-/ch 文件必须真实存在
for (const m of credits.matchAll(/`((?:ch|cx-)[\w-]+\.(?:jpg|webp|mp3))`/g)) {
  if (!has(join(COVERS, m[1])) && !has(join(SOUND, m[1]))) problems.push(`CREDITS 提到但文件不存在: ${m[1]}`)
}

if (problems.length) {
  console.error(problems.join('\n'))
  console.error(`\naudit FAILED: ${problems.length} 个问题`)
  process.exit(1)
}
console.log(`audit OK · 章 ${jiangsu.chapters.length} · 拍 ${jiangsu.chapters.reduce((n, c) => n + c.beats.length, 0)} · 风物笺 ${jiangsu.codex.length}`)
