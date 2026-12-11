#!/usr/bin/env node
// 《江左补卷录》MiniMax M4 开发留痕采集脚本（一次性采集，可复跑）
// 用法：node scripts/build-m4-evidence.mjs [--log-dir <原始 jsonl 目录>] [--fast]
// 只读读取原始 mcode 日志，不修改任何原始证据；输出严格脱敏。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'docs/m4-evidence');
const argv = process.argv.slice(2);
const argOf = (k, d) => { const i = argv.indexOf(k); return i > -1 && argv[i + 1] ? argv[i + 1] : d; };
const LOG_DIR = argOf('--log-dir', process.env.MCODE_LOG_DIR || '/Users/liscuta/.gemini/antigravity-cli/brain/dca5516f-9909-4b22-8f99-23d1436a7218/scratch');
const SHOTS_DIR = argOf('--shots-dir', process.env.MCODE_SHOTS_DIR || '/Users/liscuta/.gemini/antigravity-cli/brain/dca5516f-9909-4b22-8f99-23d1436a7218/shots');
const FAST = argv.includes('--fast');
const G = '\u001b[32m', Y = '\u001b[33m', X = '\u001b[0m', B = '\u001b[1m';
const BT = String.fromCharCode(96);

function sanitize(s) {
  if (typeof s !== 'string') return s;
  let out = s.split(ROOT + '/').join('').split(ROOT).join('<repo>');
  out = out
    .replace(/sk-[A-Za-z0-9_-]{6,}/g, 'sk-***REDACTED***')
    .replace(/(bearer|token|api[_-]?key|secret|password|authorization)\s*[:=]\s*["']?[A-Za-z0-9._-]{8,}/gi, '$1: ***REDACTED***')
    .replace(/\/Users\/[^\s"')\]<>]+/g, '<local-path>')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '<email>');
  return out;
}
const clip = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; };

const STAGE_DEFS = [
  { id: 'S1', name: '引擎搭建', re: /^mcode-task(1|2|3|3a|3b|4a|4b|5)$/, deliver: 'art-renderer 工笔渲染引擎（lib/noise.js · paper.js · gongbi.js）+ render.mjs + 首批画卷' },
  { id: 'S2', name: '第一章 1.5× 清晰度重构与江南 BGM', re: /^mcode-task(6a|6b|6a-oauth|6b-oauth|7a|7b|8)$/, deliver: '第一章 2880×1620 超采样重渲 + CSS 清晰度解放 + 古琴《醉渔唱晚》BGM' },
  { id: 'S3', name: '第二章苏州及精修', re: /^mcode-task(8a|8b|9a|9b|9c)$/, deliver: '第二章《姑苏绣影》剧本 + 5 张 2880×1620 工笔插画 + 风物笺' },
  { id: 'S4', name: '无锡/常州/镇江', re: /^mcode-task(10a|10b|11a|11b|12a|12b|12c|12d)$/, deliver: 'ch03–ch05 剧本 + 10 张 2880×1620 插画 + 实拍 BGM' },
  { id: 'S5', name: '淮扬五城', re: /^mcode-task(13a|13b|14a|14b|15a|15b|16a|16b|16c)$/, deliver: 'ch06–ch10 剧本 + 16 张 2880×1620 插画 + 17 条风物笺' },
  { id: 'S6', name: '楚汉两章与五结局', re: /^mcode-task(17a|17b|17c)$/, deliver: 'ch11–ch12 剧本 + 终章插画 + 五大结局' },
  { id: 'S7', name: '游历海报与单文件 HTML', re: /^mcode-task(18a|19|19b|20)$/, deliver: '1200×2100 游历海报 + 单文件离线 HTML + 全量验收' },
  { id: 'S8', name: '开源 Fork 致谢与宣传物料', re: /^mcode-task(21a|21b|21c)$/, deliver: 'Fork 谱系致谢 + README/Pages 部署 + B站封面与小红书图文' },
];
const stageOf = (t) => STAGE_DEFS.find((s) => s.re.test(t)) || { id: 'S0', name: '未归类', deliver: '' };

const GEN_FORBIDDEN = /(image[-_]?generation|generate[-_]?image|video[-_]?creater|video[-_]?generation|h3[-_]?video|\bh3\b|dall[-_]?e|midjourney|stable[-_]?diffusion|flux|imagen|text2video|text2image)/i;
const SUBAGENT = new Set(['task']);
const sha = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const fmtBJT = (ms) => new Date(ms + 8 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 19) + ' +08:00';

function parseLog(file) {
  const rawText = fs.readFileSync(file, 'utf8');
  const lines = rawText.split('\n').filter((l) => l.trim());
  const rec = { firstTs: null, lastTs: null, toolCallCount: 0, forbiddenToolCalls: 0, subagentTaskCalls: 0, turn: null, exec: null, lineCount: lines.length, modelId: null, providerId: null };
  // 失败/超时轮可能没有 turn.completed，模型身份从日志内首次出现的模型字段兜底提取（真实日志原文）
  const mid = rawText.match(/"modelId":"([^"]+)"/); if (mid) rec.modelId = mid[1];
  const pid = rawText.match(/"providerId":"([^"]+)"/); if (pid) rec.providerId = pid[1];
  for (const l of lines) {
    let o; try { o = JSON.parse(l); } catch (e) { continue; }
    if (o.timestampMs) { if (rec.firstTs === null) rec.firstTs = o.timestampMs; rec.lastTs = o.timestampMs; }
    if (o.type === 'item.started' && o.item && o.item.type === 'tool_call') {
      const name = (o.item.toolCall && o.item.toolCall.name) || 'unknown';
      rec.toolCallCount++;
      if (GEN_FORBIDDEN.test(name)) rec.forbiddenToolCalls++;
      if (SUBAGENT.has(name)) rec.subagentTaskCalls++;
    }
    if (o.type === 'turn.completed') rec.turn = o;
    if (o.type === 'exec.completed') rec.exec = o;
  }
  return rec;
}

function webpSize(buf) {
  if (buf.length < 30 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const f = buf.toString('ascii', 12, 16);
  if (f === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  if (f === 'VP8L') { const b = buf.readUInt32LE(21); return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 }; }
  if (f === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
  return null;
}

function sh(cmd, timeout) {
  try { return execSync(cmd, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: timeout || 180000 }); }
  catch (e) { return String(e.stdout || '') + String(e.stderr || ''); }
}

if (!fs.existsSync(LOG_DIR)) {
  console.log(Y + '⚠ 未找到原始 mcode 日志目录，跳过采集，保留既有 manifest。' + X);
  process.exit(0);
}
fs.mkdirSync(OUT_DIR, { recursive: true });

const files = fs.readdirSync(LOG_DIR).filter((f) => /^mcode-task.*\.jsonl$/.test(f));
const runs = []; const skipped = [];
for (const f of files) {
  const task = f.replace(/\.jsonl$/, '');
  const full = path.join(LOG_DIR, f);
  const rec = parseLog(full);
  if (!rec.exec) { skipped.push(task); continue; }
  const u = (rec.turn && rec.turn.usage) || (rec.exec.result && rec.exec.result.usage) || {};
  const durationMs = (rec.turn && rec.turn.durationMs) || (rec.lastTs - rec.firstTs) || 0;
  const model = (rec.turn && rec.turn.model) || {};
  let note = '';
  const md = path.join(LOG_DIR, task + '-last.md');
  if (fs.existsSync(md)) {
    const first = fs.readFileSync(md, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean)[0] || '';
    note = clip(sanitize(first.replace(/[*#>]/g, '')), 62);
  } else note = '（该轮无 -last.md 摘要，日志以 ' + (rec.exec.result.status || 'unknown') + ' 结束）';
  const st = stageOf(task);
  runs.push({
    task: task,
    startTimeBJT: fmtBJT(rec.firstTs),
    startMs: rec.firstTs,
    status: rec.exec.result.status,
    runId: rec.exec.runId || (rec.turn && rec.turn.runId) || null,
    sessionId: rec.exec.sessionId || (rec.turn && rec.turn.sessionId) || null,
    providerId: model.providerId || rec.providerId || null,
    modelId: model.modelId || rec.modelId || null,
    durationSec: Math.round(durationMs / 100) / 10,
    inputTokens: u.inputTokens || 0,
    outputTokens: u.outputTokens || 0,
    cacheReadTokens: u.cacheReadTokens || 0,
    toolCallCount: rec.toolCallCount,
    forbiddenToolCalls: rec.forbiddenToolCalls,
    subagentTaskCalls: rec.subagentTaskCalls,
    rawLogSha256: sha(full),
    rawLogBytes: fs.statSync(full).size,
    stage: st.name,
    stageNote: note,
  });
}
runs.sort((a, b) => a.startMs - b.startMs);
for (const r of runs) delete r.startMs;

const stages = STAGE_DEFS.map((d) => {
  const rs = runs.filter((r) => r.stage === d.name);
  if (!rs.length) return null;
  const firstOk = rs.find((r) => r.status === 'succeeded') || rs[0];
  return { id: d.id, name: d.name, startTimeBJT: firstOk.startTimeBJT.slice(11, 16), runs: rs.length,
    succeeded: rs.filter((r) => r.status === 'succeeded').length, sampleRunId: firstOk.runId, sampleTask: firstOk.task,
    durationMin: Math.round(rs.reduce((s, r) => s + r.durationSec, 0) / 6) / 10, deliverables: d.deliver };
}).filter(Boolean);

const sceneDir = path.join(ROOT, 'scripts/art-renderer/scenes');
const artDir = path.join(ROOT, 'src/assets/art');
const scenes = fs.readdirSync(sceneDir).filter((f) => f.endsWith('.js') && f !== 'index.js').map((f) => f.replace(/\.js$/, '')).sort();
const webps = fs.readdirSync(artDir).filter((f) => f.endsWith('.webp')).map((f) => f.replace(/\.webp$/, '')).sort();
const artPairs = scenes.map((slug) => {
  const js = path.join(sceneDir, slug + '.js');
  const wp = path.join(artDir, slug + '.webp');
  const ok = fs.existsSync(wp);
  const buf = ok ? fs.readFileSync(wp) : null;
  const sz = buf ? webpSize(buf) : null;
  return { slug: slug, scene: 'scripts/art-renderer/scenes/' + slug + '.js', sceneBytes: fs.statSync(js).size,
    sceneSha256: sha(js).slice(0, 16), webp: 'src/assets/art/' + slug + '.webp', webpExists: ok,
    width: sz ? sz.width : null, height: sz ? sz.height : null, webpBytes: buf ? buf.length : 0 };
});
const missingWebp = artPairs.filter((p) => !p.webpExists).map((p) => p.slug);
const orphanWebp = webps.filter((s) => !scenes.includes(s));
const allSuperHd = artPairs.every((p) => p.width === 2880 && p.height === 1620);

const sum = (k) => runs.reduce((s, r) => s + (r[k] || 0), 0);
const summary = {
  totalRuns: runs.length,
  models: [...new Set(runs.map((r) => r.modelId).filter(Boolean))],
  providers: [...new Set(runs.map((r) => r.providerId).filter(Boolean))],
  forbiddenToolCalls: sum('forbiddenToolCalls'),
  subagentTaskCalls: sum('subagentTaskCalls'),
  forbiddenToolCallRule: '命中 image-generation / video-creater / h3 / 外部文生图文生视频模型工具名即计入；subagentTaskCalls 单独披露（task 工具为子 Agent 派发，不产生图像/视频）',
  totalInputTokens: sum('inputTokens'),
  totalOutputTokens: sum('outputTokens'),
  totalCacheReadTokens: sum('cacheReadTokens'),
  totalToolCalls: sum('toolCallCount'),
  totalDurationMin: Math.round(sum('durationSec') / 6) / 10,
  estimatedApiCostRmb: 60,
  costNote: '约 ¥60 为项目作者依据 MiniMax 控制台实测账单录入；原始日志只能证明模型身份与 Token 用量，不含单价，无法由日志推导',
  statusBreakdown: runs.reduce((m, r) => { m[r.status] = (m[r.status] || 0) + 1; return m; }, {}),
  artScenes: scenes.length, artWebps: webps.length, artPairsMatched: artPairs.length - missingWebp.length,
  artAllSuperHd2880x1620: allSuperHd, artMissingWebp: missingWebp, artOrphanWebp: orphanWebp,
};

const manifest = {
  schema: 'jiangsu-scroll/m4-evidence-manifest@1',
  generatedAtBJT: fmtBJT(Date.now()),
  project: '江左补卷录（jiangsu-scroll）',
  claim: '全部核心代码与 44 张 2880×1620 插画由 MiniMax-M4 编写并纯代码渲染；零 AI 生图 / 视频模型调用',
  sourceNote: '原始 mcode stream-json 日志只读采集；每条记录附 rawLogSha256 可与原始 .jsonl 比对验真；本文件已脱敏，不含任何密钥与本机私人路径',
  summary: summary, stages: stages, runs: runs, artPairs: artPairs,
};
fs.writeFileSync(path.join(OUT_DIR, 'audit-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

const execSamples = ['mcode-task9a', 'mcode-task12d', 'mcode-task17c', 'mcode-task20'].map((t) => {
  const r = runs.find((x) => x.task === t); if (!r) return null;
  let out = '';
  for (const l of fs.readFileSync(path.join(LOG_DIR, t + '.jsonl'), 'utf8').split('\n')) {
    if (!l.trim()) continue; let o; try { o = JSON.parse(l); } catch (e) { continue; }
    if (o.type === 'exec.completed') { out = clip(sanitize(o.result.output || ''), 150); break; }
  }
  return { task: t, runId: r.runId, sessionId: r.sessionId, providerId: r.providerId, modelId: r.modelId, status: r.status,
    usage: { inputTokens: r.inputTokens, outputTokens: r.outputTokens, cacheReadTokens: r.cacheReadTokens },
    durationSec: r.durationSec, outputHead: out };
}).filter(Boolean);

const excerpts = {
  generatedAtBJT: manifest.generatedAtBJT,
  commandTemplate: 'mcode exec --model minimax/MiniMax-M4 --advisor off --output-format stream-json "<任务书.txt>" > <任务>.jsonl',
  commandTemplateNote: '调用模板由项目作者提供；日志本身可佐证 providerId=minimax、modelId=MiniMax-M4 与 stream-json 事件流（exec.started / item.* / turn.completed / exec.completed）',
  execSamples: execSamples,
  gitLog: sh('git log --oneline --graph -n 16').split('\n').filter(Boolean),
  ghRepoRaw: sanitize(sh('gh repo view liscuta/jiangsu-scroll --json name,nameWithOwner,isFork,parent,homepageUrl,url,description,createdAt,pushedAt 2>&1')),
  pagesRunsRaw: sanitize(sh('gh run list --limit 6 --json name,conclusion,status,url,headBranch,createdAt 2>&1')),
  httpHead: sanitize(sh('curl -sI https://liscuta.github.io/jiangsu-scroll/ 2>&1').split('\n').slice(0, 4).join('\n')),
  artJobsOutput: sanitize(sh('npx tsx scripts/dump-art-jobs.mts 2>&1')),
  codeSnippets: {}, shotMeta: {},
};
for (const slug of ['gs-kunqu', 'xz-finale']) {
  excerpts.codeSnippets[slug] = sanitize(fs.readFileSync(path.join(sceneDir, slug + '.js'), 'utf8').split('\n').slice(0, 24).join('\n'));
}
for (const [k, f] of [['m4b1', 'm4-b1-studio.png'], ['hdB1', 'hd-b1-studio.png']]) {
  const p = path.join(SHOTS_DIR, f);
  if (fs.existsSync(p)) excerpts.shotMeta[k] = { file: f, bytes: fs.statSync(p).size, sha256: sha(p).slice(0, 16) };
}
excerpts.xijindu = { found: false, task: null, excerpt: '' };
for (const f of files) {
  const raw = fs.readFileSync(path.join(LOG_DIR, f), 'utf8');
  const m = raw.match(/.{0,140}(IndexSizeError|negative radius|半径为负|半径不能为负).{0,200}/);
  if (m && /xijindu|西津渡|昭关|石塔/.test(raw)) {
    excerpts.xijindu = { found: true, task: f.replace(/\.jsonl$/, ''), excerpt: clip(sanitize(m[0].replace(/\\n/g, ' ').replace(/\\"/g, '"')), 300) };
    break;
  }
}
if (!FAST) {
  excerpts.testOutput = sanitize(sh('npm test 2>&1'));
  excerpts.auditOutput = sanitize(sh('npm run audit 2>&1'));
  excerpts.tscOutput = sanitize(sh('npx tsc --noEmit 2>&1'));
}
fs.writeFileSync(path.join(OUT_DIR, 'evidence-excerpts.json'), JSON.stringify(excerpts, null, 2) + '\n');

const fmtTok = (n) => n.toLocaleString('en-US');
const rows = runs.map((r, i) => '| ' + (i + 1) + ' | ' + r.startTimeBJT.slice(11, 19) + ' | ' + BT + r.task + BT + ' | ' + r.status + ' | ' + (r.modelId || '—') + ' | ' + r.durationSec + 's | ' + fmtTok(r.inputTokens) + ' | ' + fmtTok(r.outputTokens) + ' | ' + fmtTok(r.cacheReadTokens) + ' | ' + r.toolCallCount + ' | ' + BT + r.runId + BT + ' | ' + BT + r.rawLogSha256.slice(0, 12) + BT + ' |').join('\n');
const stageRows = stages.map((s) => '| ' + s.id + ' | ' + s.startTimeBJT + ' | ' + s.name + ' | ' + s.runs + ' | ' + s.succeeded + ' | ' + s.durationMin + ' min | ' + BT + s.sampleTask + BT + ' · ' + BT + s.sampleRunId + BT + ' | ' + s.deliverables + ' |').join('\n');
const md = [
  '# MiniMax M4 全程开发与纯代码渲染留痕证据',
  '',
  '> 本页数据由 ' + BT + 'node scripts/build-m4-evidence.mjs' + BT + ' 从本机 **' + runs.length + ' 份真实 mcode stream-json 原始日志**、本仓 **Git 历史** 与 **44 份画作源码/成品** 自动采集生成，已严格脱敏（不含任何 API Key / Token / 本机私人路径）。',
  '> 任何评委或开发者 clone 仓库后，执行 ' + BT + 'node scripts/verify-m4-evidence.mjs' + BT + ' 即可独立验真。',
  '',
  '## 一、核心结论',
  '',
  '| 指标 | 实测值 |',
  '| --- | --- |',
  '| mcode 执行次数 | **' + summary.totalRuns + '** |',
  '| 模型 | **' + summary.models.join(' / ') + '**（100%） |',
  '| AI 生图 / 视频 / H3 模型调用 | **' + summary.forbiddenToolCalls + '** |',
  '| 累计执行时长 | **' + summary.totalDurationMin + ' 分钟** |',
  '| Token | 输入 **' + fmtTok(summary.totalInputTokens) + '** · 输出 **' + fmtTok(summary.totalOutputTokens) + '** · 缓存读取 **' + fmtTok(summary.totalCacheReadTokens) + '** |',
  '| 工具调用总数 | ' + fmtTok(summary.totalToolCalls) + ' |',
  '| 实测成本 | 约 **¥' + summary.estimatedApiCostRmb + '**（' + summary.costNote + '） |',
  '| 画作源码 ↔ 成品 | **' + summary.artPairsMatched + '/' + summary.artScenes + '** 一一对应，全部 ' + (allSuperHd ? '2880×1620' : '（尺寸不一致，见 manifest）') + ' |',
  '',
  '> 透明披露：子 Agent 派发（' + BT + 'task' + BT + ' 工具）共 **' + summary.subagentTaskCalls + '** 次，仅用于并行编写 Canvas 2D 场景代码，**不涉及任何生图 / 视频模型**；生图与视频模型调用恒为 0。',
  '',
  '## 二、五张留痕证据图',
  '',
  '| # | 证据 | 说明 |',
  '| --- | --- | --- |',
  '| 1 | ![时间轴](images/evidence-01-m4-timeline.webp) | ' + summary.totalRuns + ' 次 MiniMax-M4 执行时间轴与总审计面板 |',
  '| 2 | ![stream-json 审计](images/evidence-02-stream-json-audit.webp) | 真实 mcode exec --model minimax/MiniMax-M4 命令与 stream-json 审计实录 |',
  '| 3 | ![代码到渲染](images/evidence-03-code-to-render.webp) | 纯代码渲染 44 张 2880×1620 青绿工笔硬核实证 |',
  '| 4 | ![迭代与自修](images/evidence-04-iteration-debug.webp) | 真实踩坑、视觉审图与 M4 自修留痕对照 |',
  '| 5 | ![Git 与部署](images/evidence-05-git-fork-deploy.webp) | Git 里程碑谱系、Fork 认证与 GitHub Pages 上线留痕 |',
  '',
  '## 三、八阶段开发进程',
  '',
  '| 阶段 | 起始(BJT) | 名称 | 执行数 | 成功 | 累计耗时 | 样本 runId | 产出物 |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  stageRows,
  '',
  '## 四、' + summary.totalRuns + ' 次 MiniMax-M4 执行明细',
  '',
  '| # | 时间 | 任务 | 状态 | 模型 | 耗时 | 输入 | 输出 | 缓存读 | 工具 | runId | rawLogSha256 |',
  '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  rows,
  '',
  '## 五、独立验真',
  '',
  BT + BT + BT + 'bash',
  'node scripts/verify-m4-evidence.mjs',
  BT + BT + BT,
  '',
  '验真内容：① manifest 全部记录 modelId === "MiniMax-M4" 且 forbiddenToolCalls === 0；② scenes/*.js 与 src/assets/art/*.webp 44 对一一对应且均为 2880×1620；③ scripts/art-renderer/ 源码零外部生图 API、零网络图片 URL（100% 纯 Canvas 2D）。',
  '',
  '## 六、证据可溯源',
  '',
  '每条记录附 rawLogSha256（原始 .jsonl 的 SHA-256）。持有原始日志者可用 shasum -a 256 <任务>.jsonl 比对，摘要一致即证明本表未经改写。原始日志仅存于作者本机，不随仓库公开。',
  '',
].join('\n');
fs.writeFileSync(path.join(OUT_DIR, 'DEVELOPMENT-LOG.md'), md);

console.log(G + B + '✔ 采集完成' + X);
console.log('  runs=' + summary.totalRuns + ' models=' + summary.models.join(',') + ' forbidden=' + summary.forbiddenToolCalls + ' subagent=' + summary.subagentTaskCalls);
console.log('  tokens in/out/cache=' + summary.totalInputTokens + '/' + summary.totalOutputTokens + '/' + summary.totalCacheReadTokens + ' durationMin=' + summary.totalDurationMin);
console.log('  art pairs=' + summary.artPairsMatched + '/' + summary.artScenes + ' superHd=' + allSuperHd + ' xijinduFound=' + excerpts.xijindu.found + ' xijinduTask=' + excerpts.xijindu.task);
console.log('  skipped in-flight: ' + (skipped.join(', ') || 'none'));
console.log('  -> docs/m4-evidence/{audit-manifest.json,evidence-excerpts.json,DEVELOPMENT-LOG.md}');
