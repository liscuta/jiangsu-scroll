// 江左补卷录 · 龙城篦影 —— 常州画派 · 恽南田没骨花卉画案（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, inkLine, leaf } from '../lib/gongbi.js';

const W = 1920, H = 1080, TY = 430;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rect = (ctx, x, y, w, h, f) => { ctx.fillStyle = f; ctx.fillRect(x, y, w, h); };
const lay = (ctx, x, y, sy, fn) => { ctx.save(); ctx.translate(x, y); ctx.scale(1, sy); fn(); ctx.restore(); };

function wall(ctx) { // 素墙 · 天光 · 窗格竹影
  ctx.fillStyle = lin(ctx, 0, 0, 0, TY, [[0, '#ebe8d8'], [0.6, '#e2e0d0'], [1, '#d0cdbd']]); ctx.fillRect(0, 0, W, TY + 4);
  softBlob(ctx, 420, 200, 640, 290, '#f8f5e8', 0.6, 0, 'screen');
  softBlob(ctx, 1560, 250, 520, 250, '#6a7f6a', 0.16, 0);
  const rnd = mulberry32(8);
  for (let pass = 0; pass < 3; pass++) {
    const ox = pass * 5, oy = pass * 3;
    ctx.save(); ctx.globalAlpha = 0.085; ctx.strokeStyle = '#4a5d4c'; ctx.lineWidth = 5;
    for (let s = 0; s < 5; s++) {
      const bx = 170 + s * 80 + rnd() * 20, lean = 30 + rnd() * 60, hh = 300 + rnd() * 120;
      ctx.beginPath(); ctx.moveTo(bx + ox, TY + oy); ctx.quadraticCurveTo(bx + lean * 0.4 + ox, TY - hh * 0.5 + oy, bx + lean + ox, TY - hh + oy); ctx.stroke();
      for (let i = 0; i < 16; i++) { const t = 0.25 + rnd() * 0.75; leaf(ctx, bx + lean * t + (rnd() - 0.5) * 70 + ox, TY - hh * t + (rnd() - 0.5) * 30 + oy, 30 + rnd() * 22, (rnd() < 0.5 ? 1 : -1) * (0.9 + rnd() * 0.9), '#4a5d4c', { type: 'bamboo', vein: 0, shade: 0, alpha: 0.085 }); }
    }
    ctx.restore();
  }
  ctx.save(); ctx.globalAlpha = 0.07; ctx.strokeStyle = '#4a5d4c'; ctx.lineWidth = 7;
  for (const x of [130, 420, 710, 1000]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, TY); ctx.stroke(); }
  for (const y of [120, 290]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1100, y); ctx.stroke(); }
  ctx.restore();
}
function table(ctx) { // 书画长案
  rect(ctx, 0, TY, W, H - TY, lin(ctx, 0, TY, 0, H, [[0, '#8c6c4e'], [0.3, '#6e4f36'], [0.75, '#4a3122'], [1, '#2c1c13']]));
  const rnd = mulberry32(5);
  for (let i = 0; i < 80; i++) {
    const y = TY + 8 + rnd() * (H - TY - 20), x = rnd() * W, L = 220 + rnd() * 700;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(40,22,12,0.22)' : 'rgba(214,170,120,0.12)'; ctx.lineWidth = 0.8 + rnd() * 1.5;
    ctx.beginPath(); ctx.moveTo(x - L / 2, y); ctx.bezierCurveTo(x - L / 6, y + (rnd() - 0.5) * 14, x + L / 6, y + (rnd() - 0.5) * 14, x + L / 2, y + (rnd() - 0.5) * 8); ctx.stroke();
  }
  rect(ctx, 0, TY, W, 3, 'rgba(240,210,170,0.5)');
}
function petal(ctx, x, y, len, wid, ang, c0, c1, c2) { // 没骨花瓣：纯水色晕染，无墨线
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const g = ctx.createRadialGradient(0, 0, len * 0.05, 0, -len * 0.5, len * 0.78);
  g.addColorStop(0, c0); g.addColorStop(0.55, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(wid, -len * 0.2, wid * 0.9, -len * 0.9, 0, -len); ctx.bezierCurveTo(-wid * 0.9, -len * 0.9, -wid, -len * 0.2, 0, 0); ctx.fill();
  ctx.restore();
}
function peony(ctx, cx, cy, r, seed) {
  const rnd = mulberry32(seed), deep = seed < 8;
  const c0 = deep ? '#b8475e' : '#dc8f9e', c1 = deep ? '#e39aa6' : '#f0c4c6', c2 = deep ? '#f8deda' : '#fbf0ea';
  for (let ring = 0; ring < 3; ring++) {
    const n = [9, 7, 5][ring], rr = r * [1, 0.68, 0.4][ring], len = r * [0.72, 0.56, 0.4][ring];
    for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832 + ring * 0.5 + rnd() * 0.3; petal(ctx, cx + Math.cos(a) * rr * 0.25, cy + Math.sin(a) * rr * 0.25, len, len * 0.5, a + Math.PI / 2, c0, c1, c2); }
  }
  softBlob(ctx, cx - r * 0.2, cy - r * 0.25, r * 0.5, r * 0.4, '#ffffff', 0.3, 0); // 撞粉
  for (let i = 0; i < 46; i++) { const a = rnd() * 6.2832, d = Math.sqrt(rnd()) * r * 0.2; ctx.fillStyle = i % 3 ? '#e2b23c' : '#f6dc86'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1.6 + rnd() * 1.6, 0, 6.2832); ctx.fill(); }
}
function mleaf(ctx, x, y, s, ang, c0, c1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = lin(ctx, 0, 0, 0, -s, [[0, c0], [1, c1]]);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(s * 0.5, -s * 0.25, s * 0.42, -s * 0.85, 0, -s); ctx.bezierCurveTo(-s * 0.42, -s * 0.85, -s * 0.5, -s * 0.25, 0, 0); ctx.fill();
  ctx.strokeStyle = 'rgba(30,60,44,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s * 0.85);
  for (const a of [-0.9, -0.45, 0.45, 0.9]) { ctx.moveTo(0, -s * 0.2); ctx.lineTo(Math.sin(a) * s * 0.6, -s * 0.2 - Math.cos(a) * s * 0.55); }
  ctx.stroke(); ctx.restore();
}
function lotusLeaf(ctx, cx, cy, r, rot) { // 翻卷秋荷
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(1, 0.62);
  ctx.fillStyle = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r); ctx.fillStyle = (() => { const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r); g.addColorStop(0, '#7fa98a'); g.addColorStop(0.6, '#5f8f74'); g.addColorStop(1, '#a89058'); return g; })();
  ctx.beginPath();
  for (let i = 0; i <= 72; i++) { const a = (i / 72) * 6.2832, rr = r * (0.86 + 0.14 * Math.sin(a * 9) + 0.05 * Math.sin(a * 23)); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -r * 1.2, 0, -r * 0.3, [[0, '#bccaa6'], [1, '#8fae94']]);
  ctx.beginPath(); ctx.moveTo(-r * 0.9, -r * 0.25); ctx.quadraticCurveTo(-r * 0.3, -r * 1.25, r * 0.5, -r * 0.9); ctx.quadraticCurveTo(r * 0.1, -r * 0.55, -r * 0.9, -r * 0.25); ctx.fill();
  ctx.strokeStyle = 'rgba(40,70,56,0.45)'; ctx.lineWidth = 1.2; ctx.beginPath();
  for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.2832; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85); }
  ctx.stroke(); ctx.restore();
}
function lotusPod(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.3);
  ctx.fillStyle = lin(ctx, 0, -r, 0, r, [[0, '#9fae6e'], [1, '#6f8450']]);
  ctx.beginPath(); ctx.moveTo(-r, -r * 0.3); ctx.lineTo(r, -r * 0.3); ctx.lineTo(r * 0.3, r); ctx.lineTo(-r * 0.3, r); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9b46a'; ctx.beginPath(); ctx.ellipse(0, -r * 0.3, r, r * 0.32, 0, 0, 6.2832); ctx.fill();
  for (let i = 0; i < 9; i++) { const a = i * 0.7, d = r * 0.6 * Math.sqrt((i + 1) / 10); ctx.fillStyle = '#5a6a34'; ctx.beginPath(); ctx.arc(Math.cos(a) * d, -r * 0.3 + Math.sin(a) * d * 0.3, r * 0.07, 0, 6.2832); ctx.fill(); }
  ctx.restore();
}
function painting(ctx, x0, y0, x1, y1) { // 没骨折枝牡丹与秋荷
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  inkLine(ctx, [[540, 800], [520, 730], [540, 660], [520, 620]], { w: 5, color: '#5a6a4a', alpha: 0.9, seed: 1, taper: 0.3 });
  inkLine(ctx, [[530, 730], [620, 680], [700, 620]], { w: 4, color: '#5a6a4a', alpha: 0.9, seed: 2, taper: 0.4 });
  inkLine(ctx, [[525, 700], [450, 640], [420, 580]], { w: 3.4, color: '#6a7a52', alpha: 0.9, seed: 3, taper: 0.4 });
  for (const [x, y, s, a, c0, c1] of [[470, 700, 90, -2.2, '#3f6a50', '#7fa07a'], [600, 720, 100, 2.0, '#3f6a50', '#86a67c'], [640, 640, 80, 1.2, '#4a7458', '#8fae84'], [430, 640, 76, -1.4, '#4a7458', '#86a67c'], [560, 600, 70, 0.5, '#3f6a50', '#7fa07a'], [720, 660, 84, 1.9, '#4a7458', '#8fae84'], [480, 590, 66, -2.6, '#4a7458', '#86a67c']]) mleaf(ctx, x, y, s, a, c0, c1);
  peony(ctx, 520, 640, 108, 7); peony(ctx, 700, 588, 72, 9);
  petal(ctx, 420, 580, 44, 22, -0.5, '#c96a7c', '#e8a8b0', '#f8e2e0'); petal(ctx, 420, 580, 40, 20, 0.4, '#c96a7c', '#e8a8b0', '#f8e2e0');
  ctx.fillStyle = '#5f8f74'; ctx.beginPath(); ctx.ellipse(420, 584, 14, 9, 0, 0, 6.2832); ctx.fill();
  inkLine(ctx, [[960, 800], [968, 740], [980, 690]], { w: 4, color: '#6a7a52', alpha: 0.9, seed: 4, taper: 0.3 });
  inkLine(ctx, [[1080, 800], [1090, 700], [1092, 610]], { w: 3.4, color: '#6a7a52', alpha: 0.9, seed: 5, taper: 0.3 });
  lotusLeaf(ctx, 980, 690, 118, -0.15); lotusLeaf(ctx, 1092, 606, 84, 0.3);
  inkLine(ctx, [[900, 800], [904, 700], [900, 610]], { w: 3, color: '#7a8458', alpha: 0.9, seed: 6, taper: 0.3 });
  lotusPod(ctx, 900, 596, 30);
  petal(ctx, 1150, 730, 50, 24, 0.9, '#d9a8a0', '#efc8c0', '#f8ece4'); petal(ctx, 1140, 734, 44, 20, 1.5, '#d9a8a0', '#efc8c0', '#f8ece4');
  // 右端未完：淡粉水色初染
  softBlob(ctx, 1290, 650, 70, 56, '#f0c4c6', 0.28, 0);
  ctx.globalAlpha = 0.42; petal(ctx, 1290, 660, 60, 30, 0.3, '#e39aa6', '#f0c4c6', '#fbf0ea'); petal(ctx, 1290, 660, 54, 26, 1.4, '#e39aa6', '#f0c4c6', '#fbf0ea'); ctx.globalAlpha = 1;
  ctx.restore();
}
function dish(ctx, x, y, r, pig) {
  softBlob(ctx, x + 4, y + 8, r * 1.15, r * 0.9, '#1c100a', 0.4, 0);
  ctx.fillStyle = lin(ctx, x - r, y - r, x + r, y + r, [[0, '#fbfaf4'], [1, '#d6d3c8']]); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.8, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(90,96,100,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = pig; ctx.beginPath(); ctx.ellipse(x, y + 1, r * 0.68, r * 0.52, 0, 0, 6.2832); ctx.fill();
  softBlob(ctx, x - r * 0.2, y - r * 0.12, r * 0.3, r * 0.2, '#ffffff', 0.45, 0);
}
function waterPot(ctx, x, y, r) { // 青瓷洗笔水盂
  softBlob(ctx, x + 5, y + r * 0.7, r * 1.2, r * 0.5, '#1c100a', 0.42, 0);
  ctx.fillStyle = lin(ctx, x - r, 0, x + r, 0, [[0, '#c6dccf'], [0.5, '#a5c4b4'], [1, '#6f9484']]); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.74, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y - r * 0.5, 0, y + r * 0.2, [[0, '#dcefe6'], [1, '#a9cfc0']]); ctx.beginPath(); ctx.ellipse(x, y - r * 0.42, r * 0.7, r * 0.26, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(60,90,80,0.55)'; ctx.lineWidth = 1.4; ctx.stroke();
  softBlob(ctx, x - r * 0.34, y - r * 0.1, r * 0.24, r * 0.3, '#ffffff', 0.5, 0);
}
function inkstone(ctx, x, y) { // 端砚
  softBlob(ctx, x + 6, y + 44, 130, 26, '#1c100a', 0.42, 0);
  ctx.fillStyle = lin(ctx, x - 110, y - 50, x + 110, y + 50, [[0, '#4a3d44'], [1, '#231c22']]); ctx.beginPath(); ctx.roundRect(x - 110, y - 50, 220, 100, 14); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y - 36, 0, y + 34, [[0, '#1a1518'], [1, '#2e262c']]); ctx.beginPath(); ctx.roundRect(x - 92, y - 36, 184, 70, 10); ctx.fill();
  softBlob(ctx, x - 30, y - 8, 50, 20, '#6a7480', 0.35, 0);
  ctx.strokeStyle = 'rgba(160,150,160,0.35)'; ctx.lineWidth = 1.2; ctx.strokeRect(x - 109, y - 49, 218, 98);
}
function brush(ctx, x, y, len, ang, tip) { // 紫竹湖笔
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  softBlob(ctx, 4, 9, len * 0.62, 8, '#1c100a', 0.4, 0);
  ctx.fillStyle = lin(ctx, 0, -4, 0, 4, [[0, '#8a6654'], [0.5, '#5e3e32'], [1, '#3a221c']]); ctx.fillRect(-len, -3.6, len, 7.2);
  ctx.fillStyle = 'rgba(20,10,8,0.5)'; for (let i = 1; i < 5; i++) ctx.fillRect(-len + i * len / 5, -3.6, 1.6, 7.2);
  ctx.fillStyle = '#d8cdb8'; ctx.fillRect(0, -4.4, 13, 8.8);
  ctx.fillStyle = tip; ctx.beginPath(); ctx.moveTo(13, -4.4); ctx.quadraticCurveTo(32, -3.6, 50, 0); ctx.quadraticCurveTo(32, 3.6, 13, 4.4); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function vase(ctx, x, y) { // 清供腊梅
  const rnd = mulberry32(14);
  inkLine(ctx, [[x, y - 118], [x - 10, y - 170], [x + 20, y - 230], [x + 6, y - 290]], { w: 3.4, color: '#3a2a1c', alpha: 0.9, seed: 3, taper: 0.8 });
  inkLine(ctx, [[x - 8, y - 168], [x - 50, y - 210], [x - 70, y - 250]], { w: 2.4, color: '#3a2a1c', alpha: 0.9, seed: 4, taper: 0.8 });
  for (let i = 0; i < 34; i++) { const t = rnd(), px = x - 70 + t * 96 + (rnd() - 0.5) * 22, py = y - 300 + t * 130 + (rnd() - 0.5) * 18; ctx.fillStyle = rnd() < 0.6 ? '#e8c84a' : '#f2dc86'; ctx.beginPath(); ctx.arc(px, py, 3 + rnd() * 2, 0, 6.2832); ctx.fill(); }
  softBlob(ctx, x + 5, y + 4, 44, 12, '#1c100a', 0.4, 0);
  ctx.fillStyle = lin(ctx, x - 30, 0, x + 30, 0, [[0, '#f2f5ee'], [0.5, '#d4dfd4'], [1, '#9db2a6']]);
  ctx.beginPath(); ctx.moveTo(x - 12, y - 120); ctx.quadraticCurveTo(x - 40, y - 80, x - 30, y - 30); ctx.quadraticCurveTo(x - 26, y - 6, x - 16, y); ctx.lineTo(x + 16, y); ctx.quadraticCurveTo(x + 26, y - 6, x + 30, y - 30); ctx.quadraticCurveTo(x + 40, y - 80, x + 12, y - 120); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,96,84,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
  softBlob(ctx, x - 12, y - 60, 8, 26, '#ffffff', 0.55, 0);
}

export default {
  async draw(ctx) {
    wall(ctx); table(ctx);
    const x0 = 250, x1 = 1480, y0 = 505, y1 = 845;
    softBlob(ctx, (x0 + x1) / 2, y1 + 8, (x1 - x0) / 2 + 50, 30, '#1a0e08', 0.4, 0);
    rect(ctx, x0 - 26, y0 - 22, x1 - x0 + 52, y1 - y0 + 44, lin(ctx, 0, y0, 0, y1, [[0, '#b9c6b6'], [1, '#93a392']])); // 竹青绫边
    rect(ctx, x0, y0, x1 - x0, y1 - y0, lin(ctx, x0, 0, x1, 0, [[0, '#eee2c4'], [0.5, '#e8dab8'], [1, '#f0e6cc']])); // 仿古熟宣画心
    painting(ctx, x0, y0, x1, y1);
    ctx.strokeStyle = 'rgba(120,100,60,0.35)'; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0, y1 - y0);
    // 卷首轴
    rect(ctx, x0 - 46, y0 - 34, 22, y1 - y0 + 68, lin(ctx, x0 - 46, 0, x0 - 24, 0, [[0, '#8a6a48'], [0.5, '#c9b48a'], [1, '#6e5034']]));
    ctx.fillStyle = '#b9d2c2'; ctx.fillRect(x0 - 49, y0 - 44, 28, 12); ctx.fillRect(x0 - 49, y1 + 32, 28, 12);
    // 镇纸：青玉 / 紫檀
    lay(ctx, 430, y0 + 6, 0.9, () => { softBlob(ctx, 4, 14, 128, 12, '#1a0e08', 0.4, 0); ctx.fillStyle = lin(ctx, -120, -10, 120, 10, [[0, '#cfe2d4'], [0.5, '#a5c8b6'], [1, '#7fa694']]); ctx.beginPath(); ctx.roundRect(-120, -11, 240, 22, 8); ctx.fill(); softBlob(ctx, -50, -4, 50, 5, '#ffffff', 0.5, 0); });
    lay(ctx, 1160, y0 + 6, 0.9, () => { softBlob(ctx, 4, 14, 118, 12, '#1a0e08', 0.4, 0); ctx.fillStyle = lin(ctx, -110, -10, 110, 10, [[0, '#5a2e2a'], [0.5, '#3c1c1a'], [1, '#241010']]); ctx.beginPath(); ctx.roundRect(-110, -10, 220, 20, 6); ctx.fill(); ctx.strokeStyle = 'rgba(190,120,90,0.4)'; ctx.lineWidth = 1; ctx.stroke(); });
    // 案头画具
    dish(ctx, 1590, 560, 44, '#c2415a'); dish(ctx, 1712, 542, 44, '#f7f4ec'); dish(ctx, 1822, 576, 44, '#5f9a78'); dish(ctx, 1640, 656, 44, '#3a5f8a'); dish(ctx, 1772, 672, 44, '#e0b040');
    vase(ctx, 1716, 474);
    inkstone(ctx, 1560, 800); brush(ctx, 1600, 792, 180, 0.06, '#c2415a'); brush(ctx, 1640, 838, 190, -0.05, '#2a2a2a');
    lay(ctx, 1500, 756, 0.8, () => { ctx.fillStyle = lin(ctx, -40, -14, 40, 14, [[0, '#cfe2d4'], [1, '#7fa694']]); ctx.beginPath(); ctx.moveTo(-40, 6); ctx.quadraticCurveTo(-20, -22, 0, -6); ctx.quadraticCurveTo(20, -22, 40, 6); ctx.closePath(); ctx.fill(); });
    waterPot(ctx, 1836, 780, 54);
    // 熟宣纤维与案面细纹
    const fr = mulberry32(31);
    for (let i = 0; i < 1500; i++) { const fx = x0 + fr() * (x1 - x0), fy = y0 + fr() * (y1 - y0), L = 6 + fr() * 30, a = fr() * 3.14; ctx.strokeStyle = fr() < 0.5 ? 'rgba(255,250,236,0.2)' : 'rgba(130,104,60,0.12)'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(fx + Math.cos(a) * L * 0.5 + 3, fy + Math.sin(a) * L * 0.5, fx + Math.cos(a) * L, fy + Math.sin(a) * L); ctx.stroke(); }
    for (let i = 0; i < 4200; i++) { ctx.fillStyle = fr() < 0.5 ? 'rgba(30,16,8,0.18)' : 'rgba(226,186,140,0.12)'; ctx.fillRect(fr() * W, TY + 4 + fr() * (H - TY - 6), 1 + fr() * 2.4, 1); }
    for (let i = 0; i < 900; i++) { const fx = fr() * W, fy = fr() * TY; ctx.fillStyle = fr() < 0.5 ? 'rgba(255,255,246,0.14)' : 'rgba(90,110,96,0.1)'; ctx.fillRect(fx, fy, 1 + fr() * 2, 1); }
    grainOverlay(ctx, W, H, { seed: 21, strength: 0.14 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.44, color: '#181009' });
  }
};
