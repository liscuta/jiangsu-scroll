// 江左补卷录 · 云锦织坊 —— 大花楼木织机、经线丝瀑、云锦（空镜见人，绝无人物）
import { mulberry32, makeNoise } from '../lib/noise.js';
import { paper, bottomShade, grainOverlay, rgba, mixHex } from '../lib/paper.js';
import { wash, softBlob, mist, lightBeam, leaf, foliage, brickField, tileRoof, inkLine } from '../lib/gongbi.js';

const BX = 1400, FLOOR_Y = 590, DX0 = 1446;
const wallTop = (x) => -(x - BX) * 0.38;
const floorLine = (x) => FLOOR_Y + (x - BX) * 0.8;
const doorTop = (x) => wallTop(x) + 78;
const doorBot = (x) => floorLine(x) - 16;
const LX0 = 430, LX1 = 990, DX = 86, DY = -56, FY = 700, FB = 812;

const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const [t, c, a] of stops) g.addColorStop(t, a === undefined ? c : rgba(c, a)); return g; };
const poly = (ctx, pts) => { ctx.beginPath(); for (let i = 0; i < pts.length; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]); ctx.closePath(); };
const bil = (q, u, v) => [(1 - u) * (1 - v) * q[0][0] + u * (1 - v) * q[1][0] + u * v * q[2][0] + (1 - u) * v * q[3][0], (1 - u) * (1 - v) * q[0][1] + u * (1 - v) * q[1][1] + u * v * q[2][1] + (1 - u) * v * q[3][1]];

function latticeQuad(ctx, q, cols, rows, o = {}) {
  const { t = 6, color = '#6a3f25', hi = 'rgba(222,170,118,0.5)', frame = 9 } = o;
  const seg = (u0, v0, u1, v1, w, col) => { const a = bil(q, u0, v0), b = bil(q, u1, v1); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  ctx.save(); ctx.lineCap = 'butt';
  for (const [col, w, dx] of [[color, t, 0], [hi, t * 0.3, -1.2]]) {
    ctx.save(); ctx.translate(dx, dx * 0.6);
    ctx.lineWidth = frame; ctx.strokeStyle = col; poly(ctx, [bil(q, 0, 0), bil(q, 1, 0), bil(q, 1, 1), bil(q, 0, 1)]); ctx.stroke();
    for (let r = 1; r < rows; r++) { const v = r / rows, ins = r % 2 === 0 ? 1 / cols : 0; seg(ins, v, 1 - ins, v, w, col); if (ins) { seg(ins, v - 1 / rows, ins, v, w, col); seg(1 - ins, v - 1 / rows, 1 - ins, v, w, col); } }
    for (let c = 1; c < cols; c++) { const u = c / cols, ins = c % 2 === 1 ? 1 / rows : 0; seg(u, ins, u, 1 - ins, w, col); if (ins) { seg(u - 1 / cols, ins, u, ins, w, col); seg(u - 1 / cols, 1 - ins, u, 1 - ins, w, col); } }
    ctx.restore();
  }
  ctx.restore();
}
function post(ctx, x, y0, y1, t, o = {}) {
  const { c0 = '#a8744a', c1 = '#5a3620' } = o;
  ctx.save();
  ctx.fillStyle = lin(ctx, x - t / 2, 0, x + t / 2, 0, [[0, c1], [0.45, c0], [1, c1]]);
  ctx.fillRect(x - t / 2, y0, t, y1 - y0);
  ctx.fillStyle = 'rgba(255,234,200,0.42)'; ctx.fillRect(x - t / 2 + t * 0.28, y0, Math.max(1.5, t * 0.14), y1 - y0);
  ctx.restore();
}
function beamH(ctx, x0, x1, y, t, o = {}) {
  const { c0 = '#a8744a', c1 = '#5a3620' } = o;
  ctx.save();
  ctx.fillStyle = lin(ctx, 0, y - t / 2, 0, y + t / 2, [[0, c0], [0.5, mixHex(c0, c1, 0.4)], [1, c1]]);
  ctx.fillRect(x0, y - t / 2, x1 - x0, t);
  ctx.fillStyle = 'rgba(255,234,200,0.5)'; ctx.fillRect(x0, y - t / 2, x1 - x0, 1.6);
  ctx.restore();
}

function drawRoom(ctx, W) {
  ctx.save();
  ctx.fillStyle = lin(ctx, 0, 0, 0, FLOOR_Y, [[0, '#f3ede0'], [1, '#e8e1d2']]);
  ctx.fillRect(0, 0, BX, FLOOR_Y);
  wash(ctx, (c) => c.rect(0, 0, BX, FLOOR_Y), { color: '#f0e9db', alpha: 0.4, layers: 1, seed: 6, mottle: 0.35 });
  brickField(ctx, (u, v) => [u * BX, 428 + v * 162], 30, 6, { palette: ['#8b9596', '#98a09e', '#7f8a8c', '#a2a69d'], mortar: '#b9b4a6', seed: 3, gap: 0.08, speck: 0.4, edgeLight: 0.3 });
  ctx.fillStyle = lin(ctx, 0, 418, 0, 432, [[0, '#8a5a36'], [1, '#5a3620']]); ctx.fillRect(0, 418, BX, 14);
  ctx.fillStyle = 'rgba(255,236,204,0.5)'; ctx.fillRect(0, 418, BX, 2);
  poly(ctx, [[BX, 0], [W, wallTop(W)], [W, floorLine(W)], [BX, FLOOR_Y]]);
  ctx.fillStyle = lin(ctx, BX, 0, W, 0, [[0, '#ebe4d5'], [1, '#ddd3c0']]); ctx.fill();
  ctx.restore();
}

function bambooStalk(ctx, x, y0, y1, w, seed) {
  const rnd = mulberry32(seed);
  ctx.save();
  for (let y = y0; y > y1; y -= 52) {
    const lean = (y0 - y) * 0.05;
    ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#a3c79a'], [0.4, '#6a9e68'], [1, '#40704a']]);
    ctx.fillRect(x - w / 2 + lean, y - 50, w, 50);
    ctx.fillStyle = 'rgba(255,255,238,0.4)'; ctx.fillRect(x - w / 2 + lean + w * 0.24, y - 50, Math.max(1, w * 0.14), 50);
    ctx.strokeStyle = 'rgba(24,48,32,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(x - w / 2 + lean + 0.5, y - 49.5, w - 1, 49);
    ctx.fillStyle = 'rgba(30,60,40,0.5)'; ctx.fillRect(x - w / 2 + lean - 1, y - 52, w + 2, 3);
    ctx.fillStyle = 'rgba(238,248,224,0.85)'; ctx.fillRect(x - w / 2 + lean - 1, y - 53.4, w + 2, 1.4);
  }
  ctx.restore();
}

// 太湖石：瘦皱漏透，工笔水墨皴法
function taihuStone(ctx, x, y, s, seed) {
  const nz = makeNoise(seed), rnd = mulberry32(seed + 3), out = [];
  for (let i = 0; i <= 44; i++) {
    const t = i / 44, a = -Math.PI / 2 + t * Math.PI * 2;
    const w = 0.44 + 0.46 * nz.v(t * 2.4, 3.1) + 0.08 * Math.sin(t * 21 + seed);
    out.push([x + Math.cos(a) * s * 0.2 * w * 1.6, y + Math.sin(a) * s * 0.46 * (0.86 + 0.26 * nz.v(t * 2.1, 9.4))]);
  }
  const path = (c) => { c.moveTo(out[0][0], out[0][1]); for (let i = 1; i < out.length; i++) c.lineTo(out[i][0], out[i][1]); c.closePath(); };
  ctx.save();
  ctx.filter = 'blur(9px)'; ctx.fillStyle = 'rgba(40,50,46,0.3)'; ctx.beginPath(); path(ctx); ctx.fill(); ctx.filter = 'none';
  wash(ctx, path, { grad: { x0: x - s * 0.3, y0: y - s * 0.5, x1: x + s * 0.3, y1: y + s * 0.5, stops: [[0, '#8f9d9b', 1], [0.45, '#6f7f80', 1], [1, '#465658', 1]] }, alpha: 0.97, layers: 3, seed, mottle: 0.6 });
  ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
  for (let i = 0; i < 18; i++) {
    const p = out[Math.floor(rnd() * out.length)], L = s * (0.08 + rnd() * 0.2);
    inkLine(ctx, [[p[0], p[1]], [p[0] + (rnd() - 0.5) * 22, p[1] + L * 0.55], [p[0] + (rnd() - 0.5) * 34, p[1] + L]], { w: 1 + rnd() * 1.8, color: '#2a3234', alpha: 0.22 + rnd() * 0.3, seed: seed + i, jitter: 1.3 });
  }
  ctx.restore();
  for (const [hx, hy, rx, ry, rot] of [[x - 14, y - 70, 8, 17, 0.5], [x + 18, y - 24, 7, 12, -0.7]]) {
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(rot);
    ctx.beginPath(); ctx.moveTo(-rx, 0); ctx.bezierCurveTo(-rx * 0.8, -ry * 1.1, rx * 0.5, -ry * 1.2, rx, -ry * 0.2); ctx.bezierCurveTo(rx * 1.2, ry * 0.7, rx * 0.2, ry * 1.2, -rx * 0.6, ry); ctx.bezierCurveTo(-rx * 1.1, ry * 0.6, -rx * 1.1, -ry * 0.3, -rx, 0); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, -ry, 0, ry, [[0, '#2c3834'], [1, '#4d5c56']]); ctx.fill();
    ctx.strokeStyle = 'rgba(34,42,42,0.62)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.restore();
  }
  inkLine(ctx, [...out, out[0], out[1]], { w: 1.8, color: '#2a3234', alpha: 0.5, seed: seed + 40, taper: 0, jitter: 0.5 });
  ctx.restore();
}

// 老杉木横梁与淡柔檐影
function ceilingBeam(ctx) {
  const rnd = mulberry32(71);
  ctx.save();
  ctx.fillStyle = lin(ctx, 0, 46, 0, 210, [[0, 'rgba(62,42,26,0.30)'], [0.45, 'rgba(62,42,26,0.11)'], [1, 'rgba(62,42,26,0)']]);
  ctx.fillRect(0, 46, BX, 170);
  ctx.fillStyle = lin(ctx, 0, 0, 0, 48, [[0, '#35200f'], [0.32, '#6e482b'], [0.68, '#53331e'], [1, '#2c190d']]);
  ctx.fillRect(0, 0, BX + 6, 48);
  ctx.strokeStyle = 'rgba(28,16,8,0.38)';
  for (let i = 0; i < 30; i++) { const y = 5 + rnd() * 38, x = rnd() * BX, L = 90 + rnd() * 300; ctx.lineWidth = 0.8 + rnd() * 1.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y + (rnd() - 0.5) * 3); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,224,176,0.24)'; ctx.fillRect(0, 46, BX + 6, 2);
  for (const bx of [260, 900]) { ctx.fillStyle = lin(ctx, bx, 48, bx, 96, [[0, '#4a2e1a'], [1, '#2c190d']]); poly(ctx, [[bx - 46, 48], [bx + 46, 48], [bx + 30, 78], [bx - 30, 78]]); ctx.fill(); }
  ctx.restore();
}

function drawDoor(ctx, W, H) {
  const q = [[DX0, doorTop(DX0)], [W, doorTop(W)], [W, doorBot(W)], [DX0, doorBot(DX0)]];
  ctx.save(); poly(ctx, q); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#cfe7ea'], [0.4, '#e6f1e8'], [1, '#f6f1de']]); ctx.fillRect(DX0, -200, W - DX0, H + 200);
  softBlob(ctx, 1780, 200, 400, 320, '#fffaf0', 0.7, 0, 'screen');
  ctx.fillStyle = lin(ctx, DX0, 300, W, 560, [[0, '#f8f4ea'], [1, '#e3ddcf']]);
  poly(ctx, [[DX0, 336], [W, 262], [W, 600], [DX0, 552]]); ctx.fill();
  tileRoof(ctx, [[DX0, 312], [W, 226], [W, 264], [DX0, 338]], { rows: 3, seed: 8, color: '#3d464e', light: '#98a2a8', ridgeW: 1.6 });
  ctx.fillStyle = lin(ctx, 0, 540, 0, H, [[0, 'rgba(150,172,140,0.45)'], [1, 'rgba(116,146,116,0.8)']]); ctx.fillRect(DX0, 540, W - DX0, 560);
  taihuStone(ctx, 1786, 838, 300, 17);
  // 修竹
  [[1500, 13, 1], [1548, 16, 2], [1604, 12, 3], [1656, 15, 4], [1716, 11, 5]].forEach(([x, w, s]) => bambooStalk(ctx, x, 1000, 60 + s * 22, w, s));
  const gp = ['#2f5d3a', '#3f7a4a', '#5f9a5c', '#8fc07c'];
  [[1520, 300, 120, 150], [1610, 240, 140, 170], [1700, 320, 120, 150], [1570, 440, 130, 120], [1680, 470, 120, 110]].forEach(([cx, cy, rx, ry], i) => foliage(ctx, cx, cy, rx, ry, { count: 150, palette: gp, size: [22, 44], seed: 20 + i, type: 'bamboo', vein: 0.45, shade: 0.15, bias: 0.6, outline: 0.45 }));
  mist(ctx, W, [520, 620], { color: '#f8f5ea', alpha: 0.35, count: 10, seed: 5, x0: DX0, x1: W });
  ctx.restore();
  ctx.save();
  const woodV = (x, w) => { ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, '#7a4e2e'], [0.5, '#96623c'], [1, '#55301b']]); ctx.fillRect(x, doorTop(x) - 12, w, doorBot(x) - doorTop(x) + 26); };
  woodV(DX0 - 12, 14); woodV(1536, 12); woodV(1846, 12); woodV(W - 16, 16);
  ctx.fillStyle = '#6a4026'; poly(ctx, [[DX0, doorTop(DX0) + 52], [W, doorTop(W) + 52], [W, doorTop(W) + 66], [DX0, doorTop(DX0) + 66]]); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, doorBot(DX0), 0, doorBot(DX0) + 18, [[0, '#8a5632'], [1, '#55301b']]);
  poly(ctx, [[DX0 - 12, doorBot(DX0)], [W, doorBot(W)], [W, doorBot(W) + 18], [DX0 - 12, doorBot(DX0) + 18]]); ctx.fill();
  latticeQuad(ctx, [[DX0 + 2, doorTop(DX0) + 66], [1536, doorTop(1536) + 66], [1536, doorBot(1536)], [DX0 + 2, doorBot(DX0)]], 3, 12, { t: 5, frame: 8 });
  latticeQuad(ctx, [[1858, doorTop(1858) + 66], [W - 16, doorTop(W - 16) + 66], [W - 16, doorBot(W - 16)], [1858, doorBot(1858)]], 2, 12, { t: 5, frame: 8 });
  ctx.restore();
}

// 后墙：装裱素绢云锦花本小轴（细木框 + 局部青绿/鎏金回纹与宝相花，绝无文字）
function wallSample(ctx) {
  const x = 1150, y = 96, w = 232, h = 292;
  ctx.save();
  ctx.strokeStyle = 'rgba(70,44,24,0.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 36, y - 2); ctx.lineTo(x + w / 2, y - 34); ctx.lineTo(x + w - 36, y - 2); ctx.stroke();
  ctx.fillStyle = '#4a2c18'; ctx.beginPath(); ctx.arc(x + w / 2, y - 34, 4, 0, 6.2832); ctx.fill();
  ctx.fillStyle = 'rgba(60,48,36,0.16)'; ctx.fillRect(x + 8, y + 10, w, h);
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, '#8a5a36'], [1, '#5a3620']]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(255,236,204,0.55)'; ctx.fillRect(x, y, w, 2); ctx.fillRect(x, y, 2, h);
  ctx.strokeStyle = 'rgba(30,16,8,0.55)'; ctx.lineWidth = 1.2; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.fillStyle = '#3a2010'; ctx.fillRect(x + 9, y + 9, w - 18, h - 18);
  const ix = x + 13, iy = y + 13, iw = w - 26, ih = h - 26;
  ctx.fillStyle = lin(ctx, ix, iy, ix + iw, iy + ih, [[0, '#ebe1c8'], [1, '#d8cbaa']]); ctx.fillRect(ix, iy, iw, ih);
  ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip();
  const fx = ix + 14, fy = iy + 18, fw = iw - 28, fh = ih - 36;
  ctx.fillStyle = lin(ctx, 0, fy, 0, fy + fh, [[0, '#22345a'], [0.5, '#1c2c4c'], [1, '#152238']]); ctx.fillRect(fx, fy, fw, fh);
  ctx.strokeStyle = '#dcb862'; ctx.lineWidth = 1.6; ctx.strokeRect(fx, fy, fw, fh);
  ctx.strokeStyle = '#f0d488'; ctx.lineWidth = 1.1; ctx.lineJoin = 'miter'; ctx.beginPath();
  for (let u = fx + 6; u < fx + fw - 16; u += 15) {
    ctx.moveTo(u, fy + 6); ctx.lineTo(u, fy + 14); ctx.lineTo(u + 10, fy + 14); ctx.lineTo(u + 10, fy + 9); ctx.lineTo(u + 4, fy + 9);
    const v = fy + fh - 14; ctx.moveTo(u, v + 8); ctx.lineTo(u, v); ctx.lineTo(u + 10, v); ctx.lineTo(u + 10, v + 5); ctx.lineTo(u + 4, v + 5);
  }
  ctx.stroke();
  const cx = ix + iw / 2, cy = iy + ih / 2;
  ctx.strokeStyle = '#f0d488'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
  for (const sg of [-1, 1]) for (const v of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(cx + sg * 50, cy); ctx.bezierCurveTo(cx + sg * 80, cy + v * 28, cx + sg * 66, cy + v * 64, cx + sg * 38, cy + v * 54); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + sg * 38, cy + v * 54, 5, 0, 6.2832); ctx.stroke();
  }
  rosette(ctx, cx, cy, 50);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let d = -ih; d < iw; d += 4) { ctx.moveTo(ix + d, iy); ctx.lineTo(ix + d + ih, iy + ih); } ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(40,22,10,0.5)'; ctx.lineWidth = 1; ctx.strokeRect(ix + 0.5, iy + 0.5, iw - 1, ih - 1);
  ctx.restore();
}

function drawFloor(ctx, W, H) {
  ctx.save();
  poly(ctx, [[0, FLOOR_Y], [BX, FLOOR_Y], [W, floorLine(W)], [W, H], [0, H]]); ctx.clip();
  const fmap = (u, v) => { const t = Math.pow(v, 1.5); return [960 + (u - 0.5) * (2400 + 3400 * t), FLOOR_Y + 500 * t]; };
  brickField(ctx, fmap, 17, 9, { palette: ['#8d9897', '#99a19c', '#848f8f', '#a3a79d', '#7c8989'], mortar: '#b3ae9f', seed: 5, gap: 0.05, speck: 0.35, edgeLight: 0.28 });
  softBlob(ctx, 1700, 900, 460, 190, '#fff6e0', 0.32, 0.2, 'screen');
  ctx.restore();
  ctx.fillStyle = 'rgba(60,56,48,0.22)'; ctx.fillRect(0, FLOOR_Y - 2, BX, 4);
}

function spoolShelf(ctx, x, y, w, h) {
  const rows = 5, cols = 9, pal = ['#2f5d8a', '#1f7a6b', '#b5432e', '#b07a3a', '#c9a3b5', '#d6e2e4', '#d9a64b', '#47785b', '#7a3b2e', '#3f6f8f', '#a86d3b', '#e0c9a6'];
  ctx.save();
  ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgba(40,24,12,0.3)'; ctx.fillRect(x + 10, y + 12, w, h); ctx.filter = 'none';
  ctx.fillStyle = '#4a2e1a'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = lin(ctx, x, y, x + w, y, [[0, '#8a5a36'], [1, '#6e4426']]);
  ctx.fillRect(x - 6, y - 8, w + 12, 12); ctx.fillRect(x - 6, y + h, w + 12, 10); ctx.fillRect(x - 6, y - 8, 10, h + 18); ctx.fillRect(x + w - 4, y - 8, 10, h + 18);
  const rnd = mulberry32(5);
  for (let r = 0; r < rows; r++) {
    const sy = y + (r + 1) * h / rows;
    ctx.fillStyle = '#7a4e2e'; ctx.fillRect(x + 4, sy - 6, w - 8, 6);
    ctx.fillStyle = 'rgba(255,230,190,0.4)'; ctx.fillRect(x + 4, sy - 6, w - 8, 1.5);
    for (let c = 0; c < cols; c++) {
      const sx = x + 16 + c * (w - 32) / (cols - 1), col = pal[Math.floor(rnd() * pal.length)], sh = 28 + rnd() * 8, sw = 15;
      ctx.fillStyle = '#8a5a36'; ctx.fillRect(sx - sw / 2 - 1, sy - 12 - sh, sw + 2, 4); ctx.fillRect(sx - sw / 2 - 1, sy - 10, sw + 2, 4);
      ctx.fillStyle = lin(ctx, sx - sw / 2, 0, sx + sw / 2, 0, [[0, mixHex(col, '#ffffff', 0.28)], [0.45, col], [1, mixHex(col, '#000000', 0.3)]]);
      ctx.fillRect(sx - sw / 2, sy - 8 - sh, sw, sh);
      for (let k = 1; k < sh; k += 2) { ctx.strokeStyle = k % 4 === 1 ? 'rgba(255,255,255,0.34)' : 'rgba(0,0,0,0.16)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(sx - sw / 2, sy - 8 - sh + k); ctx.lineTo(sx + sw / 2, sy - 8 - sh + k); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,248,226,0.55)'; ctx.fillRect(sx - sw / 2 + 2, sy - 8 - sh, 2, sh);
      ctx.fillStyle = 'rgba(20,10,4,0.3)'; ctx.fillRect(sx + sw / 2 - 3, sy - 8 - sh, 3, sh);
      ctx.fillStyle = '#3a2010'; ctx.beginPath(); ctx.arc(sx, sy - 13 - sh, 2.4, 0, 6.2832); ctx.fill();
    }
  }
  ctx.restore();
}

function rosette(x, cx, cy, R) {
  const rings = [{ n: 8, r0: 0.56, r1: 1.0, c0: '#6fb09a', c1: '#245e50', rot: 0 }, { n: 8, r0: 0.34, r1: 0.76, c0: '#e0725a', c1: '#8e2a1c', rot: Math.PI / 8 },
    { n: 8, r0: 0.2, r1: 0.48, c0: '#f6d98c', c1: '#c48a28', rot: 0 }, { n: 6, r0: 0.09, r1: 0.3, c0: '#a8dcd0', c1: '#1b6f62', rot: 0.3 }];
  x.save(); x.translate(cx, cy);
  for (const g of rings) for (let i = 0; i < g.n; i++) {
    x.save(); x.rotate(g.rot + (i / g.n) * Math.PI * 2);
    const a = R * g.r0, b = R * g.r1, m = (b - a) * 0.55;
    x.beginPath(); x.moveTo(0, -a); x.bezierCurveTo(m, -a - (b - a) * 0.35, m * 0.9, -b * 0.98, 0, -b); x.bezierCurveTo(-m * 0.9, -b * 0.98, -m, -a - (b - a) * 0.35, 0, -a); x.closePath();
    const pg = x.createLinearGradient(0, -a, 0, -b); pg.addColorStop(0, g.c1); pg.addColorStop(1, g.c0);
    x.fillStyle = pg; x.fill();
    x.strokeStyle = '#f0d488'; x.lineWidth = 1.7; x.stroke();
    x.strokeStyle = 'rgba(255,248,220,0.6)'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(0, -a - 1); x.lineTo(0, -b + 3); x.stroke();
    x.restore();
  }
  x.beginPath(); x.moveTo(R * 0.16, 0); x.ellipse(0, 0, R * 0.16, R * 0.16, 0, 0, 6.2832); x.fillStyle = '#d9a64b'; x.fill(); x.strokeStyle = '#f1dc9a'; x.lineWidth = 2; x.stroke();
  x.restore();
}
function cloudMotif(x, cx, cy, s) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  x.strokeStyle = '#ead08a'; x.lineWidth = 2.6; x.lineCap = 'round';
  x.beginPath(); x.moveTo(-34, 6); x.quadraticCurveTo(-30, -14, -14, -10); x.quadraticCurveTo(-4, -26, 12, -16); x.quadraticCurveTo(30, -18, 34, 4); x.stroke();
  x.beginPath(); x.moveTo(-46, 11); x.quadraticCurveTo(-10, 23, 48, 10); x.stroke();
  x.restore();
}
function brocadeLayers() {
  const OW = 1040, OH = 748, r = mulberry32(3);
  const base = document.createElement('canvas'); base.width = OW; base.height = OH; const b = base.getContext('2d');
  b.fillStyle = '#26344f'; b.fillRect(0, 0, OW, OH);
  b.strokeStyle = 'rgba(255,255,255,0.06)'; b.lineWidth = 1; b.beginPath();
  for (let d = -OH; d < OW; d += 4) { b.moveTo(d, 0); b.lineTo(d + OH, OH); } b.stroke();
  b.strokeStyle = 'rgba(0,0,0,0.08)'; b.beginPath();
  for (let d = -OH; d < OW; d += 4) { b.moveTo(d + 2, 0); b.lineTo(d + 2 + OH, OH); } b.stroke();
  for (let i = 0; i < 280; i++) { const x = r() * OW; b.strokeStyle = rgba(r() < 0.5 ? '#f3ead6' : '#d9c79a', 0.3 + r() * 0.4); b.lineWidth = 1 + r() * 1.2; b.beginPath(); b.moveTo(x, 0); b.lineTo(x + (r() - 0.5) * 6, OH); b.stroke(); }
  const pat = document.createElement('canvas'); pat.width = OW; pat.height = OH; const x = pat.getContext('2d');
  x.fillStyle = lin(x, 0, 0, 0, OH, [[0, '#1b2b48'], [0.5, '#1f3152'], [1, '#16233d']]); x.fillRect(0, 0, OW, OH);
  x.strokeStyle = 'rgba(255,255,255,0.04)'; x.lineWidth = 1;
  for (let i = 0; i < OH; i += 3) { x.beginPath(); x.moveTo(0, i); x.lineTo(OW, i); x.stroke(); }
  x.strokeStyle = '#dcb862'; x.lineWidth = 3.2;
  for (let rr = 0; rr < 4; rr++) { const y0 = 120 + rr * 178; x.beginPath(); for (let px = -20; px <= OW + 20; px += 8) { const y = y0 + Math.sin(px / 130 * Math.PI) * 48; px === -20 ? x.moveTo(px, y) : x.lineTo(px, y); } x.stroke(); }
  for (let rr = 0; rr < 4; rr++) for (let k = 0; k < 9; k++) {
    const px = k * 130 + 20, y = 120 + rr * 178 + Math.sin(px / 130 * Math.PI) * 48;
    x.save(); x.translate(px, y); x.rotate(Math.cos(px / 130 * Math.PI) > 0 ? 0.6 : -0.6);
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(14, -12, 28, -2); x.quadraticCurveTo(14, 6, 0, 0); x.fillStyle = '#3f7d6a'; x.fill(); x.strokeStyle = '#e8c877'; x.lineWidth = 1.2; x.stroke(); x.restore();
  }
  for (let rr = 0; rr < 4; rr++) for (let k = 0; k < 4; k++) rosette(x, 130 + k * 260 + (rr % 2 ? 130 : 0), 120 + rr * 178, 64);
  for (let rr = 0; rr < 4; rr++) for (let k = 0; k < 4; k++) cloudMotif(x, 130 + k * 260 + (rr % 2 ? 0 : 130), 120 + rr * 178 + 88, 1);
  x.globalCompositeOperation = 'destination-in';
  const m = x.createLinearGradient(0, 0, 0, 150);
  m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(0.1, 'rgba(0,0,0,0.3)'); m.addColorStop(0.2, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,1)');
  x.fillStyle = m; x.fillRect(0, 0, OW, OH);
  return { base, pat };
}

function drawLoom(ctx) {
  ctx.save();
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = lin(ctx, 0, FB - 40, 0, FB + DY + 20, [[0, 'rgba(70,60,50,0)'], [0.55, 'rgba(70,60,50,0.34)'], [1, 'rgba(70,60,50,0.12)']]);
  poly(ctx, [[LX0 - 44, FB + 8], [LX1 + 44, FB + 8], [LX1 + DX + 70, FB + DY + 14], [LX0 + DX - 50, FB + DY + 14]]); ctx.fill(); ctx.restore();
  // 花楼立柱与木台
  post(ctx, LX0 + DX, 58, FB + DY, 22); post(ctx, LX1 + DX, 58, FB + DY, 22);
  beamH(ctx, LX0 + DX - 44, LX1 + DX + 44, 70, 22);
  ctx.strokeStyle = 'rgba(60,30,14,0.5)'; ctx.lineWidth = 1.6;
  for (let x = LX0 + DX; x < LX1 + DX - 20; x += 62) { ctx.beginPath(); ctx.moveTo(x + 16, 70); ctx.lineTo(x + 31, 62); ctx.lineTo(x + 46, 70); ctx.lineTo(x + 31, 78); ctx.closePath(); ctx.stroke(); }
  beamH(ctx, LX0 + DX - 22, LX1 + DX + 22, 214, 16);
  for (let x = LX0 + DX; x <= LX1 + DX; x += 56) post(ctx, x, 168, 206, 7, { c0: '#b88456', c1: '#6a4226' });
  beamH(ctx, LX0 + DX - 12, LX1 + DX + 12, 168, 8);
  beamH(ctx, LX0 + DX - 12, LX1 + DX + 12, FB + DY - 6, 16);
  ctx.restore();
  // 经线丝瀑
  const TL = [LX0 + DX + 22, 224], TR = [LX1 + DX - 22, 224], BR = [LX1 - 18, 566], BL = [LX0 + 22, 566], rnd = mulberry32(77), n = 1150;
  ctx.save();
  softBlob(ctx, 760, 400, 440, 250, '#fff6e2', 0.34, -0.1, 'screen');
  const cols = ['#fbf7ee', '#f3ead6', '#ead9ac', '#fffaf2', '#e6d2a0'];
  for (let i = 0; i < n; i++) {
    const u = (i + rnd()) / n, a = [TL[0] + (TR[0] - TL[0]) * u, TL[1]], b = [BL[0] + (BR[0] - BL[0]) * u, BL[1]];
    ctx.strokeStyle = rgba(cols[(rnd() * cols.length) | 0], 0.25 + rnd() * 0.45); ctx.lineWidth = 0.5 + rnd() * 0.7;
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2 - 10 + (rnd() - 0.5) * 3, (a[1] + b[1]) / 2 + 6, b[0], b[1]); ctx.stroke();
  }
  for (let i = 0; i < 120; i++) { const u = rnd(), a = [TL[0] + (TR[0] - TL[0]) * u, TL[1]], b = [BL[0] + (BR[0] - BL[0]) * u, BL[1]]; ctx.strokeStyle = rgba('#fff3cf', 0.5 + rnd() * 0.4); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.restore();
  // 综框与竹综眼
  ctx.save();
  for (const [y, t] of [[336, 9], [408, 9]]) { beamH(ctx, 520, 1012, y, t, { c0: '#b88456', c1: '#6a4226' }); ctx.strokeStyle = 'rgba(236,226,200,0.5)'; ctx.lineWidth = 0.8; for (let x = 528; x < 1008; x += 5) { ctx.beginPath(); ctx.moveTo(x, y + 5); ctx.lineTo(x, y + 66); ctx.stroke(); } }
  beamH(ctx, 520, 1012, 474, 9, { c0: '#b88456', c1: '#6a4226' });
  ctx.fillStyle = '#c9a566'; ctx.fillRect(516, 250, 500, 8);
  ctx.fillStyle = '#4a2c18'; for (let x = 526; x < 1010; x += 9) ctx.fillRect(x, 252, 4, 4);
  ctx.restore();
  // 云锦：绷平在机面，至最前方的红木卷布轴优雅收卷
  const { base, pat } = brocadeLayers();
  const CH = 232, SK = -0.015, RCY = 566 + CH * 0.58 + 15, RR = 19, RX0 = LX0 - 60, RX1 = LX1 + 60, CLX = 452 + SK * CH, CLW = 520;
  ctx.save(); ctx.transform(0.5, 0, SK, 0.58, 452, 566);
  ctx.drawImage(base, 0, 0, 1040, CH, 0, 0, 1040, CH); ctx.drawImage(pat, 0, 0, 1040, CH, 0, 0, 1040, CH);
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = lin(ctx, 0, 0, 1040, 0, [[0, 'rgba(255,244,220,0)'], [0.3, 'rgba(255,244,220,0.26)'], [0.55, 'rgba(255,244,220,0.06)'], [0.8, 'rgba(255,244,220,0.22)'], [1, 'rgba(255,244,220,0)']]); ctx.fillRect(0, 0, 1040, CH);
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = lin(ctx, 0, CH - 80, 0, CH, [[0, 'rgba(110,120,150,0)'], [1, 'rgba(86,96,128,0.46)']]); ctx.fillRect(0, CH - 80, 1040, 80);
  ctx.restore();
  // 金线宝相花在暖光里的细微生辉
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const sr = mulberry32(61);
  for (let i = 0; i < 46; i++) { const u = sr(), v = sr(), px = 452 + 520 * u + SK * v * CH, py = 566 + 0.58 * v * CH; ctx.fillStyle = rgba('#ffe9b0', 0.16 + sr() * 0.3); ctx.beginPath(); ctx.ellipse(px, py, 0.8 + sr() * 1.6, 0.8 + sr() * 1.6, 0, 0, 6.2832); ctx.fill(); }
  ctx.restore();
  // 红木卷布轴
  ctx.save();
  ctx.fillStyle = lin(ctx, 0, RCY - RR, 0, RCY + RR, [[0, '#dba377'], [0.16, '#ecbc8e'], [0.45, '#b06d3d'], [0.8, '#6e3c21'], [1, '#42210f']]);
  ctx.beginPath(); ctx.roundRect(RX0, RCY - RR, RX1 - RX0, RR * 2, RR); ctx.fill();
  ctx.strokeStyle = 'rgba(50,26,12,0.35)'; ctx.lineWidth = 1;
  for (let k = 1; k < 5; k++) { const y = RCY - RR + k * RR * 0.4; ctx.beginPath(); ctx.moveTo(RX0 + 30, y); ctx.lineTo(RX1 - 30, y + 1.5); ctx.stroke(); }
  // 缠卷在轴上的云锦（接续机面布纹）
  ctx.save(); ctx.beginPath(); ctx.rect(CLX, RCY - RR - 2, CLW, RR * 1.66); ctx.clip();
  ctx.save(); ctx.transform(0.5, 0, SK, 0.58, 452, 566);
  ctx.drawImage(base, 0, CH - 6, 1040, 54, 0, CH - 6, 1040, 54); ctx.drawImage(pat, 0, CH - 6, 1040, 54, 0, CH - 6, 1040, 54);
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, RCY - RR, 0, RCY + RR * 0.66, [[0, 'rgba(255,246,224,0.55)'], [0.12, 'rgba(255,246,224,0.12)'], [0.5, 'rgba(22,26,48,0.3)'], [1, 'rgba(12,16,34,0.8)']]);
  ctx.fillRect(CLX, RCY - RR - 2, CLW, RR * 1.7);
  ctx.restore();
  // 卷绕高光与微妙褶皱
  ctx.strokeStyle = 'rgba(255,242,216,0.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(CLX + 4, RCY - RR + 1.5); ctx.lineTo(CLX + CLW - 4, RCY - RR + 1.5); ctx.stroke();
  ctx.strokeStyle = 'rgba(16,20,40,0.34)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 9; i++) { const fx = CLX + 26 + i * 58; ctx.beginPath(); ctx.moveTo(fx, RCY - RR + 2); ctx.quadraticCurveTo(fx + 5, RCY - 2, fx - 2, RCY + RR * 0.5); ctx.stroke(); }
  ctx.fillStyle = 'rgba(20,14,10,0.28)'; ctx.fillRect(RX0 + 20, RCY + RR - 2, RX1 - RX0 - 40, 5);
  // 轴端圆木头
  for (const ex of [RX0 + RR, RX1 - RR]) {
    const g = ctx.createRadialGradient(ex - 5, RCY - 6, 2, ex, RCY, RR);
    g.addColorStop(0, '#eec093'); g.addColorStop(0.55, '#a8673c'); g.addColorStop(1, '#55290f');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, RCY, RR, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(52,26,12,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.strokeStyle = 'rgba(52,26,12,0.28)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ex, RCY, RR * 0.56, 0, 6.2832); ctx.stroke();
    ctx.beginPath(); ctx.arc(ex, RCY, RR * 0.22, 0, 6.2832); ctx.stroke();
  }
  // 木轴支架
  for (const bx of [LX0, LX1]) {
    ctx.fillStyle = lin(ctx, bx - 16, 0, bx + 16, 0, [[0, '#55301b'], [0.45, '#a8744a'], [1, '#462814']]);
    ctx.beginPath(); ctx.roundRect(bx - 15, RCY - RR - 9, 30, RR * 2 + 24, 6); ctx.fill();
    ctx.fillStyle = 'rgba(255,234,200,0.36)'; ctx.fillRect(bx - 7, RCY - RR - 6, 3, RR * 2 + 18);
    ctx.fillStyle = '#3a2010'; ctx.beginPath(); ctx.arc(bx, RCY, 5, 0, 6.2832); ctx.fill();
  }
  ctx.restore();
  // 前机架
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const x = 500 + i * 96;
    ctx.strokeStyle = 'rgba(226,210,170,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + 22, 262); ctx.lineTo(x + 21, 556); ctx.stroke();
    ctx.fillStyle = '#6a4226'; ctx.beginPath(); ctx.ellipse(x + 22, 268, 12, 12, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#e6dcc4'; ctx.beginPath(); ctx.ellipse(x + 22, 268, 4, 4, 0, 0, 6.2832); ctx.fill();
  }
  post(ctx, LX0, 250, FB, 20); post(ctx, LX1, 250, FB, 20);
  beamH(ctx, LX0 - 18, LX1 + 18, 250, 18);
  ctx.fillStyle = lin(ctx, 0, 556, 0, 576, [[0, '#c08a58'], [0.5, '#96603a'], [1, '#5a3620']]);
  ctx.beginPath(); ctx.roundRect(LX0 - 14, 556, LX1 - LX0 + 28, 20, 8); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,210,0.55)'; ctx.fillRect(LX0 - 6, 558, LX1 - LX0 + 12, 2);
  beamH(ctx, LX0 - 18, LX1 + 18, FB - 12, 18);
  // 脚踏板：隐在最底层木架下的深阴影里，绝不遮挡织锦
  ctx.save(); ctx.filter = 'blur(12px)'; ctx.fillStyle = 'rgba(46,34,22,0.34)'; ctx.fillRect(LX0 + 30, FB + 2, LX1 - LX0 - 60, 62); ctx.filter = 'none'; ctx.restore();
  for (const [tx, tw, ty] of [[566, 176, FB + 28], [690, 186, FB + 44]]) {
    ctx.fillStyle = lin(ctx, 0, ty, 0, ty + 15, [[0, '#3b2616'], [1, '#1c1009']]);
    poly(ctx, [[tx, ty], [tx + tw, ty - 7], [tx + tw + 7, ty + 7], [tx + 7, ty + 14]]); ctx.fill();
    ctx.strokeStyle = 'rgba(255,226,180,0.08)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tx + 2, ty + 1); ctx.lineTo(tx + tw, ty - 6); ctx.stroke();
  }
  ctx.restore();
}

function shuttle(ctx, x, y, len, ang, thread) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.filter = 'blur(5px)'; ctx.fillStyle = 'rgba(30,16,8,0.4)'; ctx.beginPath(); ctx.ellipse(3, 7, len * 0.5, 9, 0, 0, 6.2832); ctx.fill(); ctx.filter = 'none';
  ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.quadraticCurveTo(-len * 0.25, -11, 0, -11); ctx.quadraticCurveTo(len * 0.25, -11, len / 2, 0); ctx.quadraticCurveTo(len * 0.25, 11, 0, 11); ctx.quadraticCurveTo(-len * 0.25, 11, -len / 2, 0); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, -11, 0, 11, [[0, '#96502f'], [0.5, '#6e311f'], [1, '#3e1a12']]); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 0, len * 0.2, 6, 0, 0, 6.2832); ctx.fillStyle = '#2a1410'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 0, len * 0.17, 4.4, 0, 0, 6.2832); ctx.fillStyle = thread; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 0.8; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * len * 0.035, -4); ctx.lineTo(i * len * 0.035, 4); ctx.stroke(); }
  ctx.restore();
}
function bench(ctx, x, y, w) {
  ctx.save();
  ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgba(40,30,20,0.35)'; ctx.fillRect(x - 6, y + 74, w + 40, 22); ctx.filter = 'none';
  ctx.fillStyle = '#4a2c18'; ctx.fillRect(x + 40, y - 4, 16, 62); ctx.fillRect(x + w - 4, y - 4, 16, 62);
  ctx.fillStyle = '#5e3a20'; ctx.fillRect(x + 16, y + 14, 18, 78); ctx.fillRect(x + w - 30, y + 14, 18, 78);
  poly(ctx, [[x, y], [x + w, y], [x + w + 30, y - 26], [x + 30, y - 26]]);
  ctx.fillStyle = lin(ctx, x, y - 26, x + 30, y, [[0, '#bc8858'], [1, '#9c6c42']]); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + 16, [[0, '#8a5a36'], [1, '#5a3620']]); ctx.fillRect(x, y, w, 16);
  ctx.fillStyle = 'rgba(255,236,204,0.55)'; ctx.fillRect(x, y, w, 2);
  ctx.restore();
  // 残旧云锦角
  ctx.save();
  poly(ctx, [[x + 216, y - 6], [x + 300, y - 8], [x + 316, y - 24], [x + 232, y - 22]]);
  ctx.fillStyle = lin(ctx, x + 216, y - 24, x + 316, y - 6, [[0, '#dccb98'], [1, '#c2ad7c']]); ctx.fill();
  ctx.strokeStyle = 'rgba(150,120,70,0.6)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = 'rgba(180,60,40,0.45)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x + 240, y - 14); ctx.quadraticCurveTo(x + 262, y - 22, x + 288, y - 15); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,150,120,0.5)'; ctx.beginPath(); ctx.moveTo(x + 236, y - 10); ctx.quadraticCurveTo(x + 264, y - 4, x + 296, y - 11); ctx.stroke();
  ctx.restore();
  shuttle(ctx, x + 96, y - 12, 118, 0.12, '#d9a64b');
  shuttle(ctx, x + 186, y - 16, 112, -0.16, '#b5432e');
}

export default {
  async draw(ctx, W, H) {
    paper(ctx, W, H, { seed: 23, base: '#f4ecda', dark: '#e9dec8', fibers: 800, vignette: 0.12, grain: 0.16 });
    drawRoom(ctx, W);
    ceilingBeam(ctx);
    wallSample(ctx);
    drawDoor(ctx, W, H);
    drawFloor(ctx, W, H);
    spoolShelf(ctx, 60, 150, 250, 330);
    drawLoom(ctx);
    bench(ctx, 60, 940, 300);
    // 丁达尔暖光
    lightBeam(ctx, [[1900, 120], [1900, 790], [700, 1080], [400, 610]], '#ffedc0', 0.36, { blur: 40, comp: 'screen' });
    lightBeam(ctx, [[1900, 230], [1900, 660], [1010, 1030], [790, 690]], '#fff6dc', 0.26, { blur: 26, comp: 'screen' });
    lightBeam(ctx, [[1900, 330], [1900, 560], [1180, 900], [980, 640]], '#fffaf0', 0.18, { blur: 18, comp: 'screen' });
    softBlob(ctx, 760, 470, 430, 260, '#fff0cc', 0.2, -0.1, 'screen');
    const r = mulberry32(9);
    ctx.save();
    for (let i = 0; i < 120; i++) { const t = Math.pow(r(), 0.8), sp = (r() - 0.5) * (110 + t * 250), px = 1880 - t * 1300 + sp * 0.3, py = 430 + t * 380 + sp; ctx.fillStyle = rgba('#fff3d0', 0.16 + r() * 0.42); ctx.beginPath(); ctx.arc(px, py, 0.5 + r() * 1.1, 0, 6.2832); ctx.fill(); }
    ctx.restore();
    grainOverlay(ctx, W, H, { seed: 31, strength: 0.12 });
    bottomShade(ctx, W, H, { start: 0.78, strength: 0.2 });
  }
};
