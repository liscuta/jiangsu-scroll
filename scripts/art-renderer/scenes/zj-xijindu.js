// 江左补卷录 · 京口云山 —— 西津渡千年古渡与昭关石塔（暮雾江阶）
// 空镜见人：绝无人物；绝无文字、匾额、印章、签名、水印
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade, mixHex } from '../lib/paper.js';
import { softBlob, mist, inkLine, wash, gongbiMountain } from '../lib/gongbi.js';

const W = 1920, H = 1080, F = 1100, YH = 620, HC = 2.6, RW = 2.4;
const ZP = 12.5, ZP2 = 14.2, BX = 2.3, AX = 1.35, SPY = 2.0, TOPY = 3.8;
const STEP0 = 4.5, STEPL = 1.0, RISE = 0.14, LAND = 10.5, LANDY = RISE * 6;
const P = (X, Y, Z) => [960 + F * X / Z, YH + F * (HC - Y) / Z];
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, a, b, c, d, fill) => { poly(ctx, [a, b, c, d]); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const seg = (ctx, a, b, c, w, al) => { ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); };
// 地面高度：近处石阶上行至石塔平台，塔后顺坡下行至江边
function gY(Z) {
  if (Z < STEP0) return 0;
  if (Z < LAND) return RISE * (Math.floor((Z - STEP0) / STEPL) + 1);
  if (Z < ZP2) return LANDY;
  return LANDY - 0.1 * (Z - ZP2);
}
const gP = (X, Z) => P(X, gY(Z), Z);
const brick = (z, t) => mixHex('#465256', '#93a09c', Math.max(0, Math.min(1, (z - 3) / 14 + (t || 0))));

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, YH, [[0, '#b9c4c2'], [0.4, '#cdd2c8'], [0.75, '#e0d8c2'], [1, '#ecd9b4']]);
  ctx.fillRect(0, 0, W, YH + 4);
  softBlob(ctx, 960, 520, 620, 300, '#f8e4b8', 0.55, 0, 'screen');
  softBlob(ctx, 960, 90, 760, 300, '#9fb0b0', 0.3, 0);
  mist(ctx, W, [180, 480], { color: '#eceee4', alpha: 0.4, count: 18, seed: 3, rxMin: 220, rxMax: 520, ryMin: 18, ryMax: 50 });
}
function sail(ctx, x, y, s) {
  ctx.fillStyle = 'rgba(46,58,60,0.75)'; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.7, y + s * 0.22); ctx.lineTo(x - s * 0.7, y + s * 0.22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(232,226,208,0.82)'; ctx.beginPath(); ctx.moveTo(x - s * 0.08, y - s * 0.05); ctx.lineTo(x - s * 0.08, y - s * 1.7); ctx.lineTo(x + s * 0.8, y - s * 0.12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(46,58,60,0.4)'; ctx.beginPath(); ctx.moveTo(x - s * 0.08, y - s * 0.05); ctx.lineTo(x - s * 0.08, y - s * 1.7); ctx.lineTo(x + s * 0.1, y - s * 0.9); ctx.closePath(); ctx.fill();
}
// 透过券洞远望：江雾轻锁的长江与渡口帆影
function river(ctx) {
  gongbiMountain(ctx, [[700, 590], [800, 574], [900, 582], [1010, 568], [1120, 580], [1230, 592]], { base: YH + 2, seed: 5, alpha: 0.5, top: '#7a8a8a', mid: '#9aa8a4', ochre: '#b9bfb4', foot: '#d4d6cc', cun: 0.2, gold: 0, line: 0.15, moss: 0, warm: 0.1 });
  gongbiMountain(ctx, [[760, 600], [860, 590], [960, 596], [1060, 588], [1180, 600]], { base: YH + 2, seed: 6, alpha: 0.45, top: '#6f8284', mid: '#93a3a0', ochre: '#b4bcb2', foot: '#cfd4ca', cun: 0.2, gold: 0, line: 0.15, moss: 0, warm: 0.1 });
  ctx.fillStyle = lin(ctx, 0, YH, 0, 760, [[0, '#c6cec8'], [0.4, '#9caeac'], [1, '#7a8a8a']]);
  ctx.fillRect(0, YH, W, 150);
  const rnd = mulberry32(21);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 240; i++) {
    const t = rnd(), y = YH + 3 + t * t * 130, x = 680 + rnd() * 560, len = (8 + rnd() * 30) * (0.5 + t);
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(250,246,232,' + (0.1 + rnd() * 0.22) + ')' : 'rgba(60,80,84,' + (0.06 + rnd() * 0.12) + ')';
    ctx.lineWidth = 0.6 + t * 1.2; ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y); ctx.stroke();
  }
  ctx.restore();
  sail(ctx, 902, 634, 13); sail(ctx, 1012, 662, 18); sail(ctx, 958, 620, 8);
  mist(ctx, W, [600, 650], { color: '#eef0e6', alpha: 0.5, count: 12, seed: 9, x0: 700, x1: 1220, rxMin: 120, rxMax: 300, ryMin: 8, ryMax: 22 });
}
function farLane(ctx) {
  const a = gP(-RW, ZP2), b = gP(RW, ZP2), c = gP(RW, 34), d = gP(-RW, 34);
  quad(ctx, a, b, c, d, lin(ctx, 0, a[1], 0, c[1], [[0, '#5d6868'], [1, '#a8b2ac']]));
  for (let z = ZP2 + 1.6; z < 34; z += 1.6) {
    seg(ctx, gP(-RW, z), gP(RW, z), 'rgba(20,26,28,0.3)', 1.2);
    seg(ctx, gP(-RW, z - 0.12), gP(RW, z - 0.12), 'rgba(230,232,224,0.3)', 1);
  }
  for (const s of [-1, 1]) {
    const X = s * RW, a2 = P(X, gY(ZP2), ZP2), b2 = P(X, gY(60), 60), c2 = P(X, 4.0, 60), d2 = P(X, 4.0, ZP2);
    quad(ctx, a2, b2, c2, d2, lin(ctx, 0, a2[1], 0, c2[1], [[0, '#7f8b89'], [1, '#b9c2bc']]));
    for (let Y = 0.4; Y < 4; Y += 0.4) seg(ctx, P(X, Y + gY(ZP2), ZP2), P(X, Y + gY(60), 60), 'rgba(30,40,42,0.14)', 1);
    seg(ctx, d2, c2, '#39464a', 3);
  }
  mist(ctx, W, [640, 740], { color: '#eef0e8', alpha: 0.45, count: 14, seed: 12, x0: 700, x1: 1220, rxMin: 90, rxMax: 240, ryMin: 8, ryMax: 20 });
}
// 雕花砖拱门（纯纹样，无文字）
function doorArch(ctx, side, d) {
  const X = side * RW, zc = (d.z0 + d.z1) / 2, r = (d.z1 - d.z0) / 2, sp = d.h - r;
  const arcPts = (rr, n) => { const o = []; for (let i = 0; i <= n; i++) { const a = Math.PI - (i / n) * Math.PI; o.push(P(X, sp + rr * Math.sin(a), zc + rr * Math.cos(a))); } return o; };
  const inner = arcPts(r, 14), outer = arcPts(r + 0.28, 14);
  poly(ctx, [P(X, gY(d.z0), d.z0), ...inner, P(X, gY(d.z1), d.z1)]);
  ctx.fillStyle = '#161c1e'; ctx.fill();
  const m = P(X, sp * 0.5, zc);
  softBlob(ctx, m[0], m[1], 60, 90, '#e8a850', 0.16, 0);
  poly(ctx, [...outer, ...inner.slice().reverse()]);
  ctx.fillStyle = '#8b948f'; ctx.fill();
  for (let i = 0; i <= 14; i++) seg(ctx, outer[i], inner[i], 'rgba(24,30,32,0.5)', 1);
  inkLine(ctx, outer, { w: 1.6, color: '#1c2426', alpha: 0.7, seed: 5, taper: 0.1 });
  inkLine(ctx, inner, { w: 2, color: '#12181a', alpha: 0.8, seed: 6, taper: 0.1 });
  // 门框条石
  for (const z of [d.z0, d.z1]) seg(ctx, P(X, gY(z), z), P(X, sp, z), 'rgba(24,30,32,0.6)', 1.4);
}
function wallBay(ctx, side, z0, z1, h, o) {
  o = o || {};
  const X = side * RW, seed = o.seed || 1;
  const a = P(X, gY(z0), z0), b = P(X, gY(z1), z1), c = P(X, h, z1), d = P(X, h, z0);
  ctx.save();
  poly(ctx, [a, b, c, d]);
  ctx.fillStyle = lin(ctx, 0, d[1], 0, a[1], [[0, brick(z0, o.light)], [1, mixHex(brick(z0, o.light), '#20282a', 0.38)]]);
  ctx.fill(); ctx.clip();
  const rnd = mulberry32(seed);
  for (let Y = 0.55; Y < h; Y += 0.23) {
    seg(ctx, P(X, Y, z0), P(X, Y, z1), 'rgba(18,24,26,0.34)', 1.1);
    seg(ctx, P(X, Y + 0.03, z0), P(X, Y + 0.03, z1), 'rgba(214,216,206,0.16)', 0.8);
    for (let z = z0 + (Math.round(Y / 0.23) % 2) * 0.3; z < z1; z += 0.6) seg(ctx, P(X, Y, z), P(X, Y + 0.23, z), 'rgba(18,24,26,0.26)', 1);
  }
  for (let i = 0; i < 24; i++) {
    const z = z0 + rnd() * (z1 - z0), p = P(X, rnd() * h, z);
    softBlob(ctx, p[0], p[1], (20 + rnd() * 60) * 4 / z, (14 + rnd() * 40) * 4 / z, rnd() < 0.5 ? '#2c3638' : '#aab4ae', 0.1 + rnd() * 0.12, 0);
  }
  poly(ctx, [P(X, gY(z0), z0), P(X, gY(z1), z1), P(X, 0.55, z1), P(X, 0.55, z0)]);
  ctx.fillStyle = mixHex('#7e8682', '#39424a', 0.35); ctx.fill();
  seg(ctx, P(X, 0.55, z0), P(X, 0.55, z1), 'rgba(18,24,26,0.6)', 1.6);
  poly(ctx, [P(X, h - 0.9, z0), P(X, h - 0.9, z1), c, d]); ctx.fillStyle = 'rgba(14,20,22,0.34)'; ctx.fill();
  if (o.door) doorArch(ctx, side, o.door);
  ctx.restore();
  // 挑檐瓦顶
  const Xo = side * (RW - 0.62), q = [P(X, h + 0.12, z0), P(X, h + 0.12, z1), P(Xo, h - 0.3, z1), P(Xo, h - 0.3, z0)];
  poly(ctx, q); ctx.fillStyle = lin(ctx, 0, q[0][1], 0, q[3][1], [[0, '#27323a'], [1, '#3d4a52']]); ctx.fill();
  ctx.save(); poly(ctx, q); ctx.clip(); ctx.strokeStyle = 'rgba(10,14,18,0.55)'; ctx.lineWidth = 1.6;
  for (let z = z0; z <= z1; z += 0.22) { const p = P(X, h + 0.12, z), r = P(Xo, h - 0.3, z); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(r[0], r[1]); ctx.stroke(); }
  ctx.restore();
  inkLine(ctx, [q[3], q[2]], { w: 3.2, color: '#161d22', alpha: 0.85, seed: seed + 2, taper: 0.1 });
  inkLine(ctx, [[q[3][0], q[3][1] - 2], [q[2][0], q[2][1] - 2]], { w: 1, color: '#aab6b8', alpha: 0.45, seed: seed + 3, taper: 0.1 });
  inkLine(ctx, [a, b], { w: 2.2, color: '#161d20', alpha: 0.6, seed: seed + 4, taper: 0.1 });
}
// 马头墙
function gable(ctx, side, Z, steps, seed) {
  const y0 = gY(Z);
  steps.forEach((st, i) => {
    const X0 = side * st[0], X1 = side * st[1], h = st[2];
    const a = P(X0, y0, Z), b = P(X1, y0, Z), c = P(X1, h, Z), d = P(X0, h, Z);
    poly(ctx, [a, b, c, d]);
    ctx.fillStyle = lin(ctx, 0, c[1], 0, a[1], [[0, '#d6d4c6'], [0.6, '#b9bcb2'], [1, '#8d9794']]); ctx.fill();
    ctx.save(); ctx.clip();
    const rnd = mulberry32(seed + i);
    for (let k = 0; k < 16; k++) { const p = P(X0 + (X1 - X0) * rnd(), y0 + rnd() * h, Z); softBlob(ctx, p[0], p[1], 30 + rnd() * 60, 40 + rnd() * 90, '#5a6664', 0.1 + rnd() * 0.1, 0); }
    ctx.restore();
    const e = 0.12, cap = [P(X0 - side * e, h + 0.2, Z), P(X1 + side * e, h + 0.2, Z), P(X1 + side * e, h - 0.06, Z), P(X0 - side * e, h - 0.06, Z)];
    poly(ctx, cap); ctx.fillStyle = '#2a343a'; ctx.fill();
    inkLine(ctx, [cap[0], cap[1]], { w: 2.2, color: '#141a1e', alpha: 0.85, seed: seed + i, taper: 0.1 });
    poly(ctx, [cap[0], P(X0 - side * 0.34, h + 0.5, Z), cap[3]]); ctx.fillStyle = '#2a343a'; ctx.fill();
    inkLine(ctx, [a, b], { w: 1.6, color: '#1c2426', alpha: 0.5, seed: seed + i + 9, taper: 0.1 });
  });
}
// 昭关石塔：四柱石券门洞 + 覆钵塔身 + 十三天相轮 + 铜刹（绝无文字）
function pagoda(ctx) {
  const s = F / ZP, X = (x) => 960 + x * s, Y = (y) => YH + F * (HC - y) / ZP;
  const yb = Y(gY(ZP)), ysp = Y(SPY), yt = Y(TOPY), yat = ysp - AX * s;
  const arcPts = (Z, n) => { const o = []; for (let i = 0; i <= n; i++) { const a = Math.PI - (i / n) * Math.PI; o.push(P(AX * Math.cos(a), SPY + AX * Math.sin(a), Z)); } return o; };
  poly(ctx, [...arcPts(ZP, 16), ...arcPts(ZP2, 16).reverse()]);
  ctx.fillStyle = lin(ctx, 0, yat, 0, ysp, [[0, '#39423f'], [1, '#565f5b']]); ctx.fill();
  for (const sd of [-1, 1]) {
    poly(ctx, [P(sd * AX, gY(ZP), ZP), P(sd * AX, gY(ZP2), ZP2), P(sd * AX, SPY, ZP2), P(sd * AX, SPY, ZP)]);
    ctx.fillStyle = sd < 0 ? '#6a726c' : '#4c5552'; ctx.fill();
  }
  const body = (c) => { c.moveTo(X(-BX), yb); c.lineTo(X(BX), yb); c.lineTo(X(BX), yt); c.lineTo(X(-BX), yt); c.closePath(); };
  const arch = (c) => { c.moveTo(X(-AX), yb + 2); c.lineTo(X(-AX), ysp); c.arc(X(0), ysp, AX * s, Math.PI, 0); c.lineTo(X(AX), yb + 2); c.closePath(); };
  wash(ctx, (c) => { body(c); arch(c); }, { grad: { x0: X(-BX), y0: yt, x1: X(BX), y1: yb, stops: [[0, '#9aa096', 1], [0.5, '#7d857e', 1], [1, '#58615e', 1]] }, alpha: 0.97, layers: 2, seed: 7, mottle: 0.45 });
  ctx.save(); ctx.beginPath(); body(ctx); arch(ctx); ctx.clip();
  const rnd = mulberry32(53);
  for (let Yv = gY(ZP) + 0.3; Yv < TOPY; Yv += 0.3) seg(ctx, [X(-BX), Y(Yv)], [X(BX), Y(Yv)], 'rgba(26,32,30,0.28)', 1.1);
  for (let Yv = gY(ZP); Yv < TOPY - 0.3; Yv += 0.3) for (let x = -BX + (Math.round(Yv / 0.3) % 2) * 0.3; x < BX; x += 0.6) seg(ctx, [X(x), Y(Yv)], [X(x), Y(Yv + 0.3)], 'rgba(26,32,30,0.22)', 1);
  for (let i = 0; i < 40; i++) { const x = (rnd() * 2 - 1) * BX, y = gY(ZP) + rnd() * (TOPY - gY(ZP)); softBlob(ctx, X(x), Y(y), 14 + rnd() * 34, 10 + rnd() * 26, rnd() < 0.6 ? '#4d6450' : '#2c3634', 0.14 + rnd() * 0.16, 0); }
  for (let i = 0; i < 22; i++) { const x = (rnd() * 2 - 1) * BX, y = gY(ZP) + rnd() * (TOPY - gY(ZP)), L = 20 + rnd() * 60; inkLine(ctx, [[X(x), Y(y)], [X(x) + L * 0.3, Y(y) + L * 0.6], [X(x) + L * 0.2, Y(y) + L]], { w: 1 + rnd(), color: '#1e2624', alpha: 0.3 + rnd() * 0.25, seed: 60 + i, jitter: 0.8, taper: 1 }); }
  ctx.restore();
  // 券脸石
  ctx.strokeStyle = '#a7ad9f'; ctx.lineWidth = 0.26 * s; ctx.beginPath(); ctx.arc(X(0), ysp, (AX + 0.13) * s, Math.PI, 0); ctx.stroke();
  ctx.strokeStyle = 'rgba(30,36,34,0.55)'; ctx.lineWidth = 1.2;
  for (let i = 0; i <= 18; i++) { const a = Math.PI - (i / 18) * Math.PI, c = Math.cos(a), sn = Math.sin(a); ctx.beginPath(); ctx.moveTo(X(0) + c * AX * s, ysp - sn * AX * s); ctx.lineTo(X(0) + c * (AX + 0.26) * s, ysp - sn * (AX + 0.26) * s); ctx.stroke(); }
  for (const sd of [-1, 1]) { const x0 = X(sd * AX) - (sd < 0 ? 0.26 * s : 0); ctx.fillStyle = '#9aa095'; ctx.fillRect(x0, ysp - 2, 0.26 * s, yb - ysp + 2); ctx.strokeStyle = 'rgba(30,36,34,0.5)'; ctx.strokeRect(x0, ysp - 2, 0.26 * s, yb - ysp + 2); }
  ctx.strokeStyle = 'rgba(22,28,26,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(0), ysp, AX * s, Math.PI, 0); ctx.stroke();
  ctx.strokeStyle = 'rgba(22,28,26,0.6)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(X(0), ysp, (AX + 0.26) * s, Math.PI, 0); ctx.stroke();
  // 券上雕花带（莲瓣纹样，绝无文字）
  const fy0 = Y(TOPY - 0.42), fy1 = Y(TOPY - 0.14), fh = Math.abs(fy1 - fy0), ftop = Math.min(fy0, fy1);
  ctx.fillStyle = 'rgba(40,48,46,0.22)'; ctx.fillRect(X(-BX), ftop, BX * 2 * s, fh);
  ctx.strokeStyle = 'rgba(28,34,32,0.5)'; ctx.lineWidth = 1.1; ctx.strokeRect(X(-BX) + 1, ftop, BX * 2 * s - 2, fh);
  for (let x = -BX + 0.18; x < BX - 0.1; x += 0.36) {
    const cx = X(x + 0.12), cy = (fy0 + fy1) / 2, r = fh * 0.34;
    ctx.beginPath(); ctx.moveTo(cx - r, cy + r * 0.7); ctx.quadraticCurveTo(cx - r * 0.9, cy - r * 0.9, cx, cy - r); ctx.quadraticCurveTo(cx + r * 0.9, cy - r * 0.9, cx + r, cy + r * 0.7); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy + r * 0.9, r * 0.28, 0, 6.2832); ctx.stroke();
  }
  ctx.fillStyle = '#b3b7a8'; ctx.fillRect(X(-BX) - 6, yt - 3, BX * 2 * s + 12, 9);
  ctx.fillStyle = 'rgba(26,32,30,0.45)'; ctx.fillRect(X(-BX) - 6, yt + 6, BX * 2 * s + 12, 3);
  inkLine(ctx, [[X(-BX), yb], [X(-BX), yt]], { w: 2.4, color: '#161c1c', alpha: 0.75, seed: 71, taper: 0.1 });
  inkLine(ctx, [[X(BX), yb], [X(BX), yt]], { w: 2.4, color: '#161c1c', alpha: 0.75, seed: 72, taper: 0.1 });
  // 须弥座
  const tiers = [[1.78, 0.16, '#9da397'], [1.62, 0.2, '#868d84'], [1.74, 0.14, '#a4aa9d'], [1.52, 0.25, '#8a9188']];
  let yy = yt - 9;
  for (const t of tiers) { const hpx = t[1] * s; ctx.fillStyle = t[2]; ctx.fillRect(X(-t[0]), yy - hpx, t[0] * 2 * s, hpx + 1); ctx.strokeStyle = 'rgba(28,34,32,0.5)'; ctx.lineWidth = 1; ctx.strokeRect(X(-t[0]), yy - hpx, t[0] * 2 * s, hpx); yy -= hpx; }
  // 覆钵塔身
  const yB = yy, yT = Y(TOPY + 2.05), hh = yB - yT;
  const stupa = (c) => { c.moveTo(X(-1.22), yB); c.bezierCurveTo(X(-1.5), yB - hh * 0.36, X(-1.38), yB - hh * 0.82, X(-0.56), yT + 4); c.lineTo(X(0.56), yT + 4); c.bezierCurveTo(X(1.38), yB - hh * 0.82, X(1.5), yB - hh * 0.36, X(1.22), yB); c.closePath(); };
  wash(ctx, stupa, { grad: { x0: X(-1.5), y0: yT, x1: X(1.5), y1: yB, stops: [[0, '#a9ae9f', 1], [0.45, '#868d83', 1], [1, '#545d5a', 1]] }, alpha: 0.97, layers: 2, seed: 9, mottle: 0.45 });
  ctx.save(); ctx.beginPath(); stupa(ctx); ctx.clip();
  for (let i = 0; i < 26; i++) { const x = (rnd() * 2 - 1) * 1.4, y = yB - rnd() * hh; softBlob(ctx, X(x), y, 12 + rnd() * 30, 10 + rnd() * 24, rnd() < 0.6 ? '#4d6450' : '#2c3634', 0.14 + rnd() * 0.16, 0); }
  for (let i = 0; i < 14; i++) { const x = (rnd() * 2 - 1) * 1.3, y = yB - rnd() * hh, L = 16 + rnd() * 46; inkLine(ctx, [[X(x), y], [X(x) + L * 0.3, y + L * 0.6], [X(x) + L * 0.15, y + L]], { w: 1 + rnd(), color: '#1e2624', alpha: 0.3 + rnd() * 0.25, seed: 90 + i, jitter: 0.8, taper: 1 }); }
  ctx.strokeStyle = 'rgba(28,34,32,0.4)'; ctx.lineWidth = 1.4;
  for (const t of [0.18, 0.28]) { ctx.beginPath(); ctx.ellipse(X(0), yB - hh * t, 1.42 * s, 0.09 * s, 0, 0, Math.PI); ctx.stroke(); }
  // 受光浅灰青 / 背光深青灰：覆钵瓶肚的立体明暗
  softBlob(ctx, X(-0.7), yB - hh * 0.58, 0.5 * s, hh * 0.44, '#dfe4d6', 0.42, 0);
  softBlob(ctx, X(-0.3), yB - hh * 0.76, 0.26 * s, hh * 0.26, '#eef0e4', 0.22, 0);
  softBlob(ctx, X(1.0), yB - hh * 0.42, 0.62 * s, hh * 0.66, '#222c2a', 0.58, 0);
  softBlob(ctx, X(0), yB - hh * 0.06, 1.3 * s, 0.12 * s, '#1f2826', 0.4, 0);
  ctx.restore();
  ctx.strokeStyle = 'rgba(20,26,24,0.75)'; ctx.lineWidth = 2.2; ctx.beginPath(); stupa(ctx); ctx.stroke();
  // 十三天相轮
  const yR0 = yT + 2, yR1 = Y(TOPY + 3.55), n = 13, rh = (yR0 - yR1) / n;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), hw = (0.56 - 0.32 * t) * s, cy = yR0 - (i + 0.5) * rh;
    ctx.fillStyle = mixHex('#8d948a', '#5a625f', t * 0.5);
    ctx.beginPath(); ctx.ellipse(X(0), cy, hw, rh * 0.56, 0, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(24,30,28,0.6)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.strokeStyle = 'rgba(226,228,214,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(X(0), cy - rh * 0.12, hw * 0.92, rh * 0.4, 0, Math.PI, 0); ctx.stroke();
  }
  // 铜刹
  const yF = yR1 - 4, yF2 = Y(TOPY + 4.3);
  ctx.fillStyle = '#8a6a2c'; ctx.fillRect(X(0) - 3, yF2, 6, yF - yF2 + 2);
  ctx.fillStyle = lin(ctx, X(-0.2), 0, X(0.2), 0, [[0, '#e8c66a'], [0.5, '#b98a34'], [1, '#6e4c18']]);
  ctx.beginPath(); ctx.ellipse(X(0), yF - 6, 0.2 * s, 0.26 * s, 0, 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X(0), yF - 0.4 * s, 0.13 * s, 0.17 * s, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#a07a30'; ctx.beginPath(); ctx.moveTo(X(-0.3), yF - 0.62 * s); ctx.quadraticCurveTo(X(0), yF - 0.86 * s, X(0.3), yF - 0.62 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7a5a22'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(X(0), yF - 0.8 * s); ctx.lineTo(X(0), yF2 - 6); ctx.stroke();
  // 平台栏杆
  const py = yt - 9;
  for (let x = -BX + 0.15; x <= BX - 0.15; x += 0.38) { ctx.fillStyle = '#a2a89c'; ctx.fillRect(X(x) - 2.5, py - 30, 5, 26); ctx.fillStyle = '#6c746e'; ctx.fillRect(X(x) - 3.5, py - 34, 7, 4); }
  ctx.strokeStyle = 'rgba(30,36,34,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(-BX) + 4, py - 26); ctx.lineTo(X(BX) - 4, py - 26); ctx.moveTo(X(-BX) + 4, py - 14); ctx.lineTo(X(BX) - 4, py - 14); ctx.stroke();
}
// 层层青石板古渡石阶：车辙、湿润微光
function steps(ctx) {
  const rnd = mulberry32(41), pal = ['#6a7474', '#767c76', '#5f696b', '#7d7a6e', '#586264'];
  for (let i = 0; i < 6; i++) {
    const z0 = STEP0 + i * STEPL, z1 = z0 + STEPL, top = RISE * (i + 1), bot = RISE * i, cols = 7, off = (i % 2) * 0.5;
    for (let c = -1; c < cols; c++) {
      const u0 = Math.max(0, (c + off) / cols), u1 = Math.min(1, (c + 1 + off) / cols);
      if (u1 - u0 < 0.01) continue;
      const x0 = -RW + u0 * RW * 2, x1 = -RW + u1 * RW * 2;
      quad(ctx, P(x0, top, z0), P(x1, top, z0), P(x1, top, z1), P(x0, top, z1), mixHex(pal[Math.floor(rnd() * 5)], '#262e30', rnd() * 0.22));
      quad(ctx, P(x0, bot, z0), P(x1, bot, z0), P(x1, top, z0), P(x0, top, z0), mixHex(pal[Math.floor(rnd() * 5)], '#1a2022', 0.42 + rnd() * 0.18));
    }
    // 青石勾缝：踏面竖缝 + 踏口受光高光 + 踢面暗缝
    for (let c = 0; c <= 7; c++) { const x = -RW + ((c + off) / cols) * RW * 2; if (x > -RW + 0.02 && x < RW - 0.02) seg(ctx, P(x, top, z0), P(x, top, z1), 'rgba(12,18,20,0.5)', 1.3); }
    seg(ctx, P(-RW, top, z0), P(RW, top, z0), 'rgba(232,238,228,0.5)', 1.8);
    seg(ctx, P(-RW, bot, z0), P(RW, bot, z0), 'rgba(10,14,16,0.62)', 2.2);
    seg(ctx, P(-RW, top - 0.03, z0), P(RW, top - 0.03, z0), 'rgba(10,14,16,0.3)', 1);
    for (const sd of [-1, 1]) {
      quad(ctx, P(sd * 0.5, top, z0), P(sd * 0.74, top, z0), P(sd * 0.74, top, z1), P(sd * 0.5, top, z1), 'rgba(16,22,24,0.34)');
      seg(ctx, P(sd * 0.74, top, z0), P(sd * 0.74, top, z1), 'rgba(220,232,230,0.3)', 1.2);
    }
  }
  for (let c = 0; c < 9; c++) {
    const x0 = -RW + c * RW * 2 / 9, x1 = x0 + RW * 2 / 9;
    quad(ctx, P(x0, LANDY, LAND), P(x1, LANDY, LAND), P(x1, LANDY, ZP2), P(x0, LANDY, ZP2), mixHex(pal[Math.floor(rnd() * 5)], '#2a3234', rnd() * 0.2));
  }
  // 青石麻点与水渍：真实石面质感
  const rs = mulberry32(97);
  for (let i = 0; i < 1100; i++) {
    const Z = STEP0 + rs() * (LAND - STEP0), p = gP((rs() * 2 - 1) * RW, Z), k = 5 / Z;
    ctx.fillStyle = rs() < 0.55 ? 'rgba(14,20,22,' + (0.12 + rs() * 0.24) + ')' : 'rgba(228,236,230,' + (0.1 + rs() * 0.22) + ')';
    ctx.beginPath(); ctx.ellipse(p[0], p[1], (1 + rs() * 3.4) * k, (0.6 + rs() * 1.5) * k, 0, 0, 6.2832); ctx.fill();
  }
  softBlob(ctx, 960, 950, 520, 110, '#dfe8e4', 0.16, 0);
  softBlob(ctx, 960, 830, 380, 60, '#e8e0c8', 0.14, 0);
  softBlob(ctx, 600, 930, 180, 70, '#f0a850', 0.12, 0);
  softBlob(ctx, 1300, 900, 180, 60, '#f0a850', 0.1, 0);
}
function lantern(ctx, x, y, s, hang) {
  ctx.strokeStyle = 'rgba(20,14,10,0.9)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, y - s * 1.15 - hang); ctx.lineTo(x, y - s * 1.1); ctx.stroke();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  let g = ctx.createRadialGradient(x, y, 0, x, y, s * 7);
  g.addColorStop(0, 'rgba(245,170,70,0.2)'); g.addColorStop(0.35, 'rgba(230,140,50,0.06)'); g.addColorStop(1, 'rgba(230,140,50,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 7, 0, 6.2832); ctx.fill();
  g = ctx.createRadialGradient(x, y, 0, x, y, s * 2.2);
  g.addColorStop(0, 'rgba(255,220,150,0.5)'); g.addColorStop(1, 'rgba(240,150,60,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 2.2, 0, 6.2832); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#2a1c14'; ctx.fillRect(x - s * 0.62, y - s * 1.14, s * 1.24, s * 0.2); ctx.fillRect(x - s * 0.5, y + s * 0.94, s, s * 0.18);
  const bg = ctx.createRadialGradient(x, y, s * 0.1, x, y, s * 1.1);
  bg.addColorStop(0, '#fff0c0'); bg.addColorStop(0.45, '#f2a94a'); bg.addColorStop(1, '#a85a1c');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(x - s * 0.55, y - s * 0.94); ctx.lineTo(x + s * 0.55, y - s * 0.94); ctx.quadraticCurveTo(x + s * 0.86, y, x + s * 0.46, y + s * 0.94); ctx.lineTo(x - s * 0.46, y + s * 0.94); ctx.quadraticCurveTo(x - s * 0.86, y, x - s * 0.55, y - s * 0.94); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,40,10,0.7)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - s * 0.94); ctx.lineTo(x, y + s * 0.94); ctx.moveTo(x - s * 0.3, y - s * 0.94); ctx.quadraticCurveTo(x - s * 0.5, y, x - s * 0.26, y + s * 0.94); ctx.moveTo(x + s * 0.3, y - s * 0.94); ctx.quadraticCurveTo(x + s * 0.5, y, x + s * 0.26, y + s * 0.94); ctx.stroke();
  ctx.strokeStyle = '#7a2a18'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, y + s * 1.12); ctx.lineTo(x, y + s * 1.5); ctx.stroke();
}

export default {
  async draw(ctx) {
    sky(ctx); river(ctx); farLane(ctx);
    gable(ctx, -1, 8.6, [[2.4, 3.7, 4.9], [3.7, 5.1, 5.6], [5.1, 9, 6.3]], 11);
    gable(ctx, 1, 9.2, [[2.4, 3.6, 5.3], [3.6, 5.0, 6.0], [5.0, 9, 6.7]], 12);
    wallBay(ctx, -1, 8.6, ZP, 4.3, { seed: 3 });
    wallBay(ctx, 1, 9.2, ZP, 4.2, { seed: 4 });
    wallBay(ctx, -1, 5.6, 8.6, 4.0, { seed: 5, door: { z0: 6.3, z1: 7.7, h: 2.9 } });
    wallBay(ctx, 1, 6.2, 9.2, 4.2, { seed: 6, door: { z0: 6.9, z1: 8.3, h: 3.0 } });
    wallBay(ctx, -1, 2.4, 5.6, 4.0, { seed: 7 });
    wallBay(ctx, 1, 2.4, 6.2, 4.2, { seed: 8 });
    pagoda(ctx);
    steps(ctx);
    const l1 = P(-2.05, 3.3, 5.3), l2 = P(2.05, 3.5, 6.6);
    lantern(ctx, l1[0], l1[1], 22, l1[1] - P(-2.05, 4.0, 5.3)[1] - 26);
    lantern(ctx, l2[0], l2[1], 24, l2[1] - P(2.05, 4.2, 6.6)[1] - 28);
    mist(ctx, W, [600, 700], { color: '#eef0e8', alpha: 0.22, count: 10, seed: 31, x0: 760, x1: 1160, rxMin: 100, rxMax: 260, ryMin: 8, ryMax: 20 });
    softBlob(ctx, 960, 300, 700, 380, '#f2e6cc', 0.14, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 14, strength: 0.13 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.42, color: '#141c1e' });
  }
};
