// 江左补卷录 · 姑苏园林漏窗借景 —— 雨意空镜（画面无人物、无任何文字）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade, mixHex } from '../lib/paper.js';
import { softBlob, mist, inkLine, wash, tileRoof, leaf, tree, brickField, rain, foliage } from '../lib/gongbi.js';

const W = 1920, H = 1080;
const GX = 700, GY = 540, GA = 290, GB = 312;
const WX = 1440, WY = 470, WW = 350, WH = 300;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const beg = (c, k = 1) => {
  for (let i = 0; i <= 160; i++) {
    const t = i / 160 * 6.2832, rr = (1 + 0.1 * Math.cos(4 * t)) * k;
    const x = GX + GA * rr * Math.cos(t), y = GY + GB * rr * Math.sin(t);
    if (i) c.lineTo(x, y); else c.moveTo(x, y);
  }
  c.closePath();
};

function lattice(ctx, q, nu, nv, col, w) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
  for (let i = 1; i < nu; i++) { const u = i / nu, a = [q[0][0] + (q[1][0] - q[0][0]) * u, q[0][1] + (q[1][1] - q[0][1]) * u], b = [q[3][0] + (q[2][0] - q[3][0]) * u, q[3][1] + (q[2][1] - q[3][1]) * u]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  for (let j = 1; j < nv; j++) { const v = j / nv, a = [q[0][0] + (q[3][0] - q[0][0]) * v, q[0][1] + (q[3][1] - q[0][1]) * v], b = [q[1][0] + (q[2][0] - q[1][0]) * v, q[1][1] + (q[2][1] - q[1][1]) * v]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.stroke();
}

// 飞檐翘角屋面
function eave(ctx, cx, y, hw, rise, depth, seed) {
  const p = (c) => {
    c.moveTo(cx - hw - depth, y - depth * 0.42);
    c.quadraticCurveTo(cx - hw + 8, y + 3, cx - hw * 0.5, y - 3);
    c.lineTo(cx + hw * 0.5, y - 3);
    c.quadraticCurveTo(cx + hw - 8, y + 3, cx + hw + depth, y - depth * 0.42);
    c.quadraticCurveTo(cx + hw - 4, y - rise * 0.34, cx + hw * 0.4, y - rise);
    c.lineTo(cx - hw * 0.4, y - rise);
    c.quadraticCurveTo(cx - hw + 4, y - rise * 0.34, cx - hw - depth, y - depth * 0.42);
    c.closePath();
  };
  wash(ctx, p, { grad: { x0: 0, y0: y - rise, x1: 0, y1: y + 4, stops: [[0, '#2f3a3f', 1], [1, '#5a676d', 1]] }, alpha: 1, layers: 2, seed, mottle: 0.45 });
  ctx.save(); ctx.beginPath(); p(ctx); ctx.clip();
  for (let x = cx - hw - depth; x <= cx + hw + depth; x += 9) {
    ctx.strokeStyle = 'rgba(18,24,28,0.5)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x, y - rise - 4); ctx.lineTo(x + (x - cx) * 0.07, y + 6); ctx.stroke();
    ctx.strokeStyle = 'rgba(176,190,194,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 2, y - rise - 4); ctx.lineTo(x + 2 + (x - cx) * 0.07, y + 6); ctx.stroke();
  }
  ctx.restore();
  inkLine(ctx, [[cx - hw - depth, y - depth * 0.42], [cx - hw + 8, y + 3], [cx - hw * 0.5, y - 3], [cx + hw * 0.5, y - 3], [cx + hw - 8, y + 3], [cx + hw + depth, y - depth * 0.42]], { w: 2.4, color: '#1c2226', alpha: 0.9, seed: seed + 1, taper: 0.1 });
  for (const s of [-1, 1]) {
    ctx.strokeStyle = '#1c2226'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + s * (hw + depth), y - depth * 0.42); ctx.quadraticCurveTo(cx + s * (hw + depth + 8), y - depth * 0.8, cx + s * (hw + depth - 4), y - depth * 1.15); ctx.stroke();
  }
  for (let x = cx - hw; x <= cx + hw; x += 12) { ctx.fillStyle = '#9aa6a9'; ctx.beginPath(); ctx.arc(x, y - 1, 3.2, 0, 6.2832); ctx.fill(); ctx.strokeStyle = 'rgba(18,24,28,0.6)'; ctx.lineWidth = 0.8; ctx.stroke(); }
}

// 临水八角亭（重檐，飞檐翘角完整）
function pavilion(ctx, cx, by) {
  const hw = 150, ry = by - 152;
  ctx.fillStyle = lin(ctx, 0, by - 22, 0, by, [[0, '#bcc4bb'], [1, '#7f8a85']]); ctx.fillRect(cx - hw - 24, by - 22, hw * 2 + 48, 22);
  for (let x = cx - hw - 24; x < cx + hw + 24; x += 26) { ctx.strokeStyle = 'rgba(40,48,46,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, by - 22); ctx.lineTo(x, by); ctx.stroke(); }
  for (const [x0, x1] of [[-133, -59], [-45, 45], [59, 133]]) {
    const q = [[cx + x0, by - 66], [cx + x1, by - 66], [cx + x1, ry + 22], [cx + x0, ry + 22]];
    poly(ctx, q); ctx.fillStyle = '#e9e3d0'; ctx.fill();
    lattice(ctx, q, 7, 5, '#6a2418', 1.6);
    ctx.strokeStyle = '#4a160f'; ctx.lineWidth = 3; poly(ctx, q); ctx.stroke();
  }
  ctx.strokeStyle = '#7c2a1e'; ctx.lineWidth = 3;
  for (let x = cx - hw + 8; x < cx + hw - 12; x += 16) { ctx.beginPath(); ctx.moveTo(x, by - 66); ctx.quadraticCurveTo(x + 12, by - 46, x + 3, by - 28); ctx.lineTo(x + 3, by - 22); ctx.stroke(); }
  ctx.strokeStyle = '#4a160f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - hw + 4, by - 66); ctx.lineTo(cx + hw - 4, by - 66); ctx.stroke();
  for (const dx of [-140, -52, 52, 140]) {
    ctx.fillStyle = lin(ctx, cx + dx - 7, 0, cx + dx + 7, 0, [[0, '#a2402c'], [0.4, '#7c2a1e'], [1, '#4a160f']]);
    ctx.fillRect(cx + dx - 7, ry, 14, 152);
  }
  ctx.fillStyle = '#5c1f15'; ctx.fillRect(cx - hw + 6, ry, hw * 2 - 12, 22);
  ctx.strokeStyle = 'rgba(214,160,110,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx - hw + 6, ry + 22); ctx.lineTo(cx + hw - 6, ry + 22); ctx.stroke();
  eave(ctx, cx, ry + 6, hw + 10, 62, 74, 5);
  // 上檐
  ctx.fillStyle = '#4a160f'; ctx.fillRect(cx - 70, ry - 78, 140, 22);
  eave(ctx, cx, ry - 70, 76, 66, 52, 9);
  // 宝顶
  ctx.fillStyle = '#2a3236'; ctx.beginPath(); ctx.moveTo(cx - 16, ry - 134); ctx.quadraticCurveTo(cx, ry - 176, cx + 16, ry - 134); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a969a'; ctx.beginPath(); ctx.arc(cx, ry - 150, 5, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#2a3236'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, ry - 154); ctx.lineTo(cx, ry - 172); ctx.stroke();
  // 水中倒影
  ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = '#2c443e';
  ctx.fillRect(cx - hw - 20, by + 4, hw * 2 + 40, 78);
  ctx.fillStyle = '#3a4a4e'; ctx.fillRect(cx - hw - 60, by + 80, hw * 2 + 120, 26);
  ctx.restore();
}

// 太湖石：瘦、皱、漏、透
function rock(ctx, cx, by, s, seed) {
  const rnd = mulberry32(seed), pts = [];
  for (let i = 0; i <= 44; i++) {
    const t = i / 44, a = Math.PI * (1 - t), k = 1 + (rnd() - 0.5) * 0.4;
    pts.push([cx + Math.cos(a) * 84 * s * k, by - Math.pow(Math.sin(a), 0.62) * 260 * s * (0.72 + rnd() * 0.34)]);
  }
  const path = (c) => { c.moveTo(cx - 74 * s, by); for (const p of pts) c.lineTo(p[0], p[1]); c.lineTo(cx + 74 * s, by); c.closePath(); };
  const holes = [[-12, -168, 19, 28], [26, -112, 15, 23], [-28, -70, 12, 18], [8, -40, 9, 13], [34, -190, 8, 12]];
  ctx.save(); ctx.beginPath(); path(ctx);
  for (const [hx, hy, rx, ry] of holes) { ctx.moveTo(cx + hx * s + rx * s, by + hy * s); ctx.ellipse(cx + hx * s, by + hy * s, rx * s, ry * s, 0.3, 0, 6.2832); }
  ctx.fillStyle = lin(ctx, cx - 90 * s, by - 260 * s, cx + 90 * s, by, [[0, '#c2ccca'], [0.4, '#97a5a4'], [1, '#586767']]);
  ctx.fill('evenodd'); ctx.clip('evenodd');
  for (let i = 0; i < 110; i++) {
    const x = cx + (rnd() - 0.5) * 170 * s, y = by - rnd() * 260 * s, L = 12 + rnd() * 44;
    ctx.strokeStyle = rnd() < 0.55 ? 'rgba(26,36,38,' + (0.25 + rnd() * 0.4) + ')' : 'rgba(236,244,242,' + (0.2 + rnd() * 0.32) + ')';
    ctx.lineWidth = 1 + rnd() * 1.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + (rnd() - 0.3) * 12, y + L * 0.5, x + (rnd() - 0.3) * 16, y + L); ctx.stroke();
  }
  for (const [hx, hy, rx, ry] of holes) { ctx.strokeStyle = 'rgba(20,28,30,0.7)'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.ellipse(cx + hx * s, by + hy * s, rx * s, ry * s, 0.3, 0, 6.2832); ctx.stroke(); }
  ctx.restore();
  inkLine(ctx, pts, { w: 2.2, color: '#22292b', alpha: 0.85, seed, jitter: 1.2 });
  softBlob(ctx, cx, by + 6, 110 * s, 16 * s, '#1c2c28', 0.35);
}

function garden(ctx) {
  ctx.fillStyle = lin(ctx, 0, 150, 0, 580, [[0, '#c9d8d4'], [0.6, '#dfe8e2'], [1, '#cfdcd6']]); ctx.fillRect(0, 150, W, 440);
  softBlob(ctx, 900, 300, 700, 200, '#f2f6f0', 0.5);
  mist(ctx, W, [260, 460], { color: '#eef3ee', alpha: 0.5, count: 20, seed: 4, rxMin: 160, rxMax: 420, ryMin: 14, ryMax: 40 });
  // 远岸树丛
  for (const [x, y, rx, ry, sd] of [[430, 420, 120, 70, 1], [1180, 400, 150, 80, 2], [1500, 380, 160, 90, 3], [1700, 420, 130, 80, 4]]) {
    foliage(ctx, x, y, rx, ry, { count: 260, palette: ['#2c4f38', '#3d6b4a', '#55855c', '#7ba37a'], size: [7, 13], seed: sd, type: 'bamboo', light: [-0.4, -0.8], vein: 0, outline: 0 });
  }
  // 翡翠池水
  ctx.fillStyle = lin(ctx, 0, 560, 0, 900, [[0, '#a6c8bc'], [0.3, '#7fb3a4'], [0.7, '#4f8a7a'], [1, '#356a5c']]); ctx.fillRect(0, 560, W, 340);
  const rnd = mulberry32(12);
  for (let i = 0; i < 220; i++) {
    const y = 566 + Math.pow(rnd(), 1.3) * 330, x = rnd() * W, L = 10 + rnd() * 50;
    ctx.strokeStyle = rnd() < 0.6 ? 'rgba(232,244,238,' + (0.1 + rnd() * 0.25) + ')' : 'rgba(24,60,50,' + (0.08 + rnd() * 0.16) + ')';
    ctx.lineWidth = 0.8 + rnd() * 1.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke();
  }
  // 右侧水廊（透过冰裂纹漏窗可见）
  const cx0 = 1230, cx1 = 1660, cy = 470;
  ctx.fillStyle = '#e8e3d2'; ctx.fillRect(cx0, cy, cx1 - cx0, 96);
  for (const dx of [0, 140, 280]) { ctx.fillStyle = lin(ctx, cx0 + dx, 0, cx0 + dx + 14, 0, [[0, '#a2402c'], [1, '#4a160f']]); ctx.fillRect(cx0 + dx, cy - 30, 14, 130); }
  for (const [x0, x1] of [[cx0 + 18, cx0 + 136], [cx0 + 158, cx0 + 276], [cx0 + 298, cx1 - 4]]) {
    const q = [[x0, cy + 30], [x1, cy + 30], [x1, cy + 92], [x0, cy + 92]];
    poly(ctx, q); ctx.fillStyle = '#3a2a20'; ctx.fill(); lattice(ctx, q, 6, 4, '#8a5a3a', 1.4);
  }
  ctx.fillStyle = '#5c1f15'; ctx.fillRect(cx0 - 6, cy - 34, cx1 - cx0 + 12, 20);
  eave(ctx, (cx0 + cx1) / 2, cy - 30, (cx1 - cx0) / 2 - 10, 56, 44, 14);
  ctx.fillStyle = lin(ctx, 0, cy + 96, 0, cy + 116, [[0, '#b9c1b8'], [1, '#7f8a85']]); ctx.fillRect(cx0 - 16, cy + 96, cx1 - cx0 + 32, 20);
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#2c443e'; ctx.fillRect(cx0 - 16, cy + 116, cx1 - cx0 + 32, 60); ctx.restore();
  // 竹影
  for (const [sx, lean] of [[1690, 0.05], [1760, -0.04], [1830, 0.06]]) {
    let y = 620, x = sx;
    for (let seg = 0; seg < 9; seg++) { const L = 60 + rnd() * 20, x2 = x + lean * L; ctx.strokeStyle = seg % 2 ? '#5f8a62' : '#6c9a6c'; ctx.lineWidth = 7 - seg * 0.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y - L); ctx.stroke(); x = x2; y -= L + 2; }
  }
  for (let i = 0; i < 70; i++) { const bx = 1640 + rnd() * 260, by = 250 + rnd() * 280, a = (rnd() < 0.5 ? 1 : -1) * (0.9 + rnd() * 0.7) + Math.PI; leaf(ctx, bx, by, 30 + rnd() * 24, a, ['#3f6b4a', '#4f7d55', '#5d8c5e', '#2f5a40'][i % 4], { type: 'bamboo', vein: 0.25, shade: 0 }); }
  // 亭、峰石、枫、柳
  pavilion(ctx, 700, 600);
  rock(ctx, 890, 636, 0.82, 11);
  tree(ctx, [[420, 560], [452, 470], [500, 400], [548, 356]], 15, 4, { color: '#3a2c22', seed: 3 });
  tree(ctx, [[452, 470], [430, 400], [446, 340]], 8, 3, { color: '#3a2c22', seed: 4 });
  const pal = ['#7a1f14', '#b5321f', '#d9562a', '#ef8a3c'];
  foliage(ctx, 540, 350, 110, 76, { count: 380, palette: pal, size: [8, 16], seed: 7, type: 'plane', light: [-0.5, -0.7], vein: 0.2, outline: 0.25 });
  foliage(ctx, 450, 330, 70, 52, { count: 220, palette: pal, size: [8, 15], seed: 8, type: 'plane', light: [-0.5, -0.7], vein: 0.2, outline: 0.25 });
  for (let i = 0; i < 20; i++) {
    const x0 = 400 + rnd() * 200, L = 160 + rnd() * 220, sw = (rnd() - 0.5) * 60, sp = [];
    for (let k = 0; k <= 14; k++) { const t = k / 14; sp.push([x0 + sw * t * t, 210 + L * t]); }
    inkLine(ctx, sp, { w: 1.2, color: '#4a6a4c', alpha: 0.9, seed: i + 30, jitter: 0.5, taper: 0.7 });
    for (let k = 2; k <= 14; k++) leaf(ctx, sp[k][0], sp[k][1], 8 + rnd() * 6, (k % 2 ? 0.5 : -0.5) + Math.PI, ['#3f6b4a', '#4f7d55', '#5d8c5e'][k % 3], { type: 'bamboo', vein: 0, shade: 0 });
  }
  // 折曲青石小桥
  const pts = [[420, 730], [600, 690], [800, 736], [1010, 696]];
  for (let i = 0; i < 3; i++) {
    const a = pts[i], b = pts[i + 1];
    poly(ctx, [[a[0], a[1] - 10], [b[0], b[1] - 10], [b[0], b[1] + 10], [a[0], a[1] + 10]]); ctx.fillStyle = '#b2bbb3'; ctx.fill();
    poly(ctx, [[a[0], a[1] + 10], [b[0], b[1] + 10], [b[0], b[1] + 24], [a[0], a[1] + 24]]); ctx.fillStyle = '#6f7b77'; ctx.fill();
    for (let k = 1; k < 8; k++) { const t = k / 8, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; ctx.strokeStyle = 'rgba(40,48,46,0.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y - 10); ctx.lineTo(x, y + 24); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(244,248,244,0.75)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(a[0], a[1] - 10); ctx.lineTo(b[0], b[1] - 10); ctx.stroke();
    ctx.fillStyle = 'rgba(30,60,52,0.35)'; ctx.fillRect(a[0] - 8, a[1] + 24, 16, 28);
  }
  // 睡莲
  for (const [x, y, r] of [[540, 800, 46], [640, 836, 58], [780, 812, 40], [930, 790, 50], [1120, 780, 46], [1250, 830, 44]]) {
    ctx.fillStyle = '#3f7a58'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.3, 0, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(20,50,34,0.6)'; ctx.lineWidth = 1;
    for (let a = 0; a < 6.28; a += 0.5) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.3); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(220,240,226,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.3, 0, 3.4, 5.6); ctx.stroke();
  }
  for (const [x, y] of [[600, 786], [880, 776]]) {
    for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(x, y); ctx.rotate(-1.2 + i * 0.34); ctx.fillStyle = i % 2 ? '#f6d3dc' : '#fbeaf0'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(6, -12, 0, -24); ctx.quadraticCurveTo(-6, -12, 0, 0); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#e9c35a'; ctx.beginPath(); ctx.arc(x, y - 3, 3, 0, 6.2832); ctx.fill();
  }
}

function wall(ctx) {
  ctx.save();
  ctx.beginPath(); ctx.rect(-10, 96, W + 20, 810); beg(ctx); ctx.rect(WX - WW / 2, WY - WH / 2, WW, WH);
  ctx.clip('evenodd');
  ctx.fillStyle = lin(ctx, 0, 96, 0, 900, [[0, '#e4e6df'], [0.35, '#f0efe7'], [0.8, '#e6e5db'], [1, '#d2d3c8']]); ctx.fillRect(0, 96, W, 810);
  const rnd = mulberry32(8);
  for (let i = 0; i < 70; i++) { const x = rnd() * W, y = 120 + rnd() * 760, r = 40 + rnd() * 180; softBlob(ctx, x, y, r, r * (0.3 + rnd() * 0.6), rnd() < 0.5 ? '#c2cac2' : '#fbfaf4', 0.10 + rnd() * 0.12); }
  // 雨水浸痕
  for (let i = 0; i < 150; i++) { const x = rnd() * W, y = 170 + rnd() * 420, L = 40 + rnd() * 190; ctx.strokeStyle = 'rgba(112,128,124,' + (0.05 + rnd() * 0.11) + ')'; ctx.lineWidth = 1 + rnd() * 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2, y + L); ctx.stroke(); }
  // 墙根青苔
  ctx.fillStyle = lin(ctx, 0, 900, 0, 760, [[0, 'rgba(86,120,92,0.5)'], [0.5, 'rgba(110,140,110,0.18)'], [1, 'rgba(120,140,120,0)']]); ctx.fillRect(0, 760, W, 140);
  // 粉墙上的水墨竹影
  for (const [sx, lean, top] of [[110, 0.05, 260], [210, -0.03, 300], [1130, 0.04, 280], [1760, -0.05, 300], [1860, 0.03, 260]]) {
    let x = sx, y = 880;
    while (y > top) { const L = 56 + rnd() * 20, x2 = x + lean * L; ctx.strokeStyle = 'rgba(72,92,84,0.13)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y - L); ctx.stroke(); x = x2; y -= L + 3; }
    for (let i = 0; i < 26; i++) { const bx = sx + (rnd() - 0.5) * 190, by = top + rnd() * (860 - top) * 0.8, a = (rnd() < 0.5 ? 1 : -1) * (0.8 + rnd() * 0.7) + Math.PI; leaf(ctx, bx, by, 30 + rnd() * 26, a, '#4c625a', { type: 'bamboo', vein: 0, shade: 0, alpha: 0.13 }); }
  }
  // 腊梅疏影
  tree(ctx, [[1010, 880], [1040, 700], [1000, 560], [1060, 430]], 10, 3, { color: '#6a7068', seed: 21, barkN: 30, outline: 0 });
  ctx.save(); ctx.globalAlpha = 0.35; ctx.restore();
  for (let i = 0; i < 22; i++) { const t = rnd(), x = 1000 + (rnd() - 0.5) * 160, y = 440 + t * 380; ctx.fillStyle = 'rgba(90,104,98,0.2)'; ctx.beginPath(); ctx.arc(x, y, 3 + rnd() * 3, 0, 6.2832); ctx.fill(); }
  brickField(ctx, (u, v) => [u * W, 856 + v * 44], 44, 3, { palette: ['#5d6b6e', '#68767a', '#536064'], seed: 6, mortar: '#8e9694', gap: 0.1, speck: 0.4, edgeLight: 0.3 });
  ctx.restore();
  // 海棠门洞砖细边（受光面 + 背光面厚度）
  ctx.save(); ctx.lineJoin = 'round';
  ctx.strokeStyle = '#6b787e'; ctx.lineWidth = 22; ctx.beginPath(); beg(ctx); ctx.stroke();
  ctx.strokeStyle = '#8f9ca0'; ctx.lineWidth = 8; ctx.beginPath(); beg(ctx, 1.024); ctx.stroke();
  ctx.strokeStyle = '#3a4648'; ctx.lineWidth = 5; ctx.beginPath(); beg(ctx, 0.972); ctx.stroke();
  ctx.strokeStyle = '#2c3638'; ctx.lineWidth = 2; ctx.beginPath(); beg(ctx, 1.038); ctx.stroke(); ctx.beginPath(); beg(ctx, 0.962); ctx.stroke();
  ctx.strokeStyle = 'rgba(240,246,244,0.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); beg(ctx, 1.03); ctx.stroke();
  ctx.restore();
  // 冰裂纹漏窗：立体青砖镶边
  const bars = [], r2 = mulberry32(19);
  const crack = (x, y, w, h, d) => {
    if (d === 0 || (w < 62 && h < 62)) return;
    if (w > h) { const k = x + w * (0.35 + r2() * 0.3); bars.push([k, y, k + (r2() - 0.5) * 30, y + h]); crack(x, y, k - x, h, d - 1); crack(k, y, x + w - k, h, d - 1); }
    else { const k = y + h * (0.35 + r2() * 0.3); bars.push([x, k, x + w, k + (r2() - 0.5) * 30]); crack(x, y, w, k - y, d - 1); crack(x, k, w, y + h - k, d - 1); }
  };
  crack(WX - WW / 2, WY - WH / 2, WW, WH, 5);
  ctx.save(); ctx.beginPath(); ctx.rect(WX - WW / 2, WY - WH / 2, WW, WH); ctx.clip();
  ctx.lineCap = 'butt';
  for (const b of bars) { ctx.strokeStyle = '#262f31'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[2], b[3]); ctx.stroke(); }
  for (const b of bars) { ctx.strokeStyle = '#758286'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[2], b[3]); ctx.stroke(); }
  for (const b of bars) { ctx.strokeStyle = 'rgba(226,236,234,0.7)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(b[0] - 2.4, b[1] - 2.4); ctx.lineTo(b[2] - 2.4, b[3] - 2.4); ctx.stroke(); }
  ctx.restore();
  const x0 = WX - WW / 2, y0 = WY - WH / 2;
  ctx.strokeStyle = '#566266'; ctx.lineWidth = 26; ctx.strokeRect(x0, y0, WW, WH);
  ctx.strokeStyle = '#8f9ca0'; ctx.lineWidth = 8; ctx.strokeRect(x0 - 9, y0 - 9, WW + 18, WH + 18);
  ctx.strokeStyle = '#333e40'; ctx.lineWidth = 6; ctx.strokeRect(x0 + 9, y0 + 9, WW - 18, WH - 18);
  ctx.strokeStyle = '#262f31'; ctx.lineWidth = 2; ctx.strokeRect(x0 - 14, y0 - 14, WW + 28, WH + 28); ctx.strokeRect(x0 + 13, y0 + 13, WW - 26, WH - 26);
  ctx.strokeStyle = 'rgba(240,246,244,0.65)'; ctx.lineWidth = 1.4; ctx.strokeRect(x0 - 12, y0 - 12, WW + 24, WH + 24);
  ctx.strokeStyle = 'rgba(20,26,26,0.35)'; ctx.lineWidth = 10; ctx.strokeRect(x0 + 20, y0 + 20, WW - 40, WH - 40);
}

// 悬挑小青瓦屋顶 + 滴水瓦当 + 雕花挂落
function roof(ctx) {
  tileRoof(ctx, [[-20, 0], [W + 20, 0], [W + 20, 122], [-20, 122]], { rows: 8, seed: 3, color: '#3a454a', light: '#9aa6aa', ridgeW: 2.8 });
  for (let x = -14; x < W + 20; x += 28) {
    ctx.fillStyle = '#8f9b9e'; ctx.beginPath(); ctx.arc(x, 122, 6, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(18,24,28,0.65)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#4f5c62'; ctx.beginPath(); ctx.moveTo(x + 7, 122); ctx.lineTo(x + 21, 122); ctx.lineTo(x + 14, 138); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = lin(ctx, 0, 122, 0, 250, [[0, 'rgba(18,24,24,0.62)'], [0.45, 'rgba(18,24,24,0.26)'], [1, 'rgba(18,24,24,0)']]); ctx.fillRect(0, 122, W, 128);
  ctx.fillStyle = '#33201a'; ctx.fillRect(0, 122, W, 18);
  ctx.strokeStyle = 'rgba(214,164,112,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 140); ctx.lineTo(W, 140); ctx.stroke();
  ctx.fillStyle = '#2a1810'; ctx.fillRect(0, 196, W, 9);
  ctx.strokeStyle = 'rgba(214,164,112,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 205); ctx.lineTo(W, 205); ctx.stroke();
  for (let x = 0; x < W; x += 96) {
    ctx.fillStyle = '#33201a'; ctx.fillRect(x - 5, 140, 10, 56);
    ctx.strokeStyle = '#3a241b'; ctx.lineWidth = 3;
    ctx.strokeRect(x + 10, 146, 76, 44);
    ctx.beginPath(); ctx.moveTo(x + 10, 168); ctx.lineTo(x + 86, 168); ctx.moveTo(x + 48, 146); ctx.lineTo(x + 48, 190); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 26, 146); ctx.lineTo(x + 26, 168); ctx.moveTo(x + 70, 146); ctx.lineTo(x + 70, 168); ctx.moveTo(x + 37, 168); ctx.lineTo(x + 37, 190); ctx.moveTo(x + 59, 168); ctx.lineTo(x + 59, 190); ctx.stroke();
    ctx.fillStyle = '#3a241b'; ctx.beginPath(); ctx.arc(x + 48, 168, 7, 0, 6.2832); ctx.fill();
    ctx.fillStyle = 'rgba(214,164,112,0.28)'; ctx.beginPath(); ctx.arc(x + 48, 168, 3, 0, 6.2832); ctx.fill();
  }
  ctx.fillStyle = '#262e32'; ctx.fillRect(0, 0, W, 10);
  ctx.fillStyle = 'rgba(170,184,188,0.35)'; ctx.fillRect(0, 0, W, 2);
}

function floor(ctx) {
  brickField(ctx, (u, v) => [u * W * 1.3 - W * 0.15, 900 + Math.pow(v, 1.5) * 180], 26, 9, { palette: ['#59676b', '#63716f', '#4f5d61', '#6b7775'], seed: 4, mortar: '#3a4648', gap: 0.08, speck: 0.5, edgeLight: 0.35 });
  ctx.fillStyle = lin(ctx, 0, 900, 0, H, [[0, 'rgba(210,226,222,0.34)'], [0.5, 'rgba(180,200,196,0.12)'], [1, 'rgba(40,60,60,0.2)']]); ctx.fillRect(0, 900, W, 180);
  softBlob(ctx, GX, 952, 310, 72, '#eaf2ee', 0.34);
  softBlob(ctx, WX, 940, 200, 44, '#eaf2ee', 0.18);
  const rnd = mulberry32(41);
  for (let i = 0; i < 16; i++) {
    const x = 200 + rnd() * 1600, y = 915 + rnd() * 90, L = 20 + rnd() * 46;
    ctx.strokeStyle = 'rgba(236,246,242,' + (0.2 + rnd() * 0.25) + ')'; ctx.lineWidth = 1.2 + rnd() * 1.4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke();
  }
  for (let i = 0; i < 46; i++) {
    const x = 120 + rnd() * 1700, y = 912 + rnd() * 110;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * 6.2832); ctx.scale(1, 0.55); ctx.fillStyle = ['#f4bb36', '#e99c28', '#f8d352', '#dc8c20'][Math.floor(rnd() * 4)];
    for (let p = 0; p < 4; p++) { ctx.rotate(1.5708); ctx.beginPath(); ctx.ellipse(0, -3, 2.2, 3.3, 0, 0, 6.2832); ctx.fill(); }
    ctx.restore();
  }
  ctx.strokeStyle = 'rgba(20,28,30,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 900); ctx.lineTo(W, 900); ctx.stroke();
}

// 工笔写实芭蕉：叶柄 + 宽大卷曲叶片 + 沿侧脉撕裂风口
function bananaLeaf(ctx, x0, y0, ang, len, wid, o = {}) {
  const { bend = 0.012, dark = '#2f5f3e', light = '#7fb86a', seed = 1, tears = 4, shadow = false } = o;
  const rnd = mulberry32(seed), N = 28, pts = [];
  let x = x0, y = y0, a = ang;
  for (let i = 0; i <= N; i++) { pts.push([x, y]); const st = len / N; x += Math.cos(a) * st; y += Math.sin(a) * st; a += bend; }
  const L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, p = pts[i], q = pts[Math.min(N, i + 1)], pr = pts[Math.max(0, i - 1)];
    let dx = q[0] - pr[0], dy = q[1] - pr[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const w = wid * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.94 + 0.05)), 0.55) * (t < 0.1 ? 0.4 + t * 6 : 1);
    L.push([p[0] - dy * w, p[1] + dx * w]); R.push([p[0] + dy * w, p[1] - dx * w]);
  }
  const tearIdx = (side) => { const set = new Set(); for (let i = 0; i < tears; i++) set.add(8 + Math.floor(rnd() * (N - 10))); return set; };
  const tl = tearIdx(), tr = tearIdx();
  for (const i of tl) { const p = L[i], m = pts[i]; L[i] = [p[0] + (m[0] - p[0]) * (0.35 + rnd() * 0.3), p[1] + (m[1] - p[1]) * (0.35 + rnd() * 0.3)]; }
  for (const i of tr) { const p = R[i], m = pts[i]; R[i] = [p[0] + (m[0] - p[0]) * (0.35 + rnd() * 0.3), p[1] + (m[1] - p[1]) * (0.35 + rnd() * 0.3)]; }
  const outline = (c) => { c.moveTo(L[0][0], L[0][1]); for (let i = 1; i <= N; i++) c.lineTo(L[i][0], L[i][1]); for (let i = N; i >= 0; i--) c.lineTo(R[i][0], R[i][1]); c.closePath(); };
  if (shadow) { ctx.save(); ctx.globalAlpha = 0.16; ctx.translate(16, 12); ctx.fillStyle = '#20282a'; ctx.beginPath(); outline(ctx); ctx.fill(); ctx.restore(); return; }
  const g = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[N][0], pts[N][1]);
  g.addColorStop(0, dark); g.addColorStop(0.55, mixHex(dark, light, 0.55)); g.addColorStop(1, light);
  ctx.fillStyle = g; ctx.beginPath(); outline(ctx); ctx.fill();
  ctx.save(); ctx.beginPath(); outline(ctx); ctx.clip();
  for (let i = 2; i < N; i++) {
    const t = i / N;
    ctx.strokeStyle = 'rgba(22,52,30,0.3)'; ctx.lineWidth = 1; ctx.beginPath();
    ctx.moveTo(pts[i][0], pts[i][1]); ctx.quadraticCurveTo((pts[i][0] + L[i][0]) / 2, (pts[i][1] + L[i][1]) / 2 - 6, L[i][0], L[i][1]);
    ctx.moveTo(pts[i][0], pts[i][1]); ctx.quadraticCurveTo((pts[i][0] + R[i][0]) / 2, (pts[i][1] + R[i][1]) / 2 - 6, R[i][0], R[i][1]); ctx.stroke();
    ctx.strokeStyle = 'rgba(226,244,214,0.28)'; ctx.beginPath();
    ctx.moveTo(pts[i][0], pts[i][1] - 1.5); ctx.quadraticCurveTo((pts[i][0] + L[i][0]) / 2, (pts[i][1] + L[i][1]) / 2 - 7.5, L[i][0], L[i][1] - 1.5);
    ctx.moveTo(pts[i][0], pts[i][1] - 1.5); ctx.quadraticCurveTo((pts[i][0] + R[i][0]) / 2, (pts[i][1] + R[i][1]) / 2 - 7.5, R[i][0], R[i][1] - 1.5); ctx.stroke();
    if (t > 0.2 && rnd() < 0.5) { const k = 0.2 + rnd() * 0.6, sx = pts[i][0] + (L[i][0] - pts[i][0]) * k, sy = pts[i][1] + (L[i][1] - pts[i][1]) * k; ctx.fillStyle = 'rgba(240,250,246,0.75)'; ctx.beginPath(); ctx.ellipse(sx, sy, 2.4, 3.4, 0.3, 0, 6.2832); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(sx - 0.8, sy - 1, 0.9, 0, 6.2832); ctx.fill(); }
  }
  ctx.restore();
  inkLine(ctx, pts, { w: Math.max(2, wid * 0.07), color: '#e8f2dc', alpha: 0.9, seed: seed + 3, taper: 0.4, jitter: 0.2 });
  inkLine(ctx, pts.map(p => [p[0], p[1] + 1.5]), { w: 1, color: '#1e4428', alpha: 0.5, seed: seed + 4, taper: 0.4, jitter: 0.2 });
  inkLine(ctx, L, { w: 1.4, color: '#1a3a22', alpha: 0.7, seed: seed + 5, jitter: 0.4 });
  inkLine(ctx, R, { w: 1.4, color: '#1a3a22', alpha: 0.7, seed: seed + 6, jitter: 0.4 });
}

function banana(ctx) {
  const L = [[150, 960, -1.95, 420, 62, 0.012], [170, 965, -1.55, 470, 70, 0.008], [190, 965, -1.15, 440, 66, 0.014], [205, 970, -0.78, 400, 58, 0.016], [160, 962, -2.4, 340, 52, 0.01], [210, 972, -0.5, 320, 48, 0.018]];
  for (const [x, y, a, len, wid, bend] of L) bananaLeaf(ctx, x, y, a, len, wid, { bend, seed: (x | 0) + (len | 0), shadow: true });
  for (const [x, y, a, len, wid, bend] of L) bananaLeaf(ctx, x, y, a, len, wid, { bend, seed: (x | 0) + (len | 0), tears: 4 });
  // 卷曲嫩叶
  ctx.strokeStyle = '#6fa85c'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(185, 965); ctx.quadraticCurveTo(196, 800, 178, 660); ctx.stroke();
  ctx.strokeStyle = '#a8d48a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(187, 965); ctx.quadraticCurveTo(198, 800, 180, 660); ctx.stroke();
  // 青石花台
  ctx.fillStyle = lin(ctx, 60, 0, 300, 0, [[0, '#9aa5a1'], [0.5, '#7b8784'], [1, '#596463']]);
  poly(ctx, [[70, 968], [290, 968], [276, 1080], [84, 1080]]); ctx.fill();
  ctx.fillStyle = '#aab4b0'; ctx.beginPath(); ctx.ellipse(180, 968, 112, 18, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(26,36,36,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#3a2c22'; ctx.beginPath(); ctx.ellipse(180, 968, 98, 13, 0, 0, 6.2832); ctx.fill();
  for (let i = 0; i < 6; i++) { const x = 96 + i * 34; ctx.strokeStyle = 'rgba(26,36,36,0.45)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, 986); ctx.lineTo(x - 2, 1080); ctx.stroke(); }
  ctx.fillStyle = 'rgba(86,120,92,0.35)'; ctx.fillRect(84, 960, 196, 40);
}

export default {
  async draw(ctx) {
    garden(ctx); wall(ctx); roof(ctx); floor(ctx); banana(ctx);
    rain(ctx, W, H, { count: 260, angle: 0.18, len: [40, 120], alpha: 0.2, color: '#f2f6f2', seed: 21, width: 1.1 });
    grainOverlay(ctx, W, H, { seed: 16, strength: 0.14 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.34, color: '#0e1a18' });
  }
};
