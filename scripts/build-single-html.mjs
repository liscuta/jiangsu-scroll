#!/usr/bin/env node
// 单文件打包：vite 打成单个 IIFE + 全部素材以惰性 <script type="text/plain" data-asset> 内嵌。
// 临时压缩一律写到 os.tmpdir()，绝不改动项目内原素材。
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const tmpBuild = path.join(root, '.tmp-single-build')
const outDir = path.join(root, 'dist-single')
const outFile = path.join(outDir, 'jiangsu-scroll.html')
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'jz-single-'))
const CWEBP = process.env.CWEBP || '/opt/homebrew/bin/cwebp'
const FFMPEG = process.env.FFMPEG || '/opt/homebrew/bin/ffmpeg'

const mb = (n) => (n / 1024 / 1024).toFixed(2) + ' MB'
const b64 = (buf) => buf.toString('base64')
const run = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] })

const assets = []
const stats = { art: 0, covers: 0, sound: 0 }
let srcBytes = 0
let embBytes = 0

console.log('▶ 1/4 vite build（单 IIFE）…')
execFileSync('npx', ['vite', 'build', '--config', 'vite.single.config.ts'], { cwd: root, stdio: 'inherit' })
const js = fs.readFileSync(path.join(tmpBuild, 'bundle.js'), 'utf8')
const cssPath = path.join(tmpBuild, 'bundle.css')
const css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : ''

console.log('▶ 2/4 收集素材（临时副本压缩到 ' + tmpDir + '）…')
// 叙事插画：原样 2880×1620，不降质
const artDir = path.join(root, 'src/assets/art')
for (const f of fs.readdirSync(artDir).sort()) {
  if (!f.endsWith('.webp')) continue
  const buf = fs.readFileSync(path.join(artDir, f))
  srcBytes += buf.length
  embBytes += buf.length
  assets.push({ key: 'art/' + f.replace(/\.webp$/, ''), mime: 'image/webp', data: b64(buf) })
  stats.art++
}
// 封面与风物笺配图：jpg 转高锐度 webp，key 保留原文件名
const covDir = path.join(root, 'public/covers')
for (const f of fs.readdirSync(covDir).sort()) {
  const ext = path.extname(f).toLowerCase()
  if (f === 'CREDITS.md' || f.startsWith('.') || !['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue
  const src = path.join(covDir, f)
  srcBytes += fs.statSync(src).size
  let buf
  if (ext === '.webp') buf = fs.readFileSync(src)
  else {
    const out = path.join(tmpDir, f.replace(/\.[^.]+$/, '.webp'))
    run(CWEBP, ['-q', '85', '-sharp_yuv', '-o', out, src])
    buf = fs.readFileSync(out)
  }
  embBytes += buf.length
  assets.push({ key: 'covers/' + f, mime: 'image/webp', data: b64(buf) })
  stats.covers++
}
// 音频：SFX 原样，BGM 转 96kbps 立体声
const sndDir = path.join(root, 'public/sound')
for (const f of fs.readdirSync(sndDir).sort()) {
  if (!f.endsWith('.mp3')) continue
  const src = path.join(sndDir, f)
  srcBytes += fs.statSync(src).size
  let buf
  if (f.startsWith('sfx-')) buf = fs.readFileSync(src)
  else {
    const out = path.join(tmpDir, f)
    run(FFMPEG, ['-y', '-loglevel', 'error', '-i', src, '-c:a', 'libmp3lame', '-b:a', '96k', '-ar', '44100', '-ac', '2', out])
    buf = fs.readFileSync(out)
  }
  embBytes += buf.length
  assets.push({ key: 'sound/' + f, mime: 'audio/mpeg', data: b64(buf) })
  stats.sound++
}

console.log('▶ 3/4 组装单文件 HTML…')
const favicon = 'data:image/svg+xml;base64,' + b64(fs.readFileSync(path.join(root, 'public/favicon.svg')))
const tags = assets.map((a) => '<script type="text/plain" data-asset="' + a.key + '" data-mime="' + a.mime + '">' + a.data + '</script>').join('\n')
const safeJs = js.replace(/<\/script/gi, '<\\/script')
const html = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>江左补卷录</title>
    <meta name="description" content="故事是虚构的，风物是真的。一卷残画，沿长江与京杭大运河走遍江苏：云锦、城墙、灯彩、金箔……每一处风物都附出处。" />
    <link rel="icon" type="image/svg+xml" href="${favicon}" />
    <style>${css}</style>
  </head>
  <body>
    <div id="root"></div>
${tags}
    <script>${safeJs}</script>
  </body>
</html>
`
fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(outFile, html)

console.log('▶ 4/4 清理临时产物…')
fs.rmSync(tmpDir, { recursive: true, force: true })
fs.rmSync(tmpBuild, { recursive: true, force: true })

const size = fs.statSync(outFile).size
console.log('──────────────────────────────')
console.log('✔ ' + path.relative(root, outFile))
console.log('  文件大小 : ' + mb(size))
console.log('  内嵌素材 : ' + assets.length + '（art ' + stats.art + ' / covers ' + stats.covers + ' / sound ' + stats.sound + '）')
console.log('  原始素材 : ' + mb(srcBytes) + ' → 内嵌后 ' + mb(embBytes))
console.log('  JS ' + mb(Buffer.byteLength(js)) + ' / CSS ' + mb(Buffer.byteLength(css)))
if (js.includes('<!--')) console.log('  ⚠ bundle.js 含 <!-- ，已检查')
