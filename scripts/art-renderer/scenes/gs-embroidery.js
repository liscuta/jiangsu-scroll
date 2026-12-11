// 江左补卷录 · 悬桥巷绣坊 —— 苏绣绷架与劈丝案头空镜（画面无人物、无任何文字）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade, mixHex } from '../lib/paper.js';
import { softBlob, mist, inkLine, wash, leaf, rain, lightBeam } from '../lib/gongbi.js';

const W = 1920, H = 1080;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const ln = (ctx, a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
const OX = 730, OY = 236, A1 = 1.0343, B1 = -0.0314, C1 = 0.0815, D1 = 1.0481;
const S = (x, y) => [OX + A1 * x + C1 * y, OY + B1 * x + D1 * y];

// 丝线平绣：底色 + 平行丝理微笔触（带丝绸定向高光）
function stitch(ctx, pathFn, bb, ang, color, o = {}) {
  const { gap = 2.3, seed = 1, w = 1.5 } = o;
  const rnd = mulberry32(seed);
  ctx.save(); ctx.beginPath(); pathFn(ctx); ctx.clip();
  ctx.fillStyle = color; ctx.fillRect(bb[0], bb[1], bb[2], bb[3]);
  ctx.translate(bb[0] + bb[2] / 2, bb[1] + bb[3] / 2); ctx.rotate(ang);
  const R = Math.hypot(bb[2], bb[3]) / 2 + 6;
  for (let y = -R; y < R; y += gap) {
    let x = -R;
    while (x < R) {
      const L = 14 + rnd() * 22, a = rnd();
      ctx.strokeStyle = a < 0.42 ? 'rgba(255,255,255,' + (0.1 + rnd() * 0.34) + ')' : (a < 0.8 ? 'rgba(18,28,38,' + (0.05 + rnd() * 0.16) + ')' : 'rgba(255,248,220,' + (0.2 + rnd() * 0.3) + ')');
      ctx.lineWidth = w * (0.7 + rnd() * 0.6);
      ctx.beginPath(); ctx.moveTo(x, y + (rnd() - 0.5) * 0.7); ctx.lineTo(x + L - 1.4, y + (rnd() - 0.5) * 0.7); ctx.stroke();
      x += L;
    }
  }
  ctx.restore();
}

function room(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, W, 0, [[0, '#33383a'], [0.4, '#3b3833'], [0.75, '#463a2e'], [1, '#4d3a28']]);
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = lin(ctx, 0, 560, 0, 700, [[0, 'rgba(30,22,16,0.3)'], [1, 'rgba(18,12,8,0.6)']]); ctx.fillRect(0, 560, W, 140);
  ln(ctx, [0, 560], [W, 560], 'rgba(16,10,6,0.6)', 3);
  ln(ctx, [0, 563], [W, 563], 'rgba(190,150,110,0.22)', 1.2);
  softBlob(ctx, 520, 280, 760, 460, '#a8c4c4', 0.26, 0, 'screen');
  softBlob(ctx, 1700, 420, 620, 460, '#ffb46a', 0.3, 0, 'screen');
}

function windowView(ctx) {
  const x0 = 168, y0 = 64, x1 = 1000, y1 = 452;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#c2d4d2'], [0.6, '#d2e0dc'], [1, '#b4c8c6']]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.fillStyle = '#e7ece7'; ctx.fillRect(x0, 300, x1 - x0, 152);
  ctx.fillStyle = 'rgba(120,140,138,0.2)'; ctx.fillRect(x0, 410, x1 - x0, 42);
  ctx.fillStyle = '#4c595f'; ctx.fillRect(x0, 282, x1 - x0, 20);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(20,26,30,0.38)'; ctx.fillRect(x0 + i * 22, 284, 2, 18); ctx.fillStyle = '#8d999c'; ctx.beginPath(); ctx.arc(x0 + i * 22 + 11, 302, 4, 0, 6.2832); ctx.fill(); }
  const rnd = mulberry32(17);
  for (const [sx, lean] of [[300, 0.06], [392, -0.04], [486, 0.08], [860, -0.05]]) {
    let y = y1 + 10, x = sx, seg = 0;
    while (y > y0 - 10) {
      const L = 58 + rnd() * 26, x2 = x + lean * L;
      ctx.strokeStyle = seg % 2 ? '#5f8a62' : '#6c9a6c'; ctx.lineWidth = 7 - seg * 0.25;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y - L); ctx.stroke();
      ctx.strokeStyle = 'rgba(30,50,34,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x2 - 4, y - L); ctx.lineTo(x2 + 4, y - L); ctx.stroke();
      x = x2; y -= L + 2; seg++;
    }
  }
  for (let i = 0; i < 96; i++) {
    const bx = 250 + rnd() * 330 + (rnd() < 0.3 ? 520 : 0), by = y0 + 30 + rnd() * 300, a = (rnd() < 0.5 ? 1 : -1) * (0.9 + rnd() * 0.7) + Math.PI;
    leaf(ctx, bx, by, 34 + rnd() * 26, a, ['#3f6b4a', '#4f7d55', '#5d8c5e', '#2f5a40'][i % 4], { type: 'bamboo', vein: 0.25, shade: 0 });
  }
  mist(ctx, W, [200, 420], { color: '#e6efeb', alpha: 0.42, count: 14, seed: 3, x0: x0, x1: x1, rxMin: 120, rxMax: 320, ryMin: 12, ryMax: 36 });
  rain(ctx, W, 460, { count: 170, angle: 0.2, len: [30, 80], alpha: 0.36, color: '#f4f8f6', seed: 5 });
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  const step = 62, bars = [];
  for (let k = -12; k < 26; k++) { bars.push([x0 + k * step, y0, x0 + k * step + (y1 - y0), y1]); bars.push([x0 + k * step, y0, x0 + k * step - (y1 - y0), y1]); }
  for (const b of bars) { ctx.strokeStyle = '#1d130e'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[2], b[3]); ctx.stroke(); }
  for (const b of bars) { ctx.strokeStyle = '#4f382a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(b[0] - 1.5, b[1]); ctx.lineTo(b[2] - 1.5, b[3]); ctx.stroke(); }
  for (const b of bars) { ctx.strokeStyle = 'rgba(200,170,130,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(b[0] - 3, b[1]); ctx.lineTo(b[2] - 3, b[3]); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = '#241812'; ctx.lineWidth = 22; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
  ctx.strokeStyle = '#4a3426'; ctx.lineWidth = 3; ctx.strokeRect(x0 - 9, y0 - 9, x1 - x0 + 18, y1 - y0 + 18);
  ctx.strokeStyle = 'rgba(200,170,130,0.3)'; ctx.lineWidth = 1; ctx.strokeRect(x0 - 11.5, y0 - 11.5, x1 - x0 + 23, y1 - y0 + 23);
  ctx.fillStyle = '#2c1d14'; ctx.fillRect(x0 - 30, y1 + 11, x1 - x0 + 60, 14);
  ln(ctx, [x0 - 30, y1 + 11], [x1 + 30, y1 + 11], 'rgba(200,170,130,0.35)', 1.2);
  lightBeam(ctx, [[x0 + 40, y0 + 30], [x1 - 60, y0 + 30], [1500, 900], [560, 900]], '#cfe4e2', 0.16, { blur: 40, comp: 'screen' });
}

function table(ctx) {
  ctx.fillStyle = lin(ctx, 0, 690, 0, H, [[0, '#4a2e20'], [0.3, '#3a2217'], [1, '#24140d']]);
  ctx.fillRect(0, 690, W, H - 690);
  const rnd = mulberry32(9);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 690, W, H - 690); ctx.clip();
  for (let i = 0; i < 170; i++) {
    const y = 696 + rnd() * 380, x = rnd() * W, L = 120 + rnd() * 520;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(20,10,6,' + (0.1 + rnd() * 0.22) + ')' : 'rgba(190,130,90,' + (0.04 + rnd() * 0.1) + ')';
    ctx.lineWidth = 0.8 + rnd() * 1.4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + L * 0.3, y + (rnd() - 0.5) * 8, x + L * 0.7, y + (rnd() - 0.5) * 8, x + L, y + (rnd() - 0.5) * 4); ctx.stroke();
  }
  ctx.restore();
  ln(ctx, [0, 690], [W, 690], 'rgba(214,164,112,0.6)', 2);
  ln(ctx, [0, 692.5], [W, 692.5], 'rgba(10,6,4,0.65)', 2);
}

// 红木绷架 + 素绫底
function frame(ctx) {
  const o = 28;
  const c = [S(-o, -o), S(700 + o, -o), S(700 + o, 540 + o), S(-o, 540 + o)];
  poly(ctx, c); ctx.fillStyle = lin(ctx, c[0][0], 0, c[1][0], 0, [[0, '#5a3423'], [0.5, '#46281b'], [1, '#2e1810']]); ctx.fill();
  ctx.strokeStyle = '#1a0d08'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(214,164,112,0.35)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(c[0][0] + 2, c[0][1] + 3); ctx.lineTo(c[1][0] - 2, c[1][1] + 3); ctx.stroke();
  const q = [S(0, 0), S(700, 0), S(700, 540), S(0, 540)];
  poly(ctx, q); ctx.fillStyle = lin(ctx, q[0][0], q[0][1], q[2][0], q[2][1], [[0, '#f1e9d4'], [0.6, '#ece3cc'], [1, '#e2d8bd']]); ctx.fill();
  ctx.save(); poly(ctx, q); ctx.clip();
  const rnd = mulberry32(3);
  for (let i = 0; i < 260; i++) { const x = 0 + rnd() * 700, y = rnd() * 540; ctx.strokeStyle = 'rgba(150,130,96,' + (0.04 + rnd() * 0.07) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 + rnd() * 40, y + (rnd() - 0.5) * 2); ctx.stroke(); }
  for (let i = 0; i < 200; i++) { const x = rnd() * 700, y = rnd() * 540; ctx.strokeStyle = 'rgba(150,130,96,' + (0.04 + rnd() * 0.06) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 2, y + 26 + rnd() * 30); ctx.stroke(); }
  ctx.restore();
}

function frameTop(ctx) {
  const q = [S(0, 0), S(700, 0), S(700, 540), S(0, 540)];
  ctx.strokeStyle = 'rgba(20,10,6,0.55)'; ctx.lineWidth = 3; poly(ctx, q); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,244,214,0.25)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(q[3][0] + 3, q[3][1] - 3); ctx.lineTo(q[2][0] - 3, q[2][1] - 3); ctx.stroke();
  // 绷架立柱与底座
  for (const u of [40, 660]) {
    const a = S(u, 568), b = [a[0] - 6, a[1] + 78];
    ctx.fillStyle = lin(ctx, a[0] - 16, 0, a[0] + 16, 0, [[0, '#5a3423'], [0.4, '#3d2216'], [1, '#24120b']]);
    ctx.fillRect(a[0] - 13, a[1] - 6, 26, 84);
    ctx.fillStyle = '#2a160e'; ctx.beginPath(); ctx.ellipse(b[0] + 6, b[1], 40, 9, 0, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(214,164,112,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0] - 10, a[1]); ctx.lineTo(a[0] - 10, a[1] + 76); ctx.stroke();
  }
}

// 苏绣画心：《江南烟雨亭桥图》（左 68% 已绣，右 32% 淡墨粉本）
function embroideryArt(ctx) {
  ctx.save(); ctx.transform(A1, B1, C1, D1, OX, OY);
  ctx.beginPath(); ctx.rect(0, 0, 700, 540); ctx.clip();
  const rnd = mulberry32(23);
  const ex = (y) => 468 + 20 * Math.sin(y / 66) + 12 * Math.sin(y / 21 + 1.3);
  const done = (c) => { c.moveTo(0, 0); c.lineTo(ex(0), 0); for (let y = 6; y <= 540; y += 6) c.lineTo(ex(y), y); c.lineTo(0, 540); c.closePath(); };
  const ridge = (pts, base) => (c) => { c.moveTo(pts[0][0], base); for (const p of pts) c.lineTo(p[0], p[1]); c.lineTo(pts[pts.length - 1][0], base); c.closePath(); };
  ctx.save(); ctx.beginPath(); done(ctx); ctx.clip();
  stitch(ctx, (c) => c.rect(0, 0, 700, 300), [0, 0, 700, 300], 0.03, '#d3e4e1', { seed: 1, gap: 2.4 });
  stitch(ctx, (c) => c.rect(0, 290, 700, 250), [0, 290, 700, 250], 0, '#9cc1c2', { seed: 2 });
  // 层叠青绿远山
  const M = [
    [[[-10, 150], [60, 96], [130, 128], [210, 78], [290, 132], [370, 104], [450, 140], [520, 110], [600, 150]], '#9cc4bd', 3],
    [[[-10, 190], [80, 142], [160, 176], [250, 128], [340, 182], [430, 150], [520, 190]], '#6ea59a', 4],
    [[[-10, 232], [90, 190], [190, 220], [290, 176], [390, 226], [480, 200]], '#3f7a84', 5]];
  for (const [pts, col, sd] of M) {
    stitch(ctx, ridge(pts, 300), [0, 60, 700, 240], -0.5, col, { seed: sd, gap: 2.2 });
    inkLine(ctx, pts, { w: 1.6, color: '#2c5560', alpha: 0.7, seed: sd + 20, jitter: 0.4, taper: 0.3 });
  }
  // 水波
  for (let i = 0; i < 40; i++) { const y = 300 + i * 6, x = rnd() * 460; inkLine(ctx, [[x, y], [x + 30, y - 2], [x + 60, y + 1], [x + 96, y]], { w: 1.3, color: i % 3 ? '#eaf4f0' : '#4f8a94', alpha: 0.75, seed: i + 40, jitter: 0.3 }); }
  // 粉墙黛瓦临水亭阁
  stitch(ctx, (c) => c.rect(36, 206, 200, 94), [36, 206, 200, 94], 0, '#f4f1e6', { seed: 6 });
  stitch(ctx, (c) => { c.moveTo(22, 210); c.lineTo(252, 210); c.lineTo(226, 172); c.lineTo(48, 172); c.closePath(); }, [22, 172, 230, 40], -0.06, '#3a474c', { seed: 7 });
  inkLine(ctx, [[22, 210], [252, 210]], { w: 2, color: '#22292c', alpha: 0.9, seed: 8, taper: 0.1 });
  inkLine(ctx, [[48, 172], [226, 172]], { w: 3, color: '#22292c', alpha: 0.9, seed: 9, taper: 0.1 });
  for (const x of [66, 116, 166]) { ctx.fillStyle = '#4a3222'; ctx.fillRect(x, 232, 22, 46); ctx.strokeStyle = '#2a1c12'; ctx.lineWidth = 1; ctx.strokeRect(x, 232, 22, 46); }
  // 水榭亭
  const px = 300, py = 236;
  stitch(ctx, (c) => { c.moveTo(px - 62, py); c.lineTo(px + 62, py); c.lineTo(px + 62, py + 66); c.lineTo(px - 62, py + 66); c.closePath(); }, [px - 62, py, 124, 66], 0, '#efe9d6', { seed: 10 });
  stitch(ctx, (c) => { c.moveTo(px - 92, py + 6); c.quadraticCurveTo(px - 60, py - 6, px - 40, py - 22); c.lineTo(px + 40, py - 22); c.quadraticCurveTo(px + 60, py - 6, px + 92, py + 6); c.quadraticCurveTo(px + 60, py + 12, px + 50, py + 12); c.lineTo(px - 50, py + 12); c.quadraticCurveTo(px - 60, py + 12, px - 92, py + 6); c.closePath(); }, [px - 92, py - 22, 184, 36], -0.04, '#34424a', { seed: 11 });
  inkLine(ctx, [[px - 40, py - 22], [px + 40, py - 22]], { w: 3, color: '#1f272b', alpha: 0.95, seed: 12, taper: 0.1 });
  for (const s of [-1, 1]) { ctx.strokeStyle = '#1f272b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + s * 40, py - 22); ctx.quadraticCurveTo(px + s * 52, py - 34, px + s * 44, py - 44); ctx.stroke(); }
  for (const dx of [-46, -16, 16, 46]) { ctx.fillStyle = '#8e3222'; ctx.fillRect(px + dx - 3, py + 12, 6, 54); }
  ctx.strokeStyle = '#6a2418'; ctx.lineWidth = 1.4; ctx.strokeRect(px - 50, py + 22, 100, 34);
  for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(px - 50 + i * 16.6, py + 22); ctx.lineTo(px - 50 + i * 16.6, py + 56); ctx.stroke(); }
  // 弧形拱桥 + 水中倒影
  const bx0 = 380, bx1 = 620, btop = 250, bbase = 302;
  const br = (c) => { c.moveTo(bx0, bbase); c.quadraticCurveTo((bx0 + bx1) / 2, btop - 60, bx1, bbase); c.lineTo(bx1 - 20, bbase); c.arc((bx0 + bx1) / 2, bbase, 60, 0, Math.PI, true); c.closePath(); };
  stitch(ctx, br, [bx0, btop - 60, bx1 - bx0, 120], 0.2, '#b7c0b6', { seed: 13 });
  inkLine(ctx, [[bx0, bbase], [(bx0 + bx1) / 2 - 60, btop - 20], [(bx0 + bx1) / 2, btop - 30], [(bx0 + bx1) / 2 + 60, btop - 20], [bx1, bbase]], { w: 2.2, color: '#3a4744', alpha: 0.9, seed: 14, taper: 0.2 });
  ctx.save(); ctx.globalAlpha = 0.5; stitch(ctx, (c) => { c.moveTo(bx0, bbase); c.quadraticCurveTo((bx0 + bx1) / 2, bbase + 60, bx1, bbase); c.lineTo(bx1 - 20, bbase); c.arc((bx0 + bx1) / 2, bbase, 60, 0, Math.PI); c.closePath(); }, [bx0, bbase, bx1 - bx0, 64], 0.2, '#7c9a96', { seed: 15 }); ctx.restore();
  // 垂丝柳
  for (let i = 0; i < 26; i++) {
    const x0 = 10 + rnd() * 210, L = 90 + rnd() * 170, sw = (rnd() - 0.5) * 40;
    const sp = []; for (let k = 0; k <= 12; k++) { const t = k / 12; sp.push([x0 + sw * t * t, -4 + L * t]); }
    inkLine(ctx, sp, { w: 1.1, color: '#4f7d55', alpha: 0.85, seed: i + 60, jitter: 0.4, taper: 0.6 });
    for (let k = 2; k <= 12; k++) leaf(ctx, sp[k][0], sp[k][1], 6 + rnd() * 4, (k % 2 ? 0.5 : -0.5) + Math.PI + (rnd() - 0.5) * 0.4, ['#3f6b4a', '#5d8c5e', '#7fae7a'][k % 3], { type: 'bamboo', vein: 0, shade: 0 });
  }
  // 荷叶与重瓣荷花
  const lotus = (x, y, r, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s * 0.42);
    stitch(ctx, (c) => c.arc(0, 0, r, 0, 6.2832), [-r, -r, r * 2, r * 2], 0.4, '#3f7a58', { seed: 70 + (x | 0), gap: 2.2 });
    ctx.strokeStyle = 'rgba(20,50,34,0.6)'; ctx.lineWidth = 1;
    for (let a = 0; a < 6.28; a += 0.45) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(226,242,230,0.55)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, r, 3.4, 5.6); ctx.stroke();
    ctx.restore();
  };
  lotus(96, 420, 62, 1); lotus(210, 468, 54, 1); lotus(150, 372, 40, 1); lotus(300, 420, 46, 1);
  const bloom = (x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let i = 0; i < 9; i++) {
      const a = -1.2 + i * 0.3, L = 30 - Math.abs(i - 4) * 2.2;
      ctx.save(); ctx.rotate(a);
      stitch(ctx, (c) => { c.moveTo(0, 0); c.quadraticCurveTo(9, -L * 0.5, 0, -L); c.quadraticCurveTo(-9, -L * 0.5, 0, 0); }, [-10, -L, 20, L], Math.PI / 2, i % 2 ? '#f6d3dc' : '#fbeaf0', { seed: 90 + i, gap: 1.8, w: 1.2 });
      ctx.strokeStyle = 'rgba(196,96,128,0.6)'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(9, -L * 0.5, 0, -L); ctx.quadraticCurveTo(-9, -L * 0.5, 0, 0); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#e9c35a'; ctx.beginPath(); ctx.arc(0, -4, 4, 0, 6.2832); ctx.fill();
    ctx.restore();
  };
  bloom(170, 400, 1.1); bloom(250, 440, 0.9); bloom(110, 356, 0.8);
  // 两尾锦鲤
  const koi = (x, y, s, rot, col, spot) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const body = (c) => { c.moveTo(-34, 0); c.bezierCurveTo(-20, -13, 14, -12, 30, 0); c.bezierCurveTo(14, 12, -20, 13, -34, 0); c.closePath(); };
    stitch(ctx, body, [-34, -13, 64, 26], 0, col, { seed: 120 + (x | 0), gap: 1.8, w: 1.2 });
    ctx.fillStyle = spot; ctx.beginPath(); ctx.ellipse(-8, -3, 9, 5, 0.3, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.ellipse(10, 3, 6, 3.6, -0.2, 0, 6.2832); ctx.fill();
    ctx.fillStyle = mixHex(col, '#ffffff', 0.4);
    ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-52, -14, -58, -4); ctx.quadraticCurveTo(-48, 0, -58, 8); ctx.quadraticCurveTo(-50, 12, -34, 0); ctx.fill();
    ctx.fillStyle = mixHex(col, '#ffffff', 0.25);
    ctx.beginPath(); ctx.moveTo(-6, -11); ctx.quadraticCurveTo(-2, -24, 8, -22); ctx.quadraticCurveTo(6, -13, 4, -10); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-4, 11); ctx.quadraticCurveTo(0, 22, 9, 20); ctx.quadraticCurveTo(7, 13, 4, 10); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-30, -3); ctx.quadraticCurveTo(0, -9, 26, -1); ctx.stroke();
    ctx.fillStyle = '#1c1410'; ctx.beginPath(); ctx.arc(24, -2, 1.8, 0, 6.2832); ctx.fill();
    ctx.restore();
  };
  koi(348, 468, 1.0, -0.25, '#d8452e', '#262220'); koi(418, 420, 0.85, 2.7, '#f1e6da', '#c8452e');
  ctx.restore();
  // 推进边缘的羽化针脚
  for (let y = 4; y < 540; y += 5) {
    const e = ex(y), n = 3 + Math.floor(rnd() * 4);
    for (let i = 0; i < n; i++) {
      const L = 6 + rnd() * 22, x = e - 6 + rnd() * 30;
      ctx.strokeStyle = (rnd() < 0.5 ? 'rgba(255,255,255,' : 'rgba(40,60,70,') + (0.14 + rnd() * 0.3) + ')';
      ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y + (rnd() - 0.5) * 2); ctx.lineTo(x + L, y + (rnd() - 0.5) * 2); ctx.stroke();
    }
  }
  // 右侧未绣：极淡工笔粉本底稿
  const draft = 'rgba(64,66,76,0.3)';
  inkLine(ctx, [[470, 152], [520, 118], [570, 146], [620, 112], [670, 148], [700, 130]], { w: 1.1, color: draft, alpha: 1, seed: 201, jitter: 0.5 });
  inkLine(ctx, [[480, 196], [540, 164], [600, 192], [660, 168], [700, 186]], { w: 1, color: draft, alpha: 1, seed: 202, jitter: 0.5 });
  inkLine(ctx, [[470, 300], [560, 296], [640, 302], [700, 298]], { w: 1, color: draft, alpha: 0.8, seed: 203, jitter: 0.5 });
  // 飞燕
  for (const [sx, sy, s] of [[540, 76, 1], [600, 58, 0.8], [650, 96, 0.7]]) {
    ctx.save(); ctx.translate(sx, sy); ctx.scale(s, s); ctx.strokeStyle = 'rgba(64,66,76,0.42)'; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-12, -5); ctx.quadraticCurveTo(-4, -1, 0, 2); ctx.quadraticCurveTo(4, -2, 12, -6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(-3, 9); ctx.moveTo(0, 2); ctx.lineTo(3, 9); ctx.stroke();
    ctx.restore();
  }
  // 亭檐粉本线
  inkLine(ctx, [[560, 232], [600, 218], [640, 232]], { w: 1.1, color: draft, alpha: 1, seed: 210, jitter: 0.3 });
  inkLine(ctx, [[566, 236], [566, 292]], { w: 1, color: draft, alpha: 1, seed: 211, jitter: 0.3 });
  inkLine(ctx, [[634, 236], [634, 292]], { w: 1, color: draft, alpha: 1, seed: 212, jitter: 0.3 });
  inkLine(ctx, [[548, 226], [652, 226]], { w: 1, color: draft, alpha: 0.9, seed: 213, jitter: 0.3 });
  for (let i = 0; i < 12; i++) { const y = 330 + i * 16, x = 480 + rnd() * 180; inkLine(ctx, [[x, y], [x + 26, y - 2], [x + 52, y + 1]], { w: 0.9, color: 'rgba(64,66,76,0.2)', alpha: 1, seed: 220 + i, jitter: 0.3 }); }
  ctx.restore();
}

// 绣针 + 碧青丝线
function needle(ctx) {
  const tip = S(476, 404), eye = [tip[0] + 92, tip[1] - 96];
  // 丝线：自针尾柔顺垂落至案面
  const th = [[eye[0], eye[1]], [eye[0] + 46, eye[1] + 40], [eye[0] + 78, eye[1] + 130], [eye[0] + 44, eye[1] + 226], [eye[0] - 30, eye[1] + 262]];
  inkLine(ctx, th, { w: 1.6, color: '#3f9a8e', alpha: 0.95, seed: 61, jitter: 0.3, taper: 0.2 });
  inkLine(ctx, th.map(p => [p[0] + 1, p[1] - 1]), { w: 0.8, color: '#bfeae2', alpha: 0.7, seed: 62, jitter: 0.3, taper: 0.2 });
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#0a0604'; ctx.beginPath(); ctx.ellipse(th[4][0] + 10, th[4][1] + 4, 34, 7, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  // 针身
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(8,4,2,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(tip[0] + 2, tip[1] + 3); ctx.lineTo(eye[0] + 2, eye[1] + 3); ctx.stroke();
  ctx.strokeStyle = '#8f989e'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.lineTo(eye[0], eye[1]); ctx.stroke();
  ctx.strokeStyle = '#f4f8fa'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tip[0] - 0.8, tip[1] - 0.8); ctx.lineTo(eye[0] - 0.8, eye[1] - 0.8); ctx.stroke();
  ctx.strokeStyle = '#5c646a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(eye[0], eye[1]); ctx.lineTo(eye[0] - 6, eye[1] + 6); ctx.stroke();
  ctx.restore();
  softBlob(ctx, tip[0], tip[1], 16, 12, '#ffffff', 0.25);
}

// 苏作红木绢面台灯
function lamp(ctx) {
  const x = 1716, yb = 772;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = '#0a0604'; ctx.beginPath(); ctx.ellipse(x + 8, yb + 10, 96, 20, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  softBlob(ctx, x, 560, 520, 440, '#ffb060', 0.34, 0, 'screen');
  softBlob(ctx, x - 30, 800, 300, 80, '#ffbe74', 0.3, 0, 'screen');
  // 底座
  ctx.fillStyle = lin(ctx, x - 80, 0, x + 80, 0, [[0, '#5e3524'], [0.4, '#43251a'], [1, '#22120b']]);
  ctx.beginPath(); ctx.ellipse(x, yb, 78, 16, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#2e1810'; ctx.beginPath(); ctx.ellipse(x, yb - 8, 62, 12, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(214,164,112,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, yb - 8, 62, 12, 0, 3.3, 6.1); ctx.stroke();
  // 灯柱
  ctx.fillStyle = lin(ctx, x - 10, 0, x + 10, 0, [[0, '#6a3d2a'], [0.4, '#47281b'], [1, '#24130c']]);
  ctx.fillRect(x - 8, 640, 16, 126);
  for (const yy of [660, 700, 736]) { ctx.fillStyle = '#5a3423'; ctx.beginPath(); ctx.ellipse(x, yy, 13, 5, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = 'rgba(214,164,112,0.35)'; ctx.lineWidth = 1; ctx.stroke(); }
  // 绢面灯身
  const t = 402, b = 640, wt = 84, wb = 74;
  const g = ctx.createLinearGradient(x - wt, 0, x + wt, 0);
  g.addColorStop(0, '#f0b878'); g.addColorStop(0.45, '#fff0c8'); g.addColorStop(1, '#e89c50');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(x - wt, t); ctx.lineTo(x + wt, t); ctx.lineTo(x + wb, b); ctx.lineTo(x - wb, b); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - wt, t); ctx.lineTo(x + wt, t); ctx.lineTo(x + wb, b); ctx.lineTo(x - wb, b); ctx.closePath(); ctx.clip();
  softBlob(ctx, x, 520, 90, 150, '#fff8e0', 0.6);
  ctx.strokeStyle = 'rgba(150,84,30,0.35)'; ctx.lineWidth = 1.2;
  for (const k of [-0.66, -0.22, 0.22, 0.66]) { ctx.beginPath(); ctx.moveTo(x + k * wt, t); ctx.lineTo(x + k * wb, b); ctx.stroke(); }
  // 灯身上下雕花格
  ctx.fillStyle = 'rgba(70,36,20,0.55)';
  for (let i = 0; i < 9; i++) { const xx = x - wt + i * (wt * 2 / 8); ctx.fillRect(xx - 3, t, 6, 30); ctx.fillRect(xx - 3, b - 30, 6, 30); }
  ctx.restore();
  ctx.strokeStyle = '#3a2015'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - wt, t); ctx.lineTo(x + wt, t); ctx.lineTo(x + wb, b); ctx.lineTo(x - wb, b); ctx.closePath(); ctx.stroke();
  ctx.strokeStyle = 'rgba(214,164,112,0.45)'; ctx.lineWidth = 1.2; ctx.strokeRect(x - wt + 5, t + 5, wt * 2 - 10, b - t - 10);
  // 灯顶
  ctx.fillStyle = '#341c12';
  ctx.beginPath(); ctx.moveTo(x - wt - 22, t + 6); ctx.quadraticCurveTo(x - wt + 6, t - 6, x - 50, t - 18); ctx.lineTo(x + 50, t - 18); ctx.quadraticCurveTo(x + wt - 6, t - 6, x + wt + 22, t + 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(214,164,112,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x - wt - 22, t + 6); ctx.quadraticCurveTo(x - wt + 6, t - 6, x - 50, t - 18); ctx.stroke();
  ctx.fillStyle = '#4a281b'; ctx.fillRect(x - 50, t - 26, 100, 9);
  ctx.fillStyle = '#2a160e'; ctx.beginPath(); ctx.arc(x, t - 34, 8, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#2a160e'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x, t - 40); ctx.lineTo(x, t - 54); ctx.stroke();
  softBlob(ctx, x, 520, 220, 190, '#ffe0a0', 0.5, 0, 'screen');
}

// 劈丝：主丝散开成十余根蝉翼细丝
function splitSilk(ctx) {
  const x0 = 1130, y0 = 884;
  ctx.save(); ctx.globalAlpha = 0.38; ctx.fillStyle = '#080402'; ctx.beginPath(); ctx.ellipse(x0 + 70, y0 + 16, 130, 16, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  inkLine(ctx, [[x0 - 90, y0 + 6], [x0 - 40, y0 - 4], [x0, y0]], { w: 2.6, color: '#3f9a8e', alpha: 1, seed: 81, jitter: 0.2, taper: 0.1 });
  const rnd = mulberry32(83);
  for (let i = 0; i < 16; i++) {
    const t = i / 15, a = -0.5 + t * 1.0, L = 110 + rnd() * 70;
    const p = [[x0, y0], [x0 + L * 0.4, y0 + Math.sin(a) * L * 0.22], [x0 + L * 0.8, y0 + Math.sin(a) * L * 0.42 + (rnd() - 0.5) * 6], [x0 + L, y0 + Math.sin(a) * L * 0.5]];
    inkLine(ctx, p, { w: 0.8, color: i % 3 ? '#5cb8aa' : '#bfeee6', alpha: 0.55 + rnd() * 0.3, seed: 90 + i, jitter: 0.4, taper: 0.6 });
  }
  softBlob(ctx, x0 + 60, y0 - 6, 120, 26, '#dff6f2', 0.12);
}

function skeins(ctx) {
  const cols = ['#eef2ee', '#dce8e6', '#b9d3d6', '#8fbcc8', '#5f9bb0', '#2f6f9e', '#28596a', '#1f7a6b', '#3f8f6e', '#6fae7a', '#a8c98a', '#e6d28a', '#d9a64b', '#e0913a', '#c8502e', '#b5432e', '#d9627a', '#e79aa8', '#f3c9d2', '#c9a6c8', '#8e6fa8', '#5a4a7a', '#3a2c22', '#7a1f14'];
  const rnd = mulberry32(31);
  cols.forEach((c, i) => {
    const t = i / (cols.length - 1), x = 84 + t * 540, y = 812 - Math.sin(t * 3.1416) * 50 + (i % 2) * 6, rot = -0.5 + t * 0.9 + (rnd() - 0.5) * 0.08;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = 'rgba(8,4,2,0.42)'; ctx.beginPath(); ctx.roundRect(-10, -54, 30, 122, 12); ctx.fill();
    const g = ctx.createLinearGradient(-14, 0, 14, 0);
    g.addColorStop(0, mixHex(c, '#000000', 0.28)); g.addColorStop(0.35, mixHex(c, '#ffffff', 0.24)); g.addColorStop(0.6, c); g.addColorStop(1, mixHex(c, '#000000', 0.35));
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-13, -60, 26, 120, 11); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-13, -60, 26, 120, 11); ctx.clip();
    for (let k = 0; k < 22; k++) {
      const xx = -13 + k * 1.25;
      ctx.strokeStyle = k % 3 === 0 ? 'rgba(255,255,255,0.38)' : 'rgba(0,0,0,0.17)'; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(xx, -60); ctx.lineTo(xx + (rnd() - 0.5) * 2, 60); ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = '#efe4c8'; ctx.fillRect(-14, -6, 28, 12);
    ctx.strokeStyle = 'rgba(90,70,40,0.55)'; ctx.lineWidth = 1; ctx.strokeRect(-14, -6, 28, 12);
    ctx.strokeStyle = 'rgba(255,252,240,0.7)'; ctx.beginPath(); ctx.moveTo(-14, -5); ctx.lineTo(14, -5); ctx.stroke();
    ctx.restore();
  });
}

function tools(ctx) {
  // 黑漆小托盘
  const tx = 1010, ty = 880;
  ctx.save(); ctx.globalAlpha = 0.42; ctx.fillStyle = '#080402'; ctx.beginPath(); ctx.ellipse(tx + 8, ty + 14, 150, 30, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, tx - 150, 0, tx + 150, 0, [[0, '#2a1a14'], [0.5, '#17100c'], [1, '#0c0806']]);
  ctx.beginPath(); ctx.ellipse(tx, ty, 146, 28, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#241612'; ctx.beginPath(); ctx.ellipse(tx, ty - 3, 132, 22, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(214,164,112,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(tx, ty, 146, 28, 0, 3.3, 6.1); ctx.stroke();
  // 乌木线轴
  ctx.save(); ctx.translate(940, 868); ctx.rotate(-0.2);
  ctx.fillStyle = '#1a120e'; ctx.beginPath(); ctx.roundRect(-34, -8, 68, 16, 5); ctx.fill();
  ctx.fillStyle = lin(ctx, -20, 0, 20, 0, [[0, '#2f8a80'], [0.5, '#7fd0c4'], [1, '#1f5f58']]); ctx.fillRect(-20, -9, 40, 18);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 0.8; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-18 + i * 4.4, -9); ctx.lineTo(-18 + i * 4.4, 9); ctx.stroke(); }
  ctx.fillStyle = '#241812'; ctx.beginPath(); ctx.ellipse(-34, 0, 5, 12, 0, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.ellipse(34, 0, 5, 12, 0, 0, 6.2832); ctx.fill();
  ctx.restore();
  // 白底青花瓷小碟
  const dx = 1206, dy = 846;
  ctx.fillStyle = 'rgba(8,4,2,0.4)'; ctx.beginPath(); ctx.ellipse(dx + 8, dy + 12, 96, 32, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = lin(ctx, dx - 90, 0, dx + 90, 0, [[0, '#f7f8f4'], [0.6, '#e9ece8'], [1, '#b9c2c0']]);
  ctx.beginPath(); ctx.ellipse(dx, dy, 92, 30, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#3f6f9e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(dx, dy, 84, 26, 0, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = '#3f6f9e'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(dx, dy, 74, 22, 0, 0, 6.2832); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; ctx.fillStyle = '#3f6f9e'; ctx.beginPath(); ctx.ellipse(dx + Math.cos(a) * 79, dy + Math.sin(a) * 24, 3.4, 2.2, a, 0, 6.2832); ctx.fill(); }
  ctx.fillStyle = '#dfe4e0'; ctx.beginPath(); ctx.ellipse(dx, dy + 3, 70, 20, 0, 0, 6.2832); ctx.fill();
  for (const [c, x0, x1] of [['#2f6f9e', -50, 10], ['#d9627a', -20, 44], ['#d9a64b', -56, -14]]) inkLine(ctx, [[dx + x0, dy + 4], [(dx + x0 + dx + x1) / 2, dy - 2], [dx + x1, dy + 8]], { w: 2, color: c, alpha: 0.9, seed: x0, jitter: 0.4 });
  // 碧螺春青瓷茶杯 + 袅袅轻烟
  const cx = 1400, cy = 880;
  ctx.fillStyle = 'rgba(8,4,2,0.42)'; ctx.beginPath(); ctx.ellipse(cx + 8, cy + 14, 62, 16, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = lin(ctx, cx - 50, 0, cx + 50, 0, [[0, '#b9d6c4'], [0.4, '#e2f1e6'], [1, '#7fa58e']]);
  ctx.beginPath(); ctx.moveTo(cx - 46, cy - 34); ctx.quadraticCurveTo(cx - 44, cy + 10, cx, cy + 12); ctx.quadraticCurveTo(cx + 44, cy + 10, cx + 46, cy - 34); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8fae9a'; ctx.beginPath(); ctx.ellipse(cx, cy - 34, 46, 12, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#c8a24a'; ctx.beginPath(); ctx.ellipse(cx, cy - 32, 38, 9, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(cx, cy - 34, 46, 12, 0, 3.3, 5.6); ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const sx = cx - 14 + i * 14;
    ctx.strokeStyle = 'rgba(236,244,240,' + (0.22 - i * 0.04) + ')'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx, cy - 44); ctx.bezierCurveTo(sx - 16, cy - 76, sx + 18, cy - 104, sx - 6, cy - 140); ctx.stroke();
  }
  // 锻铁小剪
  ctx.save(); ctx.translate(1010, 946); ctx.rotate(-0.32);
  ctx.fillStyle = 'rgba(8,4,2,0.4)'; ctx.beginPath(); ctx.ellipse(6, 10, 96, 16, 0, 0, 6.2832); ctx.fill();
  for (const s of [-1, 1]) {
    ctx.strokeStyle = '#15161a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(-52, s * 13, 22, 12, s * 0.3, 0, 6.2832); ctx.stroke();
    ctx.strokeStyle = 'rgba(160,170,180,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(-52, s * 13 - 1.5, 22, 12, s * 0.3, 3.4, 5.4); ctx.stroke();
    ctx.fillStyle = '#1b1c20';
    ctx.beginPath(); ctx.moveTo(-34, s * 6); ctx.lineTo(88, -s * 2); ctx.lineTo(-30, s * 0.5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(190,200,210,0.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-32, s * 5); ctx.lineTo(86, -s * 2); ctx.stroke();
  }
  ctx.fillStyle = '#8a9299'; ctx.beginPath(); ctx.arc(-6, 0, 3.2, 0, 6.2832); ctx.fill();
  ctx.restore();
  // 桂花笺信封
  ctx.save(); ctx.translate(1560, 950); ctx.rotate(0.05);
  ctx.fillStyle = 'rgba(8,4,2,0.45)'; ctx.fillRect(-128, -44, 262, 104);
  ctx.fillStyle = lin(ctx, -125, -50, 125, 50, [[0, '#f7eed4'], [0.5, '#ecdfba'], [1, '#d6c496']]); ctx.fillRect(-125, -50, 250, 100);
  ctx.fillStyle = 'rgba(255,249,228,0.4)'; ctx.beginPath(); ctx.moveTo(-125, -50); ctx.lineTo(0, 6); ctx.lineTo(125, -50); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(96,74,44,0.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-125, -50); ctx.lineTo(0, 6); ctx.lineTo(125, -50); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,230,0.65)'; ctx.beginPath(); ctx.moveTo(-123, -47.4); ctx.lineTo(0, 8.6); ctx.lineTo(123, -47.4); ctx.stroke();
  ctx.fillStyle = '#3a2217'; ctx.beginPath(); ctx.moveTo(125, -50); ctx.lineTo(96, -50); ctx.lineTo(125, -18); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f7eed4'; ctx.beginPath(); ctx.moveTo(125, -18); ctx.lineTo(104, -34); ctx.lineTo(96, -50); ctx.lineTo(125, -50); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,70,40,0.6)'; ctx.lineWidth = 1.1; ctx.strokeRect(-125, -50, 250, 100);
  const tw = [[-36, 42], [-14, 26], [8, 10], [30, -2], [52, -10]];
  inkLine(ctx, tw, { w: 2.6, color: '#4e3a1e', alpha: 1, seed: 21, taper: 0.6 });
  inkLine(ctx, [[8, 10], [14, 28], [26, 38]], { w: 1.6, color: '#4e3a1e', alpha: 1, seed: 22, taper: 0.7 });
  for (const [x, y, s, a] of [[-14, 26, 22, -1.7], [26, 38, 20, 0.9], [52, -10, 18, -1.2]]) leaf(ctx, x, y, s, a, '#6f6a34', { vein: 0.5, shade: 0.3, outline: 0.4 });
  const rnd = mulberry32(5), fc = ['#f4bb36', '#e99c28', '#f8d352', '#dc8c20'];
  for (let i = 0; i < 44; i++) {
    const t = rnd(), k = Math.min(3, Math.floor(t * 4)), u = t * 4 - k, bx = tw[k][0] + (tw[k + 1][0] - tw[k][0]) * u, by = tw[k][1] + (tw[k + 1][1] - tw[k][1]) * u;
    const x = bx + (rnd() - 0.5) * 26, y = by + (rnd() - 0.5) * 22;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * 6.2832); ctx.fillStyle = fc[Math.floor(rnd() * 4)];
    for (let p = 0; p < 4; p++) { ctx.rotate(1.5708); ctx.beginPath(); ctx.ellipse(0, -3.1, 2.3, 3.4, 0, 0, 6.2832); ctx.fill(); }
    ctx.fillStyle = '#b86a14'; ctx.beginPath(); ctx.arc(0, 0, 1.1, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}

export default {
  async draw(ctx) {
    room(ctx); windowView(ctx); table(ctx); lamp(ctx);
    frame(ctx); embroideryArt(ctx); frameTop(ctx);
    skeins(ctx); splitSilk(ctx); needle(ctx); tools(ctx);
    softBlob(ctx, 1100, 720, 520, 260, '#ffd9a0', 0.1, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 14, strength: 0.13 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.36, color: '#140c08' });
  }
};
