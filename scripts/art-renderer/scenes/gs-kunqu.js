// 江左补卷录 · 夜雨平江古戏台 —— 水磨昆腔华彩夜景（空镜见人：无人物、无文字、无印章）
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, wash, leaf, gongbiMountain, brickField, rain } from '../lib/gongbi.js';

const W = 1920, H = 1080, WY = 706, CX = 960;
const LIGHTS = [];
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, a, b, c, d, fill) => { poly(ctx, [a, b, c, d]); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const line = (ctx, a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
const COLS = [520, 730, 1190, 1400];

function lattice(ctx, q, nu, nv, col, w) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
  for (let i = 1; i < nu; i++) { const u = i / nu, a = [q[0][0] + (q[1][0] - q[0][0]) * u, q[0][1] + (q[1][1] - q[0][1]) * u], b = [q[3][0] + (q[2][0] - q[3][0]) * u, q[3][1] + (q[2][1] - q[3][1]) * u]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  for (let j = 1; j < nv; j++) { const v = j / nv, a = [q[0][0] + (q[3][0] - q[0][0]) * v, q[0][1] + (q[3][1] - q[0][1]) * v], b = [q[1][0] + (q[2][0] - q[1][0]) * v, q[1][1] + (q[2][1] - q[1][1]) * v]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.stroke();
}

// ---------- 夜空与远景 ----------
function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, 480, [[0, '#0e1f2d'], [0.45, '#17323f'], [0.8, '#1e3f4c'], [1, '#2a4c55']]);
  ctx.fillRect(0, 0, W, H);
  mist(ctx, W, [140, 420], { color: '#35606c', alpha: 0.18, count: 24, seed: 5, rxMin: 180, rxMax: 520, ryMin: 16, ryMax: 46 });
  softBlob(ctx, 960, 300, 760, 280, '#3f6f7c', 0.2, 0, 'screen');
}
function silRoof(ctx, cx, by, w, h) {
  ctx.fillStyle = '#0f1e28';
  ctx.beginPath(); ctx.moveTo(cx - w, by - h * 0.55); ctx.quadraticCurveTo(cx - w * 0.6, by - h * 0.1, cx - w * 0.35, by - h * 0.12);
  ctx.lineTo(cx - w * 0.28, by - h * 0.5); ctx.lineTo(cx + w * 0.28, by - h * 0.5); ctx.lineTo(cx + w * 0.35, by - h * 0.12);
  ctx.quadraticCurveTo(cx + w * 0.6, by - h * 0.1, cx + w, by - h * 0.55); ctx.quadraticCurveTo(cx + w * 0.62, by + 2, cx + w * 0.45, by); ctx.lineTo(cx - w * 0.45, by);
  ctx.quadraticCurveTo(cx - w * 0.62, by + 2, cx - w, by - h * 0.55); ctx.closePath(); ctx.fill();
  ctx.fillRect(cx - w * 0.36, by, w * 0.72, h * 0.9);
  ctx.fillStyle = 'rgba(255,196,112,0.72)';
  for (let i = 0; i < 3; i++) ctx.fillRect(cx - w * 0.26 + i * w * 0.2, by + h * 0.18, w * 0.11, h * 0.3);
  softBlob(ctx, cx, by + h * 0.3, w * 0.7, h * 0.7, '#ffb050', 0.13, 0, 'screen');
}
function distant(ctx) {
  const ridge = [[-30, 320], [110, 292], [250, 266], [380, 290], [520, 258], [640, 240], [760, 264], [880, 246], [1010, 232], [1130, 254], [1250, 240], [1390, 222], [1530, 248], [1670, 236], [1810, 258], [1950, 246]];
  gongbiMountain(ctx, ridge, { base: 440, seed: 6, alpha: 0.92, top: '#123040', mid: '#1a4250', ochre: '#23505a', foot: '#2f5a62', cun: 0.7, gold: 0, line: 0.4, moss: 0.2, warm: 0.1 });
  inkLine(ctx, ridge.map(p => [p[0], p[1] - 1.2]), { w: 1.1, color: '#b8d8e2', alpha: 0.34, seed: 8, jitter: 0.4, taper: 0.2 });
  mist(ctx, W, [270, 380], { color: '#48707a', alpha: 0.2, count: 16, seed: 12, rxMin: 160, rxMax: 420, ryMin: 12, ryMax: 32 });
  for (const [x, by, w, h] of [[140, 430, 150, 62], [330, 442, 120, 50], [640, 448, 90, 40], [1290, 448, 96, 42], [1560, 438, 130, 54], [1760, 430, 160, 64]]) silRoof(ctx, x, by, w, h);
}

// ---------- 飞檐翘角瓦屋面 ----------
function eaveRoof(ctx, o) {
  const { cx, yTop, wTop, yBot, wBot, lift, rows = 6, seed = 1 } = o;
  const eaveY = (t) => yBot - lift * Math.pow(Math.abs(t), 3);
  const eavePt = (t) => [cx + wBot * t, eaveY(t)];
  const topPt = (t) => [cx + wTop * t, yTop];
  const path = (c) => { c.moveTo(cx - wTop, yTop); c.lineTo(cx + wTop, yTop); for (let i = 0; i <= 48; i++) { const p = eavePt(1 - 2 * i / 48); c.lineTo(p[0], p[1]); } c.closePath(); };
  wash(ctx, path, { grad: { x0: 0, y0: yTop, x1: 0, y1: yBot, stops: [[0, '#182832', 1], [0.55, '#223843', 1], [1, '#2c4853', 1]] }, alpha: 1, layers: 2, seed, mottle: 0.35 });
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  const N = Math.round(wBot * 2 / 13);
  for (let i = 0; i <= N; i++) {
    const t = -1 + 2 * i / N, a = topPt(t), b = eavePt(t), mx = (a[0] + b[0]) / 2 + t * 10, my = (a[1] + b[1]) / 2 + 4;
    ctx.strokeStyle = 'rgba(8,16,20,0.62)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,184,196,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0] + 1.8, a[1]); ctx.quadraticCurveTo(mx + 1.8, my, b[0] + 1.8, b[1]); ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    const v = r / rows; ctx.strokeStyle = 'rgba(8,16,20,0.3)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i <= 48; i++) { const t = -1 + 2 * i / 48, a = topPt(t), b = eavePt(t), x = a[0] + (b[0] - a[0]) * v, y = a[1] + (b[1] - a[1]) * v; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i <= N; i++) { const p = eavePt(-1 + 2 * i / N); ctx.fillStyle = 'rgba(156,190,202,0.55)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, 6.2832); ctx.fill(); ctx.strokeStyle = 'rgba(8,16,20,0.7)'; ctx.lineWidth = 0.8; ctx.stroke(); }
  ctx.save(); ctx.strokeStyle = '#0d191f'; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i <= 48; i++) { const p = eavePt(1 - 2 * i / 48); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
  ctx.strokeStyle = 'rgba(156,194,206,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath();
  for (let i = 0; i <= 48; i++) { const p = eavePt(1 - 2 * i / 48); i ? ctx.lineTo(p[0], p[1] - 3) : ctx.moveTo(p[0], p[1] - 3); } ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#0f1b21'; ctx.fillRect(cx - wTop - 6, yTop - 10, wTop * 2 + 12, 13);
  ctx.fillStyle = 'rgba(156,194,206,0.4)'; ctx.fillRect(cx - wTop - 6, yTop - 10, wTop * 2 + 12, 2);
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(cx + sd * (wTop + 4), yTop - 7); ctx.scale(sd, 1); ctx.fillStyle = '#0f1b21';
    ctx.beginPath(); ctx.moveTo(-12, 8); ctx.quadraticCurveTo(-14, -16, 2, -26); ctx.quadraticCurveTo(12, -20, 5, -9); ctx.quadraticCurveTo(13, -4, 11, 8); ctx.closePath(); ctx.fill(); ctx.restore();
    const a = topPt(sd), b = eavePt(sd);
    ctx.strokeStyle = '#0d191f'; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1] + 2); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 8, b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = 'rgba(164,200,212,0.45)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(a[0], a[1] - 1); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 3, b[0], b[1] - 3); ctx.stroke();
    ctx.fillStyle = '#0d191f'; ctx.beginPath(); ctx.moveTo(b[0] - sd * 30, b[1] + 4); ctx.quadraticCurveTo(b[0] + sd * 12, b[1] - 2, b[0] + sd * 34, b[1] - 30); ctx.quadraticCurveTo(b[0] + sd * 14, b[1] - 9, b[0] - sd * 4, b[1] + 5); ctx.closePath(); ctx.fill();
  }
}

// ---------- 水岸：驳岸石阶、粉墙黛瓦廊檐、垂柳 ----------
function willow(ctx, x, by, h, seed) {
  const rnd = mulberry32(seed);
  inkLine(ctx, [[x, by], [x + 10, by - h * 0.38], [x - 8, by - h * 0.68], [x + 6, by - h * 0.92]], { w: 17, color: '#17211e', alpha: 1, seed, taper: 0.55, jitter: 0.6 });
  for (let i = 0; i < 54; i++) {
    const sx = x + (rnd() - 0.5) * h * 1.05, sy = by - h * (0.5 + rnd() * 0.44), L = h * (0.3 + rnd() * 0.52), sw = (rnd() - 0.5) * 46;
    inkLine(ctx, [[sx, sy], [sx + sw * 0.4, sy + L * 0.5], [sx + sw, sy + L]], { w: 1.5, color: rnd() < 0.5 ? '#2c4a3a' : '#3f6248', alpha: 0.88, seed: seed + i, taper: 0.8 });
    for (let k = 1; k < 11; k++) {
      const t = k / 11, px = sx + sw * t * t, py = sy + L * t;
      leaf(ctx, px, py, 7 + rnd() * 6, (rnd() - 0.5) * 1.1 + (k % 2 ? 1.15 : -1.15), rnd() < 0.3 ? '#7a9a62' : (rnd() < 0.5 ? '#3f6a4a' : '#4f7d54'), { type: 'bamboo', vein: 0, shade: 0, alpha: 0.92 });
    }
  }
  softBlob(ctx, x, by - h * 0.55, h * 0.6, h * 0.6, '#ffb060', 0.1, 0, 'screen');
}
function bank(ctx, seed) {
  brickField(ctx, (u, v) => [u * 430, 640 + v * 66], 9, 3, { palette: ['#4c5a5e', '#566468', '#434f54', '#5d6a6a'], seed, mortar: '#2a3539', gap: 0.08, speck: 0.5, edgeLight: 0.4 });
  ctx.fillStyle = lin(ctx, 0, 630, 0, 644, [[0, 'rgba(196,220,226,0.6)'], [1, 'rgba(196,220,226,0)']]); ctx.fillRect(0, 630, 430, 14);
  for (let k = 0; k < 4; k++) { const x0 = 352 + k * 19, y0 = 640 + k * 16; ctx.fillStyle = lin(ctx, 0, y0, 0, y0 + 16, [[0, '#839394'], [1, '#48565a']]); ctx.fillRect(x0, y0, 430 - x0, 16); ctx.fillStyle = 'rgba(206,226,230,0.5)'; ctx.fillRect(x0, y0, 430 - x0, 2.2); }
  // 粉墙
  ctx.fillStyle = lin(ctx, 0, 500, 0, 640, [[0, '#dfe2da'], [1, '#a8b2b0']]); ctx.fillRect(0, 500, 336, 140);
  ctx.fillStyle = 'rgba(60,76,80,0.25)'; ctx.fillRect(0, 500, 336, 8);
  // 灯窗
  for (const [xa, xb] of [[52, 162], [192, 302]]) {
    ctx.fillStyle = lin(ctx, 0, 524, 0, 618, [[0, '#ffd890'], [0.6, '#f0a648'], [1, '#b96822']]); ctx.fillRect(xa, 524, xb - xa, 94);
    lattice(ctx, [[xa, 524], [xb, 524], [xb, 618], [xa, 618]], 5, 5, '#4a1e10', 2.2);
    ctx.strokeStyle = '#3a160c'; ctx.lineWidth = 4; ctx.strokeRect(xa, 524, xb - xa, 94);
    softBlob(ctx, (xa + xb) / 2, 570, 110, 90, '#ffb050', 0.18, 0, 'screen');
  }
  // 廊柱与额枋
  for (const x of [36, 176, 316]) { ctx.fillStyle = lin(ctx, x - 8, 0, x + 8, 0, [[0, '#8a3a22'], [0.4, '#6b2a1a'], [1, '#2e110a']]); ctx.fillRect(x - 8, 500, 16, 140); ctx.fillStyle = 'rgba(255,196,128,0.45)'; ctx.fillRect(x - 8, 500, 3, 140); }
  ctx.fillStyle = lin(ctx, 0, 498, 0, 516, [[0, '#5e2314'], [1, '#33120a']]); ctx.fillRect(0, 498, 344, 18);
  ctx.fillStyle = '#d9a64b'; ctx.fillRect(0, 514, 344, 2);
  eaveRoof(ctx, { cx: 150, yTop: 436, wTop: 160, yBot: 500, wBot: 232, lift: 20, rows: 4, seed });
  willow(ctx, 326, 640, 300, seed + 3);
}

// ---------- 灯笼 ----------
function lantern(ctx, x, y, s) {
  LIGHTS.push({ x, y, s, c: '#ffd27a' });
  ctx.strokeStyle = '#2a120a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, 444); ctx.lineTo(x, y - s * 1.5); ctx.stroke();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  let g = ctx.createRadialGradient(x, y, 0, x, y, s * 7);
  g.addColorStop(0, 'rgba(255,170,70,0.2)'); g.addColorStop(0.35, 'rgba(255,150,60,0.06)'); g.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 7, 0, 6.2832); ctx.fill();
  g = ctx.createRadialGradient(x, y, 0, x, y, s * 2.4);
  g.addColorStop(0, 'rgba(255,214,140,0.38)'); g.addColorStop(1, 'rgba(255,170,70,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 2.4, 0, 6.2832); ctx.fill();
  ctx.restore();
  const hw = s * 0.86, hh = s * 1.05;
  ctx.fillStyle = lin(ctx, x, y - hh, x, y + hh, [[0, '#ffeab4'], [0.45, '#ffc264'], [1, '#d8762a']]);
  ctx.beginPath(); ctx.moveTo(x - hw * 0.62, y - hh); ctx.lineTo(x + hw * 0.62, y - hh); ctx.lineTo(x + hw, y - hh * 0.4); ctx.lineTo(x + hw, y + hh * 0.4); ctx.lineTo(x + hw * 0.62, y + hh); ctx.lineTo(x - hw * 0.62, y + hh); ctx.lineTo(x - hw, y + hh * 0.4); ctx.lineTo(x - hw, y - hh * 0.4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a1e10'; ctx.lineWidth = Math.max(1.1, s * 0.075); ctx.lineJoin = 'miter';
  ctx.beginPath(); ctx.moveTo(x - hw * 0.62, y - hh); ctx.lineTo(x - hw, y - hh * 0.4); ctx.lineTo(x - hw, y + hh * 0.4); ctx.lineTo(x - hw * 0.62, y + hh);
  ctx.moveTo(x + hw * 0.62, y - hh); ctx.lineTo(x + hw, y - hh * 0.4); ctx.lineTo(x + hw, y + hh * 0.4); ctx.lineTo(x + hw * 0.62, y + hh);
  ctx.moveTo(x - hw * 0.2, y - hh); ctx.lineTo(x - hw * 0.3, y + hh); ctx.moveTo(x + hw * 0.2, y - hh); ctx.lineTo(x + hw * 0.3, y + hh); ctx.stroke();
  ctx.fillStyle = '#c9962e'; ctx.fillRect(x - hw * 0.68, y - hh - s * 0.16, hw * 1.36, s * 0.2); ctx.fillRect(x - hw * 0.68, y + hh - s * 0.04, hw * 1.36, s * 0.2);
  ctx.fillStyle = '#4a1e10'; ctx.beginPath(); ctx.moveTo(x - hw * 0.82, y - hh - s * 0.16); ctx.quadraticCurveTo(x, y - hh - s * 0.8, x + hw * 0.82, y - hh - s * 0.16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d9382c'; ctx.lineWidth = Math.max(1, s * 0.06);
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(x + i * s * 0.16, y + hh + s * 0.16); ctx.lineTo(x + i * s * 0.2, y + hh + s * 1.15); ctx.stroke(); }
  ctx.fillStyle = '#c9962e'; ctx.beginPath(); ctx.arc(x, y + hh + s * 0.28, s * 0.15, 0, 6.2832); ctx.fill();
}

// ---------- 屏风：工笔青绿山水（空白无字） ----------
function screen(ctx) {
  const x0 = 768, y0 = 398, x1 = 1152, y1 = 606;
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#f3ecd6'], [0.6, '#e6dbc0'], [1, '#cbb996']]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  const ridge = [[x0 - 10, 522], [x0 + 58, 472], [x0 + 108, 442], [x0 + 160, 476], [x0 + 218, 432], [x0 + 270, 404], [x0 + 322, 452], [x1 + 10, 420]];
  gongbiMountain(ctx, ridge, { base: 600, seed: 9, alpha: 0.95, top: '#1f4f72', mid: '#3d7f62', ochre: '#b98a4e', foot: '#dfd3b4', cun: 1, gold: 0.6, line: 0.6, moss: 0.4, warm: 0.5 });
  mist(ctx, 1920, [545, 600], { color: '#f4ecd8', alpha: 0.5, count: 10, seed: 3, x0, x1, rxMin: 60, rxMax: 150, ryMin: 8, ryMax: 20 });
  ctx.restore();
  ctx.strokeStyle = '#4a2014'; ctx.lineWidth = 10; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
  ctx.strokeStyle = '#c9962e'; ctx.lineWidth = 2; ctx.strokeRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
  ctx.strokeStyle = '#4a2014'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo((x0 + x1) / 2, y0); ctx.lineTo((x0 + x1) / 2, y1); ctx.stroke();
}

// ---------- 红木方几与案上清供 ----------
function table(ctx) {
  const x0 = 818, x1 = 1102, yt = 518, yb = 572, fy = 626;
  quad(ctx, [x0 + 14, yt], [x1 - 14, yt], [x1, yb], [x0, yb], lin(ctx, 0, yt, 0, yb, [[0, '#8f3f24'], [0.6, '#6e2a18'], [1, '#4a1a0e']]));
  ctx.fillStyle = 'rgba(255,208,142,0.4)'; ctx.fillRect(x0 + 14, yt, x1 - x0 - 28, 3);
  ctx.fillStyle = lin(ctx, 0, yb, 0, yb + 26, [[0, '#5e2314'], [1, '#33120a']]); ctx.fillRect(x0 + 6, yb, x1 - x0 - 12, 22);
  ctx.strokeStyle = '#d9a64b'; ctx.lineWidth = 1.6; ctx.beginPath();
  for (let x = x0 + 24; x < x1 - 34; x += 34) { ctx.moveTo(x, yb + 16); ctx.quadraticCurveTo(x + 10, yb + 2, x + 20, yb + 14); }
  ctx.stroke();
  for (const x of [x0 + 10, x1 - 22]) { ctx.fillStyle = lin(ctx, x, 0, x + 12, 0, [[0, '#7a321c'], [1, '#2e110a']]); ctx.fillRect(x, yb + 22, 12, fy - yb - 22); ctx.fillStyle = 'rgba(255,196,128,0.4)'; ctx.fillRect(x, yb + 22, 2.4, fy - yb - 22); }
  ctx.fillStyle = '#4a1a0e'; ctx.fillRect(x0 + 22, fy - 26, x1 - x0 - 44, 8);
  // 半展开洒金折扇（工笔荷花）
  ctx.save(); ctx.translate(886, 564); ctx.scale(1, 0.62);
  const a0 = -2.78, a1 = -0.36, R = 66, n = 16;
  ctx.beginPath(); ctx.moveTo(0, 0);
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R); }
  ctx.closePath();
  ctx.fillStyle = lin(ctx, -60, -60, 60, 0, [[0, '#fcf5e0'], [1, '#eadcb8']]); ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,50,0.75)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.strokeStyle = '#6b4426'; ctx.lineWidth = 1.3;
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R); ctx.stroke(); }
  const rnd = mulberry32(8);
  ctx.fillStyle = 'rgba(206,156,62,0.85)';
  for (let i = 0; i < 46; i++) { const a = a0 + rnd() * (a1 - a0), r = 22 + rnd() * 40; ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 0.8 + rnd() * 1.3, 0, 6.2832); ctx.fill(); }
  ctx.save(); ctx.translate(-8, -42);
  ctx.fillStyle = '#4f8468'; ctx.beginPath(); ctx.ellipse(12, 8, 17, 9, 0.3, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#e58fa0';
  for (let k = 0; k < 5; k++) { ctx.save(); ctx.rotate(-0.5 + k * 0.25); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(4.4, -13, 0, -22); ctx.quadraticCurveTo(-4.4, -13, 0, 0); ctx.fill(); ctx.strokeStyle = 'rgba(150,60,80,0.6)'; ctx.lineWidth = 0.8; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  ctx.restore();
  // 湘妃竹曲笛（挂丝穗）
  ctx.save(); ctx.translate(958, 556); ctx.rotate(-0.16);
  ctx.fillStyle = lin(ctx, 0, -3.6, 0, 3.6, [[0, '#dcba76'], [0.5, '#b28c4a'], [1, '#6e5226']]);
  ctx.beginPath(); ctx.roundRect(0, -3.6, 114, 7.2, 3.6); ctx.fill();
  ctx.fillStyle = 'rgba(60,40,16,0.8)'; for (const x of [18, 40, 62, 84, 104]) ctx.fillRect(x, -4.2, 1.8, 8.4);
  ctx.fillStyle = '#2a1a0c'; for (const x of [26, 50, 68, 78, 88, 98]) { ctx.beginPath(); ctx.ellipse(x, 0, 2.2, 1.6, 0, 0, 6.2832); ctx.fill(); }
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(112, 0); ctx.quadraticCurveTo(124, 6, 122, 20); ctx.stroke();
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(122 + i * 1.1, 20); ctx.lineTo(122 + i * 2.2, 38); ctx.stroke(); }
  ctx.fillStyle = '#c9962e'; ctx.beginPath(); ctx.arc(122, 19, 2.6, 0, 6.2832); ctx.fill();
  ctx.restore();
  // 红木檀板
  ctx.save(); ctx.translate(1006, 566); ctx.rotate(0.05);
  for (const [dx, dy] of [[0, 0], [7, -8]]) {
    ctx.fillStyle = lin(ctx, 0, dy - 4, 0, dy + 4, [[0, '#93401f'], [1, '#3d160d']]);
    ctx.beginPath(); ctx.roundRect(dx, dy - 4, 48, 8, 3); ctx.fill();
    ctx.fillStyle = 'rgba(255,208,142,0.45)'; ctx.fillRect(dx + 2, dy - 3.4, 44, 1.6);
  }
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(4, 0); ctx.quadraticCurveTo(8, -11, 13, -8); ctx.stroke();
  ctx.restore();
}

// ---------- 苏式重檐歇山顶水岸古戏台 ----------
function stage(ctx) {
  brickField(ctx, (u, v) => [420 + u * 1080, 640 + v * 66], 22, 3, { palette: ['#4c5a5e', '#566468', '#434f54', '#5d6a6a', '#3d484c'], seed: 31, mortar: '#283236', gap: 0.08, speck: 0.6, edgeLight: 0.45 });
  ctx.fillStyle = lin(ctx, 0, 622, 0, 642, [[0, '#96a6a7'], [0.5, '#6b7b7e'], [1, '#3c484c']]); ctx.fillRect(440, 622, 1040, 20);
  ctx.fillStyle = 'rgba(206,226,230,0.55)'; ctx.fillRect(440, 622, 1040, 2.4);
  // 台内暖光后壁
  ctx.fillStyle = lin(ctx, 0, 392, 0, 626, [[0, '#6e2e16'], [0.5, '#a44c1e'], [1, '#5a2310']]); ctx.fillRect(520, 392, 880, 234);
  softBlob(ctx, 960, 520, 420, 200, '#ffb860', 0.34, 0, 'screen');
  // 隔扇（两侧）
  for (const [xa, xb] of [[536, 716], [1204, 1384]]) {
    ctx.fillStyle = lin(ctx, 0, 444, 0, 626, [[0, '#ffd68e'], [0.6, '#e8993e'], [1, '#9c541c']]); ctx.fillRect(xa, 444, xb - xa, 182);
    lattice(ctx, [[xa, 444], [xb, 444], [xb, 626], [xa, 626]], 6, 7, '#4a1e10', 2.4);
    ctx.strokeStyle = '#3a160c'; ctx.lineWidth = 5; ctx.strokeRect(xa, 444, xb - xa, 182);
    ctx.fillStyle = '#4a1e10'; ctx.fillRect(xa, 600, xb - xa, 26);
    ctx.strokeStyle = '#d9a64b'; ctx.lineWidth = 1.4; ctx.strokeRect(xa + 8, 606, xb - xa - 16, 14);
  }
  screen(ctx);
  // 柱
  for (const x of COLS) {
    ctx.fillStyle = lin(ctx, x - 12, 0, x + 12, 0, [[0, '#93401f'], [0.35, '#6b2a1a'], [1, '#2e110a']]); ctx.fillRect(x - 12, 352, 24, 274);
    ctx.fillStyle = 'rgba(255,200,132,0.5)'; ctx.fillRect(x - 12, 352, 3, 274);
    ctx.fillStyle = '#8a999a'; ctx.fillRect(x - 18, 612, 36, 14); ctx.fillStyle = 'rgba(206,226,230,0.5)'; ctx.fillRect(x - 18, 612, 36, 2);
  }
  // 额枋金漆
  ctx.fillStyle = lin(ctx, 0, 352, 0, 392, [[0, '#742c1b'], [1, '#3d160d']]); ctx.fillRect(508, 352, 904, 40);
  ctx.strokeStyle = '#d9a64b'; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 522; x < 1392; x += 26) { ctx.moveTo(x, 372); ctx.arc(x + 8, 372, 6, Math.PI, 0); ctx.moveTo(x + 20, 372); ctx.arc(x + 16, 372, 4, 0, Math.PI); }
  ctx.stroke();
  ctx.fillStyle = '#e0b04e'; ctx.fillRect(508, 355, 904, 2.2); ctx.fillRect(508, 388, 904, 2.2);
  // 挂落
  ctx.fillStyle = 'rgba(38,15,8,0.6)'; ctx.fillRect(532, 392, 856, 52);
  ctx.strokeStyle = '#e0b04e'; ctx.lineWidth = 2.4; ctx.beginPath();
  for (let x = 536; x < 1378; x += 30) { ctx.moveTo(x, 432); ctx.quadraticCurveTo(x + 8, 402, x + 15, 412); ctx.quadraticCurveTo(x + 22, 402, x + 30, 432); }
  ctx.stroke();
  ctx.strokeStyle = '#b9832e'; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let x = 536; x < 1380; x += 15) { ctx.moveTo(x, 439); ctx.lineTo(x + 9, 439); }
  ctx.stroke();
  line(ctx, [532, 444], [1388, 444], '#e0b04e', 2.4);
  // 雀替
  for (const x of COLS) for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(x + sd * 12, 392); ctx.scale(sd, 1);
    ctx.fillStyle = '#5a2114'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(60, 0); ctx.quadraticCurveTo(42, 28, 0, 54); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#e0b04e'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(6, 6); ctx.quadraticCurveTo(32, 12, 12, 42); ctx.moveTo(20, 13); ctx.arc(26, 15, 5, 0, 6.2832); ctx.stroke();
    ctx.restore();
  }
  // 下檐
  eaveRoof(ctx, { cx: CX, yTop: 258, wTop: 362, yBot: 352, wBot: 584, lift: 58, rows: 6, seed: 3 });
  // 上层木构（亮窗）
  ctx.fillStyle = lin(ctx, 0, 196, 0, 258, [[0, '#5e2314'], [1, '#3a150c']]); ctx.fillRect(610, 196, 700, 62);
  for (let i = 0; i < 7; i++) {
    const xa = 622 + i * 97, xb = xa + 82;
    ctx.fillStyle = lin(ctx, 0, 204, 0, 248, [[0, '#ffd88e'], [1, '#d98a34']]); ctx.fillRect(xa, 204, xb - xa, 44);
    lattice(ctx, [[xa, 204], [xb, 204], [xb, 248], [xa, 248]], 4, 3, '#4a1e10', 1.8);
    ctx.strokeStyle = '#3a160c'; ctx.lineWidth = 3; ctx.strokeRect(xa, 204, xb - xa, 44);
  }
  ctx.fillStyle = '#e0b04e'; ctx.fillRect(610, 198, 700, 2.2);
  softBlob(ctx, CX, 226, 420, 90, '#ffb860', 0.22, 0, 'screen');
  // 上檐
  eaveRoof(ctx, { cx: CX, yTop: 112, wTop: 252, yBot: 196, wBot: 474, lift: 50, rows: 5, seed: 7 });
  // 宝顶
  ctx.fillStyle = '#0f1b21'; ctx.beginPath(); ctx.moveTo(CX - 12, 104); ctx.quadraticCurveTo(CX, 62, CX + 12, 104); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9962e'; ctx.beginPath(); ctx.arc(CX, 86, 5, 0, 6.2832); ctx.fill();
  ctx.fillStyle = 'rgba(160,200,212,0.5)'; ctx.beginPath(); ctx.arc(CX - 1.5, 84.5, 1.6, 0, 6.2832); ctx.fill();
  // 宫灯
  for (const x of [575, 690, 1230, 1345]) lantern(ctx, x, 490, 24);
  // 方几
  table(ctx);
  softBlob(ctx, 960, 546, 210, 120, '#ffc070', 0.3, 0, 'screen');
}

// ---------- 水面：波纹倒影（设备像素 1.5x 换算无错位） ----------
function water(ctx, S, k = 1) {
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const img = ctx.getImageData(0, 0, cw, ch), d = img.data, src = S.getContext('2d').getImageData(0, 0, cw, ch).data;
  const n1 = makeNoise(77), y0 = Math.floor(WY * k) + 1;
  for (let py = y0; py < ch; py++) {
    const y = py / k, dep = y - WY, amp = 1.6 + dep * 0.035, wt = Math.min(1, dep / 380);
    const br = 16 - 8 * wt, bgc = 38 - 17 * wt, bb = 50 - 20 * wt;
    for (let px = 0; px < cw; px++) {
      const x = px / k;
      const ph = n1.v(x * 0.011, y * 0.05) * 6.2832;
      const dx = amp * (Math.sin(y * 0.47 + ph) * 0.62 + Math.sin(y * 1.21 + x * 0.045) * 0.38);
      let ys = (WY - (y - WY) * 0.9) + amp * 0.3 * Math.sin(x * 0.06 + y * 0.31);
      ys = ys < 0 ? 0 : ys > H - 1 ? H - 1 : ys;
      const band = Math.pow(0.5 + 0.5 * Math.sin(y * 0.62 + ph * 1.7 + Math.sin(x * 0.03) * 2), 1.5);
      let r = 0, g = 0, b = 0, mx = 0;
      for (let t = -1; t <= 1; t++) {
        let xx = (x + dx + t * amp * 0.55) * k; xx = xx < 0 ? 0 : xx > cw - 1 ? cw - 1 : xx;
        const q = ((ys * k | 0) * cw + (xx | 0)) * 4, R = src[q], G = src[q + 1], Bl = src[q + 2], l = R * 0.3 + G * 0.59 + Bl * 0.11;
        r += R; g += G; b += Bl; if (l > mx) mx = l;
      }
      const boost = mx > 110 ? 1 + Math.min(0.55, (mx - 110) / 220) : 1;
      const m = (0.26 + 0.6 * band) * boost, wq = 0.7 - 0.28 * band, o = (py * cw + px) * 4;
      d[o] = br * wq + r * m / 3; d[o + 1] = bgc * wq + g * m / 3; d[o + 2] = bb * wq + b * m / 3; d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  // 灯火碎金
  const rnd = mulberry32(99);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const L of LIGHTS) {
    const yr = WY + (WY - L.y) / 0.9;
    const n = Math.round(14 + L.s * 0.9), sp = 60 + L.s * 5;
    for (let i = 0; i < n; i++) {
      const yy = yr + (rnd() - 0.4) * sp + rnd() * 70, xx = L.x + (rnd() - 0.5) * (L.s * 3.4 + 18) + (rnd() - 0.5) * 34;
      if (yy < WY + 2 || yy > H) continue;
      const len = (3 + rnd() * rnd() * 26) * (0.6 + (yy - WY) / 380), a = (0.16 + rnd() * 0.5) * Math.max(0, 1 - Math.abs(yy - yr) / (sp * 1.5));
      ctx.strokeStyle = 'rgba(255,206,130,' + a + ')'; ctx.lineWidth = 0.8 + rnd() * 1.7 * (0.6 + (yy - WY) / 480);
      ctx.beginPath(); ctx.moveTo(xx - len, yy); ctx.lineTo(xx + len, yy); ctx.stroke();
    }
  }
  for (let i = 0; i < 1100; i++) {
    const t = Math.pow(rnd(), 0.7), yy = WY + 6 + t * (H - WY - 8), xx = rnd() * W;
    const len = (4 + rnd() * 28) * (0.5 + t * 1.6);
    ctx.strokeStyle = rnd() < 0.38 ? 'rgba(255,214,150,' + (0.05 + rnd() * 0.13) + ')' : 'rgba(150,205,214,' + (0.04 + rnd() * 0.1) + ')';
    ctx.lineWidth = 0.6 + t * 1.5; ctx.beginPath(); ctx.moveTo(xx - len, yy); ctx.lineTo(xx + len, yy); ctx.stroke();
  }
  ctx.restore();
  // 雨滴涟漪（淡金边缘光）
  ctx.save();
  for (let i = 0; i < 30; i++) {
    const t = Math.pow(rnd(), 0.8), y = WY + 14 + t * (H - WY - 20), x = 50 + rnd() * (W - 100);
    const rx = (15 + rnd() * 32) * (0.5 + t * 1.3), ry = rx * 0.3;
    for (let k = 0; k < 3; k++) {
      const f = 1 - k * 0.32;
      ctx.strokeStyle = k === 0 ? 'rgba(255,214,150,' + (0.36 - k * 0.09) + ')' : 'rgba(170,214,224,' + (0.24 - k * 0.06) + ')';
      ctx.lineWidth = 1 + t * 1.2; ctx.beginPath(); ctx.ellipse(x, y, rx * f, ry * f, 0, 0, 6.2832); ctx.stroke();
    }
  }
  ctx.restore();
}

export default {
  async draw(ctx) {
    const k = ctx.canvas.width / W;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k); const s = S.getContext('2d'); s.scale(k, k);
    sky(s); distant(s);
    bank(s, 21);
    s.save(); s.translate(W, 0); s.scale(-1, 1); bank(s, 24); s.restore();
    stage(s);
    rain(s, W, H, { count: 520, angle: 0.16, len: [26, 80], alpha: 0.2, color: '#d8e8ec', seed: 7, width: 1 });
    ctx.drawImage(S, 0, 0, W, H);
    water(ctx, S, k);
    rain(ctx, W, H, { count: 320, angle: 0.16, len: [30, 92], alpha: 0.16, color: '#e6f0f2', seed: 9, width: 1 });
    grainOverlay(ctx, W, H, { seed: 12, strength: 0.14 });
    bottomShade(ctx, W, H, { start: 0.78, strength: 0.26, color: '#0a1418' });
  }
};
