// 江左补卷录 · 广陵漆香 —— 瘦西湖五亭桥与白塔 · 烟花春柳长卷
// 空镜见人：绝无人物；绝无文字、印章、签名、水印
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob } from '../lib/gongbi.js';

const W = 1920, H = 1080, WY = 610, BX = 860, BW = 500, TAU = 6.2832;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rad = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const bez = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
const deckY = (x) => 536 - 30 * Math.max(0, 1 - Math.pow((x - BX) / BW, 2));

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, WY, [[0, '#e9e5d0'], [0.4, '#e6eada'], [0.8, '#d2dfd5'], [1, '#c2d7ce']]);
  ctx.fillRect(0, 0, W, WY + 2);
  softBlob(ctx, 1430, 190, 560, 260, '#fff4dc', 0.55, 0, 'screen');
  softBlob(ctx, 420, 150, 520, 220, '#f7ecd8', 0.32, 0, 'screen');
  softBlob(ctx, 960, 430, 900, 150, '#f3f1e4', 0.34, 0, 'screen');
}

function hills(ctx) {
  const n = makeNoise(5);
  const layer = (seed, base, amp, c0, c1, a) => {
    const rnd = mulberry32(seed), pts = [];
    for (let x = -40; x <= W + 40; x += 24) pts.push([x, base - amp * (0.35 + 0.65 * n.v(x * 0.0022 + seed * 3.1, seed * 0.7)) - amp * 0.25 * n.v(x * 0.009 + seed, 2.2)]);
    ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(-40, WY + 2);
    for (const p of pts) ctx.lineTo(p[0], p[1]);
    ctx.lineTo(W + 40, WY + 2); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, base - amp * 1.3, 0, WY, [[0, c0], [1, c1]]); ctx.fill(); ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(52,84,78,0.2)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i < 26; i++) {
      const p = pts[Math.floor(rnd() * pts.length)], L = 30 + rnd() * 90;
      ctx.moveTo(p[0], p[1] + 6 + rnd() * 30); ctx.quadraticCurveTo(p[0] + L * 0.3, p[1] + L * 0.5, p[0] + L * 0.2, p[1] + L);
    }
    ctx.stroke(); ctx.restore();
  };
  layer(1, WY - 6, 150, '#9dbab0', '#cfdcd2', 0.75);
  layer(2, WY - 4, 105, '#7fa58f', '#c2d4c2', 0.85);
  layer(3, WY - 2, 62, '#5f8a5a', '#a9c2a2', 0.9);
}

function farBank(ctx) {
  const rnd = mulberry32(31);
  for (let i = 0; i < 260; i++) {
    const x = rnd() * W, h = 16 + rnd() * 34, w = 16 + rnd() * 30;
    ctx.fillStyle = ['#4f7d58', '#5f8a5a', '#6f9a66', '#86ad7a', '#3f6b52'][Math.floor(rnd() * 5)];
    ctx.globalAlpha = 0.55 + rnd() * 0.4;
    ctx.beginPath(); ctx.ellipse(x, WY - 6 - h * 0.4, w, h * 0.6, 0, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = lin(ctx, 0, WY - 10, 0, WY + 6, [[0, '#8fa98a'], [1, '#5d7a66']]); ctx.fillRect(0, WY - 8, W, 14);
  ctx.fillStyle = 'rgba(244,240,226,0.7)'; ctx.fillRect(0, WY - 9, W, 2.5);
  softBlob(ctx, 500, WY - 30, 700, 46, '#f4f2e6', 0.5, 0, 'screen');
  softBlob(ctx, 1500, WY - 26, 620, 40, '#f4f2e6', 0.45, 0, 'screen');
}

function pagoda(ctx, cx, by) {
  ctx.fillStyle = lin(ctx, cx - 60, 0, cx + 60, 0, [[0, '#f3f1e8'], [0.6, '#e6e4da'], [1, '#c4c8c0']]);
  ctx.fillRect(cx - 58, by - 26, 116, 26);
  ctx.fillStyle = '#d8d6cc'; ctx.fillRect(cx - 66, by - 32, 132, 8); ctx.fillRect(cx - 50, by - 40, 100, 9);
  ctx.beginPath();
  ctx.moveTo(cx - 44, by - 40);
  ctx.bezierCurveTo(cx - 62, by - 80, cx - 52, by - 128, cx - 24, by - 150);
  ctx.lineTo(cx + 24, by - 150);
  ctx.bezierCurveTo(cx + 52, by - 128, cx + 62, by - 80, cx + 44, by - 40);
  ctx.closePath();
  ctx.fillStyle = lin(ctx, cx - 60, 0, cx + 60, 0, [[0, '#fbfaf3'], [0.55, '#f0eee4'], [1, '#c9cdc6']]); ctx.fill();
  ctx.fillStyle = 'rgba(150,160,150,0.35)'; ctx.fillRect(cx - 46, by - 56, 92, 5); ctx.fillRect(cx - 40, by - 84, 80, 4);
  ctx.fillStyle = '#8f9a8c'; ctx.beginPath(); ctx.ellipse(cx, by - 68, 9, 12, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#5e6b5e'; ctx.beginPath(); ctx.ellipse(cx, by - 68, 5.5, 8, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 9; i++) {
    const y = by - 152 - i * 9, w = 26 - i * 2.1;
    ctx.fillStyle = lin(ctx, cx - w, 0, cx + w, 0, [[0, '#fbfaf3'], [0.6, '#e9e7dd'], [1, '#bfc4bc']]);
    ctx.beginPath(); ctx.ellipse(cx, y, w, 4.2, 0, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#d9b25c'; ctx.beginPath(); ctx.ellipse(cx, by - 236, 22, 6, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, cx - 8, 0, cx + 8, 0, [[0, '#f1d98c'], [0.5, '#d0a648'], [1, '#8c6a22']]);
  ctx.beginPath(); ctx.moveTo(cx - 7, by - 238); ctx.lineTo(cx + 7, by - 238); ctx.lineTo(cx + 3, by - 262); ctx.lineTo(cx - 3, by - 262); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e9c96a'; ctx.beginPath(); ctx.arc(cx, by - 268, 5.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#b98a30'; ctx.beginPath(); ctx.moveTo(cx - 1.6, by - 272); ctx.lineTo(cx + 1.6, by - 272); ctx.lineTo(cx, by - 292); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,84,78,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath();
  ctx.moveTo(cx - 44, by - 40); ctx.bezierCurveTo(cx - 62, by - 80, cx - 52, by - 128, cx - 24, by - 150);
  ctx.moveTo(cx + 44, by - 40); ctx.bezierCurveTo(cx + 62, by - 80, cx + 52, by - 128, cx + 24, by - 150); ctx.stroke();
}

function bridge(ctx) {
  const x0 = BX - BW, x1 = BX + BW;
  ctx.beginPath(); ctx.moveTo(x0, WY + 4);
  for (let x = x0; x <= x1; x += 10) ctx.lineTo(x, deckY(x));
  ctx.lineTo(x1, WY + 4); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, 500, 0, WY, [[0, '#bcc3b7'], [0.5, '#9ba79d'], [1, '#6f8078']]); ctx.fill();
  ctx.save(); ctx.strokeStyle = 'rgba(60,74,68,0.22)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let r = 0; r < 6; r++) {
    const y = 520 + r * 15;
    for (let x = x0 + (r % 2) * 14; x < x1; x += 28) if (y > deckY(x) + 6) { ctx.moveTo(x, y); ctx.lineTo(x + 28, y); }
  }
  ctx.stroke(); ctx.restore();
  const arch = (ax, r, ry) => {
    ctx.beginPath(); ctx.moveTo(ax - r, WY + 4); ctx.lineTo(ax - r, WY - ry * 0.45);
    ctx.bezierCurveTo(ax - r, WY - ry * 1.25, ax + r, WY - ry * 1.25, ax + r, WY - ry * 0.45);
    ctx.lineTo(ax + r, WY + 4); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, WY - ry * 1.1, 0, WY, [[0, '#2f4d4c'], [0.6, '#4a6f6a'], [1, '#7da096']]); ctx.fill();
    ctx.strokeStyle = 'rgba(232,232,220,0.78)'; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(ax - r, WY - ry * 0.45); ctx.bezierCurveTo(ax - r, WY - ry * 1.25, ax + r, WY - ry * 1.25, ax + r, WY - ry * 0.45); ctx.stroke();
  };
  arch(BX, 58, 62); arch(BX - 142, 40, 46); arch(BX + 142, 40, 46);
  arch(BX - 262, 30, 34); arch(BX + 262, 30, 34); arch(BX - 372, 22, 26); arch(BX + 372, 22, 26);
  ctx.strokeStyle = '#e9e7da'; ctx.lineWidth = 7; ctx.beginPath();
  for (let x = x0; x <= x1; x += 10) { const y = deckY(x) - 9; if (x === x0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,104,96,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath();
  for (let x = x0; x <= x1; x += 10) { const y = deckY(x) - 5; if (x === x0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke();
  for (let x = x0 + 10; x < x1; x += 34) { const y = deckY(x); ctx.fillStyle = '#f2f0e6'; ctx.fillRect(x - 2.5, y - 17, 5, 14); }
  poly(ctx, [[x0 - 60, WY + 4], [x0, deckY(x0) - 8], [x0, WY + 4]]); ctx.fillStyle = '#8f9c92'; ctx.fill();
  poly(ctx, [[x1 + 60, WY + 4], [x1, deckY(x1) - 8], [x1, WY + 4]]); ctx.fillStyle = '#7d8c84'; ctx.fill();
}

function roof(ctx, cx, y, w, h, apex) {
  const e = w * 1.3, r = apex ? 2.5 : w * 0.36;
  ctx.beginPath();
  ctx.moveTo(cx - e, y - 5);
  ctx.quadraticCurveTo(cx - e * 0.72, y + 3, cx - w * 0.62, y - 3);
  ctx.quadraticCurveTo(cx - w * 0.5, y - h * 0.7, cx - r, y - h);
  ctx.lineTo(cx + r, y - h);
  ctx.quadraticCurveTo(cx + w * 0.5, y - h * 0.7, cx + w * 0.62, y - 3);
  ctx.quadraticCurveTo(cx + e * 0.72, y + 3, cx + e, y - 5);
  ctx.lineTo(cx + e, y + 3); ctx.lineTo(cx - e, y + 3); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, y - h, 0, y + 4, [[0, '#c8922e'], [0.55, '#e7b843'], [1, '#a8741f']]);
  ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(110,70,16,0.4)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let x = cx - e; x <= cx + e; x += 6) { ctx.moveTo(x, y + 4); ctx.lineTo(cx + (x - cx) * 0.42, y - h); }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,180,0.35)'; ctx.beginPath();
  for (let x = cx - e + 3; x <= cx + e; x += 6) { ctx.moveTo(x, y + 4); ctx.lineTo(cx + (x - cx) * 0.42, y - h); }
  ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#4f7a5c'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(cx - e, y + 3); ctx.lineTo(cx + e, y + 3); ctx.stroke();
  ctx.strokeStyle = '#f4dc96'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - e, y + 0.6); ctx.lineTo(cx + e, y + 0.6); ctx.stroke();
  if (!apex) { ctx.fillStyle = '#8c5f1c'; ctx.fillRect(cx - r - 2, y - h - 3, r * 2 + 4, 4); }
}

function finial(ctx, cx, y) {
  ctx.fillStyle = '#8c5f1c'; ctx.fillRect(cx - 5, y - 3, 10, 4);
  ctx.fillStyle = rad(ctx, cx - 2, y - 10, 1, 9, [[0, '#fff3c4'], [0.5, '#e6bb52'], [1, '#8f6a20']]);
  ctx.beginPath(); ctx.arc(cx, y - 10, 7.5, 0, TAU); ctx.fill();
  ctx.fillStyle = rad(ctx, cx - 1, y - 22, 0.5, 5, [[0, '#fff3c4'], [1, '#b98a30']]);
  ctx.beginPath(); ctx.arc(cx, y - 22, 4.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#c79a3a'; ctx.beginPath(); ctx.moveTo(cx - 1.4, y - 25); ctx.lineTo(cx + 1.4, y - 25); ctx.lineTo(cx, y - 40); ctx.closePath(); ctx.fill();
}

function body(ctx, cx, y, w, th) {
  ctx.fillStyle = lin(ctx, 0, y - th, 0, y, [[0, '#4a1a12'], [1, '#6b2619']]); ctx.fillRect(cx - w + 3, y - th, w * 2 - 6, th);
  ctx.fillStyle = '#8a3a22'; ctx.fillRect(cx - w + 3, y - th, w * 2 - 6, 4.5);
  ctx.fillStyle = '#2f5a4c'; ctx.fillRect(cx - w + 3, y - th + 4.5, w * 2 - 6, 2.2);
  for (let i = 0; i <= 4; i++) {
    const x = cx - w + 4 + (w * 2 - 8) * i / 4;
    ctx.fillStyle = lin(ctx, x - 3, 0, x + 3, 0, [[0, '#d2503a'], [0.45, '#a8321f'], [1, '#651a10']]);
    ctx.fillRect(x - 2.6, y - th, 5.2, th);
  }
  ctx.strokeStyle = 'rgba(214,170,96,0.55)'; ctx.lineWidth = 0.9; ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const xa = cx - w + 4 + (w * 2 - 8) * i / 4, xb = xa + (w * 2 - 8) / 4;
    ctx.moveTo(xa, y - th + 10); ctx.quadraticCurveTo((xa + xb) / 2, y - th + 16, xb, y - th + 10);
  }
  ctx.stroke();
}

function pavilion(ctx, cx, by, w, h, tiers) {
  ctx.fillStyle = '#e2e0d6'; ctx.fillRect(cx - w - 9, by - 7, w * 2 + 18, 7);
  ctx.fillStyle = 'rgba(60,72,66,0.35)'; ctx.fillRect(cx - w - 9, by - 2, w * 2 + 18, 2);
  let y = by - 7, ww = w;
  for (let t = 0; t < tiers; t++) {
    const th = h * (t ? 0.7 : 1), last = t === tiers - 1, rh = h * (last ? 0.74 : 0.5);
    body(ctx, cx, y, ww, th);
    roof(ctx, cx, y - th, ww * 1.04, rh, last);
    y = y - th - (last ? rh : rh * 0.42);
    ww *= 0.68;
  }
  finial(ctx, cx, y);
}

function water(ctx) {
  ctx.fillStyle = lin(ctx, 0, WY, 0, H, [[0, '#bcd6cb'], [0.18, '#9cc3b6'], [0.5, '#6a9a8e'], [0.78, '#3f6f6a'], [1, '#274a4c']]);
  ctx.fillRect(0, WY, W, H - WY);
}

// 1.5× 精确校准倒影：k = ctx.canvas.width / 1920
function reflect(ctx, waterY, alpha) {
  const k = ctx.canvas.width / 1920;
  const cw = ctx.canvas.width, sy = Math.round(waterY * k), hh = ctx.canvas.height - sy, row = cw * 4;
  const src = ctx.getImageData(0, 0, cw, sy), sd = src.data;
  const tmp = document.createElement('canvas'); tmp.width = cw; tmp.height = hh;
  const tx = tmp.getContext('2d'), out = tx.createImageData(cw, hh), od = out.data, ratio = sy / hh;
  for (let y = 0; y < hh; y++) {
    const s = Math.max(0, Math.min(sy - 1, Math.round(sy - 1 - y * ratio)));
    od.set(sd.subarray(s * row, s * row + row), y * row);
  }
  tx.putImageData(out, 0, 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha;
  for (let y = 0; y < hh; y += 3) {
    const dx = Math.sin(y * 0.19) * (0.6 + y * 0.03) * k;
    ctx.drawImage(tmp, 0, y, cw, 3, dx, sy + y, cw, 3);
  }
  ctx.restore();
}

function ripples(ctx) {
  const rnd = mulberry32(99);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 280; i++) {
    const t = Math.pow(rnd(), 1.3), y = WY + 8 + t * (H - WY - 10), x = rnd() * W, L = (26 + rnd() * 120) * (0.5 + t * 1.3);
    ctx.strokeStyle = rnd() < 0.55 ? 'rgba(238,246,236,' + (0.08 + rnd() * 0.2 * (1 - t * 0.6)).toFixed(3) + ')' : 'rgba(26,60,62,' + (0.06 + rnd() * 0.16).toFixed(3) + ')';
    ctx.lineWidth = 0.8 + t * 1.6;
    ctx.beginPath(); ctx.moveTo(x - L / 2, y); ctx.quadraticCurveTo(x, y - 1.2 - rnd() * 2.2, x + L / 2, y); ctx.stroke();
  }
  ctx.restore();
}

function strand(ctx, x, y, L, sway, rnd) {
  const g = 150 + rnd() * 50, a = 0.55 + rnd() * 0.4, x1 = x + sway * 0.25, x2 = x + sway * 0.8, x3 = x + sway;
  ctx.strokeStyle = 'rgba(' + Math.round(g - 60) + ',' + Math.round(g) + ',' + Math.round(g - 80) + ',' + a.toFixed(2) + ')';
  ctx.lineWidth = 1 + rnd() * 0.8;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x1, y + L * 0.35, x2, y + L * 0.7, x3, y + L); ctx.stroke();
  const m = Math.floor(L / 8);
  for (let i = 1; i <= m; i++) {
    const t = i / m, px = bez(x, x1, x2, x3, t), py = bez(y, y + L * 0.35, y + L * 0.7, y + L, t);
    ctx.fillStyle = 'rgba(' + Math.round(g - 40 + rnd() * 30) + ',' + Math.round(g + 10 + rnd() * 25) + ',' + Math.round(g - 70) + ',' + (0.6 + rnd() * 0.35).toFixed(2) + ')';
    ctx.beginPath(); ctx.ellipse(px + (rnd() - 0.5) * 6, py, 1.5 + rnd() * 0.6, 5 + rnd() * 2.5, (rnd() - 0.5) * 0.9, 0, TAU); ctx.fill();
  }
}

function blossom(ctx, x, y, r, rot, col, core) {
  for (let k = 0; k < 5; k++) {
    const a = rot + k * TAU / 5;
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.52, r * 0.42, a, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = core; ctx.beginPath(); ctx.arc(x, y, r * 0.22, 0, TAU); ctx.fill();
}

function peach(ctx) {
  const rnd = mulberry32(13);
  const grow = (x, y, ang, len, w, depth) => {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    ctx.strokeStyle = '#4b2a20'; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo((x + x2) / 2 + (rnd() - 0.5) * len * 0.2, (y + y2) / 2 + (rnd() - 0.5) * len * 0.2, x2, y2); ctx.stroke();
    if (depth <= 1) {
      const n = 2 + Math.floor(rnd() * 2);
      for (let i = 0; i < n; i++) blossom(ctx, x2 + (rnd() - 0.5) * 28, y2 + (rnd() - 0.5) * 28, 7 + rnd() * 5, rnd() * TAU, rnd() < 0.5 ? '#f6c3cf' : '#fbdfe4', '#d8708c');
    }
    if (depth > 0) {
      grow(x2, y2, ang + (rnd() - 0.5) * 1.0, len * 0.68, w * 0.66, depth - 1);
      grow(x2, y2, ang + (rnd() - 0.5) * 1.3 + 0.2, len * 0.6, w * 0.6, depth - 1);
    }
  };
  grow(1930, 214, Math.PI + 0.34, 190, 11, 3);
  grow(1930, 128, Math.PI + 0.12, 150, 8, 2);
}

function foreground(ctx) {
  const rnd = mulberry32(77);
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#3f3124'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(-20, 800); ctx.bezierCurveTo(40, 560, 60, 300, 120, 60); ctx.stroke();
  ctx.strokeStyle = '#56432f'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(120, 60); ctx.bezierCurveTo(170, 20, 260, 10, 380, 20); ctx.stroke();
  ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(96, 180); ctx.bezierCurveTo(160, 120, 230, 110, 300, 120); ctx.stroke();
  ctx.strokeStyle = '#3f3124'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(1940, 760); ctx.bezierCurveTo(1890, 520, 1880, 280, 1820, 50); ctx.stroke();
  const strands = (x0, x1, yb, L0, L1, n) => {
    for (let i = 0; i < n; i++) {
      const t = rnd(), x = x0 + (x1 - x0) * t, y = yb - 30 * Math.sin(t * Math.PI) + (rnd() - 0.5) * 40;
      strand(ctx, x, y, L0 + rnd() * (L1 - L0), 20 + (rnd() - 0.3) * 60, rnd);
    }
  };
  strands(-30, 400, 50, 330, 640, 120);
  strands(1560, 1950, 44, 260, 520, 100);
  peach(ctx);
}

function petals(ctx) {
  const rnd = mulberry32(5);
  for (let i = 0; i < 150; i++) {
    const x = rnd() * W, y = rnd() * H * 0.92, s = 2.5 + rnd() * 5;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * TAU);
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(250,214,222,' + (0.5 + rnd() * 0.45).toFixed(2) + ')' : 'rgba(255,244,244,' + (0.5 + rnd() * 0.4).toFixed(2) + ')';
    ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.55, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
}

export default {
  async draw(ctx) {
    sky(ctx); hills(ctx); farBank(ctx); pagoda(ctx, 1430, WY - 8);
    water(ctx);
    bridge(ctx);
    const ps = [[BX, 1.0, 2], [BX - 178, 0.78, 1], [BX + 178, 0.78, 1], [BX - 348, 0.62, 1], [BX + 348, 0.62, 1]];
    for (const p of ps) pavilion(ctx, p[0], deckY(p[0]) - 9, 50 * p[1], 56 * p[1], p[2]);
    reflect(ctx, WY, 0.62);
    ctx.save(); ctx.globalAlpha = 0.5;
    ctx.fillStyle = lin(ctx, 0, WY, 0, H, [[0, 'rgba(190,216,204,0.25)'], [0.4, 'rgba(96,146,136,0.6)'], [1, 'rgba(34,70,72,0.95)']]);
    ctx.fillRect(0, WY, W, H - WY); ctx.restore();
    ctx.fillStyle = 'rgba(246,248,238,0.5)'; ctx.fillRect(0, WY + 3, W, 1.6);
    ripples(ctx);
    foreground(ctx);
    petals(ctx);
    bottomShade(ctx, W, H, { start: 0.66, strength: 0.5, color: '#1f3a3a' });
    grainOverlay(ctx, W, H, { seed: 21, strength: 0.09 });
  }
};
