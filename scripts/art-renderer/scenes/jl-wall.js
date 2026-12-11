// 江左补卷录 · 黄昏明城墙 · 铭文城砖 —— 空镜见人（画面无人物、无任何文字）
import { mulberry32, makeNoise, fbm } from '../lib/noise.js';
import { paper, bottomShade, grainOverlay, rgba, mixHex } from '../lib/paper.js';
import { softBlob, mist, leaf, foliage, tree, gongbiMountain, inkLine, cloudBand, brickField } from '../lib/gongbi.js';

const F = 1000, YH = 430, HC = 5, HW = 5.6, PAR_H = 2.0, PAR_T = 0.8, SILL = 1.25, WALL_H = 12, DS = 0.5;
const proj = (X, Y, Z) => { const z = Math.max(Z, 1.2); return [960 + F * X / z, YH + F * (HC - Y) / z]; };
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, a, b, c, d, fill) => { poly(ctx, [a, b, c, d]); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[2] === undefined ? s[1] : rgba(s[1], s[2])); return g; };
const bil = (q, u, v) => [(1 - u) * (1 - v) * q[0][0] + u * (1 - v) * q[1][0] + u * v * q[2][0] + (1 - u) * v * q[3][0], (1 - u) * (1 - v) * q[0][1] + u * (1 - v) * q[1][1] + u * v * q[2][1] + (1 - u) * v * q[3][1]];

// 城墙中线（地面坐标 X,Z，米）：右前景起步 → S 型蜿蜒 → 融入远山暮霭
const PATH = [[2.9, 2], [2.4, 6], [1.4, 11], [-1.5, 17], [-6.5, 24], [-13, 33], [-19, 45], [-23, 62], [-24.5, 85], [-22, 115], [-16, 150], [-8, 195], [-1, 250], [3, 320], [1, 420], [-4, 560], [-8, 760]];
const S = [];
(function build() {
  const P = [PATH[0], ...PATH, PATH[PATH.length - 1]], raw = [];
  for (let i = 1; i < P.length - 2; i++) {
    const p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
    for (let k = 0; k < 60; k++) {
      const t = k / 60, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      raw.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  raw.push(PATH[PATH.length - 1]);
  const L = [0]; for (let i = 1; i < raw.length; i++) L.push(L[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const n = Math.floor(L[L.length - 1] / DS);
  for (let j = 0, k = 0; j <= n; j++) {
    const s = j * DS; while (k < L.length - 2 && L[k + 1] < s) k++;
    const t = (s - L[k]) / (L[k + 1] - L[k] || 1);
    S.push({ x: raw[k][0] + (raw[k + 1][0] - raw[k][0]) * t, z: raw[k][1] + (raw[k + 1][1] - raw[k][1]) * t });
  }
  for (let j = 0; j < S.length; j++) {
    const a = S[Math.max(0, j - 1)], b = S[Math.min(S.length - 1, j + 1)];
    const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1;
    S[j].tx = dx / l; S[j].tz = dz / l; S[j].nx = -dz / l; S[j].nz = dx / l;
  }
})();
const at = (s) => { const f = Math.min(S.length - 1.001, Math.max(0, s / DS)), i = Math.floor(f), t = f - i, a = S[i], b = S[i + 1]; return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, tx: a.tx + (b.tx - a.tx) * t, tz: a.tz + (b.tz - a.tz) * t, nx: a.nx + (b.nx - a.nx) * t, nz: a.nz + (b.nz - a.nz) * t }; };
const edge = (s, off) => { const p = at(s); return [p.x + p.nx * off, p.z + p.nz * off]; };
const P = (s, off, Y) => { const e = edge(s, off); return proj(e[0], Y, e[1]); };
const sAtZ = (off, Z) => { for (let i = 1; i < S.length; i++) { const a = edge((i - 1) * DS, off), b = edge(i * DS, off); if (a[1] <= Z && b[1] >= Z) return (i - 1 + (Z - a[1]) / (b[1] - a[1] || 1)) * DS; } return 0; };

function ridge(seed, x0, x1, y0, amp, n) {
  const nz = makeNoise(seed), pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t;
    pts.push([x, y0 - amp * (fbm(nz, t * 3.4, seed * 0.37, 4) * 1.3 - 0.22) - amp * 0.3 * Math.sin(Math.PI * t)]);
  }
  return pts;
}
function house(ctx, x, y, w, h, seed) {
  const rnd = mulberry32(seed);
  ctx.fillStyle = lin(ctx, 0, y - h, 0, y, [[0, '#f1dfc4'], [1, '#d2c0a2']]); ctx.fillRect(x, y - h, w, h);
  ctx.fillStyle = '#39424a'; ctx.beginPath(); ctx.moveTo(x - 6, y - h + 2); ctx.lineTo(x + 2, y - h - h * 0.42); ctx.lineTo(x + w - 2, y - h - h * 0.42); ctx.lineTo(x + w + 6, y - h + 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#1c2228'; ctx.lineWidth = 1; ctx.stroke();
  inkLine(ctx, [[x + 2, y - h - h * 0.42], [x - 5, y - h - h * 0.42 - 4]], { w: 1.6, color: '#1c2228', alpha: 0.9, taper: 1 });
  inkLine(ctx, [[x + w - 2, y - h - h * 0.42], [x + w + 5, y - h - h * 0.42 - 4]], { w: 1.6, color: '#1c2228', alpha: 0.9, taper: 1 });
  ctx.strokeStyle = 'rgba(255,240,208,0.75)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - 5, y - h + 2.6); ctx.lineTo(x + w + 5, y - h + 2.6); ctx.stroke();
  ctx.fillStyle = 'rgba(58,64,68,0.75)'; for (let i = 0; i < 2; i++) ctx.fillRect(x + w * (0.22 + i * 0.42), y - h * 0.62, 3 + rnd() * 3, 4 + rnd() * 3);
  ctx.strokeStyle = 'rgba(70,60,44,0.4)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(x, y - 1); ctx.lineTo(x + w, y - 1); ctx.stroke();
}

function drawSky(ctx, W) {
  ctx.save(); ctx.globalAlpha = 0.95;
  ctx.fillStyle = lin(ctx, 0, 0, 0, 452, [[0, '#234257'], [0.4, '#58848c'], [0.72, '#c79f6c'], [0.88, '#e4b676'], [1, '#f2d6a6']]);
  ctx.fillRect(0, 0, W, 470); ctx.restore();
  softBlob(ctx, 620, 446, 1000, 200, '#f4c488', 0.5, 0, 'screen');
  softBlob(ctx, 420, 440, 460, 120, '#fde6bc', 0.5, 0, 'screen');
  const c = document.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d');
  x.fillStyle = '#f6f3e8'; x.beginPath(); x.arc(80, 80, 46, 0, 6.2832); x.fill();
  x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(95, 69, 45, 0, 6.2832); x.fill();
  softBlob(ctx, 1575, 128, 150, 150, '#dfe9ec', 0.22, 0, 'screen');
  ctx.save(); ctx.drawImage(c, 1495, 48); ctx.restore();
  cloudBand(ctx, 520, 250, 620, 70, { color: '#e8c39a', line: '#f2d9a0', alpha: 0.55, seed: 3, lineAlpha: 0.5 });
  cloudBand(ctx, 1180, 190, 560, 60, { color: '#a9b9b6', line: '#f0d6a0', alpha: 0.5, seed: 7, lineAlpha: 0.45 });
  cloudBand(ctx, 900, 330, 700, 50, { color: '#e9b98a', line: '#f6e0ae', alpha: 0.5, seed: 11, lineAlpha: 0.5 });
  cloudBand(ctx, 300, 120, 420, 50, { color: '#8fa6ac', line: '#e8cf9c', alpha: 0.4, seed: 15, lineAlpha: 0.35 });
  cloudBand(ctx, 1650, 300, 420, 46, { color: '#d9b08c', line: '#f2dcae', alpha: 0.45, seed: 19, lineAlpha: 0.4 });
}

function drawFar(ctx, W, H) {
  gongbiMountain(ctx, ridge(5, -40, W + 40, 372, 150, 56), { base: 446, seed: 5, top: '#6c94a6', mid: '#93b8a6', ochre: '#c9a678', foot: '#ecd2a6', alpha: 0.9, line: 0.3, cun: 0.6, gold: 0.5, pines: 10, scale: 0.8 });
  mist(ctx, W, [372, 420], { color: '#f6e3c2', alpha: 0.4, count: 20, seed: 8 });
  gongbiMountain(ctx, ridge(9, -40, W + 40, 402, 120, 52), { base: 452, seed: 9, top: '#2f6a7c', mid: '#4f8f78', ochre: '#b98f58', foot: '#e0c99c', alpha: 0.94, line: 0.45, cun: 0.85, gold: 0.6, pines: 16, scale: 0.9 });
  mist(ctx, W, [404, 446], { color: '#f6e3c2', alpha: 0.38, count: 16, seed: 12 });
  gongbiMountain(ctx, ridge(15, -40, W + 40, 426, 78, 48), { base: 460, seed: 15, top: '#1b4a6a', mid: '#3a7a5c', ochre: '#b8834a', foot: '#d2bd8e', alpha: 0.97, line: 0.6, cun: 1, gold: 0.75, pines: 22, scale: 1 });
  const rnd = mulberry32(41);
  for (let i = 0; i < 18; i++) house(ctx, 990 + i * 54 + rnd() * 16, 452 + rnd() * 9, 38 + rnd() * 30, 15 + rnd() * 10, 60 + i);
  for (let i = 0; i < 9; i++) house(ctx, 10 + i * 50 + rnd() * 14, 456 + rnd() * 8, 36 + rnd() * 26, 14 + rnd() * 9, 90 + i);
  mist(ctx, W, [446, 500], { color: '#f4dfb8', alpha: 0.5, count: 24, seed: 31 });
  ctx.fillStyle = lin(ctx, 0, 452, 0, H, [[0, '#cdb082'], [0.22, '#a89468'], [0.6, '#6f6c4e'], [1, '#3f4236']]);
  ctx.fillRect(0, 456, W, H - 456);
  for (let i = 0; i < 15; i++) house(ctx, 1010 + i * 64 + rnd() * 20, 482 + rnd() * 14, 52 + rnd() * 36, 20 + rnd() * 12, 120 + i);
  const pal = ['#5c4a22', '#8a6a2e', '#b58a3a', '#d8ac4e'];
  for (let i = 0; i < 26; i++) { const x = 980 + rnd() * 960, y = 520 + rnd() * 150; foliage(ctx, x, y, 60 + rnd() * 70, 30 + rnd() * 34, { count: 60, palette: pal, size: [4, 9], seed: 200 + i, alpha: 0.9, bias: 0.6 }); }
  mist(ctx, W, [500, 600], { color: '#f0d8ae', alpha: 0.32, count: 16, seed: 33, x0: 900, x1: W });
  for (let i = 0; i < 16; i++) { const x = -20 + rnd() * 470, y = 500 + rnd() * 240; foliage(ctx, x, y, 80 + rnd() * 80, 40 + rnd() * 44, { count: 70, palette: pal, size: [5, 11], seed: 300 + i, alpha: 0.92, bias: 0.6 }); }
  // 左下角暗部：柔边晕染，避免出现硬边接缝
  softBlob(ctx, 40, 980, 520, 420, '#2c3026', 0.62, 0, 'source-over');
  softBlob(ctx, 180, 1060, 460, 260, '#23261f', 0.42, 0, 'source-over');
}

function drawTrees(ctx) {
  const bark = { color: '#4a3f36', bark: '#1f1a15', outline: 0.9, light: '#a08a6c' };
  tree(ctx, [[120, 1100], [150, 900], [130, 700], [190, 520], [280, 400]], 72, 20, { ...bark, seed: 3, barkN: 90 });
  [[[190, 520], [330, 430], [480, 390], [610, 384]], [[280, 400], [380, 300], [520, 240], [670, 222]], [[130, 700], [40, 600], [-50, 540]],
  [[280, 400], [220, 280], [160, 180], [110, 100]], [[330, 430], [420, 476], [530, 474]], [[150, 900], [60, 820], [-40, 790]], [[380, 300], [330, 200], [330, 110]]]
    .forEach((b, i) => tree(ctx, b, 20 - i * 1.2, 3.5, { ...bark, seed: 11 + i, barkN: 26 }));
  const back = ['#6d4a1e', '#a86d3b', '#c98a3a', '#d9a64b'], front = ['#b06a22', '#d9932e', '#ecb84a', '#f8e096'];
  const cl = [[300, 330, 270, 150], [530, 250, 230, 110], [110, 190, 210, 130], [70, 560, 190, 130], [470, 420, 150, 78], [660, 228, 150, 66], [250, 640, 170, 100]];
  cl.forEach((c, i) => foliage(ctx, c[0], c[1], c[2], c[3], { count: 190, palette: back, size: [11, 20], seed: 60 + i, alpha: 0.9, bias: 0.6 }));
  cl.forEach((c, i) => softBlob(ctx, c[0] - 20, c[1] - 12, c[2] * 0.8, c[3] * 0.8, '#ffe2a0', 0.2, 0, 'screen'));
  cl.forEach((c, i) => foliage(ctx, c[0] - 16, c[1] - 14, c[2] * 0.84, c[3] * 0.8, { count: 170, palette: front, size: [10, 18], seed: 90 + i, alpha: 0.96, bias: 0.7, vein: 0.45, outline: 0.3 }));
  { const rr = mulberry32(321); for (let i = 0; i < 260; i++) { const c = cl[i % cl.length], x = c[0] - 16 + (rr() - 0.5) * c[2] * 1.5, y = c[1] - 14 + (rr() - 0.5) * c[3] * 1.4; leaf(ctx, x, y, 6 + rr() * 7, rr() * 6.28, '#fff3c0', { type: 'plane', vein: 0, shade: 0, alpha: 0.5 }); } }
  // 右侧墙外：银杏金冠
  const gb = ['#7a5a1c', '#b88a2c', '#e0b23e', '#f6dc82'], gf = ['#b98a26', '#e6b83e', '#f4d264', '#fff0b0'];
  [[[1500, 770], [1540, 640], [1590, 540]], [[1790, 770], [1806, 640], [1830, 520]], [[1250, 720], [1272, 600], [1300, 520]], [[1120, 640], [1112, 560], [1104, 500]]]
    .forEach((b, i) => tree(ctx, b, 30 - i * 4, 6, { ...bark, seed: 41 + i, barkN: 30 }));
  const gr = [[1560, 520, 240, 118], [1810, 470, 210, 128], [1290, 505, 150, 78], [1104, 478, 104, 50]];
  gr.forEach((c, i) => foliage(ctx, c[0], c[1], c[2], c[3], { count: 230, palette: gb, size: [8, 14], seed: 160 + i, alpha: 0.9, bias: 0.6, type: 'ginkgo', vein: 0.2 }));
  gr.forEach((c, i) => softBlob(ctx, c[0] - 24, c[1] - 14, c[2] * 0.8, c[3] * 0.8, '#ffeaa8', 0.26, 0, 'screen'));
  gr.forEach((c, i) => foliage(ctx, c[0] - 20, c[1] - 16, c[2] * 0.84, c[3] * 0.8, { count: 200, palette: gf, size: [7, 13], seed: 180 + i, alpha: 0.96, bias: 0.7, type: 'ginkgo', vein: 0.4, outline: 0.3 }));
  { const rr = mulberry32(555); for (let i = 0; i < 240; i++) { const c = gr[i % gr.length], x = c[0] - 20 + (rr() - 0.5) * c[2] * 1.5, y = c[1] - 16 + (rr() - 0.5) * c[3] * 1.4; leaf(ctx, x, y, 5 + rr() * 6, rr() * 6.28, '#fff6cc', { type: 'ginkgo', vein: 0, shade: 0, alpha: 0.5 }); } }
}

function drawWall(ctx) {
  const rnd = mulberry32(77), chunks = [];
  for (let i0 = 0; i0 < S.length - 1;) {
    const z = S[i0].z, len = z < 40 ? 4 : z < 120 ? 8 : 16;
    let i1 = i0 + 1; while (i1 < S.length - 1 && (i1 - i0) * DS < len) i1++;
    chunks.push([i0 * DS, i1 * DS]); i0 = i1;
  }
  const OFF = [-HW, -2.8, 0, 2.8, HW], WC = ['#c4ac86', '#a99b83', '#80887f', '#5f6c72'];
  for (let k = chunks.length - 1; k >= 0; k--) {
    const s0 = chunks[k][0], s1 = chunks[k][1], m = at((s0 + s1) / 2);
    for (const side of [-1, 1]) {
      const o = side * (HW + PAR_T), e = edge((s0 + s1) / 2, o);
      if (side < 0 ? (-m.tz * e[0] + m.tx * e[1] > 0) : (m.tz * e[0] - m.tx * e[1] > 0)) {
        const a = P(s0, o, SILL), b = P(s1, o, SILL), c = P(s1, o, -WALL_H), d = P(s0, o, -WALL_H);
        quad(ctx, a, b, c, d, lin(ctx, 0, a[1], 0, c[1], [[0, side < 0 ? '#7d8688' : '#b39a78'], [1, side < 0 ? '#47535a' : '#6b6658']]));
        if (m.z < 130) {
          ctx.strokeStyle = 'rgba(30,36,40,0.25)'; ctx.lineWidth = 1;
          for (let r = 1; r < 6; r++) { const p = P(s0, o, SILL - r * 2.2), q = P(s1, o, SILL - r * 2.2); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
        }
      }
    }
    for (let j = 0; j < 4; j++) quad(ctx, P(s0, OFF[j], 0), P(s1, OFF[j], 0), P(s1, OFF[j + 1], 0), P(s0, OFF[j + 1], 0), mixHex(WC[j], rnd() < 0.5 ? '#3d4446' : '#e2d2b0', rnd() * 0.16));
    if (m.z < 90) {
      ctx.strokeStyle = 'rgba(40,44,44,0.3)'; ctx.lineWidth = Math.max(0.6, 3 / m.z);
      for (let j = 1; j < 4; j++) { const a = P(s0, OFF[j], 0), b = P(s1, OFF[j], 0); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      for (let s = Math.ceil(s0 / 1.6) * 1.6; s < s1; s += 1.6) { const a = P(s, -HW, 0), b = P(s, HW, 0); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    }
  }
  // 斜照晚霞：左垣与垛口投在马道上的长影
  const SXd = 0.86, SZd = -0.5, L1 = SILL / 0.16, L2 = PAR_H / 0.16;
  ctx.save(); ctx.beginPath();
  const sh = (sa, sb, L) => { const a = edge(sa, HW), b = edge(sb, HW), a2 = proj(a[0] + SXd * L, 0, a[1] + SZd * L), b2 = proj(b[0] + SXd * L, 0, b[1] + SZd * L), p = proj(a[0], 0, a[1]), q = proj(b[0], 0, b[1]); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo(b2[0], b2[1]); ctx.lineTo(a2[0], a2[1]); ctx.closePath(); };
  for (const c of chunks) { const m = at((c[0] + c[1]) / 2); if (m.z > 95) break; sh(c[0], c[1], L1); for (let s = Math.ceil((c[0] - 0.4) / 2) * 2 + 0.4; s < c[1]; s += 2) sh(s, s + 1.2, L2); }
  ctx.fillStyle = 'rgba(38,50,60,0.44)'; ctx.fill('nonzero'); ctx.restore();
  softBlob(ctx, 1250, 760, 700, 240, '#ffd49a', 0.2, 0, 'screen');
  const lr = mulberry32(55), LC = ['#e2b23c', '#f0cc5a', '#c98a2e', '#b5702a', '#d9a64b'], sMax = sAtZ(-HW, 50);
  for (let i = 0; i < 150; i++) { const s = lr() * sMax, e = edge(s, (lr() * 2 - 1) * (HW - 0.4)), p = proj(e[0], 0, e[1]); leaf(ctx, p[0], p[1], Math.max(2, F * (0.07 + lr() * 0.07) / e[1]), lr() * 6.28, LC[(lr() * 5) | 0], { type: lr() < 0.6 ? 'ginkgo' : 'plane', vein: 0.3, shade: 0.2 }); }
  // pass 2：两侧城垣、垛口
  for (let k = chunks.length - 1; k >= 0; k--) {
    const s0 = chunks[k][0], s1 = chunks[k][1], m = at((s0 + s1) / 2);
    for (const side of [1, -1]) {
      const o = side * HW, oo = side * (HW + PAR_T), lit = side < 0;
      const pal = lit ? ['#b49f80', '#bda886', '#a89478', '#c2ad8a', '#9c8c74'] : ['#56636b', '#4f5c63', '#5f6a70', '#4a565d', '#657074'];
      const a = P(s0, o, 0), b = P(s1, o, 0), c = P(s1, o, SILL), d = P(s0, o, SILL);
      if (m.z < 48) brickField(ctx, (u, v) => P(s0 + u * (s1 - s0), o, v * SILL), Math.max(2, Math.round((s1 - s0) / 0.52)), 8, { palette: pal, mortar: lit ? '#5e5244' : '#333b40', seed: 100 + k * 2 + (lit ? 1 : 0), gap: 0.08, speck: 0.6, grass: m.z < 26 ? 0.05 : 0, edgeLight: lit ? 0.5 : 0.25 });
      else quad(ctx, a, b, c, d, lit ? '#a8967c' : '#566369');
      quad(ctx, d, c, P(s1, oo, SILL), P(s0, oo, SILL), lit ? '#d3bd95' : '#b5a487');
      for (let s = Math.ceil((s0 - 0.4) / 2) * 2 + 0.4; s < s1; s += 2) {
        const sa = s, sb = s + 1.2, mm = at(sa + 0.6), cc = edge(sa + 0.6, o);
        const endVis = mm.tx * cc[0] + mm.tz * cc[1] > 0, outVis = lit ? (-mm.tz * cc[0] + mm.tx * cc[1] > 0) : (mm.tz * cc[0] - mm.tx * cc[1] > 0);
        const A = P(sa, o, SILL), B = P(sb, o, SILL), C = P(sb, o, PAR_H), D = P(sa, o, PAR_H);
        if (outVis) quad(ctx, P(sa, oo, SILL), P(sb, oo, SILL), P(sb, oo, PAR_H), P(sa, oo, PAR_H), lit ? '#5b676d' : '#b39a78');
        if (endVis) quad(ctx, A, P(sa, oo, SILL), P(sa, oo, PAR_H), D, lit ? '#77756c' : '#4c585f');
        if (mm.z < 40) brickField(ctx, (u, v) => P(sa + u * 1.2, o, SILL + v * (PAR_H - SILL)), 2, 3, { palette: pal, mortar: lit ? '#5e5244' : '#333b40', seed: 500 + k * 7 + ((s / 2) | 0), gap: 0.09, speck: 0.5, edgeLight: lit ? 0.5 : 0.25 });
        else quad(ctx, A, B, C, D, lit ? '#b7a182' : '#56636b');
        quad(ctx, D, C, P(sb, oo, PAR_H), P(sa, oo, PAR_H), lit ? '#dcc69c' : '#bda98a');
      }
    }
  }
}

function heroBrick(ctx) {
  const s0 = sAtZ(-HW, 13.6), s1 = sAtZ(-HW, 11.4);
  const q = [P(s0, -HW, 0.62), P(s1, -HW, 0.62), P(s1, -HW, 1.18), P(s0, -HW, 1.18)], rnd = mulberry32(404);
  ctx.save();
  for (let k = 4; k >= 1; k--) { poly(ctx, q.map((p) => [p[0] + k * 1.6, p[1] + k * 2.2])); ctx.fillStyle = 'rgba(40,30,20,0.09)'; ctx.fill(); }
  ctx.fillStyle = lin(ctx, q[0][0], q[0][1], q[2][0], q[2][1], [[0, '#d6bb92'], [0.5, '#c2a67e'], [1, '#a88f6b']]); poly(ctx, q); ctx.fill();
  for (let i = 0; i < 70; i++) { const p = bil(q, rnd(), rnd()); ctx.fillStyle = rnd() < 0.5 ? 'rgba(70,56,40,0.16)' : 'rgba(255,240,208,0.18)'; ctx.beginPath(); ctx.arc(p[0], p[1], 0.6 + rnd() * 2.2, 0, 6.2832); ctx.fill(); }
  ctx.lineWidth = 2.4; ctx.strokeStyle = 'rgba(255,238,200,0.8)'; ctx.beginPath(); ctx.moveTo(q[3][0], q[3][1] + 1); ctx.lineTo(q[2][0], q[2][1] + 1); ctx.stroke();
  ctx.strokeStyle = 'rgba(52,40,28,0.6)'; ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1] - 1); ctx.lineTo(q[1][0], q[1][1] - 1); ctx.stroke();
  const f = [bil(q, 0.1, 0.14), bil(q, 0.9, 0.14), bil(q, 0.9, 0.86), bil(q, 0.1, 0.86)];
  ctx.fillStyle = 'rgba(86,68,48,0.22)'; poly(ctx, f); ctx.fill();
  ctx.lineWidth = 2.6; ctx.strokeStyle = 'rgba(58,44,30,0.62)'; ctx.beginPath(); ctx.moveTo(f[3][0], f[3][1]); ctx.lineTo(f[2][0], f[2][1]); ctx.moveTo(f[3][0], f[3][1]); ctx.lineTo(f[0][0], f[0][1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,206,0.62)'; ctx.beginPath(); ctx.moveTo(f[0][0], f[0][1]); ctx.lineTo(f[1][0], f[1][1]); ctx.lineTo(f[2][0], f[2][1]); ctx.stroke();
  ctx.lineCap = 'round';
  for (let k = 0; k < 22; k++) {
    const a = Math.floor(rnd() * 4) * 0.785 + (rnd() - 0.5) * 0.34, l = 0.05 + rnd() * 0.07, u0 = 0.08 + rnd() * 0.8, v0 = 0.14 + rnd() * 0.72;
    const p0 = bil(f, u0, v0), p1 = bil(f, u0 + Math.cos(a) * l * 2.2, v0 + Math.sin(a) * l * 0.9);
    ctx.strokeStyle = 'rgba(60,46,32,' + (0.28 + rnd() * 0.36) + ')'; ctx.lineWidth = 1.6 + rnd() * 1.3;
    ctx.setLineDash(rnd() < 0.5 ? [3, 2] : []); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
  }
  ctx.setLineDash([]);
  for (let i = 0; i < 26; i++) { const p = bil(f, 0.06 + rnd() * 0.88, 0.08 + rnd() * 0.84); ctx.fillStyle = 'rgba(52,40,28,0.3)'; ctx.beginPath(); ctx.arc(p[0], p[1], 0.7 + rnd() * 1.4, 0, 6.2832); ctx.fill(); }
  ctx.restore();
}

function stoneStep(ctx) {
  const s0 = sAtZ(-HW, 15.8), s1 = sAtZ(-HW, 13.0), D = 0.95, T = 0.3;
  const a = P(s0, -HW, T), b = P(s1, -HW, T), c = P(s1, -HW + D, T), d = P(s0, -HW + D, T);
  quad(ctx, P(s0, -HW + D, 0), P(s1, -HW + D, 0), P(s1, -HW + D - 0.5, 0), P(s0, -HW + D - 0.5, 0), 'rgba(40,34,26,0.28)');
  quad(ctx, d, c, P(s1, -HW + D, 0), P(s0, -HW + D, 0), '#b7a588');
  quad(ctx, b, c, P(s1, -HW + D, 0), P(s1, -HW, 0), '#6a7274');
  quad(ctx, a, b, c, d, lin(ctx, d[0], d[1], a[0], a[1], [[0, '#d8c49c'], [1, '#c4b08a']]));
  ctx.strokeStyle = 'rgba(255,240,206,0.6)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(d[0], d[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(60,52,40,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.lineTo((d[0] + c[0]) / 2, (d[1] + c[1]) / 2); ctx.stroke();
  return P(sAtZ(-HW, 14.5), -HW + 0.5, T);
}

function toolBag(ctx, x, y) {
  ctx.save(); ctx.translate(x, y);
  ctx.filter = 'blur(6px)'; ctx.fillStyle = 'rgba(40,30,18,0.42)'; ctx.beginPath(); ctx.ellipse(4, 2, 68, 9, 0, 0, 6.2832); ctx.fill(); ctx.filter = 'none';
  ctx.beginPath(); ctx.moveTo(-58, -8); ctx.lineTo(-52, -58); ctx.quadraticCurveTo(0, -70, 52, -58); ctx.lineTo(58, -8); ctx.quadraticCurveTo(0, 6, -58, -8); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, -66, 0, 4, [[0, '#e8dec4'], [0.55, '#d0c2a2'], [1, '#a8976f']]); ctx.fill();
  ctx.strokeStyle = 'rgba(96,80,52,0.55)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 帆布织纹
  ctx.save(); ctx.clip(); ctx.lineWidth = 0.7;
  for (let i = -60; i < 60; i += 3) { ctx.strokeStyle = 'rgba(120,100,64,0.22)'; ctx.beginPath(); ctx.moveTo(i, -70); ctx.lineTo(i + 8, 6); ctx.stroke(); ctx.strokeStyle = 'rgba(255,250,232,0.2)'; ctx.beginPath(); ctx.moveTo(-60, i + 10); ctx.lineTo(60, i + 4); ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(0, -58, 52, 11, 0, 0, 6.2832); ctx.fillStyle = '#584834'; ctx.fill(); ctx.strokeStyle = 'rgba(96,80,52,0.7)'; ctx.stroke();
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#8a5a2c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(4, -58); ctx.lineTo(38, -108); ctx.stroke();
  ctx.strokeStyle = 'rgba(244,206,156,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(2, -61); ctx.lineTo(35, -108); ctx.stroke();
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-8, -44); ctx.lineTo(-2, -54); ctx.stroke();
  ctx.strokeStyle = '#f6dc8e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, -46); ctx.lineTo(-4, -56); ctx.stroke();
  ctx.strokeStyle = '#5e4416'; ctx.lineWidth = 1.4; ctx.strokeRect(-13, -58, 14, 6);
  ctx.strokeStyle = '#2e2620'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-14, -34); ctx.lineTo(-9, -43); ctx.stroke();
  ctx.strokeStyle = '#d9ccb0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, -58, 52, 11, 0, 0.05, 3.09); ctx.stroke();
  ctx.strokeStyle = 'rgba(96,80,52,0.6)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.ellipse(0, -50, 52, 11, 0, 0.1, 3.04); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, -44); ctx.lineTo(-22, -2); ctx.moveTo(22, -44); ctx.lineTo(24, -2); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = '#b89a6a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(56, -40); ctx.quadraticCurveTo(84, -52, 60, -14); ctx.stroke();
  // 黄铜放大镜
  ctx.strokeStyle = '#6e4a22'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-72, -12); ctx.lineTo(-46, -7); ctx.stroke();
  ctx.fillStyle = 'rgba(214,236,236,0.28)'; ctx.beginPath(); ctx.ellipse(-94, -14, 23, 9, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#8a6422'; ctx.lineWidth = 5.5; ctx.stroke();
  ctx.strokeStyle = '#f0d27c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(-94, -14, 23, 9, 0, 3.3, 5.6); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(-97, -16, 15, 5, 0, 3.5, 4.9); ctx.stroke();
  ctx.restore();
}

export default {
  async draw(ctx, W, H) {
    paper(ctx, W, H, { seed: 5, base: '#f4ecda', dark: '#eadfc8', fibers: 700, vignette: 0.1, grain: 0.14 });
    drawSky(ctx, W);
    drawFar(ctx, W, H);
    drawTrees(ctx);
    drawWall(ctx);
    heroBrick(ctx);
    const bp = stoneStep(ctx);
    toolBag(ctx, bp[0], bp[1]);
    softBlob(ctx, bp[0], bp[1] - 30, 150, 90, '#ffe2ae', 0.22, 0, 'screen');
    const lr = mulberry32(88), LC = ['#e8bc40', '#f4d264', '#d99a2e', '#c57a2a'];
    for (let i = 0; i < 16; i++) leaf(ctx, 160 + lr() * 1680, 230 + lr() * 560, 13 + lr() * 17, lr() * 6.28, LC[(lr() * 4) | 0], { type: lr() < 0.7 ? 'ginkgo' : 'plane', vein: 0.35, shade: 0.18 });
    softBlob(ctx, 520, 430, 900, 150, '#f6c88c', 0.2, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 21, strength: 0.2 });
    bottomShade(ctx, W, H, { start: 0.78, strength: 0.36, color: '#1d2226' });
  }
};
