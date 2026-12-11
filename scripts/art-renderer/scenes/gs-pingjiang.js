// 江左补卷录 · 烟雨平江路 —— 姑苏水巷空镜（画面无人物、无任何文字）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade, mixHex } from '../lib/paper.js';
import { softBlob, mist, inkLine, wash, tileRoof, leaf, tree, brickField, gongbiMountain, rain, foliage } from '../lib/gongbi.js';

const W = 1920, H = 1080, HY = 470, BY = 560;
const sc = (y) => Math.max(0.03, (y - HY) / (H - HY));
const xl = (y) => 700 - (y - HY) * 400 / (H - HY);
const xr = (y) => 1220 + (y - HY) * 400 / (H - HY);
const kk = (y) => 0.24 + sc(y) * 1.5;
const fx = (y, s) => (s < 0 ? xl(y) - 26 - 30 * sc(y) : xr(y) + 26 + 30 * sc(y));
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const yTop = (x) => 372 + 150 * Math.pow(Math.min(1, Math.abs(x - 960) / 364), 1.7);
const hpt = (s, yA, yB, t, h) => { const y = yA + (yB - yA) * t; return [fx(y, s), y - h * kk(y)]; };
const bridgeBody = (c) => {
  c.moveTo(596, BY);
  for (let x = 596; x <= 1324; x += 6) c.lineTo(x, yTop(x));
  c.lineTo(1324, BY); c.lineTo(960 + 118, BY); c.arc(960, BY, 118, 0, Math.PI, true); c.closePath();
};

function lattice(ctx, q, nu, nv, col, w) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
  for (let i = 1; i < nu; i++) { const u = i / nu, a = [q[0][0] + (q[1][0] - q[0][0]) * u, q[0][1] + (q[1][1] - q[0][1]) * u], b = [q[3][0] + (q[2][0] - q[3][0]) * u, q[3][1] + (q[2][1] - q[3][1]) * u]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  for (let j = 1; j < nv; j++) { const v = j / nv, a = [q[0][0] + (q[3][0] - q[0][0]) * v, q[0][1] + (q[3][1] - q[0][1]) * v], b = [q[1][0] + (q[2][0] - q[1][0]) * v, q[1][1] + (q[2][1] - q[1][1]) * v]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.stroke();
}

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, HY + 30, [[0, '#bcd0cf'], [0.4, '#cddcd8'], [0.75, '#b9cdcb'], [1, '#9fb7b8']]);
  ctx.fillRect(0, 0, W, HY + 30);
  softBlob(ctx, 980, 110, 1000, 280, '#eef5f0', 0.6);
  softBlob(ctx, 420, 40, 520, 150, '#f6faf5', 0.4);
  softBlob(ctx, 1560, 90, 480, 140, '#e6efe9', 0.4);
}

// 苏州北寺塔：八角重檐楼阁式，细长秀丽
function pagoda(ctx, px, pb) {
  let y = pb - 26;
  for (let k = 0; k < 9; k++) {
    const w = 58 - k * 4.3, hh = 26 - k * 0.7, ew = w + 28 - k * 1.4;
    ctx.fillStyle = lin(ctx, px - w / 2, 0, px + w / 2, 0, [[0, '#c3cdc8'], [0.45, '#e4eae4'], [1, '#aab6b2']]);
    ctx.fillRect(px - w / 2, y - hh, w, hh);
    ctx.fillStyle = 'rgba(52,66,72,0.75)'; ctx.fillRect(px - 2.4, y - hh * 0.68, 4.8, hh * 0.68);
    ctx.fillStyle = 'rgba(52,66,72,0.4)'; ctx.fillRect(px - w / 2 + 4, y - hh * 0.6, 2, hh * 0.6); ctx.fillRect(px + w / 2 - 6, y - hh * 0.6, 2, hh * 0.6);
    ctx.fillStyle = '#414f56';
    ctx.beginPath(); ctx.moveTo(px - ew / 2 - 5, y - hh + 3); ctx.quadraticCurveTo(px - ew / 2 + 5, y - hh - 3, px - w / 2 + 2, y - hh - 9);
    ctx.lineTo(px + w / 2 - 2, y - hh - 9); ctx.quadraticCurveTo(px + ew / 2 - 5, y - hh - 3, px + ew / 2 + 5, y - hh + 3); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,28,32,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px - ew / 2 - 5, y - hh + 3); ctx.lineTo(px + ew / 2 + 5, y - hh + 3); ctx.stroke();
    y -= hh + 9;
  }
  ctx.fillStyle = '#3c4a51'; ctx.beginPath(); ctx.moveTo(px - 8, y + 4); ctx.lineTo(px, y - 22); ctx.lineTo(px + 8, y + 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#33414a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(px, y - 20); ctx.lineTo(px, y - 62); ctx.stroke();
  for (let i = 0; i < 5; i++) { const yy = y - 24 - i * 7, ww = 7 - i * 0.9; ctx.fillStyle = '#33414a'; ctx.fillRect(px - ww, yy, ww * 2, 2.2); }
  ctx.fillStyle = '#2c3840'; ctx.beginPath(); ctx.arc(px, y - 64, 2.6, 0, 6.2832); ctx.fill();
  softBlob(ctx, px, pb - 60, 80, 110, '#dbe6e2', 0.3);
}

function far(ctx) {
  try {
    gongbiMountain(ctx, [[-60, 268], [140, 196], [300, 240], [470, 168], [640, 236], [800, 206], [960, 250], [1120, 196], [1290, 244], [1460, 182], [1640, 236], [1800, 200], [1980, 240]],
      { base: HY + 10, alpha: 0.34, top: '#6f97a0', mid: '#8aaea8', ochre: '#b3c6bc', foot: '#cddcd8', gold: 0, line: 0.22, cun: 0.14, moss: 0, pines: 0, mistAlpha: 0.7, mistColor: '#dfe9e4', scale: 0.5, warm: 0.2 });
    gongbiMountain(ctx, [[-60, 316], [120, 250], [260, 284], [400, 226], [540, 276], [680, 250], [820, 296], [960, 262], [1100, 300], [1240, 232], [1400, 284], [1560, 244], [1720, 296], [1980, 262]],
      { base: HY + 12, alpha: 0.44, top: '#5c8890', mid: '#7ba39c', ochre: '#a9bfb4', foot: '#c9d9d4', gold: 0, line: 0.3, cun: 0.18, moss: 0, pines: 0, mistAlpha: 0.8, mistColor: '#dde8e3', scale: 0.55, warm: 0.2 });
    gongbiMountain(ctx, [[-60, 366], [160, 330], [330, 360], [520, 312], [700, 356], [900, 334], [1080, 362], [1300, 318], [1500, 356], [1700, 330], [1980, 360]],
      { base: HY + 14, alpha: 0.5, top: '#4d7a84', mid: '#6f9a94', ochre: '#9fb8ae', foot: '#c4d6d1', gold: 0, line: 0.36, cun: 0.2, moss: 0, pines: 0, mistAlpha: 0.8, mistColor: '#dbe7e2', scale: 0.5, warm: 0.2 });
  } catch (e) { /* 远山降级 */ }
  mist(ctx, W, [330, 470], { color: '#e4eeea', alpha: 0.55, count: 36, seed: 4, rxMin: 160, rxMax: 460, ryMin: 14, ryMax: 44 });
  const rnd = mulberry32(21);
  for (let i = 0; i < 12; i++) {
    const x = 300 + i * 96 + rnd() * 30, w = 62 + rnd() * 44, top = 404 - rnd() * 30;
    ctx.fillStyle = '#e6ebe6'; ctx.fillRect(x, top, w, HY - top + 8);
    ctx.fillStyle = 'rgba(120,140,140,0.18)'; ctx.fillRect(x, top, w * 0.3, HY - top + 8);
    ctx.fillStyle = mixHex('#4a585e', '#6d7c80', rnd() * 0.5);
    ctx.beginPath(); ctx.moveTo(x - 5, top + 1); ctx.lineTo(x + 5, top - 11); ctx.lineTo(x + w - 5, top - 11); ctx.lineTo(x + w + 5, top + 1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(30,40,44,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - 5, top + 1); ctx.lineTo(x + w + 5, top + 1); ctx.stroke();
  }
  pagoda(ctx, 1296, HY + 10);
  mist(ctx, W, [430, 480], { color: '#e2ece8', alpha: 0.4, count: 12, seed: 9, rxMin: 200, rxMax: 420, ryMin: 10, ryMax: 26 });
}

const HL = [[470, 520, { H0: 300, rh: 92, seed: 2, lit: true }], [524, 556, { H0: 340, rh: 100, seed: 4 }], [586, 660, { H0: 330, rh: 110, seed: 6, lit: true, gallery: true }], [664, 790, { H0: 300, rh: 100, seed: 8, lit: true, gallery: true, steps: true }]];
const HR = [[470, 528, { H0: 310, rh: 95, seed: 12 }], [532, 556, { H0: 350, rh: 105, seed: 14, lit: true }], [586, 668, { H0: 320, rh: 105, seed: 16, lit: true, gallery: true }], [672, 780, { H0: 300, rh: 95, seed: 18, steps: true }]];

function rings(ctx) {
  const rnd = mulberry32(77);
  for (let i = 0; i < 22; i++) {
    const y = 630 + Math.pow(rnd(), 0.8) * 430, x = xl(y) + 40 + rnd() * (xr(y) - xl(y) - 80), s = sc(y);
    for (let k = 0; k < 3; k++) {
      const r = (6 + k * 9 + rnd() * 4) * (0.5 + s * 1.6);
      ctx.strokeStyle = 'rgba(240,248,244,' + (0.55 - k * 0.14) + ')'; ctx.lineWidth = 1 + s;
      ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.32, 0, 0, 6.2832); ctx.stroke();
      ctx.strokeStyle = 'rgba(30,60,64,' + (0.25 - k * 0.06) + ')';
      ctx.beginPath(); ctx.ellipse(x, y + 1.5, r, r * 0.32, 0, 0.2, 3.0); ctx.stroke();
    }
  }
}

function water(ctx) {
  ctx.fillStyle = lin(ctx, 0, HY, 0, H, [[0, '#b7cec8'], [0.16, '#a2c1bb'], [0.5, '#7fa8a4'], [0.8, '#5c8a8c'], [1, '#447076']]);
  ctx.fillRect(0, HY, W, H - HY);
  const rnd = mulberry32(13);
  for (const [s, list] of [[-1, HL], [1, HR]]) for (const [yA, yB, o] of list) {
    const k0 = kk(yA), k1 = kk(yB), E = (y) => (s < 0 ? xl(y) : xr(y)), d = 0.6;
    const p = [[E(yA), yA], [E(yB), yB], [E(yB) + s * 34 * sc(yB), yB + o.H0 * k1 * d], [E(yA) + s * 34 * sc(yA), yA + o.H0 * k0 * d]];
    poly(ctx, p);
    ctx.fillStyle = lin(ctx, 0, yA, 0, yB + o.H0 * k1 * d, [[0, 'rgba(236,242,236,0.5)'], [0.45, 'rgba(126,146,144,0.3)'], [1, 'rgba(60,84,84,0)']]); ctx.fill();
    ctx.fillStyle = 'rgba(40,56,58,0.22)';
    poly(ctx, [[E(yA), yA + o.H0 * k0 * d * 0.55], [E(yB), yB + o.H0 * k1 * d * 0.55], [E(yB) + s * 20, yB + o.H0 * k1 * d], [E(yA) + s * 20, yA + o.H0 * k0 * d]]); ctx.fill();
    if (o.lit) for (let i = 0; i < 22; i++) {
      const y = yA + (yB - yA) * (0.1 + rnd() * 0.8), k = kk(y), x = E(y) - s * (4 + rnd() * 26), yy = y + (18 + rnd() * 90) * k, L = (8 + rnd() * 26) * k;
      ctx.strokeStyle = 'rgba(255,178,96,' + (0.22 + rnd() * 0.42) + ')'; ctx.lineWidth = 1 + k * 2.2;
      ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + L, yy); ctx.stroke();
    }
  }
  ctx.save(); ctx.translate(0, 2 * BY); ctx.scale(1, -1); ctx.globalAlpha = 0.5;
  ctx.fillStyle = '#587779'; ctx.beginPath(); bridgeBody(ctx); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#eef6f2';
  ctx.beginPath(); ctx.arc(960, BY, 112, 0, Math.PI); ctx.fill(); ctx.restore();
  for (let i = 0; i < 700; i++) {
    const y = HY + 4 + Math.pow(rnd(), 1.5) * (H - HY - 4), s = sc(y), x = xl(y) + rnd() * (xr(y) - xl(y)), L = (8 + rnd() * 60) * (0.3 + s * 1.4);
    ctx.strokeStyle = rnd() < 0.55 ? 'rgba(236,246,242,' + (0.12 + rnd() * 0.34) + ')' : 'rgba(30,62,66,' + (0.08 + rnd() * 0.2) + ')';
    ctx.lineWidth = 0.7 + s * 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke();
  }
  rings(ctx);
}

function banks(ctx) {
  for (const s of [-1, 1]) {
    const E = (y) => (s < 0 ? xl(y) : xr(y)), F = (y) => fx(y, s);
    poly(ctx, s < 0 ? [[0, HY], [xl(HY), HY], [xl(H), H], [0, H]] : [[W, HY], [xr(HY), HY], [xr(H), H], [W, H]]);
    ctx.fillStyle = '#c6ccc3'; ctx.fill();
    brickField(ctx, (u, v) => { const y = HY + u * (H - HY); return [F(y) + (E(y) - F(y)) * v, y]; }, 3, 36,
      { palette: ['#7d8987', '#88928e', '#727d7c', '#8f9893', '#6a7574'], seed: 9 + s, mortar: '#576362', gap: 0.09, speck: 0.6, edgeLight: 0.45 });
    brickField(ctx, (u, v) => { const y = 800 + v * (H - 800), e = E(y); return s < 0 ? [u * e, y] : [W - u * (W - e), y]; }, 12, 9,
      { palette: ['#76827f', '#808a86', '#6b7675', '#88918c', '#626d6c'], seed: 15 + s, mortar: '#4f5a59', gap: 0.08, speck: 0.6, edgeLight: 0.4 });
    ctx.strokeStyle = 'rgba(40,58,54,0.75)'; ctx.lineWidth = 2.4; ctx.beginPath();
    for (let y = HY; y <= H; y += 8) { const p = [E(y), y]; if (y === HY) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(90,120,96,0.4)'; ctx.lineWidth = 5; ctx.beginPath();
    for (let y = HY; y <= H; y += 8) { const p = [E(y) - s * 4, y]; if (y === HY) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
    ctx.stroke();
  }
}

function house(ctx, s, yA, yB, o) {
  const { H0 = 300, rh = 100, D = 190, lit = false, gallery = false, steps = false, seed = 1 } = o;
  const rnd = mulberry32(seed * 17 + 3), k1 = kk(yB), dir = s;
  const Q = (t0, h0, t1, h1) => [hpt(s, yA, yB, t0, h0), hpt(s, yA, yB, t1, h0), hpt(s, yA, yB, t1, h1), hpt(s, yA, yB, t0, h1)];
  const wall = Q(0, 6, 1, H0);
  poly(ctx, wall);
  ctx.fillStyle = lin(ctx, 0, wall[3][1], 0, wall[0][1], [[0, '#f2f3ee'], [0.5, '#e7e9e1'], [1, '#cfd4c9']]); ctx.fill();
  ctx.save(); poly(ctx, wall); ctx.clip();
  const yb = wall[0][1];
  ctx.fillStyle = lin(ctx, 0, yb, 0, yb - 100 * k1, [[0, 'rgba(58,86,70,0.8)'], [0.4, 'rgba(84,108,88,0.36)'], [1, 'rgba(120,140,120,0)']]);
  ctx.fillRect(0, yb - 100 * k1, W, 100 * k1 + 6);
  for (let i = 0; i < 28; i++) {
    const p = hpt(s, yA, yB, rnd(), H0 * (0.3 + rnd() * 0.65)), L = (40 + rnd() * 130) * k1;
    ctx.strokeStyle = 'rgba(104,122,120,' + (0.06 + rnd() * 0.13) + ')'; ctx.lineWidth = 1 + rnd() * 2.2;
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + (rnd() - 0.5) * 4, p[1] + L); ctx.stroke();
  }
  for (let i = 0; i < 18; i++) { const p = hpt(s, yA, yB, rnd(), H0 * rnd()); softBlob(ctx, p[0], p[1], (20 + rnd() * 50) * k1, (14 + rnd() * 30) * k1, rnd() < 0.5 ? '#b6c0b6' : '#fbfbf6', 0.12 + rnd() * 0.12); }
  ctx.restore();
  // 屋面
  const ov = 16, rd = D * 0.5;
  const eA = hpt(s, yA, yB, 0, H0), eB = hpt(s, yA, yB, 1, H0);
  const eA2 = [eA[0] - dir * ov * kk(yA), eA[1] + 3 * kk(yA)], eB2 = [eB[0] - dir * ov * k1, eB[1] + 3 * k1];
  const rA = [fx(yA, s) + dir * rd * kk(yA), yA - (H0 + rh) * kk(yA)], rB = [fx(yB, s) + dir * rd * k1, yB - (H0 + rh) * k1];
  tileRoof(ctx, [rA, rB, eB2, eA2], { rows: 5, seed, color: '#3b454a', light: '#9aa6aa', ridgeW: 2.2 * Math.max(0.5, k1) });
  inkLine(ctx, [rA, rB], { w: 5 * Math.max(0.45, k1), color: '#252d31', alpha: 1, seed: seed + 1, taper: 0.1 });
  inkLine(ctx, [[rA[0], rA[1] - 2 * kk(yA)], [rB[0], rB[1] - 2 * k1]], { w: 1.4, color: '#aab6ba', alpha: 0.55, seed: seed + 2, taper: 0.1 });
  for (const [p, k] of [[eA2, kk(yA)], [eB2, k1]]) {
    ctx.strokeStyle = '#222a2e'; ctx.lineWidth = 3 * Math.max(0.5, k); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[0] - dir * 5 * k, p[1] + 5 * k, p[0] - dir * 14 * k, p[1] - 15 * k); ctx.stroke();
  }
  // 阶梯马头墙（山墙）
  const B = hpt(s, yA, yB, 1, 6);
  const g = (ux, uy) => [B[0] + dir * ux * k1, B[1] - uy * k1];
  const hs = [0.45, 0.85, 1.1, 0.85, 0.45], n = hs.length, sw = D / n, gp = [g(0, 6)];
  hs.forEach((f, i) => { gp.push(g(i * sw, H0 + rh * f)); gp.push(g((i + 1) * sw, H0 + rh * f)); });
  gp.push(g(D, 6));
  poly(ctx, gp);
  ctx.fillStyle = lin(ctx, B[0], 0, B[0] + dir * D * k1, 0, [[0, '#eef0ea'], [0.6, '#e0e3db'], [1, '#c2c9bc']]); ctx.fill();
  ctx.save(); poly(ctx, gp); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, B[1], 0, B[1] - 100 * k1, [[0, 'rgba(58,86,70,0.75)'], [0.45, 'rgba(84,108,88,0.3)'], [1, 'rgba(120,140,120,0)']]);
  ctx.fillRect(B[0] - 500, B[1] - 100 * k1, 1000, 100 * k1 + 6);
  for (let i = 0; i < 24; i++) { const p = g(rnd() * D, H0 * rnd()), L = (30 + rnd() * 100) * k1; ctx.strokeStyle = 'rgba(104,122,120,' + (0.06 + rnd() * 0.11) + ')'; ctx.lineWidth = 1 + rnd() * 1.8; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] + L); ctx.stroke(); }
  for (let i = 0; i < 10; i++) { const p = g(rnd() * D, H0 * rnd()); softBlob(ctx, p[0], p[1], (24 + rnd() * 50) * k1, (16 + rnd() * 30) * k1, rnd() < 0.5 ? '#b6c0b6' : '#fbfbf6', 0.12 + rnd() * 0.1); }
  ctx.restore();
  hs.forEach((f, i) => {
    const a = g(i * sw - 5, H0 + rh * f), b = g((i + 1) * sw + 5, H0 + rh * f);
    ctx.strokeStyle = '#262e32'; ctx.lineWidth = Math.max(2, 6.5 * k1); ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = 'rgba(176,190,194,0.5)'; ctx.lineWidth = Math.max(1, 1.6 * k1);
    ctx.beginPath(); ctx.moveTo(a[0], a[1] - 2.4 * k1); ctx.lineTo(b[0], b[1] - 2.4 * k1); ctx.stroke();
    ctx.strokeStyle = '#262e32'; ctx.lineWidth = Math.max(1.4, 3 * k1); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] - dir * 6 * k1, a[1] - 4 * k1, a[0] - dir * 9 * k1, a[1] - 13 * k1); ctx.stroke();
  });
  // 花格长窗
  const nW = Math.max(2, Math.round((yB - yA) / 15));
  for (let i = 0; i < nW; i++) {
    const t0 = (i + 0.16) / nW, t1 = (i + 0.84) / nW, wq = Q(t0, H0 * 0.5, t1, H0 * 0.9), on = lit && (i % 2 === 0 || nW < 3);
    poly(ctx, wq);
    if (on) { ctx.fillStyle = lin(ctx, 0, wq[3][1], 0, wq[0][1], [[0, '#ffe2a4'], [1, '#e88f38']]); ctx.fill(); } else { ctx.fillStyle = '#2a2019'; ctx.fill(); }
    lattice(ctx, wq, 4, 5, on ? '#4a2c18' : '#4b3222', Math.max(0.8, 1.5 * k1));
    ctx.strokeStyle = '#33201a'; ctx.lineWidth = Math.max(1.2, 3 * k1); poly(ctx, wq); ctx.stroke();
    if (on) { const c = [(wq[0][0] + wq[2][0]) / 2, (wq[0][1] + wq[2][1]) / 2]; softBlob(ctx, c[0], c[1], 52 * k1, 44 * k1, '#ffb45e', 0.45, 0, 'screen'); }
  }
  for (let i = 0; i < nW; i++) {
    const t0 = (i + 0.24) / nW, t1 = (i + 0.76) / nW, dq = Q(t0, 14, t1, H0 * 0.42);
    poly(ctx, dq); ctx.fillStyle = '#241a14'; ctx.fill();
    lattice(ctx, dq, 3, 4, '#4b3222', Math.max(0.8, 1.4 * k1));
    ctx.strokeStyle = '#33201a'; ctx.lineWidth = Math.max(1.2, 2.6 * k1); poly(ctx, dq); ctx.stroke();
  }
  // 骑楼廊棚 + 美人靠
  if (gallery) {
    const rr = (t, h, off) => { const y = yA + (yB - yA) * t, k = kk(y); return [fx(y, s) - dir * off * k, y - h * k]; };
    const o1 = 26, a = rr(0, 0, 0), b = rr(1, 0, 0), a2 = rr(0, 0, o1), b2 = rr(1, 0, o1);
    poly(ctx, [a, b, b2, a2]); ctx.fillStyle = '#3a261b'; ctx.fill();
    poly(ctx, [a2, b2, [b2[0], b2[1] + 10 * k1], [a2[0], a2[1] + 10 * kk(yA)]]); ctx.fillStyle = 'rgba(10,6,4,0.4)'; ctx.fill();
    const N = Math.max(6, Math.round((yB - yA) / 7));
    for (let i = 0; i <= N; i++) {
      const t = i / N, p0 = rr(t, 0, o1 * 0.55), p1 = rr(t, 30, o1 * 1.08), p2 = rr(t, 42, o1 * 0.9);
      ctx.strokeStyle = '#4a2f20'; ctx.lineWidth = Math.max(1, 2.2 * k1); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); ctx.stroke();
    }
    inkLine(ctx, [rr(0, 42, o1 * 0.9), rr(1, 42, o1 * 0.9)], { w: Math.max(1.6, 4 * k1), color: '#33201a', alpha: 1, seed: seed + 7, taper: 0.05 });
    inkLine(ctx, [rr(0, 22, o1 * 1.0), rr(1, 22, o1 * 1.0)], { w: Math.max(1, 2.4 * k1), color: '#4a2f20', alpha: 1, seed: seed + 8, taper: 0.05 });
  }
  // 河埠头石阶 + 系船石
  if (steps) {
    const t0 = 0.5, t1 = 0.88, y0 = yA + (yB - yA) * t0, y1 = yA + (yB - yA) * t1, k0 = kk(y0), kb = kk(y1);
    for (let i = 0; i < 4; i++) {
      const o0 = 2 + i * 15, o1 = o0 + 15, h = -i * 7;
      poly(ctx, [[fx(y0, s) - dir * o0 * k0, y0 - h * k0], [fx(y1, s) - dir * o0 * kb, y1 - h * kb], [fx(y1, s) - dir * o1 * kb, y1 - h * kb], [fx(y0, s) - dir * o1 * k0, y0 - h * k0]]);
      ctx.fillStyle = mixHex('#98a39e', '#69746f', i / 4); ctx.fill();
      ctx.strokeStyle = 'rgba(26,36,36,0.55)'; ctx.lineWidth = 1; ctx.stroke();
    }
    const mx = fx(y1, s) - dir * 6 * kb, my = y1 - 8 * kb;
    ctx.fillStyle = '#8b9692'; ctx.beginPath(); ctx.ellipse(mx, my, 9 * kb, 6 * kb, 0, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = '#2a3332'; ctx.lineWidth = Math.max(1.2, 2 * kb); ctx.beginPath(); ctx.arc(mx, my + 3 * kb, 4.4 * kb, 0, 6.2832); ctx.stroke();
  }
}

function bridge(ctx) {
  ctx.beginPath(); bridgeBody(ctx);
  ctx.fillStyle = lin(ctx, 0, 372, 0, BY, [[0, '#c0c7bd'], [0.5, '#a2aba3'], [1, '#7c8682']]); ctx.fill();
  ctx.save(); ctx.beginPath(); bridgeBody(ctx); ctx.clip();
  const rnd = mulberry32(61);
  for (let i = 0; i < 260; i++) {
    const x = 596 + rnd() * 728, y = 372 + rnd() * 190;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(40,50,48,' + (0.08 + rnd() * 0.14) + ')' : 'rgba(240,246,240,' + (0.1 + rnd() * 0.2) + ')';
    ctx.lineWidth = 1 + rnd() * 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14 + rnd() * 26, y + (rnd() - 0.5) * 3); ctx.stroke();
  }
  // 拱券勾缝
  for (let i = 0; i <= 30; i++) {
    const a = Math.PI * (1 - i / 30), x0 = 960 + Math.cos(a) * 118, y0 = BY + Math.sin(a) * 118, x1 = 960 + Math.cos(a) * 140, y1 = BY + Math.sin(a) * 140;
    ctx.strokeStyle = 'rgba(34,44,44,0.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(34,44,44,0.6)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(960, BY, 140, Math.PI, 0); ctx.stroke();
  ctx.strokeStyle = 'rgba(244,248,244,0.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(960, BY, 141.5, Math.PI, 0); ctx.stroke();
  ctx.restore();
  inkLine(ctx, (() => { const p = []; for (let x = 596; x <= 1324; x += 8) p.push([x, yTop(x)]); return p; })(), { w: 2.6, color: '#2a3332', alpha: 0.85, seed: 4, taper: 0.15 });
  // 石栏望柱
  for (let x = 612; x <= 1310; x += 44) {
    const y = yTop(x), hh = 20 + 6 * Math.abs(x - 960) / 364;
    ctx.fillStyle = lin(ctx, x - 5, 0, x + 5, 0, [[0, '#c8cfc5'], [1, '#7f8a85']]);
    ctx.fillRect(x - 5, y - hh, 10, hh);
    ctx.strokeStyle = 'rgba(30,40,40,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(x - 5, y - hh, 10, hh);
    ctx.fillStyle = '#aab3ab'; ctx.beginPath(); ctx.arc(x, y - hh - 5, 6, 0, 6.2832); ctx.fill(); ctx.stroke();
  }
  const rail = []; for (let x = 596; x <= 1324; x += 8) rail.push([x, yTop(x) - 15]);
  inkLine(ctx, rail, { w: 5, color: '#8f9a94', alpha: 1, seed: 5, taper: 0.1 });
  inkLine(ctx, rail.map(p => [p[0], p[1] - 2.5]), { w: 1.2, color: '#eef2ee', alpha: 0.7, seed: 6, taper: 0.1 });
  // 桥侧石阶
  for (let x = 600; x < 700; x += 12) { ctx.strokeStyle = 'rgba(34,44,44,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, yTop(x) + 2); ctx.lineTo(x, yTop(x) + 12); ctx.stroke(); }
  for (let x = 1222; x < 1322; x += 12) { ctx.strokeStyle = 'rgba(34,44,44,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, yTop(x) + 2); ctx.lineTo(x, yTop(x) + 12); ctx.stroke(); }
}

function boat(ctx) {
  const bx = 690, by = 840, L = 380;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#1e3437';
  ctx.beginPath(); ctx.ellipse(bx + L / 2, by + 36, L * 0.52, 30, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  const hull = (c) => { c.moveTo(bx - 20, by - 26); c.quadraticCurveTo(bx + 40, by + 22, bx + 150, by + 24); c.lineTo(bx + L - 110, by + 24); c.quadraticCurveTo(bx + L - 10, by + 20, bx + L + 26, by - 34); c.lineTo(bx + L - 6, by - 16); c.lineTo(bx + 40, by - 16); c.closePath(); };
  wash(ctx, hull, { grad: { x0: 0, y0: by - 30, x1: 0, y1: by + 26, stops: [[0, '#4a3a2e', 1], [0.5, '#33281f', 1], [1, '#1e1813', 1]] }, alpha: 1, layers: 2, seed: 31, mottle: 0.5 });
  ctx.save(); ctx.beginPath(); hull(ctx); ctx.clip();
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(12,8,6,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx - 20, by - 22 + i * 8); ctx.quadraticCurveTo(bx + L / 2, by - 6 + i * 8, bx + L + 26, by - 30 + i * 8); ctx.stroke(); }
  for (let i = 0; i < 5; i++) { ctx.strokeStyle = 'rgba(190,170,140,0.22)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx - 20, by - 24 + i * 8); ctx.quadraticCurveTo(bx + L / 2, by - 8 + i * 8, bx + L + 26, by - 32 + i * 8); ctx.stroke(); }
  ctx.restore();
  inkLine(ctx, [[bx - 20, by - 26], [bx + 40, by - 16], [bx + L - 6, by - 16], [bx + L + 26, by - 34]], { w: 2.4, color: '#0f0c0a', alpha: 0.9, seed: 3, taper: 0.2 });
  inkLine(ctx, [[bx - 16, by - 27.5], [bx + 40, by - 18.5], [bx + L - 6, by - 18.5], [bx + L + 22, by - 35.5]], { w: 1.2, color: '#c9b38c', alpha: 0.5, seed: 4, taper: 0.2 });
  // 乌篷
  const x0 = bx + 96, x1 = bx + L - 116, top = by - 108;
  const peng = (c) => { c.moveTo(x0, by - 16); c.bezierCurveTo(x0 + 6, top, x0 + 40, top, x0 + 70, top); c.lineTo(x1 - 70, top); c.bezierCurveTo(x1 - 40, top, x1 - 6, top, x1, by - 16); c.closePath(); };
  wash(ctx, peng, { grad: { x0: 0, y0: top, x1: 0, y1: by - 16, stops: [[0, '#3c3a34', 1], [0.5, '#2a2924', 1], [1, '#191813', 1]] }, alpha: 1, layers: 2, seed: 33, mottle: 0.4 });
  ctx.save(); ctx.beginPath(); peng(ctx); ctx.clip();
  for (let i = -40; i < 60; i++) {
    ctx.strokeStyle = 'rgba(196,186,156,0.28)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0 + i * 7, by - 16); ctx.lineTo(x0 + i * 7 + 110, top - 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0 + i * 7, top - 6); ctx.lineTo(x0 + i * 7 + 110, by - 16); ctx.stroke();
  }
  for (const k of [0.22, 0.5, 0.78]) {
    const px = x0 + (x1 - x0) * k;
    ctx.strokeStyle = 'rgba(12,10,8,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, by - 16); ctx.lineTo(px, top - 4); ctx.stroke();
    ctx.strokeStyle = 'rgba(200,186,150,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px + 2, by - 16); ctx.lineTo(px + 2, top - 4); ctx.stroke();
  }
  ctx.restore();
  inkLine(ctx, [[x0, by - 16], [x0 + 10, top + 6], [x0 + 70, top], [x1 - 70, top], [x1 - 10, top + 6], [x1, by - 16]], { w: 2, color: '#0e0d0a', alpha: 0.9, seed: 6, taper: 0.1 });
  inkLine(ctx, [[x0 + 8, top + 8], [x0 + 70, top + 2.5], [x1 - 70, top + 2.5], [x1 - 8, top + 8]], { w: 1.2, color: '#cfc4a2', alpha: 0.45, seed: 7, taper: 0.1 });
  // 篷内一点暖灯
  softBlob(ctx, x0 + 26, by - 44, 60, 44, '#ffab52', 0.5, 0, 'screen');
  ctx.fillStyle = '#ffd68e'; ctx.beginPath(); ctx.ellipse(x0 + 22, by - 46, 7, 10, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x0 + 22, by - 56); ctx.lineTo(x0 + 22, by - 70); ctx.stroke();
  softBlob(ctx, x0 + 22, by - 46, 20, 20, '#fff0c0', 0.6, 0, 'screen');
  // 收拢的油纸伞（平放在船头船舷内侧，不穿船底）
  const ua = [bx + 2, by - 24], ub = [bx + 96, by - 33];
  ctx.strokeStyle = '#7a5c34'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - 22, by - 21); ctx.lineTo(ua[0] + 6, ua[1]); ctx.stroke();
  ctx.fillStyle = lin(ctx, ua[0], 0, ub[0], 0, [[0, '#e6dcc0'], [0.5, '#f2ead4'], [1, '#cbbd9c']]);
  ctx.beginPath(); ctx.moveTo(ua[0], ua[1] - 3); ctx.lineTo(ub[0], ub[1] - 7); ctx.lineTo(ub[0] + 8, ub[1]); ctx.lineTo(ub[0], ub[1] + 6); ctx.lineTo(ua[0], ua[1] + 3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(86,62,36,0.7)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let i = 0; i < 7; i++) { const t = i / 6; ctx.moveTo(ua[0], ua[1] - 3 + t * 6); ctx.lineTo(ub[0], ub[1] - 7 + t * 13); }
  ctx.stroke();
  ctx.strokeStyle = '#5a4024'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ua[0] + 26, ua[1] - 4); ctx.lineTo(ua[0] + 26, ua[1] + 4); ctx.stroke();
  ctx.fillStyle = '#3a2816'; ctx.beginPath(); ctx.arc(bx - 22, by - 21, 3, 0, 6.2832); ctx.fill();
}

function willow(ctx) {
  const rnd = mulberry32(41);
  tree(ctx, [[1650, 930], [1626, 760], [1652, 580], [1700, 430], [1760, 330], [1840, 286]], 34, 10, { color: '#3b2e24', seed: 5, barkN: 90, light: '#8a7560' });
  tree(ctx, [[1700, 430], [1790, 372], [1900, 352]], 15, 4, { color: '#3b2e24', seed: 6, barkN: 40 });
  tree(ctx, [[1652, 580], [1740, 500], [1840, 470], [1915, 470]], 13, 4, { color: '#3b2e24', seed: 7, barkN: 40 });
  const tips = [[1760, 330], [1840, 286], [1790, 372], [1900, 352], [1740, 500], [1840, 470], [1915, 470], [1700, 430], [1860, 310]];
  for (const [tx, ty] of tips) for (let k = 0; k < 11; k++) {
    const x0 = tx + (rnd() - 0.5) * 130, y0 = ty + (rnd() - 0.5) * 40, L = 190 + rnd() * 330, sway = (rnd() - 0.5) * 90;
    const p0 = [x0, y0], c = [x0 + sway * 0.5, y0 + L * 0.4], p2 = [x0 + sway, y0 + L];
    const at = (t) => [(1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p2[0], (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p2[1]];
    const sp = []; for (let i = 0; i <= 18; i++) sp.push(at(i / 18));
    inkLine(ctx, sp, { w: 1.2, color: '#4a6a4c', alpha: 0.9, seed: k + (tx | 0), jitter: 0.5, taper: 0.7 });
    for (let i = 2; i <= 18; i++) {
      const q = sp[i], a = 0.5 + (i % 2 ? 0.5 : -0.5) + (rnd() - 0.5) * 0.4;
      leaf(ctx, q[0], q[1], 8 + rnd() * 6, a + Math.PI, ['#3f6b4a', '#4f7d55', '#2f5a40', '#5d8c5e'][i % 4], { type: 'bamboo', vein: 0, shade: 0 });
    }
  }
}

function maple(ctx) {
  tree(ctx, [[1650, 440], [1590, 372], [1532, 326], [1490, 300]], 15, 4, { color: '#3a2c22', seed: 5, barkN: 50 });
  tree(ctx, [[1590, 372], [1630, 300], [1690, 262]], 8, 3, { color: '#3a2c22', seed: 6 });
  tree(ctx, [[1532, 326], [1510, 262], [1540, 214]], 7, 2, { color: '#3a2c22', seed: 8 });
  const pal = ['#6e1a12', '#a52c1c', '#d9562a', '#ef8a3c'];
  foliage(ctx, 1506, 296, 78, 54, { count: 300, palette: pal, size: [8, 16], seed: 3, type: 'plane', light: [-0.5, -0.8], vein: 0.2, outline: 0.25 });
  foliage(ctx, 1630, 268, 92, 62, { count: 360, palette: pal, size: [8, 17], seed: 4, type: 'plane', light: [-0.5, -0.8], vein: 0.2, outline: 0.25 });
  foliage(ctx, 1540, 216, 70, 48, { count: 240, palette: pal, size: [8, 15], seed: 9, type: 'plane', light: [-0.5, -0.8], vein: 0.2, outline: 0.25 });
  foliage(ctx, 1692, 256, 64, 44, { count: 200, palette: pal, size: [8, 15], seed: 6, type: 'plane', light: [-0.5, -0.8], vein: 0.2, outline: 0.25 });
}

export default {
  async draw(ctx) {
    sky(ctx); far(ctx); water(ctx); banks(ctx);
    for (const [a, b, o] of HL) if (b <= 560) house(ctx, -1, a, b, o);
    for (const [a, b, o] of HR) if (b <= 560) house(ctx, 1, a, b, o);
    bridge(ctx);
    for (const [a, b, o] of HL) if (a >= 560) house(ctx, -1, a, b, o);
    for (const [a, b, o] of HR) if (a >= 560) house(ctx, 1, a, b, o);
    boat(ctx); maple(ctx); willow(ctx);
    rain(ctx, W, H, { count: 520, angle: 0.2, len: [36, 120], alpha: 0.3, color: '#f2f7f5', seed: 7, width: 1.1 });
    grainOverlay(ctx, W, H, { seed: 12, strength: 0.14 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.34, color: '#12201f' });
  }
};
