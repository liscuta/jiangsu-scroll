#!/usr/bin/env node
// 《江左补卷录》MiniMax M4 留痕独立验真脚本
// 用法：node scripts/verify-m4-evidence.mjs  （clone 仓库即可运行，无需原始日志、无需网络）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const G = '\u001b[32m', R = '\u001b[31m', D = '\u001b[2m', X = '\u001b[0m', B = '\u001b[1m';
const checks = [];
const ok = (name, pass, detail) => { checks.push({ name: name, pass: !!pass, detail: detail || '' }); };

const manifestPath = path.join(ROOT, 'docs/m4-evidence/audit-manifest.json');
if (!fs.existsSync(manifestPath)) {
  console.log(R + '✖ 缺少 docs/m4-evidence/audit-manifest.json，请先运行 node scripts/build-m4-evidence.mjs' + X);
  process.exit(1);
}
const m = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const runs = m.runs || [];
const S = m.summary;

ok('manifest 记录数与 totalRuns 一致', runs.length === S.totalRuns, runs.length + ' / ' + S.totalRuns);
const nonM4 = runs.filter((r) => r.modelId !== 'MiniMax-M4');
ok('全部记录 modelId === MiniMax-M4', nonM4.length === 0, nonM4.length ? nonM4.map((r) => r.task).join(',') : runs.length + ' 条全部通过');
const nonMini = runs.filter((r) => !String(r.providerId || '').startsWith('minimax'));
ok('全部记录 providerId === minimax', nonMini.length === 0, nonMini.length ? nonMini.map((r) => r.task).join(',') : 'ok');
const forb = runs.filter((r) => r.forbiddenToolCalls !== 0);
ok('生图 / 视频 / H3 模型调用 forbiddenToolCalls === 0', forb.length === 0 && S.forbiddenToolCalls === 0, forb.length ? forb.map((r) => r.task).join(',') : '0 次');
ok('汇总 models 仅为 [MiniMax-M4]', S.models.length === 1 && S.models[0] === 'MiniMax-M4', JSON.stringify(S.models));
ok('每条记录含 runId / sessionId / rawLogSha256', runs.every((r) => r.runId && r.sessionId && /^[0-9a-f]{64}$/.test(r.rawLogSha256 || '')), 'sha256 格式校验');
ok('时间戳为 2026-12-11 BJT 且升序', runs.every((r, i) => /2026-12-11 \d\d:\d\d:\d\d \+08:00/.test(r.startTimeBJT) && (i === 0 || runs[i - 1].startTimeBJT <= r.startTimeBJT)), '格式与排序');

const sceneDir = path.join(ROOT, 'scripts/art-renderer/scenes');
const artDir = path.join(ROOT, 'src/assets/art');
const scenes = fs.existsSync(sceneDir) ? fs.readdirSync(sceneDir).filter((f) => f.endsWith('.js') && f !== 'index.js').map((f) => f.replace(/\.js$/, '')).sort() : [];
const webps = fs.existsSync(artDir) ? fs.readdirSync(artDir).filter((f) => f.endsWith('.webp')).map((f) => f.replace(/\.webp$/, '')).sort() : [];
ok('场景源码 44 份', scenes.length === 44, String(scenes.length));
ok('成品 webp 44 张', webps.length === 44, String(webps.length));
const missing = scenes.filter((s) => !webps.includes(s));
const orphan = webps.filter((s) => !scenes.includes(s));
ok('场景 ↔ webp 一一对应（无缺失、无孤儿）', missing.length === 0 && orphan.length === 0, missing.length || orphan.length ? 'missing=' + missing.join(',') + ' orphan=' + orphan.join(',') : '44/44');

function webpSize(buf) {
  if (buf.length < 30 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const f = buf.toString('ascii', 12, 16);
  if (f === 'VP8 ') return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  if (f === 'VP8L') { const b = buf.readUInt32LE(21); return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 }; }
  if (f === 'VP8X') return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
  return null;
}
const badSize = [];
for (const s of webps) {
  const sz = webpSize(fs.readFileSync(path.join(artDir, s + '.webp')));
  if (!sz || sz.w !== 2880 || sz.h !== 1620) badSize.push(s + ':' + (sz ? sz.w + 'x' + sz.h : 'unparsed'));
}
ok('44 张成品均为 2880×1620（WebP 文件头实测）', badSize.length === 0, badSize.length ? badSize.join(',') : '44/44');

const BAD = [/https?:\/\//i, /\bfetch\s*\(/, /XMLHttpRequest/, /new\s+Image\s*\(/, /openai|dall[-_]?e|midjourney|stable[-_]?diffusion|flux\.ai|imagen|replicate|fal\.ai|kie\.ai|huggingface/i, /image[-_]?generation|video[-_]?creater|\bh3\b/i];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const srcFiles = walk(path.join(ROOT, 'scripts/art-renderer')).filter((f) => /\.(js|mjs|cjs|ts|html|json)$/.test(f));
const hits = [];
for (const f of srcFiles) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((l, i) => {
    // 本机回环服务地址（127.0.0.1 / localhost / 占位基址）不属于外部网络资源，先行剔除
    const clean = l.replace(/https?:\/\/(127\.0\.0\.1|localhost|0\.0\.0\.0|x)(:\d+)?/g, '');
    if (BAD.some((re) => re.test(clean))) hits.push(path.relative(ROOT, f) + ':' + (i + 1) + ' ' + l.trim().slice(0, 70));
  });
}
ok('art-renderer 源码零外部生图 API / 零网络图片 URL', hits.length === 0, hits.length ? hits.slice(0, 4).join(' | ') : srcFiles.length + ' 个源文件全部通过');
ok('art-renderer 使用 Canvas 2D 上下文绘制', srcFiles.some((f) => /getContext\(\s*['"]2d['"]\s*\)/.test(fs.readFileSync(f, 'utf8'))), 'getContext("2d")');

const raw = fs.readFileSync(manifestPath, 'utf8');
const leak = [/sk-[A-Za-z0-9_-]{6,}/, /\/Users\//, /Bearer\s+[A-Za-z0-9._-]{8,}/i].filter((re) => re.test(raw));
ok('manifest 不含 API Key / 本机私人路径', leak.length === 0, leak.length ? '发现 ' + leak.length + ' 处' : 'clean');

const pass = checks.filter((k) => k.pass).length;
console.log('');
console.log(B + '  《江左补卷录》MiniMax M4 留痕独立验真' + X);
console.log(D + '  ──────────────────────────────────────────────────────' + X);
for (const k of checks) {
  console.log((k.pass ? G + '  ✔ PASS ' : R + '  ✖ FAIL ') + X + k.name + (k.detail ? D + '  · ' + k.detail + X : ''));
}
console.log(D + '  ──────────────────────────────────────────────────────' + X);
console.log('  汇总：' + S.totalRuns + ' 次执行 · ' + S.models.join('/') + ' · 生图/视频模型 ' + S.forbiddenToolCalls + ' 次 · ' + S.totalDurationMin + ' 分钟 · ' +
  (S.totalInputTokens / 1e6).toFixed(2) + 'M in / ' + (S.totalOutputTokens / 1e6).toFixed(2) + 'M out / ' + (S.totalCacheReadTokens / 1e6).toFixed(2) + 'M cache');
console.log('  画作：' + S.artPairsMatched + '/' + S.artScenes + ' 场景 ↔ webp 一一对应 · 全部 2880×1620 · 纯 Canvas 2D');
console.log('');
if (pass === checks.length) {
  console.log(G + B + '  ✅ PASS  全部 ' + checks.length + ' 项核验通过 — MiniMax M4 纯代码开发与渲染留痕成立' + X);
  console.log('');
  process.exit(0);
}
console.log(R + B + '  ❌ FAIL  ' + (checks.length - pass) + '/' + checks.length + ' 项未通过' + X);
console.log('');
process.exit(1);
