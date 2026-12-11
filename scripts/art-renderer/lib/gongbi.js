// 青绿工笔核心画法原语
import { mulberry32, makeNoise, fbm } from './noise.js';
import { hexToRgb, rgba, mixHex } from './paper.js';

export const PIG = {
  qing: '#28596a', lv: '#47785b', hua: '#1e3648', zhe: '#a86d3b', teng: '#d9a64b',
  jin: '#ebd086', mo: '#262420', zhu: '#b5432e', kong: '#1f7a6b', xuan: '#efe6d2', yue: '#ece7d8'
};

const patCache = new WeakMap();
export function mottlePattern(ctx, seed = 1, scale = 1, base = 128, amp = 150) {
  let m = patCache.get(ctx); if (!m) { m = new Map(); patCache.set(ctx, m); }
  const key = seed + ':' + scale + ':' + base + ':' + amp; if (m.has(key)) return m.get(key);
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d'), im = x.createImageData(S, S), d = im.data, n = makeNoise(seed * 31 + 7);
  const f = (i, j) => fbm(n, i / 20 * scale, j / 20 * scale, 4);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const k = (j * S + i) * 4, u = i / S, v = j / S;
    const val = (f(i, j) * (1 - u) + f(i - S, j) * u) * (1 - v) + (f(i, j - S) * (1 - u) + f(i - S, j - S) * u) * v;
    const p = Math.max(0, Math.min(255, base + (val - 0.5) * amp));
    d[k] = d[k + 1] = d[k + 2] = p; d[k + 3] = 255;
  }
  x.putImageData(im, 0, 0); const p = ctx.createPattern(c, 'repeat'); m.set(key, p); return p;
}

// Catmull-Rom 重采样
export function resample(pts, step = 6) {
  if (pts.length < 3) {
    const a = pts[0], b = pts[pts.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(2, Math.ceil(L / step)), out = [];
    for (let i = 0; i <= n; i++) { const t = i / n; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    return out;
  }
  const P = [pts[0], ...pts, pts[pts.length - 1]], out = [];
  for (let i = 1; i < P.length - 2; i++) {
    const p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]);
    }
  }
  out.push(pts[pts.length - 1]); return out;
}

// 工笔中锋墨线：抖动 + 起收笔粗细变化
export function inkLine(ctx, pts, o = {}) {
  const { w = 2.2, color = PIG.mo, alpha = 0.85, seed = 1, taper = 0.75, jitter = 0.26, press = 0, step = 4, gold = 0, goldColor = PIG.jin } = o;
  const P = resample(pts, step), n = makeNoise(seed * 7 + 3), L = [], R = [];
  for (let i = 0; i < P.length; i++) {
    const t = i / (P.length - 1), a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
    let ww = w * (1 + (n.v(i * 0.13, seed) * 2 - 1) * 0.16);
    if (press) ww *= 0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, t * 1.1));
    if (taper) { const tp = Math.min(1, t / 0.1, (1 - t) / 0.12); ww *= 0.2 + 0.8 * Math.pow(Math.max(0, tp), 0.7); }
    const x = P[i][0] + (n.v(i * 0.05, 3.3) - 0.5) * 2 * jitter, y = P[i][1] + (n.v(i * 0.05, 8.8) - 0.5) * 2 * jitter;
    L.push([x - dy * ww / 2, y + dx * ww / 2]); R.push([x + dy * ww / 2, y - dx * ww / 2]);
  }
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(L[0][0], L[0][1]);
  for (let i = 1; i < L.length; i++) ctx.lineTo(L[i][0], L[i][1]);
  for (let i = R.length - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]);
  ctx.closePath(); ctx.fill();
  if (gold > 0) { // 描金受光勾边：贴着受光一侧的细金线
    ctx.globalAlpha = Math.min(1, alpha * gold); ctx.strokeStyle = goldColor; ctx.lineWidth = Math.max(0.7, w * 0.3); ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < L.length; i++) { const p = L[i], q = R[i], x = p[0] + (q[0] - p[0]) * 0.2, y = p[1] + (q[1] - p[1]) * 0.2; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
    ctx.stroke();
  }
  ctx.restore();
}
// 变宽带状体（枝干 / 衣袖 / 器物）
export function ribbon(ctx, pts, w0, w1, o = {}) {
  const { color = '#3a322b', alpha = 1, seed = 1, outline = 0, outlineColor = PIG.mo, jitter = 0.4 } = o;
  const P = resample(pts, 5), n = makeNoise(seed * 5 + 1), L = [], R = [];
  for (let i = 0; i < P.length; i++) {
    const t = i / (P.length - 1), a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
    const ww = (w0 + (w1 - w0) * t) * (1 + (n.v(i * 0.09, 1.7) * 2 - 1) * 0.12);
    const x = P[i][0] + (n.v(i * 0.04, 2.2) - 0.5) * 2 * jitter, y = P[i][1] + (n.v(i * 0.04, 6.1) - 0.5) * 2 * jitter;
    L.push([x - dy * ww / 2, y + dx * ww / 2]); R.push([x + dy * ww / 2, y - dx * ww / 2]);
  }
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(L[0][0], L[0][1]); for (let i = 1; i < L.length; i++) ctx.lineTo(L[i][0], L[i][1]);
  for (let i = R.length - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]);
  ctx.closePath(); ctx.fill(); ctx.restore();
  if (outline > 0) { inkLine(ctx, L, { w: outline, color: outlineColor, alpha: 0.6, seed: seed + 1, jitter: 0.3 }); inkLine(ctx, R, { w: outline, color: outlineColor, alpha: 0.6, seed: seed + 2, jitter: 0.3 }); }
  return { L, R, P };
}

// 矿物质颜料积染：多层半透明 + 噪声斑驳 + 柔边 + 边缘积色
// pathFn(ctx) 只构建路径（不要调用 beginPath）
export function wash(ctx, pathFn, o = {}) {
  const { color = PIG.qing, alpha = 0.7, layers = 3, seed = 1, soft = 0, mottle = 0.35, edge = 0, edgeColor = null, edgeW = 6, grad = null, comp = 'source-over' } = o;
  let fill = color;
  if (grad) {
    const g = ctx.createLinearGradient(grad.x0, grad.y0, grad.x1, grad.y1);
    for (const [t, c, a] of grad.stops) g.addColorStop(t, c[0] === '#' ? rgba(c, a === undefined ? 1 : a) : c);
    fill = g;
  }
  ctx.save(); ctx.globalCompositeOperation = comp;
  if (soft) ctx.filter = `blur(${soft}px)`;
  ctx.fillStyle = fill;
  for (let i = 0; i < layers; i++) { ctx.globalAlpha = (alpha / layers) * (0.8 + i * 0.2); ctx.beginPath(); pathFn(ctx); ctx.fill(); }
  ctx.filter = 'none';
  if (mottle > 0) {
    ctx.beginPath(); pathFn(ctx); ctx.clip();
    ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = mottle;
    ctx.fillStyle = mottlePattern(ctx, seed, 1, 128, 150); ctx.fillRect(-4000, -4000, 12000, 12000);
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = mottle * 0.45;
    ctx.fillStyle = mottlePattern(ctx, seed + 5, 1.9, 238, 30); ctx.fillRect(-4000, -4000, 12000, 12000);
  }
  ctx.restore();
  if (edge > 0) {
    ctx.save(); ctx.globalAlpha = edge; ctx.strokeStyle = edgeColor || color; ctx.lineWidth = edgeW;
    ctx.filter = `blur(${edgeW * 0.55}px)`; ctx.lineJoin = 'round';
    ctx.beginPath(); pathFn(ctx); ctx.stroke(); ctx.restore();
  }
}
export function softBlob(ctx, x, y, rx, ry, color, alpha = 0.5, rot = 0, comp = 'source-over') {
  const c = hexToRgb(color);
  ctx.save(); ctx.globalCompositeOperation = comp; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${alpha})`);
  g.addColorStop(0.5, `rgba(${c[0]},${c[1]},${c[2]},${alpha * 0.5})`);
  g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore();
}
// 云岚 / 暮霭带
export function mist(ctx, W, band, o = {}) {
  const { color = '#f4efe2', alpha = 0.5, count = 40, seed = 1, comp = 'source-over', rxMin = 180, rxMax = 620, ryMin = 16, ryMax = 70, x0 = 0, x1 = W } = o;
  const rnd = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * (x1 - x0), y = band[0] + rnd() * (band[1] - band[0]);
    const t = (y - band[0]) / (band[1] - band[0] || 1);
    const a = alpha * (0.3 + 0.7 * Math.sin(Math.PI * t)) * (0.45 + rnd() * 0.55);
    softBlob(ctx, x, y, rxMin + rnd() * (rxMax - rxMin), ryMin + rnd() * (ryMax - ryMin), color, a, 0, comp);
  }
}
// 斜射光束 quad=[源边p0,p1, 落点边p2,p3]
export function lightBeam(ctx, quad, color = '#fff6dc', alpha = 0.3, o = {}) {
  const { blur = 22, comp = 'screen', fade = 1 } = o;
  const sx = (quad[0][0] + quad[1][0]) / 2, sy = (quad[0][1] + quad[1][1]) / 2;
  const tx = (quad[2][0] + quad[3][0]) / 2, ty = (quad[2][1] + quad[3][1]) / 2;
  const c = hexToRgb(color);
  const g = ctx.createLinearGradient(sx, sy, tx, ty);
  g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${alpha})`);
  g.addColorStop(fade * 0.7, `rgba(${c[0]},${c[1]},${c[2]},${alpha * 0.35})`);
  g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
  ctx.save(); ctx.globalCompositeOperation = comp; ctx.filter = `blur(${blur}px)`; ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(quad[0][0], quad[0][1]); for (let i = 1; i < 4; i++) ctx.lineTo(quad[i][0], quad[i][1]);
  ctx.closePath(); ctx.fill(); ctx.restore();
}
// 叶片轮廓
export function leafPath(ctx, type, s) {
  if (type === 'ginkgo') {
    ctx.moveTo(0, 0); ctx.bezierCurveTo(-s * 0.15, -s * 0.3, -s * 0.8, -s * 0.5, -s * 0.95, -s * 0.9);
    ctx.bezierCurveTo(-s * 0.6, -s * 1.15, -s * 0.15, -s * 1.1, -s * 0.05, -s * 0.85); ctx.lineTo(0, -s * 0.72);
    ctx.bezierCurveTo(s * 0.1, -s * 1.1, s * 0.6, -s * 1.15, s * 0.95, -s * 0.9);
    ctx.bezierCurveTo(s * 0.8, -s * 0.5, s * 0.15, -s * 0.3, 0, 0);
  } else if (type === 'bamboo') {
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * 0.24, -s * 0.5, 0, -s); ctx.quadraticCurveTo(-s * 0.24, -s * 0.5, 0, 0);
  } else if (type === 'plane') {
    for (let i = 0; i <= 44; i++) {
      const th = -Math.PI * 0.74 + (i / 44) * Math.PI * 1.48;
      const r = s * (0.52 + 0.48 * Math.pow(Math.abs(Math.cos(th * 2.35)), 0.75));
      const x = Math.sin(th) * r, y = -Math.cos(th) * r;
      if (i === 0) ctx.moveTo(0, 0); ctx.lineTo(x, y);
    }
    ctx.lineTo(0, 0);
  } else {
    ctx.moveTo(0, 0); ctx.bezierCurveTo(s * 0.45, -s * 0.25, s * 0.4, -s * 0.85, 0, -s);
    ctx.bezierCurveTo(-s * 0.4, -s * 0.85, -s * 0.45, -s * 0.25, 0, 0);
  }
}
export function leaf(ctx, x, y, s, ang, color, o = {}) {
  const { type = 'plane', vein = 0.35, outline = 0, shade = 0.25, alpha = 1 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = alpha;
  ctx.fillStyle = color; ctx.beginPath(); leafPath(ctx, type, s); ctx.fill();
  if (shade > 0) { ctx.save(); ctx.clip(); ctx.globalAlpha = shade; ctx.fillStyle = '#3a2a18'; ctx.fillRect(0, -s * 1.3, s * 1.3, s * 1.6); ctx.restore(); }
  if (vein > 0) {
    ctx.globalAlpha = vein; ctx.strokeStyle = '#3b2c1a'; ctx.lineWidth = Math.max(0.5, s * 0.035);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s * 0.82);
    if (type === 'plane') for (const a of [-1.05, -0.55, 0.55, 1.05]) { ctx.moveTo(0, -s * 0.12); ctx.lineTo(Math.sin(a) * s * 0.75, -Math.cos(a) * s * 0.75); }
    ctx.stroke();
  }
  if (outline > 0) { ctx.globalAlpha = outline; ctx.strokeStyle = PIG.mo; ctx.lineWidth = Math.max(0.6, s * 0.03); ctx.beginPath(); leafPath(ctx, type, s); ctx.stroke(); }
  ctx.restore();
}
// 叶丛 / 树冠：palette 由暗到亮
export function foliage(ctx, cx, cy, rx, ry, o = {}) {
  const { count = 400, palette = ['#6d4a1c', '#a86d3b', '#d9a64b', '#ebd086'], size = [10, 22], seed = 1, type = 'plane', light = [-0.5, -0.8], alpha = 1, vein = 0.25, outline = 0, bias = 0.55 } = o;
  const rnd = mulberry32(seed), items = [];
  for (let i = 0; i < count; i++) {
    const a = rnd() * 6.2832, r = Math.pow(rnd(), bias);
    const x = cx + Math.cos(a) * r * rx, y = cy + Math.sin(a) * r * ry;
    const lit = ((x - cx) / rx) * light[0] + ((y - cy) / ry) * light[1];
    const k = Math.max(0, Math.min(0.999, (rnd() * 0.75 + (lit + 1) * 0.32 + (1 - r) * 0.12)));
    items.push({ x, y, s: size[0] + rnd() * (size[1] - size[0]), ang: rnd() * 6.2832, c: palette[Math.floor(k * palette.length)], d: rnd() });
  }
  items.sort((p, q) => p.d - q.d);
  for (const it of items) leaf(ctx, it.x, it.y, it.s, it.ang, it.c, { type, vein, outline, alpha });
}
// 树干 / 枝
export function tree(ctx, pts, w0, w1, o = {}) {
  const { color = '#3b332b', bark = '#1c1814', seed = 1, barkN = 40, outline = 0.8, light = null } = o;
  const r = ribbon(ctx, pts, w0, w1, { color, seed, outline, outlineColor: bark });
  const rnd = mulberry32(seed + 77), P = r.P;
  ctx.save(); ctx.strokeStyle = bark; ctx.lineCap = 'round';
  for (let i = 0; i < barkN; i++) {
    const k = 2 + Math.floor(rnd() * (P.length - 4)), a = P[k - 1], b = P[k + 1];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
    const t = k / P.length, ww = (w0 + (w1 - w0) * t) * (rnd() - 0.5) * 0.7, L = 6 + rnd() * 22;
    ctx.globalAlpha = 0.15 + rnd() * 0.3; ctx.lineWidth = 0.8 + rnd() * 1.6;
    const x = P[k][0] - dy * ww, y = P[k][1] + dx * ww;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx * L + (rnd() - 0.5) * 4, y + dy * L + (rnd() - 0.5) * 4); ctx.stroke();
  }
  if (light) { // 受光面
    ctx.globalAlpha = 0.25; ctx.strokeStyle = light; ctx.lineWidth = Math.max(1, w0 * 0.12); ctx.beginPath();
    for (let i = 0; i < r.L.length; i++) { const p = r.L[i]; if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
    ctx.stroke();
  }
  ctx.restore();
}
// 青绿山体：ridge 为自左向右的山脊点列，base 为山脚 y
export function mountain(ctx, ridge, o = {}) {
  const { base = 1100, top = PIG.qing, mid = PIG.lv, foot = '#d6cdb6', seed = 1, alpha = 0.9, line = 0.55, cun = 26, gold = 0, mistFoot = 0.5 } = o;
  const path = (c) => { c.moveTo(ridge[0][0], base); for (const p of ridge) c.lineTo(p[0], p[1]); c.lineTo(ridge[ridge.length - 1][0], base); c.closePath(); };
  let minY = 1e9; for (const p of ridge) minY = Math.min(minY, p[1]);
  wash(ctx, path, { grad: { x0: 0, y0: minY, x1: 0, y1: base, stops: [[0, top, 1], [0.38, mid, 1], [0.8, foot, 1], [1, foot, 1]] }, alpha, layers: 3, seed, mottle: 0.4 });
  // 皴笔
  const rnd = mulberry32(seed + 9), P = resample(ridge, 14);
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip(); ctx.globalAlpha = 0.3;
  for (let i = 0; i < cun; i++) {
    const k = Math.floor(rnd() * (P.length - 1)), p = P[k], L = 30 + rnd() * 110, sl = (rnd() - 0.5) * 60;
    inkLine(ctx, [[p[0], p[1] + 4], [p[0] + sl * 0.5, p[1] + L * 0.5], [p[0] + sl, p[1] + L]], { w: 1.2 + rnd() * 2, color: PIG.hua, alpha: 0.25 + rnd() * 0.3, seed: seed + i, jitter: 1.5 });
  }
  ctx.restore();
  if (gold > 0) inkLine(ctx, ridge, { w: 2.4, color: PIG.jin, alpha: gold, seed: seed + 3, jitter: 1.2, taper: 0.2 });
  if (line > 0) inkLine(ctx, ridge, { w: 1.8, color: PIG.mo, alpha: line, seed: seed + 5, jitter: 1.4 });
  if (mistFoot > 0) mist(ctx, 1920, [base - 120, base + 40], { color: foot, alpha: mistFoot * 0.5, count: 14, seed: seed + 21, rxMin: 200, rxMax: 520, ryMin: 30, ryMax: 80 });
}
// 砖石铺砌：mapFn(u,v) → [x,y]（u,v ∈ 0..1），可做任意透视
export function brickField(ctx, mapFn, cols, rows, o = {}) {
  const { palette = ['#6f7779', '#7b7f78', '#666d70', '#807a6c', '#5d6668'], seed = 1, mortar = '#9a9484', gap = 0.07, speck = 0.5, grass = 0, grassPalette = ['#6b6a3a', '#8a7a3c', '#3f4a34'], skip = null, edgeLight = 0.35 } = o;
  const rnd = mulberry32(seed);
  ctx.save();
  ctx.fillStyle = mortar; ctx.beginPath();
  const c0 = mapFn(0, 0), c1 = mapFn(1, 0), c2 = mapFn(1, 1), c3 = mapFn(0, 1);
  ctx.moveTo(c0[0], c0[1]); ctx.lineTo(c1[0], c1[1]); ctx.lineTo(c2[0], c2[1]); ctx.lineTo(c3[0], c3[1]); ctx.closePath(); ctx.fill();
  const tufts = [];
  for (let r = 0; r < rows; r++) {
    const v0 = r / rows, v1 = (r + 1) / rows, off = (r % 2) * 0.5;
    for (let c = -1; c < cols; c++) {
      const u0 = Math.max(0, (c + off) / cols), u1 = Math.min(1, (c + 1 + off) / cols);
      if (u1 - u0 < 1e-4) continue;
      if (skip && skip((u0 + u1) / 2, (v0 + v1) / 2)) continue;
      const gu = gap / cols / 2, gv = gap / rows / 2;
      const a = mapFn(u0 + gu, v0 + gv), b = mapFn(u1 - gu, v0 + gv), d = mapFn(u1 - gu, v1 - gv), e = mapFn(u0 + gu, v1 - gv);
      const col = palette[Math.floor(rnd() * palette.length)];
      ctx.fillStyle = mixHex(col, rnd() < 0.5 ? '#3d4446' : '#a7a290', rnd() * 0.22);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(d[0], d[1]); ctx.lineTo(e[0], e[1]); ctx.closePath(); ctx.fill();
      // 受光上沿 / 背光下沿
      const w = Math.hypot(b[0] - a[0], b[1] - a[1]), h = Math.hypot(e[0] - a[0], e[1] - a[1]);
      if (edgeLight > 0 && w > 6) {
        ctx.globalAlpha = edgeLight; ctx.strokeStyle = '#d8d2c0'; ctx.lineWidth = Math.max(0.6, Math.min(2, h * 0.07));
        ctx.beginPath(); ctx.moveTo(a[0], a[1] + 1); ctx.lineTo(b[0], b[1] + 1); ctx.stroke();
        ctx.globalAlpha = edgeLight * 0.9; ctx.strokeStyle = '#2a2c2c'; ctx.beginPath(); ctx.moveTo(e[0], e[1] - 1); ctx.lineTo(d[0], d[1] - 1); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      if (speck > 0 && w > 8) {
        const n = Math.floor(2 + rnd() * 6 * speck);
        for (let i = 0; i < n; i++) {
          const uu = u0 + rnd() * (u1 - u0), vv = v0 + rnd() * (v1 - v0), p = mapFn(uu, vv);
          ctx.globalAlpha = 0.12 + rnd() * 0.25; ctx.fillStyle = rnd() < 0.6 ? '#2f3334' : '#c9c3b2';
          ctx.beginPath(); ctx.arc(p[0], p[1], 0.5 + rnd() * Math.max(0.8, w * 0.012), 0, 6.2832); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      if (grass > 0 && rnd() < grass) tufts.push(mapFn(u0, v0 + (v1 - v0) * 0.1));
    }
  }
  ctx.restore();
  for (const p of tufts) {
    const k = 3 + Math.floor(rnd() * 5);
    for (let i = 0; i < k; i++) {
      const a = -Math.PI / 2 + (rnd() - 0.5) * 1.4, L = 6 + rnd() * 20;
      inkLine(ctx, [[p[0], p[1]], [p[0] + Math.cos(a) * L * 0.5, p[1] + Math.sin(a) * L * 0.6], [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L]],
        { w: 1.2, color: grassPalette[Math.floor(rnd() * grassPalette.length)], alpha: 0.75, seed: seed + i * 3 + p[0] | 0, jitter: 0.3 });
    }
  }
}
// 瓦屋面：quad=[左上,右上,右下,左下]
export function tileRoof(ctx, quad, o = {}) {
  const { rows = 7, seed = 1, color = '#46505a', light = '#98a2a8', alpha = 0.92, ridgeW = 2 } = o;
  const [tl, tr, br, bl] = quad, rnd = mulberry32(seed);
  const path = (c) => { c.moveTo(tl[0], tl[1]); c.lineTo(tr[0], tr[1]); c.lineTo(br[0], br[1]); c.lineTo(bl[0], bl[1]); c.closePath(); };
  wash(ctx, path, { color, alpha, seed, mottle: 0.4 });
  const at = (u, v) => {
    const ax = tl[0] + (tr[0] - tl[0]) * u, ay = tl[1] + (tr[1] - tl[1]) * u;
    const bx = bl[0] + (br[0] - bl[0]) * u, by = bl[1] + (br[1] - bl[1]) * u;
    return [ax + (bx - ax) * v, ay + (by - ay) * v];
  };
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  const cols = Math.max(4, Math.round(Math.hypot(tr[0] - tl[0], tr[1] - tl[1]) / 9));
  for (let i = 0; i <= cols; i++) {
    const u = i / cols, a = at(u, 0), b = at(u, 1);
    ctx.strokeStyle = 'rgba(22,26,30,0.55)'; ctx.lineWidth = ridgeW; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = rgba(light, 0.35); ctx.lineWidth = ridgeW * 0.6; ctx.beginPath(); ctx.moveTo(a[0] + 1.5, a[1]); ctx.lineTo(b[0] + 1.5, b[1]); ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    const v = r / rows; ctx.strokeStyle = 'rgba(20,24,28,0.28)'; ctx.lineWidth = 1;
    ctx.beginPath(); const p = at(0, v), q = at(1, v); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
  }
  ctx.restore();
  // 檐口瓦当
  ctx.save();
  for (let i = 0; i <= cols; i += 1) { const p = at(i / cols, 1); ctx.fillStyle = rgba(light, 0.5); ctx.beginPath(); ctx.arc(p[0], p[1], ridgeW * 1.3, 0, 6.2832); ctx.fill(); ctx.strokeStyle = 'rgba(22,26,30,0.6)'; ctx.lineWidth = 0.8; ctx.stroke(); }
  ctx.restore();
  inkLine(ctx, [tl, tr], { w: 2.4, color: PIG.mo, alpha: 0.7, seed: seed + 1, taper: 0.2 });
}
// 衣褶 / 纹理短线
export function folds(ctx, list, o = {}) {
  const { w = 1.6, color = PIG.mo, alpha = 0.45, seed = 1 } = o;
  list.forEach((pts, i) => inkLine(ctx, pts, { w, color, alpha, seed: seed + i * 7, jitter: 0.8, press: 1 }));
}
// 简笔手：手背 / 手指并拢
export function hand(ctx, x, y, s, ang, o = {}) {
  const { skin = '#e3c3a0', shade = '#b98d68', fingers = 4, curl = 0.25, alpha = 1 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = alpha;
  ctx.fillStyle = skin; ctx.strokeStyle = shade; ctx.lineWidth = Math.max(0.8, s * 0.03);
  ctx.beginPath(); ctx.ellipse(0, 0, s * 0.42, s * 0.5, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  for (let i = 0; i < fingers; i++) {
    const fx = (i - (fingers - 1) / 2) * s * 0.21, len = s * (0.62 - Math.abs(i - 1.5) * 0.07) * (1 - curl * 0.5);
    ctx.fillStyle = skin; ctx.beginPath(); ctx.roundRect(fx - s * 0.09, -s * 0.42 - len, s * 0.18, len + s * 0.1, s * 0.09); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(s * 0.44, -s * 0.05, s * 0.13, s * 0.3, 0.5, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// 工笔勾边薄云
export function cloudBand(ctx, cx, cy, w, h, o = {}) {
  const { color = '#f6efdc', line = PIG.jin, alpha = 0.75, seed = 1, lineAlpha = 0.5, comp = 'source-over' } = o;
  const rnd = mulberry32(seed);
  for (let i = 0; i < 9; i++) {
    const x = cx + (rnd() - 0.5) * w, y = cy + (rnd() - 0.5) * h * 0.7;
    softBlob(ctx, x, y, w * (0.18 + rnd() * 0.22), h * (0.35 + rnd() * 0.4), color, alpha * (0.35 + rnd() * 0.4), 0, comp);
  }
  for (let i = 0; i < 5; i++) {
    const x = cx + (rnd() - 0.5) * w * 0.9, y = cy + (rnd() - 0.5) * h * 0.5, L = w * (0.12 + rnd() * 0.18);
    inkLine(ctx, [[x - L, y], [x - L * 0.4, y - h * 0.22], [x + L * 0.3, y - h * 0.1], [x + L, y + h * 0.05]], { w: 1.6, color: line, alpha: lineAlpha, seed: seed + i, jitter: 1.2, press: 1 });
  }
}
// 细雨
export function rain(ctx, W, H, o = {}) {
  const { count = 260, angle = 0.2, len = [30, 90], alpha = 0.22, color = '#eef2ee', seed = 3, width = 1 } = o;
  const rnd = mulberry32(seed); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = rnd() * W * 1.2 - W * 0.1, y = rnd() * H, L = len[0] + rnd() * (len[1] - len[0]);
    ctx.strokeStyle = rgba(color, alpha * (0.3 + rnd() * 0.7)); ctx.lineWidth = width * (0.5 + rnd() * 0.8);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.sin(angle) * L, y + Math.cos(angle) * L); ctx.stroke();
  }
  ctx.restore();
}

// 宋画级青绿重彩峰峦：多折锐脊 + 披麻皴/斧劈皴 + 石青石绿积染 + 描金受光 + 点苔古松 + 云海
export function gongbiMountain(ctx, ridge, o = {}) {
  const { base = 1100, seed = 1, alpha = 0.96, top = '#1b4a6e', mid = '#3a7a5c', ochre = '#b8834a', foot = '#e6dcc4',
    cun = 1, gold = 0.75, line = 0.8, pines = 0, moss = 0.6, mistBand = null, mistAlpha = 0.5, mistColor = '#f5f0e2', scale = 1, warm = 0.5 } = o;
  const P = resample(ridge, 5), rnd = mulberry32(seed * 13 + 1);
  const path = (c) => { c.moveTo(P[0][0], base); for (const p of P) c.lineTo(p[0], p[1]); c.lineTo(P[P.length - 1][0], base); c.closePath(); };
  let minY = 1e9; for (const p of P) minY = Math.min(minY, p[1]);
  const span = Math.max(40, base - minY);
  // 山体底色：石青 → 石绿 → 赭石淡金 → 山脚
  ctx.save(); ctx.globalAlpha = alpha;
  const g = ctx.createLinearGradient(0, minY, 0, base);
  g.addColorStop(0, top); g.addColorStop(0.3, mid); g.addColorStop(0.6, ochre); g.addColorStop(1, foot);
  ctx.fillStyle = g; ctx.beginPath(); path(ctx); ctx.fill(); ctx.restore();
  // 峰顶（局部最高点）
  const peaks = [];
  for (let i = 3; i < P.length - 3; i++) if (P[i][1] <= P[i - 1][1] && P[i][1] <= P[i + 1][1] && P[i][1] < P[i - 3][1] + 2 && P[i][1] < P[i + 3][1] + 2) peaks.push(P[i]);
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  for (const p of peaks) { // 宝石石青 / 祖母石绿积染
    const r = span * (0.42 + rnd() * 0.25);
    softBlob(ctx, p[0] - r * 0.12, p[1] + r * 0.18, r, r * 0.95, '#123a63', 0.5, 0);
    softBlob(ctx, p[0] + r * 0.22, p[1] + r * 0.55, r * 0.9, r * 0.8, '#2f8a66', 0.42, 0);
    softBlob(ctx, p[0] + r * 0.5, p[1] + r * 1.25, r * 1.1, r * 0.8, ochre, 0.3 * warm, 0);
  }
  // 披麻皴：顺山势而下的长披麻线
  const nCun = Math.floor((P.length * 3.2 + 40) * cun);
  for (let i = 0; i < nCun; i++) {
    const k = 2 + Math.floor(rnd() * (P.length - 4)), p = P[k], a = P[k - 2], b = P[k + 2];
    const slope = (b[1] - a[1]) / Math.abs(b[0] - a[0] || 1);
    const dir = slope > 0 ? 1 : -1, L = span * (0.16 + rnd() * 0.42), drop = L * (0.7 + rnd() * 0.5), off = (0.2 + rnd() * 0.75) * span;
    const x0 = p[0] + dir * rnd() * 10, y0 = p[1] + off * 0.25 + rnd() * span * 0.35;
    const x1 = x0 + dir * L * 0.42, y1 = y0 + drop * 0.5, x2 = x0 + dir * L * 0.72, y2 = y0 + drop;
    inkLine(ctx, [[x0, y0], [x1, y1], [x2, y2]], { w: (0.9 + rnd() * 1.5) * scale, color: rnd() < 0.7 ? '#12283c' : '#6d4a2a', alpha: 0.16 + rnd() * 0.3, seed: seed + i, jitter: 0.6, taper: 1, press: 1 });
  }
  // 斧劈皴：背光面短促侧锋
  for (const p of peaks) {
    const n = 10 + Math.floor(rnd() * 10);
    for (let i = 0; i < n; i++) {
      const x = p[0] + (0.05 + rnd() * 0.5) * span * 0.6, y = p[1] + (0.1 + rnd() * 0.75) * span * 0.8, L = span * (0.05 + rnd() * 0.09);
      inkLine(ctx, [[x, y], [x + L * 0.6, y + L * 0.9], [x + L * 0.9, y + L * 1.7]], { w: (2.2 + rnd() * 3.4) * scale, color: '#0f2234', alpha: 0.2 + rnd() * 0.22, seed: seed + i * 3 + 7, jitter: 0.3, taper: 1 });
    }
  }
  // 点苔
  if (moss > 0) {
    ctx.fillStyle = '#10241c';
    for (let i = 0; i < P.length * 2.2 * moss; i++) {
      const k = Math.floor(rnd() * P.length), p = P[k];
      ctx.globalAlpha = 0.25 + rnd() * 0.45;
      ctx.beginPath(); ctx.ellipse(p[0] + (rnd() - 0.5) * 14, p[1] + rnd() * span * 0.22, (0.8 + rnd() * 1.8) * scale, (0.6 + rnd() * 1.2) * scale, rnd() * 3, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // 山脊墨线 + 描金受光
  if (line > 0) inkLine(ctx, P, { w: 2.1 * scale, color: PIG.mo, alpha: line, seed: seed + 5, jitter: 0.7, taper: 0.25 });
  if (gold > 0) {
    for (let i = 1; i < P.length - 1; i++) {
      const a = P[i - 1], b = P[i + 1];
      if (b[1] >= a[1] - 0.2) continue; // 仅受光坡
      inkLine(ctx, [a, P[i], b], { w: 2.2 * scale, color: PIG.jin, alpha: gold * (0.5 + rnd() * 0.5), seed: seed + i, jitter: 0.2, taper: 0.4 });
    }
    inkLine(ctx, P.map(p => [p[0], p[1] - 1.4 * scale]), { w: 0.9 * scale, color: '#fff3c4', alpha: gold * 0.45, seed: seed + 9, jitter: 0.1, taper: 0.2 });
  }
  // 山坳古松
  for (let i = 0; i < pines; i++) {
    const k = 4 + Math.floor(rnd() * (P.length - 8)), p = P[k];
    const x = p[0] + (rnd() - 0.5) * 12, y = p[1] + 4 + rnd() * span * 0.1, h = (9 + rnd() * 9) * scale;
    inkLine(ctx, [[x, y], [x + (rnd() - 0.5) * 2, y - h * 0.6], [x + (rnd() - 0.5) * 3, y - h]], { w: 1.5 * scale, color: '#2a1e14', alpha: 0.9, seed: seed + i, jitter: 0.1, taper: 1 });
    for (let j = 0; j < 3; j++) {
      const ty = y - h * (0.45 + j * 0.24), w = h * (0.55 - j * 0.12);
      inkLine(ctx, [[x - w, ty + 1.5], [x, ty - 1.2], [x + w, ty + 1.5]], { w: 2.2 * scale, color: '#16301f', alpha: 0.85, seed: seed + i * 5 + j, jitter: 0.2, press: 1 });
    }
  }
  // 云海
  if (mistBand) mist(ctx, 4000, mistBand, { color: mistColor, alpha: mistAlpha, count: 26, seed: seed + 21, rxMin: 160 * scale, rxMax: 460 * scale, ryMin: 16 * scale, ryMax: 54 * scale, x0: P[0][0] - 200, x1: P[P.length - 1][0] + 200 });
}

