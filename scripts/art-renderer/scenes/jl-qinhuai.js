// 江左补卷录 · 夜泊秦淮 · 万灯画舫 —— 空镜见人（画面无人物、无任何文字）
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade, rgba, mixHex } from '../lib/paper.js';
import { softBlob, mist, inkLine, wash, tileRoof, cloudBand, leaf, tree, brickField, gongbiMountain } from '../lib/gongbi.js';

const W = 1920, H = 1080, F = 1100, YH = 450, HC = 3.2, RW = 8, QY = 1.3, BZ = 30;
const P = (X, Y, Z) => [960 + F * X / Z, YH + F * (HC - Y) / Z];
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, a, b, c, d, fill) => { poly(ctx, [a, b, c, d]); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const line = (ctx, a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
const LIGHTS = [];
const TYPES = { red: ['#ff8a52', '#d92c1e', '#7a1210'], gold: ['#fff2b8', '#f5b342', '#a85f1c'], lotus: ['#ffeaf0', '#f58aa8', '#a83a5c'], orange: ['#ffc878', '#f0702a', '#9a3414'], moon: ['#ffffff', '#cfe6ee', '#6f97a8'] };
const TY = ['red', 'gold', 'red', 'orange', 'lotus', 'gold', 'moon', 'red'];
const BRK = F * RW / BZ;
// 画舫首尾（船头近左、船尾远右）
const BOW = [0.6, 21], STERN = [6.9, 24.8];
const bowS = P(BOW[0], 0, BOW[1]), sternS = P(STERN[0], 0, STERN[1]);
const boatLine = (x) => { const t = (x - bowS[0]) / (sternS[0] - bowS[0]); return t < 0 || t > 1 ? 0 : bowS[1] + (sternS[1] - bowS[1]) * t; };
const ywAt = (x) => { const d = Math.abs(x - 960); return d >= BRK ? YH + HC * d / RW : YH + F * HC / BZ; };
const waterY = (x) => Math.max(ywAt(x), boatLine(x));

function lattice(ctx, q, nu, nv, col, w) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
  for (let i = 1; i < nu; i++) { const u = i / nu, a = [q[0][0] + (q[1][0] - q[0][0]) * u, q[0][1] + (q[1][1] - q[0][1]) * u], b = [q[3][0] + (q[2][0] - q[3][0]) * u, q[3][1] + (q[2][1] - q[3][1]) * u]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  for (let j = 1; j < nv; j++) { const v = j / nv, a = [q[0][0] + (q[3][0] - q[0][0]) * v, q[0][1] + (q[3][1] - q[0][1]) * v], b = [q[1][0] + (q[2][0] - q[1][0]) * v, q[1][1] + (q[2][1] - q[1][1]) * v]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.stroke();
}

// ---------- 灯笼 ----------
function lantern(ctx, x, y, s, type, hang) {
  const c = TYPES[type];
  LIGHTS.push({ x, y, s, c: c[0] });
  if (hang > 0) { ctx.strokeStyle = 'rgba(24,14,10,0.9)'; ctx.lineWidth = Math.max(0.6, s * 0.045); ctx.beginPath(); ctx.moveTo(x, y - s * 1.1 - hang); ctx.lineTo(x, y - s * 1.08); ctx.stroke(); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  let g = ctx.createRadialGradient(x, y, 0, x, y, s * 6);
  g.addColorStop(0, rgba(c[1], 0.17)); g.addColorStop(0.3, rgba(c[1], 0.05)); g.addColorStop(1, rgba(c[1], 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 6, 0, 6.2832); ctx.fill();
  g = ctx.createRadialGradient(x, y, 0, x, y, s * 2.2);
  g.addColorStop(0, rgba(c[0], 0.42)); g.addColorStop(1, rgba(c[1], 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 2.2, 0, 6.2832); ctx.fill();
  ctx.restore();
  const bg = ctx.createRadialGradient(x - s * 0.12, y - s * 0.12, s * 0.05, x, y, s * 1.05);
  bg.addColorStop(0, c[0]); bg.addColorStop(0.5, c[1]); bg.addColorStop(1, c[2]);
  ctx.fillStyle = bg;
  if (type === 'lotus') {
    for (let k = -3; k <= 3; k++) {
      const a = k * 0.36, px = x + Math.sin(a) * s * 0.62, py = y + s * 0.55 - Math.cos(a) * s * 0.75;
      ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, 0, s * 0.26, s * 0.7, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = 'rgba(150,40,70,0.5)'; ctx.lineWidth = Math.max(0.5, s * 0.03); ctx.stroke(); ctx.restore();
    }
  } else if (type === 'gold') {
    ctx.beginPath(); ctx.moveTo(x - s * 0.5, y - s * 0.95); ctx.lineTo(x + s * 0.5, y - s * 0.95); ctx.lineTo(x + s * 0.8, y); ctx.lineTo(x + s * 0.5, y + s * 0.95); ctx.lineTo(x - s * 0.5, y + s * 0.95); ctx.lineTo(x - s * 0.8, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,60,10,0.75)'; ctx.lineWidth = Math.max(0.5, s * 0.045);
    ctx.beginPath(); ctx.moveTo(x - s * 0.5, y - s * 0.95); ctx.lineTo(x - s * 0.8, y); ctx.lineTo(x - s * 0.5, y + s * 0.95); ctx.moveTo(x + s * 0.5, y - s * 0.95); ctx.lineTo(x + s * 0.8, y); ctx.lineTo(x + s * 0.5, y + s * 0.95); ctx.moveTo(x, y - s * 0.95); ctx.lineTo(x, y + s * 0.95); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.ellipse(x, y, s * 0.76, s, 0, 0, 6.2832); ctx.fill();
    if (s > 9) {
      ctx.strokeStyle = type === 'moon' ? 'rgba(80,120,140,0.5)' : 'rgba(110,16,10,0.6)'; ctx.lineWidth = Math.max(0.5, s * 0.04);
      for (const k of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.moveTo(x + k * s * 0.5, y - s * 0.96); ctx.quadraticCurveTo(x + k * s * 1.5, y, x + k * s * 0.5, y + s * 0.96); ctx.stroke(); }
    }
    ctx.strokeStyle = type === 'moon' ? 'rgba(60,90,110,0.7)' : 'rgba(70,10,8,0.75)'; ctx.lineWidth = Math.max(0.5, s * 0.05);
    ctx.beginPath(); ctx.ellipse(x, y, s * 0.76, s, 0, 0, 6.2832); ctx.stroke();
  }
  ctx.fillStyle = '#c9962e';
  ctx.fillRect(x - s * 0.36, y - s * 1.14, s * 0.72, s * 0.2); ctx.fillRect(x - s * 0.3, y + s * 0.94, s * 0.6, s * 0.17);
  ctx.strokeStyle = type === 'moon' ? '#9fc4d2' : '#e0402c'; ctx.lineWidth = Math.max(0.6, s * 0.055);
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(x + i * s * 0.1, y + s * 1.1); ctx.lineTo(x + i * s * 0.17, y + s * 1.1 + s * 0.85); ctx.stroke(); }
}

// ---------- 夜空与远景 ----------
function sky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 520);
  g.addColorStop(0, '#0b1826'); g.addColorStop(0.35, '#102133'); g.addColorStop(0.7, '#1b384b'); g.addColorStop(0.9, '#2d4a57'); g.addColorStop(1, '#4a4c4a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  softBlob(ctx, 960, 470, 640, 150, '#c98a4a', 0.18, 0, 'screen');
  softBlob(ctx, 960, 452, 380, 86, '#e8b060', 0.14, 0, 'screen');
  const rnd = mulberry32(31);
  for (let i = 0; i < 170; i++) {
    const x = rnd() * W, y = rnd() * 300, r = 0.4 + rnd() * rnd() * 1.3;
    ctx.fillStyle = 'rgba(214,232,236,' + (0.12 + rnd() * 0.45) * (1 - y / 330) + ')';
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
  }
  // 淡月
  const mx = 1128, my = 104, mr = 30, m = document.createElement('canvas'); m.width = m.height = 140;
  const mc = m.getContext('2d');
  mc.fillStyle = '#f2f4e4'; mc.beginPath(); mc.arc(70, 70, mr, 0, 6.2832); mc.fill();
  mc.globalCompositeOperation = 'destination-out'; mc.beginPath(); mc.arc(56, 62, mr * 0.97, 0, 6.2832); mc.fill();
  const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 210);
  mg.addColorStop(0, 'rgba(180,214,222,0.3)'); mg.addColorStop(0.4, 'rgba(150,196,208,0.1)'); mg.addColorStop(1, 'rgba(150,196,208,0)');
  ctx.fillStyle = mg; ctx.fillRect(mx - 210, my - 210, 420, 420);
  ctx.drawImage(m, mx - 70, my - 70);
  // 工笔薄云
  cloudBand(ctx, 1010, 170, 560, 54, { color: '#35586a', line: '#9cc2cc', alpha: 0.5, seed: 3, lineAlpha: 0.3 });
  cloudBand(ctx, 1360, 96, 420, 40, { color: '#2f5062', line: '#9cc2cc', alpha: 0.42, seed: 5, lineAlpha: 0.25 });
  cloudBand(ctx, 760, 84, 380, 36, { color: '#2a4a5c', line: '#8fb6c2', alpha: 0.36, seed: 7, lineAlpha: 0.22 });
  mist(ctx, W, [300, 430], { color: '#3b6470', alpha: 0.16, count: 16, seed: 9, x0: 500, x1: 1420, rxMin: 160, rxMax: 420, ryMin: 14, ryMax: 40 });
}

function pavilion(ctx, cx, by) {
  const roof = (y, hw, hh, tip) => {
    ctx.beginPath(); ctx.moveTo(cx - hw - tip, y - tip * 1.15);
    ctx.quadraticCurveTo(cx - hw * 0.8, y - hh * 0.15, cx - hw * 0.6, y - hh); ctx.lineTo(cx + hw * 0.6, y - hh);
    ctx.quadraticCurveTo(cx + hw * 0.8, y - hh * 0.15, cx + hw + tip, y - tip * 1.15);
    ctx.quadraticCurveTo(cx + hw * 0.86, y + 1.5, cx + hw * 0.7, y); ctx.lineTo(cx - hw * 0.7, y);
    ctx.quadraticCurveTo(cx - hw * 0.86, y + 1.5, cx - hw - tip, y - tip * 1.15); ctx.closePath(); ctx.fill();
  };
  ctx.fillStyle = '#142430'; ctx.fillRect(cx - 48, by - 7, 96, 8);
  ctx.fillStyle = '#192c38'; ctx.fillRect(cx - 30, by - 30, 60, 24);
  ctx.fillStyle = '#12202a'; roof(by - 28, 44, 13, 10);
  ctx.fillStyle = '#192c38'; ctx.fillRect(cx - 21, by - 56, 42, 16);
  ctx.fillStyle = '#12202a'; roof(by - 54, 33, 16, 9);
  ctx.fillRect(cx - 1.5, by - 84, 3, 16); ctx.beginPath(); ctx.arc(cx, by - 86, 3, 0, 6.2832); ctx.fill();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(255,198,112,0.88)'; ctx.fillRect(cx - 25 + i * 11, by - 25, 6, 12); }
  for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(255,208,134,0.82)'; ctx.fillRect(cx - 17 + i * 9.5, by - 52, 5, 9); }
  softBlob(ctx, cx, by - 36, 110, 80, '#ffb050', 0.2, 0, 'screen');
}

function distant(ctx) {
  // 远山：工笔青绿夜山 + 银青月光勾脊
  const ridge = [[470, 302], [560, 274], [640, 258], [720, 276], [790, 252], [850, 234], [930, 254], [1010, 240], [1085, 226], [1160, 246], [1240, 236], [1345, 220], [1420, 244], [1500, 252], [1610, 238]];
  gongbiMountain(ctx, ridge, { base: 424, seed: 4, alpha: 0.95, top: '#0f2a3c', mid: '#1b4254', ochre: '#2a5560', foot: '#3d6268', cun: 1.1, gold: 0, line: 0.55, moss: 0.3, warm: 0.15 });
  inkLine(ctx, ridge.map(p => [p[0], p[1] - 1.2]), { w: 1.1, color: '#b8d8e2', alpha: 0.42, seed: 8, jitter: 0.4, taper: 0.2 });
  mist(ctx, W, [250, 330], { color: '#4a6e78', alpha: 0.22, count: 14, seed: 12, x0: 500, x1: 1500, rxMin: 140, rxMax: 360, ryMin: 12, ryMax: 30 });
  // 古城墙 + 垛口
  const n = makeNoise(5), x0 = 700, x1 = 1420, yb = 262;
  const wy = (x) => yb + (n.v(x * 0.004, 1) - 0.5) * 18;
  ctx.fillStyle = '#182b37'; ctx.beginPath(); ctx.moveTo(x0, yb + 46);
  for (let x = x0; x <= x1; x += 6) ctx.lineTo(x, wy(x));
  ctx.lineTo(x1, yb + 46); ctx.closePath(); ctx.fill();
  for (let x = x0 + 6; x < x1 - 8; x += 12) {
    const y = wy(x); ctx.fillStyle = '#1c303d'; ctx.fillRect(x, y - 6, 7, 7);
    ctx.fillStyle = 'rgba(255,196,130,0.26)'; ctx.fillRect(x, y - 6, 7, 1.3);
  }
  ctx.strokeStyle = 'rgba(255,200,140,0.16)'; ctx.lineWidth = 1.2; ctx.beginPath();
  for (let x = x0; x <= x1; x += 6) { if (x === x0) ctx.moveTo(x, wy(x) + 1); else ctx.lineTo(x, wy(x) + 1); } ctx.stroke();
  for (let x = x0 + 40; x < x1; x += 86) { ctx.fillStyle = 'rgba(8,16,22,0.5)'; ctx.fillRect(x, wy(x) + 12, 9, 18); }
  pavilion(ctx, 1150, wy(1150) - 2);
  softBlob(ctx, 1080, 300, 420, 60, '#e8a860', 0.16, 0, 'screen');
}

// ---------- 临水楼阁 ----------
function bay(ctx, sd, z0, z1, seed) {
  const rnd = mulberry32(seed * 131 + 7), xf = 9, xe = 7.7, xr = 12.6, h1 = 4.5;
  const eY = 7.45 + rnd() * 0.9, zm = (z0 + z1) / 2, sc = F / zm, bw = z1 - z0, lw = Math.max(0.6, sc * 0.03);
  const fq = (x, zA, zB, yA, yB) => [P(sd * x, yB, zA), P(sd * x, yB, zB), P(sd * x, yA, zB), P(sd * x, yA, zA)];
  // 山墙
  quad(ctx, P(sd * xf, QY, z0), P(sd * xr, QY, z0), P(sd * xr, eY, z0), P(sd * xf, eY, z0), '#4a5555');
  poly(ctx, [P(sd * xf, eY, z0), P(sd * xr, eY, z0), P(sd * xr, eY + 2.1, z0)]); ctx.fillStyle = '#434d4d'; ctx.fill();
  // 粉墙
  const pb = P(sd * xf, QY, zm), pt = P(sd * xf, eY, zm);
  quad(ctx, ...fq(xf, z0, z1, QY, eY), lin(ctx, 0, pb[1], 0, pt[1], [[0, '#2a3436'], [0.42, '#626d6c'], [1, '#3d4749']]));
  // 底层木构 + 暖光门扇
  quad(ctx, ...fq(xf, z0, z1, QY, h1), '#2a1a14');
  const nd = 3, dw = (bw - 0.5) / nd;
  for (let i = 0; i < nd; i++) {
    const a = z0 + 0.25 + i * dw + 0.14, b = z0 + 0.25 + (i + 1) * dw - 0.14, q = fq(xf, a, b, QY + 0.2, h1 - 0.45);
    quad(ctx, ...q, lin(ctx, 0, q[0][1], 0, q[3][1], [[0, '#e8a24e'], [1, '#9c4c1e']]));
    lattice(ctx, q, 3, 5, 'rgba(58,24,14,0.78)', lw);
  }
  // 二层花格木窗
  const wy0 = h1 + 1.0, wy1 = eY - 0.8, nw = 4, ww = (bw - 0.6) / nw;
  for (let i = 0; i < nw; i++) {
    const a = z0 + 0.3 + i * ww + 0.1, b = z0 + 0.3 + (i + 1) * ww - 0.1, q = fq(xf, a, b, wy0, wy1);
    quad(ctx, ...q, lin(ctx, 0, q[0][1], 0, q[3][1], [[0, '#ffd88a'], [0.6, '#e8963c'], [1, '#c46a22']]));
    lattice(ctx, q, 3, 4, 'rgba(66,26,14,0.85)', lw);
    ctx.strokeStyle = '#2c120c'; ctx.lineWidth = lw * 2.2; poly(ctx, q); ctx.stroke();
  }
  quad(ctx, ...fq(xf, z0, z1, eY - 0.5, eY), '#35160f');
  // 腰檐
  const xa = xf - 1.15;
  quad(ctx, P(sd * xa, h1 + 0.02, z0 - 0.15), P(sd * xa, h1 + 0.02, z1 + 0.15), P(sd * xf, h1 + 0.6, z1 + 0.15), P(sd * xf, h1 + 0.6, z0 - 0.15), '#1e2b32');
  line(ctx, P(sd * xa, h1 + 0.02, z0 - 0.15), P(sd * xa, h1 + 0.02, z1 + 0.15), 'rgba(255,170,90,0.55)', Math.max(1, sc * 0.06));
  // 屋顶
  tileRoof(ctx, [P(sd * xr, eY + 2.1, z0), P(sd * xr, eY + 2.1, z1), P(sd * xe, eY, z1), P(sd * xe, eY, z0)], { rows: 5, seed, color: '#1f2e37', light: '#7f9ba6', ridgeW: Math.max(0.7, sc * 0.03), alpha: 1 });
  const e0 = P(sd * xe, eY, z0), e1 = P(sd * xe, eY, z1);
  inkLine(ctx, [e0, e1], { w: Math.max(1.2, sc * 0.13), color: '#0f191f', alpha: 1, seed, taper: 0, jitter: 0.2 });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,160,80,0.42)'; ctx.lineWidth = Math.max(1, sc * 0.07);
  ctx.beginPath(); ctx.moveTo(e0[0], e0[1] + sc * 0.1); ctx.lineTo(e1[0], e1[1] + sc * 0.1); ctx.stroke(); ctx.restore();
  inkLine(ctx, [e0, [e0[0] - sd * sc * 0.3, e0[1] - sc * 0.38], [e0[0] - sd * sc * 0.78, e0[1] - sc * 1.0]], { w: Math.max(1.2, sc * 0.17), color: '#0d161b', alpha: 1, seed: seed + 1, taper: 0.8 });
  inkLine(ctx, [P(sd * xr, eY + 2.1, z0), P(sd * xr, eY + 2.1, z1)], { w: Math.max(1.4, sc * 0.16), color: '#0e171c', alpha: 1, seed: seed + 2, taper: 0, jitter: 0.2 });
  // 檐下花灯
  const L = (x, y, z, k) => { const p = P(sd * x, y, z); lantern(ctx, p[0], p[1], 0.56 * F / z, TY[(k + seed) % 8], 0.45 * F / z); };
  L(xe - 0.05, eY - 0.95, z0 + 1.4, 0); L(xe - 0.05, eY - 0.95, z1 - 1.4, 1); L(xa - 0.05, h1 - 0.6, zm, 2);
}

function quay(ctx, sd, zA, zB, seed, steps) {
  const cols = Math.max(6, Math.round((zB - zA) / 0.9));
  brickField(ctx, (u, v) => P(sd * RW, QY * (1 - v), zA * Math.pow(zB / zA, u)), cols, 3,
    { palette: ['#3a4a50', '#425358', '#34444a', '#495a5c', '#3d4b4c'], mortar: '#1b2529', seed, gap: 0.08, speck: 0.2, edgeLight: 0.14 });
  quad(ctx, P(sd * RW, QY, zA), P(sd * RW, QY, zB), P(sd * 9.2, QY, zB), P(sd * 9.2, QY, zA), '#5c6864');
  line(ctx, P(sd * RW, QY, zA), P(sd * RW, QY, zB), 'rgba(232,178,110,0.62)', Math.max(1, F / zA * 0.06));
  for (let z = zA; z <= zB + 0.01; z += 1.5) line(ctx, P(sd * 8.2, QY, z), P(sd * 8.2, QY + 0.95, z), '#203038', Math.max(0.8, F / z * 0.13));
  for (const hh of [0.95, 0.5]) inkLine(ctx, [P(sd * 8.2, QY + hh, zA), P(sd * 8.2, QY + hh, zB)], { w: Math.max(0.8, F / zA * 0.07), color: '#2b3d45', alpha: 1, seed: seed + hh * 10, taper: 0, jitter: 0.2 });
  inkLine(ctx, [P(sd * RW, 0.06, zA), P(sd * RW, 0.06, zB)], { w: Math.max(1.5, F / zA * 0.22), color: '#060f0e', alpha: 0.55, seed: seed + 3, taper: 0, jitter: 0.4 });
  if (steps) for (const zs of steps) {
    const za = zs, zb = zs + 3;
    quad(ctx, P(sd * RW, 0, za), P(sd * RW, 0, zb), P(sd * RW, QY, zb), P(sd * RW, QY, za), '#0d1417');
    for (let i = 1; i <= 4; i++) line(ctx, P(sd * (RW + 0.42 * i), QY * (1 - i / 4.3), za), P(sd * (RW + 0.42 * i), QY * (1 - i / 4.3), zb), 'rgba(214,180,128,0.6)', Math.max(1, F / za * 0.09));
  }
}
function quayLanterns(ctx, sd) {
  let k = sd > 0 ? 3 : 0;
  for (let z = 7.5; z <= 41; z += 3) {
    const s = F / z, a = P(sd * 8.2, QY, z), b = P(sd * 8.2, QY + 2.25, z), c = P(sd * 7.9, QY + 2.25, z);
    line(ctx, a, b, '#1b2428', Math.max(0.9, s * 0.08)); line(ctx, b, c, '#1b2428', Math.max(0.9, s * 0.06));
    const p = P(sd * 7.9, QY + 1.5, z);
    lantern(ctx, p[0], p[1], 0.5 * s, TY[k++ % 8], 0.42 * s);
  }
}

// ---------- 三孔石拱桥 ----------
function bridge(ctx) {
  const zf = BZ, zr = BZ + 3.2, top = (X) => 4.25 + 1.05 * (1 - (X / 8.6) ** 2);
  const face = (c) => { const a = P(-8.6, 0, zf); c.moveTo(a[0], a[1]); for (let i = 0; i <= 40; i++) { const X = -8.6 + 17.2 * i / 40, p = P(X, top(X), zf); c.lineTo(p[0], p[1]); } const b = P(8.6, 0, zf); c.lineTo(b[0], b[1]); c.closePath(); };
  ctx.save(); ctx.beginPath(); face(ctx); ctx.clip();
  brickField(ctx, (u, v) => P(-8.6 + 17.2 * u, 5.4 * v, zf), 30, 10, { palette: ['#34444b', '#3c4e55', '#2e3d44', '#425155', '#29373d'], mortar: '#161e22', seed: 5, gap: 0.06, speck: 0.25, edgeLight: 0.18 });
  ctx.fillStyle = lin(ctx, 0, 375, 0, 570, [[0, 'rgba(255,190,120,0.14)'], [0.5, 'rgba(10,20,26,0.12)'], [1, 'rgba(6,14,20,0.6)']]); ctx.fillRect(600, 360, 720, 220);
  ctx.restore();
  for (const [Xc, r] of [[0, 2.35], [-4.8, 1.95], [4.8, 1.95]]) {
    const c0 = P(Xc, 0, zf), rp = F * r / zf, cx = c0[0], cy = c0[1], c1 = P(Xc, 0, zr), r1 = F * r / zr;
    ctx.fillStyle = lin(ctx, 0, cy - r1, 0, cy, [[0, '#0c151a'], [0.5, '#2c2118'], [1, '#b06c2c']]);
    ctx.beginPath(); ctx.arc(cx, cy, rp, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#151d21'; ctx.beginPath(); ctx.arc(cx, cy, rp, Math.PI, 0); ctx.arc(c1[0], c1[1], r1, 0, Math.PI, true); ctx.closePath(); ctx.fill();
    softBlob(ctx, cx, cy - 4, rp * 0.9, rp * 0.45, '#ffb45a', 0.4, 0, 'screen');
    const rnd = mulberry32(Xc * 7 + 40);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 26; i++) { const yy = c1[1] - rnd() * rnd() * r1 * 0.9, xx = cx + (rnd() - 0.5) * rp * 1.4, l = 2 + rnd() * 9; ctx.strokeStyle = 'rgba(255,' + (170 + rnd() * 60 | 0) + ',90,' + (0.2 + rnd() * 0.5) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xx - l, yy); ctx.lineTo(xx + l, yy); ctx.stroke(); }
    ctx.restore();
    // 拱券石
    ctx.strokeStyle = '#6c7f84'; ctx.lineWidth = F * 0.4 / zf; ctx.beginPath(); ctx.arc(cx, cy, rp + F * 0.2 / zf, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = 'rgba(30,40,46,0.8)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 1; i < 18; i++) { const a = Math.PI + i * Math.PI / 18; ctx.moveTo(cx + Math.cos(a) * rp, cy + Math.sin(a) * rp); ctx.lineTo(cx + Math.cos(a) * (rp + F * 0.4 / zf), cy + Math.sin(a) * (rp + F * 0.4 / zf)); }
    ctx.stroke();
    ctx.strokeStyle = '#101a1f'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, rp, Math.PI, 0); ctx.stroke();
  }
  const pts = [], r2 = [], r3 = [];
  for (let i = 0; i <= 40; i++) { const X = -8.6 + 17.2 * i / 40; pts.push(P(X, top(X), zf)); }
  inkLine(ctx, pts, { w: F * 0.24 / zf, color: '#1a252a', alpha: 1, seed: 3, taper: 0, jitter: 0.3 });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; inkLine(ctx, pts.map(p => [p[0], p[1] + 5]), { w: 2, color: '#c98a4a', alpha: 0.5, seed: 4, taper: 0, jitter: 0.3 }); ctx.restore();
  for (let i = 0; i <= 26; i++) {
    const X = -8.4 + 16.8 * i / 26, t = top(X);
    r2.push(P(X, t + 0.82, zf)); r3.push(P(X, t + 0.22, zf));
    if (i < 26) { const X2 = X + 16.8 / 26, t2 = top(X2); poly(ctx, [P(X, t + 0.22, zf), P(X2, t2 + 0.22, zf), P(X2, t2 + 0.82, zf), P(X, t + 0.82, zf)]); ctx.fillStyle = i % 2 ? 'rgba(58,74,80,0.65)' : 'rgba(46,60,66,0.65)'; ctx.fill(); }
  }
  inkLine(ctx, r3, { w: F * 0.08 / zf, color: '#1e2a30', alpha: 1, seed: 5, taper: 0, jitter: 0.2 });
  inkLine(ctx, r2, { w: F * 0.13 / zf, color: '#2c3b42', alpha: 1, seed: 6, taper: 0, jitter: 0.2 });
  for (let i = 0; i <= 26; i++) { const X = -8.4 + 16.8 * i / 26, t = top(X); line(ctx, P(X, t, zf), P(X, t + 1.0, zf), '#223038', F * 0.17 / zf); }
  let k = 0;
  for (const X of [-6.9, -2.9, 2.9, 6.9]) {
    const t = top(X), a = P(X, t, zf), b = P(X, t + 2.0, zf);
    line(ctx, a, b, '#1a2429', 2.6);
    const p = P(X + 0.45, t + 1.5, zf);
    lantern(ctx, p[0], p[1], 0.42 * F / zf, TY[k++ % 8], 0.3 * F / zf);
  }
}

// ---------- 垂柳与法桐 ----------
function warmAt(x, y) { let m = 0; for (const L of LIGHTS) { const d = Math.hypot(L.x - x, L.y - y); if (d < 260) m = Math.max(m, 1 - d / 260); } return m; }
function willow(ctx) {
  const b = P(-8.4, QY, 11.2), rnd = mulberry32(404);
  const brs = [
    [[b[0], b[1] + 8], [b[0] + 26, b[1] - 120], [b[0] + 92, b[1] - 250], [b[0] + 212, b[1] - 372], [b[0] + 352, b[1] - 420], [b[0] + 505, b[1] - 398]],
    [[b[0] + 92, b[1] - 250], [b[0] + 175, b[1] - 300], [b[0] + 290, b[1] - 322], [b[0] + 410, b[1] - 300]],
    [[b[0] + 212, b[1] - 372], [b[0] + 300, b[1] - 450], [b[0] + 420, b[1] - 486], [b[0] + 545, b[1] - 470]],
    [[b[0] + 26, b[1] - 120], [b[0] - 6, b[1] - 215], [b[0] + 20, b[1] - 320], [b[0] + 96, b[1] - 392]]
  ];
  brs.forEach((pts, i) => tree(ctx, pts, i ? 7 : 22, i ? 2 : 5, { color: '#1d2320', bark: '#070908', seed: 60 + i, barkN: i ? 12 : 34, light: '#7a6238' }));
  const strands = [];
  const sample = (pts) => { const out = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 14; k++) { const t = k / 14; out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]); } return out; };
  brs.forEach((pts, bi) => { const sp = sample(pts); sp.forEach((p, j) => { if (j % 3 || (bi === 0 && j < 22)) return; strands.push([p[0] + (rnd() - 0.5) * 14, p[1] + (rnd() - 0.5) * 8]); }); });
  const cols = ['#2b4533', '#4d6c45', '#c99a48', '#f0bc5c'], paths = [[], [], [], []];
  for (const s of strands) {
    const L = 110 + rnd() * 300, sway = (rnd() - 0.5) * 60, w = warmAt(s[0], s[1] + L * 0.4);
    const pts = []; for (let k = 0; k <= 16; k++) { const t = k / 16; pts.push([s[0] + sway * t * t + Math.sin(t * 5 + s[0]) * 5, s[1] + L * t]); }
    paths[w > 0.82 ? 3 : w > 0.58 ? 2 : 0].push(pts);
    for (let k = 1; k <= 16; k++) {
      const p = pts[k], q = pts[k - 1], d = (k % 2 ? 1 : -1) * (0.5 + rnd() * 0.5), len = 7 + rnd() * 9;
      const wk = warmAt(p[0], p[1]), ci = wk > 0.82 ? 3 : wk > 0.58 ? 2 : (rnd() < 0.45 ? 1 : 0);
      paths[ci].push([[p[0], p[1]], [p[0] + Math.sin(d) * len, p[1] + Math.cos(d) * len * 0.9 + 2]]);
    }
  }
  ctx.save(); ctx.lineCap = 'round';
  for (const c of [0, 1, 2, 3]) {
    ctx.strokeStyle = cols[c]; ctx.globalAlpha = c < 2 ? 0.85 : 0.9;
    for (const pts of paths[c]) { if (pts[0].length === 2 && pts.length === 2) { ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.stroke(); } else { ctx.lineWidth = 1.1; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); } }
  }
  ctx.restore();
}
function planeTree(ctx) {
  const o = { color: '#151917', bark: '#070908', seed: 12, barkN: 26, light: '#7a6238' };
  tree(ctx, [[-30, 300], [70, 250], [170, 205], [260, 150], [330, 70]], 30, 6, o);
  tree(ctx, [[170, 205], [250, 214], [340, 188], [430, 150]], 12, 3, { ...o, seed: 13 });
  tree(ctx, [[70, 250], [100, 170], [150, 100], [176, 20]], 14, 3, { ...o, seed: 14 });
  const pal = ['#2e2412', '#5c4018', '#9a6a2c', '#d9a64b'];
  [[330, 80, 110, 70, 1], [410, 160, 90, 60, 2], [170, 60, 100, 70, 3], [250, 196, 80, 50, 4], [60, 190, 80, 60, 5]].forEach(([x, y, rx, ry, s]) =>
    leafBlobs(ctx, x, y, rx, ry, pal, 55 + s * 9, 15, s));
}
function leafBlobs(ctx, cx, cy, rx, ry, pal, count, size, seed) {
  const rnd = mulberry32(seed * 97);
  for (let i = 0; i < count; i++) {
    const a = rnd() * 6.2832, r = Math.pow(rnd(), 0.6), x = cx + Math.cos(a) * r * rx, y = cy + Math.sin(a) * r * ry, w = warmAt(x, y);
    const k = Math.min(0.999, rnd() * 0.62 + w * 0.22), c = k > 0.8 ? '#e2b052' : pal[Math.floor(k * pal.length)];
    leaf(ctx, x, y, size + rnd() * size, rnd() * 6.2832, c, { type: 'plane', vein: 0.3, shade: 0.2, alpha: 0.95 });
  }
}

// ---------- 金陵画舫 ----------
function boat(ctx, wake) {
  let ux = BOW[0] - STERN[0], uz = BOW[1] - STERN[1]; const L = Math.hypot(ux, uz); ux /= L; uz /= L;
  const vx = -uz, vz = ux, cx = (BOW[0] + STERN[0]) / 2, cz = (BOW[1] + STERN[1]) / 2;
  const B = (a, b, h) => P(cx + a * ux + b * vx, h, cz + a * uz + b * vz);
  const w = (a) => 1.32 * (1 - 0.8 * Math.pow(Math.abs(a) / 4.8, 2.4));
  const hs = (a) => 0.7 + 0.62 * Math.pow(Math.abs(a) / 4.8, 2.6) + (a > 0 ? 0.3 * a / 4.8 : 0);
  const AS = []; for (let a = -4.8; a <= 4.801; a += 0.4) AS.push(a);
  const wood = '#3d1710', glowQ = (q) => quad(ctx, q[0], q[1], q[2], q[3], lin(ctx, 0, q[0][1], 0, q[3][1], [[0, '#ffe6a6'], [0.6, '#f8ae50'], [1, '#dc7c2c']]));
  const roofQ = (q, n) => {
    quad(ctx, q[0], q[1], q[2], q[3], '#1a272e');
    ctx.strokeStyle = 'rgba(126,156,166,0.3)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 1; i < n; i++) { const u = i / n, a = [q[0][0] + (q[1][0] - q[0][0]) * u, q[0][1] + (q[1][1] - q[0][1]) * u], b = [q[3][0] + (q[2][0] - q[3][0]) * u, q[3][1] + (q[2][1] - q[3][1]) * u]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; line(ctx, q[3], q[2], 'rgba(255,170,90,0.6)', 2); ctx.restore();
  };
  const horn = (a, b, h, da, db, dh) => { const p0 = B(a, b, h), p1 = B(a + da * 0.5, b + db * 0.5, h + dh * 0.45), p2 = B(a + da, b + db, h + dh); inkLine(ctx, [p0, p1, p2], { w: 3.4, color: '#0d161b', alpha: 1, seed: 5, taper: 0.8 }); };
  if (wake) {
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.lineCap = 'round';
    for (let k = 1; k <= 4; k++) { ctx.strokeStyle = 'rgba(190,222,228,' + (0.3 - k * 0.05) + ')'; ctx.lineWidth = 1.6 - k * 0.2; ctx.beginPath(); for (let a = -5.6 - k * 0.3; a <= 5.4; a += 0.4) { const p = B(a, w(Math.max(-4.8, Math.min(4.8, a))) * 0.8 + 0.2 * k + (Math.abs(a) > 4.8 ? (Math.abs(a) - 4.8) * 0.25 : 0), 0); if (a === -5.6 - k * 0.3) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); } ctx.stroke(); }
    ctx.restore();
  }
  // 船面
  const deck = AS.map(a => B(a, w(a), hs(a))).concat(AS.slice().reverse().map(a => B(a, -w(a), hs(a))));
  poly(ctx, deck); ctx.fillStyle = lin(ctx, 0, bowS[1] - 40, 0, bowS[1] + 10, [[0, '#b8763c'], [1, '#6a3a20']]); ctx.fill();
  // 远侧船栏
  const rail = (sg, col, wd) => { const tp = []; for (let a = -4.4; a <= 4.41; a += 0.55) { const p0 = B(a, sg * w(a), hs(a)), p1 = B(a, sg * w(a), hs(a) + 0.55); line(ctx, p0, p1, col, wd); tp.push(p1); } inkLine(ctx, tp, { w: wd * 1.2, color: col, alpha: 1, seed: 7, taper: 0, jitter: 0.15 }); };
  rail(-1, '#34120c', 1.6);
  // 船舱
  const h0 = 0.8, h1 = 2.45, a0 = -2.7, a1 = 2.5, hb = 1.05;
  quad(ctx, B(a1, -hb, h0), B(a1, hb, h0), B(a1, hb, h1), B(a1, -hb, h1), wood);
  glowQ([B(a1, -0.55, 1.0), B(a1, 0.55, 1.0), B(a1, 0.55, 2.15), B(a1, -0.55, 2.15)]);
  lattice(ctx, [B(a1, -0.55, 2.15), B(a1, 0.55, 2.15), B(a1, 0.55, 1.0), B(a1, -0.55, 1.0)], 3, 4, 'rgba(70,26,12,0.85)', 1.4);
  quad(ctx, B(a0, hb, h0), B(a1, hb, h0), B(a1, hb, h1), B(a0, hb, h1), lin(ctx, 0, B(0, hb, h1)[1], 0, B(0, hb, h0)[1], [[0, '#4a1c12'], [1, '#2a0f0a']]));
  for (let i = 0; i < 5; i++) {
    const a = -2.42 + i * 1.0, q = [B(a, hb, 2.15), B(a + 0.82, hb, 2.15), B(a + 0.82, hb, 1.15), B(a, hb, 1.15)];
    glowQ(q); lattice(ctx, q, 3, 3, 'rgba(70,26,12,0.85)', 1.3);
    const c = B(a + 0.41, hb, 1.65); ctx.strokeStyle = 'rgba(90,34,14,0.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(c[0], c[1], 7, 0, 6.2832); ctx.stroke();
    ctx.strokeStyle = '#240d08'; ctx.lineWidth = 2; poly(ctx, q); ctx.stroke();
  }
  line(ctx, B(a0, hb, 1.02), B(a1, hb, 1.02), 'rgba(217,166,75,0.7)', 1.4);
  // 下檐
  roofQ([B(a0 - 0.5, -hb, h1), B(a1 + 0.5, -hb, h1), B(a1 + 0.8, -1.75, 2.15), B(a0 - 0.8, -1.75, 2.15)], 22);
  roofQ([B(a0 - 0.5, hb, h1), B(a1 + 0.5, hb, h1), B(a1 + 0.8, 1.75, 2.15), B(a0 - 0.8, 1.75, 2.15)], 26);
  roofQ([B(a1 + 0.5, hb, h1), B(a1 + 0.5, -hb, h1), B(a1 + 0.8, -1.75, 2.15), B(a1 + 0.8, 1.75, 2.15)], 10);
  horn(a1 + 0.8, 1.75, 2.15, 0.45, 0.35, 0.5); horn(a0 - 0.8, 1.75, 2.15, -0.45, 0.35, 0.5); horn(a1 + 0.8, -1.75, 2.15, 0.45, -0.35, 0.5);
  // 上层
  const u0 = -1.9, u1 = 1.7, ub = 0.7, h2 = 3.0;
  quad(ctx, B(u1, -ub, h1), B(u1, ub, h1), B(u1, ub, h2), B(u1, -ub, h2), wood);
  glowQ([B(u1, -0.36, 2.55), B(u1, 0.36, 2.55), B(u1, 0.36, 2.9), B(u1, -0.36, 2.9)]);
  quad(ctx, B(u0, ub, h1), B(u1, ub, h1), B(u1, ub, h2), B(u0, ub, h2), '#44190f');
  for (let i = 0; i < 4; i++) { const a = -1.66 + i * 0.86, q = [B(a, ub, 2.9), B(a + 0.62, ub, 2.9), B(a + 0.62, ub, 2.55), B(a, ub, 2.55)]; glowQ(q); lattice(ctx, q, 2, 2, 'rgba(70,26,12,0.85)', 1); }
  roofQ([B(u0 - 0.6, -1.2, h2), B(u1 + 0.6, -1.2, h2), B(u1 - 0.2, 0, 3.78), B(u0 + 0.2, 0, 3.78)], 16);
  poly(ctx, [B(u1 + 0.6, 1.2, h2), B(u1 + 0.6, -1.2, h2), B(u1 - 0.2, 0, 3.78)]); ctx.fillStyle = '#2a130d'; ctx.fill();
  roofQ([B(u0 - 0.6, 1.2, h2), B(u1 + 0.6, 1.2, h2), B(u1 - 0.2, 0, 3.78), B(u0 + 0.2, 0, 3.78)], 20);
  inkLine(ctx, [B(u0 + 0.2, 0, 3.78), B(u1 - 0.2, 0, 3.78)], { w: 4, color: '#0c1419', alpha: 1, seed: 8, taper: 0, jitter: 0.1 });
  for (const a of [u0 + 0.2, u1 - 0.2]) { const p = B(a, 0, 3.86); ctx.fillStyle = '#d9a64b'; ctx.beginPath(); ctx.arc(p[0], p[1], 3.4, 0, 6.2832); ctx.fill(); }
  horn(u1 + 0.6, 1.2, h2, 0.4, 0.3, 0.45); horn(u0 - 0.6, 1.2, h2, -0.4, 0.3, 0.45); horn(u1 + 0.6, -1.2, h2, 0.4, -0.3, 0.45);
  // 船身
  const hull = AS.map(a => B(a, w(a), hs(a))).concat(AS.slice().reverse().map(a => B(a, w(a) * 0.78, 0)));
  const yb = B(0, w(0), 0)[1];
  poly(ctx, hull); ctx.fillStyle = lin(ctx, 0, yb - 45, 0, yb + 6, [[0, '#5a2116'], [0.6, '#3a130d'], [1, '#160807']]); ctx.fill();
  for (const k of [0.36, 0.68]) { ctx.strokeStyle = 'rgba(20,6,4,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); AS.forEach((a, i) => { const p = B(a, w(a) * (1 - 0.22 * k), hs(a) * (1 - k)); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
  inkLine(ctx, AS.map(a => B(a, w(a), hs(a))), { w: 2.4, color: '#d9a64b', alpha: 0.85, seed: 9, taper: 0, jitter: 0.1 });
  rail(1, '#6a2416', 2.2);
  ctx.fillStyle = '#e0b25a'; for (let a = -4.1; a <= 4.2; a += 0.55) { const p = B(a, w(a), hs(a) + 0.27); ctx.beginPath(); ctx.arc(p[0], p[1], 1.5, 0, 6.2832); ctx.fill(); }
  // 船头船尾宫灯
  for (const [a, da] of [[3.9, 0.5], [-3.9, -0.5]]) {
    const p0 = B(a, 0, hs(a)), p1 = B(a + da * 0.3, 0, 2.85), p2 = B(a + da, 0, 3.0);
    inkLine(ctx, [p0, p1, p2], { w: 2.6, color: '#2a0f0a', alpha: 1, seed: 10, taper: 0.3 });
    for (const sg of [-1, 1]) { const q = B(a + da, sg * 0.62, 2.9); line(ctx, p2, q, '#2a0f0a', 1.6); const c = B(a + da, sg * 0.62, 2.28); lantern(ctx, c[0], c[1], 0.36 * F / cz, 'red', c[1] - q[1] - 6); }
  }
  softBlob(ctx, B(0, hb, 1.7)[0], B(0, hb, 1.7)[1], 190, 80, '#ffb050', 0.22, 0, 'screen');
}

// ---------- 万灯碎金河面 ----------
function water(ctx, S, k = 1) {
  // 注意：getImageData/putImageData 读写的是真实设备像素（2880×1620），必须按 k 换算
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const img = ctx.getImageData(0, 0, cw, ch), d = img.data, src = S.getContext('2d').getImageData(0, 0, cw, ch).data;
  const n1 = makeNoise(77), y0 = Math.floor((YH + F * HC / BZ) * k) + 1;
  for (let py = y0; py < ch; py++) {
    const y = py / k, dep = y - 560, amp = 2 + dep * 0.05, wt = Math.min(1, dep / 500);
    const br = 26 - 17 * wt, bgc = 64 - 36 * wt, bb = 74 - 38 * wt;
    for (let px = 0; px < cw; px++) {
      const x = px / k;
      const yw = waterY(x); if (y <= yw) continue;
      const bl = bowS[1] + (sternS[1] - bowS[1]) * (x - bowS[0]) / (sternS[0] - bowS[0]);
      const wb = Math.max(0, Math.min(1, (x - bowS[0] + 90) / 100, (sternS[0] + 90 - x) / 100));
      const yq = ywAt(x);
      const ph = n1.v(x * 0.011, y * 0.045) * 6.2832;
      const dx = amp * (Math.sin(y * 0.47 + ph) * 0.62 + Math.sin(y * 1.21 + x * 0.045) * 0.38);
      let ys = (yq - (y - yq) * 0.85) * (1 - wb) + (bl - (y - bl) * 0.85) * wb + amp * 0.35 * Math.sin(x * 0.06 + y * 0.31);
      ys = ys < 0 ? 0 : ys > H - 1 ? H - 1 : ys;
      const band = Math.pow(0.5 + 0.5 * Math.sin(y * 0.62 + ph * 1.7 + Math.sin(x * 0.03) * 2), 1.5);
      let r = 0, g = 0, b = 0, mx = 0;
      for (let t = -1; t <= 1; t++) {
        let xx = (x + dx + t * amp * 0.55) * k; xx = xx < 0 ? 0 : xx > cw - 1 ? cw - 1 : xx;
        const q = ((ys * k | 0) * cw + (xx | 0)) * 4, R = src[q], G = src[q + 1], Bl = src[q + 2], l = R * 0.3 + G * 0.59 + Bl * 0.11;
        r += R; g += G; b += Bl; if (l > mx) mx = l;
      }
      const boost = mx > 110 ? 1 + Math.min(0.6, (mx - 110) / 200) : 1;
      const m = (0.22 + 0.66 * band) * boost, wq = 0.75 - 0.3 * band, o = (py * cw + px) * 4;
      d[o] = br * wq + r * m / 3; d[o + 1] = bgc * wq + g * m / 3; d[o + 2] = bb * wq + b * m / 3; d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const rnd = mulberry32(99);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const L of LIGHTS) {
    const yw = waterY(L.x), yr = yw + (yw - L.y) / 0.85;
    if (yr > H + 80 || yr < yw) continue;
    const n = Math.round(12 + L.s * 0.9), sp = 60 + L.s * 5;
    for (let i = 0; i < n; i++) {
      const yy = yr + (rnd() - 0.4) * sp + rnd() * 70, xx = L.x + (rnd() - 0.5) * (L.s * 3.4 + 18) + (rnd() - 0.5) * 34;
      if (yy < waterY(xx) + 2 || yy > H) continue;
      const len = (3 + rnd() * rnd() * 26) * (0.6 + (yy - 560) / 400), a = (0.16 + rnd() * 0.5) * Math.max(0, 1 - Math.abs(yy - yr) / (sp * 1.5));
      ctx.strokeStyle = rgba(L.c, a); ctx.lineWidth = 0.8 + rnd() * 1.7 * (0.6 + (yy - 560) / 500);
      ctx.beginPath(); ctx.moveTo(xx - len, yy); ctx.lineTo(xx + len, yy); ctx.stroke();
    }
  }
  for (let i = 0; i < 1300; i++) {
    const t = Math.pow(rnd(), 0.7), yy = 572 + t * 506, xx = rnd() * W;
    if (yy < waterY(xx) + 3) continue;
    const len = (4 + rnd() * 30) * (0.5 + t * 1.6);
    ctx.strokeStyle = rnd() < 0.35 ? 'rgba(255,214,150,' + (0.05 + rnd() * 0.14) + ')' : 'rgba(150,205,210,' + (0.04 + rnd() * 0.11) + ')';
    ctx.lineWidth = 0.6 + t * 1.5; ctx.beginPath(); ctx.moveTo(xx - len, yy); ctx.lineTo(xx + len, yy); ctx.stroke();
  }
  ctx.restore();
}

// ---------- 前景：石栏压顶与素笺 ----------
function foreground(ctx) {
  const rnd = mulberry32(88), A = [1128, 1080], Bp = [1288, 992], C = [1920, 962];
  const top = (c) => { c.moveTo(A[0], A[1]); c.lineTo(Bp[0], Bp[1]); c.lineTo(C[0], C[1]); c.lineTo(1920, 1080); c.closePath(); };
  ctx.save(); ctx.filter = 'blur(16px)'; ctx.fillStyle = 'rgba(2,7,9,0.7)'; ctx.beginPath(); ctx.moveTo(A[0] - 22, A[1]); ctx.lineTo(Bp[0] - 22, Bp[1] - 14); ctx.lineTo(C[0], C[1] - 14); ctx.lineTo(1920, 1080); ctx.closePath(); ctx.fill(); ctx.restore();
  wash(ctx, top, { grad: { x0: 1250, y0: 955, x1: 1820, y1: 1095, stops: [[0, '#b0a68a', 1], [0.4, '#7c8580', 1], [1, '#465356', 1]] }, alpha: 1, layers: 2, seed: 61, mottle: 0.55 });
  ctx.save(); ctx.beginPath(); top(ctx); ctx.clip();
  for (let i = 0; i < 900; i++) { const x = 1120 + rnd() * 800, y = 960 + rnd() * 120, r = 0.5 + rnd() * 1.6; ctx.fillStyle = rnd() < 0.55 ? 'rgba(18,26,28,' + (0.1 + rnd() * 0.25) + ')' : 'rgba(226,222,204,' + (0.06 + rnd() * 0.16) + ')'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
  softBlob(ctx, 1420, 985, 380, 90, '#ffb060', 0.3, 0, 'screen');
  ctx.restore();
  // 回纹雕饰
  const dx = C[0] - Bp[0], dy = C[1] - Bp[1], dl = Math.hypot(dx, dy);
  ctx.save(); ctx.transform(dx / dl, dy / dl, -dy / dl, dx / dl, Bp[0], Bp[1]); ctx.lineJoin = 'miter';
  const carve = (fn, w) => { ctx.save(); ctx.translate(1.6, 1.6); ctx.strokeStyle = 'rgba(232,228,208,0.26)'; ctx.lineWidth = w; ctx.beginPath(); fn(); ctx.stroke(); ctx.restore(); ctx.strokeStyle = 'rgba(14,22,24,0.62)'; ctx.lineWidth = w; ctx.beginPath(); fn(); ctx.stroke(); };
  carve(() => { for (let u = 46; u < dl; u += 36) { ctx.moveTo(u, 12); ctx.lineTo(u, 34); ctx.lineTo(u + 24, 34); ctx.lineTo(u + 24, 17); ctx.lineTo(u + 7, 17); ctx.lineTo(u + 7, 27); ctx.lineTo(u + 17, 27); ctx.lineTo(u + 17, 23); } ctx.moveTo(30, 44); ctx.lineTo(dl, 44); }, 2.2);
  for (const u of [120, 520]) carve(() => { for (let k = 0; k < 2; k++) { const cx = u + k * 64, cy = 92; for (let a = 0; a < 9.6; a += 0.2) { const r = 4 + a * 3.2, x = cx + Math.cos(a + k * 3.14) * r, y = cy + Math.sin(a + k * 3.14) * r * 0.8; if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } } }, 2);
  ctx.restore();
  line(ctx, Bp, C, 'rgba(240,188,120,0.85)', 3); line(ctx, A, Bp, 'rgba(236,190,128,0.75)', 2.6);
  line(ctx, [Bp[0] + 3, Bp[1] + 5], [C[0], C[1] + 5], 'rgba(12,20,22,0.6)', 2);
  // 望柱
  quad(ctx, [1236, 972], [1332, 966], [1332, 1080], [1236, 1080], lin(ctx, 1236, 0, 1332, 0, [[0, '#6d7876'], [1, '#434f52']]));
  quad(ctx, [1222, 944], [1318, 938], [1332, 966], [1236, 972], '#808a84');
  quad(ctx, [1212, 928], [1328, 921], [1340, 946], [1224, 953], lin(ctx, 1212, 928, 1340, 946, [[0, '#a39c86'], [1, '#6f7a78']]));
  line(ctx, [1212, 928], [1328, 921], 'rgba(244,196,130,0.85)', 2.4); line(ctx, [1212, 928], [1224, 953], 'rgba(244,196,130,0.8)', 2.4);
  const pc = [1282, 898];
  ctx.fillStyle = lin(ctx, pc[0] - 32, pc[1] - 30, pc[0] + 32, pc[1] + 30, [[0, '#a8a08a'], [1, '#55615f']]);
  ctx.beginPath(); ctx.ellipse(pc[0], pc[1], 31, 29, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(20,28,30,0.55)'; ctx.lineWidth = 1.4;
  for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.ellipse(pc[0] + k * 10, pc[1] + 3, 8, 24 - Math.abs(k) * 3, k * 0.12, 0, 6.2832); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(244,196,130,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(pc[0], pc[1], 31, 29, 0, 3.3, 5.2); ctx.stroke();
  // 素笺折封（空白无字）
  ctx.save(); ctx.translate(1604, 1018); ctx.rotate(-0.045);
  ctx.save(); ctx.filter = 'blur(8px)'; ctx.fillStyle = 'rgba(6,10,10,0.65)'; ctx.fillRect(-118, -42, 250, 100); ctx.restore();
  ctx.fillStyle = lin(ctx, -125, -50, 125, 50, [[0, '#f7eed4'], [0.5, '#ecdfba'], [1, '#d6c496']]); ctx.fillRect(-125, -50, 250, 100);
  ctx.fillStyle = 'rgba(120,96,60,0.13)'; ctx.fillRect(-42, -50, 84, 100);
  ctx.strokeStyle = 'rgba(110,86,52,0.42)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-42, -50); ctx.lineTo(-42, 50); ctx.moveTo(42, -50); ctx.lineTo(42, 50); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,230,0.55)'; ctx.beginPath(); ctx.moveTo(-40.5, -50); ctx.lineTo(-40.5, 50); ctx.moveTo(43.5, -50); ctx.lineTo(43.5, 50); ctx.stroke();
  ctx.fillStyle = 'rgba(255,249,228,0.38)'; ctx.beginPath(); ctx.moveTo(-125, -50); ctx.lineTo(0, 6); ctx.lineTo(125, -50); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(96,74,44,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-125, -50); ctx.lineTo(0, 6); ctx.lineTo(125, -50); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,230,0.65)'; ctx.beginPath(); ctx.moveTo(-123, -47.4); ctx.lineTo(0, 8.6); ctx.lineTo(123, -47.4); ctx.stroke();
  ctx.strokeStyle = 'rgba(90,70,40,0.55)'; ctx.lineWidth = 1.2; ctx.strokeRect(-125, -50, 250, 100);
  // 干桂花
  const tw = [[-36, 42], [-14, 26], [8, 10], [30, -2], [52, -10]];
  inkLine(ctx, tw, { w: 2.6, color: '#4e3a1e', alpha: 1, seed: 21, taper: 0.6 });
  inkLine(ctx, [[8, 10], [14, 28], [26, 38]], { w: 1.6, color: '#4e3a1e', alpha: 1, seed: 22, taper: 0.7 });
  inkLine(ctx, [[-14, 26], [-30, 16], [-44, 14]], { w: 1.5, color: '#4e3a1e', alpha: 1, seed: 23, taper: 0.7 });
  for (const [x, y, s, a] of [[-30, 16, 22, -1.7], [26, 38, 20, 0.9], [52, -10, 18, -1.2]]) leaf(ctx, x, y, s, a, '#6f6a34', { vein: 0.5, shade: 0.3, outline: 0.4 });
  const fc = ['#f4bb36', '#e99c28', '#f8d352', '#dc8c20'];
  for (let i = 0; i < 46; i++) {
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
    const k = ctx.canvas.width / W;
    const S = document.createElement('canvas'); S.width = Math.round(W * k); S.height = Math.round(H * k); const s = S.getContext('2d'); s.scale(k, k);
    sky(s); distant(s);
    for (let i = 10; i >= 0; i--) for (const sd of [-1, 1]) bay(s, sd, 30 + i * 6, 36 + i * 6, 20 + i + (sd > 0 ? 50 : 0));
    quay(s, -1, 30, 96, 11); quay(s, 1, 30, 96, 12);
    mist(s, W, [310, 520], { color: '#3d5a63', alpha: 0.2, count: 30, seed: 8, x0: 600, x1: 1320, rxMin: 120, rxMax: 380, ryMin: 14, ryMax: 46 });
    softBlob(s, 960, 476, 270, 74, '#ffb060', 0.2, 0, 'screen');
    bridge(s);
    for (let i = 3; i >= 0; i--) for (const sd of [-1, 1]) bay(s, sd, 6 + i * 6, 12 + i * 6, 40 + i + (sd > 0 ? 50 : 0));
    quay(s, -1, 5.5, 30, 13, [14.5]); quay(s, 1, 5.5, 30, 14, [20.5]);
    quayLanterns(s, -1); quayLanterns(s, 1);
    for (const L of LIGHTS) softBlob(s, L.x, L.y, L.s * 9, L.s * 9, L.c, 0.045, 0, 'screen');
    willow(s); planeTree(s);
    boat(s, false);
    ctx.drawImage(S, 0, 0, W, H);
    water(ctx, S, k);
    boat(ctx, true);
    foreground(ctx);
    grainOverlay(ctx, W, H, { seed: 12, strength: 0.16 });
    bottomShade(ctx, W, H, { start: 0.76, strength: 0.28, color: '#0b1418' });
  }
};
