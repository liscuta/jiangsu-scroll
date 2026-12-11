// 江左补卷录 · 海州楚风 —— 宿迁百年酒坊老窖池与古酒坛（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, inkLine, brickField } from '../lib/gongbi.js';

const W = 1920, H = 1080, FL = 452, VPY = 111, TAU = 6.2832;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const floorMap = (u, v) => { const y = FL + (H - FL) * v, k = (y - VPY) / (H - VPY); return [960 + (u - 0.5) * 2500 * k, y]; };
const leftWall = (u, v) => { const x = 520 - 580 * u, top = 60 - 120 * u, bot = 452 + 449 * u; return [x, top + v * (bot - top)]; };

function room(ctx) { // 高梁木构老酒坊
  ctx.fillStyle = '#241b14'; ctx.fillRect(0, 0, W, H);
  poly(ctx, [[520, 60], [1400, 60], [1400, FL], [520, FL]]);
  ctx.fillStyle = lin(ctx, 520, 0, 1400, 0, [[0, '#c3b492'], [0.45, '#b3a283'], [1, '#8a7a62']]); ctx.fill();
  const rnd = mulberry32(7);
  for (let i = 0; i < 90; i++) { ctx.fillStyle = rnd() < 0.5 ? 'rgba(70,54,36,0.08)' : 'rgba(236,224,196,0.08)'; ctx.fillRect(520 + rnd() * 880, 60 + rnd() * 392, 4 + rnd() * 30, 6 + rnd() * 70); }
  poly(ctx, [[-60, -60], [520, 60], [520, FL], [-60, 901]]);
  ctx.fillStyle = lin(ctx, -60, 0, 520, 0, [[0, '#8a7a64'], [1, '#6d5f4c']]); ctx.fill();
  poly(ctx, [[1400, 60], [1980, -60], [1980, 901], [1400, FL]]);
  ctx.fillStyle = lin(ctx, 1400, 0, 1980, 0, [[0, '#5e4f40'], [1, '#3c3127']]); ctx.fill();
  poly(ctx, [[-60, -60], [1980, -60], [1400, 60], [520, 60]]);
  ctx.fillStyle = lin(ctx, 0, -60, 0, 60, [[0, '#1c1510'], [1, '#33271d']]); ctx.fill();
  ctx.strokeStyle = 'rgba(14,10,8,0.55)'; ctx.lineWidth = 2;
  for (let i = 0; i <= 14; i++) { const x = -200 + i * 168; ctx.beginPath(); ctx.moveTo(x, -60); ctx.lineTo(960 + (x - 960) * 0.52, 60); ctx.stroke(); }
  ctx.fillStyle = '#2c2118'; ctx.fillRect(-60, 14, 2040, 14); ctx.fillRect(-60, 46, 2040, 14);
  for (const x of [520, 800, 1120, 1400]) { ctx.fillStyle = lin(ctx, x - 16, 0, x + 16, 0, [[0, '#5a4332'], [0.4, '#3e2d21'], [1, '#231912']]); ctx.fillRect(x - 16, 60, 32, FL - 60); }
  ctx.fillStyle = lin(ctx, 0, 60, 0, 96, [[0, '#4c382a'], [1, '#2a1f16']]); ctx.fillRect(520, 60, 880, 30);
  ctx.fillStyle = '#3a2c20'; ctx.fillRect(520, 250, 880, 10);
  for (let i = 0; i < 12; i++) { const x = 540 + i * 74; ctx.fillStyle = 'rgba(30,22,16,0.35)'; ctx.fillRect(x, 96, 3, 154); }
  // 高窗（木格）
  const win = [leftWall(0.5, 0.12), leftWall(0.25, 0.12), leftWall(0.25, 0.42), leftWall(0.5, 0.42)];
  poly(ctx, win); ctx.fillStyle = lin(ctx, 230, 90, 380, 270, [[0, '#fff6dc'], [0.5, '#ffe9b8'], [1, '#f2d290']]); ctx.fill();
  ctx.strokeStyle = '#2e2219'; ctx.lineWidth = 7; ctx.stroke();
  ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++) { const a = leftWall(0.5 - i * 0.0625, 0.12), b = leftWall(0.5 - i * 0.0625, 0.42); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  for (let i = 1; i < 4; i++) { const a = leftWall(0.25, 0.12 + i * 0.075), b = leftWall(0.5, 0.12 + i * 0.075); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  softBlob(ctx, 300, 180, 300, 220, '#ffe8b4', 0.32, 0, 'screen');
}
function pit(ctx, u0, u1, v0, v1, seed) { // 百年老泥窖池
  const rnd = mulberry32(seed), e = 0.03;
  const c = [floorMap(u0, v0), floorMap(u1, v0), floorMap(u1, v1), floorMap(u0, v1)];
  const o = [floorMap(u0 - e, v0 - e * 1.4), floorMap(u1 + e, v0 - e * 1.4), floorMap(u1 + e, v1 + e * 1.4), floorMap(u0 - e, v1 + e * 1.4)];
  poly(ctx, o); ctx.fillStyle = lin(ctx, 0, o[0][1], 0, o[2][1], [[0, '#949a93'], [1, '#5c6360']]); ctx.fill();
  ctx.strokeStyle = 'rgba(16,20,20,0.65)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.save(); ctx.clip();
  for (let i = 1; i < 8; i++) { const u = u0 - e + (u1 - u0 + 2 * e) * i / 8; ctx.strokeStyle = 'rgba(16,20,20,0.4)'; ctx.beginPath(); ctx.moveTo(floorMap(u, v0 - e * 1.4)[0], o[0][1]); ctx.lineTo(floorMap(u, v0 - e * 1.4)[0], o[3][1]); ctx.stroke(); }
  ctx.restore();
  poly(ctx, c); ctx.fillStyle = '#1c130e'; ctx.fill();
  ctx.save(); ctx.clip();
  const y0 = c[0][1], y1 = c[2][1], wallH = (y1 - y0) * 0.2;
  ctx.fillStyle = lin(ctx, 0, y0, 0, y0 + wallH, [[0, '#5a4a3c'], [1, '#2a1f17']]); ctx.fillRect(c[0][0] - 20, y0, c[1][0] - c[0][0] + 40, wallH);
  ctx.fillStyle = lin(ctx, 0, y0 + wallH, 0, y1, [[0, '#3b2a1d'], [0.4, '#4d3826'], [1, '#61492f']]); ctx.fillRect(c[0][0] - 20, y0 + wallH, c[1][0] - c[0][0] + 40, y1 - y0 - wallH + 4);
  for (let i = 0; i < 80; i++) {
    const u = u0 + rnd() * (u1 - u0), v = v0 + 0.2 * (v1 - v0) + rnd() * 0.8 * (v1 - v0), p = floorMap(u, v), s = 2 + rnd() * 9 * (0.4 + (v - v0) / (v1 - v0));
    softBlob(ctx, p[0], p[1], s * 2.2, s * 0.9, rnd() < 0.5 ? '#7c5d3f' : '#1c130d', 0.3 + rnd() * 0.25, rnd() * 3);
  }
  for (let i = 0; i < 18; i++) { const p = floorMap(u0 + rnd() * (u1 - u0), v0 + 0.25 * (v1 - v0) + rnd() * 0.75 * (v1 - v0)); softBlob(ctx, p[0], p[1], 10 + rnd() * 28, 2 + rnd() * 4, '#f6ead0', 0.16 + rnd() * 0.18, 0, 'screen'); }
  ctx.restore();
  poly(ctx, c); ctx.strokeStyle = 'rgba(10,8,6,0.8)'; ctx.lineWidth = 1.8; ctx.stroke();
}
function storeJar(ctx, x, y, s) { // 墙边深棕粗陶储酒大坛
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = (c) => { c.moveTo(-46, 0); c.bezierCurveTo(-130, -26, -146, -130, -80, -186); c.bezierCurveTo(-62, -200, -54, -210, -50, -222); c.lineTo(50, -222); c.bezierCurveTo(54, -210, 62, -200, 80, -186); c.bezierCurveTo(146, -130, 130, -26, 46, 0); c.closePath(); };
  ctx.beginPath(); p(ctx);
  ctx.fillStyle = lin(ctx, -140, 0, 140, 0, [[0, '#8a5f3c'], [0.3, '#6f4a30'], [0.7, '#4a2f1f'], [1, '#271710']]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, -222, 0, -110, [[0, 'rgba(22,16,12,0.85)'], [1, 'rgba(22,16,12,0)']]); ctx.fillRect(-160, -230, 320, 130);
  softBlob(ctx, -78, -110, 26, 70, '#f2d9a8', 0.22, 0.1, 'screen');
  ctx.restore();
  ctx.strokeStyle = 'rgba(14,10,8,0.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); p(ctx); ctx.stroke();
  ctx.fillStyle = '#c9b07a'; ctx.beginPath(); ctx.ellipse(0, -224, 54, 10, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#8e2c24'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-52, -212); ctx.quadraticCurveTo(0, -200, 52, -212); ctx.stroke();
  ctx.restore();
}
function wallsJars(ctx) {
  const pts = [];
  for (let i = 0; i < 6; i++) { const t = 0.06 + i * 0.16, x = 1400 + 580 * t, y = FL + 449 * t, s = (y - VPY) / (H - VPY) * 0.92; pts.push([x, y, s]); }
  for (let tier = 0; tier < 3; tier++) for (const p of pts) storeJar(ctx, p[0], p[1] - tier * 218 * p[2], p[2]);
}
function jar(ctx, x, y, s) { // 朱泥大陶酒坛（黄麻纸 + 红绸绳封口，绝无字标签）
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = (c) => { c.moveTo(-52, 0); c.bezierCurveTo(-152, -30, -170, -150, -92, -212); c.bezierCurveTo(-72, -228, -62, -238, -58, -250); c.lineTo(58, -250); c.bezierCurveTo(62, -238, 72, -228, 92, -212); c.bezierCurveTo(170, -150, 152, -30, 52, 0); c.closePath(); };
  softBlob(ctx, 30, 6, 190, 26, '#140e0a', 0.5, 0);
  ctx.beginPath(); p(ctx);
  ctx.fillStyle = lin(ctx, -160, 0, 160, 0, [[0, '#a2503a'], [0.22, '#b25a3c'], [0.55, '#7a3222'], [0.85, '#431a12'], [1, '#2a100b']]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, -250, 0, -120, [[0, 'rgba(22,18,16,0.94)'], [0.65, 'rgba(28,22,18,0.8)'], [1, 'rgba(40,26,20,0)']]); ctx.fillRect(-180, -260, 360, 150);
  const rnd = mulberry32(13);
  for (let i = 0; i < 16; i++) { const x0 = -140 + rnd() * 280, L = 20 + rnd() * 70; ctx.strokeStyle = `rgba(26,18,14,${0.35 + rnd() * 0.3})`; ctx.lineWidth = 2 + rnd() * 3; ctx.beginPath(); ctx.moveTo(x0, -150 + rnd() * 20); ctx.quadraticCurveTo(x0 + (rnd() - 0.5) * 6, -150 + L * 0.5, x0 + (rnd() - 0.5) * 8, -150 + L); ctx.stroke(); }
  for (let i = 0; i < 40; i++) { ctx.fillStyle = rnd() < 0.5 ? 'rgba(30,18,12,0.16)' : 'rgba(240,196,150,0.1)'; ctx.fillRect(-160 + rnd() * 320, -120 + rnd() * 120, 3 + rnd() * 10, 3 + rnd() * 8); }
  softBlob(ctx, -92, -110, 34, 96, '#ffe0b8', 0.34, 0.12, 'screen');
  softBlob(ctx, -104, -170, 16, 40, '#fff2d8', 0.3, 0.2, 'screen');
  ctx.restore();
  ctx.strokeStyle = 'rgba(16,10,8,0.75)'; ctx.lineWidth = 1.8; ctx.beginPath(); p(ctx); ctx.stroke();
  ctx.beginPath(); // 黄麻纸封口
  ctx.moveTo(-62, -246); ctx.lineTo(-66, -262); ctx.quadraticCurveTo(-60, -278, 0, -280); ctx.quadraticCurveTo(60, -278, 66, -262); ctx.lineTo(62, -246);
  ctx.lineTo(76, -220); ctx.lineTo(52, -230); ctx.lineTo(40, -212); ctx.lineTo(18, -228); ctx.lineTo(0, -210); ctx.lineTo(-20, -228); ctx.lineTo(-42, -212); ctx.lineTo(-54, -230); ctx.lineTo(-76, -220); ctx.closePath();
  ctx.fillStyle = lin(ctx, -70, 0, 70, 0, [[0, '#ecd9a4'], [0.4, '#dcc488'], [1, '#a88e58']]); ctx.fill();
  ctx.strokeStyle = 'rgba(60,44,22,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(90,68,34,0.4)'; ctx.lineWidth = 1;
  for (const fx of [-30, -8, 16, 38]) { ctx.beginPath(); ctx.moveTo(fx, -246); ctx.lineTo(fx + 6, -222); ctx.stroke(); }
  ctx.strokeStyle = '#a8322a'; ctx.lineWidth = 7; ctx.lineCap = 'round'; // 红绸绳
  ctx.beginPath(); ctx.moveTo(-64, -242); ctx.quadraticCurveTo(0, -228, 64, -242); ctx.stroke();
  ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-56, -272); ctx.quadraticCurveTo(0, -262, 56, -272); ctx.stroke();
  ctx.fillStyle = '#b23a30'; ctx.beginPath(); ctx.arc(34, -236, 8, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8e2a22'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(34, -234); ctx.quadraticCurveTo(48, -200, 42, -168); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(34, -234); ctx.quadraticCurveTo(22, -196, 26, -160); ctx.stroke();
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(42, -168); ctx.lineTo(43, -150); ctx.moveTo(26, -160); ctx.lineTo(26, -142); ctx.stroke();
  ctx.restore();
}
function ladle(ctx) { // 长柄竹编酒提
  ctx.save();
  softBlob(ctx, 1110, 868, 170, 12, '#140e0a', 0.4, -0.05);
  ctx.translate(1000, 852); ctx.rotate(-0.13);
  ctx.fillStyle = lin(ctx, 0, -5, 0, 5, [[0, '#e0cc92'], [0.5, '#bd9f5e'], [1, '#7d6536']]); ctx.fillRect(0, -4.5, 250, 9);
  ctx.strokeStyle = 'rgba(60,44,20,0.75)'; ctx.lineWidth = 1.2; ctx.strokeRect(0.5, -4, 249, 8);
  for (let i = 1; i < 6; i++) { ctx.strokeStyle = 'rgba(70,52,24,0.75)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(250 * i / 6, -4.5); ctx.lineTo(250 * i / 6, 4.5); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.translate(1000, 858); // 竹编小斗
  ctx.fillStyle = lin(ctx, -26, 0, 26, 0, [[0, '#d8c080'], [0.4, '#c0a060'], [1, '#7a6234']]); ctx.fillRect(-24, -62, 48, 62);
  ctx.strokeStyle = 'rgba(60,44,20,0.6)'; ctx.lineWidth = 1;
  for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-24, -62 + i * 7.75); ctx.lineTo(24, -62 + i * 7.75); ctx.stroke(); }
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-24 + i * 9.6, -62); ctx.lineTo(-24 + i * 9.6, 0); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(50,36,16,0.8)'; ctx.lineWidth = 1.4; ctx.strokeRect(-23.5, -61.5, 47, 61);
  ctx.fillStyle = '#5c4a28'; ctx.beginPath(); ctx.ellipse(0, -62, 24, 7, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function ewer(ctx, x, y, s) { // 青花瓷执壶
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  softBlob(ctx, 12, 4, 90, 14, '#140e0a', 0.45, 0);
  const p = (c) => { c.moveTo(-34, 0); c.bezierCurveTo(-80, -18, -72, -88, -30, -114); c.bezierCurveTo(-22, -122, -20, -134, -22, -148); c.lineTo(22, -148); c.bezierCurveTo(20, -134, 22, -122, 30, -114); c.bezierCurveTo(72, -88, 80, -18, 34, 0); c.closePath(); };
  ctx.beginPath(); ctx.moveTo(-40, -72); ctx.bezierCurveTo(-70, -82, -86, -106, -94, -130); ctx.lineTo(-82, -134); ctx.bezierCurveTo(-74, -112, -62, -94, -36, -88); ctx.closePath();
  ctx.fillStyle = '#eef1ee'; ctx.fill(); ctx.strokeStyle = 'rgba(30,50,90,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(40,60,100,0.8)'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(30, -114); ctx.bezierCurveTo(76, -120, 80, -60, 46, -44); ctx.stroke();
  ctx.strokeStyle = '#eef1ee'; ctx.lineWidth = 8; ctx.stroke();
  ctx.beginPath(); p(ctx);
  ctx.fillStyle = lin(ctx, -72, 0, 72, 0, [[0, '#e4e9e6'], [0.3, '#fcfdfa'], [0.7, '#dde4e1'], [1, '#a9b5b4']]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = '#2f5f9e'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-70, -52); ctx.bezierCurveTo(-40, -78, -10, -30, 20, -58); ctx.bezierCurveTo(40, -76, 60, -50, 72, -60); ctx.stroke();
  ctx.lineWidth = 1.4;
  for (const [lx, ly, lr] of [[-36, -60, 9], [4, -46, 10], [40, -64, 9], [-14, -84, 7], [26, -86, 7]]) {
    ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); ctx.stroke();
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; ctx.beginPath(); ctx.arc(lx + Math.cos(a) * lr * 0.55, ly + Math.sin(a) * lr * 0.55, Math.max(0.6, lr * 0.34), 0, TAU); ctx.fillStyle = 'rgba(47,95,158,0.75)'; ctx.fill(); }
  }
  ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-80, -18); ctx.quadraticCurveTo(0, -8, 80, -18); ctx.moveTo(-80, -104); ctx.quadraticCurveTo(0, -96, 80, -104); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(24,40,74,0.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); p(ctx); ctx.stroke();
  ctx.fillStyle = '#f4f6f2'; ctx.beginPath(); ctx.ellipse(0, -150, 27, 8, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2f5f9e'; ctx.beginPath(); ctx.arc(0, -162, 7, 0, TAU); ctx.fill();
  softBlob(ctx, -40, -60, 14, 44, '#ffffff', 0.5, 0.1, 'screen');
  ctx.restore();
}
function cup(ctx, x, y, s) { // 小白瓷酒盅（盛清澈微泛金光白酒）
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  softBlob(ctx, 6, 3, 40, 8, '#140e0a', 0.42, 0);
  ctx.beginPath(); ctx.moveTo(-27, -32); ctx.bezierCurveTo(-25, -9, -16, 0, -10, 0); ctx.lineTo(10, 0); ctx.bezierCurveTo(16, 0, 25, -9, 27, -32); ctx.closePath();
  ctx.fillStyle = lin(ctx, -27, 0, 27, 0, [[0, '#dfe4e1'], [0.3, '#fdfdfb'], [0.75, '#e0e6e3'], [1, '#a8b3b2']]); ctx.fill();
  ctx.strokeStyle = 'rgba(30,44,70,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#f8f9f5'; ctx.beginPath(); ctx.ellipse(0, -32, 27, 8.5, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = lin(ctx, -23, 0, 23, 0, [[0, '#f3ecd4'], [0.5, '#fcf8e6'], [1, '#e6d6a4']]); ctx.beginPath(); ctx.ellipse(0, -31, 23, 6.4, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,212,116,0.85)'; ctx.beginPath(); ctx.ellipse(-7, -32, 9, 2.3, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(-10, -33, 3.4, 1, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
function table(ctx) { // 近景木案
  softBlob(ctx, 960, 930, 900, 60, '#0e0a07', 0.55, 0);
  poly(ctx, [[180, 900], [1740, 900], [1740, 1080], [180, 1080]]);
  ctx.fillStyle = lin(ctx, 0, 900, 0, 1080, [[0, '#3d2c1f'], [0.25, '#2c2017'], [1, '#18110c']]); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 900, 0, 952, [[0, '#6a4d35'], [1, '#3f2d20']]); ctx.fillRect(180, 900, 1560, 52);
  ctx.strokeStyle = 'rgba(16,10,6,0.6)'; ctx.lineWidth = 1.6; ctx.strokeRect(180.5, 900.5, 1559, 51);
  ctx.strokeStyle = 'rgba(20,14,9,0.5)'; ctx.lineWidth = 2; ctx.strokeRect(260, 916, 1400, 22);
  for (const lx of [206, 1640]) { ctx.fillStyle = lin(ctx, lx, 0, lx + 74, 0, [[0, '#5a4130'], [0.5, '#3a2a1e'], [1, '#1e150e']]); ctx.fillRect(lx, 952, 74, 128); }
  poly(ctx, [[320, 770], [1600, 770], [1740, 900], [180, 900]]);
  ctx.fillStyle = lin(ctx, 0, 770, 0, 900, [[0, '#8a6a48'], [0.5, '#7a5b3c'], [1, '#66492f']]); ctx.fill();
  ctx.strokeStyle = 'rgba(24,16,10,0.7)'; ctx.lineWidth = 1.8; ctx.stroke();
  const rnd = mulberry32(41);
  for (let i = 1; i < 5; i++) { const t = i / 5, y = 770 + 130 * t; ctx.strokeStyle = 'rgba(30,20,12,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(320 - 140 * t, y); ctx.lineTo(1600 + 140 * t, y); ctx.stroke(); }
  for (let i = 0; i < 70; i++) {
    const t = rnd(), y = 774 + t * 122, x = 320 - 140 * t + rnd() * (1280 + 280 * t), L = 40 + rnd() * 140;
    inkLine(ctx, [[x, y], [x + L * 0.5, y + (rnd() - 0.5) * 3], [x + L, y + (rnd() - 0.5) * 3]], { w: 1, color: rnd() < 0.5 ? '#2c1c10' : '#b08c5e', alpha: 0.22, seed: 50 + i, jitter: 0.5 });
  }
}
function beam(ctx) { // 高窗斜阳 + 微尘
  for (const [k, a] of [[1, 0.1], [0.72, 0.1], [0.44, 0.1]]) {
    const mx = (230 + 375) / 2, my = (94 + 254) / 2;
    const g = ctx.createLinearGradient(mx, my, 800, 720);
    g.addColorStop(0, `rgba(255,236,190,${a + 0.12})`); g.addColorStop(0.6, `rgba(255,226,170,${a})`); g.addColorStop(1, 'rgba(255,220,160,0)');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(mx - (375 - mx) * k, my - (my - 94) * k); ctx.lineTo(mx + (375 - mx) * k, my + (254 - my) * k);
    ctx.lineTo(800 + 300 * k, 900); ctx.lineTo(800 - 280 * k, 900); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  const rnd = mulberry32(61);
  for (let i = 0; i < 90; i++) {
    const t = rnd(), x = 300 + t * 520 + (rnd() - 0.5) * (60 + t * 300), y = 150 + t * 640 + (rnd() - 0.5) * 60;
    ctx.fillStyle = `rgba(255,240,200,${0.2 + rnd() * 0.45})`; ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, 0.7 + rnd() * 1.5), 0, TAU); ctx.fill();
  }
}
export default {
  async draw(ctx) {
    room(ctx);
    brickField(ctx, floorMap, 26, 18, { palette: ['#5f6664', '#6b6f68', '#565d5e', '#74705f', '#4f5657'], seed: 8, mortar: '#33372f', gap: 0.05, speck: 0.5, edgeLight: 0.22 });
    for (const [u0, u1] of [[0.10, 0.38], [0.62, 0.90]]) {
      pit(ctx, u0, u1, 0.05, 0.16, 3); pit(ctx, u0, u1, 0.19, 0.32, 5); pit(ctx, u0, u1, 0.35, 0.49, 7);
    }
    wallsJars(ctx);
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, 'rgba(20,14,10,0.34)'], [0.5, 'rgba(20,14,10,0.1)'], [1, 'rgba(20,14,10,0.3)']]); ctx.fillRect(0, 0, W, H);
    table(ctx);
    jar(ctx, 760, 872, 1.0);
    ladle(ctx);
    ewer(ctx, 1330, 858, 0.95);
    cup(ctx, 1470, 846, 1.0); cup(ctx, 1560, 874, 1.08);
    beam(ctx);
    softBlob(ctx, 760, 700, 300, 220, '#ffe2ac', 0.16, 0, 'screen');
    grainOverlay(ctx, W, H, { seed: 17, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.5, color: '#120c08' });
  },
};
