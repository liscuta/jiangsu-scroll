// 江左补卷录 · 龙城篦影 —— 大运河常州段与青果巷（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, foliage, gongbiMountain, brickField, leaf } from '../lib/gongbi.js';

const W = 1920, H = 1080, WY = 664, QY = 636;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rect = (ctx, x, y, w, h, f) => { ctx.fillStyle = f; ctx.fillRect(x, y, w, h); };

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, WY, [[0, '#efe5cf'], [0.5, '#e4e5d6'], [1, '#cbdad4']]); ctx.fillRect(0, 0, W, WY + 6);
  softBlob(ctx, 1100, 260, 620, 300, '#fff3d6', 0.6, 0, 'screen');
  gongbiMountain(ctx, [[-20, 566], [200, 528], [420, 552], [660, 506], [900, 546], [1140, 516], [1400, 552], [1660, 520], [1940, 550]],
    { base: WY, seed: 4, alpha: 0.4, top: '#7fa3ac', mid: '#a8c0bc', ochre: '#cfd6c8', foot: '#dfe4da', cun: 0.3, gold: 0, line: 0.2, moss: 0, warm: 0.1 });
  mist(ctx, W, [520, 620], { color: '#f2efe4', alpha: 0.5, count: 18, seed: 3, rxMin: 220, rxMax: 520, ryMin: 14, ryMax: 36 });
}
// 天宁宝塔：十三层八角密檐 + 金色塔刹
function pagoda(ctx, cx, base, hgt) {
  const tiers = 13, bw = 62;
  softBlob(ctx, cx, base - hgt * 0.5, 210, hgt * 0.62, '#fff0cc', 0.38, 0, 'screen');
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers, y1 = base - hgt * (0.06 + t * 0.86), y0 = base - hgt * (0.06 + ((i + 1) / tiers) * 0.86), hw = bw * (1 - t * 0.62);
    rect(ctx, cx - hw, y0, hw * 2, y1 - y0, lin(ctx, cx - hw, 0, cx + hw, 0, [[0, '#63838a'], [0.5, '#48686f'], [1, '#2f4852']]));
    ctx.fillStyle = 'rgba(20,32,38,0.55)';
    for (const dx of [-0.5, 0, 0.5]) ctx.fillRect(cx + dx * hw - hw * 0.08, y0 + (y1 - y0) * 0.25, hw * 0.16, (y1 - y0) * 0.6);
    const ew = hw * 1.62;
    poly(ctx, [[cx - ew, y0 + 4], [cx - ew * 0.92, y0 - 3], [cx + ew * 0.92, y0 - 3], [cx + ew, y0 + 4]]);
    ctx.fillStyle = lin(ctx, 0, y0 - 5, 0, y0 + 5, [[0, '#22353c'], [1, '#3d5560']]); ctx.fill();
    ctx.strokeStyle = '#1c2c32'; ctx.lineWidth = 1.6; ctx.beginPath();
    ctx.moveTo(cx - ew, y0 + 4); ctx.quadraticCurveTo(cx - ew * 1.08, y0 - 2, cx - ew * 1.17, y0 - 6);
    ctx.moveTo(cx + ew, y0 + 4); ctx.quadraticCurveTo(cx + ew * 1.08, y0 - 2, cx + ew * 1.17, y0 - 6); ctx.stroke();
    rect(ctx, cx - ew * 0.9, y0 + 4, ew * 1.8, 1.5, 'rgba(214,170,86,0.6)');
  }
  const topY = base - hgt * 0.92;
  poly(ctx, [[cx - 14, topY + 6], [cx + 14, topY + 6], [cx + 7, topY - 14], [cx - 7, topY - 14]]); ctx.fillStyle = '#2a3d44'; ctx.fill();
  ctx.fillStyle = '#c9962e'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(cx, topY - 18 - i * 9, 5.5 - i * 0.8, 0, 6.2832); ctx.fill(); }
  ctx.strokeStyle = '#b8862a'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(cx, topY - 18); ctx.lineTo(cx, topY - 78); ctx.stroke();
  ctx.fillStyle = '#e8c36a'; ctx.beginPath(); ctx.arc(cx, topY - 80, 4, 0, 6.2832); ctx.fill();
  softBlob(ctx, cx, topY - 50, 26, 42, '#ffe9a8', 0.6, 0, 'screen');
}
function farTrees(ctx) {
  const pal = ['#1d3a2c', '#2c5640', '#44765a', '#6f9672'];
  for (const [x, y, rx, ry, s] of [[770, 606, 90, 44, 1], [900, 614, 80, 38, 2], [1010, 610, 70, 36, 3], [1180, 606, 86, 42, 4], [1290, 614, 90, 38, 5], [1420, 604, 80, 42, 6]])
    foliage(ctx, x, y, rx, ry, { count: 90, palette: pal, size: [8, 15], seed: 20 + s, vein: 0.15 });
}
function distantLane(ctx) {
  const rnd = mulberry32(31);
  for (let i = 0; i < 6; i++) { const x = 886 + i * 62, w = 56, y = 620 + rnd() * 8; rect(ctx, x, y, w, 46, '#efeadd'); rect(ctx, x - 3, y - 10, w + 6, 12, '#3d4c52'); }
  mist(ctx, W, [630, 668], { color: '#f1eee2', alpha: 0.55, count: 12, seed: 12, x0: 860, x1: 1300, rxMin: 90, rxMax: 220, ryMin: 8, ryMax: 20 });
}
function house(ctx, x, w, wt, rh, seed, lamp) {
  const rnd = mulberry32(seed), base = QY;
  rect(ctx, x, wt, w, base - wt, lin(ctx, 0, wt, 0, base, [[0, '#f7f3e7'], [0.55, '#ebe5d4'], [1, '#cdc6b4']]));
  ctx.strokeStyle = 'rgba(96,116,112,0.2)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 26; i++) { const px = x + 8 + rnd() * (w - 16), py = wt + 8 + rnd() * 30; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (rnd() - 0.5) * 3, py + 30 + rnd() * 90); ctx.stroke(); }
  rect(ctx, x, wt, w, 12, 'rgba(40,50,54,0.28)');
  const tl = [x - 8, wt - rh], tr = [x + w + 8, wt - rh], br = [x + w + 18, wt + 8], bl = [x - 18, wt + 8];
  poly(ctx, [tl, tr, br, bl]); ctx.fillStyle = lin(ctx, 0, wt - rh, 0, wt + 8, [[0, '#2b3b42'], [1, '#48585e']]); ctx.fill();
  ctx.save(); poly(ctx, [tl, tr, br, bl]); ctx.clip(); ctx.lineWidth = 1.2;
  const n = Math.round(w / 8) + 4;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    ctx.strokeStyle = 'rgba(16,22,26,0.55)'; ctx.beginPath(); ctx.moveTo(tl[0] + (tr[0] - tl[0]) * u, tl[1]); ctx.lineTo(bl[0] + (br[0] - bl[0]) * u, bl[1]); ctx.stroke();
    ctx.strokeStyle = 'rgba(170,184,188,0.3)'; ctx.beginPath(); ctx.moveTo(tl[0] + (tr[0] - tl[0]) * u + 2, tl[1]); ctx.lineTo(bl[0] + (br[0] - bl[0]) * u + 2, bl[1]); ctx.stroke();
  }
  ctx.restore();
  rect(ctx, x - 18, wt + 6, w + 36, 4, '#1c282d');
  const nW = w > 220 ? 2 : 1;
  for (let i = 0; i < nW; i++) {
    const ww = 58, wh = 70, wx = x + w * (i + 0.5) / nW - ww / 2 + (rnd() - 0.5) * 20, wy = wt + 46 + rnd() * 14, lit = lamp && i === 0;
    rect(ctx, wx - 4, wy - 4, ww + 8, wh + 8, '#3a2116');
    rect(ctx, wx, wy, ww, wh, lit ? lin(ctx, 0, wy, 0, wy + wh, [[0, '#f6cf7a'], [1, '#d9903c']]) : '#2a1810');
    ctx.strokeStyle = lit ? 'rgba(70,36,18,0.9)' : 'rgba(120,80,50,0.6)'; ctx.lineWidth = 1.4;
    for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(wx + ww * k / 4, wy); ctx.lineTo(wx + ww * k / 4, wy + wh); ctx.stroke(); }
    for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(wx, wy + wh * k / 3); ctx.lineTo(wx + ww, wy + wh * k / 3); ctx.stroke(); }
    if (lit) softBlob(ctx, wx + ww / 2, wy + wh / 2, 74, 62, '#ffd98a', 0.36, 0, 'screen');
  }
  rect(ctx, x, base - 22, w, 22, lin(ctx, 0, base - 22, 0, base, [[0, '#8c948e'], [1, '#6c7672']]));
}
function matou(ctx, x, w, top, base, dir) { // 马头墙
  for (let i = 0; i < 3; i++) {
    const sw = w / 3, x0 = dir > 0 ? x + i * sw : x + w - (i + 1) * sw, sy = top + (2 - i) * 28;
    rect(ctx, x0, sy, sw, base - sy, lin(ctx, 0, sy, 0, base, [[0, '#f5f1e4'], [1, '#d2cbb9']]));
    rect(ctx, x0, sy, sw, 5, 'rgba(40,50,54,0.22)');
    rect(ctx, x0 - 6, sy - 8, sw + 12, 9, '#26343a');
    const ex = dir > 0 ? x0 + sw : x0;
    poly(ctx, [[ex - dir * 10, sy - 8], [ex + dir * 8, sy - 8], [ex + dir * 18, sy - 18]]); ctx.fillStyle = '#26343a'; ctx.fill();
    ctx.strokeStyle = 'rgba(20,28,32,0.5)'; ctx.lineWidth = 1.2; ctx.strokeRect(x0 + 0.5, sy + 0.5, sw, base - sy);
  }
}
function bamboo(ctx, x, y, h, seed) {
  const rnd = mulberry32(seed), pal = ['#2f5a3e', '#44765a', '#6f9672'];
  for (let s = 0; s < 4; s++) {
    const bx = x + (s - 1.5) * 14 + rnd() * 8, lean = (rnd() - 0.3) * 40, hh = h * (0.7 + rnd() * 0.4);
    inkLine(ctx, [[bx, y], [bx + lean * 0.4, y - hh * 0.5], [bx + lean, y - hh]], { w: 3, color: '#3f5f46', alpha: 0.95, seed: seed + s, jitter: 0.2, taper: 0.6 });
    for (let i = 0; i < 9; i++) { const t = 0.35 + rnd() * 0.65; leaf(ctx, bx + lean * t + (rnd() - 0.5) * 26, y - hh * t, 20 + rnd() * 14, (rnd() - 0.5) * 2.4 + (rnd() < 0.5 ? 1.4 : -1.4), pal[Math.floor(rnd() * 3)], { type: 'bamboo', vein: 0.2, shade: 0.12 }); }
  }
}
function leftBank(ctx) {
  house(ctx, -30, 250, 430, 46, 11, true);
  house(ctx, 220, 230, 396, 40, 12, false);
  house(ctx, 450, 260, 372, 48, 13, true);
  house(ctx, 710, 200, 420, 38, 14, false);
  matou(ctx, 196, 66, 316, QY, 1); matou(ctx, 436, 66, 300, QY, 1); matou(ctx, 690, 60, 330, QY, -1); matou(ctx, 884, 54, 352, QY, 1);
  bamboo(ctx, 120, 392, 150, 5); bamboo(ctx, 560, 340, 140, 6); bamboo(ctx, 820, 380, 120, 7);
  foliage(ctx, 330, 372, 46, 24, { count: 46, palette: ['#6b1f1a', '#a83a26', '#d0603a', '#ee9a5c'], size: [6, 11], seed: 41, vein: 0.2 });
  const rnd = mulberry32(23); // 蜡梅
  inkLine(ctx, [[646, 372], [660, 330], [690, 300], [700, 262]], { w: 3, color: '#3a2a1c', alpha: 0.9, seed: 3, taper: 0.8 });
  inkLine(ctx, [[660, 330], [640, 300], [628, 276]], { w: 2, color: '#3a2a1c', alpha: 0.9, seed: 4, taper: 0.8 });
  for (let i = 0; i < 26; i++) { const x = 628 + rnd() * 76 + (rnd() - 0.5) * 16, y = 268 + rnd() * 60; ctx.fillStyle = rnd() < 0.6 ? '#e8c84a' : '#f2dc86'; ctx.beginPath(); ctx.arc(x, y, 2.6 + rnd() * 1.8, 0, 6.2832); ctx.fill(); }
  brickField(ctx, (u, v) => [-20 + u * 940, QY + v * (WY - QY)], 44, 4, { seed: 7, palette: ['#8b938c', '#7c857f', '#98a098', '#6f7873'], mortar: '#5a6360', gap: 0.12, speck: 0.4, edgeLight: 0.3 });
  for (let i = 0; i < 3; i++) { const y = QY + 2 + i * 9, x = 372 + i * 5, w = 120 - i * 10; rect(ctx, x, y, w, 9, i % 2 ? '#b3b9b0' : '#c6ccc2'); ctx.strokeStyle = 'rgba(30,40,44,0.4)'; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w, 9); }
  rect(ctx, -20, QY - 5, 940, 6, '#b8beb4');
}
function rightBank(ctx) {
  brickField(ctx, (u, v) => [1240 + u * 700, 612 + v * 52], 36, 5, { seed: 9, palette: ['#8b938c', '#7c857f', '#98a098', '#6f7873'], mortar: '#5a6360', gap: 0.12, speck: 0.4, edgeLight: 0.3 });
  rect(ctx, 1236, 604, 700, 9, '#b8beb4');
  inkLine(ctx, [[1880, 606], [1878, 580], [1882, 556]], { w: 5, color: '#2a1e14', alpha: 0.9, seed: 2, taper: 0.6 });
  foliage(ctx, 1880, 556, 84, 50, { count: 110, palette: ['#1d3a2c', '#2c5640', '#44765a', '#6f9672'], size: [8, 15], seed: 33, vein: 0.15 });
}
function bridge(ctx) { // 文亨桥意象：单孔石拱桥一翼
  const x0 = 1250, x1 = 1760, cx = 1505, top = 528;
  const deck = (x) => top + 88 * Math.pow((x - cx) / 255, 2);
  const arch = (c) => { c.moveTo(cx + 126, WY); c.ellipse(cx, WY, 126, 112, 0, 0, Math.PI, true); c.closePath(); };
  ctx.fillStyle = lin(ctx, 0, WY - 112, 0, WY, [[0, '#e2eae4'], [1, '#bfd2cc']]); ctx.beginPath(); arch(ctx); ctx.fill();
  const body = (c) => { c.moveTo(x0, WY); for (let x = x0; x <= x1; x += 8) c.lineTo(x, deck(x)); c.lineTo(x1, WY); c.closePath(); };
  ctx.fillStyle = lin(ctx, 0, top, 0, WY, [[0, '#aeb5ac'], [0.5, '#7f8a84'], [1, '#55625e']]); ctx.beginPath(); body(ctx); arch(ctx); ctx.fill('evenodd');
  ctx.save(); ctx.beginPath(); body(ctx); arch(ctx); ctx.clip('evenodd');
  ctx.strokeStyle = 'rgba(30,40,44,0.35)'; ctx.lineWidth = 1;
  for (let r = 0; r < 12; r++) { const y = top + 8 + r * 12; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }
  for (let r = 0; r < 12; r++) for (let x = x0 + (r % 2) * 14; x < x1; x += 28) { const y = top + 8 + r * 12; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 12); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = '#26363a'; ctx.lineWidth = 2; ctx.beginPath(); arch(ctx); ctx.stroke();
  ctx.strokeStyle = 'rgba(230,238,232,0.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, WY, 136, 122, 0, 0, Math.PI, true); ctx.stroke();
  inkLine(ctx, Array.from({ length: 64 }, (_, i) => [x0 + i * 8, deck(x0 + i * 8)]), { w: 2.4, color: '#1c2c30', alpha: 0.75, seed: 3, jitter: 0.4, taper: 0.1 });
  ctx.strokeStyle = '#2c3c40'; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = x0 + 8; x <= x1 - 8; x += 30) { ctx.moveTo(x, deck(x)); ctx.lineTo(x, deck(x) - 16); }
  ctx.stroke();
  inkLine(ctx, Array.from({ length: 64 }, (_, i) => [x0 + i * 8, deck(x0 + i * 8) - 16]), { w: 1.8, color: '#2c3c40', alpha: 0.8, seed: 4, jitter: 0.3, taper: 0.1 });
}
function boat(ctx, x, y, s, flip) { // 空载木质驳船，船舷搭竹篙
  ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1);
  softBlob(ctx, 0, s * 0.2, s * 1.25, s * 0.16, '#0e2228', 0.45, 0);
  ctx.beginPath(); ctx.moveTo(-s, -s * 0.1); ctx.quadraticCurveTo(0, s * 0.1, s * 1.08, -s * 0.16); ctx.lineTo(s * 0.9, s * 0.04); ctx.quadraticCurveTo(0, s * 0.34, -s * 0.82, s * 0.02); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, -s * 0.2, 0, s * 0.3, [[0, '#6b4a2e'], [1, '#2e1c12']]); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-s * 0.82, -s * 0.07); ctx.quadraticCurveTo(0, s * 0.11, s * 0.9, -s * 0.12); ctx.lineTo(s * 0.8, -s * 0.03); ctx.quadraticCurveTo(0, s * 0.19, -s * 0.72, s * 0.01); ctx.closePath();
  ctx.fillStyle = '#94714c'; ctx.fill();
  ctx.strokeStyle = 'rgba(30,18,10,0.5)'; ctx.lineWidth = 1;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * s * 0.21, -s * 0.02); ctx.lineTo(i * s * 0.2, s * 0.1); ctx.stroke(); }
  ctx.strokeStyle = '#b9a66a'; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-s * 1.12, -s * 0.02); ctx.lineTo(s * 1.32, -s * 0.3); ctx.stroke();
  ctx.restore();
}
function water(ctx, S, k, o) { // 倒影：getImageData 按 k = ctx.canvas.width / 1920 校准
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const img = ctx.getImageData(0, 0, cw, ch), d = img.data, src = S.getContext('2d').getImageData(0, 0, cw, ch).data;
  const y0 = Math.floor(WY * k) + 1;
  for (let py = y0; py < ch; py++) {
    const y = py / k, dep = y - WY, amp = o.amp0 + dep * o.ampK, wt = Math.min(1, dep / o.depth);
    const br = o.c0[0] + (o.c1[0] - o.c0[0]) * wt, bg = o.c0[1] + (o.c1[1] - o.c0[1]) * wt, bb = o.c0[2] + (o.c1[2] - o.c0[2]) * wt;
    for (let px = 0; px < cw; px++) {
      const x = px / k, ph = Math.sin(x * 0.011) * 3.1 + Math.cos(y * 0.05 + x * 0.004) * 3.1;
      const dx = amp * (Math.sin(y * 0.47 + ph) * 0.62 + Math.sin(y * 1.21 + x * 0.045) * 0.38);
      let ys = (WY - (y - WY) * o.sq) + amp * 0.3 * Math.sin(x * 0.06 + y * 0.31);
      ys = ys < 0 ? 0 : ys > WY - 1 ? WY - 1 : ys;
      const band = Math.pow(0.5 + 0.5 * Math.sin(y * (o.bandF || 0.62) + ph * 1.7 + Math.sin(x * 0.03) * 2), 1.5) * (o.bandA === undefined ? 1 : o.bandA);
      let r = 0, g = 0, b = 0, mx = 0;
      for (let t = -1; t <= 1; t++) {
        let xx = (x + dx + t * amp * 0.55) * k; xx = xx < 0 ? 0 : xx > cw - 1 ? cw - 1 : xx;
        const q = ((ys * k | 0) * cw + (xx | 0)) * 4, R = src[q], G = src[q + 1], B = src[q + 2], l = R * 0.3 + G * 0.59 + B * 0.11;
        r += R; g += G; b += B; if (l > mx) mx = l;
      }
      const boost = mx > o.boostT ? 1 + Math.min(o.boostMax, (mx - o.boostT) / 220) : 1;
      const m = (o.m0 + o.m1 * band) * boost, wq = o.w0 - o.w1 * band, p = (py * cw + px) * 4;
      d[p] = br * wq + r * m / 3; d[p + 1] = bg * wq + g * m / 3; d[p + 2] = bb * wq + b * m / 3; d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

export default {
  async draw(ctx) {
    const k = ctx.canvas.width / W;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k);
    const s = S.getContext('2d'); s.scale(k, k);
    sky(s); pagoda(s, 1090, 598, 430); farTrees(s); distantLane(s); leftBank(s); rightBank(s); bridge(s);
    ctx.drawImage(S, 0, 0, W, H);
    water(ctx, S, k, { c0: [198, 212, 204], c1: [42, 76, 84], amp0: 1.0, ampK: 0.018, depth: 420, sq: 0.98, m0: 0.5, m1: 0.2, w0: 0.68, w1: 0.14, boostT: 190, boostMax: 0.3, bandA: 0.45, bandF: 0.3 });
    const rnd = mulberry32(77);
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 130; i++) {
      const t = Math.pow(rnd(), 0.8), y = WY + 8 + t * (H - WY - 14), x = rnd() * W, len = (10 + rnd() * 44) * (0.5 + t * 1.4), a = 0.05 + rnd() * 0.11;
      ctx.strokeStyle = rnd() < 0.7 ? 'rgba(248,250,244,' + a + ')' : 'rgba(36,78,88,' + (a * 0.8) + ')';
      ctx.lineWidth = 0.5 + t * 0.7; ctx.beginPath(); ctx.moveTo(x - len, y); ctx.quadraticCurveTo(x, y - 0.6 - t, x + len, y); ctx.stroke();
    }
    ctx.restore();
    mist(ctx, W, [640, 690], { color: '#f2efe4', alpha: 0.35, count: 12, seed: 6, rxMin: 160, rxMax: 420, ryMin: 8, ryMax: 20 });
    boat(ctx, 1400, 718, 104, 1); boat(ctx, 1640, 754, 126, -1);
    softBlob(ctx, 1100, 260, 700, 300, '#fff3d6', 0.16, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 15, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.42, color: '#0d262c' });
  }
};
