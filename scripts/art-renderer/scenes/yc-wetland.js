// 江左补卷录 · 瓢城鹤影 —— 中国黄海湿地滩涂 · 红碱蓬与生命潮沟（潮汐树）
// 空镜见人：绝无人物；绝无文字、印章、签名、水印
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';

const W = 1920, H = 1080, TAU = 6.2832, HY = 322;
const lin = (c, x0, y0, x1, y1, st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(s => g.addColorStop(s[0], s[1])); return g; };
const blob = (c, x, y, rx, ry, col, a, comp) => {
  c.save(); c.translate(x, y); c.scale(1, Math.max(0.02, ry / Math.max(0.5, rx)));
  c.globalAlpha = a; if (comp) c.globalCompositeOperation = comp;
  const g = c.createRadialGradient(0, 0, 0, 0, 0, Math.max(0.5, rx));
  g.addColorStop(0, col); g.addColorStop(1, col + '00');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, Math.max(0.5, rx), 0, TAU); c.fill(); c.restore();
};
const depthOf = (y) => Math.max(0, Math.min(1, (y - HY) / (H - HY)));

function sky(c) {
  c.fillStyle = lin(c, 0, 0, 0, HY, [[0, '#b4c6c6'], [0.32, '#d2d6c6'], [0.6, '#efd6ac'], [0.84, '#f3bb8a'], [1, '#ee9f78']]);
  c.fillRect(0, 0, W, HY + 2);
  blob(c, 1180, 292, 900, 300, '#ffd9a0', 0.75, 'screen');
  blob(c, 1180, 292, 300, 240, '#fff1cf', 0.85, 'screen');
  c.fillStyle = '#fff6de'; c.beginPath(); c.arc(1180, 288, 34, 0, TAU); c.fill();
  const rnd = mulberry32(13);
  for (let i = 0; i < 16; i++) {
    const x = rnd() * W, y = 30 + rnd() * 230, rx = 200 + rnd() * 380, ry = 8 + rnd() * 16;
    const warm = y > 120;
    blob(c, x, y, rx, ry, warm ? '#f9c79a' : '#f4e3c8', warm ? 0.5 : 0.38, 'screen');
    blob(c, x + rx * 0.15, y + ry * 0.9, rx * 0.7, ry * 0.8, warm ? '#b07a78' : '#8f9aa4', 0.18);
  }
}

function genCreeks() {
  const rnd = mulberry32(2025), out = [];
  const step = (y) => 7 + 30 * Math.pow(depthOf(y), 1.15);
  function branch(x, y, ang, w, depth) {
    const pts = [[x, y]]; let a = ang;
    const n = 14 + Math.floor(rnd() * 10);
    for (let i = 0; i < n; i++) {
      a += (rnd() - 0.5) * 0.44; a = Math.max(-2.3, Math.min(-0.85, a));
      const s = step(y);
      x += Math.cos(a) * s; y += Math.sin(a) * s * 0.6;
      pts.push([x, y]);
      if (y < HY + 14) break;
    }
    out.push({ pts, w0: w, w1: w * 0.4 });
    if (depth > 0 && y > HY + 26) {
      const k = depth >= 2 ? 2 : (rnd() < 0.55 ? 2 : 3);
      for (let j = 0; j < k; j++) branch(x, y, a + (j - (k - 1) / 2) * 0.8 + (rnd() - 0.5) * 0.3, w * 0.52, depth - 1);
    }
  }
  branch(720, H + 50, -1.42, 104, 4);
  branch(1580, H + 40, -1.78, 64, 3);
  return out;
}

function creekStroke(c, cr, wMul, style) {
  const n = cr.pts.length;
  c.strokeStyle = style; c.lineCap = 'round'; c.lineJoin = 'round';
  for (let i = 0; i < n - 1; i++) {
    const t = i / (n - 1), p = cr.pts[i], q = cr.pts[i + 1];
    const w = Math.max(1.1, (cr.w0 + (cr.w1 - cr.w0) * t) * wMul * (0.2 + 0.8 * depthOf(p[1])));
    c.lineWidth = w; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
  }
}

function land(c) {
  c.fillStyle = lin(c, 0, HY, 0, H, [[0, '#d7a483'], [0.1, '#b8604a'], [0.34, '#8f3229'], [0.68, '#641f1d'], [1, '#34130f']]);
  c.fillRect(0, HY, W, H - HY);
  const n1 = makeNoise(31), n2 = makeNoise(57), rnd = mulberry32(88);
  const cols = ['#7f8f72', '#a8482f', '#8c2a26', '#c2432e', '#dc6840', '#5b3a33'];
  const B = [[], [], [], [], [], []], F = [[], [], [], [], [], []];
  for (let y = HY + 6; y < H + 4;) {
    const d = depthOf(y), s = 1.6 + d * 7.5;
    for (let x = -6; x < W + 6; x += s * 1.15) {
      const jx = x + (rnd() - 0.5) * s, jy = y + (rnd() - 0.5) * s * 0.7;
      const v = n1.v(jx * 0.0021 + d * 1.4, jy * 0.0075) * 0.62 + n2.v(jx * 0.006, jy * 0.019) * 0.38;
      const m = n2.v(jx * 0.0031 + 9, jy * 0.011 + 4);
      let k = v < 0.34 ? 0 : v < 0.46 ? 1 : v < 0.58 ? 2 : v < 0.7 ? 3 : 4;
      if (m < 0.26 && k > 0) k = 5;
      const r = Math.max(0.5, s * (0.5 + rnd() * 0.55));
      (d < 0.34 ? F[k] : B[k]).push(jx, jy, r);
    }
    y += s * 0.82;
  }
  const order = [5, 0, 1, 2, 3, 4];
  for (const k of order) {
    c.fillStyle = cols[k]; c.globalAlpha = 0.82;
    c.beginPath();
    for (let i = 0; i < F[k].length; i += 3) { const r = F[k][i + 2]; c.moveTo(F[k][i] + r, F[k][i + 1]); c.ellipse(F[k][i], F[k][i + 1], r, Math.max(0.5, r * 0.62), 0, 0, TAU); }
    c.fill();
    c.globalAlpha = 1; c.beginPath();
    for (let i = 0; i < B[k].length; i += 3) { const r = B[k][i + 2]; c.moveTo(B[k][i] + r, B[k][i + 1]); c.ellipse(B[k][i], B[k][i + 1], r, Math.max(0.5, r * 0.62), 0, 0, TAU); }
    c.fill();
  }
  // 碱蓬高光与暗丛
  for (let i = 0; i < 5200; i++) {
    const y = HY + 12 + Math.pow(rnd(), 1.5) * (H - HY - 12), x = rnd() * W, d = depthOf(y), r = Math.max(0.6, 1 + d * 5);
    c.fillStyle = rnd() < 0.5 ? 'rgba(255,170,120,' + (0.18 + rnd() * 0.3) + ')' : 'rgba(40,10,10,' + (0.2 + rnd() * 0.3) + ')';
    c.beginPath(); c.ellipse(x, y, r, Math.max(0.5, r * 0.55), 0, 0, TAU); c.fill();
  }
  // 苍青芦苇带
  c.lineCap = 'round';
  for (let i = 0; i < 9000; i++) {
    const y = HY + 14 + Math.pow(rnd(), 1.3) * (H - HY - 14), x = rnd() * W, d = depthOf(y);
    const v = n1.v(x * 0.0021 + d * 1.4, y * 0.0075) * 0.62 + n2.v(x * 0.006, y * 0.019) * 0.38;
    if (v > 0.34) continue;
    const hh = (5 + rnd() * 16) * (0.35 + d * 1.5);
    c.strokeStyle = ['rgba(154,168,134,0.8)', 'rgba(111,128,104,0.8)', 'rgba(190,186,150,0.7)'][Math.floor(rnd() * 3)];
    c.lineWidth = Math.max(0.6, 0.8 + d * 1.8);
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + hh * 0.1, y - hh * 0.6, x + hh * 0.3, y - hh); c.stroke();
  }
}

function birds(c) {
  const rnd = mulberry32(5);
  c.lineCap = 'round'; c.strokeStyle = 'rgba(70,48,46,0.78)';
  for (let i = 0; i < 9; i++) {
    const x = 200 + rnd() * 1500, y = HY - 44 + rnd() * 40, s = 7 + rnd() * 9;
    c.lineWidth = Math.max(0.8, s * 0.16);
    c.beginPath(); c.moveTo(x - s, y - s * 0.25); c.quadraticCurveTo(x - s * 0.4, y - s * 0.6, x, y); c.quadraticCurveTo(x + s * 0.4, y - s * 0.6, x + s, y - s * 0.25); c.stroke();
  }
}

function reflect(ctx, S, M) {
  const k = ctx.canvas.width / 1920, cw = ctx.canvas.width, ch = ctx.canvas.height;
  const s = S.getContext('2d').getImageData(0, 0, cw, ch).data;
  const mk = M.getContext('2d').getImageData(0, 0, cw, ch).data;
  const img = ctx.getImageData(0, 0, cw, ch), d = img.data;
  const r0 = Math.round((HY + 8) * k), hr = Math.round(HY * k);
  for (let y = r0; y < ch; y++) {
    const t = (y - r0) / (ch - r0), dy = y - r0;
    const sy = Math.max(0, Math.round(hr - dy * 0.85));
    const amp = (1.5 + 9 * t) * k;
    for (let x = 0; x < cw; x++) {
      const q = (y * cw + x) * 4;
      if (mk[q] > 110) continue;
      const dx = Math.round(Math.sin(y * 0.09 / k + x * 0.0035) * amp + Math.sin(y * 0.23 / k) * amp * 0.4);
      let sx = x + dx; sx = sx < 0 ? 0 : sx >= cw ? cw - 1 : sx;
      const p = (sy * cw + sx) * 4, m = 0.5 * (1 - 0.35 * t);
      d[q] = d[q] * (1 - m) + s[p] * m;
      d[q + 1] = d[q + 1] * (1 - m) + s[p + 1] * m;
      d[q + 2] = d[q + 2] * (1 - m) + s[p + 2] * m;
    }
  }
  ctx.putImageData(img, 0, 0);
}

export default {
  async draw(ctx) {
    const k = ctx.canvas.width / 1920;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k);
    const s = S.getContext('2d'); s.scale(k, k);
    const M = document.createElement('canvas'); M.width = S.width; M.height = S.height;
    const m = M.getContext('2d'); m.scale(k, k);
    m.fillStyle = '#fff'; m.fillRect(0, 0, W, H);
    sky(s);
    land(s);
    const cr = genCreeks();
    for (const b of cr) creekStroke(s, b, 1.5, 'rgba(52,22,18,0.55)');
    const water = lin(s, 0, HY, 0, H, [[0, '#f8dcaa'], [0.2, '#eab98a'], [0.5, '#a9bfba'], [0.8, '#7398a0'], [1, '#557f8a']]);
    for (const b of cr) creekStroke(s, b, 1.0, water);
    for (const b of cr) creekStroke(m, b, 1.0, '#000');
    ctx.drawImage(S, 0, 0, W, H);
    reflect(ctx, S, M);
    // 银光碎闪
    const rnd = mulberry32(404);
    ctx.lineCap = 'round';
    for (const b of cr) {
      const n = b.pts.length;
      for (let i = 0; i < 26; i++) {
        const p = b.pts[Math.floor(rnd() * (n - 1))], d = depthOf(p[1]);
        const L = (4 + rnd() * 22) * (0.3 + d), ox = (rnd() - 0.5) * b.w0 * 0.2 * (0.2 + 0.8 * d);
        ctx.strokeStyle = 'rgba(255,252,240,' + (0.35 + rnd() * 0.5) + ')';
        ctx.lineWidth = Math.max(0.6, 0.8 + d * 1.6);
        ctx.beginPath(); ctx.moveTo(p[0] + ox, p[1]); ctx.lineTo(p[0] + ox + L, p[1]); ctx.stroke();
      }
    }
    birds(ctx);
    blob(ctx, 960, HY + 4, 1300, 30, '#f8e2c0', 0.5, 'screen');
    blob(ctx, 1180, HY, 700, 46, '#ffe6bc', 0.45, 'screen');
    blob(ctx, 400, HY + 30, 700, 26, '#f2dcc0', 0.3, 'screen');
    grainOverlay(ctx, W, H, { seed: 21, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.55, color: '#1c0d0c' });
  }
};
