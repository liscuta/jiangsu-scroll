// 江左补卷录 · 梁溪紫泥 —— 太湖鼋头渚烟波（宋画青绿长卷）空镜见人：无人物、无文字、无印章
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, foliage, tree, gongbiMountain } from '../lib/gongbi.js';

const W = 1920, H = 1080, WY = 620;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, WY, [[0, '#e9e4d2'], [0.5, '#e0e7dd'], [1, '#cddbd8']]); ctx.fillRect(0, 0, W, WY + 6);
  softBlob(ctx, 560, 170, 560, 250, '#fff6e0', 0.5, 0, 'screen');
  gongbiMountain(ctx, [[-20, 470], [200, 440], [420, 454], [640, 420], [860, 448], [1100, 430], [1340, 452], [1600, 424], [1800, 446], [1940, 436]],
    { base: WY, seed: 2, alpha: 0.42, top: '#7fa3ac', mid: '#a8c0bc', ochre: '#cfd6c8', foot: '#dfe4da', cun: 0.3, gold: 0, line: 0.2, moss: 0, warm: 0.1 });
  mist(ctx, W, [430, 520], { color: '#f2efe4', alpha: 0.5, count: 20, seed: 3, rxMin: 200, rxMax: 520, ryMin: 14, ryMax: 40 });
}
function islands(ctx) {
  gongbiMountain(ctx, [[40, 560], [130, 512], [230, 474], [310, 506], [400, 548], [470, 576]], { base: WY, seed: 13, alpha: 0.9, top: '#1f5578', mid: '#3f8468', ochre: '#b98e58', foot: '#dcd6c0', cun: 0.9, gold: 0.5, line: 0.55, moss: 0.4, pines: 5, warm: 0.45, mistBand: [566, 630], mistAlpha: 0.5 });
  gongbiMountain(ctx, [[500, 548], [590, 486], [680, 436], [760, 470], [850, 418], [930, 462], [1020, 512], [1100, 556]], { base: WY, seed: 11, alpha: 0.94, top: '#1b4a6e', mid: '#3a7a5c', ochre: '#b8834a', foot: '#e6dcc4', cun: 1, gold: 0.65, line: 0.65, moss: 0.5, pines: 8, warm: 0.5, mistBand: [560, 632], mistAlpha: 0.55 });
  gongbiMountain(ctx, [[1110, 566], [1180, 520], [1250, 486], [1320, 516], [1400, 552]], { base: WY, seed: 12, alpha: 0.88, top: '#245c7c', mid: '#488a6a', ochre: '#bc9560', foot: '#ded8c2', cun: 0.8, gold: 0.45, line: 0.5, moss: 0.4, pines: 4, warm: 0.45, mistBand: [572, 630], mistAlpha: 0.5 });
}
// ---------- 半岛悬崖 · 飞檐古亭 · 长春桥意象 ----------
function pavilion(ctx, x, y, s) {
  ctx.fillStyle = '#7d8a88'; ctx.fillRect(x - s * 0.95, y - s * 0.1, s * 1.9, s * 0.12);
  ctx.fillStyle = 'rgba(30,44,46,0.4)'; ctx.fillRect(x - s * 0.95, y - s * 0.02, s * 1.9, s * 0.04);
  for (const dx of [-0.66, -0.24, 0.24, 0.66]) { ctx.fillStyle = lin(ctx, x + dx * s - s * 0.04, 0, x + dx * s + s * 0.04, 0, [[0, '#93401f'], [1, '#3d160d']]); ctx.fillRect(x + dx * s - s * 0.04, y - s * 0.7, s * 0.08, s * 0.6); }
  ctx.fillStyle = '#5a2114'; ctx.fillRect(x - s * 0.76, y - s * 0.78, s * 1.52, s * 0.09);
  ctx.fillStyle = '#e0b04e'; ctx.fillRect(x - s * 0.76, y - s * 0.78, s * 1.52, s * 0.018);
  const roof = (c) => { c.moveTo(x - s * 0.34, y - s * 1.34); c.lineTo(x + s * 0.34, y - s * 1.34); c.quadraticCurveTo(x + s * 0.7, y - s * 0.98, x + s * 1.22, y - s * 0.98); c.quadraticCurveTo(x + s * 1.02, y - s * 0.78, x + s * 0.84, y - s * 0.74); c.lineTo(x - s * 0.84, y - s * 0.74); c.quadraticCurveTo(x - s * 1.02, y - s * 0.78, x - s * 1.22, y - s * 0.98); c.quadraticCurveTo(x - s * 0.7, y - s * 0.98, x - s * 0.34, y - s * 1.34); c.closePath(); };
  ctx.fillStyle = lin(ctx, 0, y - s * 1.34, 0, y - s * 0.74, [[0, '#22353c'], [1, '#3c5560']]); ctx.beginPath(); roof(ctx); ctx.fill();
  ctx.save(); ctx.beginPath(); roof(ctx); ctx.clip();
  ctx.strokeStyle = 'rgba(10,20,24,0.5)'; ctx.lineWidth = 1.3;
  for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(x + i * s * 0.03, y - s * 1.34); ctx.lineTo(x + i * s * 0.1, y - s * 0.74); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = '#12202a'; ctx.lineWidth = 2.2; ctx.beginPath(); roof(ctx); ctx.stroke();
  ctx.fillStyle = '#c9962e'; ctx.beginPath(); ctx.arc(x, y - s * 1.42, s * 0.07, 0, 6.2832); ctx.fill();
}
function needles(ctx, x, y, r, seed, cols = ['#1c3a2c', '#2f5a3e', '#4f7d54']) {
  const rnd = mulberry32(seed);
  for (let L = 0; L < 3; L++) for (let i = 0; i < 24; i++) {
    const a = -Math.PI * (0.06 + 0.88 * (i + rnd() * 0.6) / 24), len = r * (0.72 + rnd() * 0.28) * (1 - L * 0.12);
    inkLine(ctx, [[x, y], [x + Math.cos(a) * len * 0.6, y + Math.sin(a) * len * 0.6], [x + Math.cos(a) * len, y + Math.sin(a) * len]], { w: 1.5 - L * 0.2, color: cols[L], alpha: 0.9, seed: seed + i + L * 40, jitter: 0.2, taper: 0.8 });
  }
}
function peninsula(ctx) {
  gongbiMountain(ctx, [[1196, 606], [1236, 566], [1296, 532], [1372, 506], [1470, 486], [1580, 470], [1700, 456], [1830, 444], [1950, 436]],
    { base: WY, seed: 21, alpha: 0.96, top: '#1b4a6e', mid: '#3a7a5c', ochre: '#b8834a', foot: '#e6dcc4', cun: 1.1, gold: 0.7, line: 0.75, moss: 0.6, pines: 6, warm: 0.5 });
  pavilion(ctx, 1512, 488, 62);
  // 灯塔
  ctx.fillStyle = lin(ctx, 1850, 0, 1882, 0, [[0, '#f4f1e6'], [1, '#b9c2be']]); ctx.beginPath(); ctx.moveTo(1852, 446); ctx.lineTo(1858, 356); ctx.lineTo(1874, 356); ctx.lineTo(1880, 446); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(30,44,48,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#2c4448'; ctx.fillRect(1854, 344, 24, 12); ctx.fillStyle = '#c9962e'; ctx.beginPath(); ctx.moveTo(1854, 344); ctx.lineTo(1866, 328); ctx.lineTo(1878, 344); ctx.closePath(); ctx.fill();
  // 红枫与古松
  const red = ['#6b1f1a', '#a83a26', '#d0603a', '#ee9a5c'];
  foliage(ctx, 1340, 508, 66, 34, { count: 110, palette: red, size: [7, 14], seed: 31, vein: 0.2 });
  foliage(ctx, 1620, 452, 84, 38, { count: 140, palette: red, size: [7, 15], seed: 32, vein: 0.2 });
  foliage(ctx, 1770, 434, 70, 32, { count: 110, palette: red, size: [7, 14], seed: 33, vein: 0.2 });
  for (const [x, y, s] of [[1420, 496, 7], [1700, 452, 8], [1250, 560, 6]]) { inkLine(ctx, [[x, y], [x + 2, y - s * 4], [x - 2, y - s * 7]], { w: 2, color: '#2a1e14', alpha: 0.9, seed: x | 0, taper: 1 }); needles(ctx, x - 2, y - s * 7, s * 4.2, x | 0); needles(ctx, x - s * 2.4, y - s * 5, s * 3.2, (x | 0) + 5); needles(ctx, x + s * 2.4, y - s * 5.4, s * 3.2, (x | 0) + 9); }
  mist(ctx, W, [560, 640], { color: '#f3f0e4', alpha: 0.45, count: 14, seed: 8, x0: 1150, x1: W, rxMin: 120, rxMax: 320, ryMin: 10, ryMax: 28 });
}
function bridge(ctx) {
  const x0 = 700, x1 = 1230, cx = 965;
  const deckY = (x) => 514 + 62 * Math.pow((x - cx) / 265, 2);
  const path = (c) => { c.moveTo(x0, WY); for (let x = x0; x <= x1; x += 8) c.lineTo(x, deckY(x)); c.lineTo(x1, WY); c.closePath(); };
  ctx.fillStyle = lin(ctx, 0, 510, 0, WY, [[0, '#9aa6a2'], [0.5, '#6f7f80'], [1, '#46575b']]); ctx.beginPath(); path(ctx); ctx.fill();
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  const rnd = mulberry32(5);
  ctx.strokeStyle = 'rgba(30,44,48,0.4)'; ctx.lineWidth = 1;
  for (let r = 0; r < 9; r++) { const y = 518 + r * 12; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }
  for (let r = 0; r < 9; r++) for (let x = x0 + (r % 2) * 14; x < x1; x += 28) { const y = 518 + r * 12; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 12); ctx.stroke(); }
  ctx.restore();
  for (const [ax, ar] of [[790, 60], [965, 74], [1140, 60]]) {
    ctx.fillStyle = lin(ctx, 0, WY - ar, 0, WY, [[0, '#b4c6c4'], [1, '#8fa8a8']]); ctx.beginPath(); ctx.ellipse(ax, WY, ar, ar * 0.92, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#26363a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(ax, WY, ar, ar * 0.92, 0, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = 'rgba(230,238,232,0.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(ax, WY, ar + 8, ar * 0.92 + 8, 0, Math.PI, 0); ctx.stroke();
  }
  inkLine(ctx, Array.from({ length: 54 }, (_, i) => [x0 + i * 10, deckY(x0 + i * 10)]), { w: 2.4, color: '#1c2c30', alpha: 0.75, seed: 3, jitter: 0.4, taper: 0.1 });
  ctx.strokeStyle = '#2c3c40'; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = x0 + 6; x <= x1 - 6; x += 32) { ctx.moveTo(x, deckY(x)); ctx.lineTo(x, deckY(x) - 16); }
  ctx.stroke();
  inkLine(ctx, Array.from({ length: 54 }, (_, i) => [x0 + i * 10, deckY(x0 + i * 10) - 16]), { w: 1.8, color: '#2c3c40', alpha: 0.8, seed: 4, jitter: 0.3, taper: 0.1 });
}
// ---------- 水面：倒影（1.5× 像素校准） ----------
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
      const band = Math.pow(0.5 + 0.5 * Math.sin(y * (o.bandF || 0.62) + ph * 1.7 + Math.sin(x * 0.03) * 2), 1.5) * (o.bandA === undefined ? 1 : o.bandA);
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
function boat(ctx, x, y, s) {
  ctx.fillStyle = 'rgba(246,242,230,0.32)'; ctx.beginPath(); ctx.moveTo(x - s * 0.1, y + s * 0.3); ctx.lineTo(x - s * 0.1, y + s * 1.3); ctx.lineTo(x + s * 0.6, y + s * 0.36); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#26363a'; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.7, y + s * 0.24); ctx.lineTo(x - s * 0.7, y + s * 0.24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f7f3e8'; ctx.beginPath(); ctx.moveTo(x - s * 0.1, y - s * 0.06); ctx.lineTo(x - s * 0.1, y - s * 1.6); ctx.lineTo(x + s * 0.78, y - s * 0.14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,52,56,0.5)'; ctx.lineWidth = 0.8; ctx.stroke();
}
// ---------- 前景：湖岸礁石 · 太湖奇石 · 探湖古松 ----------
function shore(ctx) {
  const path = (c) => { c.moveTo(-20, 1090); c.lineTo(-20, 846); c.quadraticCurveTo(120, 812, 250, 838); c.quadraticCurveTo(400, 852, 520, 908); c.quadraticCurveTo(640, 962, 706, 1090); c.closePath(); };
  ctx.fillStyle = lin(ctx, 0, 820, 0, 1080, [[0, '#566e6e'], [0.45, '#37504f'], [1, '#1e3034']]); ctx.beginPath(); path(ctx); ctx.fill();
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  const rnd = mulberry32(9);
  for (let i = 0; i < 60; i++) { const x = rnd() * 700, y = 830 + rnd() * 250, L = 24 + rnd() * 70; inkLine(ctx, [[x, y], [x + L * 0.4, y + L * 0.4], [x + L * 0.7, y + L * 0.8]], { w: 1.4 + rnd() * 2.4, color: rnd() < 0.6 ? '#10242a' : '#c8b48a', alpha: 0.22 + rnd() * 0.3, seed: i + 3, jitter: 0.8, taper: 1 }); }
  softBlob(ctx, 160, 880, 220, 60, '#3f8468', 0.3, 0); softBlob(ctx, 430, 930, 180, 50, '#1f5578', 0.28, 0);
  ctx.restore();
  inkLine(ctx, [[-20, 846], [120, 818], [250, 840], [400, 858], [520, 910], [640, 968], [706, 1090]], { w: 3, color: '#12222a', alpha: 0.8, seed: 5, jitter: 1.4, taper: 0.2 });
}
// 不规则石窍轮廓
function blobPath(c, cx, cy, rx, ry, rot, seed, n = 9, wob = 0.4) {
  const rnd = mulberry32(seed), pts = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, r = 1 - wob / 2 + rnd() * wob; pts.push([cx + Math.cos(a + rot) * rx * r, cy + Math.sin(a + rot) * ry * r]); }
  const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], p0 = m(pts[n - 1], pts[0]);
  c.moveTo(p0[0], p0[1]);
  for (let i = 0; i < n; i++) { const q = m(pts[i], pts[(i + 1) % n]); c.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); }
  c.closePath();
}
// 宋画工笔太湖峰石：瘦削嶙峋、上宽下收、悬挑奇峰，仅留三处错落石窍
function taihuStone(ctx, x, y, w, h, seed) {
  const rnd = mulberry32(seed), sx = w / 312, sy = h / 430;
  const O = [[-58, 0], [62, 0], [80, 44], [64, 100], [100, 152], [88, 210], [146, 262], [118, 318], [178, 372], [128, 412], [70, 398], [36, 430], [-8, 402], [-52, 420], [-104, 376], [-70, 330], [-128, 286], [-96, 236], [-134, 186], [-88, 136], [-104, 78], [-70, 40]];
  const pts = O.map((p) => [x + p[0] * sx, y - p[1] * sy]);
  const outer = (c) => { c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); };
  const holes = [[-6, 306, 30, 44, 0.3, 5], [64, 196, 20, 28, -0.4, 9], [-60, 122, 16, 22, 0.2, 13]];
  const holePath = (c, k) => { const q = holes[k]; blobPath(c, x + q[0] * sx, y - q[1] * sy, q[2] * sx, q[3] * sy, q[4], q[5], 9, 0.42); };
  const body = (c) => { outer(c); for (let k = 0; k < holes.length; k++) holePath(c, k); };
  ctx.fillStyle = lin(ctx, x - w * 0.5, y - h, x + w * 0.5, y, [[0, '#aebfb8'], [0.35, '#71908f'], [0.7, '#45676c'], [1, '#22363c']]);
  ctx.beginPath(); body(ctx); ctx.fill('evenodd');
  ctx.save(); ctx.beginPath(); body(ctx); ctx.clip('evenodd');
  softBlob(ctx, x - w * 0.18, y - h * 0.78, w * 0.3, h * 0.2, '#3f8468', 0.45, 0);
  softBlob(ctx, x + w * 0.2, y - h * 0.42, w * 0.26, h * 0.2, '#1f5578', 0.4, 0);
  softBlob(ctx, x - w * 0.04, y - h * 0.18, w * 0.34, h * 0.12, '#16292f', 0.45, 0);
  for (let i = 0; i < pts.length; i++) { // 折面皴：石青 / 淡墨 / 赭白
    const p = pts[i], q = pts[(i + 1) % pts.length], dir = p[0] < x ? 1 : -1;
    for (let j = 0; j < 3; j++) {
      const L = 30 + rnd() * 74, px = p[0] + (q[0] - p[0]) * rnd(), py = p[1] + (q[1] - p[1]) * rnd();
      inkLine(ctx, [[px, py], [px + dir * L * 0.35, py + L * 0.5], [px + dir * L * 0.12, py + L]], { w: 1.4 + rnd() * 2.6, color: rnd() < 0.62 ? '#0f2229' : '#d8c8a0', alpha: 0.24 + rnd() * 0.34, seed: seed + i * 3 + j, jitter: 0.8, taper: 1 });
    }
  }
  for (let i = 0; i < 64; i++) { // 点苔
    const p = pts[Math.floor(rnd() * pts.length)];
    ctx.fillStyle = 'rgba(14,32,26,' + (0.3 + rnd() * 0.4) + ')';
    ctx.beginPath(); ctx.ellipse(p[0] + (rnd() - 0.5) * 30, p[1] + rnd() * 26, 1 + rnd() * 2.2, 0.7 + rnd() * 1.4, rnd() * 3, 0, 6.2832); ctx.fill();
  }
  ctx.restore();
  for (let k = 0; k < holes.length; k++) { // 石窍：背光石厚 + 受光孔壁，窍内透出后方湖水
    ctx.save(); ctx.beginPath(); holePath(ctx, k); ctx.clip(); ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(16,30,36,0.84)'; ctx.lineWidth = 17; ctx.beginPath(); holePath(ctx, k); ctx.stroke();
    ctx.strokeStyle = 'rgba(200,216,208,0.6)'; ctx.lineWidth = 4; ctx.translate(2.5, 3); ctx.beginPath(); holePath(ctx, k); ctx.stroke();
    ctx.restore();
  }
  ctx.strokeStyle = 'rgba(12,22,28,0.86)'; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.beginPath(); outer(ctx); ctx.stroke();
  for (let k = 0; k < holes.length; k++) { ctx.strokeStyle = 'rgba(12,22,28,0.72)'; ctx.lineWidth = 1.6; ctx.beginPath(); holePath(ctx, k); ctx.stroke(); }
  for (let i = 0; i < pts.length; i++) { // 受光棱线
    const a = pts[i], b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    if (-0.6 * nx - 0.8 * ny < 0.25) continue;
    ctx.strokeStyle = 'rgba(234,240,226,0.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(a[0] - nx * 3, a[1] - ny * 3); ctx.lineTo(b[0] - nx * 3, b[1] - ny * 3); ctx.stroke();
  }
}
function pine(ctx) {
  tree(ctx, [[40, 900], [130, 800], [240, 716], [380, 652], [520, 618], [620, 604]], 34, 9, { color: '#3d3027', bark: '#191310', seed: 41, barkN: 70, light: '#c9a878' });
  tree(ctx, [[240, 716], [300, 640], [350, 580], [372, 540]], 14, 4, { color: '#3d3027', bark: '#191310', seed: 42, barkN: 30 });
  tree(ctx, [[380, 652], [440, 596], [490, 556], [520, 520]], 12, 4, { color: '#3d3027', bark: '#191310', seed: 43, barkN: 26 });
  tree(ctx, [[130, 800], [200, 740], [250, 700]], 12, 4, { color: '#3d3027', bark: '#191310', seed: 44, barkN: 20 });
  for (const [x, y, r, s] of [[372, 540, 62, 1], [350, 590, 50, 2], [520, 520, 58, 3], [490, 566, 46, 4], [620, 604, 56, 5], [540, 612, 44, 6], [250, 700, 46, 7], [300, 660, 40, 8], [440, 612, 40, 9], [180, 760, 40, 10]]) needles(ctx, x, y, r, 50 + s);
}

export default {
  async draw(ctx) {
    const k = ctx.canvas.width / W;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k);
    const s = S.getContext('2d'); s.scale(k, k);
    sky(s); islands(s); peninsula(s); bridge(s);
    ctx.drawImage(S, 0, 0, W, H);
    water(ctx, S, k, { c0: [186, 204, 202], c1: [66, 106, 128], amp0: 1.1, ampK: 0.018, depth: 460, sq: 0.97, m0: 0.5, m1: 0.12, w0: 0.64, w1: 0.07, boostT: 200, boostMax: 0.22, bandA: 0.3, bandF: 0.17 });
    // 银青湖光
    const rnd = mulberry32(77);
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 150; i++) { // 疏朗微澜：极轻细的丝光，非密集横杠
      const t = Math.pow(rnd(), 0.8), y = WY + 8 + t * (H - WY - 12), x = rnd() * W, len = (10 + rnd() * 46) * (0.5 + t * 1.4), a = 0.05 + rnd() * 0.12;
      ctx.strokeStyle = rnd() < 0.7 ? 'rgba(250,252,246,' + a + ')' : 'rgba(40,84,96,' + (a * 0.8) + ')';
      ctx.lineWidth = 0.5 + t * 0.7; ctx.beginPath(); ctx.moveTo(x - len, y); ctx.quadraticCurveTo(x, y - 0.6 - t, x + len, y); ctx.stroke();
    }
    ctx.restore();
    mist(ctx, W, [596, 660], { color: '#f4f1e6', alpha: 0.4, count: 16, seed: 6, rxMin: 160, rxMax: 420, ryMin: 10, ryMax: 26 });
    for (const [x, y, sz] of [[300, 664, 16], [760, 650, 12], [1080, 690, 18], [1560, 676, 14], [520, 720, 22]]) boat(ctx, x, y, sz);
    shore(ctx); taihuStone(ctx, 340, 884, 236, 400, 17); pine(ctx);
    softBlob(ctx, 560, 160, 700, 300, '#fff6e0', 0.16, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 14, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.34, color: '#0e2a30' });
  }
};
