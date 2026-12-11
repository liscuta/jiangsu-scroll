// 离线渲染器：本地静态服务 + Headless Chrome 截图（2880×1620 真超清）+ cwebp 锁锐
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(ROOT, 'src/assets/art');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const CWEBP = '/opt/homebrew/bin/cwebp';
const ALL = ['jl-studio', 'jl-loom', 'jl-wall', 'jl-qinhuai', 'jl-gold', 'jl-note', 'gs-pingjiang', 'gs-embroidery', 'gs-garden', 'gs-songjin', 'gs-kunqu', 'wx-huishan', 'wx-zisha', 'wx-taihu', 'wx-xiju', 'cz-canal', 'cz-shubi', 'cz-mogu', 'zj-xijindu', 'zj-vinegar', 'zj-jinshan', 'yz-shouxihu', 'yz-diaoban', 'yz-lacquer', 'yz-teahouse', 'tz-duotian', 'tz-huichuan', 'tz-academy', 'nt-lanyin', 'nt-kite', 'nt-haohe', 'yc-salt', 'yc-wetland', 'yc-crane', 'ha-caoyun', 'ha-qingkou', 'ha-banquet', 'hz-yuntai', 'hz-xichu', 'hz-cellar', 'xz-huaxiang', 'xz-bingmayong', 'xz-yunlong', 'xz-finale'];
const PW = 2880, PH = 1620;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json' };

const args = process.argv.slice(2).filter(a => !a.startsWith('-'));
const slugs = args.length ? args : ALL;

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  const f = path.normalize(path.join(ROOT, decodeURIComponent(u.pathname)));
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, buf) => {
    if (e) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(buf);
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

function run(cmd, argv) {
  return new Promise((res, rej) => {
    const p = spawn(cmd, argv, { stdio: ['ignore', 'pipe', 'pipe'] });
    let err = '';
    p.stdout.on('data', () => {});
    p.stderr.on('data', d => { err += d; });
    p.on('close', c => (c === 0 ? res() : rej(new Error(cmd + ' exited ' + c + '\n' + err.slice(-1200)))));
  });
}
function pngSize(f) {
  const b = fs.readFileSync(f);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

fs.mkdirSync(OUT, { recursive: true });
const results = [];
for (const slug of slugs) {
  const t0 = Date.now();
  const png = path.join(os.tmpdir(), `art-${slug}-${process.pid}.png`);
  const base = `http://127.0.0.1:${port}/scripts/art-renderer/template.html?scene=${slug}`;
  // 方案 A：1.5x 设备像素比，截图原生 2880×1620
  await run(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1.5',
    '--window-size=1920,1080', '--virtual-time-budget=40000', `--screenshot=${png}`, base]);
  let [pw, ph] = pngSize(png);
  if (pw !== PW || ph !== PH) {
    // 方案 B：视口直接 2880×1620，画布填满视口
    await run(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
      `--window-size=${PW},${PH}`, '--virtual-time-budget=40000', `--screenshot=${png}`, base + '&full=1']);
    [pw, ph] = pngSize(png);
  }
  if (pw !== PW || ph !== PH) throw new Error(`${slug}: 截图尺寸 ${pw}×${ph} 不是 ${PW}×${PH}`);
  const out = path.join(OUT, slug + '.webp');
  await run(CWEBP, ['-q', '94', '-sharp_yuv', '-m', '6', png, '-o', out]);
  fs.rmSync(png, { force: true });
  const bytes = fs.statSync(out).size;
  const ms = Date.now() - t0;
  results.push({ slug, file: path.relative(ROOT, out), px: `${pw}×${ph}`, KB: +(bytes / 1024).toFixed(1), sec: +(ms / 1000).toFixed(1) });
  console.log(`✓ ${slug} → ${path.relative(ROOT, out)} (${pw}×${ph}, ${(bytes / 1024).toFixed(0)} KB, ${(ms / 1000).toFixed(1)}s)`);
}
server.close();
console.table(results);
