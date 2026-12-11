// 江左补卷录 · 梁溪紫泥 —— 惠山祠堂巷与泥人作坊（晨雾暖案）空镜见人：无人物、无文字、无印章
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, foliage, tree, gongbiMountain, tileRoof, brickField, mottlePattern } from '../lib/gongbi.js';

const W = 1920, H = 1080, TY = 456;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, a, b, c, d, fill) => { poly(ctx, [a, b, c, d]); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const line = (ctx, a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };

// ---------- 室内粉墙与晾坯木架 ----------
function wall(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, TY, [[0, '#efe5d0'], [0.6, '#e7dac0'], [1, '#d3c3a4']]);
  ctx.fillRect(0, 0, W, TY + 4);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.22;
  ctx.fillStyle = mottlePattern(ctx, 3, 1.3, 128, 130); ctx.fillRect(0, 0, W, TY); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, 0, 0, 40, [[0, '#2f1810'], [1, '#55301e']]); ctx.fillRect(0, 0, W, 36);
  ctx.fillStyle = 'rgba(226,170,112,0.35)'; ctx.fillRect(0, 34, W, 2);
  ctx.fillStyle = lin(ctx, 0, TY - 66, 0, TY, [[0, '#5b3220'], [1, '#3a1d13']]); ctx.fillRect(0, TY - 60, W, 60);
  ctx.fillStyle = 'rgba(226,170,112,0.3)'; ctx.fillRect(0, TY - 60, W, 2);
}
function shelf(ctx) {
  const x0 = 86, x1 = 566;
  for (const y of [168, 300]) {
    ctx.fillStyle = 'rgba(40,22,12,0.22)'; ctx.fillRect(x0 + 6, y + 8, x1 - x0, 10);
    ctx.fillStyle = lin(ctx, 0, y, 0, y + 14, [[0, '#7a4526'], [1, '#43200f']]); ctx.fillRect(x0, y, x1 - x0, 14);
    ctx.fillStyle = 'rgba(232,176,120,0.5)'; ctx.fillRect(x0, y, x1 - x0, 2);
  }
  for (const x of [x0 + 6, x1 - 16]) { ctx.fillStyle = lin(ctx, x, 0, x + 10, 0, [[0, '#6b3a22'], [1, '#3d1d10']]); ctx.fillRect(x, 96, 10, 320); }
  const rnd = mulberry32(5);
  for (let i = 0; i < 5; i++) doll(ctx, 140 + i * 88, 168, 30 + rnd() * 6, { clay: ['#9a9488', '#77726a'] });
  for (let i = 0; i < 5; i++) doll(ctx, 150 + i * 86, 300, 34 + rnd() * 8, { clay: i % 2 ? ['#a39c8e', '#7c766c'] : ['#8f8a80', '#6b665e'] });
}

// ---------- 泥人（圆润陶塑器物感，无五官） ----------
function doll(ctx, x, y, s, o = {}) {
  const { clay = ['#9a9488', '#6f6a62'], paint = 0 } = o;
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,9,4,0.4)';
  ctx.beginPath(); ctx.ellipse(x + s * 0.16, y + s * 0.03, s * 0.74, s * 0.15, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  const body = (c) => { c.moveTo(x - s * 0.56, y); c.bezierCurveTo(x - s * 0.8, y - s * 0.62, x - s * 0.34, y - s * 1.04, x, y - s * 1.04); c.bezierCurveTo(x + s * 0.34, y - s * 1.04, x + s * 0.8, y - s * 0.62, x + s * 0.56, y); c.closePath(); };
  ctx.fillStyle = lin(ctx, x - s * 0.6, y - s, x + s * 0.6, y, [[0, clay[0]], [1, clay[1]]]);
  ctx.beginPath(); body(ctx); ctx.fill();
  ctx.save(); ctx.beginPath(); body(ctx); ctx.clip();
  if (paint) {
    ctx.fillStyle = '#4a7a86'; ctx.beginPath(); ctx.moveTo(x - s, y - s * 0.7); ctx.quadraticCurveTo(x - s * 0.3, y - s * 0.58, x + s * 0.05, y - s * 0.72);
    ctx.quadraticCurveTo(x + s * 0.5, y - s * 0.6, x + s, y - s * 0.68); ctx.lineTo(x + s, y + s * 0.1); ctx.lineTo(x - s, y + s * 0.1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b5432e'; ctx.fillRect(x - s, y - s * 0.46, s * 2, s * 0.1);
    ctx.strokeStyle = '#e6c15a'; ctx.lineWidth = Math.max(1, s * 0.028);
    ctx.beginPath(); ctx.moveTo(x - s, y - s * 0.36); ctx.lineTo(x + s, y - s * 0.36); ctx.moveTo(x - s * 0.2, y - s * 0.36); ctx.quadraticCurveTo(x - s * 0.1, y - s * 0.1, x - s * 0.24, y); ctx.stroke();
    ctx.fillStyle = '#d9a64b'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x - s * 0.3 + i * s * 0.16, y - s * 0.2, s * 0.035, 0, 6.2832); ctx.fill(); }
  }
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = lin(ctx, x - s * 0.5, 0, x + s * 0.75, 0, [[0, 'rgba(255,255,255,1)'], [0.5, 'rgba(236,226,212,1)'], [1, 'rgba(150,128,108,1)']]);
  ctx.fillRect(x - s, y - s * 1.2, s * 2, s * 1.3); ctx.restore();
  ctx.strokeStyle = 'rgba(38,28,22,0.55)'; ctx.lineWidth = Math.max(0.8, s * 0.02); ctx.beginPath(); body(ctx); ctx.stroke();
  const hy = y - s * 1.3, hr = s * 0.36;
  ctx.fillStyle = lin(ctx, x - hr, hy - hr, x + hr, hy + hr, [[0, clay[0]], [1, clay[1]]]);
  ctx.beginPath(); ctx.arc(x, hy, hr, 0, 6.2832); ctx.fill(); ctx.stroke();
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(x + sd * hr * 0.62, hy - hr * 0.82, hr * 0.34, 0, 6.2832); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,250,238,0.35)'; ctx.beginPath(); ctx.ellipse(x - hr * 0.35, hy - hr * 0.35, hr * 0.3, hr * 0.18, -0.5, 0, 6.2832); ctx.fill();
}

// ---------- 窗外：晨雾惠山古镇 ----------
function matou(ctx, x, y, w, h, dir) {
  for (let i = 0; i < 3; i++) {
    const cw = w * (1 - i * 0.2), cx = dir > 0 ? x : x + w - cw, cy = y - i * h * 0.32;
    ctx.fillStyle = lin(ctx, 0, cy - h * 0.34, 0, cy, [[0, '#f3efe4'], [1, '#dcdad0']]); ctx.fillRect(cx, cy - h * 0.34, cw, h * 0.36);
    ctx.fillStyle = '#39444b'; ctx.fillRect(cx - 4, cy - h * 0.34 - 6, cw + 8, 7);
    const ex = dir > 0 ? cx - 4 : cx + cw + 4;
    ctx.fillStyle = '#2c353b'; ctx.beginPath(); ctx.moveTo(ex, cy - h * 0.34 - 6); ctx.lineTo(ex + dir * 12, cy - h * 0.34 - 16); ctx.lineTo(ex + dir * 4, cy - h * 0.34 + 2); ctx.closePath(); ctx.fill();
  }
}
function outside(ctx, x0, y0, x1, y1) {
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#c4d9da'], [0.45, '#dbe5dc'], [1, '#eae3d0']]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  const ridge = [[x0 - 20, 236], [700, 196], [820, 150], [930, 186], [1050, 132], [1170, 172], [1300, 146], [1450, 190], [1590, 162], [1710, 198], [x1 + 20, 214]];
  gongbiMountain(ctx, ridge, { base: 300, seed: 5, alpha: 0.88, top: '#2f6a86', mid: '#5d9a84', ochre: '#b5b89c', foot: '#e4dcc8', cun: 0.8, gold: 0.3, line: 0.45, moss: 0.3, warm: 0.3 });
  mist(ctx, W, [236, 316], { color: '#f3f0e6', alpha: 0.55, count: 16, seed: 4, x0, x1, rxMin: 120, rxMax: 340, ryMin: 10, ryMax: 30 });
  // 远排粉墙黛瓦
  for (const [x, w, yt] of [[660, 230, 262], [900, 200, 274], [1110, 250, 268], [1370, 220, 258]]) {
    ctx.fillStyle = lin(ctx, 0, yt, 0, yt + 90, [[0, '#e2e6de'], [1, '#c5cdc8']]); ctx.fillRect(x, yt, w, 96);
    tileRoof(ctx, [[x - 6, yt - 26], [x + w + 6, yt - 26], [x + w + 12, yt + 2], [x - 12, yt + 2]], { rows: 4, seed: x | 0, color: '#56646c', light: '#a6b2b6', alpha: 0.85 });
  }
  mist(ctx, W, [300, 352], { color: '#f1eee2', alpha: 0.5, count: 10, seed: 9, x0, x1, rxMin: 120, rxMax: 300, ryMin: 8, ryMax: 22 });
  // 石板街（透视）
  brickField(ctx, (u, v) => [1070 + (u - 0.5) * (170 + v * 560), 344 + v * 100], 7, 9, { palette: ['#8a9090', '#7c8384', '#939690', '#737a7c', '#8c8a7e'], seed: 21, mortar: '#b3ad9c', gap: 0.06, speck: 0.5, edgeLight: 0.3 });
  // 近排左屋
  ctx.fillStyle = lin(ctx, 0, 262, 0, 440, [[0, '#f4f1e8'], [1, '#d9d8cc']]); ctx.fillRect(x0 - 10, 262, 1010 - x0, 190);
  ctx.fillStyle = 'rgba(90,104,106,0.22)'; ctx.fillRect(x0 - 10, 262, 1010 - x0, 9);
  tileRoof(ctx, [[x0 - 20, 226], [1000, 226], [1014, 266], [x0 - 26, 266]], { rows: 6, seed: 31, color: '#46525a', light: '#9aa6ac' });
  matou(ctx, 930, 366, 92, 130, 1);
  for (const [xa, ya] of [[720, 316], [842, 316]]) {
    ctx.fillStyle = '#4a2a1c'; ctx.fillRect(xa, ya, 66, 92); ctx.fillStyle = lin(ctx, 0, ya, 0, ya + 92, [[0, '#3a2a22'], [1, '#5a4034']]); ctx.fillRect(xa + 5, ya + 5, 56, 82);
    ctx.strokeStyle = 'rgba(30,18,12,0.6)'; ctx.lineWidth = 1.2; ctx.strokeRect(xa + 5, ya + 5, 56, 82); ctx.beginPath(); ctx.moveTo(xa + 33, ya + 5); ctx.lineTo(xa + 33, ya + 87); ctx.stroke();
  }
  // 近排右屋
  ctx.fillStyle = lin(ctx, 0, 246, 0, 440, [[0, '#f5f2ea'], [1, '#dad9ce']]); ctx.fillRect(1150, 246, x1 - 1150, 200);
  ctx.fillStyle = 'rgba(90,104,106,0.22)'; ctx.fillRect(1150, 246, x1 - 1150, 9);
  tileRoof(ctx, [[1160, 208], [x1 + 20, 208], [x1 + 26, 250], [1146, 250]], { rows: 6, seed: 37, color: '#46525a', light: '#9aa6ac' });
  matou(ctx, 1140, 352, 100, 140, -1);
  for (const xa of [1300, 1470, 1640]) {
    ctx.fillStyle = '#4a2a1c'; ctx.fillRect(xa, 300, 96, 70); ctx.fillStyle = lin(ctx, 0, 300, 0, 370, [[0, '#cdd8d4'], [1, '#a9b9b6']]); ctx.fillRect(xa + 5, 305, 86, 60);
    ctx.strokeStyle = '#4a2a1c'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 1; i < 4; i++) { ctx.moveTo(xa + 5 + i * 21.5, 305); ctx.lineTo(xa + 5 + i * 21.5, 365); }
    ctx.moveTo(xa + 5, 335); ctx.lineTo(xa + 91, 335); ctx.stroke();
  }
  // 深秋古银杏
  tree(ctx, [[1566, 446], [1540, 380], [1500, 310], [1452, 250], [1380, 210]], 26, 9, { color: '#4a3a2c', bark: '#231a14', seed: 11, barkN: 46, light: '#c9a878' });
  tree(ctx, [[1500, 310], [1420, 300], [1330, 286], [1250, 262]], 13, 4, { color: '#4a3a2c', bark: '#231a14', seed: 12, barkN: 30 });
  tree(ctx, [[1452, 250], [1470, 196], [1440, 150]], 9, 3, { color: '#4a3a2c', bark: '#231a14', seed: 13, barkN: 20 });
  const pal = ['#8a5a1c', '#c28a28', '#e0b448', '#f0d67c'];
  foliage(ctx, 1300, 196, 250, 88, { count: 300, palette: pal, size: [9, 19], seed: 21, type: 'ginkgo', vein: 0.2, bias: 0.6 });
  foliage(ctx, 1470, 128, 190, 74, { count: 220, palette: pal, size: [9, 18], seed: 22, type: 'ginkgo', vein: 0.2, bias: 0.6 });
  foliage(ctx, 1150, 250, 150, 56, { count: 150, palette: pal, size: [8, 16], seed: 23, type: 'ginkgo', vein: 0.2, bias: 0.6 });
  const rnd = mulberry32(77);
  for (let i = 0; i < 46; i++) { const x = 1010 + rnd() * 620, y = 356 + rnd() * 78; ctx.fillStyle = pal[1 + (i % 3)]; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.ellipse(x, y, 3.4, 2, rnd() * 3, 0, 6.2832); ctx.fill(); }
  ctx.globalAlpha = 1;
  mist(ctx, W, [346, 440], { color: '#f4f1e6', alpha: 0.42, count: 14, seed: 15, x0, x1, rxMin: 120, rxMax: 330, ryMin: 10, ryMax: 30 });
  softBlob(ctx, 1180, 110, 520, 180, '#fff6e0', 0.3, 0, 'screen');
  ctx.restore();
}
function latticePanel(ctx, x0, y0, x1, y1, nx, ny) {
  const cw = (x1 - x0) / nx, ch = (y1 - y0) / ny;
  const bars = (c) => {
    c.beginPath();
    for (let i = 1; i < nx; i++) { const x = x0 + cw * i; c.moveTo(x, y0); c.lineTo(x, y1); }
    for (let j = 1; j < ny; j++) { const y = y0 + ch * j; c.moveTo(x0, y); c.lineTo(x1, y); }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const cx = x0 + cw * (i + 0.5), cy = y0 + ch * (j + 0.5);
      c.rect(cx - cw * 0.28, cy - ch * 0.28, cw * 0.56, ch * 0.56);
      c.moveTo(cx, cy - ch * 0.28); c.lineTo(cx, y0 + ch * j); c.moveTo(cx, cy + ch * 0.28); c.lineTo(cx, y0 + ch * (j + 1));
      c.moveTo(cx - cw * 0.28, cy); c.lineTo(x0 + cw * i, cy); c.moveTo(cx + cw * 0.28, cy); c.lineTo(x0 + cw * (i + 1), cy);
    }
  };
  ctx.save(); ctx.translate(2, 2.4); ctx.strokeStyle = 'rgba(20,10,6,0.5)'; ctx.lineWidth = 5; bars(ctx); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#4c2619'; ctx.lineWidth = 5; bars(ctx); ctx.stroke();
  ctx.save(); ctx.translate(-1.4, -1.4); ctx.strokeStyle = 'rgba(196,124,78,0.55)'; ctx.lineWidth = 1.3; bars(ctx); ctx.stroke(); ctx.restore();
}
function windowFrame(ctx) {
  const x0 = 640, y0 = 56, x1 = 1820, y1 = 440, fw = 20;
  latticePanel(ctx, x0 + fw, y0 + fw, x0 + 236, y1 - fw, 3, 4);
  latticePanel(ctx, x1 - 236, y0 + fw, x1 - fw, y1 - fw, 3, 4);
  ctx.fillStyle = lin(ctx, x0, y0, x1, y1, [[0, '#5e2e1e'], [0.5, '#4a2317'], [1, '#3b1a11']]);
  ctx.fillRect(x0, y0, x1 - x0, fw); ctx.fillRect(x0, y1 - fw, x1 - x0, fw); ctx.fillRect(x0, y0, fw, y1 - y0); ctx.fillRect(x1 - fw, y0, fw, y1 - y0);
  ctx.fillRect(x0 + 236, y0, 12, y1 - y0); ctx.fillRect(x1 - 248, y0, 12, y1 - y0);
  ctx.strokeStyle = 'rgba(214,146,96,0.6)'; ctx.lineWidth = 1.4; ctx.strokeRect(x0 + 1, y0 + 1, x1 - x0 - 2, y1 - y0 - 2);
  ctx.strokeStyle = 'rgba(18,8,5,0.7)'; ctx.lineWidth = 1.6; ctx.strokeRect(x0 + fw, y0 + fw, x1 - x0 - fw * 2, y1 - y0 - fw * 2);
  ctx.fillStyle = lin(ctx, 0, y1, 0, y1 + 18, [[0, '#6b3624'], [1, '#3d1b12']]); ctx.fillRect(x0 - 16, y1, x1 - x0 + 32, 16);
  ctx.fillStyle = 'rgba(226,168,120,0.5)'; ctx.fillRect(x0 - 16, y1, x1 - x0 + 32, 2);
}

// ---------- 深栗木宽案 ----------
function table(ctx) {
  ctx.fillStyle = lin(ctx, 0, TY, 0, H, [[0, '#4f2c1c'], [0.25, '#5e3421'], [0.7, '#4c291a'], [1, '#351a11']]);
  ctx.fillRect(0, TY, W, H - TY);
  const rnd = mulberry32(41), n = makeNoise(9);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 170; i++) {
    const y = TY + 6 + Math.pow(rnd(), 0.8) * (H - TY - 8), dark = rnd() < 0.62;
    ctx.strokeStyle = dark ? 'rgba(20,8,4,' + (0.1 + rnd() * 0.22) + ')' : 'rgba(206,136,90,' + (0.05 + rnd() * 0.12) + ')';
    ctx.lineWidth = 0.7 + rnd() * 1.8;
    ctx.beginPath(); let x = -40; ctx.moveTo(x, y);
    while (x < W + 40) { const nx2 = x + 120 + rnd() * 160; ctx.quadraticCurveTo(x + 60, y + (n.v(x * 0.004, i) - 0.5) * 16, nx2, y + (n.v(nx2 * 0.004, i) - 0.5) * 16); x = nx2; }
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, TY, 0, TY + 12, [[0, 'rgba(240,190,140,0.55)'], [1, 'rgba(240,190,140,0)']]);
  ctx.fillRect(0, TY, W, 12);
  softBlob(ctx, 1230, 520, 820, 240, '#dcebe8', 0.2, 0, 'screen');
}

// ---------- 惠山黑泥块（湿润青灰光泽） ----------
function clayBlock(ctx, x, y, w, h, seed) {
  const rnd = mulberry32(seed), n = 9, pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * 6.2832, r = 0.8 + rnd() * 0.28; pts.push([x + Math.cos(a) * w * 0.5 * r, y + Math.sin(a) * h * 0.5 * r]); }
  const path = (c) => { const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; const p0 = m(pts[n - 1], pts[0]); c.moveTo(p0[0], p0[1]); for (let i = 0; i < n; i++) { const q = m(pts[i], pts[(i + 1) % n]); c.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); } c.closePath(); };
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(16,7,3,0.5)';
  ctx.beginPath(); ctx.ellipse(x + 12, y + h * 0.34, w * 0.56, h * 0.3, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, x - w * 0.4, y - h * 0.5, x + w * 0.4, y + h * 0.5, [[0, '#5b6466'], [0.35, '#353b3d'], [1, '#1c1f21']]);
  ctx.beginPath(); path(ctx); ctx.fill();
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  softBlob(ctx, x - w * 0.16, y - h * 0.22, w * 0.3, h * 0.16, '#aebcbd', 0.55, -0.2);
  softBlob(ctx, x + w * 0.2, y - h * 0.05, w * 0.14, h * 0.08, '#8fa0a2', 0.35, 0.2);
  ctx.strokeStyle = 'rgba(14,16,18,0.5)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 7; i++) { const yy = y - h * 0.3 + rnd() * h * 0.6, xx = x - w * 0.4 + rnd() * w * 0.5; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 20, yy + 6, xx + 40 + rnd() * 30, yy + 2); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(12,12,12,0.7)'; ctx.lineWidth = 1.6; ctx.beginPath(); path(ctx); ctx.stroke();
}
// ---------- 竹塑形刀 / 竹篦 ----------
function bambooTool(ctx, x, y, ang, len, w, o = {}) {
  const { head = 0, tip = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(16,7,3,0.4)'; ctx.fillRect(4, 5, len, w + 2); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, -w / 2, 0, w / 2, [[0, '#e2c48a'], [0.5, '#c39a5c'], [1, '#8a6a38']]);
  ctx.beginPath(); ctx.roundRect(0, -w / 2, len, w, w * 0.4); ctx.fill();
  ctx.strokeStyle = 'rgba(70,48,22,0.6)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = 'rgba(96,70,34,0.6)'; ctx.beginPath();
  for (const t of [0.28, 0.62]) { ctx.moveTo(len * t, -w / 2); ctx.lineTo(len * t, w / 2); }
  ctx.stroke();
  if (head) { ctx.fillStyle = lin(ctx, 0, -w * 0.6, 0, w * 0.6, [[0, '#d8b87c'], [1, '#93713c']]); ctx.beginPath(); ctx.roundRect(len - 4, -w * 0.62, head, w * 1.24, 3); ctx.fill(); ctx.stroke(); }
  if (tip) { ctx.fillStyle = '#6f8084'; ctx.beginPath(); ctx.moveTo(len, -w / 2); ctx.lineTo(len + tip, 0); ctx.lineTo(len, w / 2); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,244,214,0.5)'; ctx.fillRect(4, -w / 2 + 1.2, len - 8, 1.4);
  ctx.restore();
}
// ---------- 矿彩颜料碟 ----------
function dish(ctx, x, y, r, color, seed) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(16,7,3,0.42)';
  ctx.beginPath(); ctx.ellipse(x + 6, y + 9, r * 1.05, r * 0.7, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, x - r, y - r * 0.7, x + r, y + r * 0.7, [[0, '#f7f5ee'], [0.6, '#e4e2d8'], [1, '#b4b6ae']]);
  ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.66, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(40,50,60,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = lin(ctx, x - r * 0.6, y - r * 0.4, x + r * 0.6, y + r * 0.4, [[0, color[0]], [1, color[1]]]);
  ctx.beginPath(); ctx.ellipse(x, y, r * 0.74, r * 0.47, 0, 0, 6.2832); ctx.fill();
  const rnd = mulberry32(seed);
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, r * 0.74, r * 0.47, 0, 0, 6.2832); ctx.clip();
  for (let i = 0; i < 26; i++) { ctx.globalAlpha = 0.2 + rnd() * 0.3; ctx.fillStyle = rnd() < 0.5 ? color[1] : color[0]; ctx.beginPath(); ctx.arc(x + (rnd() - 0.5) * r * 1.3, y + (rnd() - 0.5) * r * 0.8, 1 + rnd() * 3, 0, 6.2832); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.ellipse(x - r * 0.26, y - r * 0.16, r * 0.22, r * 0.1, -0.3, 0, 6.2832); ctx.fill();
}
// ---------- 洗笔水盂 ----------
function waterBowl(ctx, x, y, r) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(16,7,3,0.45)';
  ctx.beginPath(); ctx.ellipse(x + 9, y + 14, r * 1.1, r * 0.72, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  const body = (c) => { c.moveTo(x - r, y - r * 0.2); c.bezierCurveTo(x - r * 0.98, y + r * 0.62, x - r * 0.4, y + r * 0.7, x, y + r * 0.7); c.bezierCurveTo(x + r * 0.4, y + r * 0.7, x + r * 0.98, y + r * 0.62, x + r, y - r * 0.2); c.closePath(); };
  ctx.fillStyle = lin(ctx, x - r, 0, x + r, 0, [[0, '#eef2ea'], [0.5, '#cfdcd4'], [1, '#8fa8a2']]); ctx.beginPath(); body(ctx); ctx.fill();
  ctx.strokeStyle = 'rgba(30,50,50,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = lin(ctx, x - r, y - r * 0.7, x + r, y + r * 0.2, [[0, '#f8faf4'], [1, '#d5e0d8']]); ctx.beginPath(); ctx.ellipse(x, y - r * 0.2, r, r * 0.36, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.fillStyle = lin(ctx, x - r * 0.8, y - r * 0.5, x + r * 0.8, y + r * 0.1, [[0, '#9fb7b8'], [1, '#5f7c80']]); ctx.beginPath(); ctx.ellipse(x, y - r * 0.16, r * 0.84, r * 0.28, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(240,250,250,0.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x - r * 0.2, y - r * 0.2, r * 0.4, r * 0.11, 0, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = '#3f6f86'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y - r * 0.2, r * 0.93, r * 0.32, 0, 0.15, 2.99); ctx.stroke();
}
// ---------- 瓷笔山与细毫画笔 ----------
function brushRest(ctx, x, y) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(16,7,3,0.42)';
  ctx.beginPath(); ctx.ellipse(x + 8, y + 12, 78, 16, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  const path = (c) => { c.moveTo(x - 70, y); c.lineTo(x - 62, y - 24); c.quadraticCurveTo(x - 52, y - 44, x - 42, y - 22); c.quadraticCurveTo(x - 30, y - 62, x - 14, y - 58); c.quadraticCurveTo(x - 2, y - 50, x + 6, y - 26); c.quadraticCurveTo(x + 22, y - 50, x + 36, y - 40); c.quadraticCurveTo(x + 48, y - 28, x + 52, y - 16); c.quadraticCurveTo(x + 62, y - 26, x + 70, y); c.closePath(); };
  ctx.fillStyle = lin(ctx, x - 70, y - 60, x + 70, y, [[0, '#f6f7f2'], [0.5, '#dbe4e2'], [1, '#93a6a8']]); ctx.beginPath(); path(ctx); ctx.fill();
  ctx.strokeStyle = 'rgba(30,48,56,0.65)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = '#3f6f86'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x - 56, y - 6); ctx.quadraticCurveTo(x - 20, y - 14, x + 10, y - 7); ctx.quadraticCurveTo(x + 40, y - 12, x + 62, y - 5); ctx.stroke();
  ctx.save(); ctx.translate(x - 6, y - 40); ctx.rotate(-0.22);
  ctx.fillStyle = lin(ctx, 0, -4, 0, 4, [[0, '#e2c48a'], [0.5, '#b98d4c'], [1, '#7a5a2c']]); ctx.beginPath(); ctx.roundRect(-190, -4, 250, 8, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(70,48,22,0.6)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#3a2a1c'; ctx.fillRect(60, -4.6, 16, 9.2);
  ctx.fillStyle = lin(ctx, 0, -5, 0, 5, [[0, '#f3efe2'], [0.6, '#d2c8b0'], [1, '#8f846e']]);
  ctx.beginPath(); ctx.moveTo(76, -4.6); ctx.quadraticCurveTo(104, -6, 124, 0); ctx.quadraticCurveTo(104, 6, 76, 4.6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,50,36,0.6)'; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.fillStyle = '#b5432e'; ctx.beginPath(); ctx.moveTo(108, -3.4); ctx.quadraticCurveTo(118, -2, 124, 0); ctx.quadraticCurveTo(118, 2, 108, 3.4); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export default {
  async draw(ctx) {
    wall(ctx); shelf(ctx);
    outside(ctx, 640, 56, 1820, 440); windowFrame(ctx);
    table(ctx);
    clayBlock(ctx, 214, 668, 190, 124, 3); clayBlock(ctx, 392, 716, 158, 104, 7); clayBlock(ctx, 168, 790, 150, 92, 11);
    doll(ctx, 640, 706, 104, { clay: ['#a39c8e', '#787268'] });
    doll(ctx, 838, 742, 126, { clay: ['#b0a898', '#80786c'], paint: 1 });
    doll(ctx, 1010, 660, 76, { clay: ['#a39c8e', '#787268'] });
    bambooTool(ctx, 1080, 640, -0.3, 220, 9, { tip: 22 });
    bambooTool(ctx, 1100, 676, -0.3, 200, 11, { head: 26 });
    bambooTool(ctx, 1120, 714, -0.3, 214, 8, { tip: 16 });
    bambooTool(ctx, 1140, 752, -0.3, 196, 12, { head: 20 });
    dish(ctx, 1348, 610, 46, ['#d2503a', '#8f2a1c'], 1); dish(ctx, 1456, 596, 46, ['#5f9c7c', '#2d6a54'], 2);
    dish(ctx, 1564, 610, 46, ['#e8c25a', '#b98a2c'], 3); dish(ctx, 1672, 596, 46, ['#f6f2e6', '#cfc8b4'], 4);
    waterBowl(ctx, 1500, 762, 74);
    brushRest(ctx, 1740, 716);
    softBlob(ctx, 1180, 520, 900, 320, '#fff2dc', 0.12, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 11, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.3, color: '#1e120c' });
  }
};
