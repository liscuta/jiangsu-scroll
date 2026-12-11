// 江左补卷录 · 崇川濠河 —— 南通博物苑南馆与近代第一城江海晨光（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, cloudBand, tileRoof, brickField, foliage } from '../lib/gongbi.js';

const W = 1920, H = 1080, WY = 600;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const dot = (ctx, x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, r), 0, 6.2832); ctx.fill(); };

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, 470, [[0, '#8fb6c8'], [0.35, '#bfd6da'], [0.66, '#ecdcc0'], [0.88, '#f4c99c'], [1, '#f6d8ae']]);
  ctx.fillRect(0, 0, W, 470);
  softBlob(ctx, 1420, 430, 620, 250, '#ffe2b0', 0.62, 0, 'screen');
  softBlob(ctx, 1420, 440, 220, 90, '#fff4d6', 0.6, 0, 'screen');
  cloudBand(ctx, 360, 110, 700, 64, { color: '#fbeee0', line: '#e8c9a8', alpha: 0.6, seed: 3, lineAlpha: 0.3 });
  cloudBand(ctx, 1180, 84, 600, 54, { color: '#fbeee0', line: '#e8c9a8', alpha: 0.52, seed: 5, lineAlpha: 0.26 });
  cloudBand(ctx, 1650, 210, 420, 40, { color: '#fbe2cc', line: '#e8c0a0', alpha: 0.48, seed: 7, lineAlpha: 0.24 });
  cloudBand(ctx, 620, 250, 520, 38, { color: '#fbe6d2', line: '#e8c4a4', alpha: 0.42, seed: 9, lineAlpha: 0.2 });
}
function far(ctx) {
  ctx.fillStyle = lin(ctx, 0, 400, 0, 500, [[0, '#6f9aa2'], [1, '#b6c6b6']]);
  ctx.beginPath(); ctx.moveTo(0, 470);
  ctx.bezierCurveTo(120, 430, 230, 398, 330, 404); ctx.bezierCurveTo(430, 410, 500, 446, 620, 462);
  ctx.bezierCurveTo(760, 452, 900, 440, 1080, 458); ctx.bezierCurveTo(1300, 446, 1500, 436, 1700, 452);
  ctx.lineTo(1920, 458); ctx.lineTo(1920, 500); ctx.lineTo(0, 500); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(244,238,224,0.5)'; ctx.fillRect(0, 470, W, 40);
  ctx.fillStyle = '#a9bcae'; ctx.fillRect(0, 492, W, 80);
}
function willow(ctx, x, y, s, seed) {
  const rnd = mulberry32(seed);
  ctx.strokeStyle = '#4a3a2c'; ctx.lineCap = 'round'; ctx.lineWidth = s * 0.12;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x - s * 0.06, y - s * 0.5, x + s * 0.1, y - s * 0.8, x + s * 0.02, y - s * 1.1); ctx.stroke();
  for (let i = 0; i < 26; i++) {
    const a = rnd() * 6.2832, r = Math.pow(rnd(), 0.6), bx = x + Math.cos(a) * r * s * 0.6, by = y - s * 1.1 + Math.sin(a) * r * s * 0.34, len = s * (0.5 + rnd() * 0.75);
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(96,138,86,0.85)' : 'rgba(132,166,104,0.8)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.bezierCurveTo(bx + (rnd() - 0.5) * s * 0.3, by + len * 0.4, bx + (rnd() - 0.3) * s * 0.4, by + len * 0.7, bx + (rnd() - 0.4) * s * 0.35, by + len); ctx.stroke();
  }
  foliage(ctx, x, y - s * 1.1, s * 0.62, s * 0.34, { count: 160, palette: ['#5d8a58', '#7ba668', '#a2c27c'], size: [7, 14], seed: seed + 3, light: [-0.4, -0.8], vein: 0 });
}
function trees(ctx) {
  foliage(ctx, 300, 500, 150, 70, { count: 520, palette: ['#3f6d52', '#55875c', '#78a56a', '#9dbd7c'], size: [9, 18], seed: 11, light: [0.5, -0.7], vein: 0.2 });
  foliage(ctx, 1250, 505, 120, 62, { count: 420, palette: ['#3f6d52', '#55875c', '#78a56a', '#9dbd7c'], size: [9, 18], seed: 13, light: [0.5, -0.7], vein: 0.2 });
  foliage(ctx, 1640, 510, 110, 58, { count: 380, palette: ['#3f6d52', '#55875c', '#78a56a', '#9dbd7c'], size: [9, 18], seed: 15, light: [0.5, -0.7], vein: 0.2 });
  willow(ctx, 120, 566, 190, 21); willow(ctx, 455, 566, 170, 23); willow(ctx, 1352, 566, 170, 25); willow(ctx, 1840, 566, 180, 27);
}
function roofShape(ctx, cx, y, hw, hh, tip, col) {
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(cx - hw - tip, y - tip * 1.1);
  ctx.quadraticCurveTo(cx - hw * 0.8, y - hh * 0.18, cx - hw * 0.58, y - hh); ctx.lineTo(cx + hw * 0.58, y - hh);
  ctx.quadraticCurveTo(cx + hw * 0.8, y - hh * 0.18, cx + hw + tip, y - tip * 1.1);
  ctx.quadraticCurveTo(cx + hw * 0.86, y + 2, cx + hw * 0.7, y); ctx.lineTo(cx - hw * 0.7, y);
  ctx.quadraticCurveTo(cx - hw * 0.86, y + 2, cx - hw - tip, y - tip * 1.1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(18,24,28,0.4)'; ctx.lineWidth = 1;
  for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(cx + i * hw * 0.07, y - hh); ctx.lineTo(cx + i * hw * 0.115, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(214,222,224,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - hw * 0.58, y - hh); ctx.lineTo(cx + hw * 0.58, y - hh); ctx.stroke();
}
function pavilion(ctx, cx, by) {
  ctx.fillStyle = '#c9c4b6'; ctx.fillRect(cx - 100, by - 12, 200, 12);
  ctx.fillStyle = '#e9e4d6'; ctx.fillRect(cx - 86, by - 26, 172, 14);
  ctx.fillStyle = '#8a3a2a';
  for (const dx of [-70, -24, 24, 70]) ctx.fillRect(cx + dx - 5, by - 108, 10, 82);
  ctx.fillStyle = '#d9d2c0'; ctx.fillRect(cx - 76, by - 112, 152, 8);
  roofShape(ctx, cx, by - 108, 104, 34, 22, '#34414a');
  ctx.fillStyle = '#e9e4d6'; ctx.fillRect(cx - 50, by - 156, 100, 16);
  ctx.fillStyle = '#8a3a2a'; for (const dx of [-40, -14, 14, 40]) ctx.fillRect(cx + dx - 4, by - 156, 8, 16);
  roofShape(ctx, cx, by - 154, 76, 40, 20, '#2f3b44');
  ctx.fillStyle = '#2f3b44'; ctx.fillRect(cx - 2, by - 214, 4, 22); dot(ctx, cx, by - 216, 5, '#c9a24a');
}
function oldTown(ctx) {
  const hs = [[1630, 480, 150, 86], [1760, 462, 190, 104], [1420, 506, 130, 60]];
  for (const h of hs) {
    const x = h[0], y = h[1], w = h[2], hh = h[3];
    ctx.fillStyle = lin(ctx, x, y, x + w, y + hh, [[0, '#f6f1e4'], [1, '#d8d4c6']]); ctx.fillRect(x, y, w, hh);
    poly(ctx, [[x - 16, y + 5], [x + 12, y - 30], [x + w - 12, y - 30], [x + w + 16, y + 5]]);
    ctx.fillStyle = lin(ctx, 0, y - 30, 0, y + 5, [[0, '#56626a'], [1, '#2f383f']]); ctx.fill();
    ctx.fillStyle = '#262e34'; ctx.fillRect(x + 8, y - 35, w - 16, 6);
    ctx.fillStyle = '#4a3f36'; for (let i = 0; i < Math.floor(w / 60); i++) ctx.fillRect(x + 20 + i * 60, y + 24, 22, 30);
  }
}
function museum(ctx) {
  const x0 = 540, x1 = 1160, base = 566;
  // 台基
  ctx.fillStyle = lin(ctx, 0, base - 16, 0, base, [[0, '#d6d2c6'], [1, '#a9a69c']]); ctx.fillRect(x0 - 34, base - 16, x1 - x0 + 68, 16);
  // 清水红砖
  brickField(ctx, (u, v) => [x0 + u * (x1 - x0), 380 + v * (base - 16 - 380)], 62, 38, { palette: ['#a8483a', '#b4564a', '#9a3f34', '#bb6250', '#8f3a30'], mortar: '#d9c8b2', seed: 4, gap: 0.09, speck: 0.4 });
  ctx.fillStyle = 'rgba(40,16,12,0.12)'; ctx.fillRect(x0, 380, x1 - x0, base - 396);
  // 白色石膏线脚
  ctx.fillStyle = '#f2eee2';
  ctx.fillRect(x0 - 6, 462, x1 - x0 + 12, 9); ctx.fillRect(x0 - 6, 370, x1 - x0 + 12, 11); ctx.fillRect(x0 - 8, base - 22, x1 - x0 + 16, 6);
  for (const x of [x0, x1 - 7]) ctx.fillRect(x - 3, 380, 12, base - 402);
  const n = 7, bw = (x1 - x0 - 20) / n;
  for (let i = 0; i < n; i++) {
    const cx = x0 + 10 + bw * (i + 0.5);
    // 底层券廊
    const g = lin(ctx, cx, 478, cx, base - 16, [[0, '#ffdf9e'], [0.5, '#e9a85a'], [1, '#7a4428']]);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - 28, base - 16); ctx.lineTo(cx - 28, 506); ctx.arc(cx, 506, Math.max(0.5, 28), Math.PI, 0); ctx.lineTo(cx + 28, base - 16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#f4f0e4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 28, base - 16); ctx.lineTo(cx - 28, 506); ctx.arc(cx, 506, Math.max(0.5, 28), Math.PI, 0); ctx.lineTo(cx + 28, base - 16); ctx.stroke();
    ctx.strokeStyle = 'rgba(90,40,24,0.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, 478); ctx.lineTo(cx, base - 16); ctx.stroke();
    if (i < n - 1) { ctx.fillStyle = '#f2eee2'; ctx.fillRect(cx + bw / 2 - 4, 474, 8, base - 490); }
    // 二层拱窗
    ctx.fillStyle = '#3a2a22'; ctx.beginPath(); ctx.moveTo(cx - 17, 458); ctx.lineTo(cx - 17, 414); ctx.arc(cx, 414, Math.max(0.5, 17), Math.PI, 0); ctx.lineTo(cx + 17, 458); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,206,140,0.85)'; ctx.fillRect(cx - 12, 420, 24, 34);
    ctx.strokeStyle = '#f4f0e4'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - 17, 458); ctx.lineTo(cx - 17, 414); ctx.arc(cx, 414, Math.max(0.5, 17), Math.PI, 0); ctx.lineTo(cx + 17, 458); ctx.stroke();
    ctx.strokeStyle = '#6a4a30'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cx, 398); ctx.lineTo(cx, 458); ctx.moveTo(cx - 13, 432); ctx.lineTo(cx + 13, 432); ctx.stroke();
  }
  // 木阳台
  ctx.fillStyle = '#7a5230'; ctx.fillRect(x0 + 10 + bw * 2, 440, bw * 3, 6);
  ctx.fillStyle = '#5e3d22';
  for (let i = 0; i <= 24; i++) ctx.fillRect(x0 + 10 + bw * 2 + i * (bw * 3 / 24) - 1.5, 444, 3, 18);
  ctx.fillRect(x0 + 10 + bw * 2, 460, bw * 3, 4);
  ctx.fillStyle = '#8a6038'; for (const t of [0, 0.5, 1]) ctx.fillRect(x0 + 10 + bw * 2 + t * bw * 3 - 4, 384, 8, 60);
  ctx.fillStyle = '#6a4426'; ctx.fillRect(x0 + 10 + bw * 2 - 10, 378, bw * 3 + 20, 6);
  // 黛青歇山顶
  tileRoof(ctx, [[x0 - 46, 372], [x1 + 46, 372], [x1 - 30, 306], [x0 + 30, 306]], { rows: 8, seed: 5, color: '#3a4750', light: '#9aa6ac', alpha: 0.96, ridgeW: 3 });
  poly(ctx, [[x0 + 30, 306], [x1 - 30, 306], [x1 - 86, 268], [x0 + 86, 268]]);
  ctx.fillStyle = lin(ctx, 0, 268, 0, 306, [[0, '#46535c'], [1, '#333f47']]); ctx.fill();
  ctx.strokeStyle = 'rgba(18,24,28,0.4)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 40; i++) { const u = i / 40; ctx.beginPath(); ctx.moveTo(x0 + 86 + (x1 - x0 - 172) * u, 268); ctx.lineTo(x0 + 30 + (x1 - x0 - 60) * u, 306); ctx.stroke(); }
  ctx.fillStyle = '#28323a'; ctx.fillRect(x0 + 80, 262, x1 - x0 - 160, 8);
  ctx.fillStyle = '#28323a'; ctx.fillRect(x0 + 76, 258, 10, 14); ctx.fillRect(x1 - 86, 258, 10, 14);
  ctx.strokeStyle = '#e8e3d4'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 - 46, 373); ctx.lineTo(x1 + 46, 373); ctx.stroke();
  // 中央山花
  poly(ctx, [[x0 + 220, 372], [x1 - 220, 372], [850, 286]]); ctx.fillStyle = '#f2eee2'; ctx.fill();
  poly(ctx, [[x0 + 236, 368], [x1 - 236, 368], [850, 296]]); ctx.fillStyle = '#b4564a'; ctx.fill();
  dot(ctx, 850, 344, 12, '#f2eee2'); dot(ctx, 850, 344, 6, '#3a4750');
  ctx.strokeStyle = '#3a4750'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 + 210, 374); ctx.lineTo(850, 282); ctx.lineTo(x1 - 210, 374); ctx.stroke();
}
function bank(ctx) {
  ctx.fillStyle = lin(ctx, 0, 566, 0, WY, [[0, '#c9c6ba'], [0.5, '#a9a89e'], [1, '#8c8d86']]);
  ctx.fillRect(0, 566, W, 34);
  ctx.strokeStyle = 'rgba(70,72,68,0.35)'; ctx.lineWidth = 1;
  for (let i = 0; i < 64; i++) { ctx.beginPath(); ctx.moveTo(i * 31, 568); ctx.lineTo(i * 31, 598); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,250,0.35)'; ctx.fillRect(0, 566, W, 3);
  ctx.fillStyle = '#e4e0d2'; ctx.fillRect(0, 560, W, 6);
  for (let i = 0; i < 48; i++) { ctx.fillStyle = '#d9d5c6'; ctx.fillRect(i * 40 + 6, 548, 6, 14); }
  ctx.fillStyle = '#d9d5c6'; ctx.fillRect(0, 546, W, 3);
}
function water(ctx, S, k) { // 倒影：getImageData / putImageData 按 k = ctx.canvas.width / 1920 校准
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const img = ctx.getImageData(0, 0, cw, ch), d = img.data, src = S.getContext('2d').getImageData(0, 0, cw, ch).data;
  const y0 = Math.floor(WY * k) + 1;
  for (let py = y0; py < ch; py++) {
    const y = py / k, dep = y - WY, amp = 1.2 + dep * 0.02, wt = Math.min(1, dep / 400);
    const br = 214 + (38 - 214) * wt, bg = 220 + (68 - 220) * wt, bb = 212 + (82 - 212) * wt;
    for (let px = 0; px < cw; px++) {
      const x = px / k, ph = Math.sin(x * 0.011) * 3.1 + Math.cos(y * 0.05 + x * 0.004) * 3.1;
      const dx = amp * (Math.sin(y * 0.47 + ph) * 0.62 + Math.sin(y * 1.21 + x * 0.045) * 0.38);
      let ys = WY - (y - WY) + amp * 0.3 * Math.sin(x * 0.06 + y * 0.31);
      ys = ys < 0 ? 0 : ys > WY - 1 ? WY - 1 : ys;
      const band = Math.pow(0.5 + 0.5 * Math.sin(y * 0.5 + ph * 1.7 + Math.sin(x * 0.03) * 2), 1.5) * 0.45;
      let r = 0, g = 0, b = 0;
      for (let t = -1; t <= 1; t++) {
        let xx = (x + dx + t * amp * 0.55) * k; xx = xx < 0 ? 0 : xx > cw - 1 ? cw - 1 : xx;
        const q = ((ys * k | 0) * cw + (xx | 0)) * 4; r += src[q]; g += src[q + 1]; b += src[q + 2];
      }
      const m = 0.54 + 0.2 * band, wq = 0.64 - 0.14 * band, p = (py * cw + px) * 4;
      d[p] = br * wq + r * m / 3; d[p + 1] = bg * wq + g * m / 3; d[p + 2] = bb * wq + b * m / 3; d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}
function balustrade(ctx) {
  softBlob(ctx, 480, 990, 620, 60, '#0c161c', 0.5, 0);
  ctx.fillStyle = lin(ctx, 0, 968, 0, H, [[0, '#99a2a4'], [1, '#525b60']]);
  ctx.fillRect(0, 968, 960, H - 968);
  ctx.fillStyle = 'rgba(255,255,250,0.3)'; ctx.fillRect(0, 968, 960, 4);
  const xs = [36, 262, 488, 714, 940];
  ctx.fillStyle = lin(ctx, 0, 884, 0, 968, [[0, '#b3bbbc'], [1, '#7f898d']]);
  ctx.fillRect(0, 884, 950, 22);
  ctx.fillStyle = 'rgba(255,255,250,0.4)'; ctx.fillRect(0, 884, 950, 3);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i] + 22, b = xs[i + 1] - 22;
    ctx.fillStyle = lin(ctx, 0, 906, 0, 968, [[0, '#8d979a'], [1, '#6b7579']]); ctx.fillRect(a, 906, b - a, 62);
    ctx.fillStyle = 'rgba(40,48,52,0.45)'; ctx.fillRect(a + 16, 918, b - a - 32, 38);
    ctx.strokeStyle = 'rgba(214,220,220,0.6)'; ctx.lineWidth = 2; ctx.strokeRect(a + 16, 918, b - a - 32, 38);
    for (let k = 0; k < 4; k++) dot(ctx, a + 40 + k * (b - a - 80) / 3, 937, 6, 'rgba(214,220,220,0.55)');
  }
  for (const x of xs) {
    ctx.fillStyle = lin(ctx, x - 22, 0, x + 22, 0, [[0, '#8c9699'], [0.4, '#c3caca'], [1, '#6c767a']]);
    ctx.fillRect(x - 22, 856, 44, 112);
    ctx.fillStyle = '#aab2b4'; ctx.fillRect(x - 28, 848, 56, 10);
    ctx.fillStyle = '#b9c0c1'; ctx.beginPath(); ctx.ellipse(x, 836, 20, 14, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#8c9699'; ctx.fillRect(x - 8, 812, 16, 14);
    ctx.fillStyle = 'rgba(40,48,52,0.35)'; ctx.fillRect(x + 12, 858, 10, 108);
  }
}
function steps(ctx) {
  softBlob(ctx, 1620, 1040, 420, 70, '#0c161c', 0.45, 0);
  for (let i = 0; i < 6; i++) {
    const y = 846 + i * 40, xl = 1370 - i * 34;
    ctx.fillStyle = lin(ctx, 0, y, 0, y + 24, [[0, '#b9c0c0'], [1, '#959e9f']]); ctx.fillRect(xl, y, W - xl, 24);
    ctx.fillStyle = lin(ctx, 0, y + 24, 0, y + 40, [[0, '#5f696d'], [1, '#49535a']]); ctx.fillRect(xl, y + 24, W - xl, 16);
    ctx.fillStyle = 'rgba(255,255,250,0.35)'; ctx.fillRect(xl, y, W - xl, 3);
  }
  ctx.fillStyle = lin(ctx, 1300, 0, 1400, 0, [[0, '#6c767a'], [1, '#a3abac']]);
  poly(ctx, [[1290, 1080], [1392, 836], [1420, 836], [1330, 1080]]); ctx.fill();
}
function osmanthus(ctx) {
  ctx.lineCap = 'round';
  const branches = [[[-10, 40], [180, 96], [360, 150], [560, 250]], [[180, 96], [260, 70], [380, 60], [470, 84]], [[360, 150], [420, 210], [470, 290], [500, 350]], [[120, 80], [150, 150], [160, 230], [140, 300]]];
  branches.forEach((b, i) => {
    for (let k = 0; k < b.length - 1; k++) { ctx.strokeStyle = '#3d3024'; ctx.lineWidth = Math.max(1.5, 9 - i * 1.5 - k * 2); ctx.beginPath(); ctx.moveTo(b[k][0], b[k][1]); ctx.lineTo(b[k + 1][0], b[k + 1][1]); ctx.stroke(); }
  });
  const rnd = mulberry32(31);
  for (const b of branches) for (let k = 1; k < b.length; k++) for (let j = 0; j < 7; j++) {
    const p = b[k], x = p[0] + (rnd() - 0.5) * 60, y = p[1] + (rnd() - 0.5) * 50, a = rnd() * 6.2832, s = 22 + rnd() * 16;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.fillStyle = rnd() < 0.5 ? '#35583f' : '#4a7350';
    ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.36, 0, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(190,214,170,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.stroke();
    ctx.restore();
    for (let q = 0; q < 7; q++) dot(ctx, x + (rnd() - 0.5) * 22, y + (rnd() - 0.5) * 22, 1.8 + rnd() * 1.8, rnd() < 0.6 ? '#f0c24a' : '#fbe08a');
  }
}

export default {
  async draw(ctx) {
    const k = ctx.canvas.width / W;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k);
    const s = S.getContext('2d'); s.scale(k, k);
    sky(s); far(s); oldTown(s); pavilion(s, 1500, 566); museum(s); trees(s); bank(s);
    ctx.drawImage(S, 0, 0, W, H);
    water(ctx, S, k);
    const rnd = mulberry32(77);
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 150; i++) {
      const t = Math.pow(rnd(), 0.8), y = WY + 8 + t * (H - WY - 14), x = rnd() * W, len = (10 + rnd() * 46) * (0.5 + t * 1.4), a = 0.05 + rnd() * 0.12;
      ctx.strokeStyle = rnd() < 0.7 ? 'rgba(250,250,242,' + a + ')' : 'rgba(30,70,84,' + (a * 0.8) + ')';
      ctx.lineWidth = 0.5 + t * 0.7; ctx.beginPath(); ctx.moveTo(x - len, y); ctx.quadraticCurveTo(x, y - 0.6 - t, x + len, y); ctx.stroke();
    }
    ctx.restore();
    softBlob(ctx, W, 602, 500, 40, '#f2efe2', 0.35, 0);
    steps(ctx); balustrade(ctx); osmanthus(ctx);
    softBlob(ctx, 1420, 430, 760, 300, '#fff0cc', 0.14, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 15, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.44, color: '#0d262c' });
  }
};
