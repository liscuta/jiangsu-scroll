// 江左补卷录 · 瓢城鹤影 —— 范公堤与两淮海盐盐田 · 煮海聚垛苍茫长卷
// 空镜见人：绝无人物；绝无文字、印章、签名、水印
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';

const W = 1920, H = 1080, TAU = 6.2832;
const CX = 960, YV = 250, SPAN = 560, HY = 292;
const poly = (c, pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
const lin = (c, x0, y0, x1, y1, st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(s => g.addColorStop(s[0], s[1])); return g; };
const blob = (c, x, y, rx, ry, col, a, comp) => {
  c.save(); c.translate(x, y); c.scale(1, Math.max(0.02, ry / Math.max(0.5, rx)));
  c.globalAlpha = a; if (comp) c.globalCompositeOperation = comp;
  const g = c.createRadialGradient(0, 0, 0, 0, 0, Math.max(0.5, rx));
  g.addColorStop(0, col); g.addColorStop(1, col + '00');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, Math.max(0.5, rx), 0, TAU); c.fill(); c.restore();
};
const P = (gx, z) => [CX + gx / z, YV + SPAN / z];
const dTop = (x) => 352 + 9 * Math.sin(x * 0.0042 + 0.6) + 5 * Math.sin(x * 0.011);
const dBot = (x) => 398 + 10 * Math.sin(x * 0.0036 + 1.1) + 4 * Math.sin(x * 0.013);

function sky(c) {
  c.fillStyle = lin(c, 0, 0, 0, HY, [[0, '#c9d8d2'], [0.35, '#dae2d4'], [0.7, '#ecead6'], [1, '#f5e7c6']]);
  c.fillRect(0, 0, W, HY + 2);
  blob(c, 330, 150, 640, 300, '#fff2cf', 0.8, 'screen');
  blob(c, 330, 150, 160, 160, '#fffaf0', 0.85, 'screen');
  const rnd = mulberry32(11);
  for (let i = 0; i < 10; i++) {
    const x = rnd() * W, y = 40 + rnd() * 180, rx = 220 + rnd() * 320, ry = 15 + rnd() * 22;
    blob(c, x, y + ry * 0.7, rx * 0.8, ry * 0.8, '#a9bdb8', 0.2);
    blob(c, x, y, rx, ry, '#fbf6e8', 0.55, 'screen');
  }
}

function sea(c) {
  c.fillStyle = lin(c, 0, HY, 0, 362, [[0, '#dbe4d4'], [0.35, '#a9c5c1'], [1, '#7ea3a3']]);
  c.fillRect(0, HY, W, 72);
  const rnd = mulberry32(23);
  c.lineCap = 'round';
  for (let i = 0; i < 460; i++) {
    const t = rnd(), y = HY + 3 + t * t * 56, x = rnd() * W, L = 14 + rnd() * 64 * (0.3 + t);
    c.strokeStyle = rnd() < 0.45 ? 'rgba(255,250,232,' + (0.25 + rnd() * 0.4) + ')' : 'rgba(66,108,110,' + (0.12 + rnd() * 0.2) + ')';
    c.lineWidth = Math.max(0.5, 0.6 + t * 1.6);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y); c.stroke();
  }
  blob(c, 330, HY + 18, 440, 36, '#fff6dc', 0.5, 'screen');
}

function dike(c) {
  c.beginPath(); c.moveTo(-20, dBot(-20));
  for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, dTop(x));
  for (let x = W + 20; x >= -20; x -= 20) c.lineTo(x, dBot(x));
  c.closePath();
  c.fillStyle = lin(c, 0, 340, 0, 412, [[0, '#a89874'], [0.35, '#8b7b5c'], [1, '#5a503e']]); c.fill();
  const rnd = mulberry32(41);
  for (let row = 0; row < 3; row++) for (let x = -12; x < W + 12; x += 26 - row * 3) {
    const yb = dTop(x) + 15 + row * 11 + (rnd() - 0.5) * 2, w = 20 - row * 2 + rnd() * 5, h = 8 + rnd() * 2;
    c.fillStyle = ['#b9b3a0', '#a7a291', '#c6c0ad', '#979383', '#b0a88e'][Math.floor(rnd() * 5)];
    c.beginPath(); c.ellipse(x + (row % 2) * 11, yb, Math.max(0.5, w / 2), Math.max(0.5, h / 2), 0, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(48,42,30,0.35)'; c.lineWidth = 0.8; c.stroke();
  }
  c.strokeStyle = 'rgba(246,238,208,0.8)'; c.lineWidth = 2.2; c.beginPath();
  for (let x = -20; x <= W + 20; x += 20) { if (x < 0) c.moveTo(x, dTop(x) + 1); else c.lineTo(x, dTop(x) + 1); }
  c.stroke();
  c.strokeStyle = 'rgba(50,44,32,0.55)'; c.lineWidth = 1.6; c.beginPath();
  for (let x = -20; x <= W + 20; x += 20) { if (x < 0) c.moveTo(x, dBot(x)); else c.lineTo(x, dBot(x)); }
  c.stroke();
  // 耐盐灌木与芦苇
  for (let i = 0; i < 46; i++) {
    const x = rnd() * W, y = dTop(x) + 4 + rnd() * 6, r = 7 + rnd() * 12;
    c.fillStyle = ['#5f7355', '#73876a', '#8a9a7a', '#4e6248', '#9aa585'][Math.floor(rnd() * 5)];
    c.globalAlpha = 0.9;
    c.beginPath(); c.ellipse(x, y - r * 0.4, Math.max(0.5, r), Math.max(0.5, r * 0.62), 0, 0, TAU); c.fill();
  }
  c.globalAlpha = 1;
  const cols = ['#8a9a7a', '#a3ad86', '#c2b98e', '#6f8266'];
  [90, 250, 470, 640, 830, 1010, 1210, 1390, 1580, 1760, 1880].forEach((x, i) => reedClump(c, x + (rnd() - 0.5) * 40, dTop(x) + 3, 40 + rnd() * 34, 26 + Math.floor(rnd() * 16), 300 + i, cols));
}

function reedClump(c, x, y, h, n, seed, col) {
  const rnd = mulberry32(seed);
  c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const bx = x + (rnd() - 0.5) * h * 0.7, hh = h * (0.55 + rnd() * 0.55), bend = (rnd() - 0.25) * hh * 0.4;
    c.strokeStyle = col[i % col.length]; c.lineWidth = Math.max(0.6, h * 0.014);
    c.beginPath(); c.moveTo(bx, y); c.quadraticCurveTo(bx + bend * 0.3, y - hh * 0.6, bx + bend, y - hh); c.stroke();
    if (rnd() < 0.55) {
      c.strokeStyle = 'rgba(236,228,202,0.9)'; c.lineWidth = Math.max(0.8, h * 0.026);
      c.beginPath(); c.moveTo(bx + bend, y - hh); c.quadraticCurveTo(bx + bend * 1.3, y - hh * 1.07, bx + bend * 1.6, y - hh * 0.97); c.stroke();
    }
  }
}

function pans(c) {
  c.fillStyle = lin(c, 0, 392, 0, 810, [[0, '#8d8268'], [1, '#6e6450']]);
  c.fillRect(0, 390, W, 424);
  const rnd = mulberry32(77), rows = 9, z0 = 1.0, dz = 0.31;
  for (let i = rows - 1; i >= 0; i--) {
    const zn = z0 + i * dz, zf = zn + dz * 0.86;
    for (let gx = -3900; gx < 3900; gx += 300) {
      const a = P(gx + 16, zf), b = P(gx + 284, zf), d = P(gx + 284, zn), e = P(gx + 16, zn);
      if (d[0] < -30 || e[0] > W + 30) continue;
      const salt = rnd() < 0.32, w = d[0] - e[0], h = e[1] - a[1];
      poly(c, [a, b, d, e]);
      c.fillStyle = salt ? lin(c, 0, a[1], 0, e[1], [[0, '#f2f3ec'], [1, '#dde4e0']])
        : lin(c, 0, a[1], 0, e[1], [[0, '#d3e3de'], [0.55, '#a9c8c8'], [1, '#8cb2b4']]);
      c.fill();
      c.save(); c.clip();
      if (salt) {
        const nd = Math.min(260, Math.round(w * h / 60));
        for (let k = 0; k < nd; k++) {
          const px = e[0] + rnd() * w, py = a[1] + rnd() * h, r = Math.max(0.5, (0.8 + rnd() * 2.2) / zn);
          c.fillStyle = rnd() < 0.6 ? 'rgba(255,255,255,0.9)' : 'rgba(150,172,178,0.35)';
          c.beginPath(); c.ellipse(px, py, r, Math.max(0.5, r * 0.5), 0, 0, TAU); c.fill();
        }
        blob(c, e[0] + w * 0.5, a[1] + h * 0.5, w * 0.5, h * 0.6, '#ffffff', 0.35);
      } else {
        blob(c, e[0] + w * (0.25 + rnd() * 0.5), a[1] + h * (0.3 + rnd() * 0.4), w * 0.36, h * 0.45, '#fbf7ea', 0.42);
        blob(c, e[0] + w * rnd(), a[1] + h * rnd(), w * 0.3, h * 0.3, '#6f9a9c', 0.22);
        const nw = Math.min(40, Math.round(w / 22));
        c.strokeStyle = 'rgba(250,252,246,0.5)'; c.lineWidth = Math.max(0.5, 1.2 / zn);
        for (let k = 0; k < nw; k++) { const px = e[0] + rnd() * w, py = a[1] + rnd() * h, L = 8 + rnd() * 30 / zn; c.beginPath(); c.moveTo(px, py); c.lineTo(px + L, py); c.stroke(); }
        // 盐晶边
        c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = Math.max(0.8, 5 / zn);
        poly(c, [a, b, d, e]); c.stroke();
      }
      c.restore();
    }
  }
  // 格埂
  for (let i = 0; i <= rows; i++) {
    const z = z0 + i * dz - (i === rows ? 0 : 0.07), y = YV + SPAN / z, w = Math.max(1, 13 / z);
    c.fillStyle = '#655a45'; c.fillRect(0, y - w / 2, W, w);
    c.fillStyle = 'rgba(220,206,170,0.75)'; c.fillRect(0, y - w / 2, W, Math.max(0.5, w * 0.3));
    c.fillStyle = 'rgba(36,30,22,0.35)'; c.fillRect(0, y + w / 2 - Math.max(0.5, w * 0.2), W, Math.max(0.5, w * 0.2));
  }
  const zmax = z0 + rows * dz - 0.07;
  for (let gx = -3900; gx <= 3900; gx += 300) {
    const p0 = P(gx - 8, 1), p1 = P(gx + 8, 1), p2 = P(gx + 8, zmax), p3 = P(gx - 8, zmax);
    if (p1[0] < -20 || p0[0] > W + 20) continue;
    poly(c, [p0, p1, p2, p3]); c.fillStyle = '#655a45'; c.fill();
    c.strokeStyle = 'rgba(220,206,170,0.7)'; c.lineWidth = 1; c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p3[0], p3[1]); c.stroke();
  }
  // 埂上小盐堆
  for (let i = 0; i < 34; i++) {
    const z = 1.1 + rnd() * 2.4, gx = (Math.floor(rnd() * 26) - 13) * 300 + 8, p = P(gx, z), r = 16 / z, hh = 22 / z;
    poly(c, [[p[0] - r, p[1]], [p[0], p[1] - hh], [p[0] + r, p[1]]]);
    c.fillStyle = '#f6f7f2'; c.fill();
    poly(c, [[p[0], p[1] - hh], [p[0] + r, p[1]], [p[0] + r * 0.15, p[1]]]);
    c.fillStyle = '#b9c9cb'; c.fill();
  }
}

function mound(c, x, y, r, h, seed) {
  const rnd = mulberry32(seed), ry = r * 0.24, ax = x - r * 0.05, ay = y - h;
  c.save(); c.globalAlpha = 0.34; c.fillStyle = '#263232';
  c.beginPath(); c.ellipse(x + r * 0.6, y + ry * 0.45, Math.max(0.5, r * 1.08), Math.max(0.5, ry * 0.95), 0, 0, TAU); c.fill(); c.restore();
  const N = 8, pts = [];
  for (let i = 0; i <= N; i++) { const th = Math.PI - (i / N) * Math.PI; pts.push([x + r * Math.cos(th), y + ry * Math.sin(th)]); }
  const cols = ['#ffffff', '#fbfcfb', '#f3f6f5', '#e6ecec', '#d5dfe0', '#c2d1d3', '#aec2c5', '#9bb1b6'];
  for (let i = 0; i < N; i++) {
    poly(c, [[ax, ay], pts[i], pts[i + 1]]);
    c.fillStyle = cols[i]; c.fill();
    c.strokeStyle = 'rgba(112,134,140,0.3)'; c.lineWidth = 1; c.stroke();
  }
  const nd = Math.min(2600, Math.round(r * h / 22));
  for (let i = 0; i < nd; i++) {
    const v = rnd(), th = Math.PI * rnd(), bx = x + r * Math.cos(th), by = y + ry * Math.sin(th);
    const px = ax + (bx - ax) * v, py = ay + (by - ay) * v, s = 1.2 + rnd() * 1.8;
    c.fillStyle = rnd() < 0.55 ? 'rgba(255,255,255,0.9)' : 'rgba(118,144,152,0.28)';
    c.fillRect(px, py, s, s);
  }
  blob(c, ax - r * 0.16, ay + h * 0.2, r * 0.42, h * 0.32, '#ffffff', 0.65);
  c.strokeStyle = 'rgba(86,108,114,0.55)'; c.lineWidth = 1.3; c.beginPath();
  c.moveTo(ax, ay); c.lineTo(pts[0][0], pts[0][1]); c.moveTo(ax, ay); c.lineTo(pts[N][0], pts[N][1]); c.stroke();
}

function basket(c, x, y, w, h, full) {
  const tw = w * 0.72, ry = w * 0.17;
  c.save(); c.globalAlpha = 0.32; c.fillStyle = '#14110c';
  c.beginPath(); c.ellipse(x + w * 0.22, y + 3, Math.max(0.5, w * 0.62), Math.max(0.5, ry * 0.7), 0, 0, TAU); c.fill(); c.restore();
  c.beginPath(); c.moveTo(x - w / 2, y - h);
  c.quadraticCurveTo(x - tw / 2, y - h * 0.3, x - tw / 2, y);
  c.quadraticCurveTo(x, y + ry * 0.9, x + tw / 2, y);
  c.quadraticCurveTo(x + tw / 2, y - h * 0.3, x + w / 2, y - h);
  c.closePath();
  c.fillStyle = lin(c, x - w / 2, 0, x + w / 2, 0, [[0, '#b7985c'], [0.42, '#cdad6e'], [1, '#77603a']]); c.fill();
  c.save(); c.clip();
  c.strokeStyle = 'rgba(70,52,22,0.5)'; c.lineWidth = 1.2;
  for (let i = -14; i <= 14; i++) { c.beginPath(); c.moveTo(x + i * 9, y - h - 4); c.lineTo(x + i * 6.5, y + ry); c.stroke(); }
  for (let j = 0; j < 10; j++) { const yy = y - h + j * (h / 8.5); c.beginPath(); c.moveTo(x - w, yy); c.quadraticCurveTo(x, yy + ry * 0.8, x + w, yy); c.stroke(); }
  c.strokeStyle = 'rgba(244,226,176,0.45)'; c.lineWidth = 1;
  for (let j = 0; j < 10; j++) { const yy = y - h + j * (h / 8.5) + 3; c.beginPath(); c.moveTo(x - w, yy); c.quadraticCurveTo(x, yy + ry * 0.8, x + w, yy); c.stroke(); }
  c.restore();
  c.fillStyle = full ? '#f5f6f0' : '#33261a';
  c.beginPath(); c.ellipse(x, y - h, Math.max(0.5, w / 2), Math.max(0.5, ry), 0, 0, TAU); c.fill();
  if (full) blob(c, x - w * 0.1, y - h - ry * 0.3, w * 0.34, ry * 0.9, '#ffffff', 0.9);
  c.strokeStyle = '#6b5228'; c.lineWidth = 4.5;
  c.beginPath(); c.ellipse(x, y - h, Math.max(0.5, w / 2), Math.max(0.5, ry), 0, 0, TAU); c.stroke();
  c.strokeStyle = 'rgba(238,218,166,0.75)'; c.lineWidth = 1.3;
  c.beginPath(); c.ellipse(x, y - h - 1.2, Math.max(0.5, w / 2 - 2), Math.max(0.5, ry - 1.2), 0, 0, TAU); c.stroke();
}

function barrow(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.save(); c.globalAlpha = 0.36; c.fillStyle = '#120f0a';
  c.beginPath(); c.ellipse(-30, 5, 170, 15, 0, 0, TAU); c.fill(); c.restore();
  c.strokeStyle = '#3b2d1e'; c.lineWidth = 9;
  c.beginPath(); c.arc(0, -46, 40, 0, TAU); c.stroke();
  c.strokeStyle = '#7a6040'; c.lineWidth = 3;
  c.beginPath(); c.arc(0, -46, 40, 0, TAU); c.stroke();
  c.strokeStyle = '#4a3a28'; c.lineWidth = 2.4;
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.beginPath(); c.moveTo(0, -46); c.lineTo(Math.cos(a) * 38, -46 + Math.sin(a) * 38); c.stroke(); }
  c.fillStyle = '#2e2318'; c.beginPath(); c.arc(0, -46, 8, 0, TAU); c.fill();
  c.strokeStyle = '#5a452e'; c.lineWidth = 8;
  c.beginPath(); c.moveTo(-200, -102); c.lineTo(58, -58); c.stroke();
  c.strokeStyle = '#8a6f4a'; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(-200, -105); c.lineTo(58, -61); c.stroke();
  c.strokeStyle = '#4a3a28'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(-120, -86); c.lineTo(-130, 0); c.moveTo(-94, -82); c.lineTo(-88, 0); c.stroke();
  c.strokeStyle = '#3b2d1e'; c.lineWidth = 9;
  c.beginPath(); c.moveTo(-200, -102); c.lineTo(-232, -108); c.stroke();
  // 载盐
  mound(c, -12, -92, 56, 36, 61);
  c.strokeStyle = 'rgba(60,44,26,0.8)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-44, -96); c.quadraticCurveTo(-12, -134, 20, -94); c.moveTo(-26, -98); c.quadraticCurveTo(-12, -132, -2, -98); c.stroke();
  c.restore();
}

function rake(c, x, y, len, ang) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.lineCap = 'round';
  c.strokeStyle = '#5c462c'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -len); c.stroke();
  c.strokeStyle = '#93774e'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-1.5, -4); c.lineTo(-1.5, -len + 4); c.stroke();
  c.fillStyle = '#6a5134';
  c.beginPath(); c.moveTo(-62, -6); c.lineTo(62, -6); c.lineTo(60, 10); c.lineTo(-60, 10); c.closePath(); c.fill();
  c.strokeStyle = '#3b2d1e'; c.lineWidth = 1.4; c.stroke();
  c.strokeStyle = 'rgba(170,140,96,0.8)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-58, -3); c.lineTo(58, -3); c.stroke();
  c.strokeStyle = '#3b2d1e'; c.lineWidth = 3;
  for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 16, 10); c.lineTo(i * 16, 22); c.stroke(); }
  c.restore();
}

function fore(c) {
  c.fillStyle = lin(c, 0, 788, 0, H, [[0, '#7d715a'], [0.28, '#5f5644'], [1, '#35301f']]);
  c.fillRect(0, 790, W, H - 790);
  const rnd = mulberry32(91);
  c.lineCap = 'round';
  for (let i = 0; i < 2800; i++) {
    const t = rnd(), y = 794 + t * (H - 794), x = rnd() * W, L = 8 + rnd() * 64 * (0.3 + t);
    c.strokeStyle = rnd() < 0.5 ? 'rgba(196,182,146,' + (0.08 + rnd() * 0.16) + ')' : 'rgba(26,22,16,' + (0.1 + rnd() * 0.2) + ')';
    c.lineWidth = Math.max(0.5, 0.8 + t * 2.2);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y + (rnd() - 0.5) * 2); c.stroke();
  }
  for (let i = 0; i < 1700; i++) {
    const t = rnd(), y = 800 + t * (H - 800), x = rnd() * W;
    c.fillStyle = 'rgba(246,246,238,' + (0.1 + rnd() * 0.32) + ')';
    c.fillRect(x, y, 1.5 + rnd() * 2.4, 1.2);
  }
  // 木栈板
  const N = 9, ny = 1012, fy = 866, nx0 = 30, nx1 = 990, fx0 = 190, fx1 = 900;
  c.save(); c.globalAlpha = 0.38; c.fillStyle = '#100d08';
  poly(c, [[nx0 - 6, ny + 14], [nx1 + 14, ny + 14], [fx1 + 10, fy + 6], [fx0 - 6, fy + 6]]); c.fill(); c.restore();
  for (let i = 0; i < N; i++) {
    const a0 = nx0 + (nx1 - nx0) * i / N, a1 = nx0 + (nx1 - nx0) * (i + 1) / N - 4;
    const b0 = fx0 + (fx1 - fx0) * i / N, b1 = fx0 + (fx1 - fx0) * (i + 1) / N - 2;
    poly(c, [[b0, fy], [b1, fy], [a1, ny], [a0, ny]]);
    c.fillStyle = lin(c, 0, fy, 0, ny, [[0, '#a58a5e'], [0.5, '#8c724a'], [1, '#6b5436']]); c.fill();
    c.strokeStyle = 'rgba(40,30,18,0.6)'; c.lineWidth = 1.2; c.stroke();
    c.save(); c.clip();
    for (let k = 0; k < 16; k++) {
      const u = rnd(), v0 = rnd(), v1 = v0 + 0.1 + rnd() * 0.3;
      const X = (u, v) => (a0 + (a1 - a0) * u) * (1 - v) + (b0 + (b1 - b0) * u) * v, Y = (v) => ny + (fy - ny) * v;
      c.strokeStyle = rnd() < 0.5 ? 'rgba(52,38,22,0.35)' : 'rgba(214,190,146,0.3)'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(X(u, v0), Y(v0)); c.lineTo(X(u + (rnd() - 0.5) * 0.1, v1), Y(v1)); c.stroke();
    }
    c.restore();
  }
  c.fillStyle = '#4a3a26'; c.fillRect(nx0 - 4, ny, nx1 - nx0 + 8, 7);
  for (let i = 0; i <= N; i++) {
    const a0 = nx0 + (nx1 - nx0) * i / N, b0 = fx0 + (fx1 - fx0) * i / N;
    c.fillStyle = '#2e2318';
    c.beginPath(); c.arc(a0 - 2, ny - 8, 2.6, 0, TAU); c.fill();
    c.beginPath(); c.arc(b0 - 1, fy + 8, 1.8, 0, TAU); c.fill();
  }
}

export default {
  async draw(ctx) {
    const c = ctx;
    sky(c); sea(c);
    pans(c);
    dike(c);
    // 远盐垛
    mound(c, 300, 668, 46, 70, 5); mound(c, 880, 648, 42, 64, 6); mound(c, 1560, 620, 54, 82, 7); mound(c, 1790, 668, 60, 90, 8);
    fore(c);
    // 主盐垛
    mound(c, 1190, 760, 112, 172, 9);
    mound(c, 1700, 772, 146, 224, 10);
    mound(c, 1440, 824, 188, 288, 12);
    // 器具
    barrow(c, 560, 968, 0.92);
    rake(c, 1052, 1010, 330, 0.42);
    basket(c, 250, 1000, 150, 104, true);
    basket(c, 842, 1030, 132, 92, false);
    // 薄雾与光
    blob(c, 960, 404, 1200, 30, '#f6f2e4', 0.42, 'screen');
    blob(c, 500, 412, 700, 26, '#f6f2e4', 0.3, 'screen');
    blob(c, 330, 170, 760, 330, '#fff3d4', 0.16, 'screen');
    grainOverlay(c, W, H, { seed: 15, strength: 0.1 });
    bottomShade(c, W, H, { start: 0.74, strength: 0.5, color: '#141a18' });
  }
};
