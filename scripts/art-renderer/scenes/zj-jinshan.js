// 江左补卷录 · 京口云山 —— 金山慈寿塔与长江瓜洲渡（米氏云山长卷）
// 空镜见人：绝无人物；绝无文字、匾额、印章、签名、水印
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade, mixHex } from '../lib/paper.js';
import { softBlob, mist, inkLine, wash, foliage, resample, gongbiMountain } from '../lib/gongbi.js';

const W = 1920, H = 1080, WY = 600;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, WY, [[0, '#e8e3d0'], [0.45, '#e2e6da'], [1, '#cddad6']]); ctx.fillRect(0, 0, W, WY + 4);
  softBlob(ctx, 1500, 200, 620, 280, '#fff6e0', 0.5, 0, 'screen');
  softBlob(ctx, 300, 140, 560, 240, '#f6efdc', 0.3, 0, 'screen');
}
// 米氏云山：横点染意 + 柔和青绿山岚（不使用 blur）
function miMountain(ctx, ridge, o) {
  o = o || {};
  const base = o.base || WY, top = o.top || '#8aa2a6', mid = o.mid || '#aebfba', foot = o.foot || '#d8ddd2', alpha = o.alpha || 0.5,
    dots = o.dots || 900, seed = o.seed || 1, dotA = o.dotA || 0.3, dotColor = o.dotColor || '#2c4448';
  const R = resample(ridge, 6);
  const path = (c) => { c.moveTo(R[0][0], base); for (const p of R) c.lineTo(p[0], p[1]); c.lineTo(R[R.length - 1][0], base); c.closePath(); };
  let minY = 1e9; for (const p of R) minY = Math.min(minY, p[1]);
  ctx.save(); ctx.globalAlpha = alpha;
  const g = ctx.createLinearGradient(0, minY, 0, base);
  g.addColorStop(0, top); g.addColorStop(0.5, mid); g.addColorStop(1, foot);
  ctx.fillStyle = g; ctx.beginPath(); path(ctx); ctx.fill(); ctx.restore();
  const rnd = mulberry32(seed);
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  for (let i = 0; i < dots; i++) {
    const p = R[Math.floor(rnd() * R.length)], span = Math.max(20, base - p[1]);
    const depth = Math.pow(rnd(), 1.7) * span * 0.55, x = p[0] + (rnd() - 0.5) * 34, y = p[1] + depth;
    ctx.globalAlpha = dotA * (0.25 + rnd() * 0.75) * (1 - depth / (span * 0.62));
    ctx.fillStyle = rnd() < 0.75 ? dotColor : '#4a7a68';
    ctx.beginPath(); ctx.ellipse(x, y, 5 + rnd() * 16, 1.1 + rnd() * 2, 0, 0, 6.2832); ctx.fill();
  }
  ctx.restore();
  inkLine(ctx, R, { w: 1.4, color: '#3c5458', alpha: alpha * 0.5, seed: seed + 3, jitter: 1.2, taper: 0.3 });
  mist(ctx, 4000, [minY + 20, base], { color: o.mistColor || '#f2efe2', alpha: (o.mistA || 0.4), count: o.mistN || 16, seed: seed + 21, rxMin: 140, rxMax: 400, ryMin: 10, ryMax: 30, x0: R[0][0] - 100, x1: R[R.length - 1][0] + 100 });
}
function far(ctx) {
  miMountain(ctx, [[-20, 470], [120, 440], [260, 452], [400, 420], [560, 446], [720, 470], [900, 500], [1100, 520], [1300, 540], [1500, 520], [1700, 486], [1940, 470]], { base: WY, seed: 3, alpha: 0.42, top: '#8aa2a6', mid: '#aebfba', foot: '#d8ddd2', dots: 1400, dotA: 0.22 });
  miMountain(ctx, [[-20, 520], [100, 486], [220, 470], [340, 492], [460, 520], [560, 556], [700, 580]], { base: WY, seed: 5, alpha: 0.6, top: '#5f8588', mid: '#8fa89c', foot: '#d2d8c8', dots: 1200, dotA: 0.3 });
  miMountain(ctx, [[1240, 576], [1360, 540], [1480, 512], [1600, 530], [1720, 508], [1840, 528], [1940, 540]], { base: WY, seed: 6, alpha: 0.58, top: '#5f8588', mid: '#8fa89c', foot: '#d2d8c8', dots: 1100, dotA: 0.3 });
  // 瓜洲低平洲渚
  const pz = (c) => { c.moveTo(1180, WY); c.lineTo(1240, 590); c.lineTo(1400, 584); c.lineTo(1600, 582); c.lineTo(1800, 586); c.lineTo(1940, 590); c.lineTo(1940, WY); c.closePath(); };
  ctx.fillStyle = lin(ctx, 0, 580, 0, WY, [[0, '#9fb0a4'], [1, '#c6cfc4']]); ctx.beginPath(); pz(ctx); ctx.fill();
  const rnd = mulberry32(9); ctx.fillStyle = '#4f6a5c';
  for (let i = 0; i < 90; i++) { const x = 1200 + rnd() * 740, y = 584 + rnd() * 8; ctx.globalAlpha = 0.2 + rnd() * 0.35; ctx.beginPath(); ctx.ellipse(x, y, 2 + rnd() * 5, 1.2 + rnd() * 2.4, 0, 0, 6.2832); ctx.fill(); }
  ctx.globalAlpha = 1;
  mist(ctx, W, [586, 606], { color: '#eef0e6', alpha: 0.55, count: 12, seed: 8, x0: 1100, x1: W, rxMin: 120, rxMax: 320, ryMin: 5, ryMax: 12 });
}
function hall(ctx, x0, x1, yb, h, o) {
  o = o || {};
  const roofH = o.roofH || h * 0.75, ov = o.ov || 16, doors = o.doors || Math.max(2, Math.round((x1 - x0) / 34));
  ctx.fillStyle = lin(ctx, 0, yb - h, 0, yb, [[0, '#dba84a'], [1, '#b87f30']]);
  ctx.fillRect(x0, yb - h, x1 - x0, h);
  for (let i = 0; i <= doors; i++) { const x = x0 + (x1 - x0) * i / doors; ctx.fillStyle = 'rgba(92,40,24,0.85)'; ctx.fillRect(x - 1.5, yb - h, 3, h); }
  for (let i = 0; i < doors; i++) { const xa = x0 + (x1 - x0) * (i + 0.5) / doors, w = (x1 - x0) / doors * 0.5; ctx.fillStyle = 'rgba(48,30,22,0.78)'; ctx.fillRect(xa - w / 2, yb - h * 0.72, w, h * 0.72); }
  ctx.fillStyle = 'rgba(60,36,20,0.35)'; ctx.fillRect(x0, yb - h, x1 - x0, h * 0.16);
  ctx.fillStyle = 'rgba(232,222,196,0.9)'; ctx.fillRect(x0 - 4, yb - h * 0.2, x1 - x0 + 8, 2.4);
  const yt = yb - h - roofH, w18 = (x1 - x0) * 0.18;
  const roof = (c) => { c.moveTo(x0 + w18, yt); c.lineTo(x1 - w18, yt); c.quadraticCurveTo(x1 - (x1 - x0) * 0.02, yt + roofH * 0.55, x1 + ov, yt + roofH * 0.82); c.quadraticCurveTo(x1 + ov * 0.4, yt + roofH * 1.02, x1 - ov * 0.2, yb - h + 2); c.lineTo(x0 + ov * 0.2, yb - h + 2); c.quadraticCurveTo(x0 - ov * 0.4, yt + roofH * 1.02, x0 - ov, yt + roofH * 0.82); c.quadraticCurveTo(x0 + (x1 - x0) * 0.02, yt + roofH * 0.55, x0 + w18, yt); c.closePath(); };
  ctx.fillStyle = lin(ctx, 0, yt, 0, yb - h, [[0, '#2b363c'], [1, '#4a5a62']]); ctx.beginPath(); roof(ctx); ctx.fill();
  ctx.save(); ctx.beginPath(); roof(ctx); ctx.clip(); ctx.strokeStyle = 'rgba(14,20,24,0.45)'; ctx.lineWidth = 1.1;
  for (let i = 0; i <= 40; i++) { const x = x0 - ov + (x1 - x0 + ov * 2) * i / 40, xt = x0 + w18 + (x1 - x0 - w18 * 2) * i / 40; ctx.beginPath(); ctx.moveTo(xt, yt); ctx.lineTo(x, yb - h + 2); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(16,22,26,0.8)'; ctx.lineWidth = 1.6; ctx.beginPath(); roof(ctx); ctx.stroke();
  ctx.strokeStyle = '#1c2428'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + w18, yt); ctx.lineTo(x1 - w18, yt); ctx.stroke();
  ctx.fillStyle = '#c9962e'; ctx.beginPath(); ctx.arc(x0 + w18, yt - 2, 2.2, 0, 6.2832); ctx.arc(x1 - w18, yt - 2, 2.2, 0, 6.2832); ctx.fill();
}
// 七级八角慈寿塔
function pagoda(ctx, cx, baseY, H2, wb) {
  const n = 7, sh = H2 * 0.8 / n, eh = sh * 0.4, geo = [];
  for (let i = 0; i < n; i++) { const t = i / (n - 1), bw = wb * (1 - 0.52 * t); geo.push({ y: baseY - i * (sh + eh * 0.62), b: bw / 2, e: bw / 2 * 1.5 }); }
  for (const g of geo) {
    ctx.fillStyle = lin(ctx, cx - g.b, 0, cx + g.b, 0, [[0, '#e6c27a'], [0.45, '#d2a55a'], [0.5, '#b98a44'], [1, '#9a7034']]);
    ctx.fillRect(cx - g.b, g.y - sh, g.b * 2, sh);
    const dw = g.b * 0.4, dh = sh * 0.56, dy = g.y - sh * 0.12;
    ctx.fillStyle = 'rgba(52,30,20,0.85)';
    ctx.beginPath(); ctx.moveTo(cx - dw / 2, dy); ctx.lineTo(cx - dw / 2, dy - dh * 0.6); ctx.arc(cx, dy - dh * 0.6, dw / 2, Math.PI, 0); ctx.lineTo(cx + dw / 2, dy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(110,60,30,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx - g.b * 0.5, g.y - sh); ctx.lineTo(cx - g.b * 0.5, g.y); ctx.moveTo(cx + g.b * 0.5, g.y - sh); ctx.lineTo(cx + g.b * 0.5, g.y); ctx.stroke();
    ctx.strokeStyle = 'rgba(60,34,18,0.7)'; ctx.lineWidth = 1.2; ctx.strokeRect(cx - g.b, g.y - sh, g.b * 2, sh);
  }
  for (const g of geo) {
    const yT = g.y - sh, rh = eh, b = g.b, e = g.e;
    const roof = (c) => { c.moveTo(cx - b * 0.9, yT - rh); c.quadraticCurveTo(cx - e * 0.78, yT - rh * 0.3, cx - e, yT - rh * 0.52); c.quadraticCurveTo(cx - e * 0.88, yT - rh * 0.02, cx - e * 0.8, yT + rh * 0.2); c.lineTo(cx + e * 0.8, yT + rh * 0.2); c.quadraticCurveTo(cx + e * 0.88, yT - rh * 0.02, cx + e, yT - rh * 0.52); c.quadraticCurveTo(cx + e * 0.78, yT - rh * 0.3, cx + b * 0.9, yT - rh); c.closePath(); };
    ctx.fillStyle = lin(ctx, 0, yT - rh, 0, yT + rh * 0.2, [[0, '#27323a'], [1, '#4a5a60']]); ctx.beginPath(); roof(ctx); ctx.fill();
    ctx.save(); ctx.beginPath(); roof(ctx); ctx.clip(); ctx.strokeStyle = 'rgba(12,18,22,0.45)'; ctx.lineWidth = 1;
    for (let k = 0; k <= 16; k++) { ctx.beginPath(); ctx.moveTo(cx - b * 0.9 + b * 1.8 * k / 16, yT - rh); ctx.lineTo(cx - e + 2 * e * k / 16, yT + rh * 0.2); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = 'rgba(14,20,24,0.8)'; ctx.lineWidth = 1.3; ctx.beginPath(); roof(ctx); ctx.stroke();
    ctx.fillStyle = '#c9962e'; ctx.beginPath(); ctx.arc(cx - e, yT - rh * 0.3, 1.6, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.arc(cx + e, yT - rh * 0.3, 1.6, 0, 6.2832); ctx.fill();
  }
  const yt = baseY - n * sh - (n - 1) * eh * 0.62 - eh * 0.4;
  ctx.fillStyle = '#2c363c'; ctx.beginPath(); ctx.moveTo(cx - wb * 0.16, yt + 4); ctx.quadraticCurveTo(cx, yt - 14, cx + wb * 0.16, yt + 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a6a2c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, yt - 6); ctx.lineTo(cx, yt - 34); ctx.stroke();
  ctx.fillStyle = '#c9962e'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(cx, yt - 11 - k * 6, 5 - k * 1.2, 2.2, 0, 0, 6.2832); ctx.fill(); }
  ctx.fillStyle = '#e8c66a'; ctx.beginPath(); ctx.arc(cx, yt - 36, 3, 0, 6.2832); ctx.fill();
}
function needles(ctx, x, y, r, seed) {
  const rnd = mulberry32(seed), cols = ['#1c3a2c', '#2f5a3e', '#4f7d54'];
  for (let L = 0; L < 3; L++) for (let i = 0; i < 24; i++) {
    const a = -Math.PI * (0.06 + 0.88 * (i + rnd() * 0.6) / 24), len = r * (0.72 + rnd() * 0.28) * (1 - L * 0.12);
    inkLine(ctx, [[x, y], [x + Math.cos(a) * len * 0.6, y + Math.sin(a) * len * 0.6], [x + Math.cos(a) * len, y + Math.sin(a) * len]], { w: 1.5 - L * 0.2, color: cols[L], alpha: 0.9, seed: seed + i + L * 40, jitter: 0.2, taper: 0.8 });
  }
}
function pine(ctx, x, y, s, seed) {
  inkLine(ctx, [[x, y], [x + 2, y - s * 4], [x - 2, y - s * 7]], { w: 2, color: '#2a1e14', alpha: 0.9, seed: seed, taper: 1 });
  needles(ctx, x - 2, y - s * 7, s * 4.2, seed); needles(ctx, x - s * 2.4, y - s * 5, s * 3.2, seed + 5); needles(ctx, x + s * 2.4, y - s * 5.4, s * 3.2, seed + 9);
}
// 寺裹山：金山寺层层叠砌的明黄寺墙、飞檐殿宇与回廊
function jinshan(ctx) {
  gongbiMountain(ctx, [[580, 600], [630, 572], [690, 532], [750, 486], [810, 438], [870, 398], [925, 368], [975, 374], [1035, 404], [1095, 446], [1155, 492], [1215, 536], [1275, 574], [1330, 600]],
    { base: WY, seed: 21, alpha: 0.97, top: '#1b4a6e', mid: '#3a7a5c', ochre: '#b8834a', foot: '#e6dcc4', cun: 1.1, gold: 0.6, line: 0.7, moss: 0.6, pines: 8, warm: 0.5 });
  const wallBand = (pts, h) => {
    poly(ctx, [...pts, ...pts.slice().reverse().map((p) => [p[0], p[1] - h])]);
    ctx.fillStyle = lin(ctx, 0, Math.min(...pts.map((p) => p[1])) - h, 0, Math.max(...pts.map((p) => p[1])), [[0, '#dba84a'], [1, '#b87f30']]); ctx.fill();
    inkLine(ctx, pts.map((p) => [p[0], p[1] - h]), { w: 4, color: '#2a343a', alpha: 0.9, seed: 3, taper: 0.1 });
    inkLine(ctx, pts.map((p) => [p[0], p[1] - h + 3]), { w: 1, color: '#e8dcc0', alpha: 0.5, seed: 4, taper: 0.1 });
  };
  wallBand([[690, 546], [750, 516], [810, 484]], 22);
  wallBand([[1100, 476], [1160, 504], [1220, 538]], 22);
  wallBand([[770, 456], [826, 428], [876, 408]], 18);
  wallBand([[1044, 408], [1094, 432], [1134, 458]], 18);
  pagoda(ctx, 960, 356, 250, 74);
  hall(ctx, 840, 1080, 398, 30, { doors: 7 });
  hall(ctx, 770, 1150, 452, 34, { doors: 9 });
  hall(ctx, 700, 1220, 508, 38, { doors: 12 });
  hall(ctx, 640, 1280, 562, 42, { doors: 15 });
  hall(ctx, 606, 664, 558, 28, { doors: 2, ov: 10 });
  hall(ctx, 1256, 1314, 562, 28, { doors: 2, ov: 10 });
  const pal = ['#1b3a2c', '#2c5a3e', '#48784e', '#7a9a5a'];
  for (const g of [[660, 566, 46, 20, 70, 1], [1290, 570, 44, 18, 70, 2], [724, 504, 34, 16, 50, 3], [1200, 510, 34, 16, 50, 4], [800, 444, 28, 14, 40, 5], [1120, 450, 28, 14, 40, 6], [880, 384, 22, 11, 30, 7], [1050, 388, 22, 11, 30, 8], [600, 592, 30, 13, 40, 9], [1322, 594, 30, 13, 40, 10]])
    foliage(ctx, g[0], g[1], g[2], g[3], { count: g[4], palette: pal, size: [5, 11], seed: 40 + g[5], vein: 0.15 });
  pine(ctx, 630, 582, 7, 61); pine(ctx, 1272, 584, 7, 62); pine(ctx, 702, 530, 6, 63); pine(ctx, 1226, 536, 6, 64);
  // 山麓怪石与石岸
  const rnd = mulberry32(31);
  for (let i = 0; i < 28; i++) {
    const x = 566 + rnd() * 790, w = 26 + rnd() * 60, h = 12 + rnd() * 26, y = WY + 2;
    ctx.fillStyle = lin(ctx, x - w / 2, y - h, x + w / 2, y, [[0, '#6f7f7c'], [0.5, '#46565a'], [1, '#222f33']]);
    ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x - w * 0.3, y - h * 1.2, x + w * 0.1, y - h); ctx.quadraticCurveTo(x + w * 0.45, y - h * 0.7, x + w / 2, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(14,22,26,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.fillStyle = '#8a918c'; ctx.fillRect(928, 578, 92, 22);
  ctx.strokeStyle = 'rgba(30,38,40,0.5)'; ctx.lineWidth = 1; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(928, 580 + k * 4.4); ctx.lineTo(1020, 580 + k * 4.4); ctx.stroke(); }
}
function boat(ctx, x, y, s) {
  ctx.fillStyle = 'rgba(246,242,230,0.3)'; ctx.beginPath(); ctx.moveTo(x - s * 0.1, y + s * 0.3); ctx.lineTo(x - s * 0.1, y + s * 1.3); ctx.lineTo(x + s * 0.6, y + s * 0.36); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#26363a'; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.7, y + s * 0.24); ctx.lineTo(x - s * 0.7, y + s * 0.24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f7f3e8'; ctx.beginPath(); ctx.moveTo(x - s * 0.1, y - s * 0.06); ctx.lineTo(x - s * 0.1, y - s * 1.6); ctx.lineTo(x + s * 0.78, y - s * 0.14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,52,56,0.5)'; ctx.lineWidth = 0.8; ctx.stroke();
}
// 水面倒影：按 k = ctx.canvas.width / 1920（1.5×）精确校准
function water(ctx, S, k, o) {
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const img = ctx.getImageData(0, 0, cw, ch), d = img.data, src = S.getContext('2d').getImageData(0, 0, cw, ch).data;
  const y0 = Math.floor(WY * k) + 1;
  for (let py = y0; py < ch; py++) {
    const y = py / k, dep = y - WY, amp = o.amp0 + dep * o.ampK, wt = Math.min(1, dep / o.depth);
    const br = o.c0[0] + (o.c1[0] - o.c0[0]) * wt, bg = o.c0[1] + (o.c1[1] - o.c0[1]) * wt, bb = o.c0[2] + (o.c1[2] - o.c0[2]) * wt;
    for (let px = 0; px < cw; px++) {
      const x = px / k, ph = Math.sin(x * 0.011) * 3.1 + Math.cos(y * 0.05 + x * 0.004) * 3.1;
      const dx = amp * (Math.sin(y * 0.47 + ph) * 0.62 + Math.sin(y * 1.21 + x * 0.045) * 0.38);
      let ys = (WY - (y - WY) * o.sq) + amp * 0.3 * Math.sin(x * 0.06 + y * 0.31);
      ys = ys < 0 ? 0 : ys > WY - 1 ? WY - 1 : ys;
      const band = Math.pow(0.5 + 0.5 * Math.sin(y * 0.62 + ph * 1.7 + Math.sin(x * 0.03) * 2), 1.5);
      let r = 0, g = 0, b = 0, mx = 0;
      for (let t = -1; t <= 1; t++) {
        let xx = (x + dx + t * amp * 0.55) * k; xx = xx < 0 ? 0 : xx > cw - 1 ? cw - 1 : xx;
        const q = ((ys * k | 0) * cw + (xx | 0)) * 4, R = src[q], G = src[q + 1], B = src[q + 2], l = R * 0.3 + G * 0.59 + B * 0.11;
        r += R; g += G; b += B; if (l > mx) mx = l;
      }
      const boost = mx > o.boostT ? 1 + Math.min(o.boostMax, (mx - o.boostT) / 220) : 1;
      const m = (o.m0 + o.m1 * band) * boost, wq = o.w0 - o.w1 * band, p = (py * cw + px) * 4;
      d[p] = br * wq + r * m / 3; d[p + 1] = bg * wq + g * m / 3; d[p + 2] = bb * wq + b * m / 3; d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

export default {
  async draw(ctx) {
    const k = ctx.canvas.width / W;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k);
    const s = S.getContext('2d'); s.scale(k, k);
    sky(s); far(s); jinshan(s);
    ctx.drawImage(S, 0, 0, W, H);
    water(ctx, S, k, { c0: [172, 194, 192], c1: [58, 96, 112], amp0: 1.2, ampK: 0.02, depth: 480, sq: 1.0, m0: 0.42, m1: 0.42, w0: 0.74, w1: 0.22, boostT: 190, boostMax: 0.25 });
    // 疏朗雅致的水平江波微澜
    const rnd = mulberry32(77);
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 900; i++) {
      const t = Math.pow(rnd(), 0.8), y = WY + 6 + t * (H - WY - 8), x = rnd() * W, len = (6 + rnd() * 30) * (0.5 + t * 1.5);
      ctx.strokeStyle = rnd() < 0.55 ? 'rgba(255,255,248,' + (0.05 + rnd() * 0.15) + ')' : 'rgba(26,66,80,' + (0.05 + rnd() * 0.11) + ')';
      ctx.lineWidth = 0.6 + t * 1.5; ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y); ctx.stroke();
    }
    ctx.restore();
    mist(ctx, W, [590, 640], { color: '#f4f1e6', alpha: 0.4, count: 16, seed: 6, rxMin: 160, rxMax: 420, ryMin: 8, ryMax: 22 });
    for (const b of [[300, 668, 16], [760, 656, 12], [1420, 690, 18], [1700, 664, 13], [1180, 730, 22], [480, 760, 24]]) boat(ctx, b[0], b[1], b[2]);
    softBlob(ctx, 1500, 180, 700, 300, '#fff6e0', 0.16, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 15, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.36, color: '#0e2a30' });
  }
};
