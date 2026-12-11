// 江左补卷录 · 南京金箔锻制工坊 · 暗室浮金 —— 空镜见人（画面无人物、无手、无任何文字）
import { mulberry32 } from '../lib/noise.js';
import { paper, bottomShade, grainOverlay, rgba, hexToRgb } from '../lib/paper.js';
import { softBlob, lightBeam, mist, inkLine, wash, leaf, foliage, tree, brickField, ribbon } from '../lib/gongbi.js';

const LX = 1210; // 灯轴
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[2] === undefined ? s[1] : rgba(s[1], s[2])); return g; };
const rad = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); for (const s of stops) g.addColorStop(s[0], s[2] === undefined ? s[1] : rgba(s[1], s[2])); return g; };
const bil = (q, u, v) => [(1 - u) * (1 - v) * q[0][0] + u * (1 - v) * q[1][0] + u * v * q[2][0] + (1 - u) * v * q[3][0], (1 - u) * (1 - v) * q[0][1] + u * (1 - v) * q[1][1] + u * v * q[2][1] + (1 - u) * v * q[3][1]];

// 鎏金色阶：#7a4f12 → #c88a28 → #f3c95b → #fff6c8
const GR = [[0, hexToRgb('#7a4f12')], [0.34, hexToRgb('#c88a28')], [0.64, hexToRgb('#f3c95b')], [1, hexToRgb('#fff6c8')]];
function gold(t, a = 1) {
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < GR.length; i++) if (t <= GR[i][0]) {
    const p = GR[i - 1], q = GR[i], k = (t - p[0]) / (q[0] - p[0]);
    const m = (j) => Math.round(p[1][j] + (q[1][j] - p[1][j]) * k);
    return 'rgba(' + m(0) + ',' + m(1) + ',' + m(2) + ',' + a + ')';
  }
  return 'rgba(255,246,200,' + a + ')';
}

// 斜二测方块：正面矩形 (x, y, w, h)（x 左缘, y 底边），进深 (dx, dy) 指向右上后方
function box(ctx, x, y, w, h, dx, dy, c) {
  const a = [x, y - h], b = [x + w, y - h], c2 = [x + w + dx, y - h - dy], d = [x + dx, y - h - dy];
  const e = [x + w, y], f = [x + w + dx, y - dy];
  poly(ctx, [a, b, c2, d]); ctx.fillStyle = c.top; ctx.fill();
  poly(ctx, [b, c2, f, e]); ctx.fillStyle = c.side; ctx.fill();
  poly(ctx, [[x, y], e, b, a]); ctx.fillStyle = c.front; ctx.fill();
  return { a, b, c: c2, d, e, f };
}

function star(ctx, x, y, r, a = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, 'rgba(255,250,225,' + a + ')'); g.addColorStop(0.25, 'rgba(255,224,150,' + a * 0.5 + ')'); g.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(255,250,228,' + a * 0.9 + ')'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-r * 1.6, 0); ctx.lineTo(r * 1.6, 0); ctx.moveTo(0, -r * 1.6); ctx.lineTo(0, r * 1.6); ctx.stroke();
  ctx.restore();
}

function flecks(ctx, x0, y0, x1, y1, n, seed) {
  const r = mulberry32(seed);
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), s = 0.5 + r() * r() * 2.2;
    ctx.fillStyle = 'rgba(255,' + (208 + (r() * 38 | 0)) + ',' + (110 + (r() * 70 | 0)) + ',' + (0.45 + r() * 0.55) + ')';
    ctx.beginPath(); ctx.ellipse(x, y, s * 1.5, s * 0.7, r() * 3.14, 0, 6.2832); ctx.fill();
    if (s > 1.9) softBlob(ctx, x, y, s * 5, s * 5, '#ffcf7a', 0.3, 0, 'screen');
  }
}

// 金属箔网格：base(u,v)→[x,y]，hfn(u,v)→抬升像素；按法线光照映射鎏金色阶
function foilMesh(ctx, base, hfn, o = {}) {
  const { N = 30, L = [0.3, 0.45, 0.83], bias = 0.6, gain = 2.2, spec = 0.5, wave = 0, alphaFn = null, vScale = 0.42 } = o;
  const ll = Math.hypot(L[0], L[1], L[2]), lx = L[0] / ll, ly = L[1] / ll, lz = L[2] / ll;
  const hl = Math.hypot(lx, ly - 0.55, lz + 0.83), hx = lx / hl, hy = (ly - 0.55) / hl, hz = (lz + 0.83) / hl;
  const P = [], Hh = [];
  for (let j = 0; j <= N; j++) {
    P.push([]); Hh.push([]);
    for (let i = 0; i <= N; i++) { const u = i / N, v = j / N, p = base(u, v), hh = hfn(u, v); P[j].push([p[0] - hh * 0.2, p[1] - hh]); Hh[j].push(hh); }
  }
  ctx.save(); ctx.lineJoin = 'round';
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = P[j][i], b = P[j][i + 1], c = P[j + 1][i + 1], d = P[j + 1][i];
    const du = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dv = Math.hypot(d[0] - a[0], d[1] - a[1]) / vScale || 1;
    const su = (Hh[j][i + 1] - Hh[j][i]) / du, sv = (Hh[j + 1][i] - Hh[j][i]) / dv;
    let nx = -su, ny = sv, nz = 1; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
    const diff = nx * lx + ny * ly + nz * lz;
    const sp = Math.pow(Math.max(0, nx * hx + ny * hy + nz * hz), 22);
    const u = (i + 0.5) / N, v = (j + 0.5) / N, hh = hfn(u, v);
    let t = bias + gain * (diff - lz) + spec * sp;
    if (wave) t += wave * (hh / 100) * Math.sin(hh * 0.11 + (u - v) * 4.2);
    const col = gold(t, alphaFn ? alphaFn(u, v) : 1);
    ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
  return P;
}
function foilEdge(ctx, P, color, w) {
  const N = P.length - 1; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i <= N; i++) ctx.lineTo(P[0][i][0], P[0][i][1]);
  for (let j = 1; j <= N; j++) ctx.lineTo(P[j][N][0], P[j][N][1]);
  for (let i = N - 1; i >= 0; i--) ctx.lineTo(P[N][i][0], P[N][i][1]);
  for (let j = N - 1; j >= 1; j--) ctx.lineTo(P[j][0][0], P[j][0][1]);
  ctx.closePath(); ctx.stroke(); ctx.restore();
}

function meshPath(ctx, P) {
  const N = P.length - 1; ctx.beginPath();
  for (let i = 0; i <= N; i++) ctx.lineTo(P[0][i][0], P[0][i][1]);
  for (let j = 1; j <= N; j++) ctx.lineTo(P[j][N][0], P[j][N][1]);
  for (let i = N - 1; i >= 0; i--) ctx.lineTo(P[N][i][0], P[N][i][1]);
  for (let j = N - 1; j >= 1; j--) ctx.lineTo(P[j][0][0], P[j][0][1]);
  ctx.closePath();
}
// 微距锻打锤纹 + 丝绸般暗金流光
function hammered(ctx, base, n, seed, o = {}) {
  const { r0 = 2.2, r1 = 5.6, a = 1 } = o, r = mulberry32(seed);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const p = base(r(), r()), rr = r0 + r() * (r1 - r0), rot = r() * 3.14;
    ctx.fillStyle = 'rgba(86,52,8,' + (0.1 + r() * 0.22) * a + ')';
    ctx.beginPath(); ctx.ellipse(p[0], p[1], rr, rr * 0.55, rot, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(255,247,204,' + (0.24 + r() * 0.42) * a + ')'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.ellipse(p[0], p[1], rr, rr * 0.55, rot, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke();
    ctx.strokeStyle = 'rgba(60,34,4,' + (0.2 + r() * 0.26) * a + ')'; ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.ellipse(p[0], p[1], rr, rr * 0.55, rot, Math.PI * 0.1, Math.PI * 0.8); ctx.stroke();
  }
  for (let i = 0; i < n / 5; i++) {
    const p = base(r(), r()), L = 20 + r() * 60, ang = -0.25 + (r() - 0.5) * 0.5;
    ctx.strokeStyle = r() < 0.5 ? 'rgba(255,248,206,' + (0.1 + r() * 0.22) + ')' : 'rgba(92,56,10,' + (0.1 + r() * 0.2) + ')';
    ctx.lineWidth = 0.6 + r() * 0.9;
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[0] + Math.cos(ang) * L * 0.5, p[1] + Math.sin(ang) * L * 0.5 + (r() - 0.5) * 5, p[0] + Math.cos(ang) * L, p[1] + Math.sin(ang) * L); ctx.stroke();
  }
  ctx.restore();
}

function post(ctx, x, w) {
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, '#24160d'], [0.35, '#4f331e'], [0.7, '#3a2515'], [1, '#1f130b']]); ctx.fillRect(x, 0, w, 600);
  const r = mulberry32(x | 0);
  for (let i = 0; i < 14; i++) {
    const xx = x + 6 + r() * (w - 12);
    ctx.strokeStyle = 'rgba(20,12,7,' + (0.15 + r() * 0.25) + ')'; ctx.lineWidth = 0.8 + r();
    ctx.beginPath(); ctx.moveTo(xx, 0); ctx.bezierCurveTo(xx + (r() - 0.5) * 8, 200, xx + (r() - 0.5) * 8, 400, xx + (r() - 0.5) * 6, 600); ctx.stroke();
  }
}

function latticeWindow(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#93a9ad'], [1, '#667e84']]); ctx.fillRect(x, y, w, h);
  softBlob(ctx, x + w * 0.7, y + h * 0.34, 120, 90, '#4f6a66', 0.38); softBlob(ctx, x + w * 0.28, y + h * 0.62, 100, 70, '#56706c', 0.28);
  softBlob(ctx, x + w * 0.5, y + h * 0.2, 160, 70, '#dceaea', 0.25);
  ctx.fillStyle = '#35221a';
  const cols = 6, rows = 7, bw = 5;
  for (let i = 1; i < cols; i++) ctx.fillRect(x + (w * i) / cols - bw / 2, y, bw, h);
  for (let j = 1; j < rows; j++) ctx.fillRect(x, y + (h * j) / rows - bw / 2, w, bw);
  // 榫卯线与淡青窗纸微光
  for (let i = 1; i < cols; i++) for (let j = 1; j < rows; j++) {
    const px = x + (w * i) / cols, py = y + (h * j) / rows;
    ctx.fillStyle = 'rgba(198,152,102,.5)'; ctx.fillRect(px - bw / 2 - 1, py - bw / 2 - 1, bw + 2, 1.2);
    ctx.strokeStyle = 'rgba(14,8,4,.75)'; ctx.lineWidth = 0.8; ctx.strokeRect(px - bw / 2 - 0.6, py - bw / 2 - 0.6, bw + 1.2, bw + 1.2);
  }
  ctx.strokeStyle = 'rgba(214,180,132,.3)'; ctx.lineWidth = 1;
  for (const t of [0.18, 0.5, 0.82]) { ctx.beginPath(); ctx.moveTo(x + 6, y + h * t); ctx.lineTo(x + w - 6, y + h * t); ctx.stroke(); }
  { const rw = mulberry32(91);
    for (let i = 0; i < 150; i++) { const px = x + rw() * w, py = y + rw() * h, L = 8 + rw() * 30, a = rw() * 3.14; ctx.strokeStyle = 'rgba(234,246,242,' + (0.06 + rw() * 0.12) + ')'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); ctx.stroke(); } }
  softBlob(ctx, x + w * 0.62, y + h * 0.3, 160, 84, '#e8f6f2', 0.24, 0, 'screen');
  ctx.strokeStyle = '#35221a'; ctx.lineWidth = 8; ctx.strokeRect(x + 30, y + 30, w - 60, h - 60);
  ctx.strokeStyle = lin(ctx, 0, y - 9, 0, y + h + 9, [[0, '#4d321d'], [1, '#2a1a0f']]); ctx.lineWidth = 18; ctx.strokeRect(x - 9, y - 9, w + 18, h + 18);
  ctx.fillStyle = lin(ctx, 0, y + h + 18, 0, y + h + 36, [[0, '#5e3f26'], [1, '#2c1b10']]); ctx.fillRect(x - 28, y + h + 18, w + 56, 18);
  ctx.fillStyle = 'rgba(200,160,110,.3)'; ctx.fillRect(x - 28, y + h + 18, w + 56, 2);
  ctx.restore();
}

function wall(ctx, W) {
  ctx.fillStyle = '#4d5b61'; ctx.fillRect(0, 0, W, 600);
  brickField(ctx, (u, v) => [u * W, 50 + v * 552], 26, 30, { palette: ['#58676d', '#617076', '#4f5e64', '#647173', '#4a585e'], mortar: '#3f4b50', gap: 0.05, speck: 0.35, seed: 17, edgeLight: 0.22 });
  // 风化纹理：砖面微色差、凹缝阴影、砖棱微光与雨渍
  { const rr = mulberry32(171); ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 1100; i++) { const x = rr() * W, y = 50 + rr() * 552, s = 0.5 + rr() * 1.8; ctx.fillStyle = rr() < 0.5 ? 'rgba(214,224,222,' + (0.05 + rr() * 0.12) + ')' : 'rgba(16,24,28,' + (0.06 + rr() * 0.16) + ')'; ctx.beginPath(); ctx.ellipse(x, y, s * 1.7, s * 0.7, rr() * 3.14, 0, 6.2832); ctx.fill(); }
    for (let i = 0; i < 80; i++) { const x = rr() * W, y = 56 + rr() * 470, L = 30 + rr() * 160; ctx.strokeStyle = 'rgba(18,26,30,' + (0.05 + rr() * 0.1) + ')'; ctx.lineWidth = 1 + rr() * 2.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 2, y + L * 0.3, x - 2, y + L * 0.6, x + 1, y + L); ctx.stroke(); }
    for (let j = 0; j < 30; j++) { const y = 50 + 552 * (j / 30) + 1.3; ctx.strokeStyle = 'rgba(208,220,222,' + (0.07 + (j % 3) * 0.025) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (let j = 0; j < 30; j++) { const y = 50 + 552 * (j / 30) - 1.2; ctx.strokeStyle = 'rgba(14,20,24,0.22)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore(); }
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = lin(ctx, 0, 0, W, 0, [[0, '#9aa3a6'], [0.42, '#c6c9c7'], [0.63, '#ffffff'], [0.86, '#d5dcdc'], [1, '#a9b3b5']]); ctx.fillRect(0, 0, W, 600);
  ctx.fillStyle = lin(ctx, 0, 0, 0, 600, [[0, '#8e9699'], [0.55, '#ffffff'], [1, '#bdb9b0']]); ctx.fillRect(0, 0, W, 600);
  ctx.restore();
  latticeWindow(ctx, 300, 122, 460, 316);
  // 壁架与乌金纸包、青瓷小罐
  ctx.fillStyle = lin(ctx, 0, 340, 0, 355, [[0, '#6c482c'], [1, '#2e1c11']]); ctx.fillRect(836, 340, 252, 15);
  poly(ctx, [[860, 355], [878, 355], [860, 394]]); ctx.fillStyle = '#2e1c11'; ctx.fill();
  poly(ctx, [[1046, 355], [1064, 355], [1064, 394]]); ctx.fillStyle = '#2e1c11'; ctx.fill();
  for (const [px, py, pw, ph] of [[856, 302, 100, 38], [962, 314, 62, 26]]) {
    ctx.fillStyle = lin(ctx, 0, py, 0, py + ph, [[0, '#3b2d21'], [1, '#1f1710']]); ctx.fillRect(px, py, pw, ph);
    ctx.fillStyle = 'rgba(160,128,90,.3)'; ctx.fillRect(px, py, pw, 2);
    for (let k = 1; k < 6; k++) { ctx.fillStyle = 'rgba(150,120,84,.2)'; ctx.fillRect(px + 2, py + (ph * k) / 6, pw - 4, 1); }
  }
  ctx.beginPath(); ctx.ellipse(1052, 318, 19, 23, 0, 0, 6.2832); ctx.fillStyle = lin(ctx, 1033, 0, 1071, 0, [[0, '#5d7872'], [0.4, '#a9c2b8'], [1, '#4c655f']]); ctx.fill();
  ctx.fillStyle = '#6f8a83'; ctx.fillRect(1043, 292, 18, 6);
  ctx.fillStyle = 'rgba(235,246,240,.5)'; ctx.beginPath(); ctx.ellipse(1045, 310, 3, 8, 0.3, 0, 6.2832); ctx.fill();
  post(ctx, 28, 88); post(ctx, 1876, 62);
  ctx.fillStyle = lin(ctx, 0, 0, 0, 56, [[0, '#1f130b'], [1, '#402917']]); ctx.fillRect(0, 0, W, 56);
  ctx.fillStyle = 'rgba(190,140,88,.26)'; ctx.fillRect(0, 54, W, 2);
  // 灯暖映壁
  softBlob(ctx, LX, 310, 560, 400, '#ff9a3c', 0.24, 0, 'screen');
  softBlob(ctx, 480, 290, 330, 260, '#9fc0c6', 0.1, 0, 'screen');
}

function doorAndYard(ctx) {
  const X0 = 1356, X1 = 1774, Y0 = 84, Y1 = 600;
  ctx.save(); ctx.beginPath(); ctx.rect(X0, Y0, X1 - X0, Y1 - Y0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, Y0, 0, 300, [[0, '#bcd4d6'], [0.55, '#d9e7e2'], [1, '#e8efe4']]); ctx.fillRect(X0, Y0, X1 - X0, 240);
  // 粉墙
  ctx.fillStyle = lin(ctx, 0, 252, 0, 432, [[0, '#eeede2'], [1, '#d3d3c7']]); ctx.fillRect(X0, 252, X1 - X0, 182);
  softBlob(ctx, 1600, 320, 130, 60, '#9aa59c', 0.13); softBlob(ctx, 1730, 300, 70, 50, '#8f9b95', 0.11); softBlob(ctx, 1560, 420, 160, 26, '#7c8a7c', 0.2);
  // 黛瓦屋面 + 瓦当滴水檐口
  ctx.fillStyle = lin(ctx, 0, 212, 0, 256, [[0, '#58666e'], [0.5, '#46525a'], [1, '#2f393f']]); ctx.fillRect(X0, 212, X1 - X0, 44);
  for (let i = 0; i < 30; i++) {
    const x = X0 + 8 + i * 14.4;
    ctx.fillStyle = lin(ctx, x - 6, 0, x + 6, 0, [[0, '#2b343a'], [0.45, '#6e7e86'], [1, '#262f35']]); ctx.fillRect(x - 5.6, 212, 11.2, 40);
    ctx.strokeStyle = 'rgba(14,20,24,.5)'; ctx.lineWidth = 0.8; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - 5.6, 212 + k * 10); ctx.lineTo(x + 5.6, 212 + k * 10); ctx.stroke(); }
    ctx.fillStyle = '#2b343a'; ctx.beginPath(); ctx.arc(x, 254, 6.3, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(178,198,202,.65)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, 254, 4.4, 0, 6.2832); ctx.stroke();
    ctx.fillStyle = 'rgba(190,206,210,.55)'; ctx.beginPath(); ctx.arc(x, 254, 1.7, 0, 6.2832); ctx.fill();
    ctx.fillStyle = 'rgba(220,232,234,.55)'; ctx.beginPath(); ctx.arc(x - 2, 251.8, 1.4, 0, 6.2832); ctx.fill();
    const dx0 = x + 7.2; ctx.fillStyle = '#323d43'; ctx.beginPath(); ctx.moveTo(dx0 - 5, 252); ctx.lineTo(dx0 + 5, 252); ctx.lineTo(dx0, 265); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(150,170,176,.45)'; ctx.lineWidth = 0.7; ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(212,226,228,.32)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X0, 212.6); ctx.lineTo(X1, 212.6); ctx.stroke();
  ctx.fillStyle = 'rgba(48,58,62,.28)'; ctx.fillRect(X0, 256, X1 - X0, 6);
  softBlob(ctx, 1530, 432, 60, 12, '#5d7350', 0.5); softBlob(ctx, 1660, 434, 80, 10, '#637a55', 0.45);
  // 远门洞
  ctx.fillStyle = lin(ctx, 0, 336, 0, 432, [[0, '#5a6a63'], [1, '#2e3a39']]); ctx.fillRect(1690, 336, 44, 96);
  ctx.fillStyle = '#3a2a1c'; ctx.fillRect(1684, 330, 56, 8);
  // 青砖地面与小径
  brickField(ctx, (u, v) => { const k = Math.pow(v, 1.7); return [1615 + (u - 0.5) * 640 * (0.66 + 0.5 * k), 432 + 170 * k]; }, 15, 9, { palette: ['#8b9698', '#7e8a8d', '#939c9a', '#768287', '#8a918a'], mortar: '#b0b5ab', gap: 0.06, speck: 0.4, seed: 23, edgeLight: 0.28 });
  brickField(ctx, (u, v) => { const k = Math.pow(v, 1.7); return [1712 + (u - 0.5) * 130 * (0.5 + 1.1 * k), 434 + 168 * k]; }, 3, 12, { palette: ['#a3aaa6', '#98a19f', '#abb0a8'], mortar: '#c3c6bb', gap: 0.07, speck: 0.3, seed: 29, edgeLight: 0.3 });
  // 秋树
  const T = { color: '#4b423a', bark: '#262019', seed: 5 };
  tree(ctx, [[1568, 458], [1562, 390], [1552, 320], [1540, 262]], 22, 8, T);
  tree(ctx, [[1554, 322], [1520, 276], [1492, 236]], 9, 3, { ...T, seed: 6 });
  tree(ctx, [[1552, 306], [1600, 262], [1652, 232]], 9, 3, { ...T, seed: 7 });
  tree(ctx, [[1560, 372], [1612, 344], [1664, 330]], 6, 2, { ...T, seed: 8 });
  const PAL = ['#56683a', '#7f8c40', '#b3aa4a', '#e3d176'];
  foliage(ctx, 1506, 214, 96, 64, { count: 170, palette: PAL, size: [7, 13], seed: 3, type: 'oval', light: [-0.5, -0.8], vein: 0.55, outline: 0.22 });
  foliage(ctx, 1640, 200, 112, 74, { count: 220, palette: PAL, size: [7, 13], seed: 4, type: 'oval', light: [-0.5, -0.8], vein: 0.55, outline: 0.22 });
  foliage(ctx, 1612, 286, 96, 46, { count: 130, palette: PAL, size: [6, 11], seed: 6, type: 'oval', light: [-0.5, -0.8], vein: 0.55, outline: 0.22 });
  const rl = mulberry32(12);
  for (let i = 0; i < 18; i++) leaf(ctx, 1500 + rl() * 270, 446 + rl() * 130, 5 + rl() * 5, rl() * 6.28, ['#b3aa4a', '#d9c060', '#8a8c40', '#c9a04a'][i % 4], { type: 'oval', vein: 0.2, shade: 0.15 });
  mist(ctx, 1920, [400, 470], { color: '#e6efe8', alpha: 0.22, count: 8, x0: 1400, x1: 1760, rxMin: 80, rxMax: 200, ryMin: 10, ryMax: 26, seed: 9 });
  ctx.restore();
  softBlob(ctx, 1630, 330, 340, 300, '#a9cfd6', 0.12, 0, 'screen');
  // 门框
  ctx.fillStyle = lin(ctx, 1328, 0, 1356, 0, [[0, '#2a1a0f'], [1, '#4c311c']]); ctx.fillRect(1328, 58, 28, 542);
  ctx.fillStyle = lin(ctx, 1774, 0, 1802, 0, [[0, '#523620'], [1, '#2a1a0f']]); ctx.fillRect(1774, 58, 28, 542);
  ctx.fillStyle = lin(ctx, 0, 58, 0, 86, [[0, '#2a1a0f'], [1, '#4f331d']]); ctx.fillRect(1328, 58, 474, 28);
  ctx.strokeStyle = 'rgba(20,12,7,.6)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 16; i++) { const x = 1344 + i * 28; ctx.strokeRect(x, 65, 18, 13); ctx.strokeRect(x + 5, 69, 8, 5); }
  // 半敞门扇
  const DQ = [[1356, 86], [1492, 64], [1492, 612], [1356, 600]];
  const dp = (u, v) => bil(DQ, u, v);
  poly(ctx, DQ); ctx.fillStyle = lin(ctx, 1356, 0, 1492, 0, [[0, '#2f1d10'], [0.55, '#4a2f1a'], [1, '#62401f']]); ctx.fill();
  const panel = (u0, v0, u1, v1, f) => {
    const q = [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)];
    poly(ctx, q); ctx.fillStyle = 'rgba(26,15,8,.5)'; ctx.fill();
    ctx.strokeStyle = 'rgba(18,10,5,.75)'; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.strokeStyle = 'rgba(160,116,70,.3)'; ctx.lineWidth = 1; poly(ctx, q.map((p) => [p[0] + 2, p[1] + 2])); ctx.stroke();
    if (f) f(q);
  };
  panel(0.14, 0.05, 0.86, 0.36, (q) => {
    ctx.save(); poly(ctx, q); ctx.clip();
    for (let k = -8; k < 16; k++) for (const s of [1, -1]) {
      const a = dp(0.14 + k * 0.1, 0.05), b = dp(0.14 + (k + 6 * s) * 0.1, 0.36);
      ctx.strokeStyle = 'rgba(18,10,5,.7)'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      ctx.strokeStyle = 'rgba(170,124,74,.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0] + 1.5, a[1] + 1.5); ctx.lineTo(b[0] + 1.5, b[1] + 1.5); ctx.stroke();
    }
    ctx.restore();
  });
  panel(0.14, 0.42, 0.86, 0.68, () => {
    ctx.save(); poly(ctx, [dp(0.14, 0.42), dp(0.86, 0.42), dp(0.86, 0.68), dp(0.14, 0.68)]); ctx.clip();
    for (const k of [1, 0.62, 0.3]) {
      poly(ctx, [dp(0.5, 0.55 - 0.115 * k), dp(0.5 + 0.24 * k, 0.55), dp(0.5, 0.55 + 0.115 * k), dp(0.5 - 0.24 * k, 0.55)]);
      ctx.strokeStyle = 'rgba(18,10,5,.72)'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.strokeStyle = 'rgba(222,168,102,.5)'; ctx.lineWidth = 1.1; ctx.stroke();
    }
    for (let i = 0; i < 4; i++) {
      const a0 = i * Math.PI / 2, a1 = (i + 1) * Math.PI / 2;
      const p0 = dp(0.5 + Math.cos(a0) * 0.1, 0.55 + Math.sin(a0) * 0.06), p1 = dp(0.5 + Math.cos(a1) * 0.1, 0.55 + Math.sin(a1) * 0.06);
      const pc = dp(0.5 + Math.cos((a0 + a1) / 2) * 0.24, 0.55 + Math.sin((a0 + a1) / 2) * 0.14);
      ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(pc[0], pc[1], p1[0], p1[1]);
      ctx.strokeStyle = 'rgba(18,10,5,.62)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = 'rgba(228,176,108,.45)'; ctx.lineWidth = 1; ctx.stroke();
    }
    for (let k = 0; k < 12; k++) { const u0 = 0.16 + k * 0.058; for (const v0 of [0.435, 0.652]) { const q = [dp(u0, v0), dp(u0 + 0.04, v0), dp(u0 + 0.04, v0 + 0.022), dp(u0 + 0.012, v0 + 0.022), dp(u0 + 0.012, v0 + 0.009)]; ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.strokeStyle = 'rgba(18,10,5,.65)'; ctx.lineWidth = 1.3; ctx.stroke(); ctx.strokeStyle = 'rgba(224,170,104,.38)'; ctx.lineWidth = 0.7; ctx.stroke(); } }
    ctx.restore();
  });
  panel(0.14, 0.74, 0.86, 0.97);
  ctx.strokeStyle = 'rgba(176,206,210,.42)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1492, 64); ctx.lineTo(1492, 600); ctx.stroke();
  ctx.strokeStyle = 'rgba(176,206,210,.25)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(1775, 86); ctx.lineTo(1775, 600); ctx.stroke();
}

function table(ctx, W) {
  ctx.fillStyle = lin(ctx, 0, 578, 0, 1012, [[0, '#5e4027'], [0.5, '#4d321e'], [1, '#3b2616']]); ctx.fillRect(0, 578, W, 434);
  const r = mulberry32(77);
  for (let i = 0; i < 110; i++) {
    const v = Math.pow(r(), 0.8), u0 = r() * 1.2 - 0.1, len = 0.25 + r() * 0.7, pts = [];
    for (let k = 0; k <= 5; k++) pts.push([(u0 + (len * k) / 5) * W, 578 + 434 * v + (r() - 0.5) * 5]);
    const dark = r() < 0.65;
    inkLine(ctx, pts, { w: 1 + r() * 1.8, color: dark ? '#1e120a' : '#a67c4c', alpha: dark ? 0.12 + r() * 0.16 : 0.07 + r() * 0.1, seed: i + 3, jitter: 1.2, taper: 0.6 });
  }
  for (const v of [0.16, 0.38, 0.63, 0.9]) { const y = 578 + 434 * v; ctx.fillStyle = 'rgba(18,10,6,.5)'; ctx.fillRect(0, y, W, 2); ctx.fillStyle = 'rgba(200,150,96,.14)'; ctx.fillRect(0, y + 2, W, 1.5); }
  ctx.fillStyle = lin(ctx, 0, 0, W, 0, [[0, 'rgba(200,160,110,.15)'], [0.6, 'rgba(255,214,150,.5)'], [0.85, 'rgba(190,220,225,.35)'], [1, 'rgba(190,220,225,.1)']]); ctx.fillRect(0, 577, W, 3);
  ctx.fillStyle = lin(ctx, 0, 1012, 0, 1038, [[0, '#7a5433'], [1, '#3a2516']]); ctx.fillRect(0, 1012, W, 26);
  ctx.fillStyle = lin(ctx, 0, 1038, 0, 1080, [[0, '#22150c'], [1, '#160d07']]); ctx.fillRect(0, 1038, W, 42);
  softBlob(ctx, LX, 735, 700, 250, '#ffb04a', 0.4, 0, 'screen');
  softBlob(ctx, LX, 700, 360, 130, '#ffd98a', 0.34, 0, 'screen');
  softBlob(ctx, 1640, 612, 300, 90, '#bfe0e6', 0.2, 0, 'screen');
}

function paperBoxes(ctx) {
  const BK = (x, y, w, h, dx, dy, sh) => box(ctx, x, y, w, h, dx, dy, {
    top: lin(ctx, x, y - h - dy, x + w + dx, y - h, [[0, sh ? '#9a8258' : '#c2a878'], [1, sh ? '#b39a6a' : '#d8c090']]),
    side: lin(ctx, x + w, y - h, x + w + dx, y, [[0, sh ? '#4c3a26' : '#6a5236'], [1, sh ? '#33261a' : '#4a3824']]),
    front: lin(ctx, 0, y - h, 0, y, [[0, sh ? '#7a6240' : '#a3855a'], [1, sh ? '#54422c' : '#7c6240']])
  });
  softBlob(ctx, 1690, 694, 150, 18, '#0e0906', 0.5);
  softBlob(ctx, 1600, 644, 100, 12, '#0e0906', 0.4);
  BK(1558, 640, 112, 15, 24, 42, true); BK(1561, 625, 112, 15, 24, 42, true);
  BK(1640, 690, 150, 17, 30, 52); BK(1644, 673, 150, 17, 30, 52); BK(1638, 656, 150, 17, 30, 52);
  ctx.strokeStyle = 'rgba(243,201,91,.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(1638, 656); ctx.lineTo(1788, 656); ctx.lineTo(1818, 604); ctx.stroke();
  ctx.strokeStyle = 'rgba(30,18,8,.5)'; ctx.lineWidth = 1; for (const y of [673, 690]) { ctx.beginPath(); ctx.moveTo(1641, y); ctx.lineTo(1791, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,244,214,.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(1638, 639); ctx.lineTo(1788, 639); ctx.lineTo(1818, 587); ctx.stroke();
  // 成品金箔纸盒：整齐纸叠 + 麻线捆扎
  { const rr = mulberry32(52);
    for (const [bx, by, bw, bh, dx, dy] of [[1640, 690, 150, 17, 30, 52], [1638, 656, 150, 17, 30, 52]]) {
      for (let k = 0; k < 3; k++) { const yy = by - bh + 3 + k * 4.2; ctx.strokeStyle = 'rgba(60,42,24,.5)'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(bx + 2, yy); ctx.lineTo(bx + bw - 2, yy); ctx.lineTo(bx + bw + dx - 2, yy - dy); ctx.stroke(); }
    }
    ctx.lineCap = 'round';
    for (const tx of [1700, 1742]) {
      ctx.strokeStyle = 'rgba(198,172,122,.95)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(tx, 639); ctx.lineTo(tx, 690); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tx, 639); ctx.lineTo(tx + 30, 587); ctx.stroke();
      ctx.strokeStyle = 'rgba(92,66,34,.75)'; ctx.lineWidth = 0.8; ctx.setLineDash([2, 2]);
      ctx.beginPath(); ctx.moveTo(tx, 639); ctx.lineTo(tx, 690); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tx, 639); ctx.lineTo(tx + 30, 587); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(210,184,132,.96)'; ctx.beginPath(); ctx.ellipse(tx + 0.5, 664, 4.2, 3.2, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = 'rgba(92,66,34,.7)'; ctx.lineWidth = 0.7; ctx.stroke();
    } }
}

function anvil(ctx) {
  const x = 240, y = 802, w = 330, h = 108, dx = 54, dy = 96;
  softBlob(ctx, x + w / 2 - 40, y + 6, 300, 30, '#0e0906', 0.62);
  softBlob(ctx, x - 30, y - 10, 150, 34, '#0e0906', 0.4);
  const b = box(ctx, x, y, w, h, dx, dy, {
    top: lin(ctx, x, y - h - dy, x + w + dx, y - h, [[0, '#4c5c62'], [1, '#63737a']]),
    side: lin(ctx, x + w, y - h - dy, x + w + dx, y, [[0, '#64645a'], [1, '#2c363a']]),
    front: lin(ctx, 0, y - h, 0, y, [[0, '#3a4a51'], [1, '#212b30']])
  });
  const r = mulberry32(31);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y - h, w, h); ctx.clip();
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = r() < 0.5 ? 'rgba(170,188,192,' + (0.05 + r() * 0.16) + ')' : 'rgba(10,16,19,' + (0.08 + r() * 0.2) + ')';
    ctx.beginPath(); ctx.arc(x + r() * w, y - h + r() * h, 0.5 + r() * 1.6, 0, 6.2832); ctx.fill();
  }
  for (const [cx, cy, len] of [[x + 150, y - h + 16, 46], [x + 286, y - h + 40, 34]]) inkLine(ctx, [[cx, cy], [cx + 6, cy + len * 0.5], [cx + 2, cy + len]], { w: 1.4, color: '#12191c', alpha: 0.4, seed: 40, jitter: 0.8 });
  ctx.restore();
  ctx.save(); poly(ctx, [b.a, b.b, b.c, b.d]); ctx.clip();
  for (let i = 0; i < 260; i++) {
    const p = bil([b.a, b.b, b.c, b.d], r(), r());
    ctx.fillStyle = r() < 0.55 ? 'rgba(200,214,216,' + (0.05 + r() * 0.18) + ')' : 'rgba(14,22,25,' + (0.08 + r() * 0.18) + ')';
    ctx.beginPath(); ctx.arc(p[0], p[1], 0.5 + r() * 1.5, 0, 6.2832); ctx.fill();
  }
  softBlob(ctx, x + w + 10, y - h - 30, 150, 60, '#ffb65c', 0.22, 0, 'screen');
  ctx.restore();
  // 锐利石纹颗粒、磕碰崩口与立体光影
  { const r2 = mulberry32(313);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y - h, w, h); ctx.clip(); ctx.lineCap = 'round';
    for (let i = 0; i < 150; i++) { const px = x + r2() * w, py = y - h + r2() * h, L = 4 + r2() * 22, a = (r2() - 0.5) * 0.7; ctx.strokeStyle = r2() < 0.5 ? 'rgba(208,224,228,' + (0.05 + r2() * 0.13) + ')' : 'rgba(8,14,17,' + (0.08 + r2() * 0.17) + ')'; ctx.lineWidth = 0.5 + r2() * 0.5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); ctx.stroke(); }
    softBlob(ctx, x + w * 0.72, y - h + 16, 120, 22, '#ffd08a', 0.18, 0, 'screen');
    softBlob(ctx, x + w * 0.1, y - 10, 110, 26, '#04080a', 0.36, 0, 'multiply');
    ctx.restore();
    for (const [cx0, s] of [[x + 150, 13], [x + 286, 9], [x + 60, 8], [x + 228, 11]]) {
      poly(ctx, [[cx0, y - h], [cx0 + s, y - h], [cx0 + s * 0.5, y - h + s * 0.55], [cx0 + s * 0.15, y - h + s * 0.4]]);
      ctx.fillStyle = '#0d1417'; ctx.fill();
      ctx.strokeStyle = 'rgba(216,230,232,.55)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(cx0, y - h); ctx.lineTo(cx0 + s * 0.15, y - h + s * 0.4); ctx.lineTo(cx0 + s * 0.5, y - h + s * 0.55); ctx.stroke();
    } }
  for (const [cx, s] of [[x + 34, 16], [x + 96, 11], [x + 178, 20], [x + 262, 13], [x + 306, 9]]) {
    poly(ctx, [[cx, y - h], [cx + s, y - h], [cx + s * 0.55, y - h + s * 0.5], [cx + s * 0.2, y - h + s * 0.42]]); ctx.fillStyle = '#59696f'; ctx.fill();
    ctx.strokeStyle = 'rgba(14,20,23,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, y - h); ctx.lineTo(cx + s * 0.2, y - h + s * 0.42); ctx.lineTo(cx + s * 0.55, y - h + s * 0.5); ctx.lineTo(cx + s, y - h); ctx.stroke();
  }
  ctx.lineCap = 'round';
  const hl = (x0, x1, a) => { ctx.strokeStyle = 'rgba(206,220,222,' + a + ')'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x0, y - h); ctx.lineTo(x1, y - h); ctx.stroke(); };
  hl(x + 6, x + 30, 0.5); hl(x + 54, x + 92, 0.6); hl(x + 110, x + 172, 0.45); hl(x + 202, x + 256, 0.65); hl(x + 280, x + 326, 0.5);
  ctx.strokeStyle = 'rgba(206,220,222,.3)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(b.b[0], b.b[1]); ctx.lineTo(b.c[0], b.c[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(206,220,222,.22)'; ctx.beginPath(); ctx.moveTo(b.d[0], b.d[1]); ctx.lineTo(b.c[0], b.c[1]); ctx.stroke();
  flecks(ctx, x + 70, y - h - dy + 10, x + w + dx - 6, y - h - 4, 44, 8);
}

function packets(ctx) {
  const x = 322, y = 676, w = 206, h = 40, dx = 30, dy = 54;
  softBlob(ctx, x + w / 2 + 10, y + 3, 130, 12, '#0b0f11', 0.5);
  const b = box(ctx, x, y, w, h, dx, dy, {
    top: lin(ctx, x, y - h - dy, x + w, y - h, [[0, '#3a2c20'], [1, '#54402c']]),
    side: lin(ctx, x + w, y - h, x + w + dx, y, [[0, '#3d2c1d'], [1, '#1e150d']]),
    front: lin(ctx, 0, y - h, 0, y, [[0, '#35271b'], [1, '#1c140d']])
  });
  for (let k = 1; k < 9; k++) {
    const yy = y - (h * k) / 9;
    ctx.strokeStyle = 'rgba(150,120,84,.28)'; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(x + 2, yy); ctx.lineTo(x + w - 2, yy); ctx.lineTo(x + w + dx - 2, yy - dy); ctx.stroke();
  }
  const gy = y - h * 0.5;
  softBlob(ctx, x + w * 0.5, gy, 120, 9, '#ffcf6a', 0.55, 0, 'screen');
  const r = mulberry32(5);
  for (let i = 0; i < 14; i++) {
    const x0 = x + 8 + i * 13 + r() * 4, x1 = x0 + 7 + r() * 6;
    ctx.strokeStyle = 'rgba(255,' + (210 + (r() * 36 | 0)) + ',' + (120 + (r() * 60 | 0)) + ',' + (0.55 + r() * 0.45) + ')'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(x1, gy); ctx.stroke();
  }
  const T = [b.a, b.b, b.c, b.d], q = [bil(T, 0.07, 0.1), bil(T, 0.93, 0.05), bil(T, 0.96, 0.9), bil(T, 0.05, 0.95)];
  poly(ctx, q); ctx.fillStyle = '#4c3a29'; ctx.fill();
  ctx.strokeStyle = 'rgba(243,201,91,.5)'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(q[3][0], q[3][1]); ctx.lineTo(q[2][0], q[2][1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(210,180,140,.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[1][0], q[1][1]); ctx.stroke();
}

function hammer(ctx) {
  softBlob(ctx, 470, 910, 270, 20, '#0e0906', 0.5, -0.16);
  ribbon(ctx, [[252, 922], [400, 892], [540, 862], [648, 838]], 27, 21, { color: '#5c2616', seed: 11 });
  ribbon(ctx, [[252, 916], [400, 886], [540, 856], [648, 832]], 9, 7, { color: '#a8582f', alpha: 0.75, seed: 12 });
  ribbon(ctx, [[252, 913], [400, 883], [540, 853], [648, 829]], 2.6, 2, { color: '#e7a877', alpha: 0.6, seed: 13 });
  ribbon(ctx, [[252, 932], [400, 902], [540, 872], [648, 848]], 5, 4, { color: '#220d07', alpha: 0.55, seed: 14 });
  const x = 630, y = 858, w = 108, h = 70, dx = 28, dy = 46;
  const b = box(ctx, x, y, w, h, dx, dy, {
    top: lin(ctx, x, y - h - dy, x + w + dx, y - h, [[0, '#5c6468'], [1, '#7d8588']]),
    side: lin(ctx, x + w, y - h, x + w + dx, y, [[0, '#5c5f5c'], [1, '#2a2f32']]),
    front: lin(ctx, 0, y - h, 0, y, [[0, '#41484c'], [1, '#1f2427']])
  });
  const r = mulberry32(61);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y - h, w, h); ctx.clip();
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = r() < 0.5 ? 'rgba(190,200,204,' + (0.05 + r() * 0.14) + ')' : 'rgba(8,10,12,' + (0.1 + r() * 0.2) + ')';
    ctx.beginPath(); ctx.arc(x + r() * w, y - h + r() * h, 0.5 + r() * 1.4, 0, 6.2832); ctx.fill();
  }
  softBlob(ctx, x + w, y - h - 10, 70, 50, '#ffb65c', 0.2, 0, 'screen');
  ctx.restore();
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(214,224,226,.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + 3, y - h); ctx.lineTo(x + w - 3, y - h); ctx.stroke();
  ctx.strokeStyle = 'rgba(214,224,226,.28)'; ctx.beginPath(); ctx.moveTo(b.b[0], b.b[1]); ctx.lineTo(b.c[0], b.c[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(8,10,12,.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x + 14, y - h + 6); ctx.lineTo(x + 14, y - 4); ctx.stroke();
  ctx.strokeStyle = 'rgba(214,224,226,.2)'; ctx.beginPath(); ctx.moveTo(x + 17, y - h + 6); ctx.lineTo(x + 17, y - 4); ctx.stroke();
}

function feather(ctx) {
  ctx.save(); ctx.translate(812, 716); ctx.rotate(-0.1);
  softBlob(ctx, 0, 18, 120, 12, '#0e0906', 0.42);
  ctx.beginPath(); ctx.moveTo(-104, 2); ctx.bezierCurveTo(-70, -26, 30, -30, 96, -8); ctx.bezierCurveTo(60, 6, 40, 16, 30, 24); ctx.bezierCurveTo(-20, 26, -70, 18, -104, 2); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, -28, 0, 26, [[0, '#f1ecdc'], [0.6, '#d9d0b8'], [1, '#a89c80']]); ctx.fill();
  ctx.save(); ctx.clip();
  for (let i = 0; i < 160; i++) {
    const xx = -102 + i * 1.28, up = i / 160 < 0.86;
    ctx.strokeStyle = i % 3 ? 'rgba(112,96,68,' + (0.22 + (i % 5) * 0.05) + ')' : 'rgba(255,253,244,.55)';
    ctx.lineWidth = 0.6;
    ctx.beginPath(); ctx.moveTo(xx, 1); ctx.quadraticCurveTo(xx + 5, up ? -14 : 8, xx + (up ? 13 : 11), up ? -30 : 28); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(96,82,58,.42)'; ctx.lineWidth = 0.5;
  for (let i = 0; i < 14; i++) { const xx = -96 + i * 13; ctx.beginPath(); ctx.moveTo(xx, 1); ctx.quadraticCurveTo(xx + 8, -12, xx + 20, -24); ctx.stroke(); }
  softBlob(ctx, 40, -10, 90, 26, '#ffcf7a', 0.22, 0, 'screen');
  ctx.restore();
  ctx.strokeStyle = '#c9b98f'; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-108, 3); ctx.lineTo(122, -6); ctx.stroke();
  ctx.fillStyle = '#2b1a10'; ctx.fillRect(100, -12, 26, 11);
  ctx.restore();
}

function smallTools(ctx) {
  const L = [[782, 806, 912, 790], [786, 820, 914, 816], [780, 834, 908, 842]];
  for (const l of L) softBlob(ctx, (l[0] + l[2]) / 2, (l[1] + l[3]) / 2 + 6, 80, 5, '#0e0906', 0.35);
  ctx.lineCap = 'round';
  for (const l of L) {
    ctx.strokeStyle = '#8c6f3a'; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(l[2], l[3]); ctx.stroke();
    ctx.strokeStyle = '#d2b673'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(l[0], l[1] - 1.2); ctx.lineTo(l[2], l[3] - 1.2); ctx.stroke();
    for (const t of [0.3, 0.68]) { const px = l[0] + (l[2] - l[0]) * t, py = l[1] + (l[3] - l[1]) * t; ctx.strokeStyle = 'rgba(70,50,22,.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(px - 1, py - 3); ctx.lineTo(px + 1, py + 3); ctx.stroke(); }
  }
  ctx.save(); ctx.translate(884, 902); ctx.rotate(0.05);
  softBlob(ctx, 0, 9, 118, 7, '#0e0906', 0.45);
  // 寒光凛冽的钢刃
  poly(ctx, [[-20, -7.5], [70, -6.5], [102, 2], [72, 6.5], [-20, 7.5]]);
  ctx.fillStyle = lin(ctx, 0, -8, 0, 8, [[0, '#f4f9fb'], [0.3, '#bcc7cc'], [0.52, '#7f8b91'], [1, '#39424a']]); ctx.fill();
  poly(ctx, [[-20, 2.6], [72, 2.6], [102, 2], [72, 6.5], [-20, 7.5]]); ctx.fillStyle = 'rgba(16,24,30,.5)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.1; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-18, -6); ctx.lineTo(70, -5.5); ctx.lineTo(99, 1.6); ctx.stroke();
  ctx.strokeStyle = 'rgba(212,234,242,.42)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-16, -1.5); ctx.lineTo(66, -1.2); ctx.stroke();
  star(ctx, 62, -4.5, 9, 0.75);
  // 温润木柄
  ctx.fillStyle = lin(ctx, 0, -9, 0, 9, [[0, '#8c5832'], [0.35, '#6c3f22'], [1, '#2e180c']]); ctx.beginPath(); ctx.roundRect(-104, -9, 86, 18, 8); ctx.fill();
  { const kr = mulberry32(33);
    for (let i = 0; i < 14; i++) { const yy = -7 + kr() * 14; ctx.strokeStyle = 'rgba(30,14,6,' + (0.2 + kr() * 0.3) + ')'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(-100, yy); ctx.bezierCurveTo(-70, yy + (kr() - 0.5) * 3, -50, yy + (kr() - 0.5) * 3, -22, yy); ctx.stroke(); } }
  ctx.fillStyle = 'rgba(255,216,164,.32)'; ctx.fillRect(-98, -7, 74, 2);
  ctx.fillStyle = lin(ctx, 0, -9, 0, 9, [[0, '#e2b45c'], [0.5, '#b98a3c'], [1, '#6e4c18']]); ctx.fillRect(-24, -9, 8, 18);
  ctx.strokeStyle = 'rgba(40,24,8,.6)'; ctx.lineWidth = 0.8; ctx.strokeRect(-24, -9, 8, 18);
  ctx.restore();
}

function tweezers(ctx, tip) {
  const end = [1945, tip[1] + 66];
  const dx = end[0] - tip[0], dy = end[1] - tip[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
  const at = (t, o) => [tip[0] + ux * L * t + px * o, tip[1] + uy * L * t + py * o];
  ribbon(ctx, [at(0.03, 12), at(0.5, 18), at(1, 20)], 5, 12, { color: '#0e0906', alpha: 0.4, seed: 21 });
  ribbon(ctx, [at(0, -3.5), at(0.5, -6), at(1, -3.5)], 3, 9, { color: '#a8844a', seed: 22 });
  ribbon(ctx, [at(0, 4), at(0.5, 7.5), at(1, 4.5)], 3, 9, { color: '#c9a766', seed: 23 });
  ribbon(ctx, [at(0.01, 3.2), at(0.5, 5.5), at(1, 2.5)], 1.2, 2.2, { color: '#f2dea8', alpha: 0.75, seed: 24 });
  ribbon(ctx, [at(0.02, -4.6), at(0.5, -8), at(1, -6)], 0.9, 1.6, { color: '#e8cf94', alpha: 0.5, seed: 25 });
  for (const t of [0.22, 0.5, 0.78]) { const a = at(t, -8), b = at(t, 9); ctx.strokeStyle = 'rgba(84,60,26,.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
}

function book(ctx) {
  const LP = [[952, 668], [1204, 662], [1200, 862], [902, 872]];
  const RP = [[1204, 662], [1470, 656], [1548, 846], [1200, 862]];
  softBlob(ctx, 1230, 884, 390, 26, '#0c0805', 0.6);
  for (let k = 3; k >= 1; k--) for (const Q of [LP, RP]) { poly(ctx, Q.map((p) => [p[0] + k * 2.5, p[1] + k * 4.5])); ctx.fillStyle = k === 1 ? '#1b2429' : '#11171b'; ctx.fill(); }
  for (const [Q, s] of [[LP, 3], [RP, 5]]) wash(ctx, (c) => { c.moveTo(Q[0][0], Q[0][1]); c.lineTo(Q[1][0], Q[1][1]); c.lineTo(Q[2][0], Q[2][1]); c.lineTo(Q[3][0], Q[3][1]); c.closePath(); }, { color: '#222c32', alpha: 1, layers: 1, seed: s, mottle: 0.35 });
  ctx.save(); poly(ctx, [LP[0], RP[1], RP[2], LP[3]]); ctx.clip();
  softBlob(ctx, LX, 690, 430, 170, '#ffb04a', 0.24, 0, 'screen');
  ctx.restore();
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(150,176,186,.4)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(LP[0][0], LP[0][1]); ctx.lineTo(LP[1][0], LP[1][1]); ctx.moveTo(RP[0][0], RP[0][1]); ctx.lineTo(RP[1][0], RP[1][1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(6,9,11,.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1204, 662); ctx.lineTo(1200, 862); ctx.stroke();
  ctx.strokeStyle = 'rgba(6,9,11,.28)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(1196, 664); ctx.lineTo(1192, 862); ctx.stroke();
  // 左页：平铺鎏金箔
  const lb = (u, v) => bil(LP, 0.15 + 0.68 * u, 0.13 + 0.7 * v);
  softBlob(ctx, 1078, 770, 210, 92, '#ffb648', 0.16, 0, 'screen');
  const P1 = foilMesh(ctx, lb, (u, v) => { const d1 = Math.hypot(u - 0.28, v - 0.34), d2 = Math.hypot(u - 0.78, v - 0.72), d3 = Math.hypot(u - 0.7, v - 0.2); return 3.0 * Math.sin(d1 * 9.5) * Math.exp(-d1 * 2.2) + 2.6 * Math.sin(d2 * 8.5 + 1.3) * Math.exp(-d2 * 2.4) + 2.0 * Math.sin(d3 * 10.5 + 2.6) * Math.exp(-d3 * 2.8) + 1.2 * Math.sin(u * 4.3 + v * 2.9); }, { N: 64, L: [0.3, 0.45, 0.83], bias: 0.57, gain: 1.5, vScale: 0.5 });
  ctx.save(); meshPath(ctx, P1); ctx.clip(); hammered(ctx, lb, 300, 77, { a: 0.32, r0: 1.8, r1: 4.2 }); ctx.restore();
  foilEdge(ctx, P1, 'rgba(255,246,200,.6)', 1.2);
  // 右页：被竹镊挑起一角的蝉翼金箔
  const rb = (u, v) => bil(RP, 0.14 + 0.7 * u, 0.13 + 0.7 * v);
  const sf = (u, v) => Math.max(0, 1 - Math.hypot(1 - u, 1 - v) / 0.95);
  // 连贯斜向丝绸褶皱：单一主方向的同向长波（谐波同向，不交叉），彻底杜绝方格/华夫饼纹
  const lift = (u, v) => {
    const s = sf(u, v);
    const w = u * 6.2 - v * 4.1;
    const drift = 0.95 * Math.sin(u * 2.1 + v * 1.7 + 0.6) + 0.5 * Math.sin(u * 3.6 - v * 1.2 + 2.2);
    const folds = 10.5 * Math.sin(w + drift) + 4.2 * Math.sin(w * 2.0 + drift * 1.5 + 1.1) + 1.6 * Math.sin(w * 3.0 + drift * 2.1 + 2.6);
    return 128 * Math.pow(s, 1.7) + 7 * Math.sin(u * 9 + v * 5.5) * s + folds * (0.42 + 0.58 * s) + 2.2 * Math.sin(u * 2.3 + v * 3.1 + 0.4);
  };
  const rbL = (u, v) => { const p = rb(u, v), hh = lift(u, v); return [p[0] - hh * 0.2, p[1] - hh]; };
  const corner = rb(1, 1);
  softBlob(ctx, corner[0] - 30, corner[1] + 4, 130, 34, '#04070a', 0.6);
  softBlob(ctx, 1380, 770, 220, 96, '#ffb648', 0.18, 0, 'screen');
  const P2 = foilMesh(ctx, rb, lift, { N: 112, L: [-0.33, 0.45, 0.83], bias: 0.56, gain: 2.3, spec: 0.42, wave: 0.08, vScale: 0.5, alphaFn: (u, v) => 1 - 0.18 * sf(u, v) });
  ctx.save(); meshPath(ctx, P2); ctx.clip(); hammered(ctx, rbL, 110, 88, { a: 0.07, r0: 1.2, r1: 3.0 }); ctx.restore();
  // 蝉翼微卷金边高光 + 边缘透出的乌金纸冷反光
  { const N2 = P2.length - 1; ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i <= N2; i++) {
      const a = P2[N2][i], b = P2[i][N2], t = i / N2;
      ctx.strokeStyle = 'rgba(255,253,232,' + (0.3 + 0.6 * t) + ')'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] - 1.2, a[1] - 1.6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - 1.6, b[1] - 1.2); ctx.stroke();
      ctx.strokeStyle = 'rgba(120,72,14,' + (0.2 + 0.3 * t) + ')'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(a[0] + 1, a[1] + 1.6); ctx.lineTo(b[0] + 1.6, b[1] + 1); ctx.stroke();
    }
    ctx.restore();
    softBlob(ctx, corner[0] - 64, corner[1] - 44, 96, 42, '#a8d8ee', 0.26, -0.5, 'screen');
    softBlob(ctx, corner[0] - 20, corner[1] - 8, 60, 16, '#d6f0fa', 0.22, -0.3, 'screen'); }
  foilEdge(ctx, P2, 'rgba(255,248,214,.8)', 1.4);
  tweezers(ctx, P2[P2.length - 1][P2.length - 1]);
  { const sr = mulberry32(404);
    for (let i = 0; i < 54; i++) { const a = sr() * 6.2832, rr = 6 + Math.sqrt(sr()) * 128, x = corner[0] - 58 + Math.cos(a) * rr, y = corner[1] - 34 + Math.sin(a) * rr * 0.5, s = 0.3 + sr() * 0.7;
      ctx.fillStyle = 'rgba(255,' + (226 + (sr() * 26 | 0)) + ',' + (148 + (sr() * 62 | 0)) + ',' + (0.3 + sr() * 0.5) + ')'; ctx.beginPath(); ctx.arc(x, y, s, 0, 6.2832); ctx.fill(); }
    const glint = (x, y, r, al) => { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(x, y); ctx.lineCap = 'round';
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(255,252,236,' + al + ')'); g.addColorStop(0.3, 'rgba(255,232,170,' + al * 0.3 + ')'); g.addColorStop(1, 'rgba(255,214,130,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = 'rgba(255,252,234,' + al * 0.62 + ')'; ctx.lineWidth = 0.55;
      ctx.beginPath(); ctx.moveTo(-r * 1.5, 0); ctx.lineTo(r * 1.5, 0); ctx.moveTo(0, -r * 1.5); ctx.lineTo(0, r * 1.5); ctx.stroke(); ctx.restore(); };
    glint(corner[0] - 66, corner[1] - 54, 7, 0.5); glint(corner[0] - 124, corner[1] - 12, 4.5, 0.36); }
}

function lamp(ctx) {
  const x = LX;
  const brass = (x0, x1) => lin(ctx, x0, 0, x1, 0, [[0, '#3d280c'], [0.22, '#b98a36'], [0.42, '#f0cf7c'], [0.62, '#a87a2a'], [1, '#33210a']]);
  softBlob(ctx, x, 622, 120, 16, '#0e0906', 0.5);
  ctx.beginPath(); ctx.moveTo(x - 84, 612); ctx.bezierCurveTo(x - 80, 590, x - 40, 576, x - 16, 574); ctx.lineTo(x + 16, 574); ctx.bezierCurveTo(x + 40, 576, x + 80, 590, x + 84, 612); ctx.ellipse(x, 612, 84, 15, 0, 0, Math.PI, false); ctx.closePath();
  ctx.fillStyle = brass(x - 84, x + 84); ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,8,.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, 612, 84, 15, 0, 0, Math.PI, false); ctx.clip();
  softBlob(ctx, x + 30, 600, 50, 14, '#fff0c0', 0.42, 0, 'screen'); softBlob(ctx, x - 46, 598, 26, 9, '#bfe0e6', 0.32, 0, 'screen');
  ctx.strokeStyle = 'rgba(255,242,194,.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, 610, 80, 12, 0, 0.15, 1.4); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = brass(x - 9, x + 9); ctx.fillRect(x - 9, 432, 18, 144);
  for (let k = 0; k < 26; k++) { const yy = 436 + k * 5.4; ctx.strokeStyle = k % 2 ? 'rgba(255,238,174,.32)' : 'rgba(40,24,8,.38)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(x - 9, yy); ctx.lineTo(x + 9, yy); ctx.stroke(); }
  ctx.fillStyle = brass(x - 16, x + 16); ctx.fillRect(x - 16, 520, 32, 12);
  ctx.fillStyle = brass(x - 13, x + 13); ctx.fillRect(x - 13, 452, 26, 9);
  ctx.beginPath(); ctx.ellipse(x, 420, 50, 22, 0, 0, 6.2832); ctx.fillStyle = brass(x - 50, x + 50); ctx.fill();
  ctx.fillStyle = brass(x - 14, x + 14); ctx.fillRect(x - 14, 384, 28, 14);
  ctx.fillStyle = '#2a1c10'; ctx.fillRect(x - 3, 366, 6, 20);
  ctx.beginPath(); ctx.moveTo(x, 322); ctx.bezierCurveTo(x + 12, 344, x + 14, 360, x, 370); ctx.bezierCurveTo(x - 14, 360, x - 12, 344, x, 322); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, 322, 0, 370, [[0, '#fffdf0'], [0.5, '#ffe9a6'], [1, '#ffb648']]); ctx.fill();
  const gp = () => { ctx.beginPath(); ctx.moveTo(x - 118, 400); ctx.bezierCurveTo(x - 124, 300, x - 84, 216, x - 34, 206); ctx.lineTo(x + 34, 206); ctx.bezierCurveTo(x + 84, 216, x + 124, 300, x + 118, 400); ctx.ellipse(x, 400, 118, 21, 0, Math.PI, 0, true); ctx.closePath(); };
  ctx.save(); gp(); ctx.clip();
  ctx.fillStyle = lin(ctx, x - 118, 0, x + 118, 0, [[0, 'rgba(255,238,196,.34)'], [0.16, 'rgba(255,238,196,.07)'], [0.5, 'rgba(255,232,186,.03)'], [0.84, 'rgba(255,238,196,.08)'], [1, 'rgba(255,244,214,.36)']]); ctx.fillRect(x - 130, 190, 260, 240);
  softBlob(ctx, x, 350, 110, 90, '#ffcf7a', 0.3, 0, 'screen');
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,244,214,.2)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, 400, 118, 21, 0, Math.PI, 0, false); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,248,226,.5)'; ctx.lineWidth = 1.6; gp(); ctx.stroke();
  inkLine(ctx, [[x - 96, 384], [x - 98, 310], [x - 70, 236]], { w: 7, color: '#fff8e2', alpha: 0.3, seed: 3, taper: 0.5, jitter: 0.2 });
  inkLine(ctx, [[x - 80, 380], [x - 82, 316], [x - 58, 246]], { w: 2.4, color: '#fff8e2', alpha: 0.38, seed: 4, taper: 0.5, jitter: 0.2 });
  inkLine(ctx, [[x + 100, 384], [x + 101, 312], [x + 74, 240]], { w: 4, color: '#fff8e2', alpha: 0.22, seed: 5, taper: 0.5, jitter: 0.2 });
  // 玻璃双层高光弧线
  ctx.save(); ctx.lineCap = 'round';
  for (const [d0, d1, w, a] of [[-106, -68, 3.2, 0.5], [-90, -56, 1.6, 0.72], [98, 72, 2.2, 0.34], [86, 62, 1.2, 0.52]]) {
    ctx.strokeStyle = 'rgba(255,252,236,' + a + ')'; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x + d0, 388); ctx.bezierCurveTo(x + d0, 310, x + d0 * 0.82, 240, x + d1, 218); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,250,230,.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, 398, 112, 18, 0, 0.2, 2.9); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = brass(x - 118, x + 118); ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(x, 400, 118, 21, 0, 0, Math.PI, false); ctx.stroke();
  ctx.strokeStyle = 'rgba(40,24,8,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x, 404, 118, 21, 0, 0, Math.PI, false); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 38, 208); ctx.bezierCurveTo(x - 36, 186, x + 36, 186, x + 38, 208); ctx.closePath(); ctx.fillStyle = brass(x - 38, x + 38); ctx.fill();
  ctx.strokeStyle = '#b98a36'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, 176, 13, 0, 6.2832); ctx.stroke();
}

export default {
  async draw(ctx, W, H) {
    paper(ctx, W, H, { seed: 41, base: '#efe7d4', dark: '#e3d8bf', fibers: 800, vignette: 0.08, grain: 0.12, silk: true });
    wall(ctx, W);
    doorAndYard(ctx);
    table(ctx, W);
    paperBoxes(ctx);
    anvil(ctx);
    packets(ctx);
    hammer(ctx);
    feather(ctx);
    smallTools(ctx);
    flecks(ctx, 560, 780, 900, 900, 60, 9);
    lamp(ctx);
    // 灯晕：多层 screen 暖光
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = rad(ctx, LX, 350, 0, 980, [[0, '#ffcf7a', 0.5], [0.1, '#ffb347', 0.3], [0.38, '#ff9a3c', 0.11], [1, '#ff9a3c', 0]]); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = rad(ctx, LX, 350, 0, 190, [[0, '#fff6c8', 0.95], [0.3, '#ffd27a', 0.6], [1, '#ffb347', 0]]); ctx.fillRect(LX - 200, 150, 400, 400);
    ctx.restore();
    lightBeam(ctx, [[LX - 112, 402], [LX + 112, 402], [LX + 470, 960], [LX - 520, 960]], '#ffc56a', 0.2, { blur: 46 });
    book(ctx);
    flecks(ctx, 920, 884, 1560, 960, 40, 10);
    // 暖灯下轻飘的浮光金尘
    const r = mulberry32(909);
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 160; i++) {
      const a = r() * 6.2832, rr = Math.pow(r(), 0.7) * 520, x = LX + Math.cos(a) * rr * 0.95, y = 470 + Math.sin(a) * rr * 0.62;
      if (y < 150 || y > 900) continue;
      const s = 0.6 + r() * r() * 2.4;
      ctx.fillStyle = 'rgba(255,' + (214 + (r() * 30 | 0)) + ',' + (130 + (r() * 50 | 0)) + ',' + (0.18 + r() * 0.6) + ')';
      ctx.beginPath(); ctx.arc(x, y, s, 0, 6.2832); ctx.fill();
      if (s > 2) softBlob(ctx, x, y, s * 6, s * 6, '#ffcf7a', 0.25, 0, 'screen');
    }
    ctx.restore();
    // 四角轻压 + 底部柔压 + 熟绢颗粒
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    const vg = ctx.createRadialGradient(LX, 560, 430, LX, 560, 1260);
    vg.addColorStop(0, 'rgba(255,255,255,1)'); vg.addColorStop(1, 'rgba(152,160,162,1)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore();
    grainOverlay(ctx, W, H, { seed: 47, strength: 0.2 });
    bottomShade(ctx, W, H, { start: 0.82, strength: 0.5, color: '#1c1511' });
  }
};
