// 江左补卷录 · 海陵书院 —— 泰州安定书院 / 崇儒祠 · 百姓日用即道案头（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, brickField, foliage, tree } from '../lib/gongbi.js';

const W = 1920, H = 1080, X0 = 330, X1 = 1590, Y0 = 84, Y1 = 556, DY = 644;
const poly = (c, pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
const lin = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rect = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };

function courtyard(c) { // 雨后苍翠庭院：古柏、白墙青瓦回廊、青石水池
  const rnd = mulberry32(41);
  rect(c, X0, Y0, X1 - X0, Y1 - Y0, lin(c, 0, Y0, 0, Y1, [[0, '#e8eee4'], [0.5, '#d6e3d8'], [1, '#c3d6c8']]));
  softBlob(c, 1180, 170, 440, 170, '#fff8e2', 0.6, 0, 'screen');
  poly(c, [[X0, 310], [X0, 252], [560, 216], [820, 248], [1120, 208], [1400, 242], [X1, 218], [X1, 310]]);
  c.fillStyle = 'rgba(168,196,190,0.45)'; c.fill();
  const wy = 318;
  rect(c, X0, wy, X1 - X0, 130, lin(c, 0, wy, 0, wy + 130, [[0, '#f5f2e8'], [1, '#d9d5c6']]));
  c.strokeStyle = 'rgba(110,124,116,0.22)'; c.lineWidth = 1.2;
  for (let i = 0; i < 40; i++) { const px = X0 + rnd() * (X1 - X0), py = wy + 6 + rnd() * 20; c.beginPath(); c.moveTo(px, py); c.lineTo(px + (rnd() - 0.5) * 3, py + 30 + rnd() * 80); c.stroke(); }
  rect(c, X0, wy - 36, X1 - X0, 38, lin(c, 0, wy - 36, 0, wy + 2, [[0, '#2c373c'], [1, '#4a575d']]));
  for (let x = X0; x < X1; x += 9) { c.strokeStyle = 'rgba(14,18,22,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, wy - 36); c.lineTo(x, wy + 2); c.stroke(); c.strokeStyle = 'rgba(170,186,190,0.3)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 2.5, wy - 36); c.lineTo(x + 2.5, wy + 2); c.stroke(); }
  rect(c, X0, wy - 40, X1 - X0, 6, '#1c2529');
  for (let x = X0 + 4; x < X1; x += 9) { c.fillStyle = 'rgba(150,166,170,0.55)'; c.beginPath(); c.arc(x, wy + 2, 2.6, 0, 6.2832); c.fill(); }
  for (let x = X0 + 70; x < X1; x += 176) rect(c, x, wy + 2, 17, 128, lin(c, x, 0, x + 17, 0, [[0, '#6a3e2a'], [1, '#3a2016']]));
  rect(c, X0, wy + 102, X1 - X0, 7, '#4e2c1e');
  for (let x = X0 + 20; x < X1; x += 26) rect(c, x, wy + 109, 4, 21, '#4e2c1e');
  rect(c, X0, wy + 128, X1 - X0, 8, 'rgba(40,48,44,0.3)');
  rect(c, X0, wy + 130, X1 - X0, Y1 - wy - 130, lin(c, 0, wy + 130, 0, Y1, [[0, '#a3b09e'], [1, '#7c8c7c']]));
  c.strokeStyle = 'rgba(50,62,54,0.3)'; c.lineWidth = 1;
  for (let j = 0; j < 6; j++) { const y = wy + 138 + j * 18; c.beginPath(); c.moveTo(X0, y); c.lineTo(X1, y); c.stroke(); }
  for (let i = 0; i < 26; i++) { const x = X0 + rnd() * (X1 - X0), y = wy + 136 + rnd() * 96; softBlob(c, x, y, 14 + rnd() * 26, 4 + rnd() * 6, '#6f8f58', 0.4); }
  // 青石水池一角
  const px0 = 1090, py0 = 472;
  poly(c, [[px0 + 30, py0], [X1 + 10, py0 - 6], [X1 + 10, Y1 + 10], [px0 - 40, Y1 + 10]]);
  c.fillStyle = lin(c, 0, py0, 0, Y1, [[0, '#9cbdb4'], [1, '#5c8880']]); c.fill();
  c.strokeStyle = 'rgba(255,255,250,0.3)'; c.lineWidth = 1.2;
  for (let i = 0; i < 16; i++) { const y = py0 + 8 + rnd() * 70, x = px0 + 40 + rnd() * 380, L = 20 + rnd() * 50; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y); c.stroke(); }
  c.strokeStyle = '#b3bab2'; c.lineWidth = 15; c.lineJoin = 'round'; c.beginPath(); c.moveTo(X1 + 10, py0 - 6); c.lineTo(px0 + 30, py0); c.lineTo(px0 - 40, Y1 + 10); c.stroke();
  c.strokeStyle = 'rgba(40,50,48,0.5)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(X1 + 10, py0 + 2); c.lineTo(px0 + 30, py0 + 8); c.lineTo(px0 - 40, Y1 + 18); c.stroke();
  for (const [lx, ly, r, col] of [[1236, 522, 26, '#5f8a56'], [1330, 506, 20, '#7c9266'], [1440, 532, 30, '#567f50'], [1540, 512, 22, '#86a070']]) {
    c.fillStyle = col; c.beginPath(); c.ellipse(lx, ly, r, r * 0.36, 0, 0.3, 6.1); c.fill();
    c.strokeStyle = 'rgba(30,50,30,0.4)'; c.lineWidth = 1; c.stroke();
  }
  // 苍劲古柏
  const pal = ['#1c3526', '#2a4c36', '#3c6646', '#568056'];
  tree(c, [[640, 566], [624, 470], [662, 384], [630, 292], [670, 208]], 46, 12, { color: '#4e4034', seed: 3, barkN: 70, light: '#93806a' });
  tree(c, [[640, 388], [566, 336], [498, 306]], 17, 5, { color: '#4e4034', seed: 5, barkN: 20 });
  tree(c, [[652, 300], [730, 252], [806, 238]], 15, 4, { color: '#4e4034', seed: 7, barkN: 20 });
  tree(c, [[634, 446], [716, 414], [786, 424]], 12, 4, { color: '#4e4034', seed: 9, barkN: 16 });
  for (const [fx, fy, rx, ry, n, sd] of [[500, 296, 112, 58, 240, 11], [700, 216, 152, 70, 320, 13], [812, 248, 92, 46, 170, 17], [600, 330, 88, 40, 150, 19], [776, 414, 74, 34, 120, 23]])
    foliage(c, fx, fy, rx, ry, { count: n, palette: pal, size: [9, 17], seed: sd, vein: 0.12, shade: 0.2, bias: 0.6 });
  mist(c, W, [300, 430], { color: '#f4f4ea', alpha: 0.34, count: 12, seed: 6, x0: X0, x1: X1, rxMin: 160, rxMax: 380, ryMin: 10, ryMax: 26 });
}
function lattice(c) { // 冰裂格侧窗 + 套方格楣窗
  const wood = '#4a3222', hi = 'rgba(200,160,108,0.38)';
  const seg = (a, b) => {
    c.strokeStyle = wood; c.lineWidth = 5; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    c.strokeStyle = hi; c.lineWidth = 1; c.beginPath(); c.moveTo(a[0] - 1.6, a[1] - 1.6); c.lineTo(b[0] - 1.6, b[1] - 1.6); c.stroke();
  };
  const panel = (x0, y0, x1, y1, cols, rows, seed) => {
    const rnd = mulberry32(seed), pts = [];
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
      const edge = i === 0 || j === 0 || i === cols || j === rows;
      pts.push([x0 + (x1 - x0) * i / cols + (edge ? 0 : (rnd() - 0.5) * (x1 - x0) / cols * 0.72), y0 + (y1 - y0) * j / rows + (edge ? 0 : (rnd() - 0.5) * (y1 - y0) / rows * 0.72)]);
    }
    const at = (i, j) => pts[j * (cols + 1) + i];
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
      if (i < cols) seg(at(i, j), at(i + 1, j));
      if (j < rows) seg(at(i, j), at(i, j + 1));
      if (i < cols && j < rows && rnd() < 0.55) seg(at(i, j), at(i + 1, j + 1));
    }
  };
  panel(X0, 184, 566, Y1, 4, 8, 5); panel(1354, 184, X1, Y1, 4, 8, 9);
  const by1 = 172, mid = (Y0 + by1) / 2;
  c.strokeStyle = wood; c.lineWidth = 5;
  for (let x = X0 + 4; x < X1 - 30; x += 56) {
    c.strokeRect(x + 8, Y0 + 9, 40, by1 - Y0 - 18); c.strokeRect(x + 19, Y0 + 21, 18, by1 - Y0 - 42);
    c.beginPath(); c.moveTo(x, mid); c.lineTo(x + 8, mid); c.moveTo(x + 48, mid); c.lineTo(x + 56, mid); c.stroke();
  }
  rect(c, 560, Y0, 14, Y1 - Y0, wood); rect(c, 1346, Y0, 14, Y1 - Y0, wood); rect(c, X0, by1, X1 - X0, 12, wood);
  c.strokeStyle = hi; c.lineWidth = 1.4; c.strokeRect(560.5, Y0, 13, Y1 - Y0); c.strokeRect(1346.5, Y0, 13, Y1 - Y0);
  c.strokeStyle = '#2c1c12'; c.lineWidth = 3; c.strokeRect(X0 - 1.5, Y0 - 1.5, X1 - X0 + 3, Y1 - Y0 + 3);
}
function glyphs(c, rnd, a, b, n, s) { // 抽象墨点韵律（绝非文字）
  for (let i = 0; i < n; i++) {
    if (rnd() < 0.12) continue;
    const t = (i + 0.5) / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, k = 3 + Math.floor(rnd() * 3);
    for (let j = 0; j < k; j++) {
      const r = Math.max(0.7, s * (0.07 + rnd() * 0.06));
      c.beginPath(); c.ellipse(x + (rnd() - 0.5) * s * 0.85, y + (rnd() - 0.5) * s * 0.75, r * (0.7 + rnd() * 0.9), r * 0.7, rnd() * 3, 0, 6.2832); c.fill();
    }
  }
}
function book(c, cx, cy, w, h, seed, rot) { // 摊开的线装古籍：红栏界格 + 抽象墨点
  const rnd = mulberry32(seed);
  c.save(); c.translate(cx, cy); c.rotate(rot);
  const tl = [-w * 0.46, -h * 0.5], tr = [w * 0.46, -h * 0.5], br = [w * 0.5, h * 0.5], bl = [-w * 0.5, h * 0.5];
  softBlob(c, 0, h * 0.5, w * 0.58, h * 0.18, '#180804', 0.5, 0);
  poly(c, [[tl[0] - 8, tl[1] - 6], [tr[0] + 8, tr[1] - 6], [br[0] + 12, br[1] + 8], [bl[0] - 12, bl[1] + 8]]); c.fillStyle = '#34424e'; c.fill();
  const page = (p0, p1, p2, p3) => {
    poly(c, [p0, p1, p2, p3]); c.fillStyle = lin(c, p0[0], 0, p1[0], 0, [[0, '#e4d2a4'], [0.5, '#f3e8c8'], [1, '#e0ce9c']]); c.fill();
    c.save(); c.clip();
    const n = 9, L = (u) => [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u], R = (u) => [p3[0] + (p2[0] - p3[0]) * u, p3[1] + (p2[1] - p3[1]) * u];
    c.strokeStyle = 'rgba(176,58,40,0.62)'; c.lineWidth = 1.1;
    for (let i = 0; i <= n; i++) { const u = 0.06 + i / n * 0.88, a = L(u), b = R(u); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    c.lineWidth = 2;
    for (const v of [0.06, 0.94]) { const a = [p0[0] + (p3[0] - p0[0]) * v, p0[1] + (p3[1] - p0[1]) * v], b = [p1[0] + (p2[0] - p1[0]) * v, p1[1] + (p2[1] - p1[1]) * v]; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    c.fillStyle = 'rgba(36,30,24,0.84)';
    for (let i = 0; i < n; i++) {
      const u0 = 0.06 + i / n * 0.88, u1 = 0.06 + (i + 1) / n * 0.88, a = L((u0 + u1) / 2), b = R((u0 + u1) / 2), dh = b[1] - a[1];
      glyphs(c, rnd, [a[0], a[1] + dh * 0.1], [b[0], b[1] - dh * 0.06], 14, (u1 - u0) * (p1[0] - p0[0]) * 0.8);
    }
    c.restore();
  };
  page(tl, [0, -h * 0.47], [0, h * 0.5], bl); page([0, -h * 0.47], tr, br, [0, h * 0.5]);
  c.strokeStyle = 'rgba(70,50,24,0.5)'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -h * 0.47); c.lineTo(0, h * 0.5); c.stroke();
  c.strokeStyle = 'rgba(238,230,208,0.92)'; c.lineWidth = 1.6;
  for (let i = 0; i < 5; i++) { const y = -h * 0.4 + i * h * 0.2; c.beginPath(); c.moveTo(-5, y); c.lineTo(5, y); c.stroke(); }
  c.restore();
}
function weight(c, x, y, w) { // 素面竹节镇纸
  softBlob(c, x, y + 12, w * 0.56, 9, '#180804', 0.5, 0);
  c.beginPath(); c.roundRect(x - w / 2, y - 9, w, 18, 9); c.fillStyle = lin(c, 0, y - 9, 0, y + 9, [[0, '#dccc8c'], [0.5, '#b8a262'], [1, '#84703e']]); c.fill();
  c.strokeStyle = 'rgba(50,40,18,0.7)'; c.lineWidth = 1.4;
  for (const u of [0.22, 0.5, 0.78]) { const px = x - w / 2 + w * u; c.beginPath(); c.moveTo(px, y - 9); c.lineTo(px, y + 9); c.stroke(); }
  c.strokeStyle = 'rgba(255,250,220,0.55)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - w / 2 + 8, y - 5); c.lineTo(x + w / 2 - 8, y - 5); c.stroke();
}
function teapot(c, x, y, s) { // 粗陶茶壶
  const rnd = mulberry32(5);
  softBlob(c, x, y + s * 0.66, s * 1.3, s * 0.2, '#160804', 0.5, 0);
  c.strokeStyle = '#4a3426'; c.lineWidth = s * 0.13; c.lineCap = 'round'; c.beginPath(); c.ellipse(x - s * 0.98, y - s * 0.02, s * 0.3, s * 0.36, 0, 0.6, 5.7); c.stroke();
  c.beginPath(); c.moveTo(x + s * 0.72, y - s * 0.02); c.quadraticCurveTo(x + s * 1.2, y - s * 0.06, x + s * 1.36, y - s * 0.44); c.lineTo(x + s * 1.2, y - s * 0.46); c.quadraticCurveTo(x + s * 1.02, y - s * 0.22, x + s * 0.7, y - s * 0.26); c.closePath();
  c.fillStyle = lin(c, 0, y - s * 0.5, 0, y + s * 0.2, [[0, '#8a6a52'], [1, '#4e382a']]); c.fill();
  c.beginPath(); c.ellipse(x, y, s, s * 0.72, 0, 0, 6.2832); c.fillStyle = lin(c, x - s, y - s * 0.7, x + s, y + s * 0.7, [[0, '#96745a'], [0.5, '#6e503c'], [1, '#3e2a1e']]); c.fill();
  for (let i = 0; i < 60; i++) { const a = rnd() * 6.2832, r = Math.sqrt(rnd()) * 0.9; c.fillStyle = rnd() < 0.5 ? 'rgba(30,20,14,0.35)' : 'rgba(220,190,160,0.3)'; c.beginPath(); c.arc(x + Math.cos(a) * r * s, y + Math.sin(a) * r * s * 0.72, Math.max(0.6, 1 + rnd() * 1.4), 0, 6.2832); c.fill(); }
  c.beginPath(); c.ellipse(x, y - s * 0.6, s * 0.5, s * 0.16, 0, 0, 6.2832); c.fillStyle = '#7e5e48'; c.fill(); c.strokeStyle = 'rgba(30,18,10,0.6)'; c.lineWidth = 1.4; c.stroke();
  c.beginPath(); c.arc(x, y - s * 0.76, s * 0.1, 0, 6.2832); c.fillStyle = '#5c4232'; c.fill();
  c.strokeStyle = 'rgba(255,236,210,0.3)'; c.lineWidth = s * 0.07; c.beginPath(); c.ellipse(x, y, s * 0.82, s * 0.56, 0, 3.5, 4.6); c.stroke();
}
function bowl(c, x, y, s) { // 青白瓷粗碗 + 热气
  softBlob(c, x, y + s * 0.46, s * 1.15, s * 0.2, '#160804', 0.5, 0);
  c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s * 0.82, y + s * 0.62, x - s * 0.3, y + s * 0.66); c.lineTo(x + s * 0.3, y + s * 0.66); c.quadraticCurveTo(x + s * 0.82, y + s * 0.62, x + s, y); c.closePath();
  c.fillStyle = lin(c, x - s, 0, x + s, 0, [[0, '#eef3ec'], [0.5, '#d4e0d8'], [1, '#9fb4aa']]); c.fill();
  c.beginPath(); c.ellipse(x, y, s, s * 0.28, 0, 0, 6.2832); c.fillStyle = '#e8eee8'; c.fill(); c.strokeStyle = 'rgba(70,96,88,0.6)'; c.lineWidth = 1.2; c.stroke();
  c.beginPath(); c.ellipse(x, y + s * 0.04, s * 0.84, s * 0.2, 0, 0, 6.2832); c.fillStyle = lin(c, 0, y - s * 0.16, 0, y + s * 0.24, [[0, '#c79a4a'], [1, '#8a5e26']]); c.fill();
  c.strokeStyle = 'rgba(255,246,220,0.6)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(x - s * 0.2, y + s * 0.02, s * 0.3, s * 0.06, 0, 0, 6.2832); c.stroke();
  for (let i = 0; i < 3; i++) { const sx = x + (i - 1) * s * 0.34; inkLine(c, [[sx, y - s * 0.1], [sx + s * 0.14, y - s * 0.7], [sx - s * 0.1, y - s * 1.3], [sx + s * 0.1, y - s * 1.9]], { w: s * 0.12, color: '#fbf8ee', alpha: 0.34, seed: i + 3, jitter: 0.6, taper: 1 }); }
}
function vase(c, x, y, s) { // 白瓷花瓶 + 淡绿麦穗与野菊
  softBlob(c, x, y + s * 0.22, s * 0.85, s * 0.16, '#160804', 0.5, 0);
  const stems = [[x - s * 0.05, y - s * 2.5, -0.22, 'wheat'], [x + s * 0.12, y - s * 2.75, 0.16, 'wheat'], [x - s * 0.34, y - s * 2.1, -0.5, 'mum'], [x + s * 0.36, y - s * 2.2, 0.42, 'mum']];
  for (const [ex, ey, lean, kind] of stems) {
    const mx = x + (ex - x) * 0.4 + lean * s * 0.5, my = y - s * 1.4;
    c.strokeStyle = kind === 'wheat' ? '#a9b86a' : '#5f7a44'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y - s * 0.9); c.quadraticCurveTo(mx, my, ex, ey); c.stroke();
    if (kind === 'wheat') {
      for (let i = 0; i < 12; i++) {
        const t = i / 11, px = mx + (ex - mx) * (0.35 + t * 0.65), py = my + (ey - my) * (0.35 + t * 0.65);
        c.fillStyle = i % 2 ? '#c3cf88' : '#aebd72';
        for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(px + sd * s * 0.05, py, s * 0.05, s * 0.1, sd * 0.5, 0, 6.2832); c.fill(); }
      }
      c.strokeStyle = '#c3cf88'; c.lineWidth = 1;
      for (let i = 0; i < 8; i++) { const t = i / 7, px = mx + (ex - mx) * (0.4 + t * 0.6), py = my + (ey - my) * (0.4 + t * 0.6); c.beginPath(); c.moveTo(px, py); c.lineTo(px + (i % 2 ? 1 : -1) * s * 0.14, py - s * 0.26); c.stroke(); }
    } else {
      c.fillStyle = '#f6f1dc';
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; c.beginPath(); c.ellipse(ex + Math.cos(a) * s * 0.13, ey + Math.sin(a) * s * 0.1, s * 0.1, s * 0.04, a, 0, 6.2832); c.fill(); }
      c.fillStyle = '#e6c044'; c.beginPath(); c.arc(ex, ey, s * 0.07, 0, 6.2832); c.fill();
    }
  }
  c.beginPath(); c.moveTo(x - s * 0.2, y - s * 1.02); c.quadraticCurveTo(x - s * 0.16, y - s * 0.7, x - s * 0.46, y - s * 0.36); c.quadraticCurveTo(x - s * 0.66, y + s * 0.1, x - s * 0.3, y + s * 0.2); c.lineTo(x + s * 0.3, y + s * 0.2); c.quadraticCurveTo(x + s * 0.66, y + s * 0.1, x + s * 0.46, y - s * 0.36); c.quadraticCurveTo(x + s * 0.16, y - s * 0.7, x + s * 0.2, y - s * 1.02); c.closePath();
  c.fillStyle = lin(c, x - s * 0.6, 0, x + s * 0.6, 0, [[0, '#fbfaf4'], [0.45, '#e9eee8'], [1, '#aebdb6']]); c.fill();
  c.strokeStyle = 'rgba(70,90,84,0.5)'; c.lineWidth = 1.2; c.stroke();
  c.beginPath(); c.ellipse(x, y - s * 1.02, s * 0.2, s * 0.06, 0, 0, 6.2832); c.fillStyle = '#8fa39a'; c.fill(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = s * 0.05; c.beginPath(); c.moveTo(x - s * 0.3, y - s * 0.2); c.quadraticCurveTo(x - s * 0.42, y, x - s * 0.26, y + s * 0.08); c.stroke();
}
function inkset(c, x, y) { // 端砚 + 兼毫毛笔
  softBlob(c, x, y + 38, 160, 22, '#160804', 0.5, 0);
  poly(c, [[x - 104, y - 22], [x + 104, y - 26], [x + 118, y + 24], [x - 116, y + 30]]); c.fillStyle = lin(c, 0, y - 26, 0, y + 30, [[0, '#4a3e48'], [1, '#221a20']]); c.fill();
  poly(c, [[x - 116, y + 30], [x + 118, y + 24], [x + 118, y + 40], [x - 116, y + 46]]); c.fillStyle = '#1a1216'; c.fill();
  c.beginPath(); c.ellipse(x - 10, y - 2, 76, 17, -0.02, 0, 6.2832); c.fillStyle = '#0e0a0c'; c.fill();
  c.strokeStyle = 'rgba(190,180,200,0.35)'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(x - 24, y - 6, 40, 6, -0.02, 3.4, 5.6); c.stroke();
  c.strokeStyle = '#8a6c3c'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 150, y + 62); c.lineTo(x + 96, y - 6); c.stroke();
  c.strokeStyle = '#c2a468'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 150, y + 62); c.lineTo(x + 96, y - 6); c.stroke();
  c.strokeStyle = 'rgba(60,40,20,0.7)'; c.lineWidth = 1.4;
  for (let i = 1; i < 6; i++) { const u = i / 6, px = x - 150 + 246 * u, py = y + 62 - 68 * u; c.beginPath(); c.moveTo(px - 2, py - 4); c.lineTo(px + 2, py + 4); c.stroke(); }
  c.beginPath(); c.moveTo(x + 96, y - 12); c.quadraticCurveTo(x + 130, y - 14, x + 150, y + 2); c.quadraticCurveTo(x + 124, y + 2, x + 100, y); c.closePath();
  c.fillStyle = lin(c, x + 96, 0, x + 150, 0, [[0, '#d8d2c4'], [0.5, '#6a6258'], [1, '#1c1814']]); c.fill();
}

export default {
  async draw(ctx) {
    const rnd = mulberry32(7);
    brickField(ctx, (u, v) => [u * W, v * DY], 38, 17, { seed: 3, palette: ['#8b9694', '#7f8b8a', '#95a09c', '#768283'], mortar: '#a9b1ab', gap: 0.07, speck: 0.35, edgeLight: 0.22 });
    rect(ctx, X0 - 24, Y0 - 24, X1 - X0 + 48, Y1 - Y0 + 48, lin(ctx, 0, Y0 - 24, 0, Y1 + 24, [[0, '#5a3e2a'], [1, '#33211a']]));
    ctx.save(); ctx.beginPath(); ctx.rect(X0, Y0, X1 - X0, Y1 - Y0); ctx.clip(); courtyard(ctx); ctx.restore();
    lattice(ctx);
    rect(ctx, X0 - 44, Y1 + 24, X1 - X0 + 88, 18, lin(ctx, 0, Y1 + 24, 0, Y1 + 42, [[0, '#7a5638'], [1, '#3c281a']]));
    rect(ctx, X0 - 44, Y1 + 42, X1 - X0 + 88, 10, 'rgba(20,24,24,0.35)');
    // 红木长书案
    rect(ctx, 0, DY, W, H - DY, lin(ctx, 0, DY, 0, H, [[0, '#7e402c'], [0.35, '#6c3323'], [1, '#3c1810']]));
    for (let i = 0; i < 70; i++) {
      const y = DY + 6 + rnd() * 430;
      inkLine(ctx, [[-20, y], [640, y + (rnd() - 0.5) * 10], [1280, y + (rnd() - 0.5) * 10], [1940, y]], { w: 0.8 + rnd() * 1.6, color: rnd() < 0.5 ? '#2e120c' : '#96583e', alpha: 0.16 + rnd() * 0.2, seed: i + 1, jitter: 1.2, taper: 0.1, step: 12 });
    }
    rect(ctx, 0, DY, W, 5, 'rgba(232,178,136,0.5)'); rect(ctx, 0, DY + 5, W, 16, 'rgba(30,10,6,0.28)');
    // 柔和侧光（无滤镜：多层渐隐多边形）
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let j = 0; j < 6; j++) {
      const w = 1 - j * 0.14;
      poly(ctx, [[960 - 360 * w, Y1], [960 + 360 * w, Y1], [1040 + 620 * w, H], [1040 - 620 * w, H]]);
      ctx.fillStyle = lin(ctx, 0, Y1, 0, H, [[0, 'rgba(255,244,214,0.05)'], [1, 'rgba(255,244,214,0.02)']]); ctx.fill();
    }
    ctx.restore();
    book(ctx, 1210, 900, 400, 200, 31, 0.07);
    book(ctx, 900, 800, 520, 230, 17, -0.04);
    weight(ctx, 900, 706, 250);
    teapot(ctx, 400, 770, 92);
    bowl(ctx, 610, 868, 50); bowl(ctx, 716, 792, 44);
    inkset(ctx, 1470, 838);
    vase(ctx, 1716, 736, 78);
    mist(ctx, W, [DY - 6, DY + 30], { color: '#f6efe0', alpha: 0.18, count: 8, seed: 12, rxMin: 200, rxMax: 460, ryMin: 8, ryMax: 18 });
    grainOverlay(ctx, W, H, { seed: 19, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.76, strength: 0.46, color: '#1a0c08' });
  }
};
