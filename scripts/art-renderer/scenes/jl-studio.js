// 江左补卷录 · 修复师书房 —— 雨后长窗、青绿残卷、空镜见人（画面绝无人物、无任何文字）
import { mulberry32, makeNoise, fbm } from '../lib/noise.js';
import { paper, bottomShade, grainOverlay, rgba } from '../lib/paper.js';
import { PIG, softBlob, mist, inkLine, leaf, foliage, tree, tileRoof, cloudBand, rain, gongbiMountain, brickField } from '../lib/gongbi.js';

const WIN = { x0: 236, x1: 1684, y0: 84, y1: 506 };
const SIDE = 262, TB = 592;
const SQ = [[470, 640], [1490, 626], [1548, 968], [410, 990]];

const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const [t, c, a] of stops) g.addColorStop(t, a === undefined ? c : rgba(c, a)); return g; };
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const bil = (q, u, v) => [(1 - u) * (1 - v) * q[0][0] + u * (1 - v) * q[1][0] + u * v * q[2][0] + (1 - u) * v * q[3][0], (1 - u) * (1 - v) * q[0][1] + u * (1 - v) * q[1][1] + u * v * q[2][1] + (1 - u) * v * q[3][1]];

function ridge(seed, x0, x1, y0, amp, n = 48) {
  const nz = makeNoise(seed), pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t;
    pts.push([x, y0 - amp * (fbm(nz, t * 4.4, seed * 0.37, 5) * 1.4 - 0.28) - amp * 0.26 * Math.sin(Math.PI * t)]);
  }
  return pts;
}
// 花梨木构件：渐变 + 细木纹 + 倒角高光（全程无 blur）
const wood = (ctx, x, y, w, h) => {
  const vert = h > w;
  ctx.fillStyle = vert ? lin(ctx, x, 0, x + w, 0, [[0, '#96633a'], [0.45, '#734726'], [1, '#452713']]) : lin(ctx, 0, y, 0, y + h, [[0, '#a06c40'], [0.5, '#774a28'], [1, '#452713']]);
  ctx.fillRect(x, y, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = 'rgba(38,20,8,0.38)'; ctx.lineWidth = 0.8;
  const n = Math.max(2, Math.round((vert ? w : h) / 3));
  for (let i = 0; i < n; i++) {
    const o = (vert ? x : y) + i * 3 + 0.5;
    ctx.beginPath();
    if (vert) { ctx.moveTo(o, y); ctx.bezierCurveTo(o + Math.sin(i * 1.7) * 2, y + h * 0.33, o - Math.sin(i * 1.3) * 2, y + h * 0.66, o + Math.sin(i) * 1.5, y + h); }
    else { ctx.moveTo(x, o); ctx.bezierCurveTo(x + w * 0.33, o + Math.sin(i * 1.7) * 2, x + w * 0.66, o - Math.sin(i * 1.3) * 2, x + w, o + Math.sin(i) * 1.5); }
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,222,172,0.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 0.5, y + h - 0.5); ctx.lineTo(x + 0.5, y + 0.5); ctx.lineTo(x + w - 0.5, y + 0.5); ctx.stroke();
  ctx.strokeStyle = 'rgba(18,8,2,0.55)'; ctx.beginPath(); ctx.moveTo(x + w - 0.5, y); ctx.lineTo(x + w - 0.5, y + h - 0.5); ctx.lineTo(x, y + h - 0.5); ctx.stroke();
};
// 步步锦窗格：榫卯倒角棂条
function lattice(ctx, x0, y0, x1, y1) {
  const T = 12, cw = (x1 - x0 - T * 2) / 3, ch = (y1 - y0 - T * 2) / 6;
  wood(ctx, x0, y0, x1 - x0, T); wood(ctx, x0, y1 - T, x1 - x0, T); wood(ctx, x0, y0, T, y1 - y0); wood(ctx, x1 - T, y0, T, y1 - y0);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) {
    const cx = x0 + T + c * cw, cy = y0 + T + r * ch;
    wood(ctx, cx - 2.5, cy - 2.5, cw + 5, 5); wood(ctx, cx - 2.5, cy - 2.5, 5, ch + 5);
    const ix = cx + cw * 0.26, iy = cy + ch * 0.28, iw = cw * 0.48, ih = ch * 0.44;
    wood(ctx, ix, iy, iw, 4); wood(ctx, ix, iy + ih - 4, iw, 4); wood(ctx, ix, iy, 4, ih); wood(ctx, ix + iw - 4, iy, 4, ih);
    wood(ctx, cx + cw * 0.5 - 2, iy + ih, 4, cy + ch - (iy + ih)); wood(ctx, ix + iw, cy + ch * 0.5 - 2, cx + cw - (ix + iw), 4);
  }
}
// 回纹
const huiwen = (ctx, x, y, s) => { ctx.beginPath(); ctx.moveTo(x, y + s); ctx.lineTo(x, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s, y + s * 0.76); ctx.lineTo(x + s * 0.3, y + s * 0.76); ctx.lineTo(x + s * 0.3, y + s * 0.36); ctx.lineTo(x + s * 0.68, y + s * 0.36); ctx.stroke(); };

// 江南粉墙黛瓦马头墙：瓦当滴水、屋脊翘角、木格小窗、青砖勒脚、檐口湿润高光
function huiHouse(ctx, x, y, w, h, o = {}) {
  const { seed = 1, steps = 2, roofH = 20, dir = 1 } = o, rnd = mulberry32(seed);
  ctx.save();
  ctx.fillStyle = lin(ctx, 0, y - h, 0, y, [[0, '#fcfaf3'], [1, '#e3ddce']]); ctx.fillRect(x, y - h, w, h);
  for (let i = 0; i < 10; i++) { ctx.fillStyle = rgba('#7d786c', 0.03 + rnd() * 0.07); ctx.fillRect(x + rnd() * w, y - h, 1 + rnd() * 3, h * (0.2 + rnd() * 0.6)); }
  const bh = Math.min(18, h * 0.26);
  brickField(ctx, (u, v) => [x + u * w, y - bh + v * bh], Math.max(4, Math.round(w / 13)), 3, { palette: ['#7d8488', '#6c7478', '#8a8f8c'], mortar: '#4f5558', seed: seed + 3, gap: 0.1, speck: 0.5, edgeLight: 0.4 });
  // 木格小窗
  const wx = x + w * (0.2 + rnd() * 0.4), wy = y - h * 0.66, ww = 18, wh = 22;
  ctx.fillStyle = '#3a2a1c'; ctx.fillRect(wx, wy, ww, wh);
  ctx.strokeStyle = '#c8a070'; ctx.lineWidth = 1; ctx.strokeRect(wx + 0.5, wy + 0.5, ww - 1, wh - 1);
  for (let i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(wx + i * ww / 3, wy); ctx.lineTo(wx + i * ww / 3, wy + wh); ctx.moveTo(wx, wy + i * wh / 3); ctx.lineTo(wx + ww, wy + i * wh / 3); ctx.stroke(); }
  tileRoof(ctx, [[x - 6, y - h - roofH], [x + w + 6, y - h - roofH], [x + w + 12, y - h + 3], [x - 12, y - h + 3]], { rows: 3, seed, color: '#39424a', light: '#b4bec2', ridgeW: 1.5 });
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x - 12, y - h + 4.6); ctx.lineTo(x + w + 12, y - h + 4.6); ctx.stroke();
  const tn = Math.round((w + 24) / 9);
  for (let i = 0; i <= tn; i++) { const tx = x - 12 + i * 9; ctx.fillStyle = '#b9c3c7'; ctx.beginPath(); ctx.arc(tx, y - h + 3.4, 2.3, 0, 6.2832); ctx.fill(); ctx.fillStyle = '#272e33'; ctx.beginPath(); ctx.arc(tx, y - h + 3.4, 0.9, 0, 6.2832); ctx.fill(); }
  inkLine(ctx, [[x - 8, y - h - roofH], [x + w + 8, y - h - roofH]], { w: 2.8, color: '#22282d', alpha: 0.92, seed: seed + 1, taper: 0.2 });
  inkLine(ctx, [[x - 8, y - h - roofH], [x - 17, y - h - roofH - 8]], { w: 2.4, color: '#22282d', alpha: 0.92, seed: seed + 2, taper: 1 });
  inkLine(ctx, [[x + w + 8, y - h - roofH], [x + w + 17, y - h - roofH - 8]], { w: 2.4, color: '#22282d', alpha: 0.92, seed: seed + 3, taper: 1 });
  const sw = Math.min(26, w * 0.2);
  for (let j = 0; j < steps; j++) {
    const top = y - h - roofH - 5 - (steps - j) * 11, sx = dir > 0 ? x + w - (steps - j) * sw : x + (steps - j - 1) * sw;
    ctx.fillStyle = '#f8f5ec'; ctx.fillRect(sx, top, sw + 1, y - h - top + 2);
    ctx.fillStyle = 'rgba(120,116,104,0.18)'; ctx.fillRect(sx, top, sw + 1, 3);
    const L = sx - 5, R = sx + sw + 5;
    ctx.fillStyle = '#2b3238'; ctx.beginPath();
    if (dir > 0) { ctx.moveTo(L, top); ctx.lineTo(L, top - 5); ctx.lineTo(R, top - 5); ctx.lineTo(R + 10, top - 13); ctx.lineTo(R + 4, top); }
    else { ctx.moveTo(R, top); ctx.lineTo(R, top - 5); ctx.lineTo(L, top - 5); ctx.lineTo(L - 10, top - 13); ctx.lineTo(L - 4, top); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(L, top - 5.6); ctx.lineTo(R, top - 5.6); ctx.stroke();
  }
  ctx.restore();
}

function planeTree(ctx) {
  const bark = { color: '#5c4d3e', bark: '#1d1711', outline: 0.9, light: '#bda37e' };
  tree(ctx, [[1180, 520], [1162, 430], [1192, 340], [1152, 240], [1182, 150]], 46, 14, { ...bark, seed: 5, barkN: 80 });
  [[[1192, 340], [1282, 292], [1382, 272], [1474, 250]], [[1152, 240], [1082, 190], [992, 170], [900, 150]], [[1182, 150], [1242, 110], [1322, 90]],
  [[1162, 430], [1062, 392], [962, 380]], [[1282, 292], [1332, 330], [1422, 342]], [[1082, 190], [1042, 130], [1002, 100]]]
    .forEach((b, i) => tree(ctx, b, 15 - i, 3, { ...bark, seed: 21 + i, barkN: 26 }));
  const back = ['#7a4f1c', '#a86d3b', '#c98a3a', '#d9a64b'], front = ['#b06a22', '#d9932e', '#ecb84a', '#fdeaa6'];
  const cl = [[1380, 250, 172, 90], [1000, 160, 182, 92], [1300, 90, 142, 60], [962, 380, 132, 60], [1422, 342, 122, 56], [1042, 110, 122, 56]];
  cl.forEach((c, i) => foliage(ctx, c[0], c[1], c[2], c[3], { count: 210, palette: back, size: [10, 18], seed: 60 + i, alpha: 0.92, bias: 0.6, vein: 0.35, outline: 0.3 }));
  cl.forEach((c, i) => foliage(ctx, c[0] - 14, c[1] - 12, c[2] * 0.84, c[3] * 0.8, { count: 170, palette: front, size: [9, 16], seed: 90 + i, alpha: 0.96, bias: 0.7, vein: 0.45, outline: 0.35 }));
  // 逆光透亮叶缘
  const rnd = mulberry32(123);
  for (let i = 0; i < 160; i++) { const c = cl[i % cl.length], x = c[0] + (rnd() - 0.5) * c[2] * 1.5, y = c[1] + (rnd() - 0.5) * c[3] * 1.4; leaf(ctx, x, y, 6 + rnd() * 6, rnd() * 6.28, '#fff3c0', { type: 'plane', vein: 0, shade: 0, alpha: 0.5 }); }
}

function outside(ctx, W, H) {
  const { x0, x1, y0, y1 } = WIN;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#a5c4ce'], [0.34, '#d2e2e0'], [0.7, '#efefdf'], [1, '#e2dcc6']]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  cloudBand(ctx, 700, 150, 540, 46, { color: '#ffffff', line: '#ffffff', alpha: 0.5, seed: 4, lineAlpha: 0.4 });
  cloudBand(ctx, 1360, 128, 460, 40, { color: '#fbfaf2', line: '#ffffff', alpha: 0.45, seed: 6, lineAlpha: 0.35 });
  gongbiMountain(ctx, ridge(21, x0 - 60, x1 + 60, 300, 150, 54), { base: 430, seed: 3, top: '#1c4d6b', mid: '#3a7a5c', ochre: '#b8834a', foot: '#dfe2d0', gold: 0.85, pines: 24, cun: 1, mistBand: [348, 424], mistAlpha: 0.5 });
  gongbiMountain(ctx, ridge(37, x0 - 60, x1 + 60, 352, 96, 48), { base: 442, seed: 8, top: '#2c6a7a', mid: '#5a9478', ochre: '#c0955e', foot: '#e8e4d0', gold: 0.55, pines: 12, cun: 0.8, mistBand: [392, 440], mistAlpha: 0.45 });
  const rnd = mulberry32(17);
  for (let i = 0; i < 14; i++) foliage(ctx, x0 + rnd() * (x1 - x0), 452 + rnd() * 22, 60 + rnd() * 50, 26 + rnd() * 20, { count: 50, palette: ['#4c5a3a', '#6b7a4c', '#8a9460'], size: [4, 8], seed: 300 + i, alpha: 0.85 });
  let hx = x0 - 40;
  while (hx < x1 + 60) { const w = 150 + rnd() * 120, h = 74 + rnd() * 40; huiHouse(ctx, hx, 488 + rnd() * 10, w, h, { seed: (hx | 0) + 5, steps: 1 + ((rnd() * 3) | 0), dir: rnd() < 0.5 ? 1 : -1 }); hx += w + 22 + rnd() * 50; }
  planeTree(ctx);
  rain(ctx, W, H, { count: 340, angle: 0.24, len: [40, 120], alpha: 0.32, color: '#f6faf8', seed: 5, width: 1.1 });
  ctx.restore();
}

function windowFrame(ctx) {
  const { x0, x1, y0, y1 } = WIN;
  wood(ctx, x0 - 28, y0 - 28, x1 - x0 + 56, 28); wood(ctx, x0 - 28, y1, x1 - x0 + 56, 24);
  wood(ctx, x0 - 28, y0, 28, y1 - y0); wood(ctx, x1, y0, 28, y1 - y0);
  lattice(ctx, x0, y0, x0 + SIDE, y1); lattice(ctx, x1 - SIDE, y0, x1, y1);
  wood(ctx, x0 + SIDE - 7, y0, 14, y1 - y0); wood(ctx, x1 - SIDE - 7, y0, 14, y1 - y0);
  // 铜质合页
  for (const hx of [x0 + SIDE - 5, x1 - SIDE - 5]) for (const hy of [y0 + 56, (y0 + y1) / 2 - 14, y1 - 84]) {
    ctx.fillStyle = lin(ctx, hx, hy, hx + 10, hy + 28, [[0, '#f3d98a'], [0.5, '#c79a3e'], [1, '#7d5a1e']]); ctx.fillRect(hx, hy, 10, 28);
    ctx.strokeStyle = 'rgba(70,46,12,0.8)'; ctx.lineWidth = 1; ctx.strokeRect(hx + 0.5, hy + 0.5, 9, 27);
    ctx.fillStyle = '#5c3f12'; for (const sy of [hy + 6, hy + 22]) { ctx.beginPath(); ctx.arc(hx + 5, sy, 1.6, 0, 6.2832); ctx.fill(); }
  }
  // 窗台板
  ctx.fillStyle = lin(ctx, 0, y1 + 24, 0, TB, [[0, '#dccfb2'], [1, '#c2b28f']]); ctx.fillRect(0, y1 + 24, 1920, TB - y1 - 24);
  ctx.strokeStyle = 'rgba(255,246,222,0.7)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, y1 + 24.6); ctx.lineTo(1920, y1 + 24.6); ctx.stroke();
  ctx.strokeStyle = 'rgba(60,44,24,0.3)'; ctx.beginPath(); ctx.moveTo(0, TB - 0.5); ctx.lineTo(1920, TB - 0.5); ctx.stroke();
}

// 素雅留白装裱挂轴（淡墨青绿，无字）
function wallScroll(ctx) {
  const x = 1722, y = 118, w = 152, h = 404;
  ctx.fillStyle = 'rgba(40,30,16,0.28)'; ctx.fillRect(x + 5, y + 6, w, h);
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, '#d6ccb4'], [0.5, '#e8e1cd'], [1, '#c9bea2']]); ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(90,74,50,0.55)'; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  const px = x + 15, py = y + 36, pw = w - 30, ph = h - 80;
  ctx.fillStyle = lin(ctx, 0, py, 0, py + ph, [[0, '#f5efe0'], [1, '#e8e0c9']]); ctx.fillRect(px, py, pw, ph);
  ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
  gongbiMountain(ctx, ridge(77, px - 12, px + pw + 12, py + ph * 0.5, ph * 0.34, 26), { base: py + ph, seed: 12, top: '#4f7484', mid: '#86a692', ochre: '#c4a67a', foot: '#f1ead9', gold: 0.4, line: 0.55, cun: 0.8, pines: 6, scale: 0.6, mistBand: [py + ph * 0.7, py + ph * 0.92], mistAlpha: 0.55 });
  gongbiMountain(ctx, ridge(79, px - 12, px + pw + 12, py + ph * 0.72, ph * 0.2, 22), { base: py + ph, seed: 14, top: '#2f5568', mid: '#5b8a72', ochre: '#b58c58', foot: '#ebe3ce', gold: 0.45, line: 0.6, cun: 0.8, scale: 0.55 });
  ctx.restore();
  ctx.strokeStyle = 'rgba(90,74,50,0.4)'; ctx.strokeRect(px + 0.5, py + 0.5, pw - 1, ph - 1);
  wood(ctx, x - 6, y - 8, w + 12, 9); wood(ctx, x - 8, y + h, w + 16, 11);
}

function desk(ctx, W, H) {
  ctx.fillStyle = lin(ctx, 0, TB, 0, H, [[0, '#6f4224'], [0.22, '#5b3319'], [1, '#2b170a']]); ctx.fillRect(0, TB, W, H - TB);
  ctx.save(); ctx.beginPath(); ctx.rect(0, TB, W, H - TB); ctx.clip();
  const rnd = mulberry32(31);
  for (let i = 0; i < 110; i++) {
    const y = TB + rnd() * (H - TB);
    ctx.strokeStyle = rnd() < 0.55 ? 'rgba(20,10,4,0.2)' : 'rgba(255,206,146,0.09)'; ctx.lineWidth = 0.6 + rnd() * 1.3;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 14, W * 0.65, y + (rnd() - 0.5) * 14, W, y + (rnd() - 0.5) * 10); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, TB, 0, TB + 12, [[0, 'rgba(255,216,164,0.55)'], [1, 'rgba(255,216,164,0)']]); ctx.fillRect(0, TB, W, 12);
}

const roof = (ctx, cx, y, w, h) => {
  ctx.beginPath(); ctx.moveTo(cx - w - 14, y); ctx.quadraticCurveTo(cx - w * 0.5, y - h * 0.35, cx - w * 0.2, y - h); ctx.lineTo(cx + w * 0.2, y - h); ctx.quadraticCurveTo(cx + w * 0.5, y - h * 0.35, cx + w + 14, y); ctx.closePath();
  ctx.fillStyle = '#2b3943'; ctx.fill(); ctx.strokeStyle = '#121a20'; ctx.lineWidth = 1; ctx.stroke();
  inkLine(ctx, [[cx - w - 14, y], [cx - w - 27, y - 9]], { w: 2, color: '#121a20', alpha: 0.92, taper: 1 });
  inkLine(ctx, [[cx + w + 14, y], [cx + w + 27, y - 9]], { w: 2, color: '#121a20', alpha: 0.92, taper: 1 });
  inkLine(ctx, [[cx - w * 0.2, y - h], [cx + w * 0.2, y - h]], { w: 2.4, color: PIG.jin, alpha: 0.95, taper: 0.2 });
  ctx.strokeStyle = 'rgba(168,188,198,0.55)'; ctx.lineWidth = 0.7;
  for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(cx + i * w * 0.032, y - h); ctx.lineTo(cx + i * (w + 14) / 6.6, y); ctx.stroke(); }
};
function pavilion(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#cbb891'; ctx.fillRect(-72, 0, 144, 11); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1; ctx.strokeRect(-72, 0, 144, 11);
  for (const cx of [-54, -20, 20, 54]) { ctx.fillStyle = lin(ctx, cx - 3, 0, cx + 3, 0, [[0, '#a24a34'], [1, '#6c2a1c']]); ctx.fillRect(cx - 3, -48, 6, 48); }
  ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-72, -11); ctx.lineTo(72, -11); ctx.stroke();
  for (let i = -7; i <= 7; i++) { ctx.beginPath(); ctx.moveTo(i * 10, -11); ctx.lineTo(i * 10, 0); ctx.stroke(); }
  roof(ctx, 0, -48, 96, 20); roof(ctx, 0, -76, 60, 22);
  ctx.fillStyle = PIG.jin; ctx.beginPath(); ctx.arc(0, -100, 3, 0, 6.2832); ctx.fill();
  ctx.restore();
}
function bridge(ctx, x, y) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-96, 0); ctx.quadraticCurveTo(0, -48, 96, 0); ctx.lineTo(96, 11); ctx.quadraticCurveTo(0, -26, -96, 11); ctx.closePath();
  ctx.fillStyle = '#dcd2ba'; ctx.fill(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 11, 36, 23, 0, Math.PI, 0); ctx.fillStyle = 'rgba(52,74,76,0.6)'; ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-96, -7); ctx.quadraticCurveTo(0, -55, 96, -7); ctx.stroke();
  for (let i = -8; i <= 8; i++) { const t = (i + 8) / 16, bx = -96 + 192 * t, by = -7 - 48 * Math.sin(Math.PI * t) * 0.5; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + 9); ctx.stroke(); }
  ctx.restore();
}

// 案头青绿残卷：包首云锦 + 微缩工笔重彩画心 + 毛边撕裂口
function scrollOnDesk(ctx) {
  const at = (u, v) => bil(SQ, u, v), rnd = mulberry32(88);
  poly(ctx, SQ.map(p => [p[0] + 9, p[1] + 12])); ctx.fillStyle = 'rgba(18,8,2,0.38)'; ctx.fill();
  const tear = (amp, off) => { const pts = [], n = 46; for (let i = 0; i <= n; i++) { const v = i / n; pts.push(at(0.022 + off + amp * (0.3 * Math.sin(v * 11) + 0.7 * rnd()), v)); } return pts; };
  [[0.07, 0.036, '#cbbd9c'], [0.05, 0.02, '#dcd0b0'], [0.034, 0.008, '#eadfc6']].forEach(([amp, off, col]) => {
    const L = tear(amp, off); poly(ctx, [...L, at(1, 1), at(1, 0)]); ctx.fillStyle = col; ctx.fill();
    ctx.strokeStyle = 'rgba(64,46,24,0.4)'; ctx.lineWidth = 1; ctx.stroke();
  });
  const L0 = tear(0.024, 0), main = [...L0, at(1, 1), at(1, 0)];
  ctx.save(); poly(ctx, main); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, 620, 0, 1000, [[0, '#f4ecd8'], [1, '#e5d9bd']]); ctx.fillRect(380, 600, 1220, 420);
  // 深靛蓝云锦包首
  const bq = [at(0, 0), at(0.17, 0), at(0.17, 1), at(0, 1)];
  poly(ctx, bq); ctx.fillStyle = lin(ctx, bq[0][0], 0, bq[1][0], 0, [[0, '#182c52'], [0.5, '#254272'], [1, '#172848']]); ctx.fill();
  ctx.save(); poly(ctx, bq); ctx.clip();
  ctx.strokeStyle = 'rgba(235,208,134,0.8)'; ctx.lineWidth = 1.2;
  for (let j = 0; j < 14; j++) for (let i = 0; i < 3; i++) { const c = at(0.012 + i * 0.052, 0.04 + j * 0.07); huiwen(ctx, c[0], c[1], 13); }
  ctx.strokeStyle = 'rgba(235,208,134,0.45)'; ctx.lineWidth = 1;
  for (let j = 0; j < 7; j++) { const c = at(0.02, 0.08 + j * 0.14); ctx.beginPath(); ctx.arc(c[0] + 40, c[1], 16, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(c[0] + 62, c[1] + 6, 9, 0, 6.2832); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(235,208,134,0.9)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(bq[1][0], bq[1][1]); ctx.lineTo(bq[2][0], bq[2][1]); ctx.stroke();
  // 绫边
  poly(ctx, [at(0.17, 0), at(0.2, 0), at(0.2, 1), at(0.17, 1)]); ctx.fillStyle = '#d9cba6'; ctx.fill();
  // 画心：微缩青绿重彩
  const o = at(0.205, 0.05), ex = at(0.965, 0.05), ey = at(0.205, 0.95), LW = 1000, LH = 400;
  ctx.save();
  ctx.transform((ex[0] - o[0]) / LW, (ex[1] - o[1]) / LW, (ey[0] - o[0]) / LH, (ey[1] - o[1]) / LH, o[0], o[1]);
  ctx.beginPath(); ctx.rect(0, 0, LW, LH); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, 0, 0, LH, [[0, '#ebe4cd'], [0.5, '#e0e1c9'], [1, '#cfd6c4']]); ctx.fillRect(0, 0, LW, LH);
  gongbiMountain(ctx, ridge(51, -20, LW + 20, 190, 150, 42), { base: 262, seed: 31, top: '#1c4d6b', mid: '#3a7a5c', ochre: '#b8834a', foot: '#d6d8c4', gold: 0.9, pines: 18, cun: 1, scale: 0.55, mistBand: [212, 264], mistAlpha: 0.5 });
  gongbiMountain(ctx, ridge(53, -20, LW + 20, 232, 90, 36), { base: 288, seed: 33, top: '#2c6a7a', mid: '#5a9478', ochre: '#c0955e', foot: '#dfe0cc', gold: 0.6, pines: 12, cun: 0.8, scale: 0.5 });
  ctx.fillStyle = lin(ctx, 0, 272, 0, LH, [[0, '#d2dace'], [1, '#a8bcb4']]); ctx.fillRect(0, 272, LW, LH - 272);
  for (let i = 0; i < 46; i++) { const y = 282 + rnd() * 108, x = rnd() * LW; ctx.strokeStyle = 'rgba(255,255,255,0.42)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 18 + rnd() * 40, y); ctx.stroke(); }
  // 柳岸
  ctx.fillStyle = '#8fa07a'; ctx.beginPath(); ctx.moveTo(0, 330); ctx.quadraticCurveTo(160, 300, 300, 336); ctx.lineTo(300, 360); ctx.lineTo(0, 360); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 16; i++) { const bx = 20 + i * 16 + rnd() * 6, by = 318 + rnd() * 8; inkLine(ctx, [[bx, by], [bx + 5, by + 22], [bx - 3, by + 46]], { w: 1, color: '#4f6b3a', alpha: 0.75, seed: i, jitter: 0.4, taper: 1 }); }
  bridge(ctx, 380, 342); pavilion(ctx, 660, 318, 1.05);
  ctx.fillStyle = '#7f9070'; ctx.beginPath(); ctx.moveTo(560, 320); ctx.quadraticCurveTo(760, 296, 1000, 322); ctx.lineTo(1000, 348); ctx.lineTo(560, 348); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 7; i++) foliage(ctx, 760 + i * 34, 300 - (i % 2) * 8, 26, 18, { count: 26, palette: ['#8a2c1c', '#b5432e', '#d9642e', '#f08a3c'], size: [3, 6], seed: 400 + i, alpha: 0.95, vein: 0.2 });
  for (let i = 0; i < 5; i++) foliage(ctx, 150 + i * 40, 316, 26, 16, { count: 24, palette: ['#3f5a34', '#5f7a44', '#86a05c'], size: [3, 6], seed: 430 + i, alpha: 0.92, vein: 0.2 });
  cloudBand(ctx, 420, 96, 420, 34, { color: '#fff8e2', line: PIG.jin, alpha: 0.55, seed: 61, lineAlpha: 0.85 });
  cloudBand(ctx, 780, 150, 360, 28, { color: '#fff8e2', line: PIG.jin, alpha: 0.5, seed: 63, lineAlpha: 0.8 });
  ctx.restore();
  ctx.strokeStyle = 'rgba(90,66,36,0.6)'; ctx.lineWidth = 1.2;
  poly(ctx, [at(0.205, 0.05), at(0.965, 0.05), at(0.965, 0.95), at(0.205, 0.95)]); ctx.stroke();
  // 自然淡茶水晕
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  softBlob(ctx, at(0.12, 0.5)[0], at(0.12, 0.5)[1], 150, 110, '#c9a877', 0.34, 0);
  softBlob(ctx, at(0.26, 0.2)[0], at(0.26, 0.2)[1], 90, 60, '#d4b98c', 0.22, 0);
  softBlob(ctx, at(0.2, 0.82)[0], at(0.2, 0.82)[1], 110, 70, '#c9a877', 0.24, 0);
  ctx.restore();
  ctx.restore();
  // 毛边纤维撕裂口
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < L0.length - 1; i++) {
    const p = L0[i], q = L0[i + 1];
    for (let k = 0; k < 9; k++) {
      const t = rnd(), x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, L = 4 + rnd() * 16, a = Math.PI + (rnd() - 0.5) * 1.5;
      ctx.strokeStyle = rnd() < 0.6 ? 'rgba(250,244,228,0.9)' : 'rgba(150,120,80,0.6)'; ctx.lineWidth = 0.6 + rnd() * 0.8;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); ctx.stroke();
    }
  }
  ctx.restore();
  inkLine(ctx, L0, { w: 1.6, color: '#4a3620', alpha: 0.7, seed: 9, jitter: 0.6, taper: 0.2 });
}

function objects(ctx) {
  const rnd = mulberry32(7);
  // 黄铜镇纸
  ctx.save(); ctx.translate(1170, 694); ctx.rotate(-0.028);
  ctx.fillStyle = 'rgba(18,8,2,0.4)'; ctx.fillRect(-152, 8, 304, 14);
  ctx.fillStyle = lin(ctx, 0, -13, 0, 11, [[0, '#f8e094'], [0.42, '#d4a646'], [1, '#86601f']]); ctx.fillRect(-152, -13, 304, 24);
  ctx.strokeStyle = 'rgba(86,58,18,0.85)'; ctx.lineWidth = 1; ctx.strokeRect(-152, -13, 304, 24);
  ctx.strokeStyle = 'rgba(255,248,214,0.9)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-150, -10); ctx.lineTo(150, -10); ctx.stroke();
  ctx.strokeStyle = 'rgba(104,72,24,0.75)'; ctx.lineWidth = 1; for (let i = -6; i <= 5; i++) huiwen(ctx, i * 24 + 2, -5, 13);
  ctx.restore();
  // 冰裂纹青瓷洗
  ctx.save(); ctx.translate(1640, 772);
  ctx.fillStyle = 'rgba(18,8,2,0.4)'; ctx.beginPath(); ctx.ellipse(9, 12, 100, 22, 0, 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-92, -6); ctx.bezierCurveTo(-88, 54, -42, 68, 0, 68); ctx.bezierCurveTo(42, 68, 88, 54, 92, -6); ctx.closePath();
  ctx.fillStyle = lin(ctx, -92, 0, 92, 0, [[0, '#9cc2b2'], [0.34, '#cfe6d8'], [0.7, '#8cb6a6'], [1, '#648e7e']]); ctx.fill();
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(52,84,74,0.6)'; ctx.lineWidth = 0.9;
  for (let i = 0; i < 22; i++) { let x = -92 + rnd() * 184, y = -6 + rnd() * 74; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rnd() - 0.5) * 34; y += (rnd() - 0.3) * 22; ctx.lineTo(x, y); } ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(34,62,52,0.75)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-92, -6); ctx.bezierCurveTo(-88, 54, -42, 68, 0, 68); ctx.bezierCurveTo(42, 68, 88, 54, 92, -6); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -6, 92, 25, 0, 0, 6.2832); ctx.fillStyle = '#dceddf'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -3, 79, 20, 0, 0, 6.2832); ctx.fillStyle = lin(ctx, -74, -20, 74, 20, [[0, '#b4d2c8'], [0.5, '#e8f4ee'], [1, '#96bcb0']]); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(-22, -8, 40, 8, 0, 3.4, 4.6); ctx.stroke();
  ctx.restore();
  // 青玉笔山
  ctx.save(); ctx.translate(1330, 906);
  ctx.fillStyle = 'rgba(18,8,2,0.4)'; ctx.beginPath(); ctx.ellipse(6, 8, 92, 12, 0, 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-88, 6); ctx.quadraticCurveTo(-72, -18, -52, -30); ctx.quadraticCurveTo(-38, -14, -24, -22); ctx.quadraticCurveTo(-10, -56, 6, -62); ctx.quadraticCurveTo(22, -50, 32, -24); ctx.quadraticCurveTo(46, -34, 58, -34); ctx.quadraticCurveTo(76, -18, 90, 6); ctx.closePath();
  ctx.fillStyle = lin(ctx, -88, 0, 90, 0, [[0, '#7fae94'], [0.4, '#c6e2cf'], [0.75, '#8fbfa4'], [1, '#5f8c76']]); ctx.fill();
  ctx.strokeStyle = 'rgba(34,62,48,0.8)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-50, -27); ctx.quadraticCurveTo(-36, -13, -24, -20); ctx.quadraticCurveTo(-10, -52, 6, -58); ctx.stroke();
  ctx.restore();
  // 精雕毛笔
  ctx.save(); ctx.translate(1180, 952); ctx.rotate(-0.09);
  ctx.fillStyle = 'rgba(18,8,2,0.35)'; ctx.fillRect(-200, 5, 380, 8);
  ctx.fillStyle = lin(ctx, 0, -6, 0, 6, [[0, '#8a5a2e'], [0.4, '#5e3a1c'], [1, '#2e1a0a']]); ctx.fillRect(-170, -6, 300, 12);
  ctx.strokeStyle = 'rgba(20,10,4,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(-170, -6, 300, 12);
  ctx.fillStyle = PIG.jin; ctx.fillRect(-100, -6, 6, 12); ctx.fillRect(96, -6, 10, 12);
  ctx.fillStyle = '#e9e2cf'; ctx.fillRect(130, -7, 14, 14);
  ctx.beginPath(); ctx.moveTo(144, -7); ctx.quadraticCurveTo(176, -5, 196, 0); ctx.quadraticCurveTo(176, 5, 144, 7); ctx.closePath();
  ctx.fillStyle = lin(ctx, 144, 0, 198, 0, [[0, '#f2ecdc'], [0.55, '#b9b0a0'], [1, '#1e1b18']]); ctx.fill(); ctx.strokeStyle = 'rgba(30,24,18,0.6)'; ctx.stroke();
  ctx.restore();
  // 白瓷盖碗 + 轻烟
  ctx.save(); ctx.translate(300, 868);
  ctx.fillStyle = 'rgba(18,8,2,0.4)'; ctx.beginPath(); ctx.ellipse(8, 10, 84, 16, 0, 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-70, -30); ctx.bezierCurveTo(-66, 28, -34, 40, 0, 40); ctx.bezierCurveTo(34, 40, 66, 28, 70, -30); ctx.closePath();
  ctx.fillStyle = lin(ctx, -70, 0, 70, 0, [[0, '#e4e6e0'], [0.36, '#ffffff'], [0.75, '#d5d8d2'], [1, '#a9aeaa']]); ctx.fill();
  ctx.strokeStyle = 'rgba(70,78,78,0.7)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -30, 70, 15, 0, 0, 6.2832); ctx.fillStyle = '#f6f7f2'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-58, -32); ctx.quadraticCurveTo(-40, -62, 0, -64); ctx.quadraticCurveTo(40, -62, 58, -32); ctx.closePath();
  ctx.fillStyle = lin(ctx, -58, 0, 58, 0, [[0, '#e8eae4'], [0.4, '#ffffff'], [1, '#b9bfba']]); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fbfcf8'; ctx.beginPath(); ctx.ellipse(0, -66, 11, 5, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.restore();
  softBlob(ctx, 300, 760, 46, 90, '#ffffff', 0.22, 0.3);
  softBlob(ctx, 322, 700, 34, 80, '#ffffff', 0.16, -0.2);
}

export default {
  async draw(ctx, W, H) {
    paper(ctx, W, H, { seed: 2, base: '#efe6d2', dark: '#dccfb2', fibers: 600, vignette: 0.12, grain: 0.08 });
    outside(ctx, W, H);
    windowFrame(ctx);
    wallScroll(ctx);
    desk(ctx, W, H);
    scrollOnDesk(ctx);
    objects(ctx);
    grainOverlay(ctx, W, H, { seed: 9, strength: 0.09 });
    bottomShade(ctx, W, H, { start: 0.82, strength: 0.3, color: '#1a140c' });
  }
};
