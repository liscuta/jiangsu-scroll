// 江左补卷录 · 梁溪紫泥 —— 宜兴紫砂案头（拍打身筒与茶烟）空镜见人：无人物、无文字、无印章
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, leaf, gongbiMountain, mottlePattern } from '../lib/gongbi.js';

const W = 1920, H = 1080, TY = 404;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, pts, fill) => { poly(ctx, pts); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const line = (ctx, a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };

// ---------- 窗外：烟雨茶山与翠竹枝影 ----------
function windowView(ctx) {
  const x0 = 70, y0 = 26, x1 = 1850, y1 = 392;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#c2d7d6'], [0.5, '#d6e1d8'], [1, '#e4decb']]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  gongbiMountain(ctx, [[x0 - 20, 214], [250, 172], [410, 128], [560, 172], [720, 120], [880, 166], [1040, 106], [1200, 152], [1380, 114], [1540, 162], [1700, 130], [x1 + 20, 172]],
    { base: 300, seed: 8, alpha: 0.86, top: '#2c6a72', mid: '#5a9a78', ochre: '#a6b48e', foot: '#dcdcc6', cun: 0.8, gold: 0.28, line: 0.42, moss: 0.3, warm: 0.3 });
  mist(ctx, W, [200, 300], { color: '#f1efe4', alpha: 0.55, count: 18, seed: 6, x0, x1, rxMin: 140, rxMax: 380, ryMin: 12, ryMax: 34 });
  // 近坡茶垄
  ctx.fillStyle = lin(ctx, 0, 262, 0, y1, [[0, '#6f9a78'], [0.5, '#4f7d5e'], [1, '#35604a']]);
  ctx.beginPath(); ctx.moveTo(x0, 286); ctx.quadraticCurveTo(480, 236, 960, 276); ctx.quadraticCurveTo(1420, 310, x1, 262); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fill();
  const rnd = mulberry32(19);
  for (let r = 0; r < 6; r++) {
    const by = 292 + r * 19;
    for (let x = x0 - 20; x < x1 + 30; x += 30 - r * 1.5) {
      const yy = by + Math.sin((x - x0) * 0.004) * 16 + (rnd() - 0.5) * 3;
      ctx.fillStyle = r % 2 ? '#3f6e52' : '#4a7c5c'; ctx.beginPath(); ctx.ellipse(x, yy, 15 + r * 1.4, 6 + r * 0.8, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = 'rgba(190,220,180,0.35)'; ctx.beginPath(); ctx.ellipse(x - 3, yy - 3, 9 + r, 2.4 + r * 0.3, 0, Math.PI, 0); ctx.fill();
    }
  }
  mist(ctx, W, [250, 330], { color: '#eef0e6', alpha: 0.35, count: 12, seed: 12, x0, x1, rxMin: 140, rxMax: 360, ryMin: 10, ryMax: 26 });
  // 翠竹枝影
  const rnd2 = mulberry32(23);
  const bamboo = (bx, by, h, lean, seed) => {
    let x = bx, y = by;
    for (let i = 0; i < 6; i++) {
      const ny = y - h / 6, nx = x + lean * (h / 6) * (0.4 + i * 0.16);
      ctx.strokeStyle = i % 2 ? '#2f5a44' : '#3a6a50'; ctx.lineWidth = 7 - i * 0.7; ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
      ctx.strokeStyle = 'rgba(20,40,30,0.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(nx - 5, ny + 1); ctx.lineTo(nx + 5, ny + 1); ctx.stroke();
      for (let k = 0; k < 4; k++) {
        const t = rnd2(), lx = x + (nx - x) * t, ly = y + (ny - y) * t, a = (rnd2() < 0.5 ? 1 : -1) * (0.5 + rnd2() * 0.7) + (lean > 0 ? 1.1 : -1.1);
        leaf(ctx, lx, ly, 34 + rnd2() * 30, a, rnd2() < 0.4 ? '#2c5540' : (rnd2() < 0.5 ? '#3f7356' : '#4f8762'), { type: 'bamboo', vein: 0.25, shade: 0, alpha: 0.9 });
      }
      x = nx; y = ny;
    }
  };
  bamboo(150, 400, 380, 0.5, 1); bamboo(240, 400, 320, 0.75, 2); bamboo(1780, 400, 370, -0.55, 3); bamboo(1690, 400, 300, -0.8, 4);
  ctx.strokeStyle = 'rgba(245,250,248,0.4)'; ctx.lineWidth = 1;
  for (let i = 0; i < 130; i++) { const x = x0 + rnd2() * (x1 - x0), y = y0 + rnd2() * (y1 - y0), L = 16 + rnd2() * 30; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - L * 0.18, y + L); ctx.stroke(); }
  ctx.restore();
  // 木窗框与棂条
  ctx.fillStyle = lin(ctx, 0, y0 - 26, 0, y0 + 8, [[0, '#5e2e1e'], [1, '#3d1b12']]);
  ctx.fillRect(x0 - 22, y0 - 26, x1 - x0 + 44, 34); ctx.fillRect(x0 - 22, y1 - 6, x1 - x0 + 44, 26);
  ctx.fillRect(x0 - 22, y0, 30, y1 - y0); ctx.fillRect(x1 - 8, y0, 30, y1 - y0);
  for (let i = 1; i < 4; i++) { const x = x0 + (x1 - x0) * i / 4; ctx.fillStyle = lin(ctx, x - 7, 0, x + 7, 0, [[0, '#6a3522'], [1, '#3d1b12']]); ctx.fillRect(x - 7, y0, 14, y1 - y0); ctx.fillStyle = 'rgba(226,170,116,0.4)'; ctx.fillRect(x - 6, y0, 2, y1 - y0); }
  ctx.fillStyle = 'rgba(226,170,116,0.45)'; ctx.fillRect(x0 - 22, y1 - 6, x1 - x0 + 44, 2);
}
// ---------- 老松木陶艺案面 ----------
function table(ctx) {
  ctx.fillStyle = lin(ctx, 0, TY, 0, H, [[0, '#8f5f38'], [0.28, '#7d5030'], [0.7, '#5e3a22'], [1, '#3c2314']]);
  ctx.fillRect(0, TY, W, H - TY);
  const rnd = mulberry32(53), n = makeNoise(21);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 190; i++) {
    const y = TY + 5 + Math.pow(rnd(), 0.85) * (H - TY - 6), dark = rnd() < 0.6;
    ctx.strokeStyle = dark ? 'rgba(38,20,8,' + (0.1 + rnd() * 0.22) + ')' : 'rgba(232,176,116,' + (0.05 + rnd() * 0.13) + ')';
    ctx.lineWidth = 0.7 + rnd() * 2;
    ctx.beginPath(); let x = -40; ctx.moveTo(x, y);
    while (x < W + 40) { const nx2 = x + 130 + rnd() * 170; ctx.quadraticCurveTo(x + 65, y + (n.v(x * 0.004, i) - 0.5) * 18, nx2, y + (n.v(nx2 * 0.004, i) - 0.5) * 18); x = nx2; }
    ctx.stroke();
  }
  for (const [kx, ky, kr] of [[300, 900, 26], [1180, 960, 20], [760, 1010, 16]]) {
    for (let r = 1; r <= 5; r++) { ctx.strokeStyle = 'rgba(48,26,10,' + (0.34 - r * 0.05) + ')'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(kx, ky, kr * r * 0.5, kr * r * 0.24, 0, 0, 6.2832); ctx.stroke(); }
    ctx.fillStyle = 'rgba(40,20,8,0.5)'; ctx.beginPath(); ctx.ellipse(kx, ky, kr * 0.4, kr * 0.2, 0, 0, 6.2832); ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, TY, 0, TY + 14, [[0, 'rgba(246,206,156,0.6)'], [1, 'rgba(246,206,156,0)']]); ctx.fillRect(0, TY, W, 14);
  softBlob(ctx, 960, 500, 900, 260, '#e6f0ea', 0.2, 0, 'screen');
}
// ---------- 原矿紫砂泥块（切面利落 + 矿砂点） ----------
function cutBlock(ctx, x, y, w, h, d, cols, seed, specks = 60) {
  const rnd = mulberry32(seed), ox = d * 0.52, oy = -d * 0.36;
  const A = [x - w / 2, y], B = [x + w / 2, y], C = [x + w / 2, y - h], D = [x - w / 2, y - h];
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(24,12,4,0.45)';
  poly(ctx, [[A[0] - 6, A[1] + 4], [B[0] + 14, B[1] + 6], [B[0] + ox + 18, B[1] + oy + 10], [B[0] + ox, B[1] + oy + 4], [A[0] + ox, A[1] + oy]]); ctx.fill(); ctx.restore();
  quad(ctx, [D, C, [C[0] + ox, C[1] + oy], [D[0] + ox, D[1] + oy]], cols[2]);
  quad(ctx, [B, C, [C[0] + ox, C[1] + oy], [B[0] + ox, B[1] + oy]], cols[3]);
  ctx.fillStyle = lin(ctx, 0, y - h, 0, y, [[0, cols[0]], [1, cols[1]]]); poly(ctx, [A, B, C, D]); ctx.fill();
  const dots = (pts, n, c1, c2) => { for (let i = 0; i < n; i++) { const u = rnd(), v = rnd(); const p = [pts[0][0] + (pts[1][0] - pts[0][0]) * u + (pts[3][0] - pts[0][0]) * v, pts[0][1] + (pts[1][1] - pts[0][1]) * u + (pts[3][1] - pts[0][1]) * v]; ctx.fillStyle = rnd() < 0.5 ? c1 : c2; ctx.globalAlpha = 0.25 + rnd() * 0.45; ctx.beginPath(); ctx.arc(p[0], p[1], 0.6 + rnd() * 1.5, 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; };
  dots([A, B, C, D], specks, '#f0d8b8', '#2a1410'); dots([D, C, [C[0] + ox, C[1] + oy], [D[0] + ox, D[1] + oy]], specks * 0.6, '#f4e2c4', '#2a1410');
  ctx.strokeStyle = 'rgba(20,10,8,0.7)'; ctx.lineWidth = 1.5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(D[0], D[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(A[0], A[1]); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(D[0], D[1]); ctx.lineTo(D[0] + ox, D[1] + oy); ctx.lineTo(C[0] + ox, C[1] + oy); ctx.lineTo(B[0] + ox, B[1] + oy); ctx.lineTo(B[0], B[1]); ctx.moveTo(C[0], C[1]); ctx.lineTo(C[0] + ox, C[1] + oy); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,236,206,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(D[0] + 2, D[1] - 1); ctx.lineTo(C[0] - 2, C[1] - 1); ctx.stroke();
}
// ---------- 木制手转盘 ----------
function wheel(ctx, x, y, rx, ry, th) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(22,10,4,0.45)';
  ctx.beginPath(); ctx.ellipse(x + 16, y + th + 14, rx * 1.06, ry * 1.1, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, x - rx, 0, x + rx, 0, [[0, '#5a341e'], [0.35, '#8a5a34'], [0.7, '#6a3f24'], [1, '#3f2212']]);
  ctx.beginPath(); ctx.ellipse(x, y + th, rx, ry, 0, 0, 6.2832); ctx.fill(); ctx.fillRect(x - rx, y, rx * 2, th);
  ctx.strokeStyle = 'rgba(30,14,6,0.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(x, y + th, rx, ry, 0, 0, Math.PI); ctx.stroke();
  ctx.fillStyle = lin(ctx, x - rx, y - ry, x + rx, y + ry, [[0, '#c08c58'], [0.5, '#9c6a3e'], [1, '#6e4426']]);
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(40,20,8,0.65)'; ctx.lineWidth = 1.6; ctx.stroke();
  for (const r of [0.3, 0.55, 0.8]) { ctx.strokeStyle = 'rgba(60,34,16,0.3)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, rx * r, ry * r, 0, 0, 6.2832); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(250,220,176,0.45)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(x, y, rx - 2, ry - 1.5, 0, 3.4, 5.6); ctx.stroke();
}
// ---------- 光素石瓢提梁素坯壶 ----------
function shipiao(ctx, x, y, s, cols) {
  const bh = s * 0.8;
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,9,4,0.45)';
  ctx.beginPath(); ctx.ellipse(x + s * 0.1, y + s * 0.06, s * 1.02, s * 0.2, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  const body = (c) => { c.moveTo(x - s * 0.52, y - bh); c.lineTo(x + s * 0.52, y - bh); c.bezierCurveTo(x + s * 0.8, y - bh * 0.62, x + s * 0.98, y - bh * 0.2, x + s * 0.9, y); c.lineTo(x - s * 0.9, y); c.bezierCurveTo(x - s * 0.98, y - bh * 0.2, x - s * 0.8, y - bh * 0.62, x - s * 0.52, y - bh); c.closePath(); };
  ctx.fillStyle = lin(ctx, x - s, y - bh, x + s, y, [[0, cols[0]], [0.45, cols[1]], [1, cols[2]]]); ctx.beginPath(); body(ctx); ctx.fill();
  ctx.save(); ctx.beginPath(); body(ctx); ctx.clip();
  softBlob(ctx, x - s * 0.42, y - bh * 0.6, s * 0.3, bh * 0.36, cols[3], 0.5, -0.3);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = lin(ctx, x - s * 0.2, 0, x + s, 0, [[0, 'rgba(255,255,255,1)'], [1, 'rgba(150,120,100,1)']]); ctx.fillRect(x - s, y - bh, s * 2, bh);
  ctx.restore();
  ctx.strokeStyle = 'rgba(22,10,6,0.75)'; ctx.lineWidth = 1.8; ctx.beginPath(); body(ctx); ctx.stroke();
  // 提梁
  ctx.lineCap = 'round'; ctx.strokeStyle = cols[1]; ctx.lineWidth = s * 0.13;
  ctx.beginPath(); ctx.moveTo(x - s * 0.42, y - bh + 6); ctx.bezierCurveTo(x - s * 0.56, y - bh - s * 0.82, x + s * 0.56, y - bh - s * 0.82, x + s * 0.42, y - bh + 6); ctx.stroke();
  ctx.strokeStyle = 'rgba(22,10,6,0.55)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x - s * 0.48, y - bh + 6); ctx.bezierCurveTo(x - s * 0.63, y - bh - s * 0.86, x + s * 0.63, y - bh - s * 0.86, x + s * 0.48, y - bh + 6); ctx.stroke();
  ctx.strokeStyle = cols[3]; ctx.lineWidth = s * 0.03; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(x - s * 0.36, y - bh - s * 0.4); ctx.bezierCurveTo(x - s * 0.3, y - bh - s * 0.72, x + s * 0.1, y - bh - s * 0.74, x + s * 0.3, y - bh - s * 0.6); ctx.stroke(); ctx.globalAlpha = 1;
  // 流
  ctx.fillStyle = lin(ctx, 0, y - bh * 0.9, 0, y - bh * 0.3, [[0, cols[0]], [1, cols[2]]]);
  ctx.beginPath(); ctx.moveTo(x + s * 0.74, y - bh * 0.3); ctx.quadraticCurveTo(x + s * 1.1, y - bh * 0.5, x + s * 1.3, y - bh * 0.84); ctx.lineTo(x + s * 1.16, y - bh * 0.9); ctx.quadraticCurveTo(x + s * 0.98, y - bh * 0.66, x + s * 0.66, y - bh * 0.56); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(22,10,6,0.75)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 盖与钮
  ctx.fillStyle = lin(ctx, x - s * 0.5, 0, x + s * 0.5, 0, [[0, cols[0]], [0.5, cols[1]], [1, cols[2]]]);
  ctx.beginPath(); ctx.ellipse(x, y - bh, s * 0.5, s * 0.1, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.fillStyle = cols[1]; ctx.beginPath(); ctx.moveTo(x - s * 0.16, y - bh - s * 0.06); ctx.quadraticCurveTo(x, y - bh - s * 0.26, x + s * 0.16, y - bh - s * 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,232,200,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y - bh, s * 0.5, s * 0.1, 0, 3.5, 5.4); ctx.stroke();
}
// ---------- 朱泥水平壶 ----------
function shuiping(ctx, x, y, s, cols) {
  const cy = y - s * 0.7;
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,9,4,0.42)';
  ctx.beginPath(); ctx.ellipse(x + s * 0.12, y + s * 0.05, s * 1.08, s * 0.2, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.strokeStyle = cols[1]; ctx.lineWidth = s * 0.14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + s * 0.86, cy - s * 0.2); ctx.bezierCurveTo(x + s * 1.56, cy - s * 0.36, x + s * 1.5, cy + s * 0.42, x + s * 0.82, cy + s * 0.3); ctx.stroke();
  ctx.strokeStyle = 'rgba(22,10,6,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + s * 0.9, cy - s * 0.28); ctx.bezierCurveTo(x + s * 1.66, cy - s * 0.42, x + s * 1.6, cy + s * 0.5, x + s * 0.86, cy + s * 0.38); ctx.stroke();
  ctx.fillStyle = lin(ctx, 0, cy - s * 0.4, 0, cy + s * 0.1, [[0, cols[0]], [1, cols[2]]]);
  ctx.beginPath(); ctx.moveTo(x - s * 0.82, cy - s * 0.1); ctx.quadraticCurveTo(x - s * 1.16, cy - s * 0.26, x - s * 1.4, cy - s * 0.56); ctx.lineTo(x - s * 1.28, cy - s * 0.64); ctx.quadraticCurveTo(x - s * 1.02, cy - s * 0.4, x - s * 0.74, cy - s * 0.34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(22,10,6,0.7)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = lin(ctx, x - s, cy - s * 0.7, x + s, cy + s * 0.7, [[0, cols[0]], [0.45, cols[1]], [1, cols[2]]]);
  ctx.beginPath(); ctx.ellipse(x, cy, s, s * 0.7, 0, 0, 6.2832); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, cy, s, s * 0.7, 0, 0, 6.2832); ctx.clip();
  softBlob(ctx, x - s * 0.42, cy - s * 0.3, s * 0.3, s * 0.22, cols[3], 0.6, -0.3);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = lin(ctx, x - s * 0.2, 0, x + s, 0, [[0, 'rgba(255,255,255,1)'], [1, 'rgba(160,120,100,1)']]); ctx.fillRect(x - s, cy - s, s * 2, s * 2);
  ctx.restore();
  ctx.strokeStyle = 'rgba(22,10,6,0.75)'; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.ellipse(x, cy, s, s * 0.7, 0, 0, 6.2832); ctx.stroke();
  ctx.fillStyle = lin(ctx, x - s * 0.5, 0, x + s * 0.5, 0, [[0, cols[0]], [0.5, cols[1]], [1, cols[2]]]);
  ctx.beginPath(); ctx.ellipse(x, cy - s * 0.62, s * 0.5, s * 0.11, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.fillStyle = cols[1]; ctx.beginPath(); ctx.arc(x, cy - s * 0.78, s * 0.11, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,236,210,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, cy - s * 0.62, s * 0.5, s * 0.11, 0, 3.5, 5.4); ctx.stroke();
}
// ---------- 白瓷品茗杯 ----------
function cup(ctx, x, y, s) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,9,4,0.4)';
  ctx.beginPath(); ctx.ellipse(x + s * 0.12, y + s * 0.06, s * 0.9, s * 0.22, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  const body = (c) => { c.moveTo(x - s * 0.78, y - s * 0.7); c.bezierCurveTo(x - s * 0.74, y - s * 0.1, x - s * 0.4, y, x, y); c.bezierCurveTo(x + s * 0.4, y, x + s * 0.74, y - s * 0.1, x + s * 0.78, y - s * 0.7); c.closePath(); };
  ctx.fillStyle = lin(ctx, x - s * 0.8, 0, x + s * 0.8, 0, [[0, '#fbfaf4'], [0.6, '#e6e6dc'], [1, '#b8bcae']]); ctx.beginPath(); body(ctx); ctx.fill();
  ctx.strokeStyle = 'rgba(40,50,50,0.6)'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.fillStyle = lin(ctx, x - s * 0.8, y - s, x + s * 0.8, y - s * 0.5, [[0, '#f4f6f0'], [1, '#d8dcd2']]); ctx.beginPath(); ctx.ellipse(x, y - s * 0.7, s * 0.78, s * 0.2, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.fillStyle = lin(ctx, x - s * 0.6, y - s * 0.8, x + s * 0.6, y - s * 0.6, [[0, '#c79a52'], [1, '#8f6a2c']]); ctx.beginPath(); ctx.ellipse(x, y - s * 0.67, s * 0.64, s * 0.14, 0, 0, 6.2832); ctx.fill();
}
// ---------- 茶烟（轻薄曲线） ----------
function steam(ctx, x, y, h, seed, drift = 1) {
  const rnd = mulberry32(seed), n = makeNoise(seed);
  for (let c = 0; c < 3; c++) {
    let px = x + (c - 1) * 7, py = y;
    for (let i = 0; i < 26; i++) {
      const t = i / 25, ny = y - t * h * (0.7 + c * 0.14), nx = x + (c - 1) * 7 + (Math.sin(t * 4.2 + c * 1.7 + seed) * 16 + (n.v(t * 3, c) - 0.5) * 30) * t * drift;
      softBlob(ctx, nx, ny, 5 + t * 16, 8 + t * 20, '#f6f8f4', 0.06 * (1 - t * 0.6) * (0.6 + rnd() * 0.6), 0);
      inkLine(ctx, [[px, py], [nx, ny]], { w: 1.4 + t * 3, color: '#ffffff', alpha: 0.1 * (1 - t * 0.5), seed: seed + i, jitter: 0.4, taper: 0 });
      px = nx; py = ny;
    }
  }
}
// ---------- 全手工紫砂工具 ----------
function tools(ctx) {
  // 木搭子
  ctx.save(); ctx.translate(1262, 640); ctx.rotate(-0.34);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,9,4,0.42)'; ctx.beginPath(); ctx.roundRect(6, 8, 150, 60, 12); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, 0, 0, 56, [[0, '#c79a62'], [0.5, '#a87644'], [1, '#6e4626']]); ctx.beginPath(); ctx.roundRect(0, 0, 150, 56, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(40,20,8,0.7)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(70,40,18,0.4)'; ctx.lineWidth = 1; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(8, 8 + i * 7); ctx.quadraticCurveTo(75, 4 + i * 7, 142, 9 + i * 7); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,236,200,0.45)'; ctx.fillRect(8, 3, 134, 2.4);
  ctx.restore();
  // 竹拍子
  ctx.save(); ctx.translate(1300, 744); ctx.rotate(-0.3);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,9,4,0.4)'; ctx.beginPath(); ctx.roundRect(6, 7, 190, 44, 8); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, 0, 0, 42, [[0, '#e6cc94'], [0.5, '#c9a668'], [1, '#94743e']]); ctx.beginPath(); ctx.roundRect(0, 0, 190, 42, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,18,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(90,64,30,0.55)'; ctx.lineWidth = 1; for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(i * 24, 2); ctx.lineTo(i * 24, 40); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,246,220,0.5)'; ctx.fillRect(6, 3, 178, 2);
  ctx.restore();
  // 牛角明针
  ctx.save(); ctx.translate(1246, 838); ctx.rotate(-0.16);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,9,4,0.4)'; ctx.beginPath(); ctx.moveTo(5, 6); ctx.lineTo(196, 4); ctx.lineTo(196, 14); ctx.lineTo(5, 18); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, 0, 0, 14, [[0, '#f6efdc'], [0.5, '#e0d2b0'], [1, '#a89874']]);
  ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(190, 0); ctx.quadraticCurveTo(204, 7, 190, 12); ctx.lineTo(0, 14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,56,34,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  // 圆竹规
  ctx.save(); ctx.translate(1216, 928);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,9,4,0.36)'; ctx.beginPath(); ctx.ellipse(8, 9, 62, 26, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.strokeStyle = '#c9a668'; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(0, 0, 60, 25, 0, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = 'rgba(70,48,22,0.7)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0, 64.5, 29.5, 0, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 55.5, 20.5, 0, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,246,220,0.5)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(0, 0, 60, 25, 0, 3.5, 5.6); ctx.stroke();
  ctx.restore();
}
// ---------- 红木茶盘 ----------
function teaTray(ctx) {
  const A = [1404, 640], B = [1866, 628], C = [1900, 800], D = [1424, 818];
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,9,4,0.45)';
  poly(ctx, [[A[0] + 10, A[1] + 14], [B[0] + 12, B[1] + 14], [C[0] + 12, C[1] + 16], [D[0] + 10, D[1] + 16]]); ctx.fill(); ctx.restore();
  quad(ctx, [A, B, C, D], lin(ctx, 0, 630, 0, 820, [[0, '#7a3220'], [0.5, '#5c2315'], [1, '#3a140c']]));
  ctx.save(); poly(ctx, [A, B, C, D]); ctx.clip();
  ctx.strokeStyle = 'rgba(20,8,4,0.5)'; ctx.lineWidth = 2;
  for (let i = 1; i < 12; i++) { const u = i / 12; ctx.beginPath(); ctx.moveTo(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u); ctx.lineTo(D[0] + (C[0] - D[0]) * u, D[1] + (C[1] - D[1]) * u); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = '#2a0e08'; ctx.lineWidth = 3; poly(ctx, [A, B, C, D]); ctx.stroke();
  line(ctx, A, B, 'rgba(236,170,116,0.55)', 1.6); line(ctx, A, D, 'rgba(236,170,116,0.4)', 1.4);
  ctx.fillStyle = lin(ctx, 0, 800, 0, 832, [[0, '#4a1a0e'], [1, '#2a0e08']]); poly(ctx, [[D[0], D[1]], [C[0], C[1]], [C[0], C[1] + 20], [D[0], D[1] + 20]]); ctx.fill();
}

export default {
  async draw(ctx) {
    windowView(ctx); table(ctx);
    cutBlock(ctx, 208, 668, 196, 112, 74, ['#5a3238', '#3c2026', '#70444a', '#2c161b'], 3, 50);
    cutBlock(ctx, 388, 742, 178, 100, 66, ['#b85a34', '#8c3e22', '#cc7448', '#6e2e18'], 5, 36);
    cutBlock(ctx, 236, 838, 186, 96, 70, ['#d4be94', '#b09a6e', '#e4d2aa', '#8f7a52'], 7, 150);
    wheel(ctx, 930, 706, 236, 84, 26);
    shipiao(ctx, 930, 694, 118, ['#6a4634', '#4a2c20', '#2c1810', '#c0906a']);
    tools(ctx);
    teaTray(ctx);
    shuiping(ctx, 1570, 742, 70, ['#a8422a', '#8a2e1c', '#5a1a10', '#f0a070']);
    cup(ctx, 1738, 748, 40); cup(ctx, 1818, 716, 36);
    steam(ctx, 1470, 668, 250, 4, 1); steam(ctx, 1738, 690, 190, 9, 0.8); steam(ctx, 1818, 662, 170, 14, 0.8);
    softBlob(ctx, 960, 470, 1000, 300, '#eef6f2', 0.12, 0, 'screen');
    softBlob(ctx, 1660, 700, 300, 200, '#ffe2bc', 0.12, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 13, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.3, color: '#1e120c' });
  }
};
