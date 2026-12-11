// 熟绢 / 古宣底纹（超清版：全分辨率绘制，严禁 1/4 缩放拉伸，底子干净细腻绝不糊）
import { mulberry32, makeNoise, fbm } from './noise.js';

export function hexToRgb(h) {
  const s = h.replace('#', '');
  const v = s.length === 3 ? s.split('').map(c => c + c).join('') : s;
  const n = parseInt(v, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function rgba(h, a) { const c = hexToRgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; }
export function mixHex(a, b, t) {
  const p = hexToRgb(a), q = hexToRgb(b);
  const m = (i) => Math.round(p[i] + (q[i] - p[i]) * t);
  return `rgb(${m(0)},${m(1)},${m(2)})`;
}
export function noiseCanvas(W, H, fn) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), im = x.createImageData(W, H), d = im.data;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const p = fn(i, j), k = (j * W + i) * 4;
    d[k] = p[0]; d[k + 1] = p[1]; d[k + 2] = p[2]; d[k + 3] = p[3] === undefined ? 255 : p[3];
  }
  x.putImageData(im, 0, 0); return c;
}
// 512×512 高清微颗粒 tile（极轻柔）
export function grainTile(seed = 7, size = 512, center = 128, amp = 1) {
  const rnd = mulberry32(seed), c = document.createElement('canvas');
  c.width = c.height = size; const x = c.getContext('2d'), im = x.createImageData(size, size), d = im.data;
  const n = makeNoise(seed + 11);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const k = (j * size + i) * 4;
    const g = (rnd() - 0.5) * 70 + (n.v(i * 0.6, j * 0.6) - 0.5) * 30;
    const v = Math.max(0, Math.min(255, center + g * amp));
    d[k] = d[k + 1] = d[k + 2] = v; d[k + 3] = 255;
  }
  x.putImageData(im, 0, 0); return c;
}
// 高频清透颗粒（soft-light，强度 0.08–0.12，绝不蒙雾）
export function grainOverlay(ctx, W, H, o = {}) {
  const { seed = 5, strength = 0.1 } = o;
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = Math.min(0.14, strength);
  ctx.fillStyle = ctx.createPattern(grainTile(seed, 512, 128, 0.7), 'repeat'); ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
// 超清熟绢底：全分辨率渐变 + 淡水晕 + 1px 丝绢经纬 + 细纤维 + 轻暗角
export function paper(ctx, W, H, o = {}) {
  const { seed = 1, base = '#f4ecda', dark = '#e8dcc2', fibers = 1100, vignette = 0.12, grain = 0.1, silk = true, stain = 0.3, weave = 4 } = o;
  const rnd = mulberry32(seed);
  ctx.save();
  const g0 = ctx.createLinearGradient(0, 0, W * 0.3, H);
  g0.addColorStop(0, base); g0.addColorStop(1, dark);
  ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H); ctx.restore();
  // 极淡水晕（无硬圈）
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 14; i++) {
    const x = rnd() * W, y = rnd() * H, r = 140 + rnd() * 340, a = (0.01 + rnd() * 0.018) * stain * 3;
    const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
    g.addColorStop(0, `rgba(206,182,140,${a})`); g.addColorStop(1, 'rgba(206,182,140,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * (0.5 + rnd() * 0.5), rnd() * 3.14, 0, 6.2832); ctx.fill();
  }
  ctx.restore();
  // 细纤维（1px 级，锐利）
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < fibers; i++) {
    const x = rnd() * W, y = rnd() * H, len = 6 + rnd() * rnd() * 80, ang = rnd() * Math.PI;
    const light = rnd() < 0.45;
    ctx.strokeStyle = light ? `rgba(255,252,242,${0.05 + rnd() * 0.1})` : `rgba(140,112,76,${0.02 + rnd() * 0.045})`;
    ctx.lineWidth = 0.4 + rnd() * 0.5;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(ang) * len * 0.5 + (rnd() - 0.5) * len * 0.35, y + Math.sin(ang) * len * 0.5 + (rnd() - 0.5) * len * 0.35,
      x + Math.cos(ang) * len, y + Math.sin(ang) * len); ctx.stroke();
  }
  ctx.restore();
  // 熟绢精织经纬：极细 1px 丝光（暗纹）
  if (silk) {
    ctx.save(); ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(118,98,62,0.055)';
    for (let y = 0.5; y < H; y += weave) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,252,240,0.06)';
    for (let x = 0.5; x < W; x += weave) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    ctx.restore();
  }
  // 四角轻暗晕
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  const vg = ctx.createRadialGradient(W / 2, H * 0.46, Math.min(W, H) * 0.36, W / 2, H * 0.5, Math.hypot(W, H) * 0.68);
  const k = Math.round(vignette * 100);
  vg.addColorStop(0, 'rgba(255,255,255,1)'); vg.addColorStop(0.62, 'rgba(251,246,235,1)');
  vg.addColorStop(1, `rgba(${238 - k},${227 - k},${204 - k},1)`);
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore();
  grainOverlay(ctx, W, H, { seed: seed + 3, strength: grain });
}
// 底部沉稳过渡（适配正文浮层）
export function bottomShade(ctx, W, H, o = {}) {
  const { start = 0.6, strength = 0.42, color = '#2a241d' } = o;
  const g = ctx.createLinearGradient(0, H * start, 0, H);
  g.addColorStop(0, rgba(color, 0)); g.addColorStop(0.55, rgba(color, strength * 0.45)); g.addColorStop(1, rgba(color, strength));
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = g; ctx.fillRect(0, H * start, W, H * (1 - start)); ctx.restore();
}
