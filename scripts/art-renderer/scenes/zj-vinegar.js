// 江左补卷录 · 京口云山 —— 镇江香醋晒醋坊（陶缸阵与醇香）
// 空镜见人：绝无人物；绝无文字、标签、印章、签名、水印
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade, mixHex } from '../lib/paper.js';
import { softBlob, mist, inkLine, wash, foliage, tree, brickField, tileRoof, gongbiMountain, ribbon } from '../lib/gongbi.js';

const W = 1920, H = 1080, F = 1100, YH = 540, HC = 2.0, ZB = 18;
const P = (X, Y, Z) => [960 + F * X / Z, YH + F * (HC - Y) / Z];
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, a, b, c, d, fill) => { poly(ctx, [a, b, c, d]); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const seg2 = (ctx, a, b, c, w, al) => { ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); };

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, 500, [[0, '#e6e2d0'], [0.55, '#dfe3d6'], [1, '#d2dbd2']]); ctx.fillRect(0, 0, W, 520);
  softBlob(ctx, 620, 160, 620, 300, '#fff4d8', 0.5, 0, 'screen');
}
function far(ctx) {
  gongbiMountain(ctx, [[-20, 330], [140, 300], [300, 322], [470, 262], [640, 300], [800, 250], [980, 292], [1160, 240], [1340, 286], [1520, 318], [1700, 276], [1940, 306]], { base: 480, seed: 3, alpha: 0.5, top: '#6f8f96', mid: '#93ad9f', ochre: '#b9bfa6', foot: '#d6d8c6', cun: 0.35, gold: 0, line: 0.25, moss: 0.1, warm: 0.2 });
  gongbiMountain(ctx, [[300, 400], [420, 352], [540, 330], [660, 368], [760, 392], [860, 420]], { base: 480, seed: 5, alpha: 0.7, top: '#2c6470', mid: '#4f8a68', ochre: '#b0905c', foot: '#d8d2b8', cun: 0.7, gold: 0.4, line: 0.5, moss: 0.3, pines: 5, warm: 0.4 });
  gongbiMountain(ctx, [[1180, 410], [1290, 360], [1400, 336], [1520, 372], [1640, 400], [1760, 430]], { base: 480, seed: 6, alpha: 0.7, top: '#2c6470', mid: '#4f8a68', ochre: '#b0905c', foot: '#d8d2b8', cun: 0.7, gold: 0.4, line: 0.5, moss: 0.3, pines: 5, warm: 0.4 });
  mist(ctx, W, [360, 470], { color: '#f2efe2', alpha: 0.55, count: 22, seed: 4, rxMin: 180, rxMax: 460, ryMin: 14, ryMax: 40 });
}
function trees(ctx) {
  const gold = ['#8a6a22', '#c79a36', '#e2bd52', '#f0d98a'], grn = ['#3f5a34', '#5f7a3e', '#8a9a4a', '#b8b862'];
  tree(ctx, [[300, 500], [310, 420], [296, 350], [318, 290]], 26, 7, { color: '#4a3c2c', bark: '#1f1810', seed: 21, barkN: 40, light: '#c8a878' });
  tree(ctx, [[296, 350], [250, 300], [214, 262]], 12, 4, { color: '#4a3c2c', bark: '#1f1810', seed: 22, barkN: 20 });
  tree(ctx, [[318, 290], [360, 250], [400, 222]], 11, 4, { color: '#4a3c2c', bark: '#1f1810', seed: 23, barkN: 20 });
  foliage(ctx, 300, 250, 130, 90, { count: 420, palette: gold, size: [9, 18], seed: 31, type: 'ginkgo', vein: 0.2, bias: 0.6 });
  tree(ctx, [[1560, 500], [1548, 410], [1566, 330], [1544, 262]], 30, 8, { color: '#4a4034', bark: '#1f1a14', seed: 24, barkN: 44, light: '#c8b890' });
  tree(ctx, [[1566, 330], [1610, 280], [1650, 250]], 12, 4, { color: '#4a4034', bark: '#1f1a14', seed: 25, barkN: 20 });
  foliage(ctx, 1550, 240, 150, 96, { count: 460, palette: grn, size: [12, 24], seed: 33, type: 'plane', vein: 0.25 });
  tree(ctx, [[1100, 500], [1110, 430], [1096, 366]], 18, 6, { color: '#4a3c2c', bark: '#1f1810', seed: 26, barkN: 26 });
  foliage(ctx, 1100, 330, 90, 62, { count: 240, palette: gold, size: [8, 16], seed: 35, type: 'ginkgo', vein: 0.2 });
}
function yard(ctx) {
  const a = P(-7.2, 0, ZB), b = P(7.2, 0, ZB), c = P(7.2, 3.2, ZB), d = P(-7.2, 3.2, ZB);
  quad(ctx, a, b, c, d, lin(ctx, 0, c[1], 0, a[1], [[0, '#e4e0d0'], [0.7, '#cfccb9'], [1, '#a9aa9a']]));
  ctx.save(); poly(ctx, [a, b, c, d]); ctx.clip();
  const rnd = mulberry32(15);
  for (let i = 0; i < 60; i++) { const x = a[0] + rnd() * (b[0] - a[0]), y = c[1] + rnd() * (a[1] - c[1]); softBlob(ctx, x, y, 20 + rnd() * 60, 16 + rnd() * 50, rnd() < 0.6 ? '#6f7468' : '#f4f0e2', 0.1 + rnd() * 0.12, 0); }
  ctx.fillStyle = lin(ctx, 0, a[1] - 34, 0, a[1], [[0, 'rgba(70,88,66,0)'], [1, 'rgba(70,88,66,0.42)']]); ctx.fillRect(a[0], a[1] - 34, b[0] - a[0], 34);
  ctx.restore();
  // 墙帽瓦
  ctx.fillStyle = '#2c363c'; ctx.fillRect(d[0] - 6, d[1] - 22, c[0] - d[0] + 12, 24);
  ctx.strokeStyle = 'rgba(10,14,18,0.55)'; ctx.lineWidth = 1.4;
  for (let x = d[0] - 6; x < c[0] + 6; x += 9) { ctx.beginPath(); ctx.moveTo(x, d[1] - 22); ctx.lineTo(x, d[1] + 2); ctx.stroke(); }
  ctx.strokeStyle = '#161d22'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(d[0] - 6, d[1] - 22); ctx.lineTo(c[0] + 6, d[1] - 22); ctx.stroke();
  ctx.strokeStyle = 'rgba(220,226,220,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(d[0] - 6, d[1] + 3); ctx.lineTo(c[0] + 6, d[1] + 3); ctx.stroke();
  // 月洞门
  const mg = P(-3.6, 1.55, ZB), mr = 1.25 * F / ZB;
  ctx.save(); ctx.beginPath(); ctx.arc(mg[0], mg[1], mr, 0, 6.2832); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, mg[1] - mr, 0, mg[1] + mr, [[0, '#c9d6cc'], [0.6, '#8fa898'], [1, '#5f7a6a']]); ctx.fillRect(mg[0] - mr, mg[1] - mr, mr * 2, mr * 2);
  softBlob(ctx, mg[0] - 10, mg[1] + 20, 50, 30, '#3f6a54', 0.5, 0);
  ctx.restore();
  ctx.strokeStyle = '#39464a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(mg[0], mg[1], mr, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = 'rgba(20,26,28,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(mg[0], mg[1], mr + 4, 0, 6.2832); ctx.stroke();
}
function sideWalls(ctx) {
  const zn = 8.25, X = -7.2;
  const a = P(X, 0, zn), b = P(X, 0, ZB), c = P(X, 4.2, ZB), d = P(X, 4.2, zn);
  quad(ctx, a, b, c, d, lin(ctx, 0, d[1], 0, a[1], [[0, '#dedac8'], [1, '#b4b3a2']]));
  ctx.save(); poly(ctx, [a, b, c, d]); ctx.clip();
  const rnd = mulberry32(17);
  for (let i = 0; i < 40; i++) { const p = P(X, rnd() * 4.2, zn + rnd() * (ZB - zn)); softBlob(ctx, p[0], p[1], 20 + rnd() * 60, 30 + rnd() * 80, '#6f7468', 0.1 + rnd() * 0.1, 0); }
  // 木格窗
  for (const z of [10.4, 12.6, 14.8]) {
    const w0 = P(X, 1.5, z), w1 = P(X, 1.5, z + 1.3), w2 = P(X, 2.9, z + 1.3), w3 = P(X, 2.9, z);
    poly(ctx, [w0, w1, w2, w3]); ctx.fillStyle = '#2a2420'; ctx.fill();
    ctx.strokeStyle = 'rgba(150,110,70,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
    for (let k = 1; k < 4; k++) { const t = k / 4, p = [w0[0] + (w1[0] - w0[0]) * t, w0[1] + (w1[1] - w0[1]) * t], q = [w3[0] + (w2[0] - w3[0]) * t, w3[1] + (w2[1] - w3[1]) * t]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    for (let k = 1; k < 3; k++) { const t = k / 3, p = [w0[0] + (w3[0] - w0[0]) * t, w0[1] + (w3[1] - w0[1]) * t], q = [w1[0] + (w2[0] - w1[0]) * t, w1[1] + (w2[1] - w1[1]) * t]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  }
  ctx.restore();
  tileRoof(ctx, [P(X - 3, 5.8, zn), P(X - 3, 5.8, ZB), c, d], { rows: 9, seed: 5 });
  const X2 = 7.2, a2 = P(X2, 0, zn), b2 = P(X2, 0, ZB), c2 = P(X2, 3.4, ZB), d2 = P(X2, 3.4, zn);
  quad(ctx, a2, b2, c2, d2, lin(ctx, 0, d2[1], 0, a2[1], [[0, '#dcd8c6'], [1, '#b0b0a0']]));
  tileRoof(ctx, [P(X2 + 0.1, 3.85, zn), P(X2 + 0.1, 3.85, ZB), P(X2 - 0.55, 3.4, ZB), P(X2 - 0.55, 3.4, zn)], { rows: 4, seed: 6 });
}
function ground(ctx) {
  const map = (u, v) => { const Z = 2.6 + (ZB - 2.6) * Math.pow(v, 2.1), X = (u - 0.5) * 18; return P(X, 0, Z); };
  brickField(ctx, map, 16, 18, { palette: ['#7b837f', '#868b82', '#6e7775', '#8a8676', '#666f6d'], seed: 9, mortar: '#5a625f', gap: 0.05, speck: 0.6, grass: 0.06, edgeLight: 0.3 });
  ctx.fillStyle = lin(ctx, 0, 660, 0, 1080, [[0, 'rgba(30,36,34,0)'], [0.55, 'rgba(30,36,34,0.24)'], [1, 'rgba(24,28,26,0.52)']]); ctx.fillRect(0, 660, W, 420);
}
function jarBody(c, x, y, s) {
  const h = 1.15 * s, r = 0.62 * s, rn = 0.46 * s, rr = 0.52 * s;
  c.moveTo(x - r * 0.6, y); c.bezierCurveTo(x - r * 1.1, y - h * 0.22, x - r * 1.12, y - h * 0.7, x - rn, y - h * 0.9);
  c.lineTo(x - rr, y - h * 0.96); c.lineTo(x - rr, y - h); c.lineTo(x + rr, y - h); c.lineTo(x + rr, y - h * 0.96); c.lineTo(x + rn, y - h * 0.9);
  c.bezierCurveTo(x + r * 1.12, y - h * 0.7, x + r * 1.1, y - h * 0.22, x + r * 0.6, y); c.closePath();
}
function lidCone(ctx, x, y, s, rr, seed) {
  const rx = rr * 1.16, ry = rr * 0.3, ap = 0.46 * s;
  const cone = (c) => { c.moveTo(x - rx, y); c.quadraticCurveTo(x - rx * 0.45, y - ap * 0.55, x, y - ap); c.quadraticCurveTo(x + rx * 0.45, y - ap * 0.55, x + rx, y); c.ellipse(x, y, rx, ry, 0, 0, Math.PI); c.closePath(); };
  wash(ctx, cone, { grad: { x0: x - rx, y0: 0, x1: x + rx, y1: 0, stops: [[0, '#8a6c3c', 1], [0.3, '#d8bb7c', 1], [0.55, '#c2a062', 1], [1, '#6e5430', 1]] }, alpha: 0.97, layers: 2, seed: seed + 5, mottle: 0.4 });
  ctx.save(); ctx.beginPath(); cone(ctx); ctx.clip();
  ctx.strokeStyle = 'rgba(70,48,20,0.4)'; ctx.lineWidth = Math.max(0.6, s * 0.008);
  for (let i = 1; i <= 6; i++) { const t = i / 6; ctx.beginPath(); ctx.ellipse(x, y - ap * (1 - t), rx * t, ry * t, 0, 0, Math.PI); ctx.stroke(); }
  for (let i = 0; i <= 22; i++) { const a = (i / 22) * Math.PI; ctx.beginPath(); ctx.moveTo(x, y - ap); ctx.lineTo(x + Math.cos(a) * rx, y + Math.sin(a) * ry); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(40,28,12,0.75)'; ctx.lineWidth = Math.max(1, s * 0.014); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI); ctx.stroke();
  inkLine(ctx, [[x - rx, y], [x - rx * 0.45, y - ap * 0.55], [x, y - ap], [x + rx * 0.45, y - ap * 0.55], [x + rx, y]], { w: Math.max(1.1, s * 0.016), color: '#2a1c0c', alpha: 0.7, seed: seed + 6, taper: 0.15 });
  ctx.fillStyle = '#6e5430'; ctx.beginPath(); ctx.ellipse(x, y - ap, s * 0.05, s * 0.03, 0, 0, 6.2832); ctx.fill();
}
function jar(ctx, x, y, s, o) {
  o = o || {};
  const seed = o.seed || 1, h = 1.15 * s, r = 0.62 * s, rr = 0.52 * s;
  ctx.fillStyle = 'rgba(18,22,20,0.3)'; ctx.beginPath(); ctx.ellipse(x + r * 0.3, y - s * 0.03, r * 1.2, r * 0.3, 0, 0, 6.2832); ctx.fill();
  const body = (c) => jarBody(c, x, y, s);
  wash(ctx, body, { grad: { x0: x - r, y0: 0, x1: x + r, y1: 0, stops: [[0, '#231b17', 1], [0.2, '#5c4838', 1], [0.4, '#3a2d25', 1], [0.72, '#1f1815', 1], [1, '#130f0d', 1]] }, alpha: 0.98, layers: 2, seed: seed, mottle: 0.4 });
  ctx.save(); ctx.beginPath(); body(ctx); ctx.clip();
  softBlob(ctx, x - r * 0.42, y - h * 0.55, r * 0.2, h * 0.3, '#b8a48a', 0.32, 0);
  softBlob(ctx, x + r * 0.5, y - h * 0.5, r * 0.25, h * 0.35, '#3c5a52', 0.2, 0);
  ctx.strokeStyle = 'rgba(12,8,6,0.45)'; ctx.lineWidth = Math.max(0.8, s * 0.012);
  for (const t of [0.3, 0.62]) { ctx.beginPath(); ctx.ellipse(x, y - h * t, r * 1.05, r * 0.2, 0, 0, Math.PI); ctx.stroke(); }
  ctx.restore();
  // 铁线描边与缸体填充共用同一条贝塞尔路径：边缘严丝合缝，绝无外扩悬空细线
  ctx.save(); ctx.strokeStyle = 'rgba(14,11,9,0.82)'; ctx.lineWidth = Math.max(1.4, s * 0.022); ctx.lineJoin = 'round'; ctx.beginPath(); body(ctx); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#15100d'; ctx.beginPath(); ctx.ellipse(x, y - h, rr, rr * 0.27, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(120,100,80,0.55)'; ctx.lineWidth = Math.max(0.8, s * 0.012); ctx.beginPath(); ctx.ellipse(x, y - h, rr, rr * 0.27, 0, 0, 6.2832); ctx.stroke();
  lidCone(ctx, x, y - h, s, rr, seed);
  if (o.haze > 0) softBlob(ctx, x, y - h * 0.5, r * 1.4, h * 0.75, '#dfe2d6', o.haze, 0);
}
function rows(ctx) {
  const Zs = [16.5, 13, 10, 7.6], Xs = [1.5, 3.2, 4.9, 6.6];
  Zs.forEach((Z, ri) => {
    const s = F / Z, y = YH + F * HC / Z;
    for (const ax of Xs) for (const sd of [-1, 1]) jar(ctx, 960 + F * sd * ax / Z, y, s, { seed: ri * 20 + ax * 10 + (sd > 0 ? 5 : 0), haze: ri === 0 ? 0.22 : ri === 1 ? 0.12 : 0 });
    if (ri < 3) mist(ctx, W, [y - 1.1 * s, y - 0.2 * s], { color: '#e8e8da', alpha: 0.16, count: 10, seed: 40 + ri, rxMin: 160, rxMax: 420, ryMin: 8, ryMax: 20 });
  });
}
function fore(ctx) {
  // 敞口深棕陶缸 + 陈年香醋
  const Z = 4.9, s = F / Z, x = 960 - 1.3 * s, y = YH + F * HC / Z, h = 1.15 * s, r = 0.62 * s, rr = 0.52 * s;
  ctx.fillStyle = 'rgba(14,18,16,0.4)'; ctx.beginPath(); ctx.ellipse(x + r * 0.35, y - s * 0.02, r * 1.3, r * 0.3, 0, 0, 6.2832); ctx.fill();
  const body = (c) => jarBody(c, x, y, s);
  wash(ctx, body, { grad: { x0: x - r, y0: 0, x1: x + r, y1: 0, stops: [[0, '#2a1810', 1], [0.2, '#6a4630', 1], [0.42, '#46291b', 1], [0.74, '#26160f', 1], [1, '#160d09', 1]] }, alpha: 0.98, layers: 2, seed: 61, mottle: 0.42 });
  ctx.save(); ctx.beginPath(); body(ctx); ctx.clip();
  softBlob(ctx, x - r * 0.44, y - h * 0.52, r * 0.2, h * 0.32, '#c8a888', 0.34, 0);
  softBlob(ctx, x + r * 0.5, y - h * 0.5, r * 0.26, h * 0.36, '#3a5a50', 0.2, 0);
  ctx.strokeStyle = 'rgba(12,8,6,0.45)'; ctx.lineWidth = s * 0.012;
  for (const t of [0.28, 0.58]) { ctx.beginPath(); ctx.ellipse(x, y - h * t, r * 1.05, r * 0.2, 0, 0, Math.PI); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(14,11,9,0.82)'; ctx.lineWidth = s * 0.022; ctx.lineJoin = 'round'; ctx.beginPath(); body(ctx); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#1a100b'; ctx.beginPath(); ctx.ellipse(x, y - h, rr, rr * 0.28, 0, 0, 6.2832); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y - h, rr * 0.96, rr * 0.26, 0, 0, 6.2832); ctx.clip();
  const vy = y - h + rr * 0.06;
  ctx.fillStyle = lin(ctx, x - rr, vy - 20, x + rr, vy + 20, [[0, '#2c0d08'], [0.35, '#6b1c10'], [0.6, '#8a2a16'], [1, '#3a100a']]);
  ctx.beginPath(); ctx.ellipse(x, vy, rr * 0.98, rr * 0.27, 0, 0, 6.2832); ctx.fill();
  softBlob(ctx, x - rr * 0.3, vy - rr * 0.06, rr * 0.4, rr * 0.1, '#f0b890', 0.35, 0);
  softBlob(ctx, x + rr * 0.25, vy + rr * 0.05, rr * 0.3, rr * 0.07, '#ffd9b0', 0.22, 0);
  const rnd = mulberry32(71);
  for (let i = 0; i < 26; i++) {
    const a = rnd() * 6.2832, dd = rnd() * rr * 0.5, px = x - rr * 0.42 + Math.cos(a) * dd * 0.7, py = vy + Math.sin(a) * dd * 0.22;
    ctx.fillStyle = ['#2a1a10', '#3c2616', '#1c120b'][Math.floor(rnd() * 3)];
    ctx.beginPath(); ctx.ellipse(px, py, rr * (0.06 + rnd() * 0.07), rr * (0.025 + rnd() * 0.03), rnd() * 3, 0, 6.2832); ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = '#6a4a36'; ctx.lineWidth = s * 0.03; ctx.beginPath(); ctx.ellipse(x, y - h, rr, rr * 0.28, 0, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = 'rgba(220,190,150,0.5)'; ctx.lineWidth = s * 0.01; ctx.beginPath(); ctx.ellipse(x, y - h, rr * 0.97, rr * 0.27, 0, 0.15, 2.6); ctx.stroke();
  // 长柄木制翻醅耙斜倚缸沿
  const A = [x + rr * 0.45, y - h * 0.95], M = [x + rr + 6, y - h - 8], B = [x + rr + 1.9 * s, y - h - 0.18 * s];
  ribbon(ctx, [A, M, B], s * 0.075, s * 0.06, { color: '#7a5a36', seed: 77, outline: 1.4, outlineColor: '#2a1c10', jitter: 0.2 });
  inkLine(ctx, [[A[0], A[1] - s * 0.02], [M[0], M[1] - s * 0.02], [B[0], B[1] - s * 0.02]], { w: s * 0.012, color: '#d8b88a', alpha: 0.5, seed: 78, taper: 0.2 });
  // 青石矮桌
  const z0 = 4.6, z1 = 5.7, xa = 1.0, xb = 3.5, th = 0.78;
  const f0 = P(xa, 0, z0), f1 = P(xb, 0, z0), f2 = P(xb, th, z0), f3 = P(xa, th, z0), k0 = P(xa, th, z1), k1 = P(xb, th, z1);
  ctx.fillStyle = 'rgba(14,18,16,0.36)'; ctx.beginPath(); ctx.ellipse((f0[0] + f1[0]) / 2, f0[1] + 6, (f1[0] - f0[0]) * 0.56, 26, 0, 0, 6.2832); ctx.fill();
  quad(ctx, f0, f1, f2, f3, lin(ctx, 0, f2[1], 0, f0[1], [[0, '#6e7774'], [1, '#3c4644']]));
  quad(ctx, f3, f2, k1, k0, lin(ctx, 0, k0[1], 0, f3[1], [[0, '#a9b0a6'], [1, '#8a938c']]));
  const rnd2 = mulberry32(83);
  ctx.save(); poly(ctx, [f0, f1, f2, f3]); ctx.clip();
  for (let i = 0; i < 30; i++) { const px = f0[0] + rnd2() * (f1[0] - f0[0]), py = f2[1] + rnd2() * (f0[1] - f2[1]); softBlob(ctx, px, py, 20 + rnd2() * 50, 10 + rnd2() * 26, rnd2() < 0.5 ? '#2a3230' : '#9aa39a', 0.12 + rnd2() * 0.12, 0); }
  ctx.restore();
  // 石桌腿：桌面石板之下掏空，两侧留出厚重石腿，腿脚落地有压影
  const fw = f1[0] - f0[0], legTop = f0[1] - 26, lx0 = f0[0] + fw * 0.2, lx1 = f1[0] - fw * 0.2;
  ctx.fillStyle = lin(ctx, 0, legTop, 0, f0[1] + 2, [[0, '#101614'], [1, '#262e2b']]);
  ctx.beginPath(); ctx.moveTo(lx0, legTop); ctx.lineTo(lx1, legTop); ctx.lineTo(lx1 - 5, f0[1] + 2); ctx.lineTo(lx0 + 5, f0[1] + 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(8,12,11,0.75)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx0, legTop); ctx.lineTo(lx0 + 5, f0[1] + 2); ctx.moveTo(lx1, legTop); ctx.lineTo(lx1 - 5, f0[1] + 2); ctx.stroke();
  softBlob(ctx, (lx0 + lx1) / 2, f0[1] - 4, (lx1 - lx0) * 0.62, 12, '#0a0e0d', 0.5, 0);
  for (const sd of [0, 1]) { const px = sd ? (lx1 + f1[0]) / 2 : (f0[0] + lx0) / 2; softBlob(ctx, px, f0[1] - 3, fw * 0.12, 9, '#0a0e0d', 0.45, 0); }
  // 石面质感：桌面凿痕、斑点与受光前沿
  ctx.save(); poly(ctx, [f3, f2, k1, k0]); ctx.clip();
  for (let i = 0; i < 46; i++) { const u = rnd2(), v = rnd2(), px = f3[0] + (f2[0] - f3[0]) * u, py = f3[1] + (k0[1] - f3[1]) * v; ctx.fillStyle = rnd2() < 0.55 ? 'rgba(30,36,34,0.28)' : 'rgba(226,230,220,0.22)'; ctx.beginPath(); ctx.ellipse(px, py, 1.5 + rnd2() * 4, 0.8 + rnd2() * 1.6, 0, 0, 6.2832); ctx.fill(); }
  for (let i = 0; i < 9; i++) { const u = 0.06 + rnd2() * 0.88, px = f3[0] + (f2[0] - f3[0]) * u, py = f3[1] + (k0[1] - f3[1]) * (0.25 + rnd2() * 0.5); inkLine(ctx, [[px, py], [px + 10 + rnd2() * 22, py + (rnd2() - 0.5) * 3]], { w: 1.1, color: '#2a3230', alpha: 0.35, seed: 120 + i, taper: 1 }); }
  ctx.restore();
  seg2(ctx, [f3[0] + 2, f3[1] + 2], [f2[0] - 2, f2[1] + 2], 'rgba(238,242,232,0.45)', 1.6);
  inkLine(ctx, [f3, f2], { w: 2.4, color: '#1c2422', alpha: 0.7, seed: 84, taper: 0.1 });
  inkLine(ctx, [f2, k1], { w: 2, color: '#1c2422', alpha: 0.6, seed: 85, taper: 0.1 });
  inkLine(ctx, [f3, k0], { w: 2, color: '#1c2422', alpha: 0.6, seed: 86, taper: 0.1 });
  inkLine(ctx, [f0, f3], { w: 2.4, color: '#1c2422', alpha: 0.7, seed: 87, taper: 0.1 });
  inkLine(ctx, [f1, f2], { w: 2.4, color: '#1c2422', alpha: 0.7, seed: 88, taper: 0.1 });
  inkLine(ctx, [[f0[0] + 40, f0[1] - 26], [f1[0] - 40, f0[1] - 26]], { w: 1.6, color: '#1c2422', alpha: 0.4, seed: 89, taper: 0.1 });
  // 白瓷试醋小碟
  const dx = 1320, dy = 806;
  ctx.fillStyle = 'rgba(16,20,18,0.3)'; ctx.beginPath(); ctx.ellipse(dx + 6, dy + 6, 66, 18, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = lin(ctx, dx - 62, 0, dx + 62, 0, [[0, '#f4f1e6'], [0.6, '#e6e2d4'], [1, '#b8b6a8']]); ctx.beginPath(); ctx.ellipse(dx, dy, 62, 18, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#c9c7b8'; ctx.beginPath(); ctx.ellipse(dx, dy - 2, 54, 14, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = lin(ctx, dx - 46, 0, dx + 46, 0, [[0, '#5a180e'], [0.5, '#8e2c16'], [1, '#4a120a']]); ctx.beginPath(); ctx.ellipse(dx, dy - 2, 46, 11, 0, 0, 6.2832); ctx.fill();
  softBlob(ctx, dx - 14, dy - 4, 20, 4, '#ffd9b0', 0.5, 0);
  ctx.strokeStyle = 'rgba(40,52,70,0.55)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(dx, dy, 60, 17, 0, 0, 6.2832); ctx.stroke();
  // 粗陶提醋勺
  const lx = 1470, ly = 800;
  ctx.fillStyle = 'rgba(16,20,18,0.28)'; ctx.beginPath(); ctx.ellipse(lx + 4, ly + 6, 40, 12, 0, 0, 6.2832); ctx.fill();
  ribbon(ctx, [[lx + 30, ly - 2], [lx + 80, ly - 12], [lx + 128, ly - 26]], 9, 6, { color: '#6a4a34', seed: 91, outline: 1.2, outlineColor: '#22140c', jitter: 0.2 });
  ctx.fillStyle = lin(ctx, lx - 36, 0, lx + 36, 0, [[0, '#3a2a20'], [0.4, '#7a5a42'], [1, '#2a1c14']]); ctx.beginPath(); ctx.ellipse(lx, ly, 36, 12, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#1c120c'; ctx.beginPath(); ctx.ellipse(lx, ly - 2, 30, 9, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#7a2414'; ctx.beginPath(); ctx.ellipse(lx, ly - 1, 26, 7, 0, 0, 6.2832); ctx.fill();
  softBlob(ctx, lx - 8, ly - 2, 10, 2.4, '#ffd9b0', 0.45, 0);
  ctx.strokeStyle = 'rgba(20,12,8,0.7)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(lx, ly, 36, 12, 0, 0, 6.2832); ctx.stroke();
  // 扎红布封口的陶醋坛
  const jx = 1650, jy = 812, js = 100, jh = 1.15 * js, jrr = 0.52 * js;
  ctx.fillStyle = 'rgba(14,18,16,0.34)'; ctx.beginPath(); ctx.ellipse(jx + 20, jy - 2, 78, 18, 0, 0, 6.2832); ctx.fill();
  wash(ctx, (c) => jarBody(c, jx, jy, js), { grad: { x0: jx - 62, y0: 0, x1: jx + 62, y1: 0, stops: [[0, '#2a1810', 1], [0.22, '#6a4630', 1], [0.45, '#46291b', 1], [1, '#160d09', 1]] }, alpha: 0.98, layers: 2, seed: 95, mottle: 0.42 });
  ctx.save(); ctx.beginPath(); jarBody(ctx, jx, jy, js); ctx.clip(); softBlob(ctx, jx - 26, jy - jh * 0.5, 12, jh * 0.3, '#c8a888', 0.32, 0); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(14,11,9,0.82)'; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); jarBody(ctx, jx, jy, js); ctx.stroke(); ctx.restore();
  ctx.fillStyle = lin(ctx, jx - jrr, 0, jx + jrr, 0, [[0, '#8e2a1c'], [0.4, '#b8402a'], [1, '#6a1a10']]);
  ctx.beginPath(); ctx.moveTo(jx - jrr * 1.12, jy - jh + jrr * 0.24); ctx.quadraticCurveTo(jx - jrr * 0.9, jy - jh - jrr * 0.5, jx, jy - jh - jrr * 0.52); ctx.quadraticCurveTo(jx + jrr * 0.9, jy - jh - jrr * 0.5, jx + jrr * 1.12, jy - jh + jrr * 0.24); ctx.quadraticCurveTo(jx + jrr * 0.6, jy - jh + jrr * 0.52, jx + jrr * 0.2, jy - jh + jrr * 0.3); ctx.quadraticCurveTo(jx - jrr * 0.3, jy - jh + jrr * 0.56, jx - jrr * 1.12, jy - jh + jrr * 0.24); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d8c08a'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(jx, jy - jh + jrr * 0.04, jrr * 1.02, jrr * 0.2, 0, 0, 6.2832); ctx.stroke();
}

export default {
  async draw(ctx) {
    sky(ctx); far(ctx); trees(ctx); yard(ctx); sideWalls(ctx); ground(ctx); rows(ctx); fore(ctx);
    mist(ctx, W, [430, 500], { color: '#f2efe2', alpha: 0.3, count: 12, seed: 51, rxMin: 180, rxMax: 420, ryMin: 10, ryMax: 26 });
    softBlob(ctx, 560, 240, 760, 420, '#fff0cf', 0.26, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 16, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.4, color: '#161a16' });
  }
};
