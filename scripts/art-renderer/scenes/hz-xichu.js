// 江左补卷录 · 海州楚风 —— 宿迁项王故里 · 苍槐汉阙暮霞（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, cloudBand, tree, foliage, leaf, tileRoof, brickField } from '../lib/gongbi.js';

const W = 1920, H = 1080, HZ = 640, PT = 566, PB = 872, TAU = 6.2832;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };

function sky(ctx) { // 血色与暖金交织的苏北暮霞
  ctx.fillStyle = lin(ctx, 0, 0, 0, HZ + 20, [[0, '#24324e'], [0.25, '#58425f'], [0.48, '#9a4849'], [0.68, '#cf6e3e'], [0.86, '#eeb165'], [1, '#f8d996']]);
  ctx.fillRect(0, 0, W, HZ + 20);
  softBlob(ctx, 1240, 560, 640, 320, '#ffb45a', 0.55, 0, 'screen');
  softBlob(ctx, 1240, 592, 230, 120, '#ffe2a0', 0.7, 0, 'screen');
  ctx.fillStyle = 'rgba(255,238,196,0.92)'; ctx.beginPath(); ctx.arc(1240, 602, 44, 0, TAU); ctx.fill();
  cloudBand(ctx, 520, 210, 760, 90, { color: '#e8865a', alpha: 0.45, line: '#f7d894', lineAlpha: 0.35, seed: 4 });
  cloudBand(ctx, 1450, 150, 640, 80, { color: '#c8604f', alpha: 0.4, line: '#f2c47e', lineAlpha: 0.3, seed: 7 });
  cloudBand(ctx, 960, 380, 900, 70, { color: '#f6b46a', alpha: 0.4, line: '#ffe2a8', lineAlpha: 0.3, seed: 9 });
  cloudBand(ctx, 300, 470, 620, 56, { color: '#f7c67c', alpha: 0.35, line: '#ffe6b4', lineAlpha: 0.25, seed: 11 });
}
function distant(ctx) {
  ctx.beginPath(); ctx.moveTo(-20, HZ + 12);
  for (const p of [[-20, 596], [120, 578], [260, 590], [420, 566], [560, 584], [720, 572], [900, 588], [1080, 574], [1260, 592], [1420, 570], [1600, 586], [1780, 568], [1940, 584]]) ctx.lineTo(p[0], p[1]);
  ctx.lineTo(1940, HZ + 12); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, 560, 0, HZ + 12, [[0, 'rgba(118,70,70,0.78)'], [1, 'rgba(208,130,86,0.62)']]); ctx.fill();
  // 夯土城垣剪影
  ctx.fillStyle = 'rgba(112,78,58,0.88)'; ctx.fillRect(-20, 618, 1960, 34);
  for (let x = 0; x < 1920; x += 26) { ctx.fillRect(x, 608, 15, 12); }
  ctx.fillStyle = lin(ctx, 0, 600, 0, 652, [[0, 'rgba(255,190,110,0.22)'], [1, 'rgba(60,36,24,0.3)']]); ctx.fillRect(-20, 606, 1960, 48);
  ctx.fillStyle = lin(ctx, 0, HZ, 0, PB, [[0, '#9a7450'], [0.3, '#7c5f44'], [1, '#58453a']]); ctx.fillRect(0, HZ + 10, W, PB - HZ);
  mist(ctx, W, [628, 672], { color: '#f3c98c', alpha: 0.5, count: 16, seed: 5, rxMin: 200, rxMax: 520, ryMin: 10, ryMax: 26 });
  for (let i = 0; i < 26; i++) { // 荒草土垄
    const y = HZ + 30 + i * 8.5, x = (i * 137) % 1920;
    inkLine(ctx, [[x - 200, y], [x, y + 2], [x + 260, y - 1]], { w: 1.4, color: '#3a2a1e', alpha: 0.22, seed: 20 + i, jitter: 1 });
  }
}
function platform(ctx) { // 夯土城台
  const path = (c) => { c.moveTo(372, PB); c.lineTo(470, PT); c.lineTo(1450, PT); c.lineTo(1548, PB); c.closePath(); };
  ctx.beginPath(); path(ctx);
  ctx.fillStyle = lin(ctx, 0, PT, 0, PB, [[0, '#a48a66'], [0.3, '#8c7356'], [0.7, '#6c5740'], [1, '#4a3b2b']]); ctx.fill();
  ctx.save(); ctx.clip();
  const rnd = mulberry32(31);
  for (let i = 0; i < 22; i++) {
    const y = PT + 12 + i * 14;
    ctx.strokeStyle = `rgba(40,28,18,${0.25 + rnd() * 0.2})`; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(360, y); ctx.lineTo(1560, y + (rnd() - 0.5) * 3); ctx.stroke();
    ctx.strokeStyle = 'rgba(232,206,160,0.16)'; ctx.beginPath(); ctx.moveTo(360, y + 2); ctx.lineTo(1560, y + 2); ctx.stroke();
    for (let x = 380 + rnd() * 40; x < 1540; x += 60 + rnd() * 80) { ctx.strokeStyle = 'rgba(40,28,18,0.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 14); ctx.stroke(); }
  }
  for (let i = 0; i < 130; i++) { const x = 380 + rnd() * 1160, y = PT + rnd() * 300; ctx.fillStyle = rnd() < 0.5 ? 'rgba(50,34,22,0.16)' : 'rgba(226,198,150,0.12)'; ctx.fillRect(x, y, 2 + rnd() * 5, 20 + rnd() * 90); }
  ctx.fillStyle = lin(ctx, 372, 0, 1548, 0, [[0, 'rgba(40,24,20,0.38)'], [0.4, 'rgba(40,24,20,0)'], [0.8, 'rgba(255,190,110,0.1)'], [1, 'rgba(255,180,100,0.22)']]); ctx.fillRect(360, PT, 1200, 320);
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, PT - 12, 0, PT + 3, [[0, '#bdb9a8'], [1, '#6f6c60']]); ctx.fillRect(456, PT - 12, 1008, 15);
  ctx.strokeStyle = 'rgba(24,18,14,0.6)'; ctx.lineWidth = 1.2; ctx.strokeRect(456.5, PT - 11.5, 1007, 14);
  for (let x = 484; x < 1460; x += 46) { ctx.beginPath(); ctx.moveTo(x, PT - 12); ctx.lineTo(x, PT + 3); ctx.stroke(); }
  inkLine(ctx, [[372, PB], [470, PT]], { w: 2.4, color: '#1c1410', alpha: 0.7, seed: 3, taper: 0.2 });
  inkLine(ctx, [[1548, PB], [1450, PT]], { w: 2.4, color: '#1c1410', alpha: 0.7, seed: 4, taper: 0.2 });
}
function stairs(ctx) { // 高台青石阶
  const n = 14;
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n, ya = PT + (PB - PT) * t0, yb = PT + (PB - PT) * t1, ym = ya + (yb - ya) * 0.45;
    const hw0 = 96 + 62 * t0, hw1 = 96 + 62 * t1;
    poly(ctx, [[960 - hw0, ya], [960 + hw0, ya], [960 + hw1, ym], [960 - hw1, ym]]);
    ctx.fillStyle = lin(ctx, 0, ya, 0, ym, [[0, '#cfcab8'], [1, '#a49e8c']]); ctx.fill();
    poly(ctx, [[960 - hw1, ym], [960 + hw1, ym], [960 + hw1, yb], [960 - hw1, yb]]);
    ctx.fillStyle = lin(ctx, 0, ya, 0, yb, [[0, '#6e695c'], [1, '#474137']]); ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,12,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(960 - hw1, ym); ctx.lineTo(960 + hw1, ym); ctx.stroke();
    const m = 3 + (i % 2);
    for (let k = 1; k < m; k++) { const x = 960 - hw1 + (2 * hw1) * k / m + (i % 2) * 8; ctx.strokeStyle = 'rgba(20,16,12,0.3)'; ctx.beginPath(); ctx.moveTo(x, ym); ctx.lineTo(x, yb); ctx.stroke(); }
  }
  for (const sg of [-1, 1]) {
    poly(ctx, [[960 + sg * 96, PT - 8], [960 + sg * 120, PT - 8], [960 + sg * 184, PB + 6], [960 + sg * 158, PB + 6]]);
    ctx.fillStyle = lin(ctx, 0, PT, 0, PB, [[0, '#b4ae9c'], [1, '#5c564a']]); ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,12,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
}
function cloudQi(ctx, cx, cy, r, seed) { // 汉代云气纹浮雕（纯纹饰，绝无文字）
  ctx.save(); ctx.strokeStyle = 'rgba(30,24,18,0.5)'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
  const rnd = mulberry32(seed);
  for (let i = 0; i < 3; i++) {
    const ox = cx + (i - 1) * r * 0.9, oy = cy + (rnd() - 0.5) * r * 0.8, rr = r * (0.34 + rnd() * 0.14);
    ctx.beginPath();
    for (let k = 0; k <= 40; k++) { const a = k / 40 * 5.2, q = rr * (1 - k / 40 * 0.82), x = ox + Math.cos(a) * q, y = oy + Math.sin(a) * q * 0.8; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
    ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(cx - r, cy + r * 0.3); ctx.quadraticCurveTo(cx, cy + r * 0.9, cx + r, cy + r * 0.2); ctx.stroke();
  ctx.restore();
}
function que(ctx, x, y, s, flip, seed) { // 汉式母子石阙（x,y = 阙基中心）
  ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
  const stone = (x0, x1, y0, y1) => {
    ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0 + (x1 - x0) * 0.06, y0); ctx.lineTo(x1 - (x1 - x0) * 0.06, y0); ctx.lineTo(x1, y1); ctx.closePath();
    ctx.fillStyle = lin(ctx, x0, 0, x1, 0, [[0, '#8f8a7c'], [0.35, '#a5a08e'], [0.7, '#77725f'], [1, '#4c483c']]); ctx.fill();
    ctx.save(); ctx.clip();
    const rnd = mulberry32(seed + x0);
    for (let yy = y0 + 14; yy < y1; yy += 26) {
      ctx.strokeStyle = 'rgba(24,20,16,0.45)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0 - 4, yy); ctx.lineTo(x1 + 4, yy); ctx.stroke();
      ctx.strokeStyle = 'rgba(236,226,200,0.2)'; ctx.beginPath(); ctx.moveTo(x0 - 4, yy + 2); ctx.lineTo(x1 + 4, yy + 2); ctx.stroke();
    }
    for (let i = 0; i < 40; i++) { ctx.fillStyle = rnd() < 0.5 ? 'rgba(40,32,24,0.16)' : 'rgba(232,220,190,0.12)'; ctx.fillRect(x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), 2 + rnd() * 4, 10 + rnd() * 50); }
    ctx.restore();
    ctx.strokeStyle = 'rgba(20,16,12,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  };
  stone(44, 100, -150, 0); // 子阙
  stone(-46, 46, -232, 0); // 母阙
  cloudQi(ctx, 0, -150, 30, seed); cloudQi(ctx, 72, -88, 18, seed + 5);
  ctx.fillStyle = lin(ctx, -60, 0, 60, 0, [[0, '#6b6658'], [1, '#3b382f']]); ctx.fillRect(-58, -250, 116, 18);
  ctx.strokeStyle = 'rgba(20,16,12,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(-57.5, -249.5, 115, 17);
  for (let i = -3; i <= 3; i++) { ctx.fillStyle = 'rgba(232,222,196,0.24)'; ctx.fillRect(i * 15 - 4, -248, 8, 14); }
  ctx.fillStyle = lin(ctx, 38, 0, 106, 0, [[0, '#5e5a4d'], [1, '#33302a']]); ctx.fillRect(40, -166, 66, 16);
  ctx.strokeRect(40.5, -165.5, 65, 15);
  tileRoof(ctx, [[-52, -288], [52, -288], [86, -250], [-86, -250]], { rows: 5, seed: seed + 1, color: '#3a4046', light: '#9aa2a6' });
  ctx.fillStyle = '#2c3136';
  for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sg * 86, -250); ctx.quadraticCurveTo(sg * 94, -254, sg * 99, -264); ctx.quadraticCurveTo(sg * 90, -257, sg * 78, -256); ctx.closePath(); ctx.fill(); }
  tileRoof(ctx, [[48, -192], [96, -192], [120, -166], [32, -166]], { rows: 4, seed: seed + 2, color: '#353b41', light: '#8f979b' });
  ctx.restore();
}
function ding(ctx, x, y, s) { // 青铜三足大圆鼎
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = lin(ctx, -100, 0, 100, 0, [[0, '#8d887a'], [1, '#4f4b40']]); ctx.fillRect(-96, -12, 192, 14);
  ctx.strokeStyle = 'rgba(20,16,12,0.6)'; ctx.lineWidth = 1.2; ctx.strokeRect(-95.5, -11.5, 191, 13);
  ctx.fillStyle = '#2f3e38'; ctx.beginPath(); ctx.moveTo(-10, -40); ctx.lineTo(10, -40); ctx.lineTo(7, -12); ctx.lineTo(-7, -12); ctx.closePath(); ctx.fill();
  for (const fx of [-52, 52]) {
    ctx.beginPath(); ctx.moveTo(fx - 13, -52); ctx.quadraticCurveTo(fx - 10, -30, fx - 8, -12); ctx.lineTo(fx + 8, -12); ctx.quadraticCurveTo(fx + 10, -30, fx + 13, -52); ctx.closePath();
    ctx.fillStyle = lin(ctx, fx - 13, 0, fx + 13, 0, [[0, '#7c8a6c'], [0.4, '#4f6355'], [1, '#27332e']]); ctx.fill();
    ctx.strokeStyle = 'rgba(14,18,16,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  const belly = (c) => { c.moveTo(-82, -118); c.bezierCurveTo(-88, -70, -60, -44, 0, -44); c.bezierCurveTo(60, -44, 88, -70, 82, -118); c.closePath(); };
  ctx.beginPath(); belly(ctx);
  ctx.fillStyle = lin(ctx, -84, 0, 84, 0, [[0, '#8f9a74'], [0.3, '#5f7a66'], [0.65, '#3d5248'], [1, '#1f2b27']]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(20,28,24,0.36)'; ctx.fillRect(-90, -104, 180, 26);
  ctx.strokeStyle = 'rgba(206,190,130,0.55)'; ctx.lineWidth = 1.3;
  for (let i = 0; i < 12; i++) { const bx = -84 + i * 14; ctx.beginPath(); ctx.moveTo(bx, -80); ctx.lineTo(bx, -102); ctx.lineTo(bx + 11, -102); ctx.lineTo(bx + 11, -86); ctx.lineTo(bx + 4, -86); ctx.lineTo(bx + 4, -95); ctx.lineTo(bx + 8, -95); ctx.stroke(); }
  const rnd = mulberry32(77);
  for (let i = 0; i < 60; i++) { ctx.fillStyle = rnd() < 0.6 ? 'rgba(72,128,108,0.22)' : 'rgba(24,32,28,0.25)'; ctx.beginPath(); ctx.arc(-80 + rnd() * 160, -116 + rnd() * 70, Math.max(0.5, 1 + rnd() * 4), 0, TAU); ctx.fill(); }
  softBlob(ctx, -46, -92, 30, 40, '#ffe2a6', 0.35, 0.2, 'screen');
  ctx.restore();
  ctx.strokeStyle = 'rgba(12,16,14,0.75)'; ctx.lineWidth = 1.6; ctx.beginPath(); belly(ctx); ctx.stroke();
  ctx.fillStyle = lin(ctx, -90, 0, 90, 0, [[0, '#a3ad86'], [0.4, '#5d7866'], [1, '#25302b']]);
  ctx.beginPath(); ctx.ellipse(0, -118, 88, 11, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(14,20,18,0.72)'; ctx.beginPath(); ctx.ellipse(0, -118, 76, 7.5, 0, 0, TAU); ctx.fill();
  for (const ex of [-58, 58]) {
    ctx.beginPath(); ctx.rect(ex - 15, -154, 30, 36); ctx.rect(ex - 7, -146, 14, 24);
    ctx.fillStyle = lin(ctx, ex - 15, 0, ex + 15, 0, [[0, '#97a27c'], [1, '#2b3732']]); ctx.fill('evenodd');
    ctx.strokeStyle = 'rgba(12,16,14,0.75)'; ctx.lineWidth = 1.2; ctx.strokeRect(ex - 15, -154, 30, 36);
  }
  ctx.restore();
}
function locust(ctx) { // 项王手植古槐
  tree(ctx, [[300, 934], [292, 800], [312, 680], [302, 560], [332, 470], [402, 400]], 150, 62, { color: '#4b3b2d', bark: '#1c140e', seed: 5, barkN: 170, outline: 1.6, light: '#cfa56a' });
  const rnd = mulberry32(88);
  for (let i = 0; i < 18; i++) {
    const t = rnd(), x = 300 + (rnd() - 0.5) * 110 * (1 - t * 0.5), y0 = 900 - t * 460, L = 40 + rnd() * 90;
    inkLine(ctx, [[x, y0], [x + (rnd() - 0.5) * 14, y0 - L * 0.5], [x + (rnd() - 0.5) * 20, y0 - L]], { w: 1.4 + rnd() * 1.6, color: '#17110c', alpha: 0.55, seed: 90 + i, jitter: 0.8, press: 1 });
  }
  const branches = [
    [[332, 470], [420, 400], [520, 362], [600, 372], [660, 350]],
    [[402, 400], [470, 320], [560, 272], [640, 252]],
    [[302, 560], [222, 470], [142, 420], [62, 430]],
    [[312, 680], [400, 622], [490, 604], [580, 566]],
    [[332, 470], [300, 360], [242, 280], [162, 250]],
    [[520, 362], [570, 420], [630, 432]],
  ];
  branches.forEach((b, i) => tree(ctx, b, 46 - i * 4, 10, { color: '#453629', bark: '#1c140e', seed: 30 + i, barkN: 50, outline: 1 }));
  const clusters = [[560, 296, 190, 116], [430, 258, 180, 108], [204, 300, 190, 118], [640, 440, 140, 76], [122, 420, 150, 90], [330, 190, 150, 90], [600, 250, 130, 70]];
  clusters.forEach((c, i) => foliage(ctx, c[0], c[1], c[2], c[3], { count: 160, palette: ['#2c4a2e', '#4a6b38', '#7f8a3c', '#c79a3e', '#e6c56a'], size: [7, 15], seed: 40 + i, vein: 0.12, bias: 0.6, type: 'oval' }));
}
function leaves(ctx) { // 暮风卷起的枯叶
  const rnd = mulberry32(53), cols = ['#c79a3e', '#a86d3b', '#e6c56a', '#8a5a2c'];
  for (const p of [[820, 470, 9, 0.6], [880, 610, 11, -0.4], [1010, 520, 10, 1.2], [1120, 700, 12, 0.3], [740, 760, 12, -0.9], [1260, 640, 10, 0.8], [930, 812, 13, 0.2], [1060, 838, 12, -0.5]]) {
    leaf(ctx, p[0], p[1], p[3] * 0 + 13, p[3], cols[Math.floor(rnd() * cols.length)], { type: 'oval', vein: 0.2, shade: 0.2 });
  }
  for (let i = 0; i < 22; i++) {
    const x = 700 + rnd() * 620, y = 884 + rnd() * 180;
    leaf(ctx, x, y, 9 + rnd() * 7, rnd() * TAU, cols[Math.floor(rnd() * cols.length)], { type: 'oval', vein: 0.15, shade: 0.25, alpha: 0.85 });
  }
}
export default {
  async draw(ctx) {
    sky(ctx); distant(ctx); platform(ctx); stairs(ctx);
    que(ctx, 700, PT - 12, 0.9, 1, 11); que(ctx, 1220, PT - 12, 0.9, -1, 17);
    ding(ctx, 960, PT - 12, 0.86);
    brickField(ctx, (u, v) => { const y = PB + v * (H - PB), k = 1 + v * 0.5; return [960 + (u - 0.5) * 2100 * k, y]; }, 16, 6, { palette: ['#6b5a48', '#5d4e3e', '#75644f', '#4f4336', '#65564a'], seed: 12, mortar: '#33291f', gap: 0.06, speck: 0.6, edgeLight: 0.25 });
    locust(ctx); leaves(ctx);
    softBlob(ctx, 1240, 700, 520, 160, '#ffb868', 0.14, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 31, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.7, strength: 0.52, color: '#17110c' });
  },
};
