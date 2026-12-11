// 江左补卷录 · 广陵漆香 —— 临水早茶社与扬州评话案头 · 皮包水慢时光
// 空镜见人：绝无人物、人手、人脸；绝无文字、印章、签名、水印
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob } from '../lib/gongbi.js';

const W = 1920, H = 1080, TY = 600, TAU = 6.2832, WX0 = 150, WX1 = 1770, WY0 = 70, WY1 = 560;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rad = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const bez = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };

function strand(ctx, x, y, L, sway, rnd) {
  const g = 150 + rnd() * 50, a = 0.5 + rnd() * 0.4, x1 = x + sway * 0.25, x2 = x + sway * 0.8, x3 = x + sway;
  ctx.strokeStyle = 'rgba(' + Math.round(g - 60) + ',' + Math.round(g) + ',' + Math.round(g - 80) + ',' + a.toFixed(2) + ')';
  ctx.lineWidth = 1 + rnd() * 0.8;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x1, y + L * 0.35, x2, y + L * 0.7, x3, y + L); ctx.stroke();
  const m = Math.floor(L / 9);
  for (let i = 1; i <= m; i++) {
    const t = i / m, px = bez(x, x1, x2, x3, t), py = bez(y, y + L * 0.35, y + L * 0.7, y + L, t);
    ctx.fillStyle = 'rgba(' + Math.round(g - 40 + rnd() * 30) + ',' + Math.round(g + 10 + rnd() * 25) + ',' + Math.round(g - 70) + ',' + (0.55 + rnd() * 0.35).toFixed(2) + ')';
    ctx.beginPath(); ctx.ellipse(px + (rnd() - 0.5) * 6, py, 1.5 + rnd() * 0.6, 5 + rnd() * 2.5, (rnd() - 0.5) * 0.9, 0, TAU); ctx.fill();
  }
}

function farBridge(ctx, cx, by, s) {
  ctx.save(); ctx.translate(cx, by); ctx.scale(s, s);
  ctx.fillStyle = '#b9c6ba'; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.quadraticCurveTo(0, -46, 260, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8fb0a6';
  for (const a of [[-150, 26], [-75, 34], [0, 42], [75, 34], [150, 26]]) { ctx.beginPath(); ctx.moveTo(a[0] - a[1], 0); ctx.quadraticCurveTo(a[0], -a[1] * 1.5, a[0] + a[1], 0); ctx.closePath(); ctx.fill(); }
  for (const p of [[-170, 26, 0.7], [-85, 34, 0.85], [0, 42, 1], [85, 34, 0.85], [170, 26, 0.7]]) {
    const x = p[0], y = -p[1] * 0.62 - 6, w = 26 * p[2];
    ctx.fillStyle = '#b8432c'; ctx.fillRect(x - w * 0.6, y - 14 * p[2], w * 1.2, 14 * p[2]);
    ctx.fillStyle = '#e2b23c'; ctx.beginPath(); ctx.moveTo(x - w, y - 14 * p[2]); ctx.lineTo(x, y - 34 * p[2]); ctx.lineTo(x + w, y - 14 * p[2]); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function lakeView(ctx) {
  const rnd = mulberry32(19), n = makeNoise(3), hz = 330;
  ctx.save(); ctx.beginPath(); ctx.rect(WX0, WY0, WX1 - WX0, WY1 - WY0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, WY0, 0, hz, [[0, '#e9ecdf'], [0.5, '#dfe9e2'], [1, '#cfe0da']]); ctx.fillRect(WX0, WY0, WX1 - WX0, hz - WY0);
  softBlob(ctx, 1250, 150, 420, 170, '#fff6e2', 0.55, 0, 'screen');
  const ridge = (base, amp, c0, c1, a, seed) => {
    ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(WX0, hz + 2);
    for (let x = WX0; x <= WX1; x += 20) ctx.lineTo(x, base - amp * (0.3 + 0.7 * n.v(x * 0.003 + seed, seed)));
    ctx.lineTo(WX1, hz + 2); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, base - amp, 0, hz, [[0, c0], [1, c1]]); ctx.fill(); ctx.restore();
  };
  ridge(hz, 120, '#9dbab0', '#d0ddd4', 0.8, 1); ridge(hz, 70, '#6f9a76', '#b9cfb8', 0.9, 2);
  for (let i = 0; i < 170; i++) {
    const x = WX0 + rnd() * (WX1 - WX0), h = 12 + rnd() * 26;
    ctx.fillStyle = ['#5f8a5a', '#7aa66c', '#4f7d58', '#8fb47e'][Math.floor(rnd() * 4)]; ctx.globalAlpha = 0.6 + rnd() * 0.35;
    ctx.beginPath(); ctx.ellipse(x, hz - 4 - h * 0.4, 14 + rnd() * 22, h * 0.6, 0, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#7d9a80'; ctx.fillRect(WX0, hz - 5, WX1 - WX0, 9);
  ctx.fillStyle = lin(ctx, 0, hz, 0, WY1, [[0, '#c4dcd2'], [0.3, '#a5c9bd'], [0.7, '#7fada2'], [1, '#5f8f88']]); ctx.fillRect(WX0, hz, WX1 - WX0, WY1 - hz);
  farBridge(ctx, 1080, hz + 6, 0.5);
  softBlob(ctx, 700, hz - 10, 600, 40, '#f4f2e6', 0.5, 0, 'screen');
  softBlob(ctx, 1400, hz - 6, 520, 34, '#f4f2e6', 0.42, 0, 'screen');
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 130; i++) {
    const t = Math.pow(rnd(), 1.2), y = hz + 10 + t * (WY1 - hz - 14), x = WX0 + rnd() * (WX1 - WX0), L = (24 + rnd() * 90) * (0.5 + t);
    ctx.strokeStyle = rnd() < 0.55 ? 'rgba(244,250,242,' + (0.1 + rnd() * 0.22).toFixed(2) + ')' : 'rgba(40,84,84,' + (0.08 + rnd() * 0.16).toFixed(2) + ')';
    ctx.lineWidth = 0.8 + t * 1.4;
    ctx.beginPath(); ctx.moveTo(x - L / 2, y); ctx.quadraticCurveTo(x, y - 1.2 - rnd() * 2, x + L / 2, y); ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 16; i++) strand(ctx, WX0 + 30 + rnd() * (WX1 - WX0 - 60), WY0 - 12 + rnd() * 30, 190 + rnd() * 230, (rnd() - 0.3) * 40, rnd);
  for (let i = 0; i < 70; i++) {
    const x = WX0 + rnd() * (WX1 - WX0), y = WY0 + rnd() * (WY1 - WY0), s = 2.5 + rnd() * 4.5;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * TAU);
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(250,214,222,0.85)' : 'rgba(255,246,246,0.85)';
    ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.55, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}

function lattice(ctx, x0, y0, x1, y1, nx, ny, lw) {
  const cw = (x1 - x0) / nx, ch = (y1 - y0) / ny;
  const bars = (c) => {
    c.beginPath();
    for (let i = 1; i < nx; i++) { const x = x0 + cw * i; c.moveTo(x, y0); c.lineTo(x, y1); }
    for (let j = 1; j < ny; j++) { const y = y0 + ch * j; c.moveTo(x0, y); c.lineTo(x1, y); }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const cx = x0 + cw * (i + 0.5), cy = y0 + ch * (j + 0.5);
      c.rect(cx - cw * 0.3, cy - ch * 0.3, cw * 0.6, ch * 0.6);
      c.moveTo(cx, cy - ch * 0.3); c.lineTo(cx, y0 + ch * j); c.moveTo(cx, cy + ch * 0.3); c.lineTo(cx, y0 + ch * (j + 1));
      c.moveTo(cx - cw * 0.3, cy); c.lineTo(x0 + cw * i, cy); c.moveTo(cx + cw * 0.3, cy); c.lineTo(x0 + cw * (i + 1), cy);
    }
  };
  ctx.save(); ctx.translate(2, 2.4); ctx.strokeStyle = 'rgba(30,8,4,0.45)'; ctx.lineWidth = lw; bars(ctx); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#8a2a1c'; ctx.lineWidth = lw; bars(ctx); ctx.stroke();
  ctx.save(); ctx.translate(-1.5, -1.5); ctx.strokeStyle = 'rgba(232,150,100,0.5)'; ctx.lineWidth = 1.4; bars(ctx); ctx.stroke(); ctx.restore();
}

function interior(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, TY, [[0, '#3a2118'], [1, '#4a2a1c']]); ctx.fillRect(0, 0, W, TY + 2);
  lakeView(ctx);
  const fr = (x, y, w, h) => { ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, '#9a3322'], [0.5, '#7c2618'], [1, '#55160e']]); ctx.fillRect(x, y, w, h); };
  lattice(ctx, WX0, WY0, WX1, WY0 + 64, 12, 1, 5);
  fr(WX0 - 22, WY0 - 22, WX1 - WX0 + 44, 22);
  fr(WX0 - 22, WY0 + 64, WX1 - WX0 + 44, 12);
  lattice(ctx, WX0, WY0 + 76, WX0 + 250, WY1, 2, 5, 7);
  lattice(ctx, WX1 - 250, WY0 + 76, WX1, WY1, 2, 5, 7);
  fr(WX0 - 22, WY0 - 22, 22, WY1 - WY0 + 44); fr(WX1, WY0 - 22, 22, WY1 - WY0 + 44);
  fr(WX0 + 250, WY0 + 76, 14, WY1 - WY0 - 76); fr(WX1 - 264, WY0 + 76, 14, WY1 - WY0 - 76);
  ctx.strokeStyle = 'rgba(240,170,120,0.4)'; ctx.lineWidth = 1.3;
  ctx.strokeRect(WX0 - 21, WY0 - 21, WX1 - WX0 + 42, 21);
  ctx.fillStyle = lin(ctx, 0, 0, 0, 62, [[0, '#24110a'], [1, '#4a2416']]); ctx.fillRect(0, 0, W, 48);
  ctx.fillStyle = 'rgba(226,160,110,0.35)'; ctx.fillRect(0, 46, W, 2);
  ctx.fillStyle = lin(ctx, 0, WY1, 0, TY, [[0, '#6b3624'], [0.4, '#4f2416'], [1, '#34160d']]); ctx.fillRect(WX0 - 60, WY1, WX1 - WX0 + 120, TY - WY1);
  ctx.fillStyle = 'rgba(240,190,140,0.5)'; ctx.fillRect(WX0 - 60, WY1, WX1 - WX0 + 120, 2.5);
  softBlob(ctx, 960, 300, 1100, 420, '#ffe2b8', 0.08, 0, 'screen');
}

function tables(ctx) {
  ctx.fillStyle = lin(ctx, 0, TY, 0, H, [[0, '#5a2a1a'], [0.3, '#6c3320'], [0.75, '#552617'], [1, '#3a170e']]); ctx.fillRect(0, TY, W, H - TY);
  const rnd = mulberry32(47), n = makeNoise(17);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 180; i++) {
    const y = TY + 6 + Math.pow(rnd(), 0.8) * (H - TY - 8), dark = rnd() < 0.6;
    ctx.strokeStyle = dark ? 'rgba(24,9,5,' + (0.1 + rnd() * 0.22).toFixed(2) + ')' : 'rgba(206,130,84,' + (0.05 + rnd() * 0.12).toFixed(2) + ')';
    ctx.lineWidth = 0.7 + rnd() * 1.8;
    ctx.beginPath(); let x = -40; ctx.moveTo(x, y);
    while (x < W + 40) { const nx2 = x + 120 + rnd() * 160; ctx.quadraticCurveTo(x + 60, y + (n.v(x * 0.004, i) - 0.5) * 16, nx2, y + (n.v(nx2 * 0.004, i) - 0.5) * 16); x = nx2; }
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, TY, 0, TY + 14, [[0, 'rgba(240,196,146,0.55)'], [1, 'rgba(240,196,146,0)']]); ctx.fillRect(0, TY, W, 14);
  ctx.fillStyle = 'rgba(18,7,4,0.6)'; ctx.fillRect(950, TY, 6, H - TY);
  ctx.fillStyle = 'rgba(236,180,130,0.35)'; ctx.fillRect(956, TY, 1.6, H - TY);
  softBlob(ctx, 960, 420, 900, 300, '#fff0d8', 0.14, 0, 'screen');
}

function lid(ctx, x, y, rx, ry) {
  ctx.fillStyle = 'rgba(18,7,4,0.4)'; ctx.beginPath(); ctx.ellipse(x + 10, y + 12, rx + 4, ry + 3, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - rx, y - ry, x + rx, y + ry, [[0, '#f0dba4'], [0.5, '#d6b36c'], [1, '#9a7638']]);
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,24,0.45)'; ctx.lineWidth = 1;
  for (let k = 1; k <= 4; k++) { ctx.beginPath(); ctx.ellipse(x, y, rx * k / 5, ry * k / 5, 0, 0, TAU); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(90,60,24,0.3)'; ctx.beginPath();
  for (let a = 0; a < 16; a++) { const an = a * TAU / 16; ctx.moveTo(x + Math.cos(an) * 8, y + Math.sin(an) * 3); ctx.lineTo(x + Math.cos(an) * rx, y + Math.sin(an) * ry); }
  ctx.stroke();
  ctx.fillStyle = '#8a6a36'; ctx.beginPath(); ctx.ellipse(x, y - 3, 16, 6, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#c9a25a'; ctx.beginPath(); ctx.ellipse(x, y - 5, 12, 4, 0, 0, TAU); ctx.fill();
}

function steamer(ctx, x, y, rx, ry, h, open) {
  ctx.fillStyle = 'rgba(18,7,4,0.42)'; ctx.beginPath(); ctx.ellipse(x + 12, y + h + 12, rx * 1.05, ry * 1.05, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - rx, 0, x + rx, 0, [[0, '#b08a4e'], [0.25, '#e6c88e'], [0.6, '#cfa862'], [1, '#86642e']]);
  ctx.beginPath(); ctx.moveTo(x - rx, y); ctx.lineTo(x - rx, y + h); ctx.ellipse(x, y + h, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(x + rx, y); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(90,60,24,0.4)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let i = 0; i < 40; i++) { const xx = x - rx + i * (rx * 2 / 39); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h + ry); }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(70,44,16,0.6)'; ctx.lineWidth = 3; ctx.beginPath();
  for (const t of [0.3, 0.66]) { ctx.ellipse(x, y + h * t, rx, ry, 0, 0, Math.PI); ctx.moveTo(x + rx, y + h * t); }
  ctx.stroke(); ctx.restore();
  ctx.fillStyle = lin(ctx, x - rx, 0, x + rx, 0, [[0, '#d9b877'], [0.4, '#f0dba4'], [1, '#a88448']]);
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
  if (!open) { lid(ctx, x, y - 5, rx + 3, ry + 2); return; }
  ctx.fillStyle = rad(ctx, x, y + 4, ry * 0.3, rx, [[0, '#5a3e1c'], [1, '#2c1c0a']]);
  ctx.beginPath(); ctx.ellipse(x, y + 3, rx - 9, ry - 6, 0, 0, TAU); ctx.fill();
  const items = [[-0.5, -0.22, 0], [0.05, -0.32, 1], [0.55, -0.15, 0], [-0.25, 0.22, 1], [0.32, 0.26, 0], [0.02, 0.06, 1]];
  for (const it of items) {
    const fx = x + it[0] * rx * 0.72, fy = y + it[1] * ry * 0.9 + 6;
    if (it[2] === 0) {
      ctx.fillStyle = rad(ctx, fx - 8, fy - 12, 2, 34, [[0, '#fffef8'], [0.6, '#f4ecd8'], [1, '#d8c8a8']]);
      ctx.beginPath(); ctx.ellipse(fx, fy - 6, 30, 21, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(180,160,120,0.5)'; ctx.lineWidth = 1; ctx.beginPath();
      for (let k = 0; k < 8; k++) { const a = k * TAU / 8; ctx.moveTo(fx, fy - 16); ctx.quadraticCurveTo(fx + Math.cos(a) * 12, fy - 14 + Math.sin(a) * 6, fx + Math.cos(a) * 22, fy - 6 + Math.sin(a) * 12); }
      ctx.stroke();
      ctx.fillStyle = '#e8c87a'; ctx.beginPath(); ctx.arc(fx, fy - 17, 2.6, 0, TAU); ctx.fill();
    } else {
      ctx.fillStyle = lin(ctx, fx - 22, 0, fx + 22, 0, [[0, '#f3d98a'], [0.5, '#fbeab0'], [1, '#cfa84e']]);
      ctx.beginPath(); ctx.moveTo(fx - 20, fy - 22); ctx.quadraticCurveTo(fx - 24, fy + 6, fx - 12, fy + 8); ctx.lineTo(fx + 12, fy + 8); ctx.quadraticCurveTo(fx + 24, fy + 6, fx + 20, fy - 22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rad(ctx, fx - 4, fy - 24, 1, 18, [[0, '#c8e6a0'], [0.6, '#86b866'], [1, '#4f8a4a']]);
      ctx.beginPath(); ctx.ellipse(fx, fy - 22, 19, 9, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(190,150,70,0.5)'; ctx.lineWidth = 0.9; ctx.beginPath();
      for (let k = -2; k <= 2; k++) { ctx.moveTo(fx + k * 7, fy - 16); ctx.lineTo(fx + k * 5, fy + 6); }
      ctx.stroke();
    }
  }
}

function plate(ctx, x, y) {
  const rnd = mulberry32(23);
  ctx.fillStyle = 'rgba(18,7,4,0.4)'; ctx.beginPath(); ctx.ellipse(x + 10, y + 12, 116, 42, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 116, 0, x + 116, 0, [[0, '#e4e8e6'], [0.5, '#fbfcfa'], [1, '#c4ccca']]);
  ctx.beginPath(); ctx.ellipse(x, y, 116, 42, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2f5d9a'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(x, y, 106, 37, 0, 0, TAU); ctx.stroke();
  ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, 98, 33, 0, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#2f5d9a';
  for (let k = 0; k < 28; k++) { const a = k * TAU / 28; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 102, y + Math.sin(a) * 35, 2.4, 0, TAU); ctx.fill(); }
  ctx.fillStyle = rad(ctx, x - 20, y - 6, 4, 90, [[0, '#ffffff'], [1, '#dfe5e2']]); ctx.beginPath(); ctx.ellipse(x, y, 92, 30, 0, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y - 4, 74, 24, 0, 0, TAU); ctx.clip();
  ctx.fillStyle = '#f1e2b4'; ctx.beginPath(); ctx.ellipse(x, y - 2, 72, 22, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 260; i++) {
    const px = x + (rnd() - 0.5) * 150, py = y - 4 + (rnd() - 0.5) * 46, L = 14 + rnd() * 20, a = (rnd() - 0.5) * 1.2;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(255,250,226,0.9)' : 'rgba(214,190,130,0.8)'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(px - Math.cos(a) * L, py - Math.sin(a) * L * 0.4); ctx.quadraticCurveTo(px, py - 3, px + Math.cos(a) * L, py + Math.sin(a) * L * 0.4); ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 46; i++) {
    const px = x + (rnd() - 0.5) * 70, py = y - 8 + (rnd() - 0.5) * 16, L = 8 + rnd() * 10, a = (rnd() - 0.5) * 2.4;
    ctx.strokeStyle = rnd() < 0.6 ? '#c8442c' : '#e07a4a'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(px - Math.cos(a) * L, py - Math.sin(a) * L * 0.5); ctx.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L * 0.5); ctx.stroke();
  }
  ctx.fillStyle = '#6fa05a';
  for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(x + (rnd() - 0.5) * 90, y - 6 + (rnd() - 0.5) * 20, 1.8, 0, TAU); ctx.fill(); }
}

function gaiwan(ctx, x, y) {
  ctx.fillStyle = 'rgba(18,7,4,0.4)'; ctx.beginPath(); ctx.ellipse(x + 8, y + 12, 62, 18, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 60, 0, x + 60, 0, [[0, '#a9c9b8'], [0.5, '#d6ebe0'], [1, '#86a898']]);
  ctx.beginPath(); ctx.ellipse(x, y + 4, 60, 17, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 44, 0, x + 44, 0, [[0, '#a9c9b8'], [0.45, '#dcf0e4'], [1, '#7fa394']]);
  ctx.beginPath(); ctx.moveTo(x - 44, y - 26); ctx.quadraticCurveTo(x - 38, y + 4, x - 14, y + 6); ctx.lineTo(x + 14, y + 6); ctx.quadraticCurveTo(x + 38, y + 4, x + 44, y - 26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(110,140,124,0.35)'; ctx.lineWidth = 0.8; ctx.beginPath();
  for (let i = 0; i < 7; i++) { const px = x - 30 + i * 10; ctx.moveTo(px, y - 22); ctx.lineTo(px + 6, y - 8); ctx.lineTo(px - 2, y + 2); }
  ctx.stroke();
  ctx.fillStyle = '#e4f4ea'; ctx.beginPath(); ctx.ellipse(x, y - 26, 44, 11, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rad(ctx, x - 6, y - 26, 2, 40, [[0, '#d9e08c'], [1, '#93a84e']]); ctx.beginPath(); ctx.ellipse(x, y - 25, 38, 8.5, 0, 0, TAU); ctx.fill();
  ctx.save(); ctx.translate(x + 20, y - 36); ctx.rotate(0.3);
  ctx.fillStyle = lin(ctx, -40, 0, 40, 0, [[0, '#b4d2c2'], [0.45, '#e4f4ea'], [1, '#86a898']]);
  ctx.beginPath(); ctx.moveTo(-38, 6); ctx.quadraticCurveTo(-28, -14, 0, -16); ctx.quadraticCurveTo(28, -14, 38, 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,120,104,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-38, 6); ctx.lineTo(38, 6); ctx.stroke();
  ctx.fillStyle = '#cfe6d8'; ctx.beginPath(); ctx.ellipse(0, -18, 11, 6, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
}

function teapot(ctx, x, y) {
  ctx.fillStyle = 'rgba(18,7,4,0.4)'; ctx.beginPath(); ctx.ellipse(x + 10, y + 16, 78, 22, 0, 0, TAU); ctx.fill();
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#dfe6e6'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x + 52, y - 44); ctx.bezierCurveTo(x + 96, y - 50, x + 96, y - 4, x + 54, y - 8); ctx.stroke();
  ctx.strokeStyle = '#2f5d9a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + 58, y - 47); ctx.bezierCurveTo(x + 92, y - 46, x + 92, y - 8, x + 58, y - 6); ctx.stroke();
  ctx.fillStyle = lin(ctx, x - 90, 0, x - 40, 0, [[0, '#eef2f2'], [1, '#c4cccc']]);
  ctx.beginPath(); ctx.moveTo(x - 50, y - 30); ctx.quadraticCurveTo(x - 80, y - 34, x - 92, y - 56); ctx.lineTo(x - 82, y - 58); ctx.quadraticCurveTo(x - 70, y - 44, x - 46, y - 44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rad(ctx, x - 18, y - 44, 6, 80, [[0, '#ffffff'], [0.55, '#eef2f0'], [1, '#b8c4c4']]);
  ctx.beginPath(); ctx.ellipse(x, y - 30, 66, 44, 0, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y - 30, 66, 44, 0, 0, TAU); ctx.clip();
  ctx.strokeStyle = '#2f5d9a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y - 46, 64, 12, 0, 0, Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y - 12, 60, 12, 0, 0, Math.PI); ctx.stroke();
  ctx.lineWidth = 1.4; ctx.fillStyle = '#2f5d9a';
  for (let k = 0; k < 5; k++) { const px = x - 44 + k * 22; ctx.beginPath(); ctx.arc(px, y - 28, 7, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(px, y - 28, 2.4, 0, TAU); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = '#f4f6f4'; ctx.beginPath(); ctx.ellipse(x, y - 70, 30, 9, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2f5d9a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, y - 70, 26, 6, 0, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#2f5d9a'; ctx.beginPath(); ctx.arc(x, y - 80, 6, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(x - 26, y - 46, 14, 7, -0.5, 0, TAU); ctx.fill();
}

function xingmu(ctx, x, y) {
  const A = [x - 70, y - 18], B = [x + 56, y - 26], C = [x + 76, y + 8], D = [x - 56, y + 18], th = 30;
  poly(ctx, [[D[0] + 10, D[1] + th + 8], [C[0] + 14, C[1] + th + 8], [C[0] + 14, C[1] + 6], [D[0] + 10, D[1] + 6]]); ctx.fillStyle = 'rgba(18,7,4,0.45)'; ctx.fill();
  poly(ctx, [D, C, [C[0], C[1] + th], [D[0], D[1] + th]]); ctx.fillStyle = lin(ctx, 0, D[1], 0, C[1] + th, [[0, '#4a160d'], [1, '#260a05']]); ctx.fill();
  poly(ctx, [B, C, [C[0], C[1] + th], [B[0], B[1] + th]]); ctx.fillStyle = '#2c0c07'; ctx.fill();
  poly(ctx, [A, B, C, D]); ctx.fillStyle = lin(ctx, A[0], A[1], C[0], C[1], [[0, '#8a3020'], [0.45, '#6a2014'], [1, '#4a140c']]); ctx.fill();
  ctx.save(); poly(ctx, [A, B, C, D]); ctx.clip();
  ctx.fillStyle = 'rgba(255,220,180,0.28)'; ctx.beginPath(); ctx.ellipse(x - 14, y - 8, 50, 8, -0.07, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,214,170,0.5)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(20,6,3,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(D[0], D[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
}

function fan(ctx, x, y) {
  const R = 250, r0 = 84, a0 = -2.5, a1 = -0.75, N = 14;
  ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.5);
  ctx.fillStyle = 'rgba(18,7,4,0.4)'; ctx.beginPath(); ctx.moveTo(10, 14); ctx.arc(10, 14, R, a0, a1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#b89a5a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i <= N; i++) { const a = a0 + (a1 - a0) * i / N; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, R, a0, a1); ctx.arc(0, 0, r0, a1, a0, true); ctx.closePath();
  ctx.fillStyle = lin(ctx, -R, -R, R, 0, [[0, '#f7f1de'], [0.5, '#efe6cc'], [1, '#dccfae']]); ctx.fill();
  ctx.save(); ctx.clip();
  const rnd = mulberry32(31);
  for (let i = 0; i < 160; i++) {
    const a = a0 + rnd() * (a1 - a0), rr = r0 + rnd() * (R - r0), s = 1.5 + rnd() * 3.5;
    ctx.fillStyle = rnd() < 0.7 ? 'rgba(214,170,70,0.85)' : 'rgba(240,206,120,0.9)';
    ctx.fillRect(Math.cos(a) * rr, Math.sin(a) * rr, s, s * (0.5 + rnd() * 0.8));
  }
  ctx.strokeStyle = 'rgba(140,116,70,0.35)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let i = 1; i < N; i++) { const a = a0 + (a1 - a0) * i / N; ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R); }
  ctx.stroke(); ctx.restore();
  ctx.strokeStyle = 'rgba(120,96,56,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, R, a0, a1); ctx.stroke();
  ctx.fillStyle = '#8a6a36'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, TAU); ctx.fill();
  ctx.restore();
}

function cup(ctx, x, y) {
  ctx.fillStyle = 'rgba(18,7,4,0.4)'; ctx.beginPath(); ctx.ellipse(x + 8, y + 10, 52, 15, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 50, 0, x + 50, 0, [[0, '#e4e8e6'], [0.5, '#fbfcfa'], [1, '#c4ccca']]);
  ctx.beginPath(); ctx.ellipse(x, y + 4, 50, 14, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 34, 0, x + 34, 0, [[0, '#e8ecea'], [0.4, '#ffffff'], [1, '#c0c8c6']]);
  ctx.beginPath(); ctx.moveTo(x - 34, y - 26); ctx.quadraticCurveTo(x - 30, y + 2, x - 14, y + 4); ctx.lineTo(x + 14, y + 4); ctx.quadraticCurveTo(x + 30, y + 2, x + 34, y - 26); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f4f6f4'; ctx.beginPath(); ctx.ellipse(x, y - 26, 34, 9, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rad(ctx, x - 6, y - 26, 2, 30, [[0, '#d6dc8c'], [1, '#9aa85a']]); ctx.beginPath(); ctx.ellipse(x, y - 25, 29, 7, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,140,130,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x, y - 26, 34, 9, 0, 0, TAU); ctx.stroke();
}

function steam(ctx, x, y) {
  for (let i = 0; i < 5; i++) softBlob(ctx, x + (i % 2 ? 26 : -20) * (i * 0.5), y - i * 34, 34 + i * 12, 22 + i * 8, '#ffffff', 0.2 - i * 0.028, 0, 'screen');
}

export default {
  async draw(ctx) {
    interior(ctx); tables(ctx);
    steamer(ctx, 330, 742, 118, 40, 46, false);
    lid(ctx, 905, 716, 112, 38);
    steamer(ctx, 640, 806, 128, 44, 50, true);
    plate(ctx, 300, 968);
    gaiwan(ctx, 566, 992);
    teapot(ctx, 812, 958);
    xingmu(ctx, 1210, 792);
    fan(ctx, 1500, 960);
    cup(ctx, 1740, 800);
    steam(ctx, 330, 690); steam(ctx, 640, 760); steam(ctx, 700, 770);
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, 'rgba(255,250,240,1)'], [0.75, 'rgba(244,230,212,1)'], [1, 'rgba(196,174,152,1)']]);
    ctx.fillRect(0, 0, W, H); ctx.restore();
    bottomShade(ctx, W, H, { start: 0.7, strength: 0.36, color: '#22120a' });
    grainOverlay(ctx, W, H, { seed: 41, strength: 0.1 });
  }
};
