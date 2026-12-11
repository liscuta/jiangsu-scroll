// 江左补卷录 · 瓢城鹤影 —— 晨雾芦苇荡与越冬丹顶鹤 · 工笔花鸟压轴长卷
// 空镜见人：绝无人物；绝无文字、印章、签名、水印
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';

const W = 1920, H = 1080, TAU = 6.2832, WY = 470;
const INK = '#1b1c20';
const lin = (c, x0, y0, x1, y1, st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(s => g.addColorStop(s[0], s[1])); return g; };
const blob = (c, x, y, rx, ry, col, a, comp) => {
  c.save(); c.translate(x, y); c.scale(1, Math.max(0.02, ry / Math.max(0.5, rx)));
  c.globalAlpha = a; if (comp) c.globalCompositeOperation = comp;
  const g = c.createRadialGradient(0, 0, 0, 0, 0, Math.max(0.5, rx));
  g.addColorStop(0, col); g.addColorStop(1, col + '00');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, Math.max(0.5, rx), 0, TAU); c.fill(); c.restore();
};

function head(c, hx, hy, ang, flipH) {
  c.save(); c.translate(hx, hy); if (flipH) c.scale(-1, 1); c.rotate(ang);
  c.fillStyle = INK; c.beginPath(); c.ellipse(-7, 2, 12, 9, 0, 0, TAU); c.fill();
  c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(0, 0, 10, 8.5, 0, 0, TAU); c.fill();
  c.fillStyle = '#d2312a'; c.beginPath(); c.ellipse(-1, -8, 8.5, 5.2, 0, 0, TAU); c.fill();
  c.fillStyle = 'rgba(255,160,130,0.75)'; c.beginPath(); c.ellipse(-3, -9.6, 3.6, 1.8, 0, 0, TAU); c.fill();
  c.fillStyle = '#8d9178'; c.beginPath(); c.moveTo(8, -4); c.lineTo(72, 1); c.lineTo(8, 4.6); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(40,42,36,0.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(8, 0.6); c.lineTo(72, 1); c.stroke();
  c.fillStyle = '#14151a'; c.beginPath(); c.arc(3.5, -2, 1.9, 0, TAU); c.fill();
  c.restore();
}

function wing(c, sx, sy, len, ang, far) {
  c.save(); c.translate(sx, sy); c.rotate(ang);
  const n = 13;
  for (let i = n - 1; i >= 0; i--) {
    const t = i / (n - 1), a = -0.15 + t * 1.3, L = len * (1 - 0.28 * t), w = len * 0.085;
    c.save(); c.rotate(a);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.5, -w, L, 0); c.quadraticCurveTo(L * 0.5, w, 0, 0); c.closePath();
    c.fillStyle = i >= 5 ? (far ? '#33363c' : INK) : (far ? '#e6eae8' : '#fbfcfa'); c.fill();
    c.strokeStyle = 'rgba(70,76,80,0.4)'; c.lineWidth = 1; c.stroke();
    c.restore();
  }
  c.beginPath(); c.moveTo(-len * 0.06, -len * 0.06); c.quadraticCurveTo(len * 0.36, -len * 0.22, len * 0.66, -len * 0.03);
  c.quadraticCurveTo(len * 0.4, len * 0.16, -len * 0.06, len * 0.1); c.closePath();
  c.fillStyle = far ? '#e4e9e7' : '#ffffff'; c.fill();
  c.strokeStyle = 'rgba(70,76,80,0.35)'; c.lineWidth = 1; c.stroke();
  c.restore();
}

function craneLocal(c, pose) {
  c.lineCap = 'round'; c.lineJoin = 'round';
  const neck = (p0, p1, p2, p3, w0, w1) => {
    c.strokeStyle = '#ffffff'; c.lineWidth = w0;
    c.beginPath(); c.moveTo(p0[0], p0[1]); c.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]); c.stroke();
    c.lineWidth = w1; c.stroke();
    c.strokeStyle = INK; c.lineWidth = w1 * 0.62; c.beginPath();
    for (let i = 0; i <= 16; i++) {
      const t = 0.28 + 0.72 * i / 16, u = 1 - t;
      const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
      const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
      const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
      const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
      const L = Math.hypot(dx, dy) || 1, ox = x + (-dy / L) * w1 * 0.3, oy = y + (dx / L) * w1 * 0.3;
      if (i === 0) c.moveTo(ox, oy); else c.lineTo(ox, oy);
    }
    c.stroke();
  };
  const body = (cx, cy, rot, rx, ry) => {
    c.save(); c.translate(cx, cy); c.rotate(rot);
    c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU);
    c.fillStyle = lin(c, 0, -ry, 0, ry, [[0, '#ffffff'], [0.55, '#f5f7f5'], [1, '#d2dad9']]); c.fill();
    c.strokeStyle = 'rgba(58,64,68,0.45)'; c.lineWidth = 1.2; c.stroke();
    c.strokeStyle = 'rgba(126,136,140,0.4)'; c.lineWidth = 1;
    for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(-24 + i * 12, 4, 20, 0.3, 2.7); c.stroke(); }
    c.restore();
  };
  const tail = (x, y, rot, L) => {
    c.save(); c.translate(x, y); c.rotate(rot);
    c.fillStyle = INK;
    c.beginPath(); c.moveTo(8, -16); c.quadraticCurveTo(-L * 0.5, -18, -L, 6); c.quadraticCurveTo(-L * 0.8, 18, -L * 0.5, 16); c.quadraticCurveTo(-L * 0.2, 14, 10, 12); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(96,102,110,0.6)'; c.lineWidth = 1;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, -8 + i * 5); c.quadraticCurveTo(-L * 0.5, -6 + i * 5, -L * (0.95 - i * 0.08), 6 + i * 3); c.stroke(); }
    c.restore();
  };
  const leg = (hx, kx, fx) => {
    c.strokeStyle = INK; c.lineWidth = 3.2;
    c.beginPath(); c.moveTo(hx, -88); c.lineTo(kx, -44); c.lineTo(fx, 0); c.stroke();
    c.lineWidth = 2.2; c.beginPath(); c.moveTo(fx - 12, 1); c.lineTo(fx + 15, 1); c.moveTo(fx, 0); c.lineTo(fx + 9, -6); c.stroke();
    c.fillStyle = INK; c.beginPath(); c.arc(kx, -44, 3.4, 0, TAU); c.fill();
  };
  if (pose === 'fly') {
    wing(c, -4, -128, 172, -2.2, true);
    c.strokeStyle = INK; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-26, -90); c.lineTo(-66, -58); c.lineTo(-106, -34); c.moveTo(-16, -88); c.lineTo(-56, -50); c.lineTo(-96, -26); c.stroke();
    tail(-40, -104, -0.5, 60);
    body(0, -108, -0.42, 66, 33);
    wing(c, 6, -124, 205, -1.75, false);
    neck([50, -132], [86, -158], [100, -190], [128, -214], 16, 10.5);
    head(c, 130, -216, -0.62, false);
    return;
  }
  leg(-10, -4, -8); leg(12, 22, 26);
  tail(-34, -108, -0.45, 62);
  if (pose === 'feed') {
    body(0, -102, 0.12, 64, 35);
    neck([44, -112], [98, -116], [118, -70], [104, -30], 17, 11);
    head(c, 104, -26, 1.15, false);
  } else {
    body(0, -104, -0.18, 64, 35);
    neck([42, -122], [92, -150], [48, -196], [72, -238], 17, 11);
    head(c, 72, -240, 0.16, true);
  }
}

function crane(c, x, y, s, pose, flip) {
  c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); craneLocal(c, pose); c.restore();
}

function reeds(c, x, y, h, n, seed, pal, lean) {
  const rnd = mulberry32(seed);
  c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const bx = x + (rnd() - 0.5) * h * 0.9, hh = h * (0.5 + rnd() * 0.6), bend = lean * hh * (0.3 + rnd() * 0.5) + (rnd() - 0.5) * hh * 0.15;
    c.strokeStyle = pal[i % pal.length]; c.lineWidth = Math.max(0.8, h * 0.009 * (0.7 + rnd()));
    c.beginPath(); c.moveTo(bx, y); c.bezierCurveTo(bx + bend * 0.1, y - hh * 0.4, bx + bend * 0.45, y - hh * 0.75, bx + bend, y - hh); c.stroke();
    for (let j = 0; j < 3; j++) {
      const t = 0.3 + rnd() * 0.5, px = bx + bend * t * t, py = y - hh * t, ll = hh * (0.12 + rnd() * 0.14), a = -1.2 + (rnd() - 0.5) * 1.2 + lean;
      c.lineWidth = Math.max(0.7, h * 0.006);
      c.beginPath(); c.moveTo(px, py);
      c.quadraticCurveTo(px + Math.cos(a) * ll * 0.6, py + Math.sin(a) * ll * 0.3 - ll * 0.2, px + Math.cos(a) * ll, py + Math.sin(a) * ll * 0.5 + ll * 0.25); c.stroke();
    }
    if (rnd() < 0.72) {
      const tx = bx + bend, ty = y - hh, pl = hh * 0.16;
      c.strokeStyle = 'rgba(242,234,214,0.92)'; c.lineWidth = Math.max(1.4, h * 0.018);
      c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + pl * 0.7, ty - pl * 0.5, tx + pl * 1.2, ty + pl * 0.25); c.stroke();
      c.lineWidth = Math.max(1, h * 0.012);
      c.beginPath(); c.moveTo(tx, ty + pl * 0.1); c.quadraticCurveTo(tx + pl * 0.4, ty - pl * 0.7, tx + pl * 0.8, ty - pl * 0.5); c.stroke();
    }
  }
}

const REEDS = [
  [430, 650, 170, 40, 11, 0.22], [620, 540, 84, 24, 12, 0.2], [1340, 610, 150, 36, 13, 0.22], [1120, 545, 92, 26, 14, 0.2],
  [1560, 700, 210, 44, 15, 0.24], [140, 1010, 540, 72, 16, 0.2], [330, 1050, 430, 50, 17, 0.24], [1770, 990, 520, 72, 18, 0.16], [1590, 1040, 390, 42, 19, 0.22]
];
const PAL = ['#c9b98a', '#b5a373', '#8a9a7a', '#6f8068', '#d9cba0', '#a39a72'];
const CRANES = [
  [540, 716, 0.78, 'fly', false, 716], [770, 806, 1.0, 'stand', false, 806], [1020, 846, 1.05, 'feed', true, 846],
  [1262, 742, 0.95, 'fly', false, 742], [1480, 312, 0.3, 'fly', true, 0]
];

function ripplePass(R, k) {
  const cw = R.width, ch = R.height, x = R.getContext('2d');
  const img = x.getImageData(0, 0, cw, ch), d = img.data, s = new Uint8ClampedArray(d);
  const r0 = Math.round((WY - 60) * k);
  for (let y = r0; y < ch; y++) {
    const t = (y - r0) / (ch - r0);
    const off = Math.round((Math.sin(y / k * 0.21) * 2.2 + Math.sin(y / k * 0.07 + 1.3) * 2.8) * (0.4 + t) * k);
    const fade = 1 - 0.5 * t;
    for (let xx = 0; xx < cw; xx++) {
      const sx = xx + off; if (sx < 0 || sx >= cw) continue;
      const q = (y * cw + xx) * 4, p = (y * cw + sx) * 4;
      d[q] = s[p]; d[q + 1] = s[p + 1]; d[q + 2] = s[p + 2]; d[q + 3] = s[p + 3] * fade;
    }
  }
  x.putImageData(img, 0, 0);
}

export default {
  async draw(ctx) {
    const c = ctx, k = c.canvas.width / 1920;
    // 天与霞光
    c.fillStyle = lin(c, 0, 0, 0, WY, [[0, '#c6d2cc'], [0.4, '#dde2d2'], [0.75, '#efe6c8'], [1, '#f6e3b8']]);
    c.fillRect(0, 0, W, WY + 2);
    blob(c, 1450, 372, 900, 330, '#ffe9b8', 0.8, 'screen');
    blob(c, 1450, 372, 260, 220, '#fff8e2', 0.8, 'screen');
    const rnd = mulberry32(7);
    for (let i = 0; i < 12; i++) {
      const x = rnd() * W, y = 60 + rnd() * 300, rx = 240 + rnd() * 360, ry = 12 + rnd() * 20;
      blob(c, x, y, rx, ry, '#fbf4e2', 0.45, 'screen');
      blob(c, x + rx * 0.1, y + ry * 0.8, rx * 0.7, ry * 0.7, '#b4c2bc', 0.16);
    }
    // 远岸芦苇带
    for (let i = 0; i < 5; i++) {
      const y = WY - 46 + i * 11;
      c.fillStyle = ['#c9c6aa', '#b9b796', '#a7aa8a', '#969f80', '#869478'][i];
      c.globalAlpha = 0.5 + i * 0.1;
      c.beginPath(); c.moveTo(-10, WY + 2);
      for (let x = -10; x <= W + 10; x += 18) c.lineTo(x, y - 14 * Math.abs(Math.sin(x * 0.011 + i * 1.7)) - 8 * Math.abs(Math.sin(x * 0.037 + i)));
      c.lineTo(W + 10, WY + 2); c.closePath(); c.fill();
    }
    c.globalAlpha = 1;
    blob(c, 960, WY - 20, 1300, 40, '#f4efdc', 0.55, 'screen');
    // 浅滩水面
    c.fillStyle = lin(c, 0, WY, 0, H, [[0, '#f1e6c6'], [0.12, '#d9dcc6'], [0.4, '#aec3bd'], [0.72, '#7f9f9c'], [1, '#4d6e6c']]);
    c.fillRect(0, WY, W, H - WY);
    blob(c, 1450, WY + 30, 700, 90, '#fff0c8', 0.5, 'screen');
    c.lineCap = 'round';
    for (let i = 0; i < 1500; i++) {
      const t = rnd(), y = WY + 6 + t * t * (H - WY - 6), x = rnd() * W, L = 16 + rnd() * 120 * (0.25 + t);
      c.strokeStyle = rnd() < 0.5 ? 'rgba(255,250,232,' + (0.12 + rnd() * 0.3) + ')' : 'rgba(54,84,84,' + (0.08 + rnd() * 0.16) + ')';
      c.lineWidth = Math.max(0.5, 0.7 + t * 2.4);
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y); c.stroke();
    }
    // 倒影层（1.5× 校准）
    const R = document.createElement('canvas'); R.width = Math.round(W * k); R.height = Math.round(H * k);
    const r = R.getContext('2d'); r.scale(k, k);
    r.save(); r.globalAlpha = 0.5;
    for (const q of REEDS) { r.save(); r.translate(q[0], q[1]); r.scale(1, -0.82); r.translate(-q[0], -q[1]); reeds(r, q[0], q[1], q[2], q[3], q[4], PAL, q[5]); r.restore(); }
    for (const q of CRANES) { if (!q[5]) continue; r.save(); r.translate(q[0], q[5]); r.scale(q[6] ? -q[2] : q[2], -q[2] * 0.86); craneLocal(r, q[3]); r.restore(); }
    r.restore();
    ripplePass(R, k);
    c.drawImage(R, 0, 0, W, H);
    // 涟漪
    for (const q of CRANES) {
      if (!q[5]) continue;
      for (let i = 0; i < 3; i++) {
        c.strokeStyle = 'rgba(255,252,240,' + (0.5 - i * 0.13) + ')'; c.lineWidth = Math.max(0.8, 1.6 - i * 0.3);
        c.beginPath(); c.ellipse(q[0] + (q[6] ? -8 : 8) * q[2], q[5] + 2, Math.max(0.5, (34 + i * 30) * q[2]), Math.max(0.5, (5 + i * 4.5) * q[2]), 0, 0, TAU); c.stroke();
      }
    }
    // 芦苇（中远景）
    for (const q of REEDS.slice(0, 5)) reeds(c, q[0], q[1], q[2], q[3], q[4], PAL, q[5]);
    // 丹顶鹤
    for (const q of CRANES) crane(c, q[0], q[1], q[2], q[3], q[6]);
    blob(c, 900, 690, 900, 60, '#f2efe0', 0.22, 'screen');
    // 近景芦苇
    for (const q of REEDS.slice(5)) reeds(c, q[0], q[1], q[2], q[3], q[4], PAL, q[5]);
    blob(c, 1450, 330, 800, 300, '#fff0c6', 0.14, 'screen');
    grainOverlay(c, W, H, { seed: 27, strength: 0.1 });
    bottomShade(c, W, H, { start: 0.74, strength: 0.5, color: '#13201f' });
  }
};
