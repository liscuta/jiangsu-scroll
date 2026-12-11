// 江左补卷录 · 崇川蓝印 —— 南通蓝印花布晒布场与刮浆作坊（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, cloudBand } from '../lib/gongbi.js';

const W = 1920, H = 1080;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rad = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const dot = (ctx, x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, r), 0, 6.2832); ctx.fill(); };
const WH = 'rgba(238,244,248,0.94)', BL = 'rgba(20,44,84,0.92)';

// ---------- 天空与江天 ----------
function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, 432, [[0, '#b4cfdc'], [0.4, '#d2e1e6'], [0.78, '#ecebd9'], [1, '#f5ebd3']]);
  ctx.fillRect(0, 0, W, 432);
  softBlob(ctx, 1520, 120, 460, 320, '#fff4d2', 0.5, 0, 'screen');
  cloudBand(ctx, 380, 110, 640, 62, { color: '#fbf8ee', line: '#c4d2d8', alpha: 0.62, seed: 3, lineAlpha: 0.25 });
  cloudBand(ctx, 1180, 76, 540, 50, { color: '#fbf8ee', line: '#c4d2d8', alpha: 0.52, seed: 5, lineAlpha: 0.22 });
  cloudBand(ctx, 1720, 214, 380, 36, { color: '#f7f4e8', line: '#c4d2d8', alpha: 0.42, seed: 7, lineAlpha: 0.2 });
  // 远岸与江面
  ctx.fillStyle = '#93adb8';
  ctx.beginPath(); ctx.moveTo(0, 384); ctx.bezierCurveTo(240, 356, 430, 368, 640, 380);
  ctx.bezierCurveTo(900, 362, 1180, 352, 1420, 374); ctx.bezierCurveTo(1620, 364, 1800, 358, 1920, 372);
  ctx.lineTo(1920, 390); ctx.lineTo(0, 390); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 386, 0, 432, [[0, '#a8c3cd'], [1, '#cfdcd8']]);
  ctx.fillRect(0, 386, W, 46);
  ctx.strokeStyle = 'rgba(255,255,250,0.5)'; ctx.lineWidth = 1;
  for (let i = 0; i < 26; i++) { const x = (i * 197) % W, y = 392 + (i * 37) % 34; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40 + (i % 5) * 14, y); ctx.stroke(); }
}

// ---------- 黛瓦粉墙染坊 ----------
function workshop(ctx) {
  const hs = [[-60, 292, 440, 140], [350, 318, 400, 114], [1150, 306, 430, 126], [1540, 290, 440, 142]];
  for (const h of hs) {
    const x = h[0], y = h[1], w = h[2], hh = h[3];
    ctx.fillStyle = lin(ctx, x, y, x + w, y + hh, [[0, '#f4f0e4'], [1, '#d6d4ca']]);
    ctx.fillRect(x, y, w, hh);
    ctx.fillStyle = 'rgba(120,128,132,0.18)'; ctx.fillRect(x, y + hh - 26, w, 26);
    poly(ctx, [[x - 28, y + 6], [x + 20, y - 42], [x + w - 20, y - 42], [x + w + 28, y + 6]]);
    ctx.fillStyle = lin(ctx, 0, y - 42, 0, y + 6, [[0, '#55616a'], [1, '#2d363d']]); ctx.fill();
    ctx.strokeStyle = 'rgba(18,24,28,0.42)'; ctx.lineWidth = 1;
    for (let i = 1; i < w / 11; i++) { const u = i / (w / 11); ctx.beginPath(); ctx.moveTo(x + 20 + (w - 40) * u, y - 42); ctx.lineTo(x - 28 + (w + 56) * u, y + 6); ctx.stroke(); }
    ctx.fillStyle = '#242c32'; ctx.fillRect(x + 12, y - 48, w - 24, 7);
    ctx.fillStyle = 'rgba(255,255,250,0.25)'; ctx.fillRect(x - 28, y + 3, w + 56, 3);
    for (let i = 0; i < Math.floor(w / 92); i++) {
      const wx = x + 38 + i * 92;
      ctx.fillStyle = '#4a3f36'; ctx.fillRect(wx, y + 34, 36, 46);
      ctx.strokeStyle = '#8a6f52'; ctx.lineWidth = 2; ctx.strokeRect(wx, y + 34, 36, 46);
      ctx.beginPath(); ctx.moveTo(wx + 18, y + 34); ctx.lineTo(wx + 18, y + 80); ctx.stroke();
    }
  }
}

// ---------- 青石晒场 ----------
function yard(ctx) {
  ctx.fillStyle = lin(ctx, 0, 426, 0, H, [[0, '#b6bab2'], [0.25, '#989f9e'], [0.65, '#737c81'], [1, '#4a545a']]);
  ctx.fillRect(0, 426, W, H - 426);
  const rnd = mulberry32(12);
  ctx.strokeStyle = 'rgba(38,46,52,0.26)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 22; i++) { const y = 428 + Math.pow(i / 21, 1.9) * 652; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  for (let i = -28; i <= 28; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 24, 428); ctx.lineTo(960 + i * 200, H); ctx.stroke(); }
  for (let i = 0; i < 300; i++) {
    const t = rnd(), y = 428 + Math.pow(t, 1.6) * 650, x = rnd() * W, w = 30 + t * 170, h = 3 + t * 18;
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,255,250,' + (0.03 + rnd() * 0.05) + ')' : 'rgba(28,38,44,' + (0.03 + rnd() * 0.07) + ')';
    ctx.fillRect(x, y, w, h);
  }
}

// ---------- 蓝印花布纹样 ----------
function peony(ctx, R) {
  for (let k = 0; k < 8; k++) { ctx.save(); ctx.rotate(k * Math.PI / 4); ctx.beginPath(); ctx.ellipse(0, -R * 0.6, R * 0.27, R * 0.4, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = BL; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  for (let k = 0; k < 5; k++) { ctx.save(); ctx.rotate(k * Math.PI * 0.4 + 0.3); ctx.beginPath(); ctx.ellipse(0, -R * 0.28, R * 0.17, R * 0.25, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }
  dot(ctx, 0, 0, R * 0.07, BL);
  for (const s of [-1, 1]) { ctx.save(); ctx.rotate(s * 1.3); ctx.beginPath(); ctx.ellipse(0, -R * 1.04, R * 0.12, R * 0.26, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }
}
function phoenix(ctx, R) {
  ctx.lineWidth = R * 0.1; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-R * 0.25, R * 0.12); ctx.bezierCurveTo(-R * 0.55, -R * 0.45, R * 0.05, -R * 0.8, R * 0.36, -R * 0.42); ctx.stroke();
  ctx.beginPath(); ctx.arc(R * 0.44, -R * 0.44, Math.max(0.5, R * 0.14), 0, 6.2832); ctx.fill();
  ctx.lineWidth = R * 0.045;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(R * 0.5, -R * 0.56); ctx.quadraticCurveTo(R * (0.72 + k * 0.06), -R * (0.8 + k * 0.06), R * (0.9 + k * 0.05), -R * (0.62 + k * 0.1)); ctx.stroke(); }
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(-R * (0.04 + k * 0.13), -R * (0.08 + k * 0.07), R * 0.34, R * 0.09, -0.45 - k * 0.2, 0, 6.2832); ctx.fill(); }
  for (let k = 0; k < 5; k++) {
    const a = 0.35 + k * 0.3, ex = -R * 0.3 - Math.cos(a) * R * 0.95, ey = R * 0.2 + Math.sin(a) * R * 0.85;
    ctx.lineWidth = R * 0.06; ctx.beginPath(); ctx.moveTo(-R * 0.18, R * 0.12); ctx.quadraticCurveTo(-R * 0.2 - Math.cos(a) * R * 0.5, R * 0.3 + Math.sin(a) * R * 0.4, ex, ey); ctx.stroke();
    dot(ctx, ex, ey, R * 0.085, WH);
  }
}
function plum(ctx, R) {
  ctx.lineWidth = R * 0.07; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-R * 0.9, R * 0.7); ctx.bezierCurveTo(-R * 0.3, R * 0.4, R * 0.1, R * 0.1, R * 0.85, -R * 0.6); ctx.stroke();
  ctx.lineWidth = R * 0.045;
  ctx.beginPath(); ctx.moveTo(-R * 0.2, R * 0.34); ctx.quadraticCurveTo(-R * 0.3, -R * 0.2, -R * 0.55, -R * 0.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(R * 0.25, -R * 0.08); ctx.quadraticCurveTo(R * 0.6, R * 0.1, R * 0.8, R * 0.45); ctx.stroke();
  const fl = [[-0.55, -0.6, 0.2], [0.85, -0.6, 0.22], [0.8, 0.45, 0.2], [-0.05, 0.12, 0.17], [0.4, -0.3, 0.15], [-0.6, 0.3, 0.14], [0.1, 0.5, 0.15]];
  for (const f of fl) for (let k = 0; k < 5; k++) { const a = k * 1.2566 + f[0]; dot(ctx, f[0] * R + Math.cos(a) * f[2] * R, f[1] * R + Math.sin(a) * f[2] * R, f[2] * R * 0.48, WH); }
}
function magpie(ctx, R) {
  ctx.save(); ctx.rotate(-0.25);
  ctx.beginPath(); ctx.ellipse(0, 0, R * 0.5, R * 0.26, 0, 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.arc(R * 0.46, -R * 0.2, Math.max(0.5, R * 0.17), 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.moveTo(R * 0.6, -R * 0.24); ctx.lineTo(R * 0.86, -R * 0.16); ctx.lineTo(R * 0.6, -R * 0.12); ctx.closePath(); ctx.fill();
  ctx.lineWidth = R * 0.1; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-R * 0.42, 0); ctx.lineTo(-R * 1.0, R * 0.2); ctx.stroke();
  ctx.lineWidth = R * 0.05;
  ctx.beginPath(); ctx.moveTo(-R * 0.1, R * 0.2); ctx.lineTo(-R * 0.16, R * 0.52); ctx.moveTo(R * 0.12, R * 0.2); ctx.lineTo(R * 0.1, R * 0.52); ctx.stroke();
  ctx.strokeStyle = BL; ctx.lineWidth = R * 0.05;
  ctx.beginPath(); ctx.arc(R * 0.5, -R * 0.24, Math.max(0.5, R * 0.035), 0, 6.2832); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-R * 0.05, -R * 0.03, R * 0.3, R * 0.13, 0.1, 0, 6.2832); ctx.stroke();
  ctx.restore();
  for (let k = 0; k < 3; k++) { dot(ctx, R * (0.2 + k * 0.28), R * (0.72 - k * 0.06), R * 0.1, WH); }
}
function fish(ctx, R) {
  for (const s of [-1, 1]) {
    ctx.save(); ctx.scale(s, s); ctx.rotate(-0.5);
    ctx.beginPath(); ctx.moveTo(-R * 0.6, 0); ctx.quadraticCurveTo(-R * 0.1, -R * 0.36, R * 0.5, 0); ctx.quadraticCurveTo(-R * 0.1, R * 0.3, -R * 0.6, 0); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-R * 0.56, 0); ctx.lineTo(-R * 0.98, -R * 0.3); ctx.lineTo(-R * 0.86, 0); ctx.lineTo(-R * 0.98, R * 0.3); ctx.closePath(); ctx.fill();
    dot(ctx, R * 0.32, -R * 0.03, R * 0.05, BL);
    ctx.strokeStyle = BL; ctx.lineWidth = R * 0.04;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-R * 0.1 + k * R * 0.16, 0, Math.max(0.5, R * 0.13), -1.1, 1.1); ctx.stroke(); }
    ctx.restore();
  }
  ctx.lineWidth = R * 0.045; ctx.strokeStyle = WH;
  ctx.beginPath(); ctx.arc(0, 0, Math.max(0.5, R * 0.98), 0.3, 1.3); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, Math.max(0.5, R * 0.98), 3.44, 4.44); ctx.stroke();
}
function lotus(ctx, R) {
  for (let k = -2; k <= 2; k++) { ctx.save(); ctx.rotate(k * 0.42); ctx.beginPath(); ctx.ellipse(0, -R * 0.5, R * 0.17, R * 0.5, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = BL; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(0, R * 0.62, R * 0.72, R * 0.2, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = BL; ctx.lineWidth = 2; ctx.stroke();
  ctx.lineWidth = R * 0.05; ctx.strokeStyle = WH;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(0, R * 0.9, Math.max(0.5, R * (0.3 + k * 0.22)), 3.5, 5.9); ctx.stroke(); }
}

const BASES = [
  ['#1a3a66', '#25528c', '#152e58'],
  ['#16325e', '#1f4782', '#112850'],
  ['#22487e', '#30619e', '#1a3966']
];
function cloth(ctx, c) {
  const off = (v) => c.amp * Math.sin(v * 3.0 + c.ph) * v + c.amp * 0.35 * Math.sin(v * 7.3 + c.ph * 1.7) * v;
  const P = (u, v) => [c.x + (u - 0.5) * c.w * (1 - 0.04 * v) + off(v), c.top + v * c.len];
  const edge = (u) => { const a = []; for (let i = 0; i <= 40; i++) a.push(P(u, i / 40)); return a; };
  const L = edge(0), R = edge(1);
  ctx.save();
  ctx.beginPath(); L.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  R.slice().reverse().forEach((p) => ctx.lineTo(p[0], p[1])); ctx.closePath();
  const b = BASES[c.base];
  ctx.fillStyle = lin(ctx, c.x - c.w / 2, c.top, c.x + c.w / 2, c.top + c.len, [[0, b[0]], [0.5, b[1]], [1, b[2]]]);
  ctx.fill(); ctx.clip();
  // 逆光透布
  softBlob(ctx, c.x + off(0.5) + c.w * 0.12, c.top + c.len * 0.42, c.w * 0.55, c.len * 0.5, '#8fc0ea', 0.3, 0, 'screen');
  const rnd = mulberry32(c.seed);
  for (let i = 0; i < 8; i++) {
    const u = 0.06 + rnd() * 0.88, a = 0.06 + rnd() * 0.13;
    ctx.strokeStyle = rnd() < 0.55 ? 'rgba(8,20,42,' + a + ')' : 'rgba(180,212,240,' + (a * 0.55) + ')';
    ctx.lineWidth = 3 + rnd() * 12; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let j = 0; j <= 20; j++) { const v = j / 20, p = P(u + Math.sin(v * 4 + i) * 0.014, v); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(214,232,248,0.05)'; ctx.lineWidth = 0.6;
  for (let yy = c.top; yy < c.top + c.len; yy += 3) { ctx.beginPath(); ctx.moveTo(c.x - c.w, yy); ctx.lineTo(c.x + c.w, yy); ctx.stroke(); }
  // ---- 镂空纹样 ----
  const s = c.w / 190;
  ctx.fillStyle = WH; ctx.strokeStyle = WH;
  const step = 13 * s;
  for (let v = 0.035; v < 0.975; v += step / c.len) for (let u = 0.16; u < 0.86; u += step / c.w) { const p = P(u, v); dot(ctx, p[0], p[1], Math.max(0.5, 1.15 * s), 'rgba(232,240,246,0.5)'); }
  for (let v = 0.015; v < 0.99; v += 9 * s / c.len) for (const u of [0.05, 0.095, 0.905, 0.95]) { const p = P(u, v); dot(ctx, p[0], p[1], Math.max(0.5, 1.8 * s), WH); }
  for (const u of [0.02, 0.135, 0.865, 0.98]) {
    ctx.strokeStyle = WH; ctx.lineWidth = Math.max(0.8, 1.7 * s); ctx.beginPath();
    for (let j = 0; j <= 30; j++) { const p = P(u, j / 30); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    ctx.stroke();
  }
  for (const v of [0.012, 0.988]) { const a = P(0.02, v), e = P(0.98, v); ctx.strokeStyle = WH; ctx.lineWidth = Math.max(0.8, 1.7 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); }
  const n = Math.max(2, Math.round(c.len / (c.w * 1.3)));
  for (let i = 0; i < n; i++) {
    const v = (i + 0.5) / n, p = P(0.5, v), sh = (off(v + 0.02) - off(v - 0.02)) / (0.04 * c.len);
    const sc = s * (c.kind === 0 ? 1.18 : 1);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.transform(1, 0, sh, 1, 0, 0); ctx.scale(sc, sc);
    ctx.fillStyle = WH; ctx.strokeStyle = WH;
    if (c.kind === 0) { if (i % 2) phoenix(ctx, 62); else peony(ctx, 56); }
    else if (c.kind === 1) { if (i % 2) magpie(ctx, 54); else plum(ctx, 56); }
    else if (c.kind === 2) { if (i % 2) fish(ctx, 56); else lotus(ctx, 52); }
    else { if (i % 2) phoenix(ctx, 58); else peony(ctx, 54); }
    ctx.restore();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(8,22,44,0.6)'; ctx.lineWidth = 1.3;
  ctx.beginPath(); L.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  R.slice().reverse().forEach((p) => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.stroke();
}
function rack(ctx, c) {
  const bx = c.x, by = c.top + c.len + 46, hw = c.w / 2 + 16, top = c.top - 16;
  softBlob(ctx, bx + 46, by + 10, c.w * 0.8, 18, '#14202c', 0.36, 0);
  ctx.lineCap = 'round';
  for (const s of [-1, 1]) {
    ctx.strokeStyle = '#3a2818'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(bx + s * hw, top); ctx.lineTo(bx + s * (hw + 12), by); ctx.stroke();
    ctx.strokeStyle = '#8c6642'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx + s * hw - 2.5, top + 3); ctx.lineTo(bx + s * (hw + 12) - 2.5, by - 4); ctx.stroke();
  }
  ctx.strokeStyle = '#3a2818'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(bx - hw - 24, top + 4); ctx.lineTo(bx + hw + 24, top + 4); ctx.stroke();
  ctx.strokeStyle = '#95724c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx - hw - 24, top + 1.5); ctx.lineTo(bx + hw + 24, top + 1.5); ctx.stroke();
  ctx.strokeStyle = 'rgba(214,196,150,0.85)'; ctx.lineWidth = 1.6;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(bx + s * hw - 7, top - 2); ctx.lineTo(bx + s * hw + 7, top + 10); ctx.moveTo(bx + s * hw + 7, top - 2); ctx.lineTo(bx + s * hw - 7, top + 10); ctx.stroke(); }
}
const CLOTHS = [
  { x: 672, top: 262, w: 132, len: 322, amp: 11, ph: 3.1, kind: 3, base: 2, seed: 3 },
  { x: 455, top: 240, w: 150, len: 365, amp: 13, ph: 1.9, kind: 2, base: 0, seed: 11 },
  { x: 1752, top: 238, w: 152, len: 372, amp: 13, ph: 5.2, kind: 3, base: 0, seed: 17 },
  { x: 205, top: 205, w: 168, len: 420, amp: 16, ph: 0.4, kind: 1, base: 1, seed: 23 },
  { x: 1272, top: 214, w: 164, len: 412, amp: 15, ph: 2.6, kind: 2, base: 0, seed: 29 },
  { x: 1502, top: 196, w: 176, len: 462, amp: 18, ph: 4.0, kind: 1, base: 2, seed: 37 },
  { x: 1010, top: 168, w: 214, len: 520, amp: 22, ph: 1.1, kind: 0, base: 1, seed: 41 }
];

// ---------- 青石围口靛蓝大染缸 ----------
function vat(ctx, cx, cy) {
  softBlob(ctx, cx + 30, cy + 104, 330, 62, '#101a22', 0.5, 0);
  ctx.fillStyle = lin(ctx, cx - 244, cy, cx + 244, cy, [[0, '#4c565c'], [0.4, '#8a959a'], [1, '#434d53']]);
  ctx.beginPath(); ctx.ellipse(cx, cy + 44, 244, 86, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = lin(ctx, cx - 244, cy - 60, cx + 244, cy + 60, [[0, '#aab3b6'], [0.5, '#8b969b'], [1, '#6c777d']]);
  ctx.beginPath(); ctx.ellipse(cx, cy, 244, 86, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(40,50,56,0.5)'; ctx.lineWidth = 2;
  for (let k = 0; k < 9; k++) { const a = Math.PI * (0.06 + k * 0.11); ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 196, cy + Math.sin(a) * 66); ctx.lineTo(cx + Math.cos(a) * 244, cy + Math.sin(a) * 86); ctx.stroke(); }
  ctx.fillStyle = lin(ctx, cx, cy - 60, cx, cy + 70, [[0, '#2a3238'], [1, '#4a555b']]);
  ctx.beginPath(); ctx.ellipse(cx, cy + 6, 196, 66, 0, 0, 6.2832); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy + 6, 196, 66, 0, 0, 6.2832); ctx.clip();
  ctx.fillStyle = rad(ctx, cx - 40, cy + 26, 10, 230, [[0, '#2c5aa0'], [0.45, '#173a78'], [1, '#0b1c44']]);
  ctx.beginPath(); ctx.ellipse(cx, cy + 24, 190, 60, 0, 0, 6.2832); ctx.fill();
  const rnd = mulberry32(5);
  for (let i = 0; i < 150; i++) {
    const a = rnd() * 6.2832, r = Math.pow(rnd(), 0.7), x = cx - 30 + Math.cos(a) * r * 150, y = cy + 26 + Math.sin(a) * r * 44;
    dot(ctx, x, y, 1.2 + rnd() * 5.5, rnd() < 0.5 ? 'rgba(150,158,226,' + (0.25 + rnd() * 0.4) + ')' : 'rgba(206,214,246,' + (0.2 + rnd() * 0.35) + ')');
  }
  ctx.strokeStyle = 'rgba(190,206,250,0.4)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(cx - 20, cy + 28, 120, 30, 0, 0.2, 2.6); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(210,222,246,0.5)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(cx, cy, 244, 86, 0, 3.5, 5.3); ctx.stroke();
  // 横架的蓝染木挑杆
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(10,16,22,0.35)'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(cx - 300, cy - 24); ctx.lineTo(cx + 330, cy + 44); ctx.stroke();
  ctx.strokeStyle = '#3f5f8c'; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(cx - 310, cy - 40); ctx.lineTo(cx + 330, cy + 22); ctx.stroke();
  ctx.strokeStyle = '#6f93c0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 310, cy - 45); ctx.lineTo(cx + 330, cy + 17); ctx.stroke();
  ctx.strokeStyle = 'rgba(16,34,72,0.75)'; ctx.lineWidth = 3;
  for (let k = 0; k < 7; k++) { const x = cx - 260 + k * 92; ctx.beginPath(); ctx.moveTo(x, cy - 40 + (x - cx + 310) * 0.097); ctx.lineTo(x + 6, cy - 22 + (x - cx + 310) * 0.097); ctx.stroke(); }
}

// ---------- 木案与刮浆匠具 ----------
const TQ = [[1090, 742], [1790, 728], [1900, 900], [1010, 918]];
const T = (u, v) => { const a = [TQ[0][0] + (TQ[1][0] - TQ[0][0]) * u, TQ[0][1] + (TQ[1][1] - TQ[0][1]) * u], b = [TQ[3][0] + (TQ[2][0] - TQ[3][0]) * u, TQ[3][1] + (TQ[2][1] - TQ[3][1]) * u]; return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; };
function table(ctx) {
  softBlob(ctx, 1460, 1010, 560, 90, '#0c141a', 0.55, 0);
  ctx.fillStyle = '#33221a'; poly(ctx, [[1040, 905], [1094, 905], [1086, 1080], [1024, 1080]]); ctx.fill();
  poly(ctx, [[1836, 890], [1892, 890], [1900, 1080], [1844, 1080]]); ctx.fill();
  ctx.fillStyle = '#46301f'; poly(ctx, [[1020, 914], [1896, 896], [1896, 946], [1020, 968]]); ctx.fill();
  poly(ctx, TQ);
  ctx.fillStyle = lin(ctx, 1010, 730, 1900, 910, [[0, '#b08656'], [0.5, '#94693f'], [1, '#6e4c2e']]); ctx.fill();
  ctx.strokeStyle = 'rgba(48,28,14,0.3)'; ctx.lineWidth = 1.2;
  for (let i = 1; i < 9; i++) { const a = T(0, i / 9), b = T(1, i / 9); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,236,200,0.35)'; ctx.lineWidth = 2.5;
  const e0 = TQ[3], e1 = TQ[2]; ctx.beginPath(); ctx.moveTo(e0[0], e0[1]); ctx.lineTo(e1[0], e1[1]); ctx.stroke();
}
function stencil(ctx) {
  const P = (a, b) => T(0.05 + a * 0.44, 0.12 + b * 0.74);
  const q = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)];
  ctx.fillStyle = 'rgba(30,18,10,0.38)'; poly(ctx, q.map((p) => [p[0] + 6, p[1] + 8])); ctx.fill();
  poly(ctx, q); ctx.fillStyle = lin(ctx, q[0][0], q[0][1], q[2][0], q[2][1], [[0, '#cda052'], [0.6, '#b2803a'], [1, '#93672b']]); ctx.fill();
  ctx.strokeStyle = '#6a471c'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.fillStyle = '#3c2818';
  for (let j = 0; j < 8; j++) for (let i = 0; i < 11; i++) { const p = P(0.07 + i * 0.086, 0.08 + j * 0.12); if (Math.abs(i - 5) < 3 && Math.abs(j - 3.5) < 2.6) continue; dot(ctx, p[0], p[1], 3.6, '#3c2818'); }
  const c = P(0.5, 0.5);
  ctx.save(); ctx.translate(c[0], c[1]); ctx.transform(1, 0, -0.2, 0.6, 0, 0);
  for (let k = 0; k < 8; k++) { ctx.save(); ctx.rotate(k * Math.PI / 4); ctx.beginPath(); ctx.ellipse(0, -50, 16, 28, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
  ctx.beginPath(); ctx.arc(0, 0, Math.max(0.5, 13), 0, 6.2832); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#3c2818'; ctx.lineWidth = 2;
  const i0 = P(0.03, 0.04), i1 = P(0.97, 0.04), i2 = P(0.97, 0.96), i3 = P(0.03, 0.96);
  poly(ctx, [i0, i1, i2, i3]); ctx.stroke();
}
function pot(ctx, cx, cy) {
  softBlob(ctx, cx + 16, cy + 56, 110, 24, '#180e08', 0.45, 0);
  ctx.fillStyle = lin(ctx, cx - 84, cy, cx + 84, cy, [[0, '#573220'], [0.45, '#a36a42'], [1, '#46281a']]);
  ctx.beginPath(); ctx.moveTo(cx - 84, cy); ctx.bezierCurveTo(cx - 90, cy + 62, cx - 52, cy + 80, cx, cy + 80); ctx.bezierCurveTo(cx + 52, cy + 80, cx + 90, cy + 62, cx + 84, cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6c432d'; ctx.beginPath(); ctx.ellipse(cx, cy, 86, 29, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = lin(ctx, cx - 74, cy - 20, cx + 74, cy + 20, [[0, '#e9e6da'], [1, '#bcb9ae']]); ctx.beginPath(); ctx.ellipse(cx, cy + 3, 74, 22, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(146,144,134,0.6)'; ctx.lineWidth = 1.5;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(cx - 6 + k * 5, cy + 4, 20 + k * 17, 6 + k * 4.6, 0, 0, 6.2832); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(cx, cy, 82, 27, 0, 3.4, 5.2); ctx.stroke();
}
function scraper(ctx) {
  const a = T(0.6, 0.8), b = T(0.95, 0.26);
  ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = 'rgba(26,16,8,0.34)'; ctx.fillRect(7, -16, L, 50);
  ctx.fillStyle = lin(ctx, 0, -24, 0, 26, [[0, '#d6ae76'], [1, '#a67a46']]); ctx.fillRect(0, -24, L, 48);
  ctx.strokeStyle = '#684722'; ctx.lineWidth = 1.8; ctx.strokeRect(0, -24, L, 48);
  ctx.fillStyle = '#86602f'; ctx.fillRect(L * 0.36, -35, L * 0.28, 13);
  ctx.fillStyle = 'rgba(228,226,216,0.92)'; ctx.fillRect(0, 12, L * 0.32, 12);
  ctx.restore();
}

export default {
  async draw(ctx) {
    sky(ctx); workshop(ctx); yard(ctx);
    softBlob(ctx, 960, 432, 1200, 60, '#f6f1e2', 0.5, 0);
    for (const c of CLOTHS) { rack(ctx, c); cloth(ctx, c); }
    softBlob(ctx, 1500, 200, 700, 420, '#fff2cf', 0.16, 0, 'screen');
    vat(ctx, 600, 905);
    table(ctx); stencil(ctx);
    const p = T(0.69, 0.5); pot(ctx, p[0], p[1]);
    scraper(ctx);
    softBlob(ctx, 620, 520, 900, 300, '#9fc4e8', 0.07, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 21, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.5, color: '#10202c' });
  }
};
