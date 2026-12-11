// 江左补卷录 · 彭城大风 —— 两汉文化看徐州 · 汉风博物馆静谧展厅（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, brickField } from '../lib/gongbi.js';

const W = 1920, H = 1080, TAU = 6.2832, FY = 780;
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const arc = (ctx, x, y, r, a0, a1, ccw) => { ctx.arc(x, y, Math.max(0.5, r), a0, a1, ccw); };

function horsePath(c) {
  c.moveTo(-46, -8); c.bezierCurveTo(-30, -20, 6, -18, 22, -12); c.bezierCurveTo(30, -26, 36, -40, 44, -52);
  c.lineTo(60, -58); c.lineTo(66, -48); c.lineTo(54, -44); c.bezierCurveTo(50, -30, 50, -14, 44, -2);
  c.lineTo(40, 34); c.lineTo(34, 34); c.lineTo(34, 6); c.lineTo(24, 4); c.lineTo(22, 30); c.lineTo(16, 30); c.lineTo(14, 4);
  c.lineTo(-26, 6); c.lineTo(-30, 32); c.lineTo(-36, 32); c.lineTo(-36, 4); c.lineTo(-42, 2); c.lineTo(-52, 28); c.lineTo(-58, 26); c.lineTo(-48, -2); c.closePath();
  c.moveTo(-46, -8); c.bezierCurveTo(-60, -16, -72, -4, -74, 10); c.bezierCurveTo(-64, 2, -56, -2, -48, -2); c.closePath();
}
function soldierPath(c) { // 剪影陶俑（绝无五官）
  c.moveTo(-9, 0); c.lineTo(-11, -34); c.quadraticCurveTo(-10, -44, -4, -46); c.lineTo(-4, -50); c.quadraticCurveTo(-6, -60, 0, -61);
  c.quadraticCurveTo(6, -60, 4, -50); c.lineTo(4, -46); c.quadraticCurveTo(10, -44, 11, -34); c.lineTo(9, 0); c.closePath();
}

function hall(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, FY, [[0, '#0b0d0f'], [0.5, '#15191c'], [1, '#1c2226']]); ctx.fillRect(0, 0, W, FY);
  brickField(ctx, (u, v) => [u * W, 26 + v * (FY - 56)], 24, 16, { palette: ['#21272b', '#1c2226', '#252b2f', '#181d20'], mortar: '#0c0f11', seed: 7, gap: 0.07, speck: 0.9, edgeLight: 0.26 });
  ctx.fillStyle = lin(ctx, 0, FY, 0, H, [[0, '#15191b'], [0.4, '#101416'], [1, '#090b0c']]); ctx.fillRect(0, FY, W, H - FY);
  ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 12; i++) { const x = i * 160; ctx.beginPath(); ctx.moveTo(960 + (x - 960) * 0.72, FY); ctx.lineTo(960 + (x - 960) * 1.55, H); ctx.stroke(); }
  for (let j = 1; j < 6; j++) { const y = FY + Math.pow(j / 6, 1.6) * (H - FY); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.fillStyle = '#090b0c'; ctx.fillRect(0, FY - 9, W, 11);
}
function pushou(ctx, cx, cy, s, a) { // 铺首衔环青铜纹浮雕（几何抽象）
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.globalAlpha = a;
  ctx.strokeStyle = '#7fa090'; ctx.fillStyle = 'rgba(80,116,102,0.34)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const sg of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sg * 30, -70); ctx.bezierCurveTo(sg * 70, -122, sg * 132, -110, sg * 122, -60); ctx.bezierCurveTo(sg * 116, -34, sg * 80, -40, sg * 86, -62); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sg * 16, -40); ctx.quadraticCurveTo(sg * 60, -68, sg * 106, -34); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(sg * 58, -16, 26, 13, sg * 0.12, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); arc(ctx, sg * 58, -16, 7, 0, TAU); ctx.fillStyle = 'rgba(170,210,192,0.55)'; ctx.fill(); ctx.fillStyle = 'rgba(80,116,102,0.34)';
    ctx.beginPath(); ctx.moveTo(sg * 100, 0); ctx.quadraticCurveTo(sg * 122, 20, sg * 96, 42); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sg * 84, 12); ctx.quadraticCurveTo(sg * 104, 26, sg * 80, 44); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-12, -54); ctx.lineTo(12, -54); ctx.lineTo(20, 22); ctx.lineTo(-20, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-66, 34); ctx.quadraticCurveTo(0, 58, 66, 34); ctx.stroke();
  ctx.lineWidth = 5.5; ctx.beginPath(); arc(ctx, 0, 78, 52, 0, TAU); ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath(); arc(ctx, 0, 78, 43, 0, TAU); ctx.stroke();
  ctx.restore();
}
function wallPanel(ctx, cx, cy, w, h, seed) { // 汉代云气纹壁饰
  ctx.save(); ctx.globalAlpha = 0.2; ctx.strokeStyle = '#7fa090'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.strokeRect(cx - w / 2, cy - h / 2, w, h);
  const rnd = mulberry32(seed);
  for (let i = 0; i < 3; i++) {
    const x = cx - w / 2 + (i + 0.5) * w / 3, y = cy - 16 + (i % 2) * 30, r = 26 + rnd() * 10, dir = i % 2 ? -1 : 1;
    ctx.beginPath();
    for (let k = 0; k <= 44; k++) { const t = k / 44, a = t * 2.2 * TAU * dir, q = r * (1 - t * 0.8); const px = x + Math.cos(a) * q, py = y + Math.sin(a) * q * 0.8; if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + dir * r, y); ctx.quadraticCurveTo(x + dir * (r + 22), y + 18, x + dir * (r + 14), y + 44); ctx.stroke();
  }
  ctx.restore();
}
function spot(ctx, x, yTop, yBot, wTop, wBot, a) { // 暖金聚光（纯渐变，无 blur）
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const g = ctx.createLinearGradient(0, yTop, 0, yBot);
  g.addColorStop(0, `rgba(255,224,164,${a})`); g.addColorStop(0.6, `rgba(255,206,140,${a * 0.45})`); g.addColorStop(1, 'rgba(255,200,130,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - wTop, yTop); ctx.lineTo(x + wTop, yTop); ctx.lineTo(x + wBot, yBot); ctx.lineTo(x - wBot, yBot); ctx.closePath(); ctx.fill();
  ctx.restore();
  softBlob(ctx, x, yBot, wBot * 1.15, wBot * 0.2, '#ffd690', a * 0.85, 0, 'screen');
}
function pedestal(ctx, x0, x1, yTop, yBot, d = 18) {
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(x0 - 12, yBot - 4, x1 - x0 + 24, 16);
  poly(ctx, [[x0 + d * 1.3, yTop - d], [x1 - d * 1.3, yTop - d], [x1, yTop], [x0, yTop]]);
  ctx.fillStyle = lin(ctx, x0, 0, x1, 0, [[0, '#34200f'], [0.5, '#5c3a24'], [1, '#2a180d']]); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, yTop, 0, yBot, [[0, '#4c2f1e'], [0.5, '#33200f'], [1, '#1a0f08']]); ctx.fillRect(x0, yTop, x1 - x0, yBot - yTop);
  const gr = mulberry32(Math.round(x0) + 7);
  for (let i = 0; i < 46; i++) {
    const yy = yTop + 4 + gr() * (yBot - yTop - 8);
    ctx.strokeStyle = gr() < 0.6 ? `rgba(12,6,3,${0.16 + gr() * 0.26})` : `rgba(226,170,110,${0.05 + gr() * 0.1})`;
    ctx.lineWidth = 0.6 + gr() * 1.2;
    ctx.beginPath(); ctx.moveTo(x0 + 2, yy); ctx.bezierCurveTo(x0 + (x1 - x0) * 0.33, yy + (gr() - 0.5) * 7, x0 + (x1 - x0) * 0.66, yy + (gr() - 0.5) * 7, x1 - 2, yy + (gr() - 0.5) * 4); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,214,150,0.26)'; ctx.lineWidth = 1.2; ctx.strokeRect(x0 + 0.5, yTop + 0.5, x1 - x0 - 1, yBot - yTop - 1);
  ctx.strokeStyle = 'rgba(255,214,150,0.16)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0 + 14, yTop + 14); ctx.lineTo(x1 - 14, yTop + 14); ctx.stroke();
  softBlob(ctx, (x0 + x1) / 2, yTop - d / 2, (x1 - x0) * 0.42, d * 0.9, '#ffd28a', 0.42, 0, 'screen');
}
function bell(ctx, x, y, s) { // 青铜甬钟
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = 'rgba(206,194,134,0.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 16); ctx.stroke();
  ctx.fillStyle = lin(ctx, -8, 0, 8, 0, [[0, '#9ca98a'], [0.45, '#55705f'], [1, '#222e29']]); ctx.fillRect(-7, 14, 14, 30);
  ctx.strokeStyle = 'rgba(10,14,12,0.7)'; ctx.lineWidth = 1; ctx.strokeRect(-7, 14, 14, 30);
  const body = (c) => { c.moveTo(-26, 44); c.lineTo(26, 44); c.quadraticCurveTo(32, 90, 38, 122); c.quadraticCurveTo(0, 134, -38, 122); c.quadraticCurveTo(-32, 90, -26, 44); c.closePath(); };
  ctx.beginPath(); body(ctx); ctx.fillStyle = lin(ctx, -38, 0, 38, 0, [[0, '#a6b38e'], [0.3, '#638270'], [0.7, '#3c5449'], [1, '#1c2622']]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(18,26,22,0.34)'; ctx.fillRect(-40, 84, 80, 16);
  ctx.fillStyle = 'rgba(216,204,148,0.62)';
  for (const sx of [-1, 1]) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { ctx.beginPath(); arc(ctx, sx * (8 + c * 8), 54 + r * 9, 2.2, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(210,198,140,0.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 46); ctx.lineTo(0, 118); ctx.stroke();
  const rnd = mulberry32(Math.round(x) + 3);
  for (let i = 0; i < 26; i++) { ctx.fillStyle = rnd() < 0.6 ? 'rgba(96,168,142,0.26)' : 'rgba(20,28,24,0.26)'; ctx.beginPath(); arc(ctx, -36 + rnd() * 72, 46 + rnd() * 76, 1 + rnd() * 3.4, 0, TAU); ctx.fill(); }
  softBlob(ctx, -16, 66, 14, 26, '#ffe6a8', 0.36, 0.2, 'screen');
  ctx.restore();
  ctx.strokeStyle = 'rgba(8,12,10,0.78)'; ctx.lineWidth = 1.4; ctx.beginPath(); body(ctx); ctx.stroke();
  ctx.restore();
}
function chimeRack(ctx, cx, yBase) { // 青铜编钟架（蟠螭纹横梁）
  const x0 = cx - 210, x1 = cx + 210, yb = yBase - 190;
  for (const x of [x0, x1]) {
    ctx.fillStyle = lin(ctx, x - 9, 0, x + 9, 0, [[0, '#8c9c82'], [0.4, '#4f6a5c'], [1, '#222e2a']]); ctx.fillRect(x - 8, yb - 14, 16, yBase - yb + 14);
    ctx.strokeStyle = 'rgba(10,14,12,0.7)'; ctx.lineWidth = 1.1; ctx.strokeRect(x - 8, yb - 14, 16, yBase - yb + 14);
    ctx.fillStyle = lin(ctx, x - 26, 0, x + 26, 0, [[0, '#7e8e76'], [1, '#1e2824']]);
    ctx.beginPath(); ctx.moveTo(x - 24, yBase); ctx.lineTo(x - 16, yBase - 16); ctx.lineTo(x + 16, yBase - 16); ctx.lineTo(x + 24, yBase); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = lin(ctx, 0, yb - 12, 0, yb + 12, [[0, '#aab69c'], [0.45, '#587262'], [1, '#1f2a26']]); ctx.fillRect(x0 - 26, yb - 12, x1 - x0 + 52, 24);
  ctx.strokeRect(x0 - 26, yb - 12, x1 - x0 + 52, 24);
  ctx.strokeStyle = 'rgba(208,198,142,0.52)'; ctx.lineWidth = 1.2;
  for (let x = x0 - 16; x < x1 + 8; x += 22) { ctx.beginPath(); ctx.moveTo(x, yb + 6); ctx.bezierCurveTo(x + 6, yb - 8, x + 16, yb - 8, x + 16, yb); ctx.bezierCurveTo(x + 16, yb + 6, x + 8, yb + 6, x + 8, yb + 1); ctx.stroke(); }
  [0, 0.17, 0.34, 0.66, 0.83, 1].forEach((t, i) => bell(ctx, x0 + 44 + t * (x1 - x0 - 88), yb + 12, 1 - (i % 3) * 0.13));
}
function jadeBi(ctx, cx, cy, r) { // 玉璧（谷纹 + 蟠螭纹 + 金缕）
  ctx.save();
  ctx.fillStyle = lin(ctx, cx - 60, 0, cx + 60, 0, [[0, '#3a2416'], [0.5, '#6c462b'], [1, '#24140a']]);
  ctx.beginPath(); ctx.moveTo(cx - 54, cy + r + 34); ctx.lineTo(cx - 38, cy + r - 6); ctx.lineTo(cx + 38, cy + r - 6); ctx.lineTo(cx + 54, cy + r + 34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(10,6,3,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
  const ring = (c) => { c.moveTo(cx + r, cy); arc(c, cx, cy, r, 0, TAU); c.moveTo(cx + r * 0.36, cy); arc(c, cx, cy, r * 0.36, 0, TAU, true); };
  ctx.beginPath(); ring(ctx);
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#f4fcf2'); g.addColorStop(0.5, '#c6e4ce'); g.addColorStop(1, '#7fae94');
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(52,96,76,0.5)';
  for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) {
    const x = cx - r + (i + (j % 2) * 0.5) * r * 0.22, y = cy - r + j * r * 0.22, d = Math.hypot(x - cx, y - cy);
    if (d > r * 0.44 && d < r * 0.93) { ctx.beginPath(); arc(ctx, x, y, 2.2, 0, TAU); ctx.fill(); }
  }
  ctx.strokeStyle = 'rgba(40,84,66,0.55)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const a0 = i / 4 * TAU; ctx.beginPath(); for (let k = 0; k <= 26; k++) { const t = k / 26, a = a0 + t * 1.5, q = r * (0.52 + 0.32 * t); const x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); }
  softBlob(ctx, cx + r * 0.5, cy + r * 0.45, r * 0.5, r * 0.4, '#b9844a', 0.3, 0);
  softBlob(ctx, cx - r * 0.4, cy - r * 0.45, r * 0.45, r * 0.35, '#ffffff', 0.5, 0, 'screen');
  ctx.restore();
  ctx.strokeStyle = 'rgba(24,52,40,0.8)'; ctx.lineWidth = 1.4; ctx.beginPath(); ring(ctx); ctx.stroke();
  ctx.fillStyle = 'rgba(242,208,122,0.95)';
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.beginPath(); arc(ctx, cx + Math.cos(a) * r * 0.4, cy + Math.sin(a) * r * 0.4, 1.8, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function jadePlaques(ctx, x0, y, n, w, h, gap) { // 玉片金缕
  for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) {
    const x = x0 + i * (w + gap), yy = y + j * (h + gap);
    ctx.fillStyle = lin(ctx, x, yy, x + w, yy + h, [[0, '#eef8ec'], [0.6, '#bcdcc6'], [1, '#86b39a']]);
    ctx.beginPath(); ctx.roundRect(x, yy, w, h, 3); ctx.fill();
    ctx.strokeStyle = 'rgba(24,52,40,0.75)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(242,208,122,0.95)';
    for (const [dx, dy] of [[3, 3], [w - 3, 3], [3, h - 3], [w - 3, h - 3]]) { ctx.beginPath(); arc(ctx, x + dx, yy + dy, 1.5, 0, TAU); ctx.fill(); }
  }
  ctx.strokeStyle = 'rgba(242,208,122,0.8)'; ctx.lineWidth = 1;
  for (let j = 0; j <= 2; j++) { ctx.beginPath(); ctx.moveTo(x0 - 4, y + j * (h + gap) - gap / 2); ctx.lineTo(x0 + n * (w + gap) - gap + 4, y + j * (h + gap) - gap / 2); ctx.stroke(); }
}
function array(ctx, x0, x1, yTop, kind, seed) { // 剪影化陶马 / 兵马俑方阵（远小剪影）
  const rnd = mulberry32(seed), cols = 10;
  for (let row = 0; row < 4; row++) {
    const y = yTop - 9 + row * 4.6, s = 0.24 + row * 0.055, n = cols - row;
    for (let i = 0; i < n; i++) {
      const x = x0 + 26 + (i + 0.5) * (x1 - x0 - 52) / n + (rnd() - 0.5) * 3;
      const path = kind === 'horse' ? horsePath : soldierPath, sc = kind === 'horse' ? s * 0.95 : s * 1.05, oy = kind === 'horse' ? -14 * sc : 0;
      ctx.save(); ctx.translate(x - 1.2, y + oy - 1.2); ctx.scale(sc, sc); ctx.fillStyle = 'rgba(255,214,150,0.34)'; ctx.beginPath(); path(ctx); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(x, y + oy); ctx.scale(sc, sc); ctx.fillStyle = row === 3 ? '#2e261e' : row === 2 ? '#2a221b' : row === 1 ? '#241e18' : '#1e1813'; ctx.beginPath(); path(ctx); ctx.fill(); ctx.restore();
    }
  }
}

export default {
  async draw(ctx) {
    hall(ctx);
    pushou(ctx, 960, 300, 1.2, 0.3);
    wallPanel(ctx, 330, 300, 380, 210, 5); wallPanel(ctx, 1590, 300, 380, 210, 9);
    spot(ctx, 960, 0, 640, 26, 340, 0.3); spot(ctx, 370, 0, 700, 18, 230, 0.24); spot(ctx, 1550, 0, 700, 18, 230, 0.24);
    pedestal(ctx, 640, 1280, 660, FY, 30); pedestal(ctx, 170, 570, 700, FY, 18); pedestal(ctx, 1350, 1750, 700, FY, 18);
    chimeRack(ctx, 960, 640);
    jadeBi(ctx, 960, 556, 50);
    jadePlaques(ctx, 668, 634, 5, 22, 11, 5); jadePlaques(ctx, 1140, 634, 5, 22, 11, 5);
    array(ctx, 170, 570, 700, 'soldier', 3); array(ctx, 1350, 1750, 700, 'horse', 7);
    for (const [x0, x1, h] of [[640, 1280, 96], [170, 570, 70], [1350, 1750, 70]]) { // 展台地面倒影
      ctx.fillStyle = lin(ctx, 0, FY, 0, FY + h, [[0, 'rgba(58,36,22,0.42)'], [1, 'rgba(58,36,22,0)']]); ctx.fillRect(x0, FY, x1 - x0, h);
    }
    const fr = mulberry32(57);
    for (let i = 0; i < 1100; i++) { // 地面石材质感
      const x = fr() * W, y = FY + 6 + fr() * (H - FY - 6);
      ctx.fillStyle = fr() < 0.5 ? `rgba(255,255,255,${0.02 + fr() * 0.06})` : `rgba(0,0,0,${0.1 + fr() * 0.22})`;
      ctx.fillRect(x, y, 1 + fr() * 3, 1 + fr() * 2);
    }
    // 地面光池与倒影
    softBlob(ctx, 960, FY + 40, 420, 60, '#ffcf8a', 0.16, 0, 'screen');
    softBlob(ctx, 370, FY + 34, 260, 40, '#ffcf8a', 0.1, 0, 'screen');
    softBlob(ctx, 1550, FY + 34, 260, 40, '#ffcf8a', 0.1, 0, 'screen');
    const rnd = mulberry32(41);
    for (let i = 0; i < 150; i++) { // 光束浮尘
      const k = i % 3, cx = k === 0 ? 960 : k === 1 ? 370 : 1550, t = rnd(), w = 30 + t * (k === 0 ? 300 : 200);
      ctx.fillStyle = `rgba(255,226,170,${0.1 + rnd() * 0.3})`; ctx.beginPath(); arc(ctx, cx + (rnd() - 0.5) * w * 1.6, 40 + t * 560, 0.7 + rnd() * 1.2, 0, TAU); ctx.fill();
    }
    grainOverlay(ctx, W, H, { seed: 23, strength: 0.13 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.5, color: '#06080a' });
  }
};
