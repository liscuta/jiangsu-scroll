// 江左补卷录 · 广陵漆香 —— 扬州点螺漆器案头 · 虹彩夜光螺钿
// 空镜见人：绝无人物；绝无文字、印章、签名、水印
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob } from '../lib/gongbi.js';

const W = 1920, H = 1080, TY = 600, TAU = 6.2832;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, a, b, c, d, fill) => { poly(ctx, [a, b, c, d]); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rad = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const sh = (q, dx, dy) => q.map(p => [p[0] + dx, p[1] + dy]);
const toQuad = (ctx, q, LU, LV) => { ctx.transform((q[1][0] - q[0][0]) / LU, (q[1][1] - q[0][1]) / LU, (q[3][0] - q[0][0]) / LV, (q[3][1] - q[0][1]) / LV, q[0][0], q[0][1]); };
function cr(pts, step) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function taperPath(c, pts, w0, w1) {
  const L = [], R = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / Math.max(1, n - 1)) / 2;
    L.push([pts[i][0] - dy / d * w, pts[i][1] + dx / d * w]); R.push([pts[i][0] + dy / d * w, pts[i][1] - dx / d * w]);
  }
  c.moveTo(L[0][0], L[0][1]);
  for (let i = 1; i < n; i++) c.lineTo(L[i][0], L[i][1]);
  for (let i = n - 1; i >= 0; i--) c.lineTo(R[i][0], R[i][1]);
  c.closePath();
}
const bbox = (pts, pad) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); } return [x0 - pad, y0 - pad, x1 - x0 + pad * 2, y1 - y0 + pad * 2]; };

// ---------- 点螺：螺钿细片镶嵌 ----------
function shellFill(ctx, pathFn, cols, n, seed, box) {
  ctx.save(); ctx.beginPath(); pathFn(ctx); ctx.clip();
  ctx.fillStyle = lin(ctx, box[0], box[1], box[0] + box[2], box[1] + box[3], [[0, cols[0]], [1, cols[1 % cols.length]]]);
  ctx.fillRect(box[0] - 2, box[1] - 2, box[2] + 4, box[3] + 4);
  const rnd = mulberry32(seed);
  for (let i = 0; i < n; i++) {
    const x = box[0] + rnd() * box[2], y = box[1] + rnd() * box[3], s = 1.4 + rnd() * 3.6;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * TAU); ctx.globalAlpha = 0.5 + rnd() * 0.5;
    ctx.fillStyle = cols[Math.floor(rnd() * cols.length)];
    ctx.beginPath(); ctx.moveTo(-s, -s * 0.6); ctx.lineTo(s * 0.9, -s * 0.5); ctx.lineTo(s * 0.7, s * 0.7); ctx.lineTo(-s * 0.8, s * 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,250,235,0.55)'; ctx.lineWidth = 0.8; ctx.beginPath(); pathFn(ctx); ctx.stroke(); ctx.restore();
}
function glint(ctx, x, y, r, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 0.9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, Math.max(0.8, r * 0.22), 0, TAU); ctx.fill(); ctx.restore();
}
const PEARL = ['#f8f6f0', '#e6f4f2', '#bfeaf0', '#ffffff'];
const TEAL = ['#3fb7a4', '#2a9d8f', '#7fe0cf', '#b8f0e4'];
const LILAC = ['#c9a6e0', '#e7c8f0', '#f3b8c8', '#f8f0ff'];
const GOLD = ['#f1c66b', '#ffe9a8', '#e8a83c', '#fff4d0'];

function roofPath(c, x0, x1, yb, yt, tip) {
  const m = (x0 + x1) / 2;
  c.moveTo(x0 - tip, yb - 7); c.quadraticCurveTo(x0 - tip * 0.4, yb + 2, x0 + 14, yb); c.lineTo(x1 - 14, yb);
  c.quadraticCurveTo(x1 + tip * 0.4, yb + 2, x1 + tip, yb - 7);
  c.quadraticCurveTo(m + 26, yt + 12, m + 14, yt); c.lineTo(m - 14, yt); c.quadraticCurveTo(m - 26, yt + 12, x0 - tip, yb - 7); c.closePath();
}

// ---------- 屏面：《月夜梅鹊亭台图》（点螺） ----------
function panelArt(ctx, w, h) {
  ctx.fillStyle = rad(ctx, w * 0.42, h * 0.36, 20, w * 0.92, [[0, '#1e181a'], [0.5, '#0f0c0e'], [1, '#050405']]);
  ctx.fillRect(0, 0, w, h);
  softBlob(ctx, 470, 120, 200, 200, '#9fd8e6', 0.16, 0, 'screen');
  // 星点螺屑
  const rnd = mulberry32(41);
  for (let i = 0; i < 46; i++) { ctx.fillStyle = ['#f8f6f0', '#bfeaf0', '#e7c8f0'][i % 3]; ctx.globalAlpha = 0.4 + rnd() * 0.5; ctx.beginPath(); ctx.arc(20 + rnd() * (w - 40), 16 + rnd() * 250, 0.9 + rnd() * 1.3, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
  // 圆月
  shellFill(ctx, c => c.arc(470, 120, 52, 0, TAU), PEARL, 300, 5, [418, 68, 104, 104]);
  ctx.strokeStyle = 'rgba(200,240,250,0.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(470, 120, 60, 0, TAU); ctx.stroke();
  // 亭台
  shellFill(ctx, c => c.rect(372, 518, 196, 13), PEARL, 160, 6, [372, 518, 196, 13]);
  shellFill(ctx, c => { for (const x of [396, 436, 476, 516]) c.rect(x, 446, 6, 72); }, GOLD, 240, 7, [396, 446, 126, 72]);
  shellFill(ctx, c => roofPath(c, 374, 540, 448, 404, 26), TEAL, 700, 8, [348, 396, 220, 56]);
  shellFill(ctx, c => c.rect(412, 388, 90, 18), PEARL, 120, 9, [412, 388, 90, 18]);
  shellFill(ctx, c => roofPath(c, 400, 514, 390, 344, 20), TEAL, 560, 10, [380, 340, 156, 54]);
  shellFill(ctx, c => c.arc(457, 334, 6, 0, TAU), GOLD, 40, 11, [451, 328, 12, 12]);
  // 水纹与坡岸
  ctx.lineCap = 'round';
  const wl = (x0, y0, x1, y1, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, y0 - 5, x1, y1); ctx.stroke(); };
  wl(360, 548, 590, 546, 'rgba(190,236,228,0.6)', 1.4); wl(400, 562, 570, 560, 'rgba(190,236,228,0.4)', 1.1); wl(330, 536, 470, 535, 'rgba(190,236,228,0.35)', 1);
  ctx.strokeStyle = 'rgba(127,224,207,0.55)'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(0, 556); ctx.bezierCurveTo(90, 528, 190, 560, 300, 540); ctx.stroke();
  ctx.strokeStyle = 'rgba(248,246,240,0.45)'; ctx.lineWidth = 1.2; ctx.beginPath();
  ctx.moveTo(0, 570); ctx.bezierCurveTo(120, 548, 220, 572, 340, 556); ctx.stroke();
  // 梅枝
  const main = cr([[-12, 520], [70, 452], [150, 402], [220, 322], [270, 232], [330, 172], [396, 142]], 7);
  const tw1 = cr([[220, 322], [282, 332], [342, 312], [392, 272]], 7);
  const tw2 = cr([[150, 402], [122, 332], [132, 262], [170, 202]], 7);
  const tw3 = cr([[270, 232], [242, 172], [252, 112]], 7);
  const BR = ['#2a9d8f', '#3fb7a4', '#b8f0e4', '#e6f4f2', '#c9a6e0'];
  shellFill(ctx, c => taperPath(c, main, 26, 5), BR, 1500, 12, bbox(main, 16));
  shellFill(ctx, c => taperPath(c, tw1, 10, 3), BR, 520, 13, bbox(tw1, 8));
  shellFill(ctx, c => taperPath(c, tw2, 10, 3), BR, 560, 14, bbox(tw2, 8));
  shellFill(ctx, c => taperPath(c, tw3, 8, 2.5), BR, 360, 15, bbox(tw3, 6));
  // 梅花
  const fl = [[392, 272], [342, 312], [282, 330], [170, 202], [132, 262], [122, 332], [252, 112], [244, 172], [330, 172], [300, 200], [388, 142], [72, 450], [196, 356], [352, 246]];
  let s = 20;
  for (const f of fl) {
    const r = 7 + (s % 3) * 1.6; s += 7;
    shellFill(ctx, c => { for (let k = 0; k < 5; k++) { const a = k * TAU / 5 + s; c.moveTo(f[0] + Math.cos(a) * 7 + r, f[1] + Math.sin(a) * 7); c.arc(f[0] + Math.cos(a) * 7, f[1] + Math.sin(a) * 7, r, 0, TAU); } }, s % 2 ? PEARL : LILAC, 90, s, [f[0] - 15, f[1] - 15, 30, 30]);
    shellFill(ctx, c => c.arc(f[0], f[1], 3.2, 0, TAU), GOLD, 14, s + 1, [f[0] - 4, f[1] - 4, 8, 8]);
  }
  // 喜鹊
  shellFill(ctx, c => taperPath(c, cr([[176, 336], [142, 352], [104, 388]], 6), 10, 3), TEAL, 150, 60, [98, 330, 86, 64]);
  shellFill(ctx, c => c.ellipse(184, 328, 27, 16, -0.45, 0, TAU), PEARL, 220, 61, [156, 308, 58, 40]);
  shellFill(ctx, c => c.ellipse(178, 331, 17, 9, -0.5, 0, TAU), TEAL, 110, 62, [160, 320, 36, 22]);
  shellFill(ctx, c => c.arc(207, 309, 10.5, 0, TAU), ['#1f6f68', '#2a9d8f', '#7fe0cf'], 70, 63, [196, 298, 22, 22]);
  shellFill(ctx, c => { c.moveTo(215, 306); c.lineTo(229, 311); c.lineTo(215, 314); c.closePath(); }, GOLD, 16, 64, [214, 304, 16, 12]);
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(209, 307, 1.9, 0, TAU); ctx.fill();
  // 折光星芒
  const g = mulberry32(77);
  const gl = (bx, by, bw, bh, n) => { for (let i = 0; i < n; i++) glint(ctx, bx + g() * bw, by + g() * bh, 2.5 + g() * 4.5, g() < 0.5 ? 'rgba(255,255,255,0.9)' : 'rgba(190,240,250,0.85)'); };
  gl(418, 68, 104, 104, 12); gl(60, 180, 340, 340, 34); gl(350, 340, 240, 190, 16); gl(160, 300, 70, 90, 8);
  // 漆面定向折光
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, 'rgba(255,255,255,0)'], [0.36, 'rgba(255,255,255,0.06)'], [0.45, 'rgba(255,255,255,0.15)'], [0.53, 'rgba(255,255,255,0.05)'], [1, 'rgba(255,255,255,0)']]);
  ctx.fillRect(0, 0, w, h); ctx.restore();
}

function stand(ctx, x0, x1, y) {
  ctx.fillStyle = 'rgba(8,3,2,0.5)'; ctx.beginPath(); ctx.ellipse((x0 + x1) / 2 + 16, y + 132, (x1 - x0) * 0.56, 20, 0, 0, TAU); ctx.fill();
  const wood = lin(ctx, x0, 0, x1, 0, [[0, '#3a120b'], [0.3, '#6a2618'], [0.7, '#5a1f13'], [1, '#2c0c07']]);
  ctx.fillStyle = wood; ctx.fillRect(x0, y + 18, x1 - x0, 34);
  ctx.strokeStyle = 'rgba(220,170,110,0.55)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 9; i++) {
    const cx = x0 + 50 + (x1 - x0 - 100) * i / 8, cy = y + 35;
    ctx.beginPath(); ctx.arc(cx, cy, 9, Math.PI * 0.2, Math.PI * 1.8); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 12, cy, 4, 0, TAU); ctx.stroke();
  }
  for (const fx of [x0 + 26, x1 - 96]) {
    ctx.fillStyle = wood; ctx.beginPath();
    ctx.moveTo(fx, y + 52); ctx.lineTo(fx + 70, y + 52); ctx.quadraticCurveTo(fx + 84, y + 96, fx + 78, y + 126); ctx.lineTo(fx - 8, y + 126); ctx.quadraticCurveTo(fx - 14, y + 96, fx, y + 52); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(220,170,110,0.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(fx + 35, y + 92, 18, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.arc(fx + 35, y + 92, 9, 0, TAU); ctx.stroke();
  }
  ctx.fillStyle = wood; ctx.fillRect(x0 + 60, y + 100, x1 - x0 - 120, 12);
}

const PX = 660, PY = 110, PW = 600, PH = 580;
function screen(ctx) {
  const x0 = PX, y0 = PY, x1 = PX + PW, y1 = PY + PH, fw = 20;
  ctx.fillStyle = 'rgba(8,3,2,0.45)'; ctx.fillRect(x0 + 30, y0 + 30, PW + 20, PH + 30);
  stand(ctx, x0 - 46, x1 + 46, y1);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, PW, PH); ctx.clip(); ctx.translate(x0, y0); panelArt(ctx, PW, PH); ctx.restore();
  ctx.fillStyle = lin(ctx, x0 - fw, y0 - fw, x1 + fw, y1 + fw, [[0, '#6a2618'], [0.5, '#4a170e'], [1, '#2c0c07']]);
  ctx.fillRect(x0 - fw, y0 - fw, PW + fw * 2, fw); ctx.fillRect(x0 - fw, y1, PW + fw * 2, fw);
  ctx.fillRect(x0 - fw, y0 - fw, fw, PH + fw * 2); ctx.fillRect(x1, y0 - fw, fw, PH + fw * 2);
  ctx.strokeStyle = '#d9b25c'; ctx.lineWidth = 1.4; ctx.strokeRect(x0 - fw + 5, y0 - fw + 5, PW + fw * 2 - 10, PH + fw * 2 - 10);
  ctx.strokeStyle = 'rgba(255,220,160,0.35)'; ctx.lineWidth = 1; ctx.strokeRect(x0 - fw + 1, y0 - fw + 1, PW + fw * 2 - 2, PH + fw * 2 - 2);
  ctx.fillStyle = '#c9a25a';
  for (const c of [[x0 - fw, y0 - fw], [x1 + fw - 26, y0 - fw], [x0 - fw, y1 + fw - 26], [x1 + fw - 26, y1 + fw - 26]]) ctx.fillRect(c[0], c[1], 26, 26);
  ctx.strokeStyle = 'rgba(90,60,20,0.7)'; ctx.lineWidth = 1.2;
  for (const c of [[x0 - fw, y0 - fw], [x1 + fw - 26, y0 - fw], [x0 - fw, y1 + fw - 26], [x1 + fw - 26, y1 + fw - 26]]) ctx.strokeRect(c[0] + 4, c[1] + 4, 18, 18);
}

function room(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, TY, [[0, '#24150f'], [0.6, '#33201a'], [1, '#2a1912']]); ctx.fillRect(0, 0, W, TY + 2);
  ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = 'rgba(140,96,60,0.12)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let x = 40; x < W; x += 64) { ctx.moveTo(x, 0); ctx.lineTo(x, TY); }
  ctx.stroke(); ctx.restore();
  softBlob(ctx, 1640, 380, 520, 420, '#ffcf8f', 0.34, 0, 'screen');
  softBlob(ctx, 420, 300, 620, 380, '#140806', 0.35, 0, 'source-over');
}

function table(ctx) {
  ctx.fillStyle = lin(ctx, 0, TY, 0, H, [[0, '#4c1d14'], [0.35, '#5a2318'], [0.75, '#42170f'], [1, '#260c08']]); ctx.fillRect(0, TY, W, H - TY);
  const rnd = mulberry32(43), n = makeNoise(13);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 170; i++) {
    const y = TY + 6 + Math.pow(rnd(), 0.8) * (H - TY - 8), dark = rnd() < 0.62;
    ctx.strokeStyle = dark ? 'rgba(18,6,3,' + (0.12 + rnd() * 0.24).toFixed(2) + ')' : 'rgba(206,120,80,' + (0.05 + rnd() * 0.12).toFixed(2) + ')';
    ctx.lineWidth = 0.7 + rnd() * 1.8;
    ctx.beginPath(); let x = -40; ctx.moveTo(x, y);
    while (x < W + 40) { const nx2 = x + 120 + rnd() * 160; ctx.quadraticCurveTo(x + 60, y + (n.v(x * 0.004, i) - 0.5) * 14, nx2, y + (n.v(nx2 * 0.004, i) - 0.5) * 14); x = nx2; }
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, TY, 0, TY + 12, [[0, 'rgba(236,170,120,0.45)'], [1, 'rgba(236,170,120,0)']]); ctx.fillRect(0, TY, W, 12);
  softBlob(ctx, 1640, 700, 620, 260, '#ffd09a', 0.16, 0, 'screen');
  softBlob(ctx, 960, 860, 520, 120, '#120504', 0.35, 0, 'source-over');
}

function lamp(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(8,3,2,0.5)'; ctx.beginPath(); ctx.ellipse(x + w / 2 + 8, y + h + 40, w * 0.62, 12, 0, 0, TAU); ctx.fill();
  const wood = lin(ctx, x, 0, x + w, 0, [[0, '#3a1a10'], [0.5, '#6a301c'], [1, '#2a120a']]);
  ctx.fillStyle = wood; ctx.fillRect(x + w * 0.18, y + h, w * 0.64, 14); ctx.fillRect(x + w * 0.4, y + h + 14, w * 0.2, 16); ctx.fillRect(x + w * 0.1, y + h + 28, w * 0.8, 8);
  ctx.fillStyle = rad(ctx, x + w / 2, y + h * 0.55, 10, h * 0.75, [[0, '#fff6dc'], [0.5, '#fbe0a6'], [1, '#e2a85c']]);
  ctx.beginPath(); ctx.moveTo(x, y + 14); ctx.lineTo(x + w, y + 14); ctx.lineTo(x + w - 6, y + h); ctx.lineTo(x + 6, y + h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,70,30,0.5)'; ctx.lineWidth = 1.4; ctx.beginPath();
  for (let i = 0; i <= 6; i++) { const t = i / 6; ctx.moveTo(x + w * t, y + 14); ctx.lineTo(x + 6 + (w - 12) * t, y + h); }
  for (let j = 1; j < 5; j++) { const yy = y + 14 + (h - 14) * j / 5; ctx.moveTo(x + 3, yy); ctx.lineTo(x + w - 3, yy); }
  ctx.stroke();
  ctx.fillStyle = wood; ctx.fillRect(x - 6, y, w + 12, 16); ctx.fillRect(x - 4, y + h - 2, w + 8, 12);
}

function lacquerBox(ctx) {
  const q = [[250, 836], [566, 814], [618, 968], [226, 998]], LU = 330, LV = 170, th = 22;
  quad(ctx, sh(q, 12, 16), sh(q, 12, 16), sh(q, 12, 16), sh(q, 12, 16), 'rgba(8,3,2,0.5)');
  quad(ctx, [q[3][0], q[3][1]], [q[2][0], q[2][1]], [q[2][0], q[2][1] + th], [q[3][0], q[3][1] + th], lin(ctx, 0, q[3][1], 0, q[2][1] + th, [[0, '#3a100a'], [1, '#1c0704']]));
  quad(ctx, [q[1][0], q[1][1]], [q[2][0], q[2][1]], [q[2][0], q[2][1] + th], [q[1][0], q[1][1] + th], '#240906');
  ctx.save(); poly(ctx, q); ctx.clip();
  ctx.fillStyle = lin(ctx, q[0][0], q[0][1], q[2][0], q[2][1], [[0, '#3a1410'], [0.5, '#260c09'], [1, '#160605']]); ctx.fillRect(0, 0, W, H);
  toQuad(ctx, q, LU, LV);
  const cols = [PEARL, TEAL, LILAC, GOLD, ['#f3b8c8', '#f6d6de', '#ffffff', '#e7c8f0'], ['#9fd8e6', '#6fc4d8', '#e6f4f2', '#bfeaf0']];
  const rnd = mulberry32(29);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    const cx = 12 + i * 104, cy = 12 + j * 76, cw = 98, ch = 70, pal = cols[j * 3 + i];
    ctx.fillStyle = '#0c0605'; ctx.fillRect(cx, cy, cw, ch);
    ctx.save(); ctx.beginPath(); ctx.rect(cx + 3, cy + 3, cw - 6, ch - 6); ctx.clip();
    for (let k = 0; k < 150; k++) {
      const x = cx + 4 + rnd() * (cw - 8), y = cy + 4 + rnd() * (ch - 8), s = 2.2 + rnd() * 5;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * TAU); ctx.globalAlpha = 0.6 + rnd() * 0.4; ctx.fillStyle = pal[Math.floor(rnd() * pal.length)];
      ctx.beginPath(); ctx.moveTo(-s, -s * 0.55); ctx.lineTo(s * 0.9, -s * 0.5); ctx.lineTo(s * 0.6, s * 0.7); ctx.lineTo(-s * 0.7, s * 0.55); ctx.closePath(); ctx.fill();
      if (rnd() < 0.3) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(-s * 0.5, -s * 0.2, s * 0.7, s * 0.18); }
      ctx.restore();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(217,178,92,0.7)'; ctx.lineWidth = 1.2; ctx.strokeRect(cx, cy, cw, ch);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(cx, cy, cw, 5); ctx.fillRect(cx, cy, 4, ch);
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,214,170,0.3)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[1][0], q[1][1]); ctx.stroke();
}

function tweezers(ctx, x, y, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = 'rgba(8,3,2,0.4)'; ctx.fillRect(-70, 12, 150, 5);
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(-72, 0); ctx.lineTo(70, s * 2.2); ctx.lineTo(78, s * 1.2); ctx.lineTo(-72, s * 7); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, -8, 0, 8, [[0, '#f6dc8c'], [0.5, '#c9a04a'], [1, '#8a6a22']]); ctx.fill();
  }
  ctx.fillStyle = '#b98a30'; ctx.beginPath(); ctx.arc(-72, 0, 7, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,244,200,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-60, -3); ctx.lineTo(60, -1); ctx.stroke();
  ctx.restore();
}

function fineBrush(ctx, x, y, ang, L) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = 'rgba(8,3,2,0.4)'; ctx.fillRect(-L * 0.5 + 3, 6, L, 5);
  ctx.fillStyle = lin(ctx, 0, -4, 0, 4, [[0, '#8a2a1c'], [0.5, '#5a160e'], [1, '#2c0a06']]);
  ctx.beginPath(); ctx.moveTo(-L * 0.5, -3.6); ctx.lineTo(L * 0.32, -3); ctx.lineTo(L * 0.32, 3); ctx.lineTo(-L * 0.5, 3.6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d9b25c'; ctx.fillRect(L * 0.32, -3.6, L * 0.08, 7.2);
  ctx.fillStyle = lin(ctx, 0, -3.4, 0, 3.4, [[0, '#f2ece0'], [0.6, '#b8ac98'], [1, '#5a5044']]);
  ctx.beginPath(); ctx.moveTo(L * 0.4, -3.2); ctx.quadraticCurveTo(L * 0.48, -2, L * 0.52, 0); ctx.quadraticCurveTo(L * 0.48, 2, L * 0.4, 3.2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,190,0.4)'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-L * 0.48, -1.6); ctx.lineTo(L * 0.3, -1.4); ctx.stroke();
  ctx.restore();
}

function lacquerBowl(ctx, x, y) {
  ctx.fillStyle = 'rgba(8,3,2,0.5)'; ctx.beginPath(); ctx.ellipse(x + 10, y + 26, 62, 18, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 60, 0, x + 60, 0, [[0, '#2a1a14'], [0.4, '#4a3024'], [1, '#140c08']]);
  ctx.beginPath(); ctx.moveTo(x - 58, y - 6); ctx.quadraticCurveTo(x - 46, y + 34, x - 18, y + 34); ctx.lineTo(x + 18, y + 34); ctx.quadraticCurveTo(x + 46, y + 34, x + 58, y - 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(190,140,90,0.3)'; ctx.lineWidth = 0.8; ctx.beginPath();
  for (let i = 0; i < 26; i++) { const xx = x - 50 + i * 4; ctx.moveTo(xx, y + 2); ctx.lineTo(xx * 0.4 + x * 0.6, y + 30); }
  ctx.stroke();
  ctx.fillStyle = '#6b4a2a'; ctx.beginPath(); ctx.ellipse(x, y - 6, 58, 15, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rad(ctx, x - 14, y - 8, 2, 54, [[0, '#3a2c26'], [0.5, '#16100e'], [1, '#060404']]); ctx.beginPath(); ctx.ellipse(x, y - 6, 51, 12, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,220,0.35)'; ctx.beginPath(); ctx.ellipse(x - 18, y - 9, 18, 3.2, -0.08, 0, TAU); ctx.fill();
}

function stone(ctx, x, y) {
  ctx.fillStyle = 'rgba(8,3,2,0.45)'; ctx.beginPath(); ctx.ellipse(x + 8, y + 16, 58, 16, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rad(ctx, x - 16, y - 12, 4, 70, [[0, '#b0aca4'], [0.5, '#7c7870'], [1, '#45423c']]);
  ctx.beginPath(); ctx.moveTo(x - 52, y + 6); ctx.quadraticCurveTo(x - 56, y - 22, x - 14, y - 26); ctx.quadraticCurveTo(x + 40, y - 30, x + 52, y - 2); ctx.quadraticCurveTo(x + 54, y + 14, x + 20, y + 16); ctx.quadraticCurveTo(x - 30, y + 18, x - 52, y + 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.ellipse(x - 18, y - 12, 20, 6, -0.2, 0, TAU); ctx.fill();
}

export default {
  async draw(ctx) {
    room(ctx); lamp(ctx, 1540, 250, 200, 300); table(ctx); screen(ctx);
    lacquerBox(ctx);
    tweezers(ctx, 720, 930, 0.22);
    fineBrush(ctx, 900, 990, -0.1, 220); fineBrush(ctx, 940, 1024, -0.03, 200);
    lacquerBowl(ctx, 1120, 900);
    stone(ctx, 1260, 990);
    const rnd = mulberry32(88);
    for (let i = 0; i < 26; i++) {
      const x = 620 + rnd() * 520, y = 940 + rnd() * 110, s = 2 + rnd() * 4;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * TAU); ctx.globalAlpha = 0.55 + rnd() * 0.4;
      ctx.fillStyle = [PEARL[0], TEAL[2], LILAC[0], GOLD[0]][i % 4];
      ctx.beginPath(); ctx.moveTo(-s, -s * 0.6); ctx.lineTo(s, -s * 0.5); ctx.lineTo(s * 0.7, s * 0.7); ctx.lineTo(-s * 0.8, s * 0.5); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    softBlob(ctx, 1640, 420, 760, 520, '#ffdcb0', 0.1, 0, 'screen');
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = rad(ctx, 960, 520, 420, 1500, [[0, 'rgba(255,250,244,1)'], [0.7, 'rgba(236,222,210,1)'], [1, 'rgba(150,120,104,1)']]);
    ctx.fillRect(0, 0, W, H); ctx.restore();
    bottomShade(ctx, W, H, { start: 0.7, strength: 0.4, color: '#140806' });
    grainOverlay(ctx, W, H, { seed: 31, strength: 0.09 });
  }
};
