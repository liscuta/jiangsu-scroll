// 江左补卷录 · 海陵会船 —— 溱潼会船老船厂与百篙争渡意象（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, brickField } from '../lib/gongbi.js';

const W = 1920, H = 1080, HY = 424, QY = 655;
const poly = (c, pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
const lin = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rect = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const qd = (p0, pc, p1, u) => [(1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * pc[0] + u * u * p1[0], (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * pc[1] + u * u * p1[1]];

function house(c, x, y, w, h) {
  rect(c, x, y - h, w, h, lin(c, 0, y - h, 0, y, [[0, '#f7f3e8'], [1, '#d8d3c3']]));
  poly(c, [[x - w * 0.14, y - h], [x + w * 1.14, y - h], [x + w * 0.9, y - h * 1.8], [x + w * 0.1, y - h * 1.8]]);
  c.fillStyle = '#48565c'; c.fill();
}
function flag(c, x, y, h, len, col, seed) { // 旗杆 + 无字锦旗
  c.strokeStyle = '#5a4630'; c.lineWidth = Math.max(1.2, h * 0.022); c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.lineTo(x - h * 0.06, y - h); c.stroke();
  const tx = x - h * 0.06, ty = y - h, wv = (u) => Math.sin(u * 5 + seed) * len * 0.08 * u;
  c.beginPath(); c.moveTo(tx, ty + h * 0.02);
  for (let i = 0; i <= 12; i++) { const u = i / 12; c.lineTo(tx - len * u, ty + h * 0.02 + wv(u) - u * len * 0.06); }
  for (let i = 12; i >= 0; i--) { const u = i / 12; c.lineTo(tx - len * u * 0.94, ty + h * 0.36 + wv(u) * 1.2 + u * len * 0.1); }
  c.closePath(); c.fillStyle = col; c.fill();
  c.strokeStyle = 'rgba(40,20,10,0.5)'; c.lineWidth = 0.8; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.24)'; c.lineWidth = Math.max(0.6, len * 0.02);
  for (let i = 2; i <= 10; i += 2) { const u = i / 12; c.beginPath(); c.moveTo(tx - len * u, ty + h * 0.04 + wv(u)); c.lineTo(tx - len * u * 0.94, ty + h * 0.34 + wv(u) * 1.2); c.stroke(); }
}
function lakeBoat(c, x, yw, s, seed, fc) { // 修长尖首会船木舟 + 竹篙如林
  const rnd = mulberry32(seed), L = 430 * s, h = L / 2, hh = L * 0.075;
  const n = 13;
  for (let i = 0; i < n; i++) {
    const u = 0.12 + i / (n - 1) * 0.66, px = x - h + L * u, py = yw - hh * 0.9 - Math.pow(Math.abs(u - 0.5), 2) * hh * 0.6;
    const ph = (150 + rnd() * 70) * s, lean = (rnd() - 0.35) * 46 * s;
    c.strokeStyle = ['#a8975a', '#c0b070', '#8e7f4a'][i % 3]; c.lineWidth = Math.max(1, 3.2 * s); c.lineCap = 'round';
    c.beginPath(); c.moveTo(px, py + hh * 0.4); c.lineTo(px + lean, py - ph); c.stroke();
    c.fillStyle = '#dccb8e'; c.beginPath(); c.arc(px + lean, py - ph, Math.max(0.8, 2.2 * s), 0, 6.2832); c.fill();
  }
  c.beginPath(); c.moveTo(x - h, yw - hh * 1.1); c.quadraticCurveTo(x, yw - hh * 0.2, x + h * 1.04, yw - hh * 2.3);
  c.lineTo(x + h * 0.95, yw - hh * 0.9); c.quadraticCurveTo(x, yw + hh * 0.5, x - h * 0.94, yw); c.closePath();
  c.fillStyle = lin(c, 0, yw - hh * 2.3, 0, yw + hh * 0.5, [[0, '#8a5e3a'], [0.6, '#5e3c24'], [1, '#3a2416']]); c.fill();
  c.beginPath(); c.moveTo(x - h * 0.97, yw - hh * 1.1); c.quadraticCurveTo(x, yw - hh * 0.5, x + h, yw - hh * 2.2);
  c.quadraticCurveTo(x, yw - hh * 0.05, x - h * 0.95, yw - hh * 0.75); c.closePath();
  c.fillStyle = '#a8835a'; c.fill();
  flag(c, x + h * 0.98, yw - hh * 2.2, 120 * s, 74 * s, fc, seed);
}
// 倒影：getImageData / putImageData 按 k = ctx.canvas.width / 1920 校准
function reflectBoats(ctx, S, k, boats) {
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const src = S.getContext('2d').getImageData(0, 0, cw, ch).data; // S 此处传入的是仅含船、篙、旗的透明层
  const y0 = Math.floor(HY * k), bh = Math.ceil((QY - HY + 4) * k);
  const img = ctx.getImageData(0, y0, cw, bh), d = img.data;
  for (const b of boats) {
    const yw = b.yw * k, hr = b.hr * k, xa = Math.max(0, Math.floor(b.xa * k)), xb = Math.min(cw - 1, Math.ceil(b.xb * k));
    for (let py = Math.max(0, Math.floor(yw) - y0); py < Math.min(bh, Math.floor(yw + hr) - y0); py++) {
      const yy = py + y0, dep = (yy - yw) / k, f = 1 - (yy - yw) / hr;
      if (f <= 0) continue;
      const m = 0.74 * Math.pow(f, 0.6);
      for (let px = xa; px <= xb; px++) {
        const x = px / k, ph = Math.sin(x * 0.02) * 2 + b.seed;
        const dx = (0.8 + dep * 0.03) * k * (Math.sin(yy / k * 0.6 + ph) * 0.6 + Math.sin(yy / k * 1.5 + x * 0.06) * 0.4);
        let sy = 2 * yw - yy + (0.5 + dep * 0.02) * k * Math.sin(x * 0.08 + yy / k * 0.33); if (sy < 0) sy = 0;
        let sx = px + dx; if (sx < 0) sx = 0; else if (sx > cw - 1) sx = cw - 1;
        const p = ((sy | 0) * cw + (sx | 0)) * 4, q = (py * cw + px) * 4, mm = m * src[p + 3] / 255;
        d[q] = d[q] * (1 - mm) + src[p] * mm; d[q + 1] = d[q + 1] * (1 - mm) + src[p + 1] * mm; d[q + 2] = d[q + 2] * (1 - mm) + src[p + 2] * mm;
      }
    }
  }
  ctx.putImageData(img, 0, y0);
}
function bucket(c, x, y, w, h, oil) {
  c.beginPath(); c.moveTo(x - w / 2, y - h); c.lineTo(x - w * 0.46, y); c.quadraticCurveTo(x, y + w * 0.17, x + w * 0.46, y); c.lineTo(x + w / 2, y - h); c.closePath();
  c.fillStyle = lin(c, x - w / 2, 0, x + w / 2, 0, [[0, '#9a7850'], [0.5, '#7c5c3a'], [1, '#4e3822']]); c.fill();
  c.strokeStyle = 'rgba(34,24,14,0.7)'; c.lineWidth = 2.4;
  for (const f of [0.28, 0.74]) { c.beginPath(); c.moveTo(x - w / 2, y - h * (1 - f)); c.quadraticCurveTo(x, y - h * (1 - f) + w * 0.13, x + w / 2, y - h * (1 - f)); c.stroke(); }
  c.beginPath(); c.ellipse(x, y - h, w / 2, w * 0.15, 0, 0, 6.2832); c.fillStyle = '#5c442c'; c.fill();
  c.beginPath(); c.ellipse(x, y - h + 1.5, w * 0.44, w * 0.12, 0, 0, 6.2832); c.fillStyle = oil; c.fill();
  c.strokeStyle = 'rgba(255,244,206,0.55)'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(x - w * 0.1, y - h + 1, w * 0.2, w * 0.05, 0, 0, 6.2832); c.stroke();
  c.strokeStyle = '#2e2218'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y - h, w / 2, w * 0.15, 0, 0, 6.2832); c.stroke();
  c.strokeStyle = 'rgba(40,30,20,0.8)'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(x - w / 2, y - h); c.quadraticCurveTo(x, y - h - w * 0.5, x + w / 2, y - h); c.stroke();
}
function yard(c) { // 临水木棚、青石船台、新修篙子船与匠作器具
  const rnd = mulberry32(61);
  // 青石船台
  brickField(c, (u, v) => [960 + (u - 0.5) * 2300 * (0.92 + 0.5 * v), QY + v * (H - QY)], 16, 9,
    { seed: 7, palette: ['#6f7b7c', '#7c8786', '#667072', '#868f8a', '#5c6769'], mortar: '#434c4d', gap: 0.1, speck: 0.5, edgeLight: 0.3 });
  rect(c, 0, QY - 8, W, 12, lin(c, 0, QY - 8, 0, QY + 4, [[0, '#a9b1a9'], [1, '#7f8984']]));
  rect(c, 0, QY + 4, W, 9, 'rgba(18,26,28,0.4)');
  for (let i = 0; i < 40; i++) { const x = rnd() * W; c.strokeStyle = 'rgba(30,38,40,0.45)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, QY - 8); c.lineTo(x, QY + 4); c.stroke(); }
  // 木棚
  for (const x of [70, 352, 644]) {
    rect(c, x, 330, 28, 380, lin(c, x, 0, x + 28, 0, [[0, '#6a4e34'], [0.5, '#523a26'], [1, '#33231a']]));
    c.strokeStyle = 'rgba(24,16,10,0.4)'; c.lineWidth = 1;
    for (let i = 0; i < 7; i++) { const px = x + 3 + rnd() * 22; c.beginPath(); c.moveTo(px, 332 + rnd() * 60); c.lineTo(px + (rnd() - 0.5) * 3, 500 + rnd() * 200); c.stroke(); }
    softBlob(c, x + 14, 712, 40, 10, '#141a1a', 0.5, 0);
  }
  rect(c, 0, 312, 716, 26, lin(c, 0, 312, 0, 338, [[0, '#6e5236'], [1, '#3c2a1c']]));
  c.strokeStyle = '#3a281a'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(98, 420); c.lineTo(190, 338); c.moveTo(380, 420); c.lineTo(288, 338); c.moveTo(672, 420); c.lineTo(580, 338); c.stroke();
  const rf = [[-20, 208], [760, 300], [704, 388], [-20, 310]];
  poly(c, rf); c.fillStyle = lin(c, 0, 208, 0, 388, [[0, '#2c363b'], [1, '#4a575d']]); c.fill();
  c.save(); poly(c, rf); c.clip();
  for (let i = 0; i <= 46; i++) {
    const u = i / 46, ax = rf[0][0] + (rf[1][0] - rf[0][0]) * u, ay = rf[0][1] + (rf[1][1] - rf[0][1]) * u, bx = rf[3][0] + (rf[2][0] - rf[3][0]) * u, by = rf[3][1] + (rf[2][1] - rf[3][1]) * u;
    c.strokeStyle = 'rgba(14,18,22,0.6)'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
    c.strokeStyle = 'rgba(170,186,190,0.3)'; c.lineWidth = 1; c.beginPath(); c.moveTo(ax + 3, ay); c.lineTo(bx + 3, by); c.stroke();
  }
  c.restore();
  inkLine(c, [rf[3], rf[2]], { w: 5, color: '#161d21', alpha: 0.85, seed: 3, taper: 0.1 });
  for (let i = 0; i <= 46; i++) { const u = i / 46, px = rf[3][0] + (rf[2][0] - rf[3][0]) * u, py = rf[3][1] + (rf[2][1] - rf[3][1]) * u; c.fillStyle = 'rgba(150,166,170,0.55)'; c.beginPath(); c.arc(px, py, 3, 0, 6.2832); c.fill(); }
  // 新修篙子船（桐油生漆，栗棕温润）
  const SH = [[420, 842], [1000, 846], [1690, 688]], BT = [[452, 880], [1000, 902], [1610, 748]], FG = [[440, 822], [1000, 818], [1690, 688]];
  softBlob(c, 1050, 912, 720, 44, '#14100c', 0.55, 0);
  for (const u of [0.12, 0.36, 0.6, 0.84]) { // 木枕
    const p = qd(BT[0], BT[1], BT[2], u);
    poly(c, [[p[0] - 46, p[1] - 8], [p[0] + 46, p[1] - 8], [p[0] + 40, p[1] + 36], [p[0] - 40, p[1] + 36]]);
    c.fillStyle = lin(c, p[0] - 46, 0, p[0] + 46, 0, [[0, '#8a6a46'], [0.55, '#6e5236'], [1, '#463220']]); c.fill();
    c.strokeStyle = 'rgba(24,16,10,0.6)'; c.lineWidth = 1.2; c.stroke();
    c.strokeStyle = 'rgba(214,186,140,0.4)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(p[0] - 44, p[1] - 6); c.lineTo(p[0] + 44, p[1] - 6); c.stroke();
  }
  c.beginPath(); c.moveTo(FG[0][0], FG[0][1]); c.quadraticCurveTo(FG[1][0], FG[1][1], FG[2][0], FG[2][1]); c.quadraticCurveTo(SH[1][0], SH[1][1], SH[0][0], SH[0][1]); c.closePath();
  c.fillStyle = lin(c, 0, 690, 0, 850, [[0, '#c59a64'], [1, '#94703f']]); c.fill();
  c.strokeStyle = 'rgba(58,36,18,0.55)'; c.lineWidth = 1.6;
  for (let i = 1; i < 20; i++) { const u = i / 20, a = qd(FG[0], FG[1], FG[2], u), b = qd(SH[0], SH[1], SH[2], u); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
  c.beginPath(); c.moveTo(SH[0][0], SH[0][1]); c.quadraticCurveTo(SH[1][0], SH[1][1], SH[2][0], SH[2][1]); c.lineTo(BT[2][0], BT[2][1]); c.quadraticCurveTo(BT[1][0], BT[1][1], BT[0][0], BT[0][1]); c.closePath();
  c.fillStyle = lin(c, 0, 690, 0, 905, [[0, '#b8804a'], [0.3, '#94602f'], [0.7, '#623a1f'], [1, '#3a2012']]); c.fill();
  c.save(); c.clip();
  for (const f of [0.3, 0.55, 0.8]) {
    c.strokeStyle = 'rgba(40,22,10,0.5)'; c.lineWidth = 1.3; c.beginPath();
    for (let i = 0; i <= 40; i++) { const u = 0.03 + i / 40 * 0.94, a = qd(SH[0], SH[1], SH[2], u), b = qd(BT[0], BT[1], BT[2], u), x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.stroke();
  }
  c.lineCap = 'round';
  c.strokeStyle = 'rgba(255,232,196,0.26)'; c.lineWidth = 16; c.beginPath(); c.moveTo(500, 860); c.quadraticCurveTo(1010, 866, 1600, 742); c.stroke();
  c.strokeStyle = 'rgba(255,246,222,0.6)'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(520, 852); c.quadraticCurveTo(1010, 856, 1590, 734); c.stroke();
  c.restore();
  inkLine(c, SH, { w: 3.2, color: '#e2c08c', alpha: 0.85, seed: 5, taper: 0.15 });
  inkLine(c, [BT[0], BT[1], BT[2]], { w: 2.6, color: '#1e120a', alpha: 0.8, seed: 6, taper: 0.2 });
  c.strokeStyle = '#5e3a20'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(1684, 694); c.lineTo(1706, 640); c.stroke();
  c.strokeStyle = 'rgba(232,200,150,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(1681, 690); c.lineTo(1701, 642); c.stroke();
  // 毛竹新篙（成捆）
  for (const [x0, y0, x1, y1] of [[40, 1046, 322, 724], [150, 1066, 404, 800]]) {
    for (let i = 0; i < 8; i++) {
      const ox = i * 13, oy = -i * 3.2, w = 11 - (i % 3);
      c.strokeStyle = ['#9aa45e', '#b4b872', '#86904e'][i % 3]; c.lineWidth = w; c.lineCap = 'butt';
      c.beginPath(); c.moveTo(x0 + ox, y0 + oy); c.lineTo(x1 + ox, y1 + oy); c.stroke();
      c.strokeStyle = 'rgba(246,250,214,0.45)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x0 + ox - 2, y0 + oy - 2); c.lineTo(x1 + ox - 2, y1 + oy - 2); c.stroke();
      c.strokeStyle = 'rgba(52,58,24,0.7)'; c.lineWidth = 1.6;
      for (let j = 1; j < 9; j++) { const u = j / 9, px = x0 + ox + (x1 - x0) * u, py = y0 + oy + (y1 - y0) * u; c.beginPath(); c.moveTo(px - 5, py - 2); c.lineTo(px + 5, py + 2); c.stroke(); }
      c.fillStyle = '#d8d29a'; c.beginPath(); c.ellipse(x1 + ox, y1 + oy, w * 0.5, w * 0.36, -0.9, 0, 6.2832); c.fill();
    }
    c.strokeStyle = '#6a5234'; c.lineWidth = 3;
    for (const u of [0.3, 0.7]) { const px = x0 + 46 + (x1 - x0) * u, py = y0 - 11 + (y1 - y0) * u; c.beginPath(); c.moveTo(px - 4, py - 26); c.lineTo(px + 4, py + 26); c.stroke(); }
  }
  // 桐油桶、长刷、刨子、墨斗、卷起的红绸彩旗
  bucket(c, 1010, 992, 92, 84, '#b98a3a'); bucket(c, 1136, 1020, 78, 70, '#8a5a2a');
  c.strokeStyle = '#7a5c3a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(1004, 896); c.lineTo(1290, 968); c.stroke();
  c.strokeStyle = '#c9a66a'; c.lineWidth = 2; c.beginPath(); c.moveTo(1004, 893); c.lineTo(1290, 965); c.stroke();
  poly(c, [[1286, 954], [1346, 968], [1340, 990], [1280, 978]]); c.fillStyle = '#d8c79a'; c.fill(); c.strokeStyle = 'rgba(60,44,24,0.7)'; c.lineWidth = 1; c.stroke();
  for (let i = 0; i < 9; i++) { c.strokeStyle = 'rgba(120,96,56,0.6)'; c.beginPath(); c.moveTo(1290 + i * 6, 956 + i * 1.5); c.lineTo(1284 + i * 6, 980 + i * 1.4); c.stroke(); }
  poly(c, [[1420, 990], [1560, 972], [1572, 1004], [1432, 1024]]); c.fillStyle = lin(c, 1420, 980, 1570, 1010, [[0, '#a8824e'], [1, '#6a4a2a']]); c.fill();
  c.strokeStyle = 'rgba(30,18,10,0.7)'; c.lineWidth = 1.4; c.stroke();
  c.strokeStyle = '#4a3420'; c.lineWidth = 6; c.beginPath(); c.moveTo(1404, 1002); c.lineTo(1586, 984); c.stroke();
  poly(c, [[1478, 978], [1500, 974], [1508, 1008], [1486, 1012]]); c.fillStyle = '#3a3c3e'; c.fill();
  c.beginPath(); c.moveTo(760, 1010); c.quadraticCurveTo(800, 1040, 860, 1022); c.lineTo(852, 1000); c.quadraticCurveTo(800, 1010, 768, 990); c.closePath();
  c.fillStyle = lin(c, 760, 990, 860, 1040, [[0, '#6e4a2c'], [1, '#3c2616']]); c.fill(); c.strokeStyle = 'rgba(20,12,6,0.7)'; c.lineWidth = 1.2; c.stroke();
  c.fillStyle = '#2a2622'; c.beginPath(); c.ellipse(790, 1002, 14, 7, 0, 0, 6.2832); c.fill();
  c.strokeStyle = '#8a6a44'; c.lineWidth = 5; c.beginPath(); c.moveTo(840, 1010); c.lineTo(840, 976); c.stroke();
  c.strokeStyle = 'rgba(236,230,214,0.75)'; c.lineWidth = 1; c.beginPath(); c.moveTo(842, 980); c.quadraticCurveTo(900, 960, 946, 1030); c.stroke();
  c.strokeStyle = '#6b5238'; c.lineWidth = 7; c.beginPath(); c.moveTo(1610, 938); c.lineTo(1880, 880); c.stroke();
  c.save(); c.translate(1790, 902); c.rotate(-0.21);
  c.beginPath(); c.roundRect(-96, -19, 192, 38, 17); c.fillStyle = lin(c, 0, -19, 0, 19, [[0, '#d8563a'], [0.5, '#b83a26'], [1, '#7e2216']]); c.fill();
  c.strokeStyle = 'rgba(60,16,10,0.6)'; c.lineWidth = 1.2; c.stroke();
  c.strokeStyle = 'rgba(255,214,190,0.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-84, -9); c.lineTo(84, -9); c.stroke();
  c.beginPath(); c.ellipse(96, 0, 9, 19, 0, 0, 6.2832); c.fillStyle = '#8e2a1c'; c.fill();
  c.beginPath(); c.ellipse(96, 0, 5, 11, 0, 0, 6.2832); c.strokeStyle = 'rgba(255,200,176,0.6)'; c.lineWidth = 1.2; c.stroke();
  c.strokeStyle = '#d8c08a'; c.lineWidth = 2.4; for (const x of [-48, 30]) { c.beginPath(); c.moveTo(x, -19); c.lineTo(x, 19); c.stroke(); }
  c.restore();
}

export default {
  async draw(ctx) {
    const k = ctx.canvas.width / W;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k);
    const s = S.getContext('2d'); s.scale(k, k);
    const rnd = mulberry32(9);
    rect(s, 0, 0, W, HY + 6, lin(s, 0, 0, 0, HY, [[0, '#f1e9d3'], [0.5, '#e6e8d6'], [1, '#cfdfd4']]));
    softBlob(s, 1150, 150, 640, 240, '#fff6dc', 0.55, 0, 'screen');
    mist(s, W, [60, 260], { color: '#fbf7ea', alpha: 0.5, count: 14, seed: 21, rxMin: 240, rxMax: 560, ryMin: 14, ryMax: 36 });
    for (let i = 0; i < 50; i++) { const x = rnd() * W, y = HY - 20 + rnd() * 12; softBlob(s, x, y, 36 + rnd() * 80, 10 + rnd() * 16, ['#8fa98c', '#7b9a80', '#a5ba9b'][i % 3], 0.55); }
    for (const cx of [200, 620, 1040, 1480, 1800]) for (let i = 0; i < 4; i++) { const w = 24 + rnd() * 20, h = 9 + rnd() * 5; house(s, cx + i * 34 + rnd() * 8, HY - 8 - rnd() * 4, w, h); }
    mist(s, W, [HY - 26, HY + 20], { color: '#f3f1e6', alpha: 0.6, count: 22, seed: 4, rxMin: 200, rxMax: 520, ryMin: 10, ryMax: 24 });
    rect(s, 0, HY, W, QY - HY + 6, lin(s, 0, HY, 0, QY, [[0, '#d6e4d6'], [0.3, '#a8c8ae'], [0.7, '#6f9c88'], [1, '#4d7a6c']]));
    const boats = [
      { x: 1180, yw: 462, s: 0.4, seed: 3, fc: '#e8b830' }, { x: 760, yw: 498, s: 0.56, seed: 5, fc: '#b5432e' },
      { x: 1540, yw: 540, s: 0.74, seed: 7, fc: '#2a6a94' }, { x: 420, yw: 590, s: 1.0, seed: 11, fc: '#b5432e' },
      { x: 1250, yw: 616, s: 1.1, seed: 13, fc: '#e8b830' },
    ];
    const B = document.createElement('canvas'); B.width = S.width; B.height = S.height;
    const bc = B.getContext('2d'); bc.scale(k, k);
    for (const b of boats) { lakeBoat(bc, b.x, b.yw, b.s, b.seed, b.fc); const h = 215 * b.s; b.xa = b.x - h - 20 * b.s; b.xb = b.x + h * 1.08 + 20 * b.s; b.hr = 300 * b.s; }
    s.drawImage(B, 0, 0, W, H);
    ctx.drawImage(S, 0, 0, W, H);
    reflectBoats(ctx, B, k, boats);
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 150; i++) {
      const t = Math.pow(rnd(), 0.8), y = HY + 6 + t * (QY - HY - 10), x = rnd() * W, len = (8 + rnd() * 34) * (0.5 + t * 1.2), a = 0.05 + rnd() * 0.1;
      ctx.strokeStyle = rnd() < 0.7 ? 'rgba(248,250,244,' + a + ')' : 'rgba(30,70,62,' + (a * 0.8) + ')';
      ctx.lineWidth = 0.5 + t * 0.7; ctx.beginPath(); ctx.moveTo(x - len, y); ctx.quadraticCurveTo(x, y - 0.6 - t, x + len, y); ctx.stroke();
    }
    ctx.restore();
    mist(ctx, W, [HY - 6, HY + 40], { color: '#f2f0e4', alpha: 0.4, count: 16, seed: 8, rxMin: 220, rxMax: 560, ryMin: 8, ryMax: 20 });
    yard(ctx);
    softBlob(ctx, 1150, 150, 700, 260, '#fff3d6', 0.16, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 17, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.48, color: '#12191a' });
  }
};
