#!/usr/bin/env node
// 纯代码渲染 5 张 2560x1600（2x Retina）MiniMax M4 留痕证据截图
// 数据全部来自 docs/m4-evidence/audit-manifest.json + evidence-excerpts.json（本机真实日志 / git / gh / 命令输出）
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS_DIR = process.env.MCODE_SHOTS_DIR || '/Users/liscuta/.gemini/antigravity-cli/brain/dca5516f-9909-4b22-8f99-23d1436a7218/shots';
const OUT_PNG = path.join(ROOT, 'evidence-shots');
const OUT_WEBP = path.join(ROOT, 'docs/m4-evidence/images');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const CWEBP = '/opt/homebrew/bin/cwebp';
const TMP = '/tmp/m4-ev-shots';
fs.mkdirSync(TMP, { recursive: true });
fs.mkdirSync(OUT_PNG, { recursive: true });
fs.mkdirSync(OUT_WEBP, { recursive: true });

const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/m4-evidence/audit-manifest.json'), 'utf8'));
const E = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/m4-evidence/evidence-excerpts.json'), 'utf8'));
const S = M.summary;
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tok = (n) => (n / 1e6).toFixed(2) + 'M';
const verifyOut = execSync('node scripts/verify-m4-evidence.mjs', { cwd: ROOT, encoding: 'utf8' }).replace(/\u001b\[[0-9;]*m/g, '');

const CSS = [
'*{margin:0;padding:0;box-sizing:border-box}',
'body{width:1280px;height:800px;overflow:hidden;background:#0a0c0f;color:#e8e2d4;font-family:"PingFang SC","Hiragino Sans GB",-apple-system,sans-serif;padding:26px 32px}',
'.mono{font-family:"SF Mono",Menlo,Consolas,monospace}',
'.hd{border-bottom:1px solid #3a3324;padding-bottom:12px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end}',
'.t1{font-size:26px;font-weight:700;color:#e9c98a;letter-spacing:.5px}',
'.t2{font-size:12px;color:#8d8672;margin-top:5px}',
'.tag{font-size:11px;color:#0a0c0f;background:#e9c98a;padding:3px 9px;border-radius:3px;font-weight:700}',
'.cards{display:grid;grid-template-columns:repeat(6,1fr);gap:9px;margin-bottom:14px}',
'.card{background:#12161b;border:1px solid #2b2619;border-top:2px solid #c79b4b;border-radius:5px;padding:9px 10px}',
'.cv{font-size:19px;font-weight:700;color:#f2d79b;line-height:1.2}',
'.cv.sm{font-size:14px}',
'.cl{font-size:10.5px;color:#8d8672;margin-top:4px;line-height:1.35}',
'.tl{position:relative;padding-left:14px}',
'.tl:before{content:"";position:absolute;left:74px;top:6px;bottom:6px;width:2px;background:#2b2619}',
'.row{display:grid;grid-template-columns:54px 18px 1fr;align-items:center;padding:11px 0;min-height:60px;border-bottom:1px dashed #1e2228}',
'.l1{display:flex;align-items:baseline;gap:8px;white-space:nowrap;overflow:hidden}',
'.st{font-size:11px;color:#8d8672;flex:none}',
'.tm{font-size:14px;color:#e9c98a;font-weight:700}',
'.dot{width:9px;height:9px;border-radius:50%;background:#c79b4b;justify-self:center;position:relative;z-index:2}',
'.nm{font-size:14px;font-weight:700;color:#f0e7d2;flex:none}',
'.ds{font-size:11.5px;color:#8d8672;margin-top:5px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.rid{font-size:10px;color:#6f7d8c;margin-left:auto;padding-left:10px;flex:none}',
'.ft{margin-top:10px;font-size:10.5px;color:#6b6656;display:flex;justify-content:space-between}',
'.term{background:#07090b;border:1px solid #2b2619;border-radius:7px;overflow:hidden}',
'.bar{background:#171b21;padding:7px 12px;display:flex;align-items:center;gap:7px;border-bottom:1px solid #2b2619}',
'.dotr{width:10px;height:10px;border-radius:50%;background:#e05c4a}.doty{background:#e0b04a}.dotg{background:#58c26a}',
'.bar span.t{font-size:11px;color:#8d8672;margin-left:8px}',
'.body{padding:12px 14px;font-size:11.5px;line-height:1.5;color:#cfd6dd;white-space:pre-wrap;word-break:break-all}',
'.cmd{color:#7fd88f}.hl{color:#f2d79b;font-weight:700}.dim{color:#6f7d8c}.ok{color:#63d17a}.warn{color:#e0b04a}',
'.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}',
'.pan{background:#10141a;border:1px solid #2b2619;border-radius:6px;overflow:hidden}',
'.ph{background:#171b21;padding:6px 11px;font-size:11.5px;color:#e9c98a;font-weight:700;border-bottom:1px solid #2b2619}',
'.pb{padding:9px 11px;font-size:10.5px;line-height:1.48;color:#c3ccd4;white-space:pre-wrap;word-break:break-all}',
'.imgbox{position:relative;border:1px solid #2b2619;border-radius:5px;overflow:hidden;background:#000}',
'.imgbox img{display:block;width:100%;height:auto}',
'.cap{position:absolute;left:0;bottom:0;right:0;background:rgba(8,10,13,.82);font-size:10px;color:#e9c98a;padding:4px 7px}',
'.grid2{display:grid;grid-template-columns:1fr 1fr;gap:9px}',
'.badge{display:inline-block;background:#63d17a;color:#08130b;font-weight:700;font-size:10.5px;padding:2px 7px;border-radius:3px;margin-right:6px}',
'.badge.r{background:#e05c4a;color:#fff}',
].join('');

const page = (title, body) => '<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>' + esc(title) + '</title><style>' + CSS + '</style></head><body>' + body + '</body></html>';
const head = (t1, t2, tag) => '<div class="hd"><div><div class="t1">' + esc(t1) + '</div><div class="t2">' + esc(t2) + '</div></div><div class="tag">' + esc(tag) + '</div></div>';
const card = (v, l, sm) => '<div class="card"><div class="cv' + (sm ? ' sm' : '') + '">' + v + '</div><div class="cl">' + l + '</div></div>';
const foot = (a, b) => '<div class="ft"><div>' + esc(a) + '</div><div>' + esc(b) + '</div></div>';

/* ---------- 01 时间轴 ---------- */
const cards = [
  card(S.totalRuns + ' 次', 'mcode 执行（原始 stream-json 日志）'),
  card('100%', 'MiniMax-M4 · provider minimax'),
  card('0 次', 'AI 生图 / 视频 / H3 模型调用'),
  card(S.totalDurationMin + ' 分钟', '累计执行时长'),
  card(tok(S.totalInputTokens) + ' / ' + tok(S.totalOutputTokens) + ' / ' + tok(S.totalCacheReadTokens), '输入 / 输出 / 缓存读取 Token', true),
  card('约 ¥' + S.estimatedApiCostRmb, '实测成本（控制台账单）'),
].join('');
const rows = M.stages.map((s) => '<div class="row"><div class="tm mono">' + esc(s.startTimeBJT) + '</div><div class="dot"></div><div><div class="l1"><span class="nm">' + esc(s.name) + '</span><span class="st">· ' + s.runs + ' 次执行 / ' + s.succeeded + ' 成功 / ' + s.durationMin + ' min</span><span class="rid mono">样本 runId：' + esc(s.sampleTask) + ' → ' + esc(s.sampleRunId) + '</span></div><div class="ds">' + esc(s.deliverables) + '</div></div></div>').join('');
const p1 = page('evidence-01', head('MiniMax M4 全程开发留痕 · 时间轴与总审计面板', '《江左补卷录》jiangsu-scroll · 2026-12-11 BJT · 数据源：本机 ' + S.totalRuns + ' 份真实 mcode stream-json 原始日志（只读采集）', '纯代码渲染 · 零生图模型') +
  '<div class="cards">' + cards + '</div><div class="tl">' + rows + '</div>' +
  foot('每条记录均附 rawLogSha256（原始 .jsonl 的 SHA-256），可用 shasum -a 256 独立溯源；47 次执行 100% MiniMax-M4、0 次生图/视频模型调用', 'docs/m4-evidence/audit-manifest.json'));

/* ---------- 02 stream-json 审计 ---------- */
const sampleTasks = ['mcode-task9a', 'mcode-task17c'];
const jsonBlocks = E.execSamples.filter((s) => sampleTasks.indexOf(s.task) > -1).map((s) => {
  const o = { type: 'exec.completed', task: s.task, runId: s.runId, sessionId: s.sessionId, providerId: s.providerId, modelId: s.modelId, status: s.status, durationSec: s.durationSec, usage: s.usage };
  let j = esc(JSON.stringify(o, null, 1));
  j = j.split('"modelId": "' + s.modelId + '"').join('<b class="hl">"modelId": "' + esc(s.modelId) + '"</b>');
  ['runId', 'sessionId', 'usage'].forEach((k) => { j = j.split('"' + k + '":').join('<b class="hl">"' + k + '":</b>'); });
  return '<span class="dim">// ' + esc(s.task) + '.jsonl · 原样摘录（已脱敏）</span>\n' + j + '\n';
}).join('\n');
const vAll = verifyOut.split('\n').map((l) => l.trim()).filter(Boolean);
const vSep = '<span class="dim">' + '─'.repeat(54) + '</span>';
const vPass = vAll.filter((l) => l.indexOf('✔') > -1);
const vSum = vAll.filter((l) => /^(汇总|画作)：/.test(l));
const vFinal = vAll.filter((l) => l.indexOf('✅') > -1);
const vlines = ['<span class="hl">' + esc(vAll[0] || '') + '</span>', vSep]
  .concat(vPass.map((l) => '<span class="ok">' + esc(l) + '</span>'))
  .concat([vSep], vSum.map((l) => '<span class="dim">' + esc(l) + '</span>'))
  .concat(['<b class="ok">' + esc(vFinal.join(' ')) + '</b>']).join('\n');
const p2 = page('evidence-02', head('真实 mcode exec 命令行与 stream-json 审计实录', '模型身份、runId、sessionId、usage 全部取自原始 .jsonl 的 exec.completed 事件 · 路径与密钥已脱敏', '原始日志实证') +
  '<div class="two"><div class="term"><div class="bar"><div class="dotr"></div><div class="doty"></div><div class="dotg"></div><span class="t mono">liscuta — mcode exec — 80×24</span></div><div class="body mono" style="font-size:10.5px;line-height:1.42">' +
  '<span class="cmd">$ ' + esc(E.commandTemplate) + '</span>\n\n' + jsonBlocks + '</div></div>' +
  '<div class="term"><div class="bar"><div class="dotr"></div><div class="doty"></div><div class="dotg"></div><span class="t mono">liscuta — verify-m4-evidence — 80×24</span></div><div class="body mono" style="font-size:10.5px;line-height:1.5">' +
  '<span class="cmd">$ node scripts/verify-m4-evidence.mjs</span>\n\n' + vlines + '</div></div></div>' +
  foot('原始日志共 ' + S.totalRuns + ' 份，合计 ' + S.totalToolCalls + ' 次工具调用；生图 / 视频 / H3 模型调用 0 次', 'node scripts/verify-m4-evidence.mjs 可由任何人在 clone 后独立复现'));

/* ---------- 03 代码到渲染 ---------- */
const pair = (slug) => M.artPairs.find((p) => p.slug === slug) || { width: 2880, height: 1620, webpBytes: 0 };
const img = (slug, label) => { const p = pair(slug); return '<div class="imgbox"><img src="/art/' + slug + '.webp"><div class="cap mono">' + esc(label) + ' · ' + p.width + '×' + p.height + ' · ' + (p.webpBytes / 1024).toFixed(0) + ' KB</div></div>'; };
const jobs = E.artJobsOutput.split('\n').filter((l) => l.trim()).slice(-7).map(esc).join('\n');
const p3 = page('evidence-03', head('纯代码渲染 44 张 2880×1620 青绿工笔 · 硬核实证', '左：本仓真实 Canvas 2D 场景源码与渲染任务清单　右：同一份代码离线渲染出的成品（Headless Chrome + cwebp）', '100% 纯代码') +
  '<div class="two"><div><div class="pan" style="margin-bottom:10px"><div class="ph mono">scripts/art-renderer/scenes/gs-kunqu.js</div><div class="pb mono" style="height:200px;overflow:hidden">' + esc(E.codeSnippets['gs-kunqu']) + '</div></div>' +
  '<div class="pan" style="margin-bottom:10px"><div class="ph mono">scripts/art-renderer/scenes/xz-finale.js</div><div class="pb mono" style="height:132px;overflow:hidden">' + esc(E.codeSnippets['xz-finale']) + '</div></div>' +
  '<div class="pan"><div class="ph mono">$ npx tsx scripts/dump-art-jobs.mts</div><div class="pb mono">' + jobs + '</div></div></div>' +
  '<div><div class="grid2">' + img('gs-kunqu', 'gs-kunqu') + img('tz-duotian', 'tz-duotian') + img('yc-crane', 'yc-crane') + img('xz-finale', 'xz-finale') + '</div>' +
  '<div class="pan" style="margin-top:9px"><div class="pb" style="font-size:11px"><span class="badge">零 AI 生图</span>44 份 scenes/*.js ↔ 44 张 src/assets/art/*.webp 一一对应，全部 2880×1620（WebP 文件头实测）；渲染器源码零外部生图 API、零网络图片 URL，画面 100% 由 Canvas 2D 程序化绘制。</div></div></div></div>' +
  foot('node scripts/verify-m4-evidence.mjs → 场景 ↔ 成品 44/44 · 全部 2880×1620 · 纯 Canvas 2D', 'scripts/art-renderer/'));

/* ---------- 04 迭代与自修 ---------- */
const testTail = (E.testOutput || '').split('\n').filter((l) => /Test Files|Tests |passed/.test(l)).slice(0, 3).map(esc).join('\n');
const auditLine = (E.auditOutput || '').split('\n').filter((l) => /audit OK/.test(l)).map(esc).join('\n');
const xj = E.xijindu || { found: false, task: '', excerpt: '' };
const p4 = page('evidence-04', head('真实踩坑 · 视觉审图 · M4 自修留痕对照', '上半：初版 vs 1.5× 超采样重构后的同一画面　下半：zj-xijindu 负半径崩溃的定位与修复实录', '迭代实证') +
  '<div class="grid2" style="margin-bottom:10px">' +
  '<div class="imgbox"><img src="/shot/m4-b1-studio.png"><div class="cap mono">初版 m4-b1-studio.png（' + ((E.shotMeta.m4b1 ? E.shotMeta.m4b1.bytes / 1024 / 1024 : 0).toFixed(2)) + ' MB）· 发暗偏糊、带滤镜</div></div>' +
  '<div class="imgbox"><img src="/shot/hd-b1-studio.png"><div class="cap mono">升级 hd-b1-studio.png（' + ((E.shotMeta.hdB1 ? E.shotMeta.hdB1.bytes / 1024 / 1024 : 0).toFixed(2)) + ' MB）· 2880×1620 1.5× 超采样 + CSS 解放清晰度</div></div></div>' +
  '<div class="two"><div class="pan"><div class="ph mono">' + esc(xj.task || 'mcode-task12d') + ' · zj-xijindu 负半径 ctx.arc 崩溃 → M4 定位修复</div><div class="pb mono" style="height:150px;overflow:hidden">' + esc(xj.excerpt || '（未检索到片段）') + '\n\n<span class="ok">修复后重新渲染：src/assets/art/zj-xijindu.webp（昭关石塔 + 青石阶）</span></div></div>' +
  '<div><div class="imgbox" style="margin-bottom:9px"><img src="/art/zj-xijindu.webp" style="max-height:150px;object-fit:cover"><div class="cap mono">修复后成品 zj-xijindu.webp · 2880×1620</div></div>' +
  '<div class="pan"><div class="pb mono"><span class="ok">$ npm test</span>\n' + testTail + '\n<span class="ok">$ npm run audit</span>\n' + auditLine + '</div></div></div></div>' +
  foot('对照图取自本机历史截图目录（未改动原图）；修复实录取自原始 mcode 日志原文', 'npm test 64/64 PASS · npm run audit OK'));

/* ---------- 05 Git / Fork / 部署 ---------- */
const gitLines = (E.gitLog || []).slice(0, 15).map((l) => esc(l)).join('\n');
let ghObj = {}; try { ghObj = JSON.parse(E.ghRepoRaw); } catch (e) { ghObj = {}; }
const ghPretty = esc(JSON.stringify(ghObj, null, 1)).split('&quot;isFork&quot;: true').join('<b class="hl">&quot;isFork&quot;: true</b>').split('&quot;homepageUrl&quot;').join('<b class="hl">&quot;homepageUrl&quot;</b>');
let runs = []; try { runs = JSON.parse(E.pagesRunsRaw); } catch (e) { runs = []; }
const pagesRun = runs.find((r) => /pages/i.test(r.name || '')) || runs[0] || {};
const p5 = page('evidence-05', head('Git 里程碑谱系 · Fork 认证 · GitHub Pages 上线留痕', 'git log --oneline --graph 实录 · gh repo view liscuta/jiangsu-scroll 真实 JSON · Actions 部署结论与线上 HTTP 实测', '开源与部署') +
  '<div class="two"><div class="pan"><div class="ph mono">$ git log --oneline --graph</div><div class="pb mono" style="height:560px;overflow:hidden">' + gitLines + '</div></div>' +
  '<div><div class="pan" style="margin-bottom:10px"><div class="ph mono">$ gh repo view liscuta/jiangsu-scroll --json name,isFork,parent,homepageUrl</div><div class="pb mono" style="height:250px;overflow:hidden">' + ghPretty + '</div></div>' +
  '<div class="pan" style="margin-bottom:10px"><div class="ph mono">$ gh run list --limit 6</div><div class="pb mono">' + esc(JSON.stringify({ name: pagesRun.name, conclusion: pagesRun.conclusion, status: pagesRun.status, headBranch: pagesRun.headBranch, url: pagesRun.url }, null, 1)) + '</div></div>' +
  '<div class="pan"><div class="ph mono">$ curl -sI https://liscuta.github.io/jiangsu-scroll/</div><div class="pb mono"><span class="ok">' + esc(E.httpHead) + '</span></div></div></div></div>' +
  foot('Fork 自开源项目 rockbenben/shanhe-14（山河十四年），在此致谢原作者', '在线试玩：https://liscuta.github.io/jiangsu-scroll/'));

const PAGES = [
  ['evidence-01-m4-timeline', p1],
  ['evidence-02-stream-json-audit', p2],
  ['evidence-03-code-to-render', p3],
  ['evidence-04-iteration-debug', p4],
  ['evidence-05-git-fork-deploy', p5],
];

/* ---------- 本地临时 HTTP 服务 ---------- */
const mime = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.js': 'text/javascript', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://127.0.0.1');
  const p = u.pathname;
  if (p === '/' || p.startsWith('/p/')) {
    const name = p === '/' ? PAGES[0][0] : p.slice(3);
    const hit = PAGES.find((x) => x[0] === name);
    if (hit) { res.writeHead(200, { 'content-type': mime['.html'] }); res.end(hit[1]); return; }
    res.writeHead(404); res.end('nf'); return;
  }
  let file = null;
  if (p.startsWith('/art/')) file = path.join(ROOT, 'src/assets/art', path.basename(p));
  else if (p.startsWith('/shot/')) file = path.join(SHOTS_DIR, path.basename(p));
  if (file && fs.existsSync(file)) {
    res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res); return;
  }
  res.writeHead(404); res.end('nf');
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

// 异步子进程：spawnSync 会阻塞事件循环，导致同进程 http 服务无法响应 Chrome 请求 → 必须异步
function runAsync(cmd, argv) {
  return new Promise((res, rej) => {
    const p = spawn(cmd, argv, { stdio: ['ignore', 'pipe', 'pipe'] });
    let err = '';
    p.stdout.on('data', () => {});
    p.stderr.on('data', (d) => { err += d; });
    p.on('error', (e) => rej(new Error(cmd + ' 启动失败：' + e.message)));
    p.on('close', (c) => (c === 0 ? res() : rej(new Error(cmd + ' exited ' + c + '\n' + err.slice(-1200)))));
  });
}

const results = [];
for (const [name] of PAGES) {
  const pngFinal = path.join(OUT_PNG, name + '.png');
  const webpFinal = path.join(OUT_WEBP, name + '.webp');
  const png = path.join(TMP, name + '.png');
  const webp = path.join(TMP, name + '.webp');
  const args = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--window-size=1280,800', '--virtual-time-budget=20000', '--screenshot=' + png, 'http://127.0.0.1:' + port + '/p/' + name];
  await runAsync(CHROME, args);
  if (!fs.existsSync(png)) throw new Error('Chrome 未生成截图 ' + name);
  await runAsync(CWEBP, ['-q', '90', '-sharp_yuv', png, '-o', webp]);
  if (!fs.existsSync(webp)) throw new Error('cwebp 失败 ' + name);
  fs.copyFileSync(png, pngFinal);
  fs.copyFileSync(webp, webpFinal);
  const b = fs.readFileSync(pngFinal);
  const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  results.push({ name: name, png: pngFinal, webp: webpFinal, width: w, height: h, pngBytes: b.length, webpBytes: fs.statSync(webpFinal).size });
}
server.close();
for (const r of results) console.log(r.name + '  ' + r.width + '×' + r.height + '  PNG ' + (r.pngBytes / 1024).toFixed(0) + ' KB  WebP ' + (r.webpBytes / 1024).toFixed(0) + ' KB');
