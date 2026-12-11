// 江左补卷录 · 广陵漆香 —— 广陵古籍刻印社 · 梨木雕版刷印案头
// 空镜见人：绝无人物；绝无文字、印章、签名、水印（版框、栏线与花卉图样均为抽象规整刻纹）
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mottlePattern } from '../lib/gongbi.js';

const W = 1920, H = 1080, TY = 424, TAU = 6.2832;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, a, b, c, d, fill) => { poly(ctx, [a, b, c, d]); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rad = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const sh = (q, dx, dy) => q.map(p => [p[0] + dx, p[1] + dy]);
const toQuad = (ctx, q, LU, LV) => { ctx.transform((q[1][0] - q[0][0]) / LU, (q[1][1] - q[0][1]) / LU, (q[3][0] - q[0][0]) / LV, (q[3][1] - q[0][1]) / LV, q[0][0], q[0][1]); };

function wall(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, TY, [[0, '#f3eee0'], [0.55, '#ece5d3'], [1, '#d8ccb4']]); ctx.fillRect(0, 0, W, TY + 4);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.18;
  ctx.fillStyle = mottlePattern(ctx, 5, 1.2, 128, 120); ctx.fillRect(0, 0, W, TY); ctx.restore();
  softBlob(ctx, 1540, 210, 620, 330, '#e4f0e2', 0.3, 0, 'screen');
  ctx.fillStyle = lin(ctx, 0, TY - 34, 0, TY, [[0, 'rgba(58,38,22,0)'], [1, 'rgba(58,38,22,0.26)']]); ctx.fillRect(0, TY - 34, W, 34);
}

function window(ctx) {
  const x0 = 1250, y0 = 36, x1 = 1846, y1 = 392, fw = 18, rnd = mulberry32(53);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#e3efdc'], [0.5, '#cfe4cc'], [1, '#b4d2b6']]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  softBlob(ctx, 1700, 120, 260, 130, '#fffbe6', 0.6, 0, 'screen');
  for (let s = 0; s < 5; s++) {
    const bx = 1300 + s * 108 + rnd() * 30, tilt = (rnd() - 0.5) * 0.14, col = ['#6f9a66', '#5f8a5a', '#86ad7a'][s % 3];
    for (let y = y0 - 10; y < y1 + 20; y += 58) {
      const xx = bx + (y - y0) * tilt;
      ctx.strokeStyle = col; ctx.lineWidth = 7 + rnd() * 4; ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx + tilt * 54, y + 54); ctx.stroke();
      ctx.fillStyle = 'rgba(40,70,50,0.5)'; ctx.fillRect(xx + tilt * 54 - 1, y + 54, 8, 2.4);
    }
    for (let l = 0; l < 26; l++) {
      const y = y0 + rnd() * (y1 - y0), xx = bx + (y - y0) * tilt + (rnd() - 0.5) * 60;
      ctx.save(); ctx.translate(xx, y); ctx.rotate(0.5 + rnd() * 1.4); ctx.globalAlpha = 0.75; ctx.fillStyle = col;
      ctx.beginPath(); ctx.ellipse(0, 0, 20 + rnd() * 14, 3.2, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
  }
  ctx.restore();
  const ix0 = x0 + fw, iy0 = y0 + fw, ix1 = x1 - fw, iy1 = y1 - fw, nx = 4, ny = 3, cw = (ix1 - ix0) / nx, ch = (iy1 - iy0) / ny;
  const bars = (c) => {
    c.beginPath();
    for (let i = 1; i < nx; i++) { const x = ix0 + cw * i; c.moveTo(x, iy0); c.lineTo(x, iy1); }
    for (let j = 1; j < ny; j++) { const y = iy0 + ch * j; c.moveTo(ix0, y); c.lineTo(ix1, y); }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const cx = ix0 + cw * (i + 0.5), cy = iy0 + ch * (j + 0.5);
      c.rect(cx - cw * 0.27, cy - ch * 0.27, cw * 0.54, ch * 0.54);
      c.moveTo(cx, cy - ch * 0.27); c.lineTo(cx, iy0 + ch * j);
      c.moveTo(cx, cy + ch * 0.27); c.lineTo(cx, iy0 + ch * (j + 1));
      c.moveTo(cx - cw * 0.27, cy); c.lineTo(ix0 + cw * i, cy);
      c.moveTo(cx + cw * 0.27, cy); c.lineTo(ix0 + cw * (i + 1), cy);
    }
  };
  ctx.save(); ctx.translate(2, 2.4); ctx.strokeStyle = 'rgba(20,10,6,0.5)'; ctx.lineWidth = 6; bars(ctx); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#4c2619'; ctx.lineWidth = 6; bars(ctx); ctx.stroke();
  ctx.save(); ctx.translate(-1.4, -1.4); ctx.strokeStyle = 'rgba(196,124,78,0.55)'; ctx.lineWidth = 1.4; bars(ctx); ctx.stroke(); ctx.restore();
  ctx.fillStyle = lin(ctx, x0, y0, x1, y1, [[0, '#5e2e1e'], [0.5, '#4a2317'], [1, '#3b1a11']]);
  ctx.fillRect(x0, y0, x1 - x0, fw); ctx.fillRect(x0, y1 - fw, x1 - x0, fw); ctx.fillRect(x0, y0, fw, y1 - y0); ctx.fillRect(x1 - fw, y0, fw, y1 - y0);
  ctx.strokeStyle = 'rgba(214,146,96,0.6)'; ctx.lineWidth = 1.4; ctx.strokeRect(x0 + 1, y0 + 1, x1 - x0 - 2, y1 - y0 - 2);
  ctx.fillStyle = lin(ctx, 0, y1, 0, y1 + 16, [[0, '#6b3624'], [1, '#3d1b12']]); ctx.fillRect(x0 - 14, y1, x1 - x0 + 28, 14);
  ctx.fillStyle = 'rgba(226,168,120,0.5)'; ctx.fillRect(x0 - 14, y1, x1 - x0 + 28, 2);
}

function hangingPrint(ctx, x, w, y0, y1, kind) {
  const rnd = mulberry32(kind === 'shan' ? 3 : 8);
  ctx.save();
  ctx.fillStyle = 'rgba(40,26,14,0.16)'; ctx.fillRect(x + 5, y0 + 6, w, y1 - y0);
  ctx.fillStyle = lin(ctx, x, y0, x + w, y1, [[0, '#f7f3e6'], [0.6, '#f0ead9'], [1, '#e6dec9']]); ctx.fillRect(x, y0, w, y1 - y0);
  ctx.beginPath(); ctx.rect(x, y0, w, y1 - y0); ctx.clip();
  if (kind === 'shan') {
    const ridge = (base, amp, col, a, seed) => {
      const n = makeNoise(seed);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y1);
      for (let i = 0; i <= 40; i++) ctx.lineTo(x + w * i / 40, base - amp * n.v(i * 0.16, seed));
      ctx.lineTo(x + w, y1); ctx.closePath(); ctx.fill(); ctx.restore();
    };
    ridge(y0 + 150, 90, '#9fb3b0', 0.5, 1); ridge(y0 + 200, 80, '#78908c', 0.6, 2); ridge(y0 + 260, 70, '#4f6764', 0.75, 3);
    ctx.fillStyle = 'rgba(40,56,54,0.6)';
    for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.ellipse(x + rnd() * w, y0 + 250 + rnd() * 60, 2 + rnd() * 4, 1.2 + rnd() * 2, 0, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(60,80,78,0.3)'; ctx.lineWidth = 0.8;
    for (let i = 0; i < 9; i++) { const py = y0 + 300 + i * 8; ctx.beginPath(); ctx.moveTo(x + 14 + rnd() * 30, py); ctx.lineTo(x + w - 14 - rnd() * 30, py); ctx.stroke(); }
  } else {
    ctx.strokeStyle = '#3b3a36'; ctx.lineCap = 'round';
    const grow = (px, py, ang, len, lw, depth) => {
      const x2 = px + Math.cos(ang) * len, y2 = py + Math.sin(ang) * len;
      ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(px, py);
      ctx.quadraticCurveTo((px + x2) / 2 + (rnd() - 0.5) * len * 0.3, (py + y2) / 2 + (rnd() - 0.5) * len * 0.3, x2, y2); ctx.stroke();
      if (depth <= 1) for (let i = 0; i < 3; i++) {
        const bx = x2 + (rnd() - 0.5) * 30, by = y2 + (rnd() - 0.5) * 30;
        ctx.fillStyle = 'rgba(200,120,130,0.75)';
        for (let k = 0; k < 5; k++) { const a = k * TAU / 5; ctx.beginPath(); ctx.arc(bx + Math.cos(a) * 4.5, by + Math.sin(a) * 4.5, 3.6, 0, TAU); ctx.fill(); }
      }
      if (depth > 0) { grow(x2, y2, ang + (rnd() - 0.5) * 1.1, len * 0.66, lw * 0.65, depth - 1); grow(x2, y2, ang + (rnd() - 0.5) * 1.4 + 0.3, len * 0.6, lw * 0.6, depth - 1); }
    };
    grow(x + w * 0.92, y1 - 50, Math.PI + 0.9, w * 0.42, 5, 3);
    for (let i = 0; i < 9; i++) {
      ctx.save(); ctx.translate(x + 30 + rnd() * 60, y1 - 40 - rnd() * 90); ctx.rotate(-0.9 + rnd() * 1.2); ctx.fillStyle = 'rgba(70,104,80,0.7)';
      ctx.beginPath(); ctx.ellipse(0, 0, 26 + rnd() * 14, 3.4, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(120,104,76,0.4)'; ctx.lineWidth = 1; ctx.strokeRect(x, y0, w, y1 - y0);
  ctx.fillStyle = lin(ctx, 0, y1 - 12, 0, y1, [[0, 'rgba(120,100,70,0)'], [1, 'rgba(120,100,70,0.28)']]); ctx.fillRect(x, y1 - 12, w, 12);
  ctx.fillStyle = lin(ctx, 0, y0 - 12, 0, y0 + 4, [[0, '#7a4526'], [1, '#3d1d10']]); ctx.fillRect(x - 10, y0 - 12, w + 20, 12);
  ctx.strokeStyle = 'rgba(70,46,26,0.7)'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(x + 8, y0 - 12); ctx.lineTo(x + w / 2, y0 - 30); ctx.lineTo(x + w - 8, y0 - 12); ctx.stroke();
  ctx.fillStyle = '#8a6a3a'; ctx.beginPath(); ctx.arc(x + w / 2, y0 - 30, 3, 0, TAU); ctx.fill();
}

function table(ctx) {
  ctx.fillStyle = lin(ctx, 0, TY, 0, H, [[0, '#5e3520'], [0.3, '#6e4129'], [0.75, '#5a311d'], [1, '#3f2113']]); ctx.fillRect(0, TY, W, H - TY);
  const rnd = mulberry32(41), n = makeNoise(9);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 180; i++) {
    const y = TY + 6 + Math.pow(rnd(), 0.8) * (H - TY - 8), dark = rnd() < 0.6;
    ctx.strokeStyle = dark ? 'rgba(26,12,5,' + (0.1 + rnd() * 0.22).toFixed(2) + ')' : 'rgba(214,150,98,' + (0.05 + rnd() * 0.12).toFixed(2) + ')';
    ctx.lineWidth = 0.7 + rnd() * 1.8;
    ctx.beginPath(); let x = -40; ctx.moveTo(x, y);
    while (x < W + 40) { const nx2 = x + 120 + rnd() * 160; ctx.quadraticCurveTo(x + 60, y + (n.v(x * 0.004, i) - 0.5) * 16, nx2, y + (n.v(nx2 * 0.004, i) - 0.5) * 16); x = nx2; }
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, TY, 0, TY + 12, [[0, 'rgba(240,196,146,0.6)'], [1, 'rgba(240,196,146,0)']]); ctx.fillRect(0, TY, W, 12);
  softBlob(ctx, 1560, 560, 760, 300, '#ffe8c4', 0.16, 0, 'screen');
}

const BQ = [[392, 512], [1016, 488], [1108, 884], [318, 936]], LU = 620, LV = 400;
function block(ctx) {
  const TL = BQ[0], TR = BQ[1], BR = BQ[2], BL = BQ[3], th = 30;
  quad(ctx, [TL[0] + 16, TL[1] + 18], [TR[0] + 26, TR[1] + 18], [BR[0] + 28, BR[1] + th + 8], [BL[0] + 14, BL[1] + th + 10], 'rgba(16,6,3,0.45)');
  quad(ctx, [BL[0], BL[1]], [BR[0], BR[1]], [BR[0], BR[1] + th], [BL[0], BL[1] + th], lin(ctx, 0, BL[1], 0, BR[1] + th, [[0, '#4a1810'], [1, '#2e0e09']]));
  quad(ctx, [TR[0], TR[1]], [BR[0], BR[1]], [BR[0], BR[1] + th], [TR[0], TR[1] + th], '#3a120c');
  ctx.strokeStyle = 'rgba(240,190,150,0.35)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(BL[0], BL[1]); ctx.lineTo(BR[0], BR[1]); ctx.lineTo(TR[0], TR[1]); ctx.stroke();
  ctx.save(); poly(ctx, BQ); ctx.clip();
  ctx.fillStyle = lin(ctx, TL[0], TL[1], BR[0], BR[1], [[0, '#8c3b2b'], [0.5, '#7b2f22'], [1, '#63231a']]); ctx.fillRect(0, 0, W, H);
  toQuad(ctx, BQ, LU, LV);
  const rnd = mulberry32(61);
  ctx.strokeStyle = 'rgba(40,10,6,0.18)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let i = 0; i < 46; i++) { const y = rnd() * LV; ctx.moveTo(0, y); ctx.bezierCurveTo(LU * 0.3, y + (rnd() - 0.5) * 14, LU * 0.7, y + (rnd() - 0.5) * 14, LU, y + (rnd() - 0.5) * 8); }
  ctx.stroke();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const carve = (draw, lw) => {
    ctx.save(); ctx.translate(1.4, 1.8); ctx.strokeStyle = 'rgba(28,8,5,0.6)'; ctx.lineWidth = lw; ctx.beginPath(); draw(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = 'rgba(244,206,168,0.92)'; ctx.lineWidth = lw; ctx.beginPath(); draw(); ctx.stroke();
  };
  ctx.strokeStyle = 'rgba(28,8,5,0.55)'; ctx.lineWidth = 8; ctx.strokeRect(19.5, 19.5, LU - 37, LV - 37);
  ctx.strokeStyle = 'rgba(244,206,168,0.9)'; ctx.lineWidth = 6.5; ctx.strokeRect(18, 18, LU - 36, LV - 36);
  carve(() => ctx.rect(32, 32, LU - 64, LV - 64), 1.8);
  carve(() => { ctx.moveTo(32, 66); ctx.lineTo(LU - 32, 66); }, 1.8);
  poly(ctx, [[LU / 2 - 30, 36], [LU / 2 + 30, 36], [LU / 2 + 30, 60], [LU / 2, 48], [LU / 2 - 30, 60]]); ctx.fillStyle = 'rgba(28,8,5,0.6)'; ctx.fill();
  poly(ctx, [[LU / 2 - 30, 34], [LU / 2 + 30, 34], [LU / 2 + 30, 58], [LU / 2, 46], [LU / 2 - 30, 58]]); ctx.fillStyle = 'rgba(244,206,168,0.9)'; ctx.fill();
  const x0 = 32, x1 = LU - 32, y0 = 66, y1 = LV - 32, nc = 9, cw = (x1 - x0) / nc, px = x0 + cw * (nc - 3);
  for (let i = 1; i < nc - 3; i++) carve(() => { ctx.moveTo(x0 + cw * i, y0); ctx.lineTo(x0 + cw * i, y1); }, 1.5);
  carve(() => { ctx.moveTo(px, y0); ctx.lineTo(px, y1); }, 1.8);
  const P = (u, v) => [px + 10 + u * (x1 - px - 20), y0 + 10 + v * (y1 - y0 - 20)];
  const seg = (a, b, c) => { ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0], b[1], c[0], c[1]); };
  carve(() => seg(P(1, 0.95), P(0.55, 0.6), P(0.1, 0.2)), 5);
  carve(() => seg(P(0.6, 0.62), P(0.7, 0.42), P(0.95, 0.3)), 3);
  carve(() => seg(P(0.4, 0.45), P(0.3, 0.5), P(0.05, 0.55)), 2.6);
  const fl = [[0.12, 0.2], [0.3, 0.33], [0.5, 0.5], [0.75, 0.36], [0.93, 0.3], [0.68, 0.52], [0.08, 0.55], [0.36, 0.62], [0.86, 0.16], [0.2, 0.08]];
  for (const f of fl) {
    const c = P(f[0], f[1]);
    carve(() => { for (let k = 0; k < 5; k++) { const a = k * TAU / 5 - 0.3; ctx.moveTo(c[0] + Math.cos(a) * 6 + 4.6, c[1] + Math.sin(a) * 6); ctx.arc(c[0] + Math.cos(a) * 6, c[1] + Math.sin(a) * 6, 4.6, 0, TAU); } }, 1.5);
  }
  for (let i = 0; i < 7; i++) {
    const a = -1.9 + i * 0.32, L = 70 + (i % 3) * 22, s = P(0.12, 0.97);
    carve(() => { ctx.moveTo(s[0], s[1]); ctx.quadraticCurveTo(s[0] + Math.cos(a) * L * 0.6, s[1] + Math.sin(a) * L * 0.6 - 10, s[0] + Math.cos(a) * L, s[1] + Math.sin(a) * L * 0.55 + 14); }, 2);
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,214,180,0.3)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(BQ[0][0], BQ[0][1]); ctx.lineTo(BQ[1][0], BQ[1][1]); ctx.stroke();
}

function printFace(ctx, LU, LV, ink) {
  ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.strokeRect(22, 22, LU - 44, LV - 44);
  ctx.lineWidth = 1.2; ctx.strokeRect(30, 30, LU - 60, LV - 60);
  ctx.beginPath(); ctx.moveTo(30, 58); ctx.lineTo(LU - 30, 58);
  for (let i = 1; i < 6; i++) { const x = 30 + (LU - 60) * i / 6; ctx.moveTo(x, 58); ctx.lineTo(x, LV - 30); }
  ctx.moveTo(LU - 118, 30); ctx.lineTo(LU - 118, LV - 30); ctx.stroke();
  ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath();
  ctx.moveTo(LU - 34, LV - 44); ctx.quadraticCurveTo(LU - 76, LV - 120, LU - 106, LV - 196);
  ctx.moveTo(LU - 70, LV - 122); ctx.quadraticCurveTo(LU - 58, LV - 150, LU - 40, LV - 170);
  ctx.stroke();
  ctx.fillStyle = ink;
  const fl = [[LU - 104, LV - 196], [LU - 88, LV - 160], [LU - 42, LV - 170], [LU - 66, LV - 104], [LU - 96, LV - 130]];
  for (const f of fl) for (let k = 0; k < 5; k++) { const a = k * TAU / 5; ctx.beginPath(); ctx.arc(f[0] + Math.cos(a) * 5, f[1] + Math.sin(a) * 5, 3.8, 0, TAU); ctx.fill(); }
}

function paperStack(ctx, q, LU, LV, n, lifted) {
  quad(ctx, sh(q, 12, 14), sh(q, 12, 14), sh(q, 12, 14), sh(q, 12, 14), 'rgba(16,6,3,0.4)');
  for (let k = n - 1; k >= 0; k--) {
    const o = sh(q, k * 0.9, k * 2.3);
    quad(ctx, o[0], o[1], o[2], o[3], k & 1 ? '#e6e0cd' : '#f4f0e2');
    ctx.strokeStyle = 'rgba(120,104,76,0.35)'; ctx.lineWidth = 0.9; ctx.stroke();
  }
  ctx.save(); poly(ctx, q); ctx.clip(); toQuad(ctx, q, LU, LV);
  printFace(ctx, LU, LV, 'rgba(46,48,46,0.78)');
  ctx.restore();
  if (lifted) {
    ctx.save(); toQuad(ctx, q, LU, LV);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(LU, 0); ctx.lineTo(LU, LV - 80); ctx.lineTo(LU - 90, LV); ctx.lineTo(0, LV); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, 0, LU, LV, [[0, '#fbf8ee'], [1, '#efe9d8']]); ctx.fill();
    ctx.strokeStyle = 'rgba(120,104,76,0.4)'; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.save(); ctx.clip(); printFace(ctx, LU, LV, 'rgba(46,48,46,0.5)'); ctx.restore();
    ctx.fillStyle = 'rgba(30,20,10,0.22)'; ctx.beginPath(); ctx.moveTo(LU, LV - 80); ctx.lineTo(LU - 90, LV); ctx.lineTo(LU - 110, LV - 40); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(LU, LV - 80); ctx.lineTo(LU - 90, LV); ctx.lineTo(LU - 79.4, LV - 89.4); ctx.closePath();
    ctx.fillStyle = lin(ctx, LU - 90, LV - 80, LU - 20, LV, [[0, '#fffdf4'], [1, '#ded6c0']]); ctx.fill();
    ctx.strokeStyle = 'rgba(120,104,76,0.5)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
  }
}

function ruler(ctx, q, LU, LV) {
  ctx.save(); toQuad(ctx, q, LU, LV); ctx.translate(LU * 0.5, LV * 0.6); ctx.rotate(-0.08);
  ctx.fillStyle = 'rgba(30,18,8,0.3)'; ctx.fillRect(-166, -5, 340, 20);
  ctx.fillStyle = lin(ctx, 0, -11, 0, 11, [[0, '#d8d08e'], [0.45, '#b8ae62'], [1, '#857c3c']]);
  ctx.beginPath(); ctx.moveTo(-164, -11); ctx.lineTo(164, -11); ctx.quadraticCurveTo(172, 0, 164, 11); ctx.lineTo(-164, 11); ctx.quadraticCurveTo(-172, 0, -164, -11); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,64,24,0.5)'; ctx.lineWidth = 1.2;
  for (const nx of [-100, 20, 120]) { ctx.beginPath(); ctx.moveTo(nx, -11); ctx.lineTo(nx, 11); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,250,210,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-160, -7); ctx.lineTo(160, -7); ctx.stroke();
  ctx.restore();
}

function inkDish(ctx, x, y) {
  ctx.fillStyle = 'rgba(16,6,3,0.4)'; ctx.beginPath(); ctx.ellipse(x + 10, y + 16, 86, 34, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 90, 0, x + 90, 0, [[0, '#3a2a22'], [0.5, '#17100e'], [1, '#0a0706']]);
  ctx.beginPath(); ctx.ellipse(x, y + 8, 88, 34, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 90, 0, x + 90, 0, [[0, '#5a4034'], [0.5, '#2c1f1a'], [1, '#1a110e']]);
  ctx.beginPath(); ctx.ellipse(x, y, 88, 32, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rad(ctx, x - 20, y - 4, 4, 80, [[0, '#34302e'], [0.6, '#141212'], [1, '#050505']]);
  ctx.beginPath(); ctx.ellipse(x, y, 74, 25, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(200,170,130,0.5)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(x, y, 88, 32, 0, 3.3, 5.6); ctx.stroke();
  ctx.fillStyle = 'rgba(240,236,226,0.28)'; ctx.beginPath(); ctx.ellipse(x - 22, y - 6, 26, 6, -0.1, 0, TAU); ctx.fill();
}

function palmBrush(ctx, x, y, ang, kind) {
  const rnd = mulberry32(kind === 'round' ? 7 : 9);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = 'rgba(16,6,3,0.38)';
  ctx.beginPath(); ctx.ellipse(8, kind === 'round' ? 110 : 60, kind === 'round' ? 50 : 90, kind === 'round' ? 34 : 44, 0, 0, TAU); ctx.fill();
  if (kind === 'round') {
    ctx.fillStyle = lin(ctx, -30, 0, 30, 0, [[0, '#7a4a26'], [0.5, '#b9814f'], [1, '#6a3c1e']]);
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.lineTo(23, 96); ctx.lineTo(-23, 96); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9a25a'; ctx.fillRect(-26, 92, 52, 9);
    ctx.fillStyle = rad(ctx, -6, 124, 4, 44, [[0, '#a8743e'], [0.6, '#7c4e24'], [1, '#4a2a12']]);
    ctx.beginPath(); ctx.ellipse(0, 126, 44, 30, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,20,8,0.45)'; ctx.lineWidth = 0.9; ctx.beginPath();
    for (let i = 0; i < 70; i++) { const a = rnd() * TAU, r = rnd() * 26; ctx.moveTo(Math.cos(a) * r * 0.5, 112 + Math.sin(a) * r * 0.3); ctx.lineTo(Math.cos(a) * 40, 126 + Math.sin(a) * 26); }
    ctx.stroke();
  } else {
    ctx.fillStyle = lin(ctx, 0, -34, 0, 34, [[0, '#8a5630'], [0.5, '#b9814f'], [1, '#6a3c1e']]);
    ctx.beginPath(); ctx.moveTo(-70, -30); ctx.lineTo(70, -30); ctx.quadraticCurveTo(82, 0, 70, 30); ctx.lineTo(-70, 30); ctx.quadraticCurveTo(-82, 0, -70, -30); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,34,16,0.35)'; ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-64 + i * 4, -22 + i * 11); ctx.lineTo(64 - i * 4, -22 + i * 11); ctx.stroke(); }
    ctx.fillStyle = lin(ctx, 0, 28, 0, 84, [[0, '#a8743e'], [1, '#4a2a12']]);
    ctx.beginPath(); ctx.moveTo(-74, 28); ctx.lineTo(74, 28); ctx.lineTo(80, 82); ctx.lineTo(-80, 82); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(40,20,8,0.45)'; ctx.lineWidth = 0.9; ctx.beginPath();
    for (let i = 0; i < 90; i++) { const xx = -76 + rnd() * 152; ctx.moveTo(xx, 30); ctx.lineTo(xx + (rnd() - 0.5) * 8, 82); }
    ctx.stroke();
  }
  ctx.restore();
}

function knife(ctx, x, y, ang, L, kind) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = 'rgba(16,6,3,0.35)'; ctx.fillRect(2, 5, L, 9);
  ctx.fillStyle = lin(ctx, 0, -3.4, 0, 3.4, [[0, '#f2f4f2'], [0.5, '#b9c0c0'], [1, '#6c7575']]);
  ctx.beginPath();
  if (kind === 'xie') { ctx.moveTo(L * 0.52, -3.2); ctx.lineTo(L, -3.2); ctx.lineTo(L - 13, 3.2); ctx.lineTo(L * 0.52, 3.2); }
  else { ctx.moveTo(L * 0.52, -3.2); ctx.lineTo(L - 6, -3.2); ctx.arc(L - 6, 0, 3.2, -Math.PI / 2, Math.PI / 2); ctx.lineTo(L * 0.52, 3.2); }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9a25a'; ctx.fillRect(L * 0.44, -5, L * 0.09, 10);
  ctx.fillStyle = lin(ctx, 0, -6, 0, 6, [[0, '#d9a877'], [0.5, '#b9814f'], [1, '#7a4a26']]);
  ctx.beginPath(); ctx.moveTo(0, -5.5); ctx.quadraticCurveTo(L * 0.22, -7.5, L * 0.44, -5.5); ctx.lineTo(L * 0.44, 5.5); ctx.quadraticCurveTo(L * 0.22, 7.5, 0, 5.5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,34,16,0.35)'; ctx.lineWidth = 0.8;
  for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(L * 0.07 * i, -5.8); ctx.lineTo(L * 0.07 * i, 5.8); ctx.stroke(); }
  ctx.restore();
}

export default {
  async draw(ctx) {
    wall(ctx); window(ctx);
    hangingPrint(ctx, 150, 230, 70, 372, 'shan');
    hangingPrint(ctx, 450, 210, 84, 366, 'hua');
    table(ctx);
    block(ctx);
    const q1 = [[1160, 516], [1500, 500], [1560, 742], [1170, 776]], q2 = [[1500, 610], [1820, 598], [1884, 856], [1516, 880]];
    paperStack(ctx, q2, 320, 250, 9, false);
    paperStack(ctx, q1, 340, 250, 12, true);
    ruler(ctx, q1, 340, 250);
    inkDish(ctx, 1746, 500);
    knife(ctx, 1160, 880, -0.08, 150, 'xie'); knife(ctx, 1196, 918, -0.05, 140, 'yuan'); knife(ctx, 1236, 956, -0.02, 146, 'xie');
    knife(ctx, 1420, 884, 0.05, 150, 'yuan'); knife(ctx, 1456, 922, 0.08, 138, 'xie'); knife(ctx, 1494, 960, 0.11, 144, 'yuan');
    palmBrush(ctx, 1668, 884, -0.28, 'round');
    palmBrush(ctx, 1790, 960, 0.2, 'long');
    softBlob(ctx, 1560, 320, 900, 520, '#fff0d6', 0.1, 0, 'screen');
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, 'rgba(255,250,240,1)'], [0.75, 'rgba(240,228,212,1)'], [1, 'rgba(190,170,150,1)']]);
    ctx.fillRect(0, 0, W, H); ctx.restore();
    bottomShade(ctx, W, H, { start: 0.7, strength: 0.34, color: '#22140c' });
    grainOverlay(ctx, W, H, { seed: 11, strength: 0.1 });
  }
};
