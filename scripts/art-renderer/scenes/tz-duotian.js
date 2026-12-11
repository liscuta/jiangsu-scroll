// 江左补卷录 · 海陵千垛 —— 兴化千垛菜花与里下河水网（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, ribbon } from '../lib/gongbi.js';

const W = 1920, H = 1080, YV = 170, HY = 262, CX = 960, SPAN = H + 60 - YV;
const poly = (c, pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
const lin = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rect = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
// 透视：z 为纵深（1 最近），t = 1/z
const P = (gx, z) => { const t = 1 / z; return [CX + gx * t, YV + SPAN * t, t]; };
const chx = (z) => 60 * Math.sin(z * 1.1 + 0.5);
const chw = (z) => 110 + 420 * Math.pow(Math.max(0, 2.0 - z), 1.5);

const GOLD = ['#9c7418', '#c08e1e', '#dcae2a', '#efc93c', '#f8dd62', '#fdeea0'];
const VEG = ['#4f7030', '#6c8f3c', '#86a848', '#a3bf5a', '#bdd070'];

function genIslands() {
  const rnd = mulberry32(2024), out = [];
  for (let i = 0; i < 19; i++) {
    const zn = 1.0 + i * 0.45, zf = zn + 0.36, half = 1010 * zn + 60;
    const eN = chx(zn), hN = chw(zn), eF = chx(zf), hF = chw(zf);
    for (const side of [-1, 1]) {
      let x = side < 0 ? -half : eN + hN;
      const endN = side < 0 ? eN - hN : half, endF = side < 0 ? eF - hF : half;
      for (let guard = 0; guard < 200; guard++) {
        let w = 130 + rnd() * 210;
        const last = endN - (x + w) < 90;
        if (last) w = endN - x;
        const sk = (rnd() - 0.5) * 14;
        out.push({ xn0: x, xn1: x + w, xf0: x + sk, xf1: last ? endF : x + w + sk, zn, zf, seed: (i * 131 + out.length * 17 + 7) | 0, kind: rnd() < 0.2 ? 1 : 0 });
        if (last) break;
        x += w + 34 + rnd() * 34;
      }
    }
  }
  return out;
}

function island(c, m, I) {
  const rnd = mulberry32(I.seed);
  const a = P(I.xf0, I.zf), b = P(I.xf1, I.zf), d = P(I.xn1, I.zn), e = P(I.xn0, I.zn);
  const t = d[2], bh = 5 + 15 * t, flower = I.kind === 0;
  const bank = [[e[0] - 2 * t, e[1]], [d[0] + 2 * t, d[1]], [d[0] + 3 * t, d[1] + bh], [e[0] - 3 * t, e[1] + bh]];
  poly(c, bank); c.fillStyle = lin(c, 0, e[1], 0, e[1] + bh, [[0, '#5c4430'], [0.5, '#40301f'], [1, '#281d14']]); c.fill();
  c.strokeStyle = 'rgba(18,14,9,0.6)'; c.lineWidth = Math.max(0.6, 1.5 * t);
  c.beginPath(); c.moveTo(bank[3][0], bank[3][1]); c.lineTo(bank[2][0], bank[2][1]); c.stroke();
  const top = [a, b, d, e];
  poly(c, top);
  c.fillStyle = flower ? lin(c, 0, a[1], 0, e[1], [[0, '#c7a02a'], [0.5, '#d8b334'], [1, '#b58b24']]) : lin(c, 0, a[1], 0, e[1], [[0, '#71913f'], [1, '#567733']]);
  c.fill();
  if (m) { m.fillStyle = '#000'; poly(m, top); m.fill(); poly(m, bank); m.fill(); }
  const wpx = d[0] - e[0], hpx = e[1] - a[1];
  if (wpx < 3 || hpx < 1.2) return;
  const X = (u, v) => (a[0] + (b[0] - a[0]) * u) * (1 - v) + (e[0] + (d[0] - e[0]) * u) * v;
  c.save(); poly(c, top); c.clip();
  const nr = Math.max(1, Math.round(hpx / Math.max(3, 13 * t)));
  c.strokeStyle = flower ? 'rgba(92,70,16,0.24)' : 'rgba(38,62,24,0.36)'; c.lineWidth = Math.max(0.5, 1.5 * t);
  for (let j = 1; j < nr; j++) { const y = a[1] + hpx * j / nr; c.beginPath(); c.moveTo(e[0] - 6, y); c.lineTo(d[0] + 6, y); c.stroke(); }
  const r = Math.max(0.6, 3.3 * t), n = Math.max(3, Math.min(4200, Math.round(wpx * hpx / (r * r * 2.7))));
  const pal = flower ? [GOLD[0], GOLD[1], GOLD[2], GOLD[3], GOLD[4], GOLD[5], VEG[1], VEG[3]] : [VEG[0], VEG[1], VEG[2], VEG[3], VEG[4], VEG[4], GOLD[3], GOLD[4]];
  const B = [[], [], [], [], [], [], [], []];
  const nc = Math.max(2, Math.round(n / 7));
  for (let i = 0; i < nc; i++) {
    const cu = rnd(), cv = rnd(), sp = 2.3 * r;
    const px = X(cu, cv), py = a[1] + hpx * cv;
    B[0].push(px, py, r * 1.5);
    const k = 5 + Math.floor(rnd() * 4);
    for (let j = 0; j < k; j++) {
      const x = px + (rnd() - 0.5) * 2 * sp, y = py + (rnd() - 0.5) * 1.5 * sp;
      let idx = Math.floor((rnd() * 0.72 + (1 - cv) * 0.42 - cu * 0.14) * 5) + 1;
      idx = idx < 1 ? 1 : idx > 5 ? 5 : idx;
      if (rnd() < 0.15) idx = 6 + (rnd() < 0.5 ? 1 : 0);
      B[idx].push(x, y, Math.max(0.5, r * (0.55 + rnd() * 0.6)));
    }
  }
  for (let b = 0; b < 8; b++) {
    const A = B[b]; if (!A.length) continue;
    c.fillStyle = pal[b]; c.beginPath();
    for (let i = 0; i < A.length; i += 3) { const rr = A[i + 2]; c.moveTo(A[i] + rr, A[i + 1]); c.ellipse(A[i], A[i + 1], rr, rr * 0.78, 0, 0, 6.2832); }
    c.fill();
  }
  c.restore();
  // 草岸
  c.lineJoin = 'round';
  poly(c, top); c.strokeStyle = 'rgba(84,108,52,0.9)'; c.lineWidth = Math.max(0.8, 3 * t); c.stroke();
  poly(c, top); c.strokeStyle = 'rgba(255,244,196,0.3)'; c.lineWidth = Math.max(0.5, 1.1 * t); c.stroke();
  if (t > 0.2) {
    const nt = Math.round(wpx / 9);
    c.strokeStyle = 'rgba(70,98,44,0.85)'; c.lineWidth = Math.max(0.8, 1.5 * t); c.lineCap = 'round'; c.beginPath();
    for (let i = 0; i < nt; i++) { const u = rnd(), x = e[0] + wpx * u, y = e[1] + bh * (0.15 + rnd() * 0.5), hh = (4 + rnd() * 8) * t; c.moveTo(x, y); c.lineTo(x + (rnd() - 0.5) * 4 * t, y - hh); }
    c.stroke();
    c.strokeStyle = 'rgba(150,176,96,0.8)'; c.lineWidth = Math.max(0.6, 1.1 * t); c.beginPath();
    for (let i = 0; i < nt; i++) { const u = rnd(), x = e[0] + wpx * u, y = e[1] + bh * (0.1 + rnd() * 0.5), hh = (3 + rnd() * 6) * t; c.moveTo(x, y); c.lineTo(x + (rnd() - 0.5) * 4 * t, y - hh); }
    c.stroke();
  }
}

function willow(c, m, x, y, h, seed) {
  const rnd = mulberry32(seed), cols = ['#557f42', '#7c9266', '#a3b873'];
  if (m) { m.fillStyle = '#000'; m.beginPath(); m.ellipse(x, y - h * 0.62, h * 0.44, h * 0.38, 0, 0, 6.2832); m.fill(); }
  ribbon(c, [[x, y], [x + h * 0.05, y - h * 0.3], [x - h * 0.03, y - h * 0.55], [x + h * 0.04, y - h * 0.74]], h * 0.085, h * 0.03, { color: '#43372a', seed, outline: 0.7, outlineColor: '#1f1812' });
  const tips = [];
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.4 + (rnd() - 0.5) * 0.2, L = h * (0.3 + rnd() * 0.2);
    const sx = x + h * 0.03, sy = y - h * 0.7, ex = sx + Math.cos(a) * L, ey = sy + Math.sin(a) * L * 0.75;
    inkLine(c, [[sx, sy], [(sx + ex) / 2, (sy + ey) / 2 - L * 0.16], [ex, ey]], { w: Math.max(1.2, h * 0.02), color: '#3a2f23', alpha: 0.92, seed: seed + i, taper: 0.8 });
    tips.push([ex, ey]);
  }
  const B = [[], [], []], ns = Math.round(26 + h * 0.14);
  for (let i = 0; i < ns; i++) {
    const tp = tips[i % tips.length], sx = tp[0] + (rnd() - 0.5) * h * 0.2, sy = tp[1] + (rnd() - 0.5) * h * 0.1;
    const len = h * (0.3 + rnd() * 0.42), sw = (rnd() - 0.5) * h * 0.14 + (sx - x) * 0.12;
    inkLine(c, [[sx, sy], [sx + sw * 0.55, sy + len * 0.5], [sx + sw, sy + len]], { w: Math.max(0.8, h * 0.007), color: cols[i % 3], alpha: 0.7, seed: seed + 100 + i, jitter: 0.4, taper: 0.9 });
    for (let j = 0; j < 12; j++) {
      const tt = 0.08 + rnd() * 0.92;
      B[(i + j) % 3 === 0 ? 2 : i % 2].push(sx + sw * tt * tt + (rnd() - 0.5) * h * 0.02, sy + len * tt, Math.max(0.8, h * 0.011 * (0.7 + rnd() * 0.7)));
    }
  }
  for (let b = 0; b < 3; b++) {
    const A = B[b]; c.fillStyle = cols[b]; c.beginPath();
    for (let i = 0; i < A.length; i += 3) { c.moveTo(A[i] + A[i + 2], A[i + 1]); c.ellipse(A[i], A[i + 1], A[i + 2], A[i + 2] * 0.5, 0.5, 0, 6.2832); }
    c.fill();
  }
}

function house(c, x, y, w, h) {
  rect(c, x, y - h, w, h, lin(c, 0, y - h, 0, y, [[0, '#f7f3e8'], [1, '#d8d3c3']]));
  poly(c, [[x - w * 0.14, y - h], [x + w * 1.14, y - h], [x + w * 0.9, y - h * 1.8], [x + w * 0.1, y - h * 1.8]]);
  c.fillStyle = '#48565c'; c.fill();
  rect(c, x + w * 0.28, y - h * 0.62, w * 0.2, h * 0.38, '#5d5248');
  rect(c, x + w * 0.62, y - h * 0.62, w * 0.2, h * 0.38, '#5d5248');
}

function skyFar(c) {
  rect(c, 0, 0, W, HY + 4, lin(c, 0, 0, 0, HY, [[0, '#f2ead4'], [0.45, '#eae9d6'], [1, '#d2e0d2']]));
  softBlob(c, 1280, 110, 640, 210, '#fff6dc', 0.55, 0, 'screen');
  mist(c, W, [40, 190], { color: '#fbf7ea', alpha: 0.5, count: 14, seed: 21, rxMin: 240, rxMax: 560, ryMin: 14, ryMax: 34 });
  poly(c, [[-20, HY], [-20, 232], [260, 214], [520, 228], [820, 208], [1120, 226], [1420, 212], [1700, 228], [1940, 216], [1940, HY]]);
  c.fillStyle = 'rgba(170,196,188,0.5)'; c.fill();
  const rnd = mulberry32(9);
  for (let i = 0; i < 54; i++) {
    const x = rnd() * W, y = HY - 12 + rnd() * 9;
    softBlob(c, x, y, 30 + rnd() * 70, 8 + rnd() * 13, ['#8fa98c', '#7b9a80', '#a5ba9b'][i % 3], 0.55);
  }
  c.save(); c.globalAlpha = 0.9;
  for (const cx of [120, 420, 700, 1010, 1320, 1600, 1840]) {
    const n = 4 + Math.floor(rnd() * 4);
    for (let i = 0; i < n; i++) { const w = 15 + rnd() * 13, h = 6 + rnd() * 4; house(c, cx + i * (w + 5) + rnd() * 8, HY - 5 - rnd() * 5, w, h); }
  }
  c.restore();
  for (let i = 0; i < 22; i++) {
    const x = rnd() * W, y = HY - 8 + rnd() * 5;
    softBlob(c, x, y - 10, 16 + rnd() * 16, 12 + rnd() * 10, '#9db884', 0.6);
  }
  mist(c, W, [HY - 24, HY + 22], { color: '#f3f1e6', alpha: 0.55, count: 22, seed: 4, rxMin: 200, rxMax: 520, ryMin: 10, ryMax: 24 });
}

const qy = (y0, yc, y1, u) => (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * yc + u * u * y1;
function boatHull(c, L) { // 船中为原点，船头朝右
  const h = L * 0.5;
  c.beginPath(); c.moveTo(-h, -L * 0.012); c.quadraticCurveTo(0, L * 0.05, h, -L * 0.085);
  c.lineTo(h * 0.93, -L * 0.02); c.quadraticCurveTo(0, L * 0.115, -h * 0.94, L * 0.045); c.closePath();
  c.fillStyle = lin(c, 0, -L * 0.09, 0, L * 0.1, [[0, '#9a7650'], [0.5, '#7a5a3c'], [1, '#4a3422']]); c.fill();
  c.beginPath(); c.moveTo(-h * 0.96, -L * 0.02); c.quadraticCurveTo(0, L * 0.03, h * 0.96, -L * 0.082);
  c.quadraticCurveTo(0, L * 0.058, -h * 0.94, L * 0.006); c.closePath();
  c.fillStyle = lin(c, 0, -L * 0.08, 0, L * 0.05, [[0, '#b39166'], [1, '#866646']]); c.fill();
  c.strokeStyle = 'rgba(52,34,20,0.55)'; c.lineWidth = 1.1;
  for (let i = 1; i < 12; i++) {
    const u = i / 12, x = -h * 0.94 + h * 1.88 * u;
    c.beginPath(); c.moveTo(x, qy(-L * 0.02, L * 0.03, -L * 0.082, u)); c.lineTo(x, qy(-L * 0.012, L * 0.05, -L * 0.085, u)); c.stroke();
  }
  inkLine(c, [[-h, -L * 0.012], [0, L * 0.019], [h, -L * 0.085]], { w: 2.4, color: '#dcc59c', alpha: 0.85, seed: 5, taper: 0.2 });
  inkLine(c, [[-h * 0.94, L * 0.045], [0, L * 0.083], [h * 0.93, -L * 0.02]], { w: 2.2, color: '#26190f', alpha: 0.75, seed: 6, taper: 0.3 });
}
function boatGear(c, L) { // 竹篙、菜薹竹篮、橹
  const h = L * 0.5, rnd = mulberry32(88);
  c.lineCap = 'round';
  c.strokeStyle = '#5e4a30'; c.lineWidth = 4.5; c.beginPath(); c.moveTo(-h * 0.72, -L * 0.012); c.lineTo(-h * 1.42, L * 0.085); c.stroke();
  c.strokeStyle = '#7a6240'; c.lineWidth = 6; c.beginPath(); c.moveTo(-h * 1.2, L * 0.052); c.lineTo(-h * 1.42, L * 0.085); c.stroke();
  const p0 = [h * 0.2, -L * 0.002], p1 = [h * 1.72, -L * 0.21];
  c.strokeStyle = '#6f6034'; c.lineWidth = 6.5; c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke();
  c.strokeStyle = '#bcae6c'; c.lineWidth = 4.5; c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke();
  c.strokeStyle = 'rgba(255,250,224,0.55)'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(p0[0], p0[1] - 1.6); c.lineTo(p1[0], p1[1] - 1.6); c.stroke();
  c.strokeStyle = 'rgba(64,54,24,0.7)'; c.lineWidth = 1.4;
  for (let i = 1; i < 9; i++) { const u = i / 9, x = p0[0] + (p1[0] - p0[0]) * u, y = p0[1] + (p1[1] - p0[1]) * u; c.beginPath(); c.moveTo(x - 1.5, y - 3); c.lineTo(x + 1.5, y + 3); c.stroke(); }
  const bx = h * 0.5, by = -L * 0.04;
  for (let i = 0; i < 20; i++) {
    const a = -Math.PI / 2 + (rnd() - 0.5) * 1.2, len = L * (0.06 + rnd() * 0.07), ex = bx + Math.cos(a) * len, ey = by - 8 + Math.sin(a) * len;
    c.strokeStyle = ['#6c8f3c', '#86a848', '#a3bf5a'][i % 3]; c.lineWidth = 2.2; c.beginPath(); c.moveTo(bx + (rnd() - 0.5) * 22, by - 6); c.lineTo(ex, ey); c.stroke();
    c.fillStyle = ['#efc93c', '#f8dd62', '#dcae2a'][i % 3];
    for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(ex + (rnd() - 0.5) * 9, ey + (rnd() - 0.5) * 8, Math.max(1, 1.8 + rnd() * 1.6), 0, 6.2832); c.fill(); }
  }
  c.beginPath(); c.moveTo(bx - 27, by - 9); c.quadraticCurveTo(bx - 25, by + 16, bx, by + 17); c.quadraticCurveTo(bx + 25, by + 16, bx + 27, by - 9); c.closePath();
  c.fillStyle = lin(c, bx - 27, 0, bx + 27, 0, [[0, '#c9a468'], [0.55, '#b08a50'], [1, '#7e5e34']]); c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(70,48,22,0.5)'; c.lineWidth = 1;
  for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(bx + i * 5, by - 10); c.lineTo(bx + i * 4.2, by + 18); c.stroke(); }
  for (let j = 0; j < 5; j++) { c.beginPath(); c.moveTo(bx - 28, by - 6 + j * 5.5); c.quadraticCurveTo(bx, by - 2 + j * 5.5, bx + 28, by - 6 + j * 5.5); c.stroke(); }
  c.restore();
  c.beginPath(); c.ellipse(bx, by - 9, 27, 5.5, 0, 0, 6.2832); c.strokeStyle = '#6b4c26'; c.lineWidth = 2.4; c.stroke();
  c.beginPath(); c.ellipse(bx, by - 9, 27, 5.5, 0, 0, 6.2832); c.strokeStyle = 'rgba(236,214,160,0.7)'; c.lineWidth = 0.9; c.stroke();
}

// 倒影：getImageData / putImageData 按 k = ctx.canvas.width / 1920 校准
function reflect(ctx, S, M, k) {
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const img = ctx.getImageData(0, 0, cw, ch), d = img.data;
  const src = S.getContext('2d').getImageData(0, 0, cw, ch).data;
  const msk = M.getContext('2d').getImageData(0, 0, cw, ch).data;
  const dist = new Int32Array(cw), maxD = Math.round(170 * k), fadeK = 1 / maxD, shD = 7 * k;
  for (let py = 0; py < ch; py++) {
    const y = py / k, t = Math.max(0.05, Math.min(1, (y - YV) / SPAN));
    const amp = (0.5 + 3.2 * t) * k, mK = 0.8 * (0.55 + 0.45 * t);
    for (let px = 0; px < cw; px++) {
      const q = (py * cw + px) * 4;
      if (msk[q] < 128) { dist[px] = 0; continue; }
      const dd = dist[px] + 1; dist[px] = dd;
      if (dd > maxD) continue;
      const x = px / k;
      const ph = Math.sin(x * 0.017) * 2.2 + Math.cos(x * 0.006 + y * 0.03) * 1.7;
      const dx = amp * (Math.sin(y * 0.55 + ph) * 0.6 + Math.sin(y * 1.37 + x * 0.05) * 0.4);
      let sy = py - 2 * dd * 0.92 + amp * 0.4 * Math.sin(x * 0.07 + y * 0.29); if (sy < 0) sy = 0;
      let sx = px + dx; if (sx < 0) sx = 0; else if (sx > cw - 1) sx = cw - 1;
      const p = ((sy | 0) * cw + (sx | 0)) * 4;
      const m = mK * Math.pow(1 - dd * fadeK, 0.7);
      const band = Math.pow(0.5 + 0.5 * Math.sin(y * 0.83 + ph * 1.9 + Math.sin(x * 0.021) * 2.4), 5);
      const sh = dd < shD ? 0.7 + 0.3 * dd / shD : 1, sp = band * 15;
      d[q] = (d[q] * (1 - m) + src[p] * m) * sh + sp;
      d[q + 1] = (d[q + 1] * (1 - m) + src[p + 1] * m) * sh + sp;
      d[q + 2] = (d[q + 2] * (1 - m) + src[p + 2] * m) * sh + sp * 0.9;
    }
  }
  ctx.putImageData(img, 0, 0);
}

export default {
  async draw(ctx) {
    const k = ctx.canvas.width / W;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k);
    const s = S.getContext('2d'); s.scale(k, k);
    const M = document.createElement('canvas'); M.width = S.width; M.height = S.height;
    const m = M.getContext('2d'); m.scale(k, k);
    m.fillStyle = '#fff'; m.fillRect(0, 0, W, H); m.fillStyle = '#000'; m.fillRect(0, 0, W, HY);
    skyFar(s);
    rect(s, 0, HY, W, H - HY, lin(s, 0, HY, 0, H, [[0, '#d2e2d4'], [0.1, '#a9c9ac'], [0.38, '#7fa98a'], [0.7, '#557f6c'], [1, '#2f564c']]));
    const isl = genIslands();
    for (let i = isl.length - 1; i >= 0; i--) island(s, m, isl[i]);
    willow(s, m, 1236, 846, 250, 5); willow(s, m, 628, 892, 300, 9); willow(s, m, 800, 684, 150, 13);
    willow(s, m, 1520, 602, 112, 17); willow(s, m, 300, 600, 104, 23); willow(s, m, 1150, 520, 70, 29);
    ctx.drawImage(S, 0, 0, W, H);
    reflect(ctx, S, M, k);
    // 摇橹农船（空镜）
    const bx = 915, by = 912, L = 330, rnd = mulberry32(77);
    ctx.save(); ctx.translate(bx, by + L * 0.07); ctx.scale(1, -0.62); ctx.globalAlpha = 0.42; boatHull(ctx, L); ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(52,96,82,0.6)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    for (let i = 0; i < 16; i++) { const yy = by + L * 0.1 + i * 4.6, x0 = bx - L * 0.5 + rnd() * 40, len = 120 + rnd() * 190; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + len, yy); ctx.stroke(); }
    ctx.restore();
    softBlob(ctx, bx, by + L * 0.065, L * 0.56, L * 0.05, '#0f231e', 0.45, 0);
    ctx.save(); ctx.translate(bx, by); boatHull(ctx, L); boatGear(ctx, L); ctx.restore();
    inkLine(ctx, [[bx - L * 0.5, by - L * 0.01], [bx - L * 0.56, by + 6], [bx - L * 0.62, by - 16]], { w: 2.2, color: '#3a2c1c', alpha: 0.85, seed: 4, taper: 0.3 });
    rect(ctx, bx - L * 0.63, by - 34, 7, 24, '#3d2e1e'); rect(ctx, bx - L * 0.63, by - 34, 7, 3, '#8a7250');
    mist(ctx, W, [HY - 8, HY + 44], { color: '#f2f0e4', alpha: 0.42, count: 16, seed: 8, rxMin: 220, rxMax: 560, ryMin: 8, ryMax: 22 });
    softBlob(ctx, 1280, 110, 700, 240, '#fff3d6', 0.18, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 15, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.5, color: '#12261f' });
  }
};
