// 江左补卷录 · 淮阴漕影 —— 淮安河下食案 · 淮扬真味（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, inkLine, ribbon } from '../lib/gongbi.js';

const W = 1920, H = 1080;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const BLUE = '#27478a';
function scroll(ctx, cx, cy, r, dir = 1, a = 0.6, seed = 1, col = BLUE, hi = '#f4f7f4') {
  const pts = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24, ang = dir * (t * 4.4 + 0.4), rr = r * (1 - t * 0.86); pts.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr * 0.85]); }
  inkLine(ctx, pts, { w: Math.max(0.9, r * 0.12), color: col, alpha: a, seed, jitter: 0.15, taper: 0.6 });
  if (hi) inkLine(ctx, pts.map(p => [p[0] - r * 0.08, p[1] - r * 0.09]), { w: Math.max(0.7, r * 0.06), color: hi, alpha: a * 0.6, seed: seed + 1, jitter: 0.15, taper: 0.6 });
}
function lotus(ctx, cx, cy, s, seed) { // 青花缠枝莲
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42, px = cx + Math.cos(a) * s * 0.52, py = cy + Math.sin(a) * s * 0.42;
    ctx.save(); ctx.translate(px, py); ctx.rotate(a + Math.PI / 2);
    ctx.beginPath(); ctx.ellipse(0, 0, Math.max(0.5, s * 0.2), Math.max(0.5, s * 0.44), 0, 0, 6.2832);
    ctx.fillStyle = 'rgba(39,71,138,0.5)'; ctx.fill(); ctx.strokeStyle = BLUE; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(cx, cy + s * 0.1, Math.max(0.5, s * 0.2), 0, 6.2832); ctx.fillStyle = 'rgba(39,71,138,0.75)'; ctx.fill();
}
function wall(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, 560, [[0, '#2a1c16'], [0.6, '#3b2a20'], [1, '#2c1e17']]); ctx.fillRect(0, 0, W, 760);
  ctx.strokeStyle = 'rgba(18,10,6,0.35)'; ctx.lineWidth = 1;
  for (let x = 120; x < W; x += 240) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 760); ctx.stroke(); }
  softBlob(ctx, 380, 230, 620, 380, '#ffcf8a', 0.34, 0, 'screen');
  // 暖金纱灯
  const lx = 360, ly = 200;
  ctx.strokeStyle = '#1a0f0a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, ly - 96); ctx.stroke();
  softBlob(ctx, lx, ly, 300, 300, '#ffc978', 0.4, 0, 'screen');
  ctx.fillStyle = lin(ctx, lx - 70, 0, lx + 70, 0, [[0, '#e9a646'], [0.45, '#ffe6a6'], [1, '#cf822c']]);
  ctx.beginPath(); ctx.ellipse(lx, ly, 70, 86, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(120,60,24,0.5)'; ctx.lineWidth = 1.4;
  for (const k of [-0.55, 0, 0.55]) { ctx.beginPath(); ctx.moveTo(lx + k * 62, ly - 76); ctx.quadraticCurveTo(lx + k * 104, ly, lx + k * 62, ly + 76); ctx.stroke(); }
  ctx.fillStyle = '#2a1a12'; ctx.fillRect(lx - 40, ly - 94, 80, 12); ctx.fillRect(lx - 40, ly + 82, 80, 12);
  ctx.strokeStyle = '#a83a26'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx, ly + 94); ctx.lineTo(lx, ly + 150); ctx.stroke();
}
function windowView(ctx, x0, y0, x1, y1) { // 木格窗外：河下暮色水灯与垂柳
  const rnd = mulberry32(5), w = x1 - x0, h = y1 - y0, hy = y0 + h * 0.56;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y0, 0, hy, [[0, '#27424e'], [0.5, '#6c8e8c'], [1, '#e6c690']]); ctx.fillRect(x0, y0, w, hy - y0);
  softBlob(ctx, x0 + w * 0.62, hy - 20, 300, 120, '#ffe2a8', 0.5, 0, 'screen');
  for (let i = 0; i < 9; i++) { // 远屋
    const x = x0 + i * (w / 8.4) - 10, bw = 60 + rnd() * 50, bh = 40 + rnd() * 46;
    ctx.fillStyle = i % 2 ? '#2c3c42' : '#3a4a4c'; ctx.fillRect(x, hy - bh, bw, bh);
    ctx.fillStyle = '#1e2a2f'; ctx.beginPath(); ctx.moveTo(x - 8, hy - bh + 2); ctx.lineTo(x + bw / 2, hy - bh - 16); ctx.lineTo(x + bw + 8, hy - bh + 2); ctx.closePath(); ctx.fill();
    if (rnd() < 0.6) { ctx.fillStyle = 'rgba(255,214,140,0.8)'; ctx.fillRect(x + bw * 0.3, hy - bh * 0.6, 8, 10); }
  }
  ctx.fillStyle = lin(ctx, 0, hy, 0, y1, [[0, '#6b908c'], [0.5, '#3a6062'], [1, '#1d363a']]); ctx.fillRect(x0, hy, w, y1 - hy);
  for (let i = 0; i < 46; i++) { const y = hy + 4 + rnd() * (y1 - hy - 6), x = x0 + rnd() * w, L = 20 + rnd() * 90; ctx.strokeStyle = rnd() < 0.5 ? 'rgba(240,246,238,0.22)' : 'rgba(20,40,44,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke(); }
  for (const [u, v, s] of [[0.2, 0.66, 1], [0.42, 0.74, 1.2], [0.63, 0.64, 0.9], [0.8, 0.78, 1.3], [0.92, 0.68, 0.9]]) { // 水灯
    const lx = x0 + w * u, ly = hy + (y1 - hy) * (v - 0.56) * 2.2, r = 9 * s;
    softBlob(ctx, lx, ly, r * 5, r * 3.4, '#ffca74', 0.5, 0, 'screen');
    softBlob(ctx, lx, ly + r * 3.4, r * 1.6, r * 4.4, '#ffc46a', 0.34, 0, 'screen');
    ctx.fillStyle = '#e8744a'; ctx.beginPath(); ctx.ellipse(lx, ly + r * 0.3, Math.max(0.5, r * 1.3), Math.max(0.5, r * 0.42), 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#fff0c0'; ctx.beginPath(); ctx.ellipse(lx, ly - r * 0.3, Math.max(0.5, r * 0.7), Math.max(0.5, r * 0.8), 0, 0, 6.2832); ctx.fill();
  }
  for (let i = 0; i < 26; i++) { // 垂柳剪影
    const x = x0 + rnd() * w * 0.5, L = 110 + rnd() * 190, sw = (rnd() - 0.5) * 50;
    const pts = [[x, y0 - 6], [x + sw * 0.3, y0 + L * 0.4], [x + sw, y0 + L]];
    inkLine(ctx, pts, { w: 2.2, color: '#16261f', alpha: 0.85, seed: 60 + i, jitter: 0.6, taper: 1 });
    for (let k = 1; k < 12; k++) { const t = k / 12, px = x + sw * t * t, py = y0 + L * t; ctx.save(); ctx.translate(px, py); ctx.rotate(0.5 + rnd() * 0.8); ctx.fillStyle = k % 3 ? '#1c3026' : '#2f4a36'; ctx.beginPath(); ctx.ellipse(0, 7, Math.max(0.5, 2.2), Math.max(0.5, 8), 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
  }
  ctx.restore();
}
function lattice(ctx, x0, y0, x1, y1, skew = 0) { // 木格窗扇
  const wood = '#2e1c14', bar = '#3c261b';
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0 + skew); ctx.lineTo(x1, y1 + skew); ctx.lineTo(x0, y1); ctx.closePath();
  ctx.fillStyle = 'rgba(40,26,18,0.28)'; ctx.fill(); ctx.clip();
  ctx.strokeStyle = bar; ctx.lineWidth = 5;
  const nx = Math.max(2, Math.round((x1 - x0) / 44)), ny = Math.max(3, Math.round((y1 - y0) / 44));
  for (let i = 1; i < nx; i++) { const x = x0 + (x1 - x0) * i / nx; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1 + skew); ctx.stroke(); }
  for (let j = 1; j < ny; j++) { const y = y0 + (y1 - y0) * j / ny; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y + skew); ctx.stroke(); }
  ctx.strokeStyle = wood; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(x0 + (x1 - x0) * 0.28, y0 + (y1 - y0) * 0.28); ctx.lineTo(x0 + (x1 - x0) * 0.72, y0 + (y1 - y0) * 0.28 + skew);
  ctx.lineTo(x0 + (x1 - x0) * 0.72, y0 + (y1 - y0) * 0.72 + skew); ctx.lineTo(x0 + (x1 - x0) * 0.28, y0 + (y1 - y0) * 0.72); ctx.closePath(); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = wood; ctx.lineWidth = 11; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0 + skew); ctx.lineTo(x1, y1 + skew); ctx.lineTo(x0, y1); ctx.closePath(); ctx.stroke();
}
function table(ctx) {
  const cx = 960, cy = 850, rx = 1240, ry = 372;
  softBlob(ctx, 960, 500, 1300, 120, '#0c0604', 0.6, 0, 'multiply');
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.2832);
  const g = ctx.createRadialGradient(900, 720, 60, 960, 820, 1150);
  g.addColorStop(0, '#7a4326'); g.addColorStop(0.35, '#5e2f19'); g.addColorStop(0.75, '#3d1c0f'); g.addColorStop(1, '#241009');
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip();
  const rnd = mulberry32(13);
  for (let i = 0; i < 90; i++) { // 木纹
    const k = 0.1 + rnd() * 1.05, y = cy - ry + rnd() * ry * 2;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(24,10,5,0.3)' : 'rgba(190,120,70,0.12)'; ctx.lineWidth = 0.8 + rnd() * 2.2;
    ctx.beginPath(); ctx.moveTo(-40, y); ctx.bezierCurveTo(500, y + (rnd() - 0.5) * 40 * k, 1300, y + (rnd() - 0.5) * 40 * k, 1960, y + (rnd() - 0.5) * 20); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(196,126,74,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, rx - 2, ry - 2, 0, Math.PI, 6.2832); ctx.stroke();
  softBlob(ctx, 900, 700, 760, 250, '#ffd49a', 0.22, 0, 'screen');
}
function bowl(ctx, cx, cy) { // 青花缠枝莲大碗 · 平桥豆腐
  const rx = 300, ry = 98, by = cy + 170;
  softBlob(ctx, cx + 46, by + 18, 340, 62, '#0e0603', 0.62, 0, 'multiply');
  ctx.fillStyle = lin(ctx, cx - 100, 0, cx + 100, 0, [[0, '#eef2ec'], [0.6, '#c4d0ce'], [1, '#8fa0a2']]);
  ctx.beginPath(); ctx.ellipse(cx, by, 100, 26, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = 'rgba(30,40,44,0.5)'; ctx.lineWidth = 1.3; ctx.stroke();
  const body = (c) => { c.moveTo(cx - rx, cy); c.bezierCurveTo(cx - rx * 0.95, cy + 116, cx - 176, by - 4, cx - 98, by - 6); c.lineTo(cx + 98, by - 6); c.bezierCurveTo(cx + 176, by - 4, cx + rx * 0.95, cy + 116, cx + rx, cy); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI, false); c.closePath(); };
  ctx.save(); ctx.beginPath(); body(ctx);
  ctx.fillStyle = lin(ctx, cx - rx, 0, cx + rx, 0, [[0, '#fcfdf8'], [0.3, '#f1f4ee'], [0.7, '#d0dad7'], [1, '#a3b3b4']]); ctx.fill(); ctx.clip();
  ctx.strokeStyle = BLUE; ctx.lineWidth = 2.4; ctx.globalAlpha = 0.8;
  ctx.beginPath(); ctx.ellipse(cx, cy + 6, rx - 6, ry + 12, 0, 0.1, Math.PI - 0.1); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy + 8, rx - 12, ry + 22, 0, 0.1, Math.PI - 0.1); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy + 4, rx - 80, ry + 118, 0, 0.5, Math.PI - 0.5); ctx.stroke();
  ctx.globalAlpha = 1;
  for (const [u, s] of [[-0.6, 26], [0, 34], [0.6, 26]]) lotus(ctx, cx + u * rx * 0.86, cy + 86 + Math.abs(u) * -8, s, 1);
  for (let i = 0; i < 9; i++) { const u = -0.9 + i * 0.225; scroll(ctx, cx + u * rx * 0.95, cy + 82 + Math.abs(u) * -14 + (i % 2) * 20, 15, i % 2 ? 1 : -1, 0.7, 30 + i); }
  ctx.fillStyle = lin(ctx, 0, cy + 40, 0, by, [[0, 'rgba(20,10,4,0)'], [1, 'rgba(20,10,4,0.3)']]); ctx.fillRect(cx - rx, cy, rx * 2, 200);
  ctx.restore();
  ctx.strokeStyle = 'rgba(26,36,40,0.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); body(ctx); ctx.stroke();
  // 碗内壁与汤
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.2832);
  ctx.fillStyle = lin(ctx, 0, cy - ry, 0, cy + ry, [[0, '#c9d4d0'], [0.5, '#e9eee8'], [1, '#fbfcf6']]); ctx.fill();
  ctx.strokeStyle = '#fdfdf9'; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = BLUE; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.ellipse(cx, cy, rx - 9, ry - 4, 0, 0, 6.2832); ctx.stroke(); ctx.globalAlpha = 1;
  const sx = rx - 30, sy = ry - 14, s0 = cy + 12;
  ctx.beginPath(); ctx.ellipse(cx, s0, sx, sy, 0, 0, 6.2832);
  ctx.fillStyle = lin(ctx, 0, s0 - sy, 0, s0 + sy, [[0, '#d3bd80'], [0.5, '#ecdcae'], [1, '#f6ecc6']]); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, s0, sx, sy, 0, 0, 6.2832); ctx.clip();
  ctx.translate(cx, s0); ctx.scale(1, sy / sx);
  const rnd = mulberry32(77);
  softBlob(ctx, -10, 6, 200, 190, '#fffae6', 0.5, 0);
  softBlob(ctx, 60, 30, 150, 120, '#fff6d6', 0.4, 0);
  for (let i = 0; i < 130; i++) { // 银丝豆腐
    const a = rnd() * 6.2832, r = Math.sqrt(rnd()) * 250, x = Math.cos(a) * r, y = Math.sin(a) * r, L = 60 + rnd() * 150, b = a + 1.2 + rnd() * 1.6;
    ctx.strokeStyle = `rgba(255,253,244,${0.55 + rnd() * 0.4})`; ctx.lineWidth = 1.2 + rnd() * 1.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(b) * L * 0.5 + (rnd() - 0.5) * 40, y + Math.sin(b) * L * 0.5 + (rnd() - 0.5) * 40, x + Math.cos(b) * L, y + Math.sin(b) * L); ctx.stroke();
  }
  for (let i = 0; i < 34; i++) { // 嫩绿青菜丝
    const a = rnd() * 6.2832, r = Math.sqrt(rnd()) * 230, x = Math.cos(a) * r, y = Math.sin(a) * r, L = 30 + rnd() * 60, b = rnd() * 6.2832;
    ctx.strokeStyle = rnd() < 0.5 ? '#7fb466' : '#5c9a4a'; ctx.lineWidth = 3 + rnd() * 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(b) * L * 0.5, y + Math.sin(b) * L * 0.5 + 8, x + Math.cos(b) * L, y + Math.sin(b) * L); ctx.stroke();
  }
  for (let i = 0; i < 26; i++) { // 火腿朱红细丝
    const a = rnd() * 6.2832, r = Math.sqrt(rnd()) * 220, x = Math.cos(a) * r, y = Math.sin(a) * r, L = 16 + rnd() * 40, b = rnd() * 6.2832;
    ctx.strokeStyle = rnd() < 0.5 ? '#c8452e' : '#dc6a48'; ctx.lineWidth = 2.4 + rnd() * 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(b) * L, y + Math.sin(b) * L); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(120,90,40,0.4)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, s0, sx, sy, 0, 0, 6.2832); ctx.stroke();
  for (const [dx, dy, r] of [[-70, -150, 110], [40, -190, 130], [150, -140, 90]]) softBlob(ctx, cx + dx, cy + dy, r, r * 1.3, '#fff8e8', 0.1, 0, 'screen');
}
function eelPlate(ctx, cx, cy) { // 软兜长鱼
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.06);
  softBlob(ctx, 40, 36, 300, 80, '#0e0603', 0.6, 0, 'multiply');
  ctx.beginPath(); ctx.ellipse(0, 0, 262, 92, 0, 0, 6.2832);
  ctx.fillStyle = lin(ctx, -262, 0, 262, 0, [[0, '#fcfdf8'], [0.4, '#eef2ec'], [1, '#a9b8b9']]); ctx.fill();
  ctx.save(); ctx.clip();
  for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.2832; scroll(ctx, Math.cos(a) * 226, Math.sin(a) * 78, 15, i % 2 ? 1 : -1, 0.7, 50 + i); }
  ctx.restore();
  ctx.strokeStyle = BLUE; ctx.lineWidth = 2; ctx.globalAlpha = 0.8;
  ctx.beginPath(); ctx.ellipse(0, 0, 254, 87, 0, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 196, 64, 0, 0, 6.2832); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.ellipse(0, 4, 196, 64, 0, 0, 6.2832);
  ctx.fillStyle = lin(ctx, 0, -60, 0, 70, [[0, '#d5dedb'], [1, '#f7f9f4']]); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6, 10, 150, 46, 0, 0, 6.2832); ctx.fillStyle = 'rgba(150,74,28,0.55)'; ctx.fill();
  const rnd = mulberry32(19);
  for (let i = 0; i < 7; i++) { // 长鱼
    const y = -34 + i * 11, pts = [];
    for (let k = 0; k <= 6; k++) { const x = -150 + k * 50 + (rnd() - 0.5) * 16; pts.push([x, y + Math.sin(k * 1.3 + i) * 14 + (rnd() - 0.5) * 6]); }
    ribbon(ctx, pts, 17, 9, { color: i % 2 ? '#8a431e' : '#6e3316', seed: 90 + i, outline: 1.2, outlineColor: '#2e1206' });
    inkLine(ctx, pts.map(p => [p[0], p[1] - 3]), { w: 3, color: '#f0b56c', alpha: 0.6, seed: 100 + i, jitter: 0.3, press: 1 });
    inkLine(ctx, pts.map(p => [p[0], p[1] - 5]), { w: 1.2, color: '#fff0c8', alpha: 0.5, seed: 110 + i, jitter: 0.2, press: 1 });
  }
  for (let i = 0; i < 30; i++) { // 蒜苗
    const x = (rnd() - 0.5) * 270, y = -30 + rnd() * 62, L = 16 + rnd() * 30, b = (rnd() - 0.5) * 1.4;
    ctx.strokeStyle = rnd() < 0.5 ? '#8fc264' : '#5f9f48'; ctx.lineWidth = 3 + rnd() * 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(b) * L, y + Math.sin(b) * L); ctx.stroke();
  }
  ctx.restore();
}
function steamer(ctx, cx, cy) { // 小竹笼 · 文楼汤包
  const rx = 150, ry = 50, hh = 100;
  softBlob(ctx, cx + 40, cy + hh + 20, 220, 56, '#0e0603', 0.6, 0, 'multiply');
  ctx.beginPath(); ctx.moveTo(cx - rx, cy); ctx.lineTo(cx - rx, cy + hh); ctx.ellipse(cx, cy + hh, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + rx, cy); ctx.closePath();
  ctx.fillStyle = lin(ctx, cx - rx, 0, cx + rx, 0, [[0, '#dcb77a'], [0.4, '#c49a5c'], [1, '#7d5a2e']]); ctx.fill();
  ctx.save(); ctx.clip();
  for (let i = 1; i <= 5; i++) { ctx.strokeStyle = 'rgba(70,44,18,0.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy + hh * i / 5, rx, ry, 0, 0, Math.PI); ctx.stroke(); ctx.strokeStyle = 'rgba(246,220,160,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, cy + hh * i / 5 - 3, rx, ry, 0, 0, Math.PI); ctx.stroke(); }
  for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI, x = cx + Math.cos(a) * rx; ctx.strokeStyle = 'rgba(70,44,18,0.3)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, cy + Math.sin(a) * ry); ctx.lineTo(x, cy + hh + Math.sin(a) * ry); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(40,24,10,0.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - rx, cy); ctx.lineTo(cx - rx, cy + hh); ctx.ellipse(cx, cy + hh, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + rx, cy); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.2832); ctx.fillStyle = '#6a4a26'; ctx.fill(); ctx.strokeStyle = '#e6c98e'; ctx.lineWidth = 7; ctx.stroke(); ctx.strokeStyle = 'rgba(40,24,10,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy + 6, rx - 12, ry - 8, 0, 0, 6.2832); ctx.fillStyle = '#3d2a16'; ctx.fill();
  // 汤包：莹白薄皮，隐约透出琥珀汤汁
  const bx = cx, byy = cy - 34;
  ctx.beginPath(); ctx.moveTo(bx - 104, cy + 12); ctx.bezierCurveTo(bx - 118, byy - 30, bx - 60, byy - 76, bx, byy - 82); ctx.bezierCurveTo(bx + 60, byy - 76, bx + 118, byy - 30, bx + 104, cy + 12); ctx.ellipse(bx, cy + 12, 104, 30, 0, 0, Math.PI, false); ctx.closePath();
  const g = ctx.createRadialGradient(bx - 30, byy - 40, 10, bx, byy, 130);
  g.addColorStop(0, '#fffefa'); g.addColorStop(0.55, '#f6f0e0'); g.addColorStop(1, '#d9cdb4');
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip();
  softBlob(ctx, bx + 10, cy + 6, 86, 40, '#e8a44a', 0.5, 0);
  softBlob(ctx, bx - 20, cy - 6, 60, 26, '#f2c46a', 0.4, 0);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.2832; inkLine(ctx, [[bx + Math.cos(a) * 8, byy - 76], [bx + Math.cos(a) * 52, byy - 54], [bx + Math.cos(a) * 98, byy + 6 + Math.sin(a) * 12]], { w: 1.6, color: '#b9a37c', alpha: 0.55, seed: 130 + i, jitter: 0.4, press: 1 }); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(70,52,30,0.55)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(bx, byy - 78, Math.max(0.5, 9), 0, 6.2832); ctx.fillStyle = '#efe6cf'; ctx.fill(); ctx.stroke();
  softBlob(ctx, bx - 36, byy - 50, 44, 26, '#ffffff', 0.5, 0, 'screen');
}
function vinegar(ctx, cx, cy) { // 香醋姜丝
  softBlob(ctx, cx + 14, cy + 16, 100, 26, '#0e0603', 0.55, 0, 'multiply');
  ctx.beginPath(); ctx.ellipse(cx, cy, 84, 30, 0, 0, 6.2832);
  ctx.fillStyle = lin(ctx, cx - 84, 0, cx + 84, 0, [[0, '#fcfdf8'], [0.5, '#eef2ec'], [1, '#a9b8b9']]); ctx.fill();
  ctx.strokeStyle = BLUE; ctx.lineWidth = 1.8; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.ellipse(cx, cy, 76, 26, 0, 0, 6.2832); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.ellipse(cx, cy + 2, 60, 20, 0, 0, 6.2832); ctx.fillStyle = lin(ctx, 0, cy - 18, 0, cy + 22, [[0, '#2a160c'], [1, '#4a2a16']]); ctx.fill();
  const rnd = mulberry32(3);
  for (let i = 0; i < 22; i++) { const x = cx + (rnd() - 0.5) * 70, y = cy + (rnd() - 0.5) * 20, L = 14 + rnd() * 22, b = rnd() * 6.2832; ctx.strokeStyle = rnd() < 0.5 ? '#e9cc72' : '#d4a94a'; ctx.lineWidth = 1.6 + rnd() * 1.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(b) * L, y + Math.sin(b) * L * 0.5); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(cx - 20, cy - 6, 22, 5, -0.1, 0, 6.2832); ctx.fillStyle = 'rgba(255,240,210,0.3)'; ctx.fill();
}
function chopsticks(ctx) { // 乌木象牙筷 + 青瓷筷枕
  const a = [700, 986], b = [1250, 918];
  softBlob(ctx, 980, 990, 300, 22, '#0c0503', 0.5, 0, 'multiply');
  ctx.save(); ctx.translate(846, 956); ctx.rotate(-0.12);
  ctx.beginPath(); ctx.roundRect(-40, -16, 80, 34, 15);
  ctx.fillStyle = lin(ctx, 0, -16, 0, 18, [[0, '#cfe2d2'], [0.5, '#a4c6b0'], [1, '#6d937c']]); ctx.fill();
  ctx.strokeStyle = 'rgba(30,60,44,0.6)'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-8, -7, 26, 4, 0, 0, 6.2832); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fill();
  ctx.restore();
  for (const dy of [0, 16]) {
    const p0 = [a[0], a[1] + dy], p1 = [b[0], b[1] + dy * 0.8];
    ctx.beginPath(); ctx.moveTo(p0[0], p0[1] - 2.5); ctx.lineTo(p1[0], p1[1] - 6); ctx.lineTo(p1[0], p1[1] + 6); ctx.lineTo(p0[0], p0[1] + 2.5); ctx.closePath();
    ctx.fillStyle = lin(ctx, p0[0], 0, p1[0], 0, [[0, '#f3ecd8'], [0.13, '#f3ecd8'], [0.14, '#2a1c16'], [0.6, '#3a261c'], [1, '#1c110c']]); ctx.fill();
    ctx.strokeStyle = 'rgba(10,6,4,0.6)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = 'rgba(190,150,110,0.4)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(p0[0] + 80, p0[1] - 1.5); ctx.lineTo(p1[0] - 10, p1[1] - 3); ctx.stroke();
  }
}
function pewter(ctx, cx, cy) { // 温酒锡壶 + 青瓷酒盏
  softBlob(ctx, cx + 30, cy + 86, 150, 34, '#0e0603', 0.6, 0, 'multiply');
  ctx.strokeStyle = '#5a5f64'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 70, cy - 30); ctx.quadraticCurveTo(cx - 132, cy - 20, cx - 84, cy + 46); ctx.stroke();
  ctx.strokeStyle = '#9aa0a4'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - 74, cy - 34); ctx.quadraticCurveTo(cx - 128, cy - 22, cx - 88, cy + 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 62, cy + 6); ctx.quadraticCurveTo(cx + 124, cy - 6, cx + 132, cy - 62); ctx.lineTo(cx + 118, cy - 64); ctx.quadraticCurveTo(cx + 108, cy - 22, cx + 60, cy - 18); ctx.closePath();
  ctx.fillStyle = lin(ctx, cx + 60, 0, cx + 132, 0, [[0, '#a9aeb2'], [1, '#5c6268']]); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx - 86, cy - 40); ctx.bezierCurveTo(cx - 110, cy + 40, cx - 70, cy + 84, cx, cy + 84); ctx.bezierCurveTo(cx + 70, cy + 84, cx + 110, cy + 40, cx + 86, cy - 40); ctx.closePath();
  ctx.fillStyle = lin(ctx, cx - 96, 0, cx + 96, 0, [[0, '#c6cace'], [0.3, '#e2e5e6'], [0.65, '#8b9196'], [1, '#4a4f55']]); ctx.fill();
  ctx.strokeStyle = 'rgba(24,28,32,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = lin(ctx, cx - 60, 0, cx + 60, 0, [[0, '#b4b9bd'], [0.4, '#d9dcdc'], [1, '#585e64']]); ctx.fillRect(cx - 56, cy - 62, 112, 24);
  ctx.beginPath(); ctx.ellipse(cx, cy - 62, 62, 16, 0, 0, 6.2832); ctx.fillStyle = '#8e9499'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - 50, cy - 64); ctx.quadraticCurveTo(cx, cy - 104, cx + 50, cy - 64); ctx.closePath(); ctx.fillStyle = lin(ctx, cx - 50, 0, cx + 50, 0, [[0, '#cfd3d6'], [1, '#666c72']]); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy - 92, Math.max(0.5, 9), 0, 6.2832); ctx.fillStyle = '#aab0b4'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx - 38, cy + 6, 14, 44, 0.15, 0, 6.2832); ctx.fillStyle = 'rgba(255,255,255,0.34)'; ctx.fill();
  // 青瓷酒盏
  const vx = cx + 190, vy = cy + 58;
  softBlob(ctx, vx + 14, vy + 30, 70, 18, '#0e0603', 0.55, 0, 'multiply');
  ctx.beginPath(); ctx.moveTo(vx - 50, vy - 20); ctx.bezierCurveTo(vx - 46, vy + 20, vx - 24, vy + 30, vx - 20, vy + 30); ctx.lineTo(vx + 20, vy + 30); ctx.bezierCurveTo(vx + 24, vy + 30, vx + 46, vy + 20, vx + 50, vy - 20); ctx.closePath();
  ctx.fillStyle = lin(ctx, vx - 50, 0, vx + 50, 0, [[0, '#d4e6d6'], [0.4, '#a9cab2'], [1, '#6a9079']]); ctx.fill(); ctx.strokeStyle = 'rgba(30,60,44,0.6)'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(vx, vy - 20, 50, 15, 0, 0, 6.2832); ctx.fillStyle = lin(ctx, 0, vy - 35, 0, vy - 5, [[0, '#8fb39a'], [1, '#e2f0e2']]); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(vx, vy - 17, 40, 10, 0, 0, 6.2832); ctx.fillStyle = 'rgba(214,170,96,0.75)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(vx - 14, vy - 19, 14, 3, 0, 0, 6.2832); ctx.fillStyle = 'rgba(255,250,230,0.5)'; ctx.fill();
}
export default {
  async draw(ctx, w, h) {
    wall(ctx);
    windowView(ctx, 1080, 70, 1840, 470);
    lattice(ctx, 1080, 70, 1300, 470); lattice(ctx, 1300, 70, 1440, 470, 16);
    ctx.strokeStyle = '#23140e'; ctx.lineWidth = 22; ctx.strokeRect(1069, 59, 782, 422);
    ctx.fillStyle = '#2a1a12'; ctx.fillRect(1040, 480, 840, 18);
    table(ctx);
    pewter(ctx, 300, 610);
    steamer(ctx, 1540, 640);
    bowl(ctx, 960, 690);
    eelPlate(ctx, 440, 820);
    vinegar(ctx, 1340, 880);
    chopsticks(ctx);
    softBlob(ctx, 760, 470, 420, 160, '#ffdca4', 0.16, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 37, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.68, strength: 0.46, color: '#160c07' });
  },
};
