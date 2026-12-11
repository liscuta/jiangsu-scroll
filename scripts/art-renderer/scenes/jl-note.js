// 江左补卷录 · 夜雨修复室 —— 命纸夹层方胜小笺（空镜见人：绝无人物与手；绝无文字/印章）
import { mulberry32, makeNoise, fbm } from '../lib/noise.js';
import { bottomShade, grainOverlay, rgba } from '../lib/paper.js';
import { wash, softBlob, mist, lightBeam, inkLine, leafPath, mountain, cloudBand, rain, foliage, gongbiMountain } from '../lib/gongbi.js';

const DESK_Y = 330;
const WG = { x1: 866, y1: 296 };

const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const [t, c, a] of stops) g.addColorStop(t, a === undefined ? c : rgba(c, a)); return g; };
const poly = (ctx, pts) => { ctx.beginPath(); for (let i = 0; i < pts.length; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]); ctx.closePath(); };
const bil = (q, u, v) => [(1 - u) * (1 - v) * q[0][0] + u * (1 - v) * q[1][0] + u * v * q[2][0] + (1 - u) * v * q[3][0], (1 - u) * (1 - v) * q[0][1] + u * (1 - v) * q[1][1] + u * v * q[2][1] + (1 - u) * v * q[3][1]];

/* ───────── 墙与雨夜花格窗 ───────── */
function drawWall(ctx, W) {
  ctx.save();
  ctx.fillStyle = lin(ctx, 0, 0, 0, DESK_Y, [[0, '#110d0a'], [1, '#231a12']]);
  ctx.fillRect(0, 0, W, DESK_Y);
  wash(ctx, (c) => c.rect(0, 0, W, DESK_Y), { color: '#2b2118', alpha: 0.5, layers: 1, seed: 4, mottle: 0.5 });
  softBlob(ctx, 1600, 270, 720, 340, '#b06e36', 0.34, 0, 'screen');
  softBlob(ctx, 1600, 215, 340, 190, '#ffc878', 0.24, 0, 'screen');
  ctx.restore();
}

function wetLeaf(ctx, x, y, s, ang, o = {}) {
  const { base = '#243438', rimA = 0.62, seed = 1 } = o, rnd = mulberry32(seed);
  const lobes = [[0, 1], [-0.62, 0.82], [0.62, 0.82], [-1.05, 0.52], [1.05, 0.52]], pts = [];
  for (let i = 0; i <= 72; i++) {
    const th = -Math.PI * 0.74 + (i / 72) * Math.PI * 1.48; let r = 0;
    for (const [a, k] of lobes) { const d = Math.abs(th - a); r = Math.max(r, k * Math.max(0, 1 - Math.pow(d / 0.34, 1.3))); }
    r = s * (0.36 + 0.64 * Math.pow(r, 0.75)) * (1 + (rnd() - 0.5) * 0.05);
    pts.push([Math.sin(th) * r, -Math.cos(th) * r]);
  }
  const outline = (c) => { c.moveTo(0, 0); for (const p of pts) c.lineTo(p[0], p[1]); c.closePath(); };
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const lx = Math.cos(ang) + Math.sin(ang) * 0.2, ly = -Math.sin(ang) + Math.cos(ang) * 0.2;
  const g = ctx.createLinearGradient(-lx * s, -s * 0.4 - ly * s, lx * s, -s * 0.4 + ly * s);
  g.addColorStop(0, '#0f1a22'); g.addColorStop(0.6, base); g.addColorStop(1, '#4a5544');
  ctx.beginPath(); outline(ctx); ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip(); ctx.lineCap = 'round';
  for (const [a, k] of lobes) {
    const ex = Math.sin(a) * s * k * 0.86, ey = -Math.cos(a) * s * k * 0.86;
    ctx.strokeStyle = 'rgba(180,200,184,0.45)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = 'rgba(8,16,20,0.42)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(1, 1); ctx.lineTo(ex + 1, ey + 1); ctx.stroke();
    for (let j = 1; j <= 4; j++) {
      const t = j / 5, px = ex * t, py = ey * t, L = s * 0.2 * (1 - t * 0.5);
      for (const sd of [-1, 1]) { const aa = a + sd * 1.05; ctx.strokeStyle = 'rgba(164,186,172,0.32)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + Math.sin(aa) * L * 0.6, py - Math.cos(aa) * L * 0.6, px + Math.sin(aa) * L, py - Math.cos(aa) * L); ctx.stroke(); }
    }
  }
  softBlob(ctx, s * 0.2, -s * 0.45, s * 0.5, s * 0.3, '#9fc6d2', 0.2, 0, 'screen');
  ctx.lineWidth = s * 0.11; ctx.globalAlpha = rimA;
  ctx.strokeStyle = lin(ctx, -lx * s, -s * 0.4 - ly * s, lx * s, -s * 0.4 + ly * s, [[0, 'rgba(246,176,96,0)'], [0.5, 'rgba(246,176,96,0)'], [0.8, 'rgba(246,176,96,0.36)'], [1, 'rgba(255,200,124,1)']]);
  ctx.beginPath(); outline(ctx); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.restore();
  ctx.strokeStyle = 'rgba(8,14,18,0.55)'; ctx.lineWidth = 1; ctx.beginPath(); outline(ctx); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const th = -Math.PI * 0.6 + rnd() * Math.PI * 1.2, rr = s * (0.12 + rnd() * 0.5), bx = Math.sin(th) * rr, by = -Math.cos(th) * rr, br = 1.6 + rnd() * rnd() * 5;
    ctx.fillStyle = 'rgba(190,224,240,0.24)'; ctx.beginPath(); ctx.ellipse(bx, by, br * 1.15, br, 0, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(8,18,26,0.5)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.ellipse(bx, by, br * 1.15, br, 0, 0.4, 2.7); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.beginPath(); ctx.arc(bx - br * 0.32, by - br * 0.36, Math.max(0.6, br * 0.26), 0, 6.2832); ctx.fill();
    ctx.fillStyle = 'rgba(255,196,120,0.55)'; ctx.beginPath(); ctx.arc(bx + br * 0.3, by + br * 0.36, Math.max(0.4, br * 0.16), 0, 6.2832); ctx.fill();
  }
  ctx.restore();
}

function bar(ctx, x, y, w, h, vertical) {
  ctx.save();
  if (vertical) {
    ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, '#170d08'], [0.55, '#36200f'], [1, '#57351e']]);
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,186,112,0.45)'; ctx.fillRect(x + w - 1.6, y, 1.6, h);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x - 1.5, y, 1.5, h);
  } else {
    ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#4e2f1b'], [0.5, '#33200f'], [1, '#170d08']]);
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,198,130,0.3)'; ctx.fillRect(x, y, w, 1.4);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x, y + h, w, 1.5);
  }
  const rr = mulberry32(((x * 7 + y * 13) | 0) + 5);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.lineCap = 'round';
  const cnt = Math.max(5, Math.round((vertical ? h : w) / 9));
  for (let i = 0; i < cnt; i++) {
    ctx.strokeStyle = rr() < 0.6 ? 'rgba(12,6,3,' + (0.22 + rr() * 0.32) + ')' : 'rgba(255,198,132,' + (0.07 + rr() * 0.16) + ')';
    ctx.lineWidth = 0.5 + rr() * 0.8; ctx.beginPath();
    if (vertical) { const xx = x + rr() * w; ctx.moveTo(xx, y); ctx.bezierCurveTo(xx + (rr() - 0.5) * 3, y + h * 0.3, xx + (rr() - 0.5) * 3, y + h * 0.7, xx + (rr() - 0.5) * 2, y + h); }
    else { const yy = y + rr() * h; ctx.moveTo(x, yy); ctx.bezierCurveTo(x + w * 0.3, yy + (rr() - 0.5) * 3, x + w * 0.7, yy + (rr() - 0.5) * 3, x + w, yy + (rr() - 0.5) * 2); }
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(255,210,156,0.3)';
  if (vertical) ctx.fillRect(x + 0.6, y, 1, h); else ctx.fillRect(x, y + 0.6, w, 1);
  ctx.restore();
}

function drawWindow(ctx, W, H) {
  const { x1, y1 } = WG;
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, x1, y1); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, 0, 0, y1, [[0, '#0b1826'], [0.5, '#12273a'], [1, '#1c3547']]);
  ctx.fillRect(0, 0, x1, y1);
  softBlob(ctx, 250, 70, 430, 130, '#35586e', 0.4, 0, 'screen');
  softBlob(ctx, 640, 110, 330, 100, '#2a4a60', 0.35, 0, 'screen');
  // 远处灰砖墙头
  ctx.fillStyle = '#13232f'; ctx.fillRect(0, 222, 620, 80);
  ctx.strokeStyle = 'rgba(140,170,190,0.08)'; ctx.lineWidth = 1;
  for (let r = 0; r < 6; r++) { const y = 236 + r * 12; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(620, y); ctx.stroke(); for (let x = (r % 2) * 22; x < 620; x += 44) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 12); ctx.stroke(); } }
  ctx.fillStyle = '#0c1922'; ctx.fillRect(0, 211, 628, 11);
  for (let x = 6; x < 628; x += 16) { ctx.fillStyle = 'rgba(130,160,180,0.14)'; ctx.beginPath(); ctx.arc(x, 212, 4, Math.PI, 0); ctx.fill(); }
  // 飞檐夜影
  ctx.fillStyle = '#09141c';
  ctx.beginPath(); ctx.moveTo(566, 300); ctx.lineTo(566, 198); ctx.quadraticCurveTo(700, 192, 800, 160); ctx.quadraticCurveTo(838, 148, 852, 118);
  ctx.lineTo(870, 132); ctx.quadraticCurveTo(854, 178, 870, 300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(140,170,190,0.16)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(566, 198); ctx.quadraticCurveTo(700, 192, 800, 160); ctx.quadraticCurveTo(838, 148, 852, 118); ctx.stroke();
  ctx.fillStyle = '#0c1922'; ctx.fillRect(600, 238, 270, 7);
  mist(ctx, W, [252, 300], { color: '#2a4a5c', alpha: 0.32, count: 12, seed: 5, comp: 'screen', rxMin: 120, rxMax: 320, ryMin: 14, ryMax: 40 });
  // 斜雨
  rain(ctx, W, H, { count: 560, angle: 0.34, len: [50, 150], alpha: 0.38, color: '#c4deea', seed: 4, width: 1.1 });
  rain(ctx, W, H, { count: 300, angle: 0.34, len: [90, 230], alpha: 0.55, color: '#e8f8ff', seed: 14, width: 0.7 });
  // 贴窗的湿梧桐叶
  [[150, 96, 96, 0.6], [318, 178, 82, 2.5], [486, 82, 104, -0.5], [634, 196, 86, 1.3], [776, 104, 98, 3.7], [84, 236, 80, 4.4], [404, 256, 70, 5.3]]
    .forEach(([x, y, s, a], i) => wetLeaf(ctx, x, y, s, a, { base: i % 2 ? '#31484c' : '#2b403e', rimA: 0.7 + (i % 3) * 0.1, seed: 11 + i * 7 }));
  // 玻璃水珠与滑痕
  const rnd = mulberry32(23);
  for (let i = 0; i < 9; i++) {
    let x = 40 + rnd() * 800, y = rnd() * 120;
    ctx.strokeStyle = 'rgba(200,226,240,0.09)'; ctx.lineWidth = 2 + rnd() * 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 9; k++) { x += (rnd() - 0.5) * 7; y += 14 + rnd() * 20; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  for (let i = 0; i < 90; i++) {
    const x = rnd() * x1, y = rnd() * y1, r = 1.2 + rnd() * rnd() * 4.6;
    ctx.fillStyle = 'rgba(190,220,236,0.16)'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.35, Math.max(0.5, r * 0.28), 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(8,16,24,0.35)'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(x, y, r, 0.4, 2.6); ctx.stroke();
  }
  softBlob(ctx, 850, 250, 330, 220, '#e39a4c', 0.2, 0, 'screen');
  ctx.restore();
  // 棂条（深胡桃木）
  const cw = x1 / 5, ch = y1 / 2;
  const vb = (x, y0, y1, w) => bar(ctx, x - w / 2, y0, w, y1 - y0, true);
  const hb = (y, x0, x1, w) => bar(ctx, x0, y - w / 2, x1 - x0, w, false);
  for (let i = 1; i < 5; i++) vb(i * cw, 0, y1, 12);
  for (let j = 1; j < 2; j++) hb(j * ch, 0, x1, 12);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const x0 = i * cw, y0 = j * ch, ix = cw * 0.25, iy = ch * 0.25;
    vb(x0 + ix, y0, y0 + ch, 6); vb(x0 + cw - ix, y0, y0 + ch, 6); hb(y0 + iy, x0, x0 + cw, 6); hb(y0 + ch - iy, x0, x0 + cw, 6);
    vb(x0 + cw / 2, y0, y0 + iy, 5); vb(x0 + cw / 2, y0 + ch - iy, y0 + ch, 5);
    hb(y0 + ch / 2, x0, x0 + ix, 5); hb(y0 + ch / 2, x0 + cw - ix, x0 + cw, 5);
  }
  // 窗框与窗台
  ctx.fillStyle = lin(ctx, x1, 0, x1 + 34, 0, [[0, '#22130a'], [0.5, '#4a2c19'], [1, '#2c190e']]); ctx.fillRect(x1, 0, 34, y1 + 6);
  ctx.fillStyle = 'rgba(255,186,112,0.35)'; ctx.fillRect(x1 + 32, 0, 1.8, y1 + 6);
  ctx.fillStyle = lin(ctx, 0, y1, 0, DESK_Y + 2, [[0, '#603b22'], [0.3, '#472a18'], [1, '#22130a']]); ctx.fillRect(0, y1, x1 + 78, DESK_Y - y1 + 2);
  ctx.fillStyle = 'rgba(255,206,140,0.42)'; ctx.fillRect(0, y1, x1 + 78, 1.8);
  ctx.fillStyle = 'rgba(255,206,140,0.16)'; ctx.fillRect(x1 + 34, y1, 44, DESK_Y - y1);
}

/* ───────── 胡桃木长案 ───────── */
function woodGrain(ctx, x0, y0, x1, y1, o = {}) {
  const { seed = 1, count = 200, dark = '#150b05', light = '#d6a56c', alpha = 0.18 } = o;
  const rnd = mulberry32(seed), nz = makeNoise(seed + 3);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const y = y0 + rnd() * (y1 - y0), ph = rnd() * 10, amp = 1.5 + rnd() * 7;
    ctx.strokeStyle = rnd() < 0.6 ? rgba(dark, alpha * (0.4 + rnd() * 0.9)) : rgba(light, alpha * (0.3 + rnd() * 0.7));
    ctx.lineWidth = 0.6 + rnd() * 1.8;
    ctx.beginPath();
    for (let x = x0; x <= x1; x += 30) { const yy = y + (nz.v(x * 0.003, ph) - 0.5) * amp * 2 + Math.sin(x * 0.0017 + ph) * amp * 0.5; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
    ctx.stroke();
  }
  ctx.restore();
}
function drawDesk(ctx, W, H) {
  ctx.save();
  ctx.fillStyle = lin(ctx, 0, DESK_Y, 0, H, [[0, '#3b2516'], [0.4, '#4d301c'], [1, '#2c1b10']]);
  ctx.fillRect(0, DESK_Y, W, H - DESK_Y);
  ctx.beginPath(); ctx.rect(0, DESK_Y, W, H - DESK_Y); ctx.clip();
  woodGrain(ctx, -60, DESK_Y, W + 60, H + 10, { seed: 8, count: 600, alpha: 0.2 });
  for (const y of [452, 640, 884]) { ctx.fillStyle = 'rgba(12,7,3,0.55)'; ctx.fillRect(0, y, W, 2.2); ctx.fillStyle = 'rgba(255,214,160,0.07)'; ctx.fillRect(0, y + 2.2, W, 1.5); }
  ctx.fillStyle = 'rgba(6,4,2,0.5)'; ctx.filter = 'blur(12px)'; ctx.fillRect(-20, DESK_Y - 4, 960, 22); ctx.filter = 'none';
  ctx.restore();
  ctx.fillStyle = 'rgba(255,214,160,0.22)'; ctx.fillRect(0, DESK_Y, W, 2);
}

/* ───────── 青绿残卷 + 云锦包首卷筒 ───────── */
const SQ = [[150, 392], [806, 384], [812, 548], [140, 558]];
function drawScroll(ctx) {
  const Q = SQ, M = (u, v) => bil(Q, u, v), nz = makeNoise(77), rnd = mulberry32(41);
  ctx.save(); ctx.filter = 'blur(12px)'; ctx.fillStyle = 'rgba(8,5,2,0.55)';
  poly(ctx, [M(0.02, 0.08), M(1, 0.05), M(1, 1.1), M(0.02, 1.12)]); ctx.fill(); ctx.restore();
  const path = (c) => {
    c.moveTo(M(1, 0)[0], M(1, 0)[1]); c.lineTo(M(1, 1)[0], M(1, 1)[1]);
    for (let i = 1; i <= 30; i++) { const u = 1 - i / 30, p = M(u, 1 - nz.v(u * 9, 5.1) * 0.022 - (Math.abs(u - 0.33) < 0.03 ? 0.055 : 0)); c.lineTo(p[0], p[1]); }
    for (let i = 24; i >= 0; i--) { const v = i / 24, p = M(0.012 + nz.v(v * 6, 2.2) * 0.032 + (i % 7 === 3 ? 0.035 : 0), v); c.lineTo(p[0], p[1]); }
    for (let i = 1; i <= 30; i++) { const u = i / 30, p = M(u, nz.v(u * 8, 9.3) * 0.012); c.lineTo(p[0], p[1]); }
    c.closePath();
  };
  wash(ctx, path, { grad: { x0: 0, y0: 384, x1: 0, y1: 558, stops: [[0, '#dccfaa', 1], [1, '#c2b188', 1]] }, alpha: 1, layers: 2, seed: 3, mottle: 0.3 });
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  ctx.save(); poly(ctx, [M(0.07, 0.1), M(1, 0.1), M(1, 0.9), M(0.07, 0.9)]); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, 392, 0, 548, [[0, 'rgba(186,212,206,0.62)'], [0.5, 'rgba(228,224,198,0.3)'], [1, 'rgba(204,214,196,0.5)']]);
  ctx.fillRect(120, 380, 720, 190);
  const rg = (seed, v0, amp, n = 30) => { const n2 = makeNoise(seed), pts = []; for (let i = 0; i <= n; i++) { const t = i / n, p = M(0.07 + 0.93 * t, v0 - amp * (fbm(n2, t * 3.4, seed * 0.37, 4) * 1.3 - 0.22) - amp * 0.3 * Math.sin(Math.PI * t)); pts.push(p); } return pts; };
  gongbiMountain(ctx, rg(11, 0.52, 0.26), { base: 548, top: '#2c6f86', mid: '#5fa089', ochre: '#c79a62', foot: '#d8d4b8', alpha: 0.88, line: 0.45, cun: 1.3, gold: 0.6, pines: 5, moss: 0.5, scale: 0.62, seed: 5 });
  cloudBand(ctx, 480, 440, 300, 26, { color: '#f1ead6', alpha: 0.5, seed: 7, lineAlpha: 0.4 });
  gongbiMountain(ctx, rg(23, 0.68, 0.24), { base: 548, top: '#1f4f66', mid: '#3f7a5c', ochre: '#b8834a', foot: '#cfc8ac', alpha: 0.94, line: 0.6, cun: 1.6, gold: 0.75, pines: 7, moss: 0.7, scale: 0.7, seed: 9 });
  gongbiMountain(ctx, rg(37, 0.82, 0.16), { base: 548, top: '#35664f', mid: '#5d8c68', ochre: '#b08a52', foot: '#c4c8aa', alpha: 0.95, line: 0.6, cun: 1.5, gold: 0.7, pines: 6, moss: 0.7, scale: 0.7, seed: 15 });
  const w0 = M(0.07, 0.86), w1 = M(1, 0.9);
  ctx.fillStyle = lin(ctx, 0, w0[1], 0, w1[1], [[0, 'rgba(206,222,212,0.8)'], [1, 'rgba(186,206,198,0.9)']]); ctx.fillRect(120, w0[1], 720, w1[1] - w0[1]);
  ctx.strokeStyle = 'rgba(60,90,96,0.3)'; ctx.lineWidth = 1;
  for (let i = 0; i < 26; i++) { const p = M(0.08 + rnd() * 0.9, 0.87 + rnd() * 0.03); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 14 + rnd() * 30, p[1] + (rnd() - 0.5) * 2); ctx.stroke(); }
  // 亭台
  const pv = M(0.3, 0.8);
  ctx.fillStyle = '#e6dcc4'; ctx.fillRect(pv[0] - 42, pv[1], 84, 6);
  ctx.strokeStyle = 'rgba(90,60,30,.6)'; ctx.lineWidth = 0.9;
  for (let i = 0; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(pv[0] - 38 + i * 9.5, pv[1]); ctx.lineTo(pv[0] - 38 + i * 9.5, pv[1] - 6); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(pv[0] - 42, pv[1] - 6); ctx.lineTo(pv[0] + 42, pv[1] - 6); ctx.stroke();
  ctx.fillStyle = 'rgba(232,222,198,.92)'; ctx.fillRect(pv[0] - 30, pv[1] - 26, 60, 26);
  ctx.fillStyle = 'rgba(60,48,36,.55)'; ctx.fillRect(pv[0] - 9, pv[1] - 20, 18, 20);
  ctx.fillStyle = '#b5432e'; for (const dx of [-30, -12, 12, 30]) ctx.fillRect(pv[0] + dx - 1.5, pv[1] - 26, 3, 26);
  const eave = (yb, half, rise) => {
    ctx.beginPath(); ctx.moveTo(pv[0] - half, pv[1] + yb); ctx.quadraticCurveTo(pv[0] - half * 0.45, pv[1] + yb - 5, pv[0], pv[1] + yb - rise);
    ctx.quadraticCurveTo(pv[0] + half * 0.45, pv[1] + yb - 5, pv[0] + half, pv[1] + yb); ctx.quadraticCurveTo(pv[0], pv[1] + yb - 7, pv[0] - half, pv[1] + yb); ctx.closePath();
    ctx.fillStyle = '#39424a'; ctx.fill(); ctx.strokeStyle = 'rgba(217,185,106,0.85)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = 'rgba(20,24,28,.5)'; ctx.lineWidth = 0.6; for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(pv[0] + i * half / 7, pv[1] + yb - 1); ctx.lineTo(pv[0] + i * half / 14, pv[1] + yb - rise * 0.8); ctx.stroke(); }
    ctx.strokeStyle = '#39424a'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(pv[0] - half, pv[1] + yb); ctx.quadraticCurveTo(pv[0] - half - 5, pv[1] + yb - 1, pv[0] - half - 9, pv[1] + yb - 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pv[0] + half, pv[1] + yb); ctx.quadraticCurveTo(pv[0] + half + 5, pv[1] + yb - 1, pv[0] + half + 9, pv[1] + yb - 7); ctx.stroke();
  };
  eave(-26, 46, 18); eave(-42, 34, 16);
  ctx.fillStyle = '#c9a84a'; ctx.beginPath(); ctx.arc(pv[0], pv[1] - 60, 2.6, 0, 6.2832); ctx.fill();
  { const mr = mulberry32(73); for (let i = 0; i < 34; i++) { const p = M(0.1 + mr() * 0.86, 0.74 + mr() * 0.1); ctx.fillStyle = ['#8e2f22', '#b5432e', '#d0633a', '#e08a4a'][i % 4]; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.ellipse(p[0], p[1], 2.4, 1.3, mr() * 3.14, 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; }
  [[0.16, 0.8, 26, 16], [0.44, 0.83, 30, 16], [0.62, 0.8, 24, 14], [0.84, 0.83, 34, 16]].forEach(([u, v, rx, ry], i) => { const p = M(u, v); foliage(ctx, p[0], p[1], rx, ry, { count: 40, palette: ['#8e2f22', '#b5432e', '#d0633a'], size: [4, 8], seed: 70 + i, type: 'ov', vein: 0, shade: 0.1 }); });
  ctx.restore();
  ctx.strokeStyle = 'rgba(217,185,106,0.75)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(M(0.07, 0.1)[0], M(0.07, 0.1)[1]); ctx.lineTo(M(1, 0.1)[0], M(1, 0.1)[1]); ctx.moveTo(M(0.07, 0.9)[0], M(0.07, 0.9)[1]); ctx.lineTo(M(1, 0.9)[0], M(1, 0.9)[1]); ctx.stroke();
  // 残裂折痕
  inkLine(ctx, [M(0.2, 0.02), M(0.215, 0.3), M(0.19, 0.62), M(0.21, 0.98)], { w: 1.1, color: '#4a3a26', alpha: 0.5, seed: 3, jitter: 1.6 });
  inkLine(ctx, [M(0.62, 0.02), M(0.6, 0.4), M(0.635, 0.7), M(0.61, 0.98)], { w: 0.9, color: '#4a3a26', alpha: 0.4, seed: 5, jitter: 1.6 });
  { const fr = mulberry32(63); ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 110; i++) { const v = fr(), p = M(0.01 + fr() * 0.03, v), ang = Math.PI + (fr() - 0.5) * 1.3, L = 3 + fr() * 10; ctx.strokeStyle = fr() < 0.5 ? 'rgba(238,228,200,' + (0.3 + fr() * 0.45) + ')' : 'rgba(120,96,60,' + (0.25 + fr() * 0.3) + ')'; ctx.lineWidth = 0.5 + fr() * 0.5; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(ang) * L, p[1] + Math.sin(ang) * L * 0.6); ctx.stroke(); }
    ctx.restore(); }
  ctx.restore();
}

function drawRoll(ctx) {
  const X0 = 800, R = 46, X1 = X0 + 2 * R, Y0 = 372, Y1 = 548, CX = X0 + R;
  ctx.save(); ctx.filter = 'blur(14px)'; ctx.fillStyle = 'rgba(6,4,2,0.6)';
  ctx.beginPath(); ctx.ellipse(CX - 30, (Y0 + Y1) / 2 + 14, R * 1.2, (Y1 - Y0) / 2 + 4, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  // 远端紫檀轴头
  ctx.fillStyle = lin(ctx, CX - 11, 0, CX + 11, 0, [[0, '#140807'], [0.55, '#5a2a1e'], [1, '#2a120d']]);
  ctx.beginPath(); ctx.roundRect(CX - 11, Y0 - 24, 22, 30, 6); ctx.fill();
  ctx.beginPath(); ctx.ellipse(CX, Y0, R, R * 0.3, 0, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = lin(ctx, X0, 0, X1, 0, [[0, '#050810'], [0.6, '#17274c'], [1, '#0a1224']]); ctx.fill();
  // 卷筒身
  ctx.save();
  ctx.beginPath(); ctx.rect(X0, Y0, 2 * R, Y1 - Y0); ctx.clip();
  ctx.fillStyle = lin(ctx, X0, 0, X1, 0, [[0, '#060a16'], [0.3, '#101d3a'], [0.58, '#21376a'], [0.8, '#3a5790'], [0.93, '#1f3159'], [1, '#0a1224']]);
  ctx.fillRect(X0, Y0, 2 * R, Y1 - Y0);
  const mp = (u, y) => [CX + R * Math.sin((u - 0.5) * Math.PI), y];
  { const wr = mulberry32(71);
    for (let i = -30; i < 90; i++) {
      const y0 = Y0 + i * 2.6;
      ctx.strokeStyle = i % 2 ? 'rgba(164,194,244,' + (0.06 + wr() * 0.08) + ')' : 'rgba(4,8,20,' + (0.1 + wr() * 0.14) + ')';
      ctx.lineWidth = 0.7; ctx.beginPath();
      for (let k = 0; k <= 20; k++) { const u = k / 20, p = mp(u, y0 + u * 9); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
      ctx.stroke();
    } }
  ctx.lineCap = 'round';
  for (let k = 0; k < 5; k++) {
    const y0 = Y0 + 30 + k * 29;
    ctx.strokeStyle = 'rgba(208,168,84,0.6)'; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let i = 0; i <= 50; i++) { const u = i / 50, p = mp(u, y0 + Math.sin(u * Math.PI * 4 + k * 1.7) * 7); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    ctx.stroke();
    for (let j = 0; j < 4; j++) {
      const u0 = 0.125 + j * 0.25 + (k % 2) * 0.125, yc = y0 + Math.sin(u0 * Math.PI * 4 + k * 1.7) * 7;
      ctx.strokeStyle = 'rgba(208,168,84,0.5)'; ctx.lineWidth = 1.1; ctx.beginPath();
      for (let i = 0; i <= 22; i++) { const th = i / 22 * Math.PI * 2.6, p = mp(u0 + Math.cos(th) * 0.05 * (1 - i / 30), yc + 9 + Math.sin(th) * 6 * (1 - i / 30)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
      ctx.stroke();
      ctx.fillStyle = 'rgba(216,178,94,0.52)';
      for (let q = -2; q <= 2; q++) {
        const a = q * 0.5 - Math.PI / 2, L = q === 0 ? 9 : 7;
        ctx.beginPath();
        for (let i = 0; i <= 8; i++) { const t = i / 8, w = Math.sin(Math.PI * t) * 2.3, p = mp(u0 + (Math.cos(a) * L * t - Math.sin(a) * w) * 0.007, yc - 8 + Math.sin(a) * L * t + Math.cos(a) * w); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
        for (let i = 8; i >= 0; i--) { const t = i / 8, w = Math.sin(Math.PI * t) * 2.3, p = mp(u0 + (Math.cos(a) * L * t + Math.sin(a) * w) * 0.007, yc - 8 + Math.sin(a) * L * t - Math.cos(a) * w); ctx.lineTo(p[0], p[1]); }
        ctx.closePath(); ctx.fill();
      }
    }
  }
  for (let k = 0; k < 5; k++) {
    const y0 = Y0 + 44 + k * 29;
    ctx.strokeStyle = 'rgba(232,196,110,0.5)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i <= 50; i++) { const u = i / 50, p = mp(u, y0 + Math.sin(u * Math.PI * 4 + k * 1.7 + 1.57) * 9); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    ctx.stroke();
    for (let j = 0; j < 4; j++) {
      const u0 = 0.25 + j * 0.25 + (k % 2) * 0.125, yc = y0 + Math.sin(u0 * Math.PI * 4 + k * 1.7 + 1.57) * 9;
      for (let pI = 0; pI < 6; pI++) { const a = pI * Math.PI / 3 + 0.3; ctx.fillStyle = 'rgba(226,188,104,0.44)'; ctx.beginPath(); ctx.ellipse(mp(u0 + Math.cos(a) * 0.035, yc)[0], yc + Math.sin(a) * 5, 4.2, 1.8, a, 0, 6.2832); ctx.fill(); }
      ctx.fillStyle = 'rgba(252,228,152,0.62)'; ctx.beginPath(); ctx.arc(mp(u0, yc)[0], yc, 1.8, 0, 6.2832); ctx.fill();
    }
  }
  // 锦边
  for (const [ya, yb] of [[Y0, Y0 + 13], [Y1 - 13, Y1]]) {
    ctx.fillStyle = 'rgba(8,14,30,0.6)'; ctx.fillRect(X0, ya, 2 * R, yb - ya);
    ctx.fillStyle = 'rgba(214,176,92,0.7)'; ctx.fillRect(X0, ya + 1, 2 * R, 1.4); ctx.fillRect(X0, yb - 2.4, 2 * R, 1.4);
    ctx.fillStyle = 'rgba(214,176,92,0.55)';
    for (let i = 0; i < 9; i++) { const p = mp(0.08 + i * 0.105, (ya + yb) / 2); ctx.beginPath(); ctx.moveTo(p[0] - 3, p[1]); ctx.lineTo(p[0], p[1] - 2.6); ctx.lineTo(p[0] + 3, p[1]); ctx.lineTo(p[0], p[1] + 2.6); ctx.closePath(); ctx.fill(); }
  }
  // 圆柱明暗 + 暖灯受光
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = lin(ctx, X0, 0, X1, 0, [[0, 'rgb(40,44,60)'], [0.3, 'rgb(150,150,160)'], [0.62, 'rgb(255,255,255)'], [0.86, 'rgb(236,236,236)'], [1, 'rgb(120,120,130)']]);
  ctx.fillRect(X0, Y0, 2 * R, Y1 - Y0);
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = lin(ctx, X0, 0, X1, 0, [[0, 'rgba(255,186,104,0)'], [0.55, 'rgba(255,186,104,0.04)'], [0.84, 'rgba(255,196,116,0.4)'], [1, 'rgba(255,186,104,0.1)']]);
  ctx.fillRect(X0, Y0, 2 * R, Y1 - Y0);
  ctx.restore();
  // 近端卷口
  ctx.beginPath(); ctx.ellipse(CX, Y1, R, R * 0.42, 0, 0, 6.2832);
  ctx.fillStyle = lin(ctx, X0, 0, X1, 0, [[0, '#6e6248'], [0.5, '#c9bb94'], [1, '#e6dab4']]); ctx.fill();
  ctx.strokeStyle = 'rgba(60,44,20,0.5)'; ctx.lineWidth = 1; ctx.stroke();
  for (const k of [0.84, 0.66, 0.48, 0.3]) { ctx.beginPath(); ctx.ellipse(CX, Y1, R * k, R * 0.42 * k, 0, 0, 6.2832); ctx.strokeStyle = 'rgba(80,60,30,0.4)'; ctx.stroke(); }
  // 近端紫檀轴头
  ctx.fillStyle = lin(ctx, CX - 13, 0, CX + 13, 0, [[0, '#140807'], [0.5, '#5a2a1e'], [0.8, '#7a3c2a'], [1, '#2a120d']]);
  ctx.beginPath(); ctx.roundRect(CX - 13, Y1 - 2, 26, 42, 8); ctx.fill();
  ctx.beginPath(); ctx.ellipse(CX, Y1 + 38, 12, 5.5, 0, 0, 6.2832); ctx.fillStyle = '#7a3e2c'; ctx.fill();
  ctx.fillStyle = 'rgba(255,214,170,0.35)'; ctx.fillRect(CX + 3, Y1 + 2, 2, 32);
}

function brassWeight(ctx, x, y, w, h = 15) {
  ctx.save();
  ctx.filter = 'blur(6px)'; ctx.fillStyle = 'rgba(6,4,2,0.55)'; ctx.fillRect(x - 4, y + 6, w + 4, h); ctx.filter = 'none';
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#f8e6a8'], [0.35, '#d4a84a'], [1, '#7e5a1e']]);
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 4); ctx.fill();
  ctx.fillStyle = 'rgba(255,250,226,0.7)'; ctx.fillRect(x + 5, y + 2, w - 10, 1.8);
  ctx.fillStyle = 'rgba(90,62,18,0.5)'; ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2 + 1, 3, 0, 6.2832); ctx.fill();
  ctx.restore();
}

/* ───────── 主角：命纸夹层 · 方胜小笺 ───────── */
const QO = [[600, 600], [1230, 586], [1284, 778], [548, 796]];
function diamond(ctx, ox, oy, a, b) {
  const P = [[ox - a, oy], [ox, oy - b], [ox + a, oy], [ox, oy + b]];
  ctx.save();
  ctx.fillStyle = 'rgba(84,56,24,0.95)';
  ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1] + 2.6); ctx.lineTo(P[3][0], P[3][1] + 3.8); ctx.lineTo(P[2][0], P[2][1] + 2.6); ctx.lineTo(P[2][0], P[2][1]); ctx.lineTo(P[3][0], P[3][1]); ctx.lineTo(P[0][0], P[0][1]); ctx.closePath(); ctx.fill();
  const fac = [['#f8e9b6', '#e8d098'], ['#fff9de', '#f2e0ac'], ['#dcc088', '#c4a66e'], ['#c4a66e', '#a98b56']];
  for (let k = 0; k < 4; k++) {
    const p0 = P[k], p1 = P[(k + 1) % 4];
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.closePath();
    const g = ctx.createLinearGradient(ox, oy, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2);
    g.addColorStop(0, fac[k][1]); g.addColorStop(1, fac[k][0]); ctx.fillStyle = g; ctx.fill();
  }
  ctx.save(); poly(ctx, P); ctx.clip();
  ctx.filter = 'blur(2px)'; ctx.strokeStyle = 'rgba(150,100,44,0.42)'; ctx.lineWidth = 6; poly(ctx, P); ctx.stroke(); ctx.filter = 'none';
  ctx.restore();
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255,253,236,0.95)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(P[0][0] + 2, P[0][1] - 1); ctx.lineTo(P[2][0] - 2, P[2][1] - 1); ctx.moveTo(ox + 1.2, P[1][1] + 2); ctx.lineTo(ox + 1.2, P[3][1] - 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(96,64,28,0.7)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(P[0][0] + 2, P[0][1] + 0.8); ctx.lineTo(P[2][0] - 2, P[2][1] + 0.8); ctx.moveTo(ox - 0.8, P[1][1] + 2); ctx.lineTo(ox - 0.8, P[3][1] - 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,84,40,0.8)'; ctx.lineWidth = 1.3; ctx.lineJoin = 'round'; poly(ctx, P); ctx.stroke();
  ctx.restore();
  return P;
}
function fangsheng(ctx, cx, cy, a, b) {
  ctx.save(); ctx.filter = 'blur(5px)'; ctx.fillStyle = 'rgba(14,8,3,0.6)';
  ctx.beginPath(); ctx.moveTo(cx - a - 26, cy + 12); ctx.lineTo(cx + 18, cy - b - 4); ctx.lineTo(cx + a + 26, cy - 4); ctx.lineTo(cx - 18, cy + b + 12); ctx.closePath(); ctx.fill(); ctx.filter = 'none'; ctx.restore();
  const P1 = diamond(ctx, cx - 25, cy + 7, a, b);
  ctx.save(); poly(ctx, P1); ctx.clip(); ctx.filter = 'blur(4px)'; ctx.fillStyle = 'rgba(44,26,8,0.5)';
  ctx.beginPath(); ctx.moveTo(cx + 25 - a - 6, cy - 7 + 5); ctx.lineTo(cx + 25, cy - 7 - b + 5); ctx.lineTo(cx + 25 + a - 6, cy - 7 + 5); ctx.lineTo(cx + 25, cy - 7 + b + 5); ctx.closePath(); ctx.fill(); ctx.restore();
  diamond(ctx, cx + 25, cy - 7, a, b);
  softBlob(ctx, cx + 10, cy - 6, a * 1.3, b * 1.5, '#ffe2a0', 0.16, 0, 'screen');
}

function spatula(ctx, S, E) {
  const dx = E[0] - S[0], dy = E[1] - S[1], L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
  ctx.save(); ctx.translate(S[0], S[1]); ctx.rotate(ang);
  ctx.filter = 'blur(5px)'; ctx.fillStyle = 'rgba(6,4,2,0.55)'; ctx.beginPath(); ctx.roundRect(8, 5, L + 4, 21, 10); ctx.fill(); ctx.filter = 'none';
  ctx.beginPath(); ctx.moveTo(0, 5); ctx.quadraticCurveTo(0, -1, 16, -1); ctx.lineTo(L - 8, -3); ctx.quadraticCurveTo(L + 4, -3, L + 4, 8); ctx.quadraticCurveTo(L + 4, 19, L - 8, 19); ctx.lineTo(16, 15); ctx.quadraticCurveTo(0, 15, 0, 5); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, -3, 0, 19, [[0, '#f4e0a6'], [0.4, '#dcbf7e'], [1, '#96743a']]); ctx.fill();
  ctx.strokeStyle = 'rgba(92,66,28,0.65)'; ctx.lineWidth = 1; ctx.stroke();
  for (const t of [0.36, 0.7]) { ctx.strokeStyle = 'rgba(104,76,34,0.65)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(L * t, -2); ctx.lineTo(L * t, 17.5); ctx.stroke(); ctx.strokeStyle = 'rgba(255,248,214,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L * t + 2.5, -2); ctx.lineTo(L * t + 2.5, 17.5); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(116,86,38,0.16)'; ctx.lineWidth = 0.7; for (let i = 0; i < 5; i++) { const y = 1.2 + i * 3.3; ctx.beginPath(); ctx.moveTo(12, y); ctx.lineTo(L, y + 0.5); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,252,230,0.5)'; ctx.fillRect(12, -0.6, L - 18, 1.6);
  ctx.restore();
}

function drawHero(ctx) {
  const Q = QO, M = (u, v) => bil(Q, u, v), nz = makeNoise(31), rnd = mulberry32(57);
  ctx.save(); ctx.filter = 'blur(9px)'; ctx.fillStyle = 'rgba(6,4,2,0.6)';
  poly(ctx, [M(-0.012, 0.05), M(1.012, 0.05), M(1.022, 1.08), M(-0.022, 1.09)]); ctx.fill(); ctx.restore();
  const path = (c) => {
    const p0 = M(0, 0); c.moveTo(p0[0], p0[1]);
    const p1 = M(1, 0); c.lineTo(p1[0], p1[1]);
    for (let i = 1; i <= 20; i++) { const v = i / 20, p = M(1 - nz.v(v * 7, 1.3) * 0.012, v); c.lineTo(p[0], p[1]); }
    for (let i = 1; i <= 30; i++) { const u = 1 - i / 30, p = M(u, 1 - nz.v(u * 10, 4.4) * 0.02 - (Math.abs(u - 0.22) < 0.025 ? 0.045 : 0)); c.lineTo(p[0], p[1]); }
    for (let i = 1; i < 20; i++) { const v = 1 - i / 20, p = M(nz.v(v * 6, 7.7) * 0.014, v); c.lineTo(p[0], p[1]); }
    c.closePath();
  };
  wash(ctx, path, { grad: { x0: 600, y0: 590, x1: 1260, y1: 800, stops: [[0, '#b59666', 1], [0.55, '#a3835a', 1], [1, '#86683f', 1]] }, alpha: 1, layers: 2, seed: 9, mottle: 0.45 });
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  softBlob(ctx, 760, 690, 190, 70, '#4f7f78', 0.14, 0, 'multiply');
  softBlob(ctx, 980, 742, 150, 50, '#3f6f7c', 0.12, 0, 'multiply');
  for (let i = 0; i < 16; i++) softBlob(ctx, 560 + rnd() * 700, 600 + rnd() * 190, 30 + rnd() * 80, 14 + rnd() * 30, '#6a4a26', 0.1 + rnd() * 0.12, 0, 'multiply');
  ctx.strokeStyle = 'rgba(70,48,22,0.16)'; ctx.lineWidth = 0.8;
  for (let i = 0; i < 170; i++) { const p = M(rnd(), rnd()), ang = rnd() * Math.PI, L = 8 + rnd() * 30; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(ang) * L, p[1] + Math.sin(ang) * L * 0.5); ctx.stroke(); }
  ctx.restore();

  const mi = (u, v) => M(0.035 + u * 0.93, 0.07 + v * 0.86);
  const TL = mi(0, 0), TR = mi(1, 0), BR = mi(1, 1), BL = mi(0, 1), A = mi(0.5, 1), B = mi(1, 0.34);
  let dx = B[0] - A[0], dy = B[1] - A[1]; const dl = Math.hypot(dx, dy); dx /= dl; dy /= dl;
  let nx = -dy, ny = dx, h = (BR[0] - A[0]) * nx + (BR[1] - A[1]) * ny; if (h < 0) { nx = -nx; ny = -ny; h = -h; }
  const T = [BR[0] - 1.44 * h * nx, BR[1] - 1.44 * h * ny];
  // 夹层暗影
  ctx.save(); ctx.filter = 'blur(5px)';
  ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(BR[0], BR[1]); ctx.closePath();
  ctx.fillStyle = lin(ctx, A[0], A[1], A[0] + nx * h, A[1] + ny * h, [[0, 'rgba(20,12,5,0.58)'], [0.5, 'rgba(20,12,5,0.26)'], [1, 'rgba(20,12,5,0.05)']]); ctx.fill(); ctx.restore();
  // 方胜小笺（空白无字）
  const cx = (A[0] + B[0] + BR[0]) / 3 + nx * 6, cy = (A[1] + B[1] + BR[1]) / 3 + ny * 6 - 8;
  fangsheng(ctx, cx, cy, 72, 38);
  // 竹启子
  const S = [T[0] - 4, T[1] + 30];
  spatula(ctx, S, [S[0] + 300, S[1] + 92]);
  // 平铺命纸
  ctx.save();
  ctx.beginPath(); ctx.moveTo(TL[0], TL[1]); ctx.lineTo(TR[0], TR[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(A[0], A[1]); ctx.lineTo(BL[0], BL[1]); ctx.closePath(); ctx.clip();
  ctx.fillStyle = lin(ctx, 600, 590, 1250, 800, [[0, 'rgba(248,242,224,0.42)'], [0.6, 'rgba(236,226,198,0.3)'], [1, 'rgba(226,214,184,0.38)']]);
  ctx.fillRect(500, 560, 820, 260);
  softBlob(ctx, 770, 662, 210, 48, '#fff4d6', 0.16, -0.05, 'screen');
  softBlob(ctx, 1020, 640, 170, 34, '#fff4d6', 0.13, -0.05, 'screen');
  softBlob(ctx, 900, 724, 250, 40, '#3a2410', 0.14, -0.05, 'multiply');
  softBlob(ctx, 880, 700, 150, 44, '#2a1808', 0.2, -0.06, 'multiply');
  softBlob(ctx, 1120, 668, 90, 26, '#2a1808', 0.16, -0.06, 'multiply');
  for (let i = 0; i < 900; i++) {
    const p = mi(rnd(), rnd()), ang = (rnd() - 0.5) * 1.4, L = 6 + rnd() * rnd() * 52;
    ctx.strokeStyle = rnd() < 0.6 ? `rgba(255,252,240,${0.1 + rnd() * 0.16})` : `rgba(96,72,40,${0.05 + rnd() * 0.08})`;
    ctx.lineWidth = 0.4 + rnd() * 0.6; ctx.beginPath(); ctx.moveTo(p[0], p[1]);
    ctx.quadraticCurveTo(p[0] + Math.cos(ang) * L * 0.5, p[1] + Math.sin(ang) * L * 0.3 + (rnd() - 0.5) * 6, p[0] + Math.cos(ang) * L, p[1] + Math.sin(ang) * L * 0.5); ctx.stroke();
  }
  ctx.filter = 'blur(9px)'; ctx.fillStyle = 'rgba(16,9,3,0.46)';
  ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(T[0] - 18, T[1] + 16); ctx.closePath(); ctx.fill(); ctx.filter = 'none';
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,250,232,0.42)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(BL[0], BL[1]); ctx.lineTo(TL[0], TL[1]); ctx.lineTo(TR[0], TR[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(36,22,8,0.38)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(TR[0], TR[1]); ctx.lineTo(B[0], B[1]); ctx.moveTo(A[0], A[1]); ctx.lineTo(BL[0], BL[1]); ctx.stroke();
  // 掀起的命纸一角
  const cA = [(A[0] + T[0]) / 2 - 18, (A[1] + T[1]) / 2 - 22], cB = [(B[0] + T[0]) / 2 + 18, (B[1] + T[1]) / 2 - 6], cF = [(A[0] + B[0]) / 2 - nx * 8, (A[1] + B[1]) / 2 - ny * 8];
  const flap = (c) => { c.moveTo(A[0], A[1]); c.quadraticCurveTo(cA[0], cA[1], T[0], T[1]); c.quadraticCurveTo(cB[0], cB[1], B[0], B[1]); c.quadraticCurveTo(cF[0], cF[1], A[0], A[1]); c.closePath(); };
  const fm = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  wash(ctx, flap, { grad: { x0: fm[0], y0: fm[1], x1: T[0], y1: T[1], stops: [[0, '#d6c69e', 0.6], [0.55, '#efe4c4', 0.72], [1, '#fffaea', 0.9]] }, alpha: 1, layers: 1, mottle: 0 });
  ctx.save(); ctx.beginPath(); flap(ctx); ctx.clip();
  softBlob(ctx, T[0] - 12, T[1] + 22, 70, 24, '#ffffff', 0.42, -0.7, 'screen');
  softBlob(ctx, fm[0] + (T[0] - fm[0]) * 0.3, fm[1] + (T[1] - fm[1]) * 0.3, 120, 22, '#5a3c18', 0.16, -0.5, 'multiply');
  for (let i = 0; i < 70; i++) { const u = rnd(), v = rnd(), p = [A[0] + (T[0] - A[0]) * u * v + (B[0] - A[0]) * (1 - v), A[1] + (T[1] - A[1]) * u * v + (B[1] - A[1]) * (1 - v)], ang = (rnd() - 0.5) * 1.4, L = 5 + rnd() * 22; ctx.strokeStyle = `rgba(255,253,244,${0.14 + rnd() * 0.18})`; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(ang) * L, p[1] + Math.sin(ang) * L * 0.5); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(110,84,46,0.5)'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(cA[0], cA[1], T[0], T[1]); ctx.quadraticCurveTo(cB[0], cB[1], B[0], B[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,253,240,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(A[0] + 3, A[1] - 2); ctx.quadraticCurveTo(cA[0] + 3, cA[1] - 1, T[0] + 1, T[1] + 2); ctx.stroke();
  inkLine(ctx, [A, [(A[0] + B[0]) / 2 - nx * 8, (A[1] + B[1]) / 2 - ny * 8], B], { w: 1.6, color: '#3c2610', alpha: 0.4, seed: 2, jitter: 0.4 });
  return [cx, cy];
}

/* ───────── 案头器物 ───────── */
function scrap(ctx, x, y, w, ang, seed = 1) {
  const rnd = mulberry32(seed);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.filter = 'blur(7px)'; ctx.fillStyle = 'rgba(6,4,2,0.4)'; ctx.beginPath(); ctx.ellipse(-2, w * 0.07, w * 0.5, w * 0.07, 0, 0, 6.2832); ctx.fill(); ctx.filter = 'none';
  const top = [], bot = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, px = -w / 2 + w * t, curl = Math.pow(t, 2.2) * w * 0.16 - Math.sin(t * Math.PI) * w * 0.05;
    top.push([px, curl - w * 0.1 * Math.sin(Math.PI * (0.12 + 0.8 * t)) + (rnd() - 0.5) * 1.6]);
    bot.push([px, curl + w * 0.045 * Math.sin(Math.PI * (0.2 + 0.7 * t)) + (rnd() - 0.5) * 2.2]);
  }
  const outline = (c) => { c.moveTo(top[0][0], top[0][1]); for (const p of top) c.lineTo(p[0], p[1]); for (let i = bot.length - 1; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1]); c.closePath(); };
  ctx.beginPath(); outline(ctx);
  ctx.fillStyle = lin(ctx, -w / 2, -w * 0.1, w / 2, w * 0.12, [[0, '#d8c090', 0.82], [0.5, '#e8d6aa', 0.86], [1, '#f6ecd0', 0.9]]); ctx.fill();
  ctx.save(); ctx.clip();
  softBlob(ctx, w * 0.1, 0, w * 0.22, w * 0.05, '#8a6a3a', 0.24, 0, 'multiply');
  softBlob(ctx, -w * 0.2, -w * 0.02, w * 0.14, w * 0.04, '#6a5030', 0.18, 0, 'multiply');
  for (let i = 0; i < 100; i++) { const px = -w / 2 + w * rnd(), py = (rnd() - 0.5) * w * 0.14, a = (rnd() - 0.5) * 0.9, L = 4 + rnd() * 16; ctx.strokeStyle = rnd() < 0.55 ? 'rgba(255,252,238,' + (0.16 + rnd() * 0.26) + ')' : 'rgba(104,78,40,' + (0.1 + rnd() * 0.18) + ')'; ctx.lineWidth = 0.4 + rnd() * 0.5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L * 0.5); ctx.stroke(); }
  softBlob(ctx, w * 0.42, -w * 0.06, w * 0.16, w * 0.05, '#ffffff', 0.52, -0.5, 'screen');
  ctx.restore();
  ctx.strokeStyle = 'rgba(96,68,34,0.4)'; ctx.lineWidth = 0.7; ctx.beginPath(); outline(ctx); ctx.stroke();
  for (let i = 0; i < 50; i++) { const p = rnd() < 0.5 ? top[Math.floor(rnd() * 40)] : bot[Math.floor(rnd() * 40)], a = (rnd() - 0.5) * 2.4, L = 2 + rnd() * 7; ctx.strokeStyle = 'rgba(242,232,206,' + (0.3 + rnd() * 0.42) + ')'; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L); ctx.stroke(); }
  ctx.restore();
}

function bowl(ctx, cx, cy, rx) {
  const h = rx * 0.6;
  ctx.save();
  ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgba(6,4,2,0.6)'; ctx.beginPath(); ctx.ellipse(cx - 20, cy + 10, rx * 1.08, rx * 0.32, 0, 0, 6.2832); ctx.fill(); ctx.filter = 'none';
  ctx.beginPath(); ctx.moveTo(cx - rx, cy); ctx.bezierCurveTo(cx - rx * 0.95, cy + h * 1.1, cx - rx * 0.5, cy + h, cx, cy + h); ctx.bezierCurveTo(cx + rx * 0.5, cy + h, cx + rx * 0.95, cy + h * 1.1, cx + rx, cy); ctx.closePath();
  ctx.fillStyle = lin(ctx, cx - rx, cy, cx + rx, cy + h, [[0, '#4c7a6c'], [0.5, '#86b2a2'], [1, '#c6e0d2']]); ctx.fill();
  { const cr = mulberry32(88); ctx.save(); ctx.beginPath(); ctx.moveTo(cx - rx, cy); ctx.bezierCurveTo(cx - rx * 0.95, cy + h * 1.1, cx - rx * 0.5, cy + h, cx, cy + h); ctx.bezierCurveTo(cx + rx * 0.5, cy + h, cx + rx * 0.95, cy + h * 1.1, cx + rx, cy); ctx.closePath(); ctx.clip(); ctx.lineCap = 'round';
    for (let i = 0; i < 34; i++) { let px = cx - rx + cr() * rx * 2, py = cy + cr() * h; ctx.strokeStyle = cr() < 0.5 ? 'rgba(22,50,42,0.42)' : 'rgba(236,250,242,0.38)'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(px, py); for (let k = 0; k < 3; k++) { px += (cr() - 0.5) * 32; py += (cr() - 0.3) * 18; ctx.lineTo(px, py); } ctx.stroke(); }
    ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * 0.3, 0, 0, 6.2832); ctx.fillStyle = '#a4cabb'; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy + 2, rx * 0.9, rx * 0.25, 0, 0, 6.2832); ctx.clip();
  ctx.fillStyle = lin(ctx, cx - rx, cy, cx + rx, cy, [[0, '#0e2228'], [0.55, '#1b3a3e'], [1, '#2a5250']]); ctx.fillRect(cx - rx, cy - rx, rx * 2, rx * 2);
  softBlob(ctx, cx + rx * 0.42, cy + 1, rx * 0.36, rx * 0.13, '#ffcf78', 0.85, 0, 'screen');
  softBlob(ctx, cx + rx * 0.44, cy + 1, rx * 0.11, rx * 0.045, '#fff6d8', 0.95, 0, 'screen');
  ctx.fillStyle = 'rgba(255,240,196,0.75)'; ctx.beginPath(); ctx.ellipse(cx + rx * 0.44, cy + 1, rx * 0.1, rx * 0.022, 0, 0, 6.2832); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(cx - rx * 0.3, cy + 3, rx * 0.34, rx * 0.07, -0.1, 0.2, 2.9); ctx.stroke();
  ctx.strokeStyle = 'rgba(24,52,44,0.65)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * 0.3, 0, 0, 6.2832); ctx.stroke();
  ctx.restore();
}
function brush(ctx, x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang);
  ctx.filter = 'blur(5px)'; ctx.fillStyle = 'rgba(6,4,2,0.55)'; ctx.fillRect(6, 6, L + 2, 9); ctx.filter = 'none';
  ctx.fillStyle = lin(ctx, 0, -5, 0, 5, [[0, '#e6ca92'], [0.5, '#b98d52'], [1, '#68481f']]);
  ctx.beginPath(); ctx.roundRect(0, -5, L * 0.74, 10, 4); ctx.fill();
  ctx.fillStyle = 'rgba(28,16,8,0.8)'; ctx.fillRect(L * 0.74 - 2, -5.5, 7, 11);
  ctx.beginPath(); ctx.moveTo(L * 0.74 + 5, -5); ctx.quadraticCurveTo(L * 0.9, -5.5, L, 0); ctx.quadraticCurveTo(L * 0.9, 5.5, L * 0.74 + 5, 5); ctx.closePath();
  ctx.fillStyle = lin(ctx, L * 0.74, 0, L, 0, [[0, '#efe6d0'], [0.6, '#cbbd9c'], [1, '#84745a']]); ctx.fill();
  ctx.strokeStyle = 'rgba(104,90,64,0.45)'; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.42)'; ctx.fillRect(4, -4, L * 0.68, 1.5);
  ctx.restore();
}
function drawLamp(ctx) {
  const bx = 1600, by = 468;
  ctx.save(); ctx.filter = 'blur(12px)'; ctx.fillStyle = 'rgba(6,4,2,0.65)'; ctx.beginPath(); ctx.ellipse(bx - 36, by + 12, 124, 30, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.ellipse(bx, by + 10, 98, 30, 0, 0, 6.2832); ctx.fillStyle = lin(ctx, bx - 98, 0, bx + 98, 0, [[0, '#2a1a08'], [0.4, '#6e4e18'], [0.8, '#c79a3c'], [1, '#5a3e12']]); ctx.fill();
  ctx.beginPath(); ctx.ellipse(bx, by, 98, 30, 0, 0, 6.2832); ctx.fillStyle = lin(ctx, bx - 98, 0, bx + 98, 0, [[0, '#3a260c'], [0.35, '#8a6422'], [0.7, '#e2b95a'], [0.88, '#fbe7a6'], [1, '#9a7228']]); ctx.fill();
  ctx.strokeStyle = 'rgba(255,246,206,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(bx, by, 92, 26, 0, 0.1, 2.9); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(bx, by - 4, 42, 13, 0, 0, 6.2832); ctx.fillStyle = lin(ctx, bx - 42, 0, bx + 42, 0, [[0, '#3a260c'], [0.5, '#c79a3c'], [0.85, '#fbe7a6'], [1, '#7a5a1c']]); ctx.fill();
  ctx.fillStyle = lin(ctx, bx - 7, 0, bx + 7, 0, [[0, '#3a260c'], [0.45, '#c99a3c'], [0.75, '#fbe7a6'], [1, '#7a5a1c']]); ctx.fillRect(bx - 6.5, 236, 13, 230);
  for (let k = 0; k < 30; k++) { const yy = 240 + k * 7.6; ctx.strokeStyle = k % 2 ? 'rgba(255,242,184,.32)' : 'rgba(40,24,8,.38)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(bx - 6.5, yy); ctx.lineTo(bx + 6.5, yy); ctx.stroke(); }
  ctx.fillStyle = lin(ctx, bx - 13, 0, bx + 13, 0, [[0, '#3a260c'], [0.5, '#d4a848'], [0.8, '#fbe7a6'], [1, '#7a5a1c']]); ctx.beginPath(); ctx.roundRect(bx - 12, 330, 24, 14, 5); ctx.fill();
  // 墨绿玻璃罩
  ctx.beginPath(); ctx.moveTo(1412, 238); ctx.bezierCurveTo(1416, 176, 1462, 148, 1520, 146); ctx.lineTo(1680, 146); ctx.bezierCurveTo(1738, 148, 1784, 176, 1788, 238); ctx.quadraticCurveTo(1600, 254, 1412, 238); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, 146, 0, 250, [[0, '#082c1f'], [0.45, '#145a40'], [0.85, '#26805c'], [1, '#46b082']]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.filter = 'blur(4px)'; ctx.fillStyle = 'rgba(214,255,236,0.42)'; ctx.beginPath(); ctx.roundRect(1476, 166, 236, 9, 5); ctx.fill();
  ctx.fillStyle = 'rgba(214,255,236,0.18)'; ctx.beginPath(); ctx.roundRect(1450, 186, 300, 5, 3); ctx.fill(); ctx.filter = 'none';
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(232,255,246,0.8)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(1470, 171); ctx.lineTo(1700, 169); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,255,246,0.38)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(1452, 190); ctx.lineTo(1740, 188); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,255,246,0.5)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(1426, 232); ctx.bezierCurveTo(1430, 182, 1466, 156, 1516, 152); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,255,246,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(1774, 232); ctx.bezierCurveTo(1770, 182, 1736, 156, 1688, 152); ctx.stroke();
  ctx.fillStyle = lin(ctx, 1412, 0, 1788, 0, [[0, 'rgba(0,10,6,0.6)'], [0.2, 'rgba(0,10,6,0)'], [0.8, 'rgba(0,10,6,0)'], [1, 'rgba(0,10,6,0.5)']]); ctx.fillRect(1412, 146, 376, 110);
  ctx.fillStyle = lin(ctx, 0, 200, 0, 252, [[0, 'rgba(255,214,130,0)'], [1, 'rgba(255,214,130,0.5)']]); ctx.fillRect(1412, 200, 376, 54);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,238,176,0.95)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(1414, 238); ctx.quadraticCurveTo(1600, 254, 1786, 238); ctx.stroke();
  ctx.filter = 'blur(3px)'; ctx.fillStyle = 'rgba(255,240,190,0.95)'; ctx.beginPath(); ctx.ellipse(1600, 243, 176, 9, 0, 0, 6.2832); ctx.fill(); ctx.filter = 'none';
  softBlob(ctx, 1600, 268, 320, 96, '#ffc56a', 0.62, 0, 'screen');
  softBlob(ctx, 1600, 250, 560, 280, '#ffb85a', 0.26, 0, 'screen');
}

export default {
  async draw(ctx, W, H) {
    drawWall(ctx, W);
    drawWindow(ctx, W, H);
    drawDesk(ctx, W, H);
    drawScroll(ctx);
    drawRoll(ctx);
    brassWeight(ctx, 236, 384, 236);
    brassWeight(ctx, 330, 536, 236);
    const hero = drawHero(ctx);
    scrap(ctx, 300, 706, 124, -0.12, 5);
    scrap(ctx, 398, 752, 104, 0.2, 9);
    scrap(ctx, 214, 764, 92, -0.3, 14);
    bowl(ctx, 1400, 468, 86);
    brush(ctx, 1546, 606, 1306, 550);
    drawLamp(ctx);
    // 夜木色压暗 + 台灯暖光
    ctx.save();
    ctx.beginPath(); ctx.rect(0, DESK_Y, W, H - DESK_Y); ctx.clip();
    ctx.globalCompositeOperation = 'multiply';
    ctx.translate(1080, 630); ctx.scale(1, 0.36);
    const g = ctx.createRadialGradient(0, 0, 80, 0, 0, 1000);
    g.addColorStop(0, 'rgb(255,250,238)'); g.addColorStop(0.45, 'rgb(246,226,192)'); g.addColorStop(0.7, 'rgb(200,166,128)'); g.addColorStop(0.86, 'rgb(112,94,80)'); g.addColorStop(1, 'rgb(50,44,46)');
    ctx.fillStyle = g; ctx.fillRect(-1300, -2200, 2800, 4400);
    ctx.restore();
    softBlob(ctx, 1600, 480, 260, 90, '#ffbe6a', 0.36, 0, 'screen');
    softBlob(ctx, 280, 400, 520, 130, '#3f6a86', 0.16, 0, 'screen');
    lightBeam(ctx, [[1430, 246], [1770, 246], [1640, 800], [660, 716]], '#ffcf8c', 0.26, { blur: 80, comp: 'screen' });
    softBlob(ctx, 1080, 650, 640, 210, '#ffb868', 0.18, 0, 'screen');
    softBlob(ctx, hero[0], hero[1], 210, 100, '#ffd890', 0.16, 0, 'screen');
    const dr = mulberry32(99);
    for (let i = 0; i < 56; i++) {
      const t = 0.05 + dr() * 0.9, s = dr(), x = (1430 + 340 * s) * (1 - t) + (660 + 980 * s) * t, y = 246 + t * 480, r = 0.7 + dr() * 1.6;
      ctx.fillStyle = `rgba(255,232,180,${0.18 + dr() * 0.42})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
    // 整体暗角与纸纹颗粒
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    const vg = ctx.createRadialGradient(980, 520, 520, 980, 540, 1250);
    vg.addColorStop(0, 'rgb(255,255,255)'); vg.addColorStop(0.7, 'rgb(232,226,220)'); vg.addColorStop(1, 'rgb(120,116,120)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore();
    grainOverlay(ctx, W, H, { seed: 21, strength: 0.24 });
    grainOverlay(ctx, W, H, { seed: 37, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.7, strength: 0.66, color: '#100a06' });
  }
};
