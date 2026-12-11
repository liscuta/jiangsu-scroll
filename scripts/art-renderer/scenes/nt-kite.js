// 江左补卷录 · 崇川板鹞 —— 南通七星板鹞风筝工坊（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, cloudBand, ribbon } from '../lib/gongbi.js';

const W = 1920, H = 1080;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rad = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const dot = (ctx, x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, r), 0, 6.2832); ctx.fill(); };
const QING = '#2f6f8f', ZHU = '#b5432e', TENG = '#d9a64b', XUAN = '#f3ecd8';

function miniKite(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(247,241,226,0.96)'; ctx.strokeStyle = 'rgba(70,50,30,0.85)'; ctx.lineWidth = Math.max(0.6, s * 0.08);
  ctx.beginPath();
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, px = Math.cos(a) * s, py = Math.sin(a) * s * 0.9; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.moveTo(0, -s * 0.9); ctx.lineTo(0, s * 0.9); ctx.stroke();
  dot(ctx, 0, 0, s * 0.24, 'rgba(47,111,143,0.85)');
  ctx.strokeStyle = 'rgba(181,67,46,0.8)'; ctx.lineWidth = Math.max(0.6, s * 0.07);
  for (const k of [-0.4, 0.4]) { ctx.beginPath(); ctx.moveTo(k * s, s * 0.8); ctx.quadraticCurveTo(k * s + s * 0.6, s * 1.7, k * s - s * 0.2, s * 2.8); ctx.stroke(); }
  ctx.restore();
}

function windowView(ctx, x0, y0, x1, y1) {
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#94bfd4'], [0.45, '#cbe0e6'], [0.82, '#eeeeda'], [1, '#f4e7c8']]);
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  softBlob(ctx, x0 + 560, y0 + 110, 320, 230, '#fff6d8', 0.6, 0, 'screen');
  cloudBand(ctx, x0 + 210, y0 + 100, 440, 48, { color: '#fbf8ee', line: '#c4d2d8', alpha: 0.6, seed: 3, lineAlpha: 0.25 });
  cloudBand(ctx, x0 + 620, y0 + 210, 380, 40, { color: '#fbf8ee', line: '#c4d2d8', alpha: 0.5, seed: 5, lineAlpha: 0.22 });
  // 狼山青绿剪影
  ctx.fillStyle = lin(ctx, 0, y1 - 220, 0, y1 - 70, [[0, '#3f727c'], [0.6, '#6f9c90'], [1, '#a3bfa8']]);
  ctx.beginPath(); ctx.moveTo(x0, y1 - 76);
  ctx.bezierCurveTo(x0 + 120, y1 - 140, x0 + 220, y1 - 214, x0 + 310, y1 - 200);
  ctx.bezierCurveTo(x0 + 390, y1 - 184, x0 + 440, y1 - 124, x0 + 530, y1 - 108);
  ctx.bezierCurveTo(x0 + 620, y1 - 126, x0 + 700, y1 - 92, x1, y1 - 80);
  ctx.lineTo(x1, y1 - 60); ctx.lineTo(x0, y1 - 60); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y1 - 80, 0, y1, [[0, '#a9c6cf'], [1, '#cddcd8']]);
  ctx.fillRect(x0, y1 - 78, x1 - x0, 78);
  ctx.strokeStyle = 'rgba(255,255,250,0.55)'; ctx.lineWidth = 1;
  for (let i = 0; i < 22; i++) { const x = x0 + (i * 137) % 760, y = y1 - 66 + (i * 29) % 56; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 + (i % 5) * 12, y); ctx.stroke(); }
  miniKite(ctx, x0 + 300, y0 + 150, 22, -0.22); miniKite(ctx, x0 + 540, y0 + 250, 15, 0.16); miniKite(ctx, x0 + 140, y0 + 290, 11, -0.1);
  ctx.restore();
}

function wall(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, 700, [[0, '#d3c8b0'], [1, '#b4a78c']]);
  ctx.fillRect(0, 0, W, 700);
  const rnd = mulberry32(4);
  for (let i = 0; i < 90; i++) { const x = rnd() * W, y = rnd() * 700, r = 60 + rnd() * 200; softBlob(ctx, x, y, r, r * 0.6, rnd() < 0.5 ? '#e6dcc6' : '#9c8f76', 0.07, 0); }
  ctx.fillStyle = '#3c2a1a'; ctx.fillRect(0, 0, W, 46); ctx.fillRect(0, 0, 60, 700); ctx.fillRect(1860, 0, 60, 700);
  ctx.fillStyle = 'rgba(255,232,190,0.14)'; ctx.fillRect(0, 40, W, 5);
  windowView(ctx, 1040, 96, 1840, 600);
  // 窗上亮子（回纹棂格）
  ctx.fillStyle = '#3c2a1a'; ctx.fillRect(1040, 96, 800, 56);
  ctx.strokeStyle = '#6f5234'; ctx.lineWidth = 3;
  for (let i = 0; i <= 16; i++) { const x = 1040 + i * 50; ctx.beginPath(); ctx.moveTo(x, 100); ctx.lineTo(x, 148); ctx.stroke(); }
  ctx.strokeRect(1060, 108, 760, 32);
  ctx.strokeStyle = '#3c2a1a'; ctx.lineWidth = 20; ctx.strokeRect(1040, 96, 800, 504);
  ctx.strokeStyle = '#70522f'; ctx.lineWidth = 4; ctx.strokeRect(1030, 86, 820, 524);
  ctx.fillStyle = '#5a4128'; ctx.fillRect(1006, 606, 868, 24);
  ctx.fillStyle = 'rgba(255,236,200,0.25)'; ctx.fillRect(1006, 606, 868, 4);
  // 墙上的素骨架小鹞
  ctx.save(); ctx.translate(250, 300); ctx.rotate(0.08);
  softBlob(ctx, 14, 18, 150, 140, '#2a2016', 0.2, 0);
  ctx.fillStyle = 'rgba(243,236,216,0.9)';
  ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; k ? ctx.lineTo(Math.cos(a) * 132, Math.sin(a) * 118) : ctx.moveTo(Math.cos(a) * 132, Math.sin(a) * 118); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7a5a34'; ctx.lineWidth = 5; ctx.stroke();
  ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(-132, 0); ctx.lineTo(132, 0); ctx.moveTo(0, -118); ctx.lineTo(0, 118);
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 132, Math.sin(a) * 118); }
  ctx.stroke();
  ctx.strokeStyle = '#b9964e'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; k ? ctx.lineTo(Math.cos(a) * 80, Math.sin(a) * 72) : ctx.moveTo(Math.cos(a) * 80, Math.sin(a) * 72); } ctx.closePath(); ctx.stroke();
  ctx.restore();
}

function bench(ctx) {
  ctx.fillStyle = lin(ctx, 0, 700, 0, H, [[0, '#a57e50'], [0.22, '#87613a'], [0.65, '#5b3f25'], [1, '#352415']]);
  ctx.fillRect(0, 700, W, H - 700);
  const rnd = mulberry32(9);
  for (let i = 0; i < 190; i++) {
    const y = 704 + rnd() * 372, x = rnd() * W, len = 60 + rnd() * 340;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(255,232,190,0.06)' : 'rgba(28,15,7,0.11)'; ctx.lineWidth = 0.8 + rnd() * 1.3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + len * 0.3, y + 3, x + len * 0.6, y - 3, x + len, y + 1); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(36,22,10,0.55)'; ctx.lineWidth = 2.4;
  for (const y of [792, 908]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,240,205,0.38)'; ctx.fillRect(0, 700, W, 5);
  ctx.fillStyle = 'rgba(28,16,8,0.34)'; ctx.fillRect(0, 705, W, 7);
}

function gourd(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(40,28,16,0.28)'; ctx.beginPath(); ctx.ellipse(s * 0.14, s * 0.22, s * 0.62, s * 0.68, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = rad(ctx, -s * 0.2, -s * 0.1, s * 0.05, s * 0.85, [[0, '#f3d080'], [0.5, '#d8a64c'], [1, '#94632a']]);
  ctx.beginPath(); ctx.arc(0, s * 0.12, Math.max(0.5, s * 0.56), 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -s * 0.5, Math.max(0.5, s * 0.33), 0, 6.2832); ctx.fill();
  ctx.fillRect(-s * 0.22, -s * 0.38, s * 0.44, s * 0.22);
  ctx.fillStyle = '#77502a'; ctx.fillRect(-s * 0.09, -s * 1.0, s * 0.18, s * 0.24);
  ctx.fillStyle = '#28180c'; ctx.fillRect(-s * 0.27, s * 0.07, s * 0.54, s * 0.13);
  ctx.strokeStyle = 'rgba(255,238,196,0.75)'; ctx.lineWidth = Math.max(0.6, s * 0.03); ctx.strokeRect(-s * 0.27, s * 0.07, s * 0.54, s * 0.13);
  ctx.strokeStyle = 'rgba(58,38,20,0.85)'; ctx.lineWidth = Math.max(0.6, s * 0.035);
  ctx.beginPath(); ctx.moveTo(-s * 0.54, -s * 0.1); ctx.lineTo(s * 0.54, -s * 0.1); ctx.moveTo(-s * 0.31, -s * 0.56); ctx.lineTo(s * 0.31, -s * 0.56); ctx.stroke();
  ctx.strokeStyle = 'rgba(68,42,16,0.8)'; ctx.lineWidth = Math.max(0.6, s * 0.035);
  ctx.beginPath(); ctx.arc(0, s * 0.12, Math.max(0.5, s * 0.56), 0.25, 6.03); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -s * 0.5, Math.max(0.5, s * 0.33), 3.5, 5.9); ctx.stroke();
  ctx.restore();
}
function tube(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(40,28,16,0.26)'; ctx.fillRect(-s * 0.4, -s * 0.04, s, s * 0.34);
  ctx.fillStyle = lin(ctx, 0, -s * 0.17, 0, s * 0.17, [[0, '#e6d38e'], [0.5, '#c4ac5e'], [1, '#87712f']]);
  ctx.fillRect(-s * 0.5, -s * 0.17, s, s * 0.34);
  ctx.fillStyle = '#28180c'; ctx.fillRect(-s * 0.3, -s * 0.045, s * 0.6, s * 0.09);
  ctx.strokeStyle = 'rgba(255,240,200,0.7)'; ctx.lineWidth = Math.max(0.5, s * 0.02); ctx.strokeRect(-s * 0.3, -s * 0.045, s * 0.6, s * 0.09);
  ctx.strokeStyle = 'rgba(58,38,20,0.85)'; ctx.lineWidth = Math.max(0.6, s * 0.03);
  ctx.beginPath(); ctx.moveTo(-s * 0.4, -s * 0.17); ctx.lineTo(-s * 0.4, s * 0.17); ctx.moveTo(s * 0.4, -s * 0.17); ctx.lineTo(s * 0.4, s * 0.17); ctx.stroke();
  ctx.strokeStyle = 'rgba(68,44,18,0.75)'; ctx.lineWidth = Math.max(0.5, s * 0.025); ctx.strokeRect(-s * 0.5, -s * 0.17, s, s * 0.34);
  ctx.restore();
}

function kite(ctx, cx, cy, R, rot) {
  const cs = Math.cos(rot), sn = Math.sin(rot);
  const world = (x, y) => [cx + x * cs - y * sn, cy + x * sn + y * cs];
  // 木支架
  ctx.lineCap = 'round';
  for (const s of [-1, 1]) {
    ctx.strokeStyle = '#3a2818'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(cx + s * 230, cy + 210); ctx.lineTo(cx + s * 300, 860); ctx.stroke();
    ctx.strokeStyle = '#8a6540'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx + s * 230 - 3, cy + 212); ctx.lineTo(cx + s * 300 - 3, 857); ctx.stroke();
  }
  ctx.strokeStyle = '#3a2818'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(cx - 330, 800); ctx.lineTo(cx + 330, 800); ctx.stroke();
  ctx.strokeStyle = '#92704a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 330, 797); ctx.lineTo(cx + 330, 797); ctx.stroke();
  // 彩带长尾
  const tails = [[-0.36, QING, 3], [0, ZHU, 5], [0.36, QING, 7], [-0.18, XUAN, 9], [0.18, '#e8c56a', 11]];
  for (const t of tails) {
    const a = world(t[0] * R, R * 0.74);
    ribbon(ctx, [a, [a[0] + 34, a[1] + 110], [a[0] - 26, a[1] + 230], [a[0] + 30, a[1] + 350]], 30, 12, { color: t[1], alpha: 0.94, seed: t[2], outline: 0.7, outlineColor: 'rgba(40,28,18,0.6)' });
  }
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  const V = []; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; V.push([Math.cos(a) * R, Math.sin(a) * R * 0.86]); }
  const hexPath = (s) => { ctx.beginPath(); for (let k = 0; k < 6; k++) { const p = V[k]; k ? ctx.lineTo(p[0] * s, p[1] * s) : ctx.moveTo(p[0] * s, p[1] * s); } ctx.closePath(); };
  softBlob(ctx, 34, 44, R * 1.02, R * 0.92, '#2a2016', 0.26, 0);
  hexPath(1); ctx.fillStyle = lin(ctx, -R, -R, R, R, [[0, '#faf4e4'], [0.6, '#f0e7d0'], [1, '#dccfb0']]); ctx.fill();
  ctx.save(); hexPath(1); ctx.clip();
  const rnd = mulberry32(8);
  for (let i = 0; i < 260; i++) { const x = (rnd() - 0.5) * 2 * R, y = (rnd() - 0.5) * 2 * R, l = 6 + rnd() * 26, a = rnd() * 3.14; ctx.strokeStyle = rnd() < 0.5 ? 'rgba(255,255,250,0.3)' : 'rgba(150,130,96,0.12)'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke(); }
  const band = (s0, s1, cols, n, off) => {
    for (let k = 0; k < 6; k++) {
      const a = V[k], b = V[(k + 1) % 6];
      for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 1) / n;
        const p = (s, t) => [(a[0] + (b[0] - a[0]) * t) * s, (a[1] + (b[1] - a[1]) * t) * s];
        poly(ctx, [p(s0, t0), p(s0, t1), p(s1, t1), p(s1, t0)]);
        ctx.fillStyle = cols[(i + k + (off || 0)) % cols.length]; ctx.fill();
      }
    }
  };
  band(0.9, 1.0, [QING, XUAN], 16, 0);
  band(0.845, 0.885, [ZHU], 1, 0);
  band(0.76, 0.83, [TENG, XUAN, QING, XUAN], 20, 0);
  band(0.715, 0.745, [ZHU], 1, 0);
  // 回纹小方胜
  for (let k = 0; k < 6; k++) {
    const a = V[k], b = V[(k + 1) % 6];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) / 8, x = (a[0] + (b[0] - a[0]) * t) * 0.95, y = (a[1] + (b[1] - a[1]) * t) * 0.95;
      ctx.fillStyle = i % 2 ? TENG : ZHU; ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, 5.2), 0, 6.2832); ctx.fill();
    }
  }
  // 六角花鸟角饰
  for (let k = 0; k < 6; k++) {
    ctx.save(); ctx.translate(V[k][0] * 0.6, V[k][1] * 0.6); ctx.rotate(k * Math.PI / 3 + Math.PI / 6);
    ctx.fillStyle = ZHU;
    for (let j = 0; j < 5; j++) { const a = j * 1.2566; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 17, Math.sin(a) * 17, 11, 8, a, 0, 6.2832); ctx.fill(); }
    dot(ctx, 0, 0, 7, TENG);
    ctx.fillStyle = '#4f7f5c';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 34, 14, 16, 7, s * 0.5, 0, 6.2832); ctx.fill(); }
    ctx.restore();
  }
  // 中央石青圆光
  ctx.strokeStyle = QING; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, Math.max(0.5, R * 0.46), 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = 'rgba(217,166,75,0.8)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, Math.max(0.5, R * 0.43), 0, 6.2832); ctx.stroke();
  // 骨架
  ctx.strokeStyle = '#5d4026'; ctx.lineCap = 'round';
  ctx.lineWidth = 7; hexPath(1); ctx.stroke();
  ctx.lineWidth = 4; hexPath(0.7); ctx.stroke(); hexPath(0.845); ctx.stroke();
  ctx.lineWidth = 5; ctx.beginPath();
  for (let k = 0; k < 6; k++) { ctx.moveTo(0, 0); ctx.lineTo(V[k][0], V[k][1]); }
  ctx.moveTo(-R, 0); ctx.lineTo(R, 0); ctx.moveTo(0, -R * 0.86); ctx.lineTo(0, R * 0.86); ctx.stroke();
  ctx.strokeStyle = 'rgba(214,196,150,0.9)'; ctx.lineWidth = 2;
  for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(V[k][0] * 0.95, V[k][1] * 0.95); ctx.lineTo(V[k][0] * 1.03, V[k][1] * 1.03); ctx.stroke(); }
  // 七星葫芦哨 + 六角葫芦哨 + 竹管哨
  const seven = [[-150, -66], [-92, -92], [-36, -62], [18, -22], [62, 30], [150, 46], [168, -22]];
  for (const p of seven) gourd(ctx, p[0], p[1], 34, (p[0] % 7) * 0.03);
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; gourd(ctx, Math.cos(a) * R * 0.52, Math.sin(a) * R * 0.45, 24, 0); }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) tube(ctx, s * (R * 0.3 + i * 4), -R * 0.34 + i * 46 + (s > 0 ? 0 : 20), 54, s * 0.12);
  for (let i = 0; i < 3; i++) tube(ctx, -R * 0.12 + i * R * 0.12, R * 0.5, 50, 0.05);
  ctx.restore();
}

function spool(ctx, x, y) {
  softBlob(ctx, x + 12, y + 42, 76, 17, '#180e06', 0.5, 0);
  ctx.fillStyle = lin(ctx, x - 32, 0, x + 32, 0, [[0, '#6a492a'], [0.5, '#b28856'], [1, '#583a1f']]);
  ctx.fillRect(x - 30, y - 34, 60, 68);
  ctx.strokeStyle = 'rgba(218,200,154,0.92)'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(x - 30, y - 28 + i * 4.6); ctx.lineTo(x + 30, y - 26 + i * 4.6); ctx.stroke(); }
  ctx.fillStyle = '#8a6238'; ctx.beginPath(); ctx.ellipse(x, y - 34, 41, 11, 0, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y + 34, 41, 11, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#382412'; ctx.beginPath(); ctx.ellipse(x, y - 34, 9, 3, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(218,200,154,0.85)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 30, y + 10); ctx.bezierCurveTo(x + 92, y + 52, x + 124, y + 8, x + 190, y + 46); ctx.stroke();
}
function bowl(ctx, x, y) {
  softBlob(ctx, x + 14, y + 48, 118, 24, '#180e06', 0.5, 0);
  ctx.fillStyle = lin(ctx, x - 98, 0, x + 98, 0, [[0, '#9db3c0'], [0.35, '#f0f5f4'], [1, '#7b96a6']]);
  ctx.beginPath(); ctx.moveTo(x - 98, y); ctx.bezierCurveTo(x - 92, y + 58, x - 42, y + 68, x, y + 68); ctx.bezierCurveTo(x + 42, y + 68, x + 92, y + 58, x + 98, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = QING; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(x - 95, y + 12); ctx.quadraticCurveTo(x, y + 32, x + 95, y + 12); ctx.stroke();
  ctx.fillStyle = '#dde5e6'; ctx.beginPath(); ctx.ellipse(x, y, 98, 27, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 82, y - 20, x + 82, y + 20, [[0, '#fcfbf3'], [1, '#dcdacd']]); ctx.beginPath(); ctx.ellipse(x, y + 3, 84, 20, 0, 0, 6.2832); ctx.fill();
  ctx.save(); ctx.translate(x - 8, y - 5); ctx.rotate(-0.2);
  ctx.fillStyle = '#bb954f'; ctx.fillRect(-156, -5, 196, 10);
  ctx.fillStyle = '#6a492a'; ctx.fillRect(34, -7, 17, 14);
  ctx.fillStyle = '#f2f0e5'; ctx.fillRect(51, -9, 48, 18);
  ctx.strokeStyle = 'rgba(120,110,90,0.6)'; ctx.lineWidth = 1;
  for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(51 + i * 8, -9); ctx.lineTo(51 + i * 8, 9); ctx.stroke(); }
  ctx.restore();
}
function tools(ctx) {
  ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) {
    const y = 792 + i * 7 + (i % 3) * 2, x0 = 1110 + (i % 4) * 16;
    ctx.strokeStyle = i % 2 ? '#cdb96e' : '#a8924c'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + 440 - i * 20, y + 48 + i * 3); ctx.stroke();
  }
  spool(ctx, 1236, 938);
  bowl(ctx, 1500, 936);
  gourd(ctx, 1716, 900, 40, -0.25); gourd(ctx, 1790, 948, 31, 0.35);
}

export default {
  async draw(ctx) {
    wall(ctx); bench(ctx);
    kite(ctx, 640, 404, 340, -0.07);
    tools(ctx);
    softBlob(ctx, 1440, 330, 720, 420, '#fff4d6', 0.16, 0, 'screen');
    softBlob(ctx, 1300, 760, 620, 150, '#fff0cc', 0.1, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 33, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.46, color: '#1c130b' });
  }
};
