// 江左补卷录 · 彭城大风 —— 徐州汉画像石拓片工坊 · 车马云龙石刻（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob } from '../lib/gongbi.js';

const W = 1920, H = 1080, TAU = 6.2832;
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const trace = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); };
const arc = (ctx, x, y, r, a0, a1, ccw) => { ctx.arc(x, y, Math.max(0.5, r), a0, a1, ccw); };
const el = (c, cx, cy, rx, ry, rot) => { c.moveTo(cx + Math.cos(rot) * rx, cy + Math.sin(rot) * rx); c.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), rot, 0, TAU); };

// 石面局部坐标（1000×560）→ 屏幕
const SO = [436, 268], EX = [1.03, -0.014], EY = [0.026, 0.975], SW = 1000, SH = 560;
const S = (u, v) => [SO[0] + EX[0] * u + EY[0] * v, SO[1] + EX[1] * u + EY[1] * v];
const T = (ctx, x, y, s, fn) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(); ctx.restore(); };

function horsePath(c) { // 汉马剪影（古拙几何）
  c.moveTo(-46, -8); c.bezierCurveTo(-30, -20, 6, -18, 22, -12); c.bezierCurveTo(30, -26, 36, -40, 44, -52);
  c.lineTo(60, -58); c.lineTo(66, -48); c.lineTo(54, -44); c.bezierCurveTo(50, -30, 50, -14, 44, -2);
  c.lineTo(40, 34); c.lineTo(34, 34); c.lineTo(34, 6); c.lineTo(24, 4); c.lineTo(22, 30); c.lineTo(16, 30); c.lineTo(14, 4);
  c.lineTo(-26, 6); c.lineTo(-30, 32); c.lineTo(-36, 32); c.lineTo(-36, 4); c.lineTo(-42, 2); c.lineTo(-52, 28); c.lineTo(-58, 26); c.lineTo(-48, -2); c.closePath();
  c.moveTo(-46, -8); c.bezierCurveTo(-60, -16, -72, -4, -74, 10); c.bezierCurveTo(-64, 2, -56, -2, -48, -2); c.closePath();
}
const spiral = (cx, cy, r, turns, dir = 1, n = 46) => { const p = []; for (let i = 0; i <= n; i++) { const t = i / n, a = t * turns * TAU * dir, q = r * (1 - t * 0.82); p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q * 0.85]); } return p; };

// 汉画像石浅浮雕：阴刻凹槽（左上内壁暗影 + 右下受光沿）；mode='rub' 时为黑底白线拓片
function carving(ctx, mode) {
  const stone = mode === 'stone';
  const F = (fn) => {
    if (stone) {
      ctx.save(); ctx.fillStyle = 'rgba(232,238,236,0.32)'; ctx.translate(2, 2.4); ctx.beginPath(); fn(ctx); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = '#37424a'; ctx.beginPath(); fn(ctx); ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(8,12,16,0.5)'; ctx.lineWidth = 1.3; ctx.translate(-1.2, -1.4); ctx.beginPath(); fn(ctx); ctx.stroke(); ctx.restore();
    } else { ctx.save(); ctx.fillStyle = 'rgba(233,226,208,0.94)'; ctx.beginPath(); fn(ctx); ctx.fill(); ctx.restore(); }
  };
  const L = (pts, w = 3) => {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (stone) {
      ctx.strokeStyle = 'rgba(232,238,236,0.3)'; ctx.lineWidth = w; ctx.translate(1.6, 2); trace(ctx, pts); ctx.stroke();
      ctx.translate(-1.6, -2); ctx.strokeStyle = '#37424a'; trace(ctx, pts); ctx.stroke();
    } else { ctx.strokeStyle = 'rgba(233,226,208,0.92)'; ctx.lineWidth = w; trace(ctx, pts); ctx.stroke(); }
    ctx.restore();
  };
  // —— 边框锯齿纹 ——
  for (let x = 30; x < SW - 44; x += 26) {
    F((c) => { c.moveTo(x, 22); c.lineTo(x + 20, 22); c.lineTo(x + 10, 44); c.closePath(); });
    F((c) => { c.moveTo(x, SH - 22); c.lineTo(x + 20, SH - 22); c.lineTo(x + 10, SH - 44); c.closePath(); });
  }
  for (let y = 62; y < SH - 70; y += 26) {
    F((c) => { c.moveTo(22, y); c.lineTo(22, y + 20); c.lineTo(44, y + 10); c.closePath(); });
    F((c) => { c.moveTo(SW - 22, y); c.lineTo(SW - 22, y + 20); c.lineTo(SW - 44, y + 10); c.closePath(); });
  }
  L([[54, 54], [SW - 54, 54], [SW - 54, SH - 54], [54, SH - 54], [54, 54]], 2.6);
  // —— 上栏：双马轩车出行图 ——
  const wheel = (cx, cy, r) => F((c) => {
    c.moveTo(cx + r, cy); arc(c, cx, cy, r, 0, TAU); c.moveTo(cx + r - 7, cy); arc(c, cx, cy, r - 7, 0, TAU, true);
    el(c, cx, cy, 7, 7, 0);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU, x1 = cx + Math.cos(a) * 8, y1 = cy + Math.sin(a) * 8, x2 = cx + Math.cos(a) * (r - 7), y2 = cy + Math.sin(a) * (r - 7);
      const nx = Math.cos(a + 1.5708) * 1.7, ny = Math.sin(a + 1.5708) * 1.7;
      c.moveTo(x1 + nx, y1 + ny); c.lineTo(x2 + nx, y2 + ny); c.lineTo(x2 - nx, y2 - ny); c.lineTo(x1 - nx, y1 - ny); c.closePath();
    }
  });
  wheel(300, 256, 36);
  F((c) => { c.moveTo(250, 208); c.lineTo(350, 208); c.lineTo(342, 250); c.lineTo(258, 250); c.closePath(); });
  F((c) => { c.moveTo(232, 156); c.quadraticCurveTo(300, 112, 368, 156); c.quadraticCurveTo(300, 140, 232, 156); c.closePath(); });
  F((c) => { c.rect(296, 140, 8, 70); });
  L([[350, 226], [430, 232], [520, 220]], 4.5);
  T(ctx, 566, 244, 1.0, () => F(horsePath));
  T(ctx, 652, 256, 0.92, () => F(horsePath));
  L(spiral(150, 130, 30, 1.6, 1), 3); L([[120, 130], [96, 150], [80, 176]], 3);
  L(spiral(820, 132, 34, 1.7, -1), 3); L([[786, 132], [756, 154], [740, 184]], 3);
  L(spiral(900, 214, 24, 1.5, 1), 2.6);
  // —— 分栏菱形纹 ——
  const zig = []; for (let x = 64; x <= SW - 64; x += 28) zig.push([x, ((x - 64) / 28) % 2 ? 326 : 306]);
  L([[58, 300], [SW - 58, 300]], 2.4); L(zig, 2.6); L([[58, 332], [SW - 58, 332]], 2.4);
  // —— 下栏：腾跃云气朱雀 ——
  T(ctx, 650, 440, 1.22, () => {
    F((c) => {
      c.moveTo(-24, 2); c.bezierCurveTo(-16, -14, 10, -16, 22, -6); c.bezierCurveTo(30, -12, 36, -22, 40, -30);
      c.lineTo(54, -34); c.lineTo(58, -26); c.lineTo(46, -22); c.bezierCurveTo(44, -12, 38, -2, 28, 6); c.bezierCurveTo(10, 14, -8, 12, -24, 2); c.closePath();
      c.moveTo(40, -30); c.quadraticCurveTo(30, -46, 14, -48); c.quadraticCurveTo(28, -38, 34, -28); c.closePath();
    });
    for (let i = 0; i < 6; i++) { const a = -0.45 - i * 0.3, Ln = 66 - i * 5; F((c) => el(c, 8 + Math.cos(a) * Ln * 0.5, -8 + Math.sin(a) * Ln * 0.5, Ln * 0.5, 7 - i * 0.5, a)); }
    for (let i = 0; i < 5; i++) { const a = 2.5 + i * 0.22, Ln = 54 - i * 4; F((c) => el(c, -8 + Math.cos(a) * Ln * 0.5, Math.sin(a) * Ln * 0.5, Ln * 0.5, 6 - i * 0.5, a)); }
    L([[-22, 4], [-60, 20], [-110, 8], [-150, 30]], 5); L([[-22, 6], [-56, 34], [-104, 34], [-140, 56]], 4.5); L([[-20, 0], [-64, -6], [-112, -22], [-150, -8]], 4.5);
  });
  L(spiral(210, 420, 36, 1.8, 1), 3.2); L([[246, 420], [280, 444], [300, 480]], 3.2);
  L(spiral(380, 470, 26, 1.5, -1), 2.8); L(spiral(110, 490, 22, 1.4, 1), 2.6);
  L(spiral(880, 400, 30, 1.7, -1), 3); L([[850, 400], [820, 424], [810, 458]], 3);
  L(spiral(900, 492, 22, 1.4, 1), 2.6);
}

function room(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, 200, [[0, '#15110d'], [1, '#261e16']]); ctx.fillRect(0, 0, W, 200);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 300, 176); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, 0, 300, 176, [[0, '#ffe8b8'], [1, '#e6a25c']]); ctx.fillRect(0, 0, 300, 176);
  ctx.fillStyle = '#2a1e14';
  for (let x = 0; x <= 300; x += 60) ctx.fillRect(x - 5, 0, 10, 176);
  for (let y = 0; y <= 176; y += 44) ctx.fillRect(0, y - 5, 300, 10);
  ctx.restore();
  ctx.strokeStyle = '#3c2b1c'; ctx.lineWidth = 9; ctx.strokeRect(-5, -5, 310, 186);
  ctx.fillStyle = lin(ctx, 0, 190, 0, H, [[0, '#5c3b22'], [0.3, '#4a2e1a'], [1, '#28170b']]); ctx.fillRect(0, 190, W, H - 190);
  const rnd = mulberry32(3);
  for (let i = 0; i < 170; i++) {
    const y = 196 + rnd() * (H - 196);
    ctx.strokeStyle = rnd() < 0.6 ? `rgba(20,10,4,${0.12 + rnd() * 0.22})` : `rgba(214,164,104,${0.05 + rnd() * 0.1})`;
    ctx.lineWidth = 0.6 + rnd() * 1.5;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 16, W * 0.7, y + (rnd() - 0.5) * 16, W, y + (rnd() - 0.5) * 8); ctx.stroke();
  }
  ctx.fillStyle = lin(ctx, 0, 176, 0, 198, [[0, '#8e6239'], [0.4, '#5e3c22'], [1, '#2c180b']]); ctx.fillRect(0, 176, W, 20);
  softBlob(ctx, 240, 250, 780, 430, '#ffc878', 0.3, 0.25, 'screen');
  softBlob(ctx, 900, 520, 640, 300, '#ffb060', 0.12, 0, 'screen');
}

function stone(ctx) {
  const rnd = mulberry32(11);
  ctx.save();
  ctx.transform(EX[0], EX[1], EY[0], EY[1], SO[0], SO[1]);
  ctx.fillStyle = lin(ctx, 0, 0, SW, SH, [[0, '#869399'], [0.45, '#66747b'], [1, '#48545b']]); ctx.fillRect(0, 0, SW, SH);
  ctx.lineCap = 'round';
  for (let i = 0; i < 2600; i++) { // 凿纹底肌理
    const x = rnd() * SW, y = rnd() * SH, Ln = 5 + rnd() * 10, a = -1.05 + (rnd() - 0.5) * 0.32;
    ctx.strokeStyle = rnd() < 0.55 ? `rgba(22,28,32,${0.14 + rnd() * 0.22})` : `rgba(214,224,226,${0.1 + rnd() * 0.18})`;
    ctx.lineWidth = 0.8 + rnd() * 1.1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * Ln, y + Math.sin(a) * Ln); ctx.stroke();
  }
  for (let i = 0; i < 520; i++) { ctx.fillStyle = `rgba(16,20,24,${0.15 + rnd() * 0.25})`; ctx.beginPath(); arc(ctx, rnd() * SW, rnd() * SH, 0.6 + rnd() * 1.6, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, SW, SH); ctx.clip(); carving(ctx, 'stone'); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, 0, SW, 0, [[0, 'rgba(255,214,150,0.17)'], [0.5, 'rgba(255,214,150,0)'], [1, 'rgba(10,14,18,0.26)']]); ctx.fillRect(0, 0, SW, SH);
  ctx.restore();
}

function rubbing(ctx) { // 松烟墨宣纸拓片（黑底白线），右上角翻卷
  const rnd = mulberry32(23);
  ctx.save();
  ctx.transform(EX[0], EX[1], EY[0], EY[1], SO[0], SO[1]);
  const P = [[528, -14], [900, -14], [1012, 98], [1012, 574], [528, 574]];
  ctx.save(); ctx.fillStyle = 'rgba(6,8,10,0.46)'; ctx.translate(5, 8); poly(ctx, P); ctx.fill(); ctx.restore();
  poly(ctx, P); ctx.fillStyle = '#ece4d0'; ctx.fill();
  ctx.save(); poly(ctx, P); ctx.clip();
  ctx.fillStyle = '#191817'; ctx.fillRect(528, -14, 484, 588);
  for (let i = 0; i < 26; i++) softBlob(ctx, 528 + rnd() * 484, -14 + rnd() * 588, 60 + rnd() * 120, 40 + rnd() * 90, rnd() < 0.5 ? '#2e2b28' : '#0c0b0a', 0.3, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(536, -6, 468, 572); ctx.clip(); carving(ctx, 'rub'); ctx.restore();
  for (let i = 0; i < 1500; i++) {
    const x = 528 + rnd() * 484, y = -14 + rnd() * 588;
    ctx.fillStyle = rnd() < 0.5 ? `rgba(236,228,208,${0.08 + rnd() * 0.28})` : `rgba(8,8,8,${0.2 + rnd() * 0.3})`;
    ctx.fillRect(x, y, 1 + rnd() * 2.2, 1 + rnd() * 2.2);
  }
  ctx.restore();
  // 翻卷起的一角（露出石面与纸背）
  const flap = [[900, -14], [1012, 98], [900, 98]];
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.translate(4, 6); poly(ctx, flap); ctx.fill(); ctx.restore();
  poly(ctx, flap); ctx.fillStyle = lin(ctx, 900, -14, 1012, 98, [[0, '#f6eed8'], [0.55, '#e2d6b8'], [1, '#b9a983']]); ctx.fill();
  ctx.strokeStyle = 'rgba(90,70,40,0.55)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.restore();
}

function dabber(ctx, x, y, s, rot, seed) { // 拓包（墨扑）
  const rnd = mulberry32(seed);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(8,4,2,0.45)'; ctx.beginPath(); ctx.ellipse(10, 14, 44, 38, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, -12, 0, 12, 0, [[0, '#7c644a'], [0.5, '#5a4632'], [1, '#33261a']]);
  ctx.beginPath(); ctx.roundRect(-11, 14, 22, 46, 9); ctx.fill();
  ctx.strokeStyle = 'rgba(20,12,6,0.7)'; ctx.lineWidth = 1; ctx.stroke();
  const g = ctx.createRadialGradient(-12, -14, 4, 0, 0, 42);
  g.addColorStop(0, '#4c4640'); g.addColorStop(0.55, '#221f1c'); g.addColorStop(1, '#0e0d0c');
  ctx.fillStyle = g; ctx.beginPath(); arc(ctx, 0, 0, 40, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(196,186,168,0.24)'; ctx.lineWidth = 1;
  for (let i = 0; i < 9; i++) {
    const a = rnd() * TAU, r0 = 6 + rnd() * 8, r1 = 30 + rnd() * 8;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.quadraticCurveTo(Math.cos(a + 0.5) * (r0 + r1) * 0.5, Math.sin(a + 0.5) * (r0 + r1) * 0.5, Math.cos(a + 0.2) * r1, Math.sin(a + 0.2) * r1); ctx.stroke();
  }
  ctx.fillStyle = '#8e3b2e'; ctx.beginPath(); ctx.roundRect(-13, 12, 26, 9, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(40,10,6,0.7)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}
function coirBrush(ctx, x, y, s, rot) { // 棕毛捶刷
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(8,4,2,0.42)'; ctx.fillRect(-84, 6, 176, 58);
  ctx.fillStyle = '#5a3c22'; ctx.fillRect(-84, 8, 168, 46);
  const rnd = mulberry32(5);
  for (let i = 0; i < 280; i++) {
    const x0 = -84 + rnd() * 168, y0 = 8 + rnd() * 30;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(26,14,6,0.55)' : 'rgba(200,154,98,0.36)'; ctx.lineWidth = 0.8 + rnd();
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (rnd() - 0.5) * 5, y0 + 12 + rnd() * 12); ctx.stroke();
  }
  ctx.fillStyle = lin(ctx, 0, -16, 0, 14, [[0, '#b47e4a'], [0.5, '#7c5230'], [1, '#4a2c16']]); ctx.fillRect(-88, -14, 176, 26);
  ctx.strokeStyle = 'rgba(20,10,4,0.7)'; ctx.lineWidth = 1.2; ctx.strokeRect(-88, -14, 176, 26);
  ctx.strokeStyle = 'rgba(255,226,180,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-86, -11); ctx.lineTo(86, -11); ctx.stroke();
  for (const bx of [-60, -20, 20, 60]) { ctx.fillStyle = '#3a2414'; ctx.fillRect(bx - 4, -14, 8, 26); }
  ctx.restore();
}
function inkDish(ctx, x, y, s) { // 黑漆墨碟
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(8,4,2,0.45)'; ctx.beginPath(); ctx.ellipse(8, 12, 96, 34, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, -90, 0, 90, 0, [[0, '#5a2620'], [0.4, '#8e3b2e'], [1, '#3a1512']]); ctx.beginPath(); ctx.ellipse(0, 0, 90, 32, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(20,6,4,0.75)'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.fillStyle = '#0b0b0c'; ctx.beginPath(); ctx.ellipse(0, 2, 74, 24, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,236,200,0.36)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(-14, -4, 40, 9, 0, 3.5, 4.9); ctx.stroke();
  ctx.fillStyle = 'rgba(255,240,210,0.16)'; ctx.beginPath(); ctx.ellipse(-30, -6, 22, 5, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
function celadonBowl(ctx, x, y, s) { // 青瓷清水碗
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(8,4,2,0.45)'; ctx.beginPath(); ctx.ellipse(8, 14, 100, 30, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-92, -4); ctx.bezierCurveTo(-86, 44, -42, 58, 0, 58); ctx.bezierCurveTo(42, 58, 86, 44, 92, -4); ctx.closePath();
  ctx.fillStyle = lin(ctx, -92, 0, 92, 0, [[0, '#8fb8a6'], [0.35, '#cfe6d8'], [0.7, '#86b09e'], [1, '#56806f']]); ctx.fill();
  ctx.strokeStyle = 'rgba(24,48,40,0.75)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -4, 92, 26, 0, 0, TAU); ctx.fillStyle = '#dcefe2'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -2, 80, 21, 0, 0, TAU); ctx.fillStyle = lin(ctx, -76, -18, 76, 18, [[0, '#a9cbbf'], [0.5, '#e6f4ee'], [1, '#8db8aa']]); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(-22, -7, 38, 8, 0, 3.4, 4.6); ctx.stroke();
  ctx.restore();
}
function paperStack(ctx) { // 案头宣纸
  ctx.save(); ctx.translate(1690, 470); ctx.rotate(0.06);
  ctx.fillStyle = 'rgba(8,4,2,0.4)'; ctx.fillRect(-146, -100, 312, 232);
  for (let i = 6; i >= 0; i--) {
    const x = -150 + i * 1.6, y = -110 + i * 2.6;
    ctx.fillStyle = i % 2 ? '#e8dfc8' : '#f0e8d4'; ctx.fillRect(x, y, 300, 220);
    ctx.strokeStyle = 'rgba(120,96,60,0.34)'; ctx.lineWidth = 1; ctx.strokeRect(x, y, 300, 220);
  }
  ctx.restore();
}

export default {
  async draw(ctx) {
    room(ctx);
    const bl = S(0, SH), br = S(SW, SH);
    poly(ctx, [[bl[0] - 3, bl[1] + 30], [br[0] - 3, br[1] + 30], [br[0] + 14, br[1] + 46], [bl[0] + 8, bl[1] + 46]]);
    ctx.fillStyle = 'rgba(8,4,2,0.5)'; ctx.fill();
    poly(ctx, [bl, br, [br[0] - 3, br[1] + 30], [bl[0] - 3, bl[1] + 30]]);
    ctx.fillStyle = lin(ctx, 0, bl[1], 0, bl[1] + 30, [[0, '#3c464c'], [1, '#1e2529']]); ctx.fill();
    stone(ctx); rubbing(ctx);
    paperStack(ctx);
    dabber(ctx, 208, 468, 1.05, -0.25, 3); dabber(ctx, 300, 648, 0.92, 0.3, 9);
    coirBrush(ctx, 640, 932, 1.1, -0.06);
    inkDish(ctx, 980, 944, 1.1);
    celadonBowl(ctx, 1300, 934, 1.05);
    grainOverlay(ctx, W, H, { seed: 17, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.5, color: '#120c06' });
  }
};
