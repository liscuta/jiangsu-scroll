// 江左补卷录 · 梁溪紫泥 —— 清名桥古运河夜色与锡剧茶楼（压轴夜景）空镜见人：无人物、无文字、无印章
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, leaf, gongbiMountain, tileRoof, brickField } from '../lib/gongbi.js';

const W = 1920, H = 1080, WY = 700, CX = 860, R = 152;
const LIGHTS = [];
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, pts, fill) => { poly(ctx, pts); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const line = (ctx, a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
function lattice(ctx, q, nu, nv, col, w) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
  for (let i = 1; i < nu; i++) { const u = i / nu, a = [q[0][0] + (q[1][0] - q[0][0]) * u, q[0][1] + (q[1][1] - q[0][1]) * u], b = [q[3][0] + (q[2][0] - q[3][0]) * u, q[3][1] + (q[2][1] - q[3][1]) * u]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  for (let j = 1; j < nv; j++) { const v = j / nv, a = [q[0][0] + (q[3][0] - q[0][0]) * v, q[0][1] + (q[3][1] - q[0][1]) * v], b = [q[1][0] + (q[2][0] - q[1][0]) * v, q[1][1] + (q[2][1] - q[1][1]) * v]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.stroke();
}
function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, 500, [[0, '#0c1c2a'], [0.45, '#16303e'], [0.8, '#1e3f4c'], [1, '#2a4c55']]); ctx.fillRect(0, 0, W, WY + 6);
  mist(ctx, W, [120, 420], { color: '#35606c', alpha: 0.18, count: 24, seed: 5, rxMin: 180, rxMax: 520, ryMin: 16, ryMax: 46 });
  softBlob(ctx, 470, 150, 380, 260, '#9fc4cc', 0.22, 0, 'screen');
  ctx.fillStyle = '#f1ecd9'; ctx.beginPath(); ctx.arc(470, 150, 34, 0, 6.2832); ctx.fill();
  softBlob(ctx, 470, 150, 90, 90, '#f6f2e2', 0.3, 0, 'screen');
  const rnd = mulberry32(31);
  for (let i = 0; i < 60; i++) { const x = rnd() * W, y = rnd() * 300; ctx.fillStyle = 'rgba(240,246,244,' + (0.2 + rnd() * 0.5) + ')'; ctx.beginPath(); ctx.arc(x, y, 0.6 + rnd() * 1.1, 0, 6.2832); ctx.fill(); }
  const ridge = [[-30, 340], [110, 310], [250, 286], [380, 308], [520, 276], [640, 258], [760, 282], [880, 264], [1010, 250], [1130, 272], [1250, 258], [1390, 240], [1530, 266], [1670, 254], [1810, 276], [1950, 264]];
  gongbiMountain(ctx, ridge, { base: 460, seed: 6, alpha: 0.9, top: '#123040', mid: '#1a4250', ochre: '#23505a', foot: '#2f5a62', cun: 0.7, gold: 0, line: 0.4, moss: 0.2, warm: 0.1 });
}
function lantern(ctx, x, y, r) {
  softBlob(ctx, x, y, r * 4.4, r * 4.4, '#ff7a3c', 0.22, 0, 'screen');
  ctx.strokeStyle = '#2a120a'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x, y - r * 1.5); ctx.lineTo(x, y - r * 1.05); ctx.stroke();
  ctx.fillStyle = lin(ctx, x - r, 0, x + r, 0, [[0, '#ff8a4c'], [0.5, '#e2392a'], [1, '#8c1c14']]); ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.08, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#e0b04e'; ctx.fillRect(x - r * 0.5, y - r * 1.2, r, r * 0.24); ctx.fillRect(x - r * 0.5, y + r * 0.98, r, r * 0.24);
  ctx.strokeStyle = 'rgba(255,220,150,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x, y, r * 0.5, r * 1.05, 0, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = '#e0b04e'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x, y + r * 1.22); ctx.lineTo(x, y + r * 2); ctx.stroke();
  LIGHTS.push({ x, y, s: r * 2.2 });
}
function win(ctx, x, y, w, h) {
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#ffd890'], [0.6, '#f0a648'], [1, '#b96822']]); ctx.fillRect(x, y, w, h);
  lattice(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], 3, 4, '#4a1e10', 1.8);
  ctx.strokeStyle = '#3a160c'; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
  softBlob(ctx, x + w / 2, y + h / 2, w * 1.3, h * 1.2, '#ffb050', 0.2, 0, 'screen');
  LIGHTS.push({ x: x + w / 2, y: y + h / 2, s: w });
}
function house(ctx, xa, xb, yRoof, yEave, seed) {
  ctx.fillStyle = lin(ctx, 0, yRoof, 0, WY, [[0, '#d6dad2'], [0.5, '#b2bebc'], [1, '#849496']]); ctx.fillRect(xa, yRoof, xb - xa, WY - yRoof);
  ctx.fillStyle = 'rgba(30,46,52,0.3)'; ctx.fillRect(xa, yRoof, xb - xa, 8);
  const uw = 72, n = Math.max(1, Math.floor((xb - xa - 24) / uw));
  for (let i = 0; i < n; i++) win(ctx, xa + 16 + i * uw, yRoof + 24, uw - 24, yEave - yRoof - 44);
  tileRoof(ctx, [[xa - 10, yEave - 26], [xb + 10, yEave - 26], [xb + 18, yEave + 4], [xa - 18, yEave + 4]], { rows: 5, seed, color: '#223843', light: '#9cbac6', alpha: 1 });
  for (let i = 0; i < n; i++) win(ctx, xa + 16 + i * uw, yEave + 34, uw - 24, WY - yEave - 76);
  tileRoof(ctx, [[xa - 14, yRoof - 42], [xb + 14, yRoof - 42], [xb + 26, yRoof + 6], [xa - 26, yRoof + 6]], { rows: 6, seed: seed + 3, color: '#1c2f3a', light: '#9cbac6', alpha: 1 });
  ctx.fillStyle = '#0f1b21'; ctx.fillRect(xa - 18, yRoof - 48, xb - xa + 36, 8);
  for (let i = 0; i < n; i++) lantern(ctx, xa + 16 + i * uw + (uw - 24) / 2, yEave + 20, 15);
  // 驳岸
  brickField(ctx, (u, v) => [xa + u * (xb - xa), WY - 22 + v * 22], Math.round((xb - xa) / 36), 2, { palette: ['#4c5a5e', '#566468', '#434f54', '#5d6a6a'], seed: seed + 7, mortar: '#2a3539', gap: 0.08, speck: 0.4, edgeLight: 0.4 });
}
// ---------- 清名桥式单孔高拱青石古桥 ----------
function bridge(ctx) {
  const x0 = 520, x1 = 1200;
  const deckY = (x) => 462 + 178 * Math.pow((x - CX) / 340, 2);
  const stair = (x) => Math.round(deckY(x) / 7) * 7;
  const path = (c) => { c.moveTo(x0, WY); for (let x = x0; x <= x1; x += 7) c.lineTo(x, stair(x)); c.lineTo(x1, WY); c.closePath(); };
  ctx.fillStyle = lin(ctx, 0, 460, 0, WY, [[0, '#93a1a0'], [0.5, '#68787c'], [1, '#3b4a50']]); ctx.beginPath(); path(ctx); ctx.fill();
  brickField(ctx, (u, v) => { const x = x0 + (x1 - x0) * u, top = deckY(x); return [x, top + (WY - top) * v]; }, 34, 9,
    { palette: ['#66767a', '#718083', '#5a6a70', '#7b8886'], seed: 9, mortar: '#2c383c', gap: 0.05, speck: 0.5, edgeLight: 0.38, skip: (u, v) => { const x = x0 + (x1 - x0) * u, top = deckY(x); return Math.hypot(x - CX, top + (WY - top) * v - WY) < R + 26; } });
  ctx.fillStyle = lin(ctx, 0, WY - R, 0, WY, [[0, '#143040'], [1, '#244652']]); ctx.beginPath(); ctx.arc(CX, WY, R, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, CX - R, 0, CX + R, 0, [[0, 'rgba(8,18,24,0.55)'], [0.3, 'rgba(8,18,24,0)'], [0.7, 'rgba(8,18,24,0)'], [1, 'rgba(8,18,24,0.4)']]); ctx.beginPath(); ctx.arc(CX, WY, R, Math.PI, 0); ctx.closePath(); ctx.fill();
  for (let i = 0; i <= 28; i++) { const a = Math.PI + (i / 28) * Math.PI; ctx.strokeStyle = 'rgba(20,30,34,0.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(CX + Math.cos(a) * R, WY + Math.sin(a) * R); ctx.lineTo(CX + Math.cos(a) * (R + 24), WY + Math.sin(a) * (R + 24)); ctx.stroke(); }
  ctx.strokeStyle = '#a8b8b6'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(CX, WY, R + 24, Math.PI, 0); ctx.stroke();
  ctx.strokeStyle = '#16242a'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(CX, WY, R, Math.PI, 0); ctx.stroke();
  ctx.strokeStyle = '#2c3c40'; ctx.lineWidth = 2.2; ctx.beginPath();
  for (let x = x0 + 10; x <= x1 - 10; x += 36) { ctx.moveTo(x, stair(x)); ctx.lineTo(x, stair(x) - 22); }
  ctx.stroke();
  inkLine(ctx, Array.from({ length: 68 }, (_, i) => [x0 + i * 10, stair(x0 + i * 10) - 22]), { w: 2.2, color: '#2c3c40', alpha: 0.85, seed: 4, jitter: 0.3, taper: 0.1 });
  inkLine(ctx, Array.from({ length: 68 }, (_, i) => [x0 + i * 10, stair(x0 + i * 10)]), { w: 2, color: 'rgba(190,214,220,0.55)', alpha: 1, seed: 5, jitter: 0.2, taper: 0.1 });
  lantern(ctx, CX - 190, 520, 13); lantern(ctx, CX + 190, 520, 13);
}
function willow(ctx, x, by, h, seed) {
  const rnd = mulberry32(seed);
  inkLine(ctx, [[x, by], [x + 10, by - h * 0.4], [x - 8, by - h * 0.7], [x + 6, by - h * 0.95]], { w: 16, color: '#17211e', alpha: 1, seed, taper: 0.55, jitter: 0.6 });
  for (let i = 0; i < 44; i++) {
    const sx = x + (rnd() - 0.5) * h * 1.1, sy = by - h * (0.5 + rnd() * 0.44), L = h * (0.3 + rnd() * 0.5), sw = (rnd() - 0.5) * 46;
    inkLine(ctx, [[sx, sy], [sx + sw * 0.4, sy + L * 0.5], [sx + sw, sy + L]], { w: 1.5, color: rnd() < 0.5 ? '#2c4a3a' : '#3f6248', alpha: 0.88, seed: seed + i, taper: 0.8 });
    for (let k = 1; k < 11; k++) { const t = k / 11, px = sx + sw * t * t, py = sy + L * t; leaf(ctx, px, py, 7 + rnd() * 6, (rnd() - 0.5) * 1.1 + (k % 2 ? 1.15 : -1.15), rnd() < 0.3 ? '#7a9a62' : (rnd() < 0.5 ? '#3f6a4a' : '#4f7d54'), { type: 'bamboo', vein: 0, shade: 0, alpha: 0.92 }); }
  }
}
// ---------- 水面：倒影（1.5× 像素校准，拱桥与倒影合成圆月） ----------
function water(ctx, S, k) {
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const img = ctx.getImageData(0, 0, cw, ch), d = img.data, src = S.getContext('2d').getImageData(0, 0, cw, ch).data;
  const y0 = Math.floor(WY * k) + 1;
  for (let py = y0; py < ch; py++) {
    const y = py / k, dep = y - WY, amp = 1.5 + dep * 0.032, wt = Math.min(1, dep / 380);
    const br = 16 - 8 * wt, bg = 38 - 17 * wt, bb = 50 - 20 * wt;
    for (let px = 0; px < cw; px++) {
      const x = px / k, ph = Math.sin(x * 0.011) * 3.1 + Math.cos(y * 0.05 + x * 0.004) * 3.1;
      const dx = amp * (Math.sin(y * 0.47 + ph) * 0.62 + Math.sin(y * 1.21 + x * 0.045) * 0.38);
      let ys = (WY - (y - WY) * 0.96) + amp * 0.3 * Math.sin(x * 0.06 + y * 0.31);
      ys = ys < 0 ? 0 : ys > WY - 1 ? WY - 1 : ys;
      const band = Math.pow(0.5 + 0.5 * Math.sin(y * 0.62 + ph * 1.7 + Math.sin(x * 0.03) * 2), 1.5);
      let r = 0, g = 0, b = 0, mx = 0;
      for (let t = -1; t <= 1; t++) {
        let xx = (x + dx + t * amp * 0.55) * k; xx = xx < 0 ? 0 : xx > cw - 1 ? cw - 1 : xx;
        const q = ((ys * k | 0) * cw + (xx | 0)) * 4, R = src[q], G = src[q + 1], B = src[q + 2], l = R * 0.3 + G * 0.59 + B * 0.11;
        r += R; g += G; b += B; if (l > mx) mx = l;
      }
      const boost = mx > 110 ? 1 + Math.min(0.6, (mx - 110) / 220) : 1;
      const m = (0.3 + 0.6 * band) * boost, wq = 0.68 - 0.28 * band, p = (py * cw + px) * 4;
      d[p] = br * wq + r * m / 3; d[p + 1] = bg * wq + g * m / 3; d[p + 2] = bb * wq + b * m / 3; d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const rnd = mulberry32(99);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const L of LIGHTS) {
    const yr = WY + (WY - L.y) / 0.96, n = Math.round(14 + L.s * 0.9), sp = 60 + L.s * 5;
    for (let i = 0; i < n; i++) {
      const yy = yr + (rnd() - 0.4) * sp + rnd() * 70, xx = L.x + (rnd() - 0.5) * (L.s * 3.4 + 18) + (rnd() - 0.5) * 34;
      if (yy < WY + 2 || yy > H) continue;
      const len = (3 + rnd() * rnd() * 26) * (0.6 + (yy - WY) / 380), a = (0.16 + rnd() * 0.5) * Math.max(0, 1 - Math.abs(yy - yr) / (sp * 1.5));
      ctx.strokeStyle = 'rgba(255,206,130,' + a + ')'; ctx.lineWidth = 0.8 + rnd() * 1.7 * (0.6 + (yy - WY) / 480);
      ctx.beginPath(); ctx.moveTo(xx - len, yy); ctx.lineTo(xx + len, yy); ctx.stroke();
    }
  }
  for (let i = 0; i < 900; i++) {
    const t = Math.pow(rnd(), 0.7), yy = WY + 6 + t * (H - WY - 8), xx = rnd() * W, len = (4 + rnd() * 26) * (0.5 + t * 1.6);
    ctx.strokeStyle = rnd() < 0.38 ? 'rgba(255,214,150,' + (0.05 + rnd() * 0.13) + ')' : 'rgba(150,205,214,' + (0.04 + rnd() * 0.1) + ')';
    ctx.lineWidth = 0.6 + t * 1.5; ctx.beginPath(); ctx.moveTo(xx - len, yy); ctx.lineTo(xx + len, yy); ctx.stroke();
  }
  ctx.restore();
}
// ---------- 前景画眼：临河曲馆敞窗一角 · 二胡 · 紫砂壶 · 丝绢暖灯 ----------
function erhu(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.1);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(4,8,10,0.55)';
  ctx.beginPath(); ctx.ellipse(s * 0.2, s * 0.1, s * 0.9, s * 0.26, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  const tube = (c) => { c.moveTo(-s * 0.52, -s * 0.4); c.lineTo(s * 0.52, -s * 0.4); c.quadraticCurveTo(s * 0.66, 0, s * 0.52, s * 0.4); c.lineTo(-s * 0.52, s * 0.4); c.quadraticCurveTo(-s * 0.66, 0, -s * 0.52, -s * 0.4); c.closePath(); };
  ctx.fillStyle = lin(ctx, -s * 0.6, -s * 0.4, s * 0.6, s * 0.4, [[0, '#9a4526'], [0.5, '#632513'], [1, '#2e110a']]); ctx.beginPath(); tube(ctx); ctx.fill();
  ctx.strokeStyle = 'rgba(12,5,3,0.85)'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = lin(ctx, s * 0.3, 0, s * 0.7, 0, [[0, '#e6d3a8'], [1, '#a88a5c']]); ctx.beginPath(); ctx.ellipse(s * 0.5, 0, s * 0.13, s * 0.36, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.ellipse(s * 0.5, 0, s * 0.13, s * 0.36, 0, 0, 6.2832); ctx.clip();
  ctx.strokeStyle = 'rgba(90,64,34,0.6)'; ctx.lineWidth = 0.8;
  for (let i = -8; i < 8; i++) { ctx.beginPath(); ctx.moveTo(s * 0.3, i * s * 0.1); ctx.lineTo(s * 0.7, i * s * 0.1 + s * 0.3); ctx.moveTo(s * 0.7, i * s * 0.1); ctx.lineTo(s * 0.3, i * s * 0.1 + s * 0.3); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = lin(ctx, -s * 0.08, 0, s * 0.08, 0, [[0, '#a44e2a'], [0.5, '#6b2a1a'], [1, '#2e110a']]);
  ctx.beginPath(); ctx.roundRect(-s * 0.08, -s * 4.4, s * 0.16, s * 4.5, s * 0.06); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#632513'; ctx.beginPath(); ctx.moveTo(-s * 0.08, -s * 4.4); ctx.quadraticCurveTo(-s * 0.1, -s * 4.9, s * 0.3, -s * 5.0); ctx.quadraticCurveTo(s * 0.05, -s * 4.75, s * 0.08, -s * 4.4); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const [py, dir] of [[-s * 4.1, -1], [-s * 3.72, 1]]) {
    ctx.fillStyle = lin(ctx, 0, py - s * 0.06, 0, py + s * 0.06, [[0, '#ecdcb8'], [1, '#9a8258']]);
    ctx.beginPath(); ctx.roundRect(dir > 0 ? 0 : -s * 0.8, py - s * 0.06, s * 0.8, s * 0.12, s * 0.05); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#c9962e'; ctx.fillRect(-s * 0.12, -s * 3.2, s * 0.24, s * 0.08);
  ctx.strokeStyle = 'rgba(252,246,230,0.9)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-s * 0.03, -s * 4.1); ctx.lineTo(s * 0.1, -s * 0.36); ctx.moveTo(s * 0.04, -s * 3.72); ctx.lineTo(s * 0.2, -s * 0.36); ctx.stroke();
  ctx.strokeStyle = '#d2ab62'; ctx.lineWidth = s * 0.06; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-s * 2.2, -s * 1.5); ctx.quadraticCurveTo(-s * 0.6, -s * 0.7, s * 1.5, -s * 0.05); ctx.stroke();
  ctx.strokeStyle = 'rgba(250,242,224,0.85)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-s * 2.1, -s * 1.3); ctx.quadraticCurveTo(-s * 0.5, -s * 0.45, s * 1.45, s * 0.12); ctx.stroke();
  ctx.restore();
}
function miniPot(ctx, x, y, s) {
  const cy = y - s * 0.66;
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(4,8,10,0.5)';
  ctx.beginPath(); ctx.ellipse(x + s * 0.12, y + s * 0.05, s * 1.1, s * 0.2, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.strokeStyle = '#5a2216'; ctx.lineWidth = s * 0.14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + s * 0.86, cy - s * 0.2); ctx.bezierCurveTo(x + s * 1.56, cy - s * 0.36, x + s * 1.5, cy + s * 0.42, x + s * 0.82, cy + s * 0.3); ctx.stroke();
  ctx.fillStyle = lin(ctx, 0, cy - s * 0.4, 0, cy + s * 0.1, [[0, '#8a3e28'], [1, '#4a1c12']]);
  ctx.beginPath(); ctx.moveTo(x - s * 0.82, cy - s * 0.1); ctx.quadraticCurveTo(x - s * 1.16, cy - s * 0.26, x - s * 1.4, cy - s * 0.56); ctx.lineTo(x - s * 1.28, cy - s * 0.64); ctx.quadraticCurveTo(x - s * 1.02, cy - s * 0.4, x - s * 0.74, cy - s * 0.34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(12,5,3,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = lin(ctx, x - s, cy - s * 0.7, x + s, cy + s * 0.7, [[0, '#b04a2c'], [0.45, '#7a2c1c'], [1, '#3c140c']]);
  ctx.beginPath(); ctx.ellipse(x, cy, s, s * 0.68, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  softBlob(ctx, x - s * 0.42, cy - s * 0.3, s * 0.28, s * 0.2, '#ffc890', 0.55, -0.3);
  ctx.fillStyle = '#8a3420'; ctx.beginPath(); ctx.ellipse(x, cy - s * 0.6, s * 0.5, s * 0.11, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7a2c1c'; ctx.beginPath(); ctx.arc(x, cy - s * 0.76, s * 0.11, 0, 6.2832); ctx.fill(); ctx.stroke();
}
function celadonCup(ctx, x, y, s) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(4,8,10,0.45)';
  ctx.beginPath(); ctx.ellipse(x + s * 0.12, y + s * 0.06, s * 0.9, s * 0.22, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  const body = (c) => { c.moveTo(x - s * 0.78, y - s * 0.7); c.bezierCurveTo(x - s * 0.74, y - s * 0.1, x - s * 0.4, y, x, y); c.bezierCurveTo(x + s * 0.4, y, x + s * 0.74, y - s * 0.1, x + s * 0.78, y - s * 0.7); c.closePath(); };
  ctx.fillStyle = lin(ctx, x - s * 0.8, 0, x + s * 0.8, 0, [[0, '#cfe2d6'], [0.6, '#9cbcae'], [1, '#5f8076']]); ctx.beginPath(); body(ctx); ctx.fill();
  ctx.strokeStyle = 'rgba(12,24,22,0.7)'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.fillStyle = '#dfece2'; ctx.beginPath(); ctx.ellipse(x, y - s * 0.7, s * 0.78, s * 0.2, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#c79a52'; ctx.beginPath(); ctx.ellipse(x, y - s * 0.67, s * 0.64, s * 0.14, 0, 0, 6.2832); ctx.fill();
}
function lamp(ctx, x, y, s) {
  softBlob(ctx, x, y - s * 1.2, s * 3.6, s * 3.6, '#ffb050', 0.3, 0, 'screen');
  ctx.fillStyle = '#4a1a0e'; ctx.fillRect(x - s * 0.42, y - s * 0.16, s * 0.84, s * 0.16);
  ctx.fillStyle = lin(ctx, x - s * 0.6, 0, x + s * 0.6, 0, [[0, '#fff0c4'], [0.5, '#ffd68a'], [1, '#e8963c']]);
  ctx.beginPath(); ctx.moveTo(x - s * 0.5, y - s * 0.16); ctx.lineTo(x - s * 0.62, y - s * 1.9); ctx.lineTo(x + s * 0.62, y - s * 1.9); ctx.lineTo(x + s * 0.5, y - s * 0.16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5e2314'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(120,50,20,0.6)'; ctx.lineWidth = 1.2;
  for (const t of [-0.3, 0, 0.3]) { ctx.beginPath(); ctx.moveTo(x + s * 0.5 * t, y - s * 0.16); ctx.lineTo(x + s * 0.62 * t, y - s * 1.9); ctx.stroke(); }
  ctx.fillStyle = '#4a1a0e'; ctx.fillRect(x - s * 0.7, y - s * 2.0, s * 1.4, s * 0.12);
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, y - s * 2.0); ctx.lineTo(x, y - s * 2.3); ctx.stroke();
}
function foreground(ctx) {
  // 柱与额枋
  ctx.fillStyle = lin(ctx, 1296, 0, 1340, 0, [[0, '#8a3a22'], [0.35, '#632513'], [1, '#260d07']]); ctx.fillRect(1296, 250, 44, 830);
  ctx.fillStyle = 'rgba(255,196,128,0.5)'; ctx.fillRect(1296, 250, 4, 830);
  ctx.fillStyle = lin(ctx, 0, 250, 0, 300, [[0, '#742c1b'], [1, '#3d160d']]); ctx.fillRect(1296, 250, 624, 50);
  ctx.fillStyle = '#e0b04e'; ctx.fillRect(1340, 254, 580, 2.4); ctx.fillRect(1340, 296, 580, 2.4);
  ctx.strokeStyle = '#e0b04e'; ctx.lineWidth = 2.4; ctx.beginPath();
  for (let x = 1344; x < 1910; x += 34) { ctx.moveTo(x, 344); ctx.quadraticCurveTo(x + 9, 310, x + 17, 322); ctx.quadraticCurveTo(x + 25, 310, x + 34, 344); }
  ctx.stroke();
  ctx.fillStyle = 'rgba(30,12,6,0.55)'; ctx.fillRect(1340, 300, 580, 50);
  line(ctx, [1340, 352], [1920, 352], '#e0b04e', 2.4);
  // 茶几
  const A = [1392, 806], B = [1896, 790], C = [1920, 836], D = [1412, 856];
  quad(ctx, [A, B, C, D], lin(ctx, 0, 790, 0, 856, [[0, '#9a4526'], [0.6, '#6e2a18'], [1, '#4a1a0e']]));
  ctx.fillStyle = 'rgba(255,208,142,0.45)'; ctx.fillRect(A[0], A[1], B[0] - A[0], 3);
  ctx.fillStyle = lin(ctx, 0, 836, 0, 880, [[0, '#5e2314'], [1, '#2e110a']]); poly(ctx, [[D[0] - 6, D[1] - 4], [C[0], C[1] - 4], [C[0], C[1] + 26], [D[0] - 6, D[1] + 26]]); ctx.fill();
  ctx.strokeStyle = '#d9a64b'; ctx.lineWidth = 1.6; ctx.beginPath();
  for (let x = D[0] + 10; x < C[0] - 30; x += 36) { ctx.moveTo(x, D[1] + 18); ctx.quadraticCurveTo(x + 11, D[1] + 2, x + 22, D[1] + 16); }
  ctx.stroke();
  for (const x of [D[0] + 4, C[0] - 26]) { ctx.fillStyle = lin(ctx, x, 0, x + 22, 0, [[0, '#7a321c'], [1, '#260d07']]); ctx.fillRect(x, D[1] + 22, 22, 240); ctx.fillStyle = 'rgba(255,196,128,0.35)'; ctx.fillRect(x, D[1] + 22, 3, 240); }
  // 案上清供：二胡 · 紫砂壶 · 青瓷杯 · 丝绢灯
  erhu(ctx, 1462, 826, 58);
  miniPot(ctx, 1640, 824, 50); celadonCup(ctx, 1752, 830, 30);
  lamp(ctx, 1856, 818, 52);
  softBlob(ctx, 1640, 720, 420, 220, '#ffc070', 0.16, 0, 'screen');
  // 凭栏
  ctx.fillStyle = lin(ctx, 0, 944, 0, 972, [[0, '#8a3a22'], [1, '#3d160d']]); ctx.fillRect(1340, 944, 580, 26);
  ctx.fillStyle = 'rgba(255,196,128,0.45)'; ctx.fillRect(1340, 944, 580, 3);
  ctx.fillStyle = '#2e110a'; ctx.fillRect(1340, 970, 580, 110);
  ctx.strokeStyle = '#6b2a1a'; ctx.lineWidth = 8; ctx.beginPath();
  for (let x = 1364; x < 1920; x += 56) { ctx.moveTo(x, 972); ctx.lineTo(x, 1080); }
  ctx.stroke();
  ctx.fillStyle = lin(ctx, 0, 1020, 0, 1044, [[0, '#5e2314'], [1, '#2e110a']]); ctx.fillRect(1340, 1020, 580, 22);
}

export default {
  async draw(ctx) {
    const k = ctx.canvas.width / W;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k);
    const s = S.getContext('2d'); s.scale(k, k);
    sky(s);
    house(s, -30, 252, 396, 520, 11); house(s, 252, 536, 430, 540, 17);
    house(s, 1184, 1480, 420, 530, 23); house(s, 1480, 1950, 386, 508, 29);
    bridge(s);
    willow(s, 150, WY, 430, 21);
    ctx.drawImage(S, 0, 0, W, H);
    water(ctx, S, k);
    foreground(ctx);
    grainOverlay(ctx, W, H, { seed: 12, strength: 0.14 });
    bottomShade(ctx, W, H, { start: 0.78, strength: 0.26, color: '#0a1418' });
  }
};
