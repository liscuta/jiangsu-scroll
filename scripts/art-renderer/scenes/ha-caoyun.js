// 江左补卷录 · 淮阴漕影 —— 河下古镇与总督漕运旧署（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, foliage, tree, brickField, tileRoof, cloudBand } from '../lib/gongbi.js';

const W = 1920, H = 1080, HZ = 560, EH = 520, WALL = 760;
const P = (x, y, z) => [960 + x / z, HZ + (EH - y) / z];
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, HZ + 20, [[0, '#35525c'], [0.32, '#6f908c'], [0.66, '#cfc9a8'], [1, '#f1d7a0']]);
  ctx.fillRect(0, 0, W, HZ + 20);
  softBlob(ctx, 960, 540, 640, 300, '#ffe0a2', 0.55, 0, 'screen');
  softBlob(ctx, 960, 260, 1000, 240, '#a8c4bc', 0.26, 0, 'screen');
  cloudBand(ctx, 430, 150, 640, 70, { color: '#f1e4c6', alpha: 0.5, lineAlpha: 0.28, seed: 3 });
  cloudBand(ctx, 1500, 110, 600, 60, { color: '#e6e2d0', alpha: 0.42, lineAlpha: 0.22, seed: 5 });
  cloudBand(ctx, 1000, 60, 520, 46, { color: '#dfe6dc', alpha: 0.3, lineAlpha: 0.18, seed: 9 });
}
// 飞檐歇山大屋顶（剪影）
function hipRoof(ctx, cx, hw, yE, yT, inset, lift, fill, lineA = 0.55) {
  const path = (c) => {
    c.moveTo(cx - hw, yE - lift);
    c.quadraticCurveTo(cx - hw * 0.86, yE + 7, cx - hw * 0.62, yE);
    c.lineTo(cx + hw * 0.62, yE);
    c.quadraticCurveTo(cx + hw * 0.86, yE + 7, cx + hw, yE - lift);
    c.quadraticCurveTo(cx + hw * 0.8, yE - (yE - yT) * 0.35, cx + hw - inset, yT);
    c.lineTo(cx - hw + inset, yT);
    c.quadraticCurveTo(cx - hw * 0.8, yE - (yE - yT) * 0.35, cx - hw, yE - lift);
    c.closePath();
  };
  ctx.save(); ctx.beginPath(); path(ctx); ctx.fillStyle = fill; ctx.fill(); ctx.clip();
  ctx.strokeStyle = 'rgba(14,22,26,0.3)'; ctx.lineWidth = 1.1;
  const n = Math.round(hw * 2 / 8);
  for (let i = 0; i <= n; i++) { const u = i / n, xb = cx - hw + u * hw * 2, xt = cx - hw + inset + u * (hw * 2 - inset * 2); ctx.beginPath(); ctx.moveTo(xb, yE + 8); ctx.lineTo(xt, yT); ctx.stroke(); }
  ctx.restore();
  inkLine(ctx, [[cx - hw, yE - lift], [cx - hw * 0.86, yE + 5], [cx - hw * 0.62, yE], [cx + hw * 0.62, yE], [cx + hw * 0.86, yE + 5], [cx + hw, yE - lift]], { w: 2.2, color: '#1a282e', alpha: lineA, seed: 7, taper: 0.3 });
}
// 总督漕运公署：重檐飞角大屋顶剪影（隐现于牌坊之后）
function yamen(ctx) {
  const cx = 960, body = lin(ctx, 0, 290, 0, 640, [[0, '#2f444c'], [1, '#66797c']]);
  ctx.save(); ctx.globalAlpha = 0.9;
  ctx.fillStyle = lin(ctx, 0, 440, 0, 660, [[0, '#4a5f66'], [1, '#75888a']]); ctx.fillRect(520, 452, 880, 220);
  ctx.fillStyle = 'rgba(24,36,40,0.35)';
  for (let i = 0; i < 9; i++) ctx.fillRect(560 + i * 100, 462, 14, 200);
  hipRoof(ctx, cx, 520, 458, 402, 96, 24, lin(ctx, 0, 400, 0, 466, [[0, '#27393f'], [1, '#3c5259']]));
  ctx.fillStyle = lin(ctx, 0, 370, 0, 406, [[0, '#4a6068'], [1, '#5d7278']]); ctx.fillRect(628, 368, 664, 38);
  ctx.fillStyle = 'rgba(20,32,36,0.4)'; for (let i = 0; i < 12; i++) ctx.fillRect(646 + i * 56, 374, 22, 26);
  hipRoof(ctx, cx, 436, 372, 292, 196, 30, lin(ctx, 0, 288, 0, 380, [[0, '#22343a'], [1, '#384e55']]));
  ctx.fillStyle = '#1d2d33'; ctx.fillRect(cx - 248, 284, 496, 10);
  for (const s of [-1, 1]) { // 正吻
    ctx.beginPath(); ctx.moveTo(cx + s * 240, 286); ctx.quadraticCurveTo(cx + s * 262, 262, cx + s * 240, 250);
    ctx.quadraticCurveTo(cx + s * 226, 264, cx + s * 222, 286); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  mist(ctx, W, [470, 640], { color: '#efe6d0', alpha: 0.5, count: 22, seed: 12, x0: 300, x1: 1620, rxMin: 160, rxMax: 460, ryMin: 16, ryMax: 52 });
}
// 石构件
function stone(ctx, x0, y0, x1, y1, seed = 1, dir = 'v') {
  const g = dir === 'v'
    ? lin(ctx, x0, 0, x1, 0, [[0, '#b9bdaf'], [0.32, '#9da69e'], [0.78, '#79837f'], [1, '#596361']])
    : lin(ctx, 0, y0, 0, y1, [[0, '#bdc1b2'], [0.3, '#a0a9a1'], [1, '#6f7976']]);
  ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  const rnd = mulberry32(seed), w = x1 - x0, h = y1 - y0;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = rnd() < 0.55 ? 'rgba(38,50,46,0.10)' : 'rgba(230,233,218,0.10)';
    if (dir === 'v') ctx.fillRect(x0 + rnd() * w, y0, 1 + rnd() * 3, h); else ctx.fillRect(x0, y0 + rnd() * h, w, 1 + rnd() * 3);
  }
  for (let i = 0; i < 40; i++) { ctx.fillStyle = rnd() < 0.5 ? 'rgba(30,40,38,0.18)' : 'rgba(236,238,224,0.16)'; ctx.beginPath(); ctx.arc(x0 + rnd() * w, y0 + rnd() * h, 0.6 + rnd() * 1.4, 0, 6.2832); ctx.fill(); }
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, 'rgba(56,78,58,0)'], [0.72, 'rgba(56,78,58,0)'], [1, 'rgba(48,72,52,0.34)']]); ctx.fillRect(x0, y0, w, h);
  ctx.restore();
  ctx.strokeStyle = 'rgba(24,32,32,0.6)'; ctx.lineWidth = 1.4; ctx.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
}
// 浮雕云纹（纯纹饰，绝无文字）
function scroll(ctx, cx, cy, r, dir = 1, a = 0.55, seed = 1) {
  const pts = [];
  for (let i = 0; i <= 26; i++) { const t = i / 26, ang = dir * (t * 4.6 + 0.4), rr = r * (1 - t * 0.86); pts.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr * 0.82]); }
  inkLine(ctx, pts, { w: Math.max(1, r * 0.1), color: '#343d3b', alpha: a, seed, jitter: 0.2, taper: 0.6 });
  inkLine(ctx, pts.map(p => [p[0] - r * 0.07, p[1] - r * 0.08]), { w: Math.max(0.8, r * 0.055), color: '#e3e6d8', alpha: a * 0.75, seed: seed + 1, jitter: 0.2, taper: 0.6 });
}
const PZ = 1.5, pp = (x, y) => P(x, y, PZ);
const X = (x) => pp(x, 0)[0], Y = (y) => pp(0, y)[1];
function queti(ctx, x, yTop, dir, seed) { // 雀替
  const a = [X(x), Y(yTop)], b = [X(x + dir * 96), Y(yTop)], c = [X(x), Y(yTop - 84)];
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.quadraticCurveTo(X(x + dir * 30), Y(yTop - 26), c[0], c[1]); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, a[1], 0, c[1], [[0, '#a9b0a6'], [1, '#77817d']]); ctx.fill();
  ctx.strokeStyle = 'rgba(24,32,32,0.6)'; ctx.lineWidth = 1.3; ctx.stroke();
  scroll(ctx, X(x + dir * 26), Y(yTop - 24), 15, dir, 0.6, seed);
  scroll(ctx, X(x + dir * 56), Y(yTop - 13), 9, -dir, 0.5, seed + 3);
}
function panel(ctx, xa, xb, ya, yb, seed, plaque) {
  const x0 = X(xa), x1 = X(xb), y0 = Y(yb), y1 = Y(ya);
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#5f6967'], [1, '#737d79']]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.strokeStyle = 'rgba(22,30,30,0.6)'; ctx.lineWidth = 1.3; ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0 - 1, y1 - y0 - 1);
  const cy = (y0 + y1) / 2, n = Math.max(2, Math.round((x1 - x0) / 52));
  if (plaque) { // 匾额：净石浮雕（云纹 + 宝相花），绝不写字
    const px0 = X(-150), px1 = X(150), py0 = Y(742), py1 = Y(636);
    ctx.fillStyle = lin(ctx, 0, py0, 0, py1, [[0, '#aeb4a8'], [1, '#8a938d']]); ctx.fillRect(px0 - 9, py0 - 9, px1 - px0 + 18, py1 - py0 + 18);
    ctx.strokeStyle = 'rgba(22,30,30,0.65)'; ctx.lineWidth = 1.5; ctx.strokeRect(px0 - 8.5, py0 - 8.5, px1 - px0 + 17, py1 - py0 + 17);
    ctx.fillStyle = lin(ctx, 0, py0, 0, py1, [[0, '#66706d'], [1, '#7c8682']]); ctx.fillRect(px0, py0, px1 - px0, py1 - py0);
    ctx.strokeStyle = 'rgba(226,230,214,0.5)'; ctx.lineWidth = 1; ctx.strokeRect(px0 + 4.5, py0 + 4.5, px1 - px0 - 9, py1 - py0 - 9);
    const my = (py0 + py1) / 2, mx = (px0 + px1) / 2;
    scroll(ctx, mx, my, 23, 1, 0.7, seed); scroll(ctx, mx, my, 12, -1, 0.5, seed + 2);
    for (const s of [-1, 1]) { scroll(ctx, mx + s * 52, my, 17, s, 0.65, seed + 5 + s); scroll(ctx, mx + s * 82, my - 8, 9, -s, 0.5, seed + 9 + s); }
    for (const s of [-1, 1]) for (const k of [-1, 1]) scroll(ctx, mx + s * 34 + k * 0, my + (s > 0 ? -1 : 1) * 20, 7, s, 0.4, seed + 13 + s);
    for (const s of [-1, 1]) { scroll(ctx, X(s * 186), cy, 15, s, 0.55, seed + 20 + s); scroll(ctx, X(s * 186), cy - 20, 7, -s, 0.4, seed + 24 + s); scroll(ctx, X(s * 186), cy + 20, 7, -s, 0.4, seed + 28 + s); }
  } else {
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, cx = x0 + (x1 - x0) * u;
      scroll(ctx, cx, cy, Math.min(18, (y1 - y0) * 0.3), i % 2 ? 1 : -1, 0.55, seed + i * 3);
    }
  }
}
function paifang(ctx) {
  const px = [-560, -230, 230, 560], ph = [770, 915, 915, 770], pw = [27, 31, 31, 27];
  softBlob(ctx, 960, Y(0) + 30, 560, 46, '#161e1c', 0.55, 0, 'multiply');
  // 柱
  for (let i = 0; i < 4; i++) {
    const x = px[i], h = ph[i], w = pw[i];
    stone(ctx, X(x - w), Y(h), X(x + w), Y(0), 30 + i, 'v');
    ctx.strokeStyle = 'rgba(24,32,32,0.3)'; ctx.lineWidth = 1;
    for (let y = 150; y < h - 60; y += 150) { ctx.beginPath(); ctx.moveTo(X(x - w), Y(y)); ctx.lineTo(X(x + w), Y(y)); ctx.stroke(); }
    // 柱头云罐
    stone(ctx, X(x - w - 8), Y(h + 12), X(x + w + 8), Y(h - 16), 40 + i, 'h');
    ctx.beginPath(); ctx.ellipse(X(x), Y(h + 38), Math.max(0.5, (w + 9) / PZ), Math.max(0.5, 21), 0, 0, 6.2832);
    ctx.fillStyle = lin(ctx, X(x - w), 0, X(x + w), 0, [[0, '#c0c4b5'], [0.5, '#98a19a'], [1, '#626c69']]); ctx.fill();
    ctx.strokeStyle = 'rgba(24,32,32,0.6)'; ctx.lineWidth = 1.3; ctx.stroke();
    scroll(ctx, X(x), Y(h + 38), 9, i % 2 ? 1 : -1, 0.5, 44 + i);
    ctx.beginPath(); ctx.arc(X(x), Y(h + 66), 7, 0, 6.2832); ctx.fillStyle = '#8b948e'; ctx.fill(); ctx.stroke();
  }
  const bar = (xa, xb, ya, yb, seed) => stone(ctx, X(xa), Y(yb), X(xb), Y(ya), seed, 'h');
  for (const s of [-1, 1]) { // 边间
    const xa = s < 0 ? -560 + 27 : 230 + 31, xb = s < 0 ? -230 - 31 : 560 - 27;
    bar(xa, xb, 470, 522, 11 + s); bar(xa, xb, 602, 644, 13 + s);
    panel(ctx, xa, xb, 522, 602, 15 + s, false);
    queti(ctx, xa, 470, 1, 15 + s); queti(ctx, xb, 470, -1, 17 + s);
    for (let i = 1; i < 6; i++) { const x = xa + (xb - xa) * i / 6; ctx.strokeStyle = 'rgba(30,38,38,0.28)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(x), Y(522)); ctx.lineTo(X(x), Y(470)); ctx.stroke(); }
    tileRoof(ctx, [[X(xa - 6), Y(680)], [X(xb + 6), Y(680)], [X(xb + 16), Y(644)], [X(xa - 16), Y(644)]], { rows: 3, seed: 60 + s, color: '#465256', light: '#a7b1b2', ridgeW: 2 });
    ctx.fillStyle = '#2a3438'; ctx.fillRect(X(xa - 4), Y(684), X(xb + 4) - X(xa - 4), 5);
  }
  // 明间
  bar(-199, 199, 560, 618, 21); bar(-199, 199, 764, 816, 23);
  panel(ctx, -199, 199, 618, 764, 25, true);
  queti(ctx, -199, 560, 1, 19); queti(ctx, 199, 560, -1, 20);
  tileRoof(ctx, [[X(-205), Y(856)], [X(205), Y(856)], [X(216), Y(816)], [X(-216), Y(816)]], { rows: 4, seed: 66, color: '#465256', light: '#a7b1b2', ridgeW: 2.2 });
  ctx.fillStyle = '#2a3438'; ctx.fillRect(X(-203), Y(861), X(203) - X(-203), 6);
  // 抱鼓石
  for (let i = 0; i < 4; i++) {
    const x = px[i];
    stone(ctx, X(x - 82), Y(16), X(x + 82), Y(0), 70 + i, 'h');
    for (const s of [-1, 1]) {
      const cx = X(x + s * 62), cy = Y(38), rx = 27, ry = 23;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.2832);
      ctx.fillStyle = lin(ctx, cx - rx, cy - ry, cx + rx, cy + ry, [[0, '#bcc0b1'], [0.5, '#909a94'], [1, '#5a6462']]); ctx.fill();
      ctx.strokeStyle = 'rgba(24,32,32,0.6)'; ctx.lineWidth = 1.3; ctx.stroke();
      scroll(ctx, cx, cy, 13, s, 0.55, 80 + i * 2 + s);
    }
  }
}
// 马头墙（山墙踏步）
function matou(ctx, s, z, hw, seed) {
  for (let i = 2; i >= 0; i--) {
    const xa = s * (WALL + i * 150), xb = s * (WALL + (i + 1) * 150), yt = hw + 150 + i * 105, yb = hw - 120;
    const a = P(xa, yb, z), b = P(xb, yb, z), c = P(xb, yt, z), d = P(xa, yt, z);
    poly(ctx, [a, b, c, d]); ctx.fillStyle = lin(ctx, 0, d[1], 0, a[1], [[0, '#d6d3c4'], [0.6, '#bdbab0'], [1, '#8f948d']]); ctx.fill();
    ctx.strokeStyle = 'rgba(30,38,40,0.4)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(40,50,54,0.18)'; ctx.fillRect(Math.min(c[0], d[0]), d[1], Math.abs(c[0] - d[0]), 8 / z);
    const cap = [P(xa - s * 14, yt + 16, z), P(xb + s * 14, yt + 16, z), P(xb + s * 14, yt - 4, z), P(xa - s * 14, yt - 4, z)];
    poly(ctx, cap); ctx.fillStyle = '#26333a'; ctx.fill();
    const ex = s > 0 ? cap[0] : cap[1]; // 临街一端起翘
    ctx.beginPath(); ctx.moveTo(ex[0], ex[1] + 2); ctx.quadraticCurveTo(ex[0] - s * 10 / z, ex[1] - 4 / z, ex[0] - s * 22 / z, ex[1] - 14 / z); ctx.lineTo(ex[0] + s * 6 / z, ex[1] + 2); ctx.closePath(); ctx.fill();
  }
}
function lantern(ctx, x, y, r) {
  ctx.strokeStyle = 'rgba(30,24,18,0.85)'; ctx.lineWidth = Math.max(0.6, r * 0.08); ctx.beginPath(); ctx.moveTo(x, y - r * 2.2); ctx.lineTo(x, y - r * 1.2); ctx.stroke();
  softBlob(ctx, x, y, r * 4.6, r * 4.6, '#ffcb70', 0.42, 0, 'screen');
  ctx.fillStyle = lin(ctx, x - r, 0, x + r, 0, [[0, '#f0ac48'], [0.45, '#ffe9ae'], [1, '#d6862e']]);
  ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.5, r), Math.max(0.5, r * 1.22), 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#35211a'; ctx.fillRect(x - r * 0.55, y - r * 1.32, r * 1.1, r * 0.2); ctx.fillRect(x - r * 0.55, y + r * 1.12, r * 1.1, r * 0.2);
  ctx.strokeStyle = 'rgba(120,60,24,0.5)'; ctx.lineWidth = Math.max(0.5, r * 0.06);
  for (const k of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.moveTo(x + k * r * 0.9, y - r * 1.12); ctx.quadraticCurveTo(x + k * r * 1.5, y, x + k * r * 0.9, y + r * 1.12); ctx.stroke(); }
  ctx.strokeStyle = '#a83a26'; ctx.lineWidth = Math.max(0.8, r * 0.12); ctx.beginPath(); ctx.moveTo(x, y + r * 1.32); ctx.lineTo(x, y + r * 2.3); ctx.stroke();
}
function building(ctx, s, z0, z1, hw, seed, o = {}) {
  const rnd = mulberry32(seed), X0 = s * WALL, XE = s * (WALL - 125), XR = s * (WALL + 55);
  if (o.matou !== false) matou(ctx, s, z1, hw, seed);
  poly(ctx, [P(X0, 0, z1), P(X0, 0, z0), P(X0, hw, z0), P(X0, hw, z1)]);
  ctx.fillStyle = lin(ctx, 0, P(X0, hw, z0)[1], 0, P(X0, 0, z0)[1], [[0, '#69757c'], [0.5, '#56626a'], [1, '#3c464c']]); ctx.fill();
  ctx.save(); ctx.strokeStyle = 'rgba(18,24,28,0.2)'; ctx.lineWidth = 1;
  for (let y = 26; y < hw; y += 28) { const a = P(X0, y, z0), b = P(X0, y, z1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.restore();
  const top = hw - 185;
  poly(ctx, [P(X0, 0, z1), P(X0, 0, z0), P(X0, top, z0), P(X0, top, z1)]);
  ctx.fillStyle = lin(ctx, 0, P(X0, top, z0)[1], 0, P(X0, 0, z0)[1], [[0, '#6e3022'], [0.6, '#55251b'], [1, '#36160f']]); ctx.fill();
  const n = Math.max(2, Math.round((z1 - z0) * WALL / 170));
  for (let i = 0; i < n; i++) {
    const za = z0 + (z1 - z0) * (i + 0.1) / n, zb = z0 + (z1 - z0) * (i + 0.9) / n, lit = rnd() < (o.lit ?? 0.6);
    const a = P(X0, 62, za), b = P(X0, 62, zb), c = P(X0, top - 36, zb), d = P(X0, top - 36, za);
    poly(ctx, [a, b, c, d]);
    ctx.fillStyle = lit ? lin(ctx, 0, d[1], 0, a[1], [[0, '#f9d88e'], [0.5, '#e6a64c'], [1, '#9c5c28']]) : '#241610'; ctx.fill();
    ctx.save(); poly(ctx, [a, b, c, d]); ctx.clip();
    ctx.strokeStyle = lit ? 'rgba(70,30,16,0.85)' : 'rgba(122,72,46,0.6)'; ctx.lineWidth = 1.2;
    const m = Math.max(2, Math.round((zb - za) * WALL / 26));
    for (let k = 1; k < m; k++) { const z = za + (zb - za) * k / m, p = P(X0, 62, z), q = P(X0, top - 36, z); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    for (const y of [120, 180, 240, 300, 360]) { if (y < top - 70) { const p = P(X0, y, za), q = P(X0, y, zb); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
    ctx.restore();
    if (lit) { const zm = (za + zb) / 2, m = P(X0, (62 + top - 36) / 2, zm); softBlob(ctx, m[0], m[1], 120 / zm, 150 / zm, '#ffd88a', 0.3, 0, 'screen'); }
  }
  if (o.gate) { // 深灰砖雕门楼
    const za = z0 + (z1 - z0) * 0.18, zb = z0 + (z1 - z0) * 0.82, a = P(X0, top - 150, za), b = P(X0, top - 150, zb), c = P(X0, top - 14, zb), d = P(X0, top - 14, za);
    poly(ctx, [a, b, c, d]); ctx.fillStyle = lin(ctx, 0, d[1], 0, a[1], [[0, '#8e9895'], [1, '#626c6b']]); ctx.fill();
    ctx.strokeStyle = 'rgba(20,28,28,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
    for (let i = 0; i < 4; i++) { const z = za + (zb - za) * (i + 0.5) / 4, m = P(X0, top - 82, z); scroll(ctx, m[0], m[1], 34 / z, i % 2 ? 1 : -1, 0.6, seed + i * 3); }
    const t0 = P(X0, top - 150, za - 0.02), t1 = P(X0, top - 150, zb + 0.02), t2 = P(X0, top - 176, zb + 0.02), t3 = P(X0, top - 176, za - 0.02);
    poly(ctx, [t0, t1, t2, t3]); ctx.fillStyle = '#2b363b'; ctx.fill();
  }
  poly(ctx, [P(X0, hw, z0), P(X0, hw, z1), P(XE, hw - 8, z1), P(XE, hw - 8, z0)]); ctx.fillStyle = '#1f2527'; ctx.fill();
  tileRoof(ctx, [P(XR, hw + 135, z0), P(XR, hw + 135, z1), P(XE, hw - 8, z1), P(XE, hw - 8, z0)], { rows: 6, seed, color: '#3f4a50', light: '#9aa6a8', ridgeW: Math.max(0.8, 2.4 / z0) });
  const lz = o.lamp ? o.lamp : (z0 + z1) / 2, lp = P(s * (WALL - 96), hw - 100, lz), lr = Math.max(1.5, 30 / lz);
  if (o.lamp !== 0) lantern(ctx, lp[0], lp[1], lr);
  const g = P(s * (WALL - 60), 0, lz); // 湿石板上的灯影
  softBlob(ctx, g[0] - s * 16, g[1] + 26, 70 / lz, 120 / lz, '#ffcf80', 0.2, 0, 'screen');
}
function street(ctx) {
  brickField(ctx, (u, v) => P((u - 0.5) * 2600, 0, 7.2 - 6.2 * v), 16, 30, { seed: 7, palette: ['#6c7775', '#78827d', '#5f6a6b', '#838b83', '#586263'], mortar: '#343c3d', gap: 0.09, speck: 0.6, edgeLight: 0.3 });
  softBlob(ctx, 960, 760, 330, 260, '#f3e2ba', 0.22, 0, 'screen');
  softBlob(ctx, 960, 660, 200, 80, '#ffe6b4', 0.24, 0, 'screen');
  ctx.fillStyle = lin(ctx, 0, 620, 0, 1080, [[0, 'rgba(20,28,30,0)'], [1, 'rgba(20,28,30,0.42)']]); ctx.fillRect(0, 620, W, 460);
}
function farEnd(ctx) {
  const a = P(-WALL, 0, 7.4), b = P(WALL, 0, 7.4), c = P(WALL, 330, 7.4), d = P(-WALL, 330, 7.4);
  poly(ctx, [a, b, c, d]); ctx.fillStyle = '#56646a'; ctx.fill();
  tileRoof(ctx, [P(-WALL - 40, 450, 7.4), P(WALL + 40, 450, 7.4), P(WALL + 70, 320, 7.4), P(-WALL - 70, 320, 7.4)], { rows: 4, seed: 91, color: '#3d4a50', light: '#93a0a2', ridgeW: 1 });
  mist(ctx, W, [560, 650], { color: '#f0e6cc', alpha: 0.5, count: 12, seed: 14, x0: 760, x1: 1160, rxMin: 80, rxMax: 200, ryMin: 8, ryMax: 22 });
}
function locust(ctx) { // 老槐斜枝
  tree(ctx, [[318, 424], [372, 356], [452, 306], [548, 280], [640, 262]], 30, 7, { color: '#3a3128', seed: 5, barkN: 60, light: '#8a7c62' });
  tree(ctx, [[452, 306], [486, 250], [540, 214]], 12, 4, { color: '#3a3128', seed: 6, barkN: 24 });
  tree(ctx, [[548, 280], [600, 316], [664, 326]], 8, 3, { color: '#3a3128', seed: 7, barkN: 16 });
  tree(ctx, [[372, 356], [330, 300], [300, 250]], 12, 4, { color: '#3a3128', seed: 8, barkN: 20 });
  const pal = ['#2b4a36', '#3f6a4a', '#5c8760', '#86a878', '#a9c08c'];
  foliage(ctx, 560, 236, 150, 74, { count: 300, palette: pal, size: [7, 13], seed: 21, type: 'plane', vein: 0.2, light: [0.5, -0.8] });
  foliage(ctx, 420, 226, 110, 62, { count: 190, palette: pal, size: [7, 13], seed: 22, type: 'plane', vein: 0.2, light: [0.5, -0.8] });
  foliage(ctx, 660, 300, 86, 40, { count: 120, palette: pal, size: [6, 11], seed: 23, type: 'plane', vein: 0.2, light: [0.5, -0.8] });
  foliage(ctx, 300, 236, 70, 54, { count: 110, palette: pal, size: [7, 12], seed: 24, type: 'plane', vein: 0.2, light: [0.5, -0.8] });
}
export default {
  async draw(ctx, w, h) {
    sky(ctx); yamen(ctx); farEnd(ctx); street(ctx);
    const far = [[5.8, 7.4, 660, 101, 0.5], [4.5, 5.8, 720, 102, 0.7], [3.4, 4.5, 650, 103, 0.5], [2.5, 3.4, 740, 104, 0.75, { gate: true }], [1.7, 2.5, 690, 105, 0.6]];
    for (const [z0, z1, hw, seed, lit, o] of far) { building(ctx, -1, z0, z1, hw, seed, { lit, ...(o || {}) }); building(ctx, 1, z0, z1, hw + 30, seed + 50, { lit: lit * 0.9, ...(o || {}) }); }
    paifang(ctx);
    building(ctx, -1, 0.72, 1.12, 700, 107, { lit: 0.9, lamp: 0, matou: false });
    building(ctx, 1, 0.72, 1.12, 730, 157, { lit: 0.9, lamp: 0, matou: false });
    building(ctx, -1, 1.12, 1.7, 700, 106, { lit: 0.9, lamp: 1.45, matou: false });
    building(ctx, 1, 1.12, 1.7, 730, 156, { lit: 0.9, lamp: 1.42, matou: false });
    lantern(ctx, 468, 520, 15); lantern(ctx, 1452, 512, 15);
    locust(ctx);
    mist(ctx, W, [600, 700], { color: '#f2e7cc', alpha: 0.26, count: 10, seed: 31, x0: 640, x1: 1280, rxMin: 140, rxMax: 320, ryMin: 10, ryMax: 26 });
    grainOverlay(ctx, W, H, { seed: 11, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.62, strength: 0.5, color: '#1c2220' });
  },
};
