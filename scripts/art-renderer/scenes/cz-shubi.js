// 江左补卷录 · 龙城篦影 —— 篦箕巷宫梳名篦作坊案头（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, inkLine } from '../lib/gongbi.js';

const W = 1920, H = 1080, TY = 470;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const rect = (ctx, x, y, w, h, f) => { ctx.fillStyle = f; ctx.fillRect(x, y, w, h); };
const lay = (ctx, x, y, sy, fn) => { ctx.save(); ctx.translate(x, y); ctx.scale(1, sy); fn(); ctx.restore(); };

function wall(ctx) { // 竹青灰绿素墙
  ctx.fillStyle = lin(ctx, 0, 0, 0, TY, [[0, '#56675a'], [0.6, '#6a7f6a'], [1, '#596a5a']]); ctx.fillRect(0, 0, W, TY + 4);
  softBlob(ctx, 300, 170, 620, 270, '#3b4a42', 0.4, 0);
  softBlob(ctx, 1500, 300, 720, 330, '#e8c890', 0.32, 0, 'screen');
  const rnd = mulberry32(6);
  ctx.strokeStyle = 'rgba(30,40,34,0.18)'; ctx.lineWidth = 1;
  for (let i = 0; i < 70; i++) { const x = rnd() * W, y = rnd() * TY, L = 20 + rnd() * 80; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 6, y + L); ctx.stroke(); }
}
function windowView(ctx) { // 木格长窗微敞：薄暮篦箕巷牌坊一角与运河灯火
  const x0 = 1130, y0 = 36, x1 = 1860, y1 = 404, rnd = mulberry32(9);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  rect(ctx, x0, y0, x1 - x0, y1 - y0, lin(ctx, 0, y0, 0, y1, [[0, '#3f576a'], [0.45, '#7f948c'], [0.68, '#d8bd8e'], [1, '#b9a37c']]));
  softBlob(ctx, 1520, 250, 320, 120, '#ffe2a8', 0.5, 0, 'screen');
  rect(ctx, x0, 300, x1 - x0, 104, lin(ctx, 0, 300, 0, 404, [[0, '#8fa39a'], [1, '#3f5a60']]));
  for (let i = 0; i < 7; i++) { const x = x0 + i * 108, w = 96, y = 236 + rnd() * 16; rect(ctx, x, y, w, 66, '#d9d2c0'); rect(ctx, x - 4, y - 12, w + 8, 14, '#34434a'); rect(ctx, x + 20, y + 22, 16, 22, '#e8b25a'); }
  for (let i = 0; i < 18; i++) { const x = x0 + 30 + rnd() * (x1 - x0 - 60), y = 306 + rnd() * 62; softBlob(ctx, x, y, 10 + rnd() * 16, 20 + rnd() * 30, '#ffcf7a', 0.36, 0, 'screen'); }
  const px = 1262, py = 300; // 牌坊一角（无字无匾）
  rect(ctx, px, py - 156, 14, 156, '#6b5a4a'); rect(ctx, px + 96, py - 156, 14, 156, '#6b5a4a');
  rect(ctx, px - 20, py - 112, 150, 13, '#5a4a3c');
  for (const [ox, ow, oy] of [[-30, 170, -150], [-16, 142, -174], [4, 102, -196]]) { rect(ctx, px + ox, py + oy, ow, 10, '#2f3d44'); poly(ctx, [[px + ox, py + oy], [px + ox - 12, py + oy - 10], [px + ox + 6, py + oy]]); ctx.fillStyle = '#2f3d44'; ctx.fill(); }
  ctx.restore();
  const bars = (c) => { c.beginPath(); for (let i = 1; i < 8; i++) { const x = x0 + (x1 - x0) * i / 8; c.moveTo(x, y0); c.lineTo(x, y1); } for (let j = 1; j < 4; j++) { const y = y0 + (y1 - y0) * j / 4; c.moveTo(x0, y); c.lineTo(x1, y); } };
  ctx.save(); ctx.translate(2, 2.4); ctx.strokeStyle = 'rgba(16,10,6,0.5)'; ctx.lineWidth = 5; bars(ctx); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#4c2619'; ctx.lineWidth = 5; bars(ctx); ctx.stroke();
  ctx.save(); ctx.translate(-1.4, -1.4); ctx.strokeStyle = 'rgba(196,124,78,0.5)'; ctx.lineWidth = 1.2; bars(ctx); ctx.stroke(); ctx.restore();
  rect(ctx, x0 - 16, y0 - 16, x1 - x0 + 32, 18, '#4a2317'); rect(ctx, x0 - 16, y1 - 2, x1 - x0 + 32, 18, '#3b1a11');
  rect(ctx, x0 - 16, y0, 18, y1 - y0, '#4a2317'); rect(ctx, x1 - 2, y0, 18, y1 - y0, '#3b1a11');
  rect(ctx, x0 + (x1 - x0) * 0.5 - 46, y0, 92, y1 - y0, 'rgba(255,236,190,0.14)'); // 微敞的一缝
  ctx.strokeStyle = 'rgba(226,168,120,0.5)'; ctx.lineWidth = 1.2; ctx.strokeRect(x0 - 15, y0 - 15, x1 - x0 + 30, y1 - y0 + 30);
}
function table(ctx) { // 温润深栗色木工案几
  rect(ctx, 0, TY, W, H - TY, lin(ctx, 0, TY, 0, H, [[0, '#7c4627'], [0.35, '#5e2f19'], [0.8, '#3d1c0f'], [1, '#241008']]));
  const rnd = mulberry32(4);
  for (let i = 0; i < 90; i++) {
    const y = TY + 8 + rnd() * (H - TY - 20), x = rnd() * W, L = 200 + rnd() * 700;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(30,12,6,0.25)' : 'rgba(190,130,80,0.12)'; ctx.lineWidth = 0.8 + rnd() * 1.6;
    ctx.beginPath(); ctx.moveTo(x - L / 2, y); ctx.bezierCurveTo(x - L / 6, y + (rnd() - 0.5) * 14, x + L / 6, y + (rnd() - 0.5) * 14, x + L / 2, y + (rnd() - 0.5) * 8); ctx.stroke();
  }
  rect(ctx, 0, TY, W, 3, 'rgba(226,168,120,0.5)');
}
function lamp(ctx, x, y) { // 复古素绸木框台灯
  softBlob(ctx, x, y - 210, 300, 240, '#ffe6ae', 0.5, 0, 'screen');
  softBlob(ctx, x - 60, y + 10, 460, 90, '#ffd98a', 0.26, 0, 'screen');
  rect(ctx, x - 46, y - 16, 92, 18, lin(ctx, 0, y - 16, 0, y + 2, [[0, '#6b3b22'], [1, '#2e150c']]));
  rect(ctx, x - 6, y - 150, 12, 136, lin(ctx, x - 6, 0, x + 6, 0, [[0, '#7a4526'], [1, '#3a1a0f']]));
  const sy0 = y - 290, sy1 = y - 148;
  poly(ctx, [[x - 78, sy1], [x + 78, sy1], [x + 60, sy0], [x - 60, sy0]]);
  ctx.fillStyle = lin(ctx, 0, sy0, 0, sy1, [[0, '#f6e2b4'], [0.5, '#ffeec8'], [1, '#f2d49a']]); ctx.fill();
  ctx.strokeStyle = '#3d1d10'; ctx.lineWidth = 5; ctx.stroke();
  ctx.lineWidth = 2.4; ctx.beginPath(); for (const dx of [-26, 26]) { ctx.moveTo(x + dx * 0.8, sy0); ctx.lineTo(x + dx, sy1); } ctx.stroke();
}
function lotus(ctx, x, y, r) { // 缠枝莲
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    ctx.save(); ctx.translate(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55); ctx.rotate(a + Math.PI / 2);
    ctx.beginPath(); ctx.moveTo(0, r * 0.5); ctx.quadraticCurveTo(r * 0.34, 0, 0, -r * 0.5); ctx.quadraticCurveTo(-r * 0.34, 0, 0, r * 0.5); ctx.closePath();
    ctx.fillStyle = 'rgba(120,80,28,0.5)'; ctx.fill(); ctx.strokeStyle = 'rgba(240,206,120,0.85)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  }
  ctx.fillStyle = 'rgba(236,196,100,0.9)'; ctx.beginPath(); ctx.arc(x, y + r * 0.1, r * 0.16, 0, 6.2832); ctx.fill();
}
function yueshu(ctx, x, y, R) { // 雕花描金黄杨木月梳
  lay(ctx, x, y, 0.72, () => {
    const cy = R * 0.55;
    softBlob(ctx, 6, R * 0.42, R * 1.05, R * 0.42, '#120803', 0.5, 0);
    const body = (c) => { c.moveTo(-R, cy); c.arc(0, cy, R, Math.PI, 0); for (let i = 0; i <= 40; i++) { const xx = R - i * (2 * R / 40); c.lineTo(xx, cy - 0.12 * R * (1 - (xx / R) * (xx / R))); } c.closePath(); };
    ctx.fillStyle = lin(ctx, 0, cy - R, 0, cy, [[0, '#ecd088'], [0.6, '#d6b062'], [1, '#b98a42']]); ctx.beginPath(); body(ctx); ctx.fill();
    const n = Math.floor(1.76 * R / 6);
    for (let i = 0; i <= n; i++) {
      const xx = -0.88 * R + i * (1.76 * R / n), yb = cy - 0.12 * R * (1 - (xx / R) * (xx / R));
      ctx.fillStyle = lin(ctx, 0, yb, 0, yb + 0.34 * R, [[0, '#cfa658'], [1, '#8a6228']]);
      poly(ctx, [[xx - 2.1, yb - 1], [xx + 2.1, yb - 1], [xx + 0.7, yb + 0.34 * R], [xx - 0.7, yb + 0.34 * R]]); ctx.fill();
    }
    ctx.save(); ctx.beginPath(); body(ctx); ctx.clip();
    ctx.lineCap = 'round'; ctx.lineWidth = 2.4; ctx.strokeStyle = 'rgba(96,62,20,0.78)';
    const vine = () => { ctx.beginPath(); for (let i = 0; i <= 60; i++) { const t = i / 60, xx = -0.8 * R + t * 1.6 * R, yy = cy - 0.52 * R + Math.sin(t * Math.PI * 5) * 0.14 * R * (1 - Math.abs(t - 0.5)); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } };
    vine(); ctx.stroke(); ctx.strokeStyle = 'rgba(240,206,118,0.85)'; ctx.lineWidth = 1; ctx.translate(-1, -1); vine(); ctx.stroke(); ctx.translate(1, 1);
    for (const [lx, ly, ls] of [[-0.5, -0.5, 0.15], [0, -0.6, 0.2], [0.5, -0.5, 0.15], [-0.25, -0.3, 0.11], [0.25, -0.3, 0.11]]) lotus(ctx, lx * R, cy + ly * R, ls * R);
    ctx.restore();
    ctx.strokeStyle = 'rgba(70,44,14,0.75)'; ctx.lineWidth = 1.6; ctx.beginPath(); body(ctx); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,244,200,0.5)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, cy, R - 3, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  });
}
function biqi(ctx, x, y, w) { // 精工老毛竹双面篦箕
  lay(ctx, x, y, 0.7, () => {
    const hw = w / 2, sh = 46, tl = 50, n = Math.floor(w / 4.2);
    softBlob(ctx, 6, 16, hw * 1.02, sh, '#120803', 0.5, 0);
    ctx.fillStyle = lin(ctx, 0, -sh / 2 - tl, 0, sh / 2 + tl, [[0, '#ecd49c'], [0.5, '#d2b06a'], [1, '#ecd49c']]);
    for (let i = 0; i <= n; i++) { const xx = -hw + 6 + i * (w - 12) / n; ctx.fillRect(xx - 0.8, -sh / 2 - tl, 1.6, tl + 2); ctx.fillRect(xx - 0.8, sh / 2 - 2, 1.6, tl + 2); }
    const sp = (c) => { c.moveTo(-hw, -sh / 2 + 8); c.quadraticCurveTo(-hw, -sh / 2, -hw + 10, -sh / 2); c.lineTo(hw - 10, -sh / 2); c.quadraticCurveTo(hw, -sh / 2, hw, -sh / 2 + 8); c.lineTo(hw, sh / 2 - 8); c.quadraticCurveTo(hw, sh / 2, hw - 10, sh / 2); c.lineTo(-hw + 10, sh / 2); c.quadraticCurveTo(-hw, sh / 2, -hw, sh / 2 - 8); c.closePath(); };
    ctx.fillStyle = lin(ctx, 0, -sh / 2, 0, sh / 2, [[0, '#93382b'], [0.5, '#6e211a'], [1, '#3f120e']]); ctx.beginPath(); sp(ctx); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, -sh / 2 + 9, 0, sh / 2 - 9, [[0, '#35585e'], [1, '#1f3a42']]); ctx.beginPath(); ctx.roundRect(-hw + 26, -sh / 2 + 9, w - 52, sh - 18, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(232,196,104,0.85)'; ctx.lineWidth = 1.2; ctx.beginPath();
    for (let i = 0; i <= 80; i++) { const t = i / 80, xx = -hw + 34 + t * (w - 68), yy = Math.sin(t * Math.PI * 9) * (sh / 2 - 15); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.stroke();
    ctx.fillStyle = 'rgba(232,196,104,0.9)';
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-hw + 34 + (i + 0.5) * (w - 68) / 9, 0, 3.2, 0, 6.2832); ctx.fill(); }
    ctx.strokeStyle = 'rgba(255,220,200,0.35)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-hw + 12, -sh / 2 + 3); ctx.lineTo(hw - 12, -sh / 2 + 3); ctx.stroke();
    ctx.strokeStyle = 'rgba(30,8,6,0.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); sp(ctx); ctx.stroke();
  });
}
function blank(ctx, x, y, w, cut) { // 刚开好齿坯的素木梳坯
  lay(ctx, x, y, 0.7, () => {
    const hw = w / 2, h = w * 0.34;
    softBlob(ctx, 5, h * 0.4, hw * 1.05, h * 0.6, '#120803', 0.45, 0);
    ctx.fillStyle = lin(ctx, 0, -h, 0, h * 0.5, [[0, '#e8d09a'], [1, '#c2a064']]);
    ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.lineTo(-hw, -h * 0.8); ctx.quadraticCurveTo(0, -h * 1.25, hw, -h * 0.8); ctx.lineTo(hw, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(150,110,56,0.35)'; ctx.lineWidth = 0.9;
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-hw + 6, -h * (0.15 + i * 0.13)); ctx.quadraticCurveTo(0, -h * (0.3 + i * 0.13), hw - 6, -h * (0.15 + i * 0.13)); ctx.stroke(); }
    const n = Math.floor(w / 6), k = Math.floor(n * cut);
    for (let i = 0; i < n; i++) {
      const xx = -hw + 4 + i * (w - 8) / n;
      if (i < k) { ctx.fillStyle = lin(ctx, 0, 0, 0, h * 0.5, [[0, '#d8bc80'], [1, '#a88448']]); ctx.fillRect(xx - 1.7, 0, 3.4, h * 0.5); }
      else { ctx.strokeStyle = 'rgba(120,90,40,0.6)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(xx, h * 0.5); ctx.stroke(); }
    }
    ctx.strokeStyle = 'rgba(90,60,24,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.lineTo(-hw, -h * 0.8); ctx.quadraticCurveTo(0, -h * 1.25, hw, -h * 0.8); ctx.lineTo(hw, 0); ctx.stroke();
  });
}
function saw(ctx, x, y, s, ang) { // 手工细齿锯
  lay(ctx, x, y, 0.72, () => {
    ctx.rotate(ang); softBlob(ctx, 6, 12, s * 0.62, 14, '#140a05', 0.45, 0);
    ctx.fillStyle = lin(ctx, 0, -9, 0, 9, [[0, '#c9cfd0'], [0.5, '#9aa3a6'], [1, '#6c767a']]);
    poly(ctx, [[-s * 0.3, -8], [s * 0.55, -4], [s * 0.55, 4], [-s * 0.3, 8]]); ctx.fill();
    ctx.strokeStyle = 'rgba(30,36,40,0.8)'; ctx.lineWidth = 0.9; ctx.beginPath();
    for (let i = 0; i < 46; i++) { const xx = -s * 0.28 + i * (s * 0.82 / 46), yy = 8 - i * 0.087; ctx.moveTo(xx, yy); ctx.lineTo(xx + 2.2, yy + 3); ctx.lineTo(xx + 4.4, yy); }
    ctx.stroke();
    ctx.fillStyle = lin(ctx, 0, -16, 0, 16, [[0, '#8a5a34'], [1, '#4a2a16']]); ctx.beginPath(); ctx.roundRect(-s * 0.72, -15, s * 0.44, 30, 10); ctx.fill();
    ctx.strokeStyle = 'rgba(20,10,5,0.5)'; ctx.lineWidth = 1; ctx.stroke();
  });
}
function bladeTool(ctx, x, y, s, ang, kind) { // 刮刀 / 刻刀
  lay(ctx, x, y, 0.72, () => {
    ctx.rotate(ang); softBlob(ctx, 4, 10, s * 0.55, 11, '#140a05', 0.45, 0);
    ctx.fillStyle = lin(ctx, 0, -9, 0, 9, [[0, '#d6dad8'], [1, '#7d8688']]);
    if (kind === 'scraper') poly(ctx, [[s * 0.1, -9], [s * 0.62, -13], [s * 0.62, 13], [s * 0.1, 9]]); else poly(ctx, [[s * 0.1, -4], [s * 0.4, -4], [s * 0.54, 0], [s * 0.4, 4], [s * 0.1, 4]]);
    ctx.fill();
    ctx.fillStyle = lin(ctx, 0, -8, 0, 8, [[0, '#7a4a2a'], [1, '#3f2010']]); ctx.beginPath(); ctx.roundRect(-s * 0.6, -8, s * 0.72, 16, 7); ctx.fill();
    ctx.fillStyle = 'rgba(214,170,90,0.7)'; ctx.fillRect(s * 0.06, -8, 5, 16);
  });
}
function brush(ctx, x, y, len, ang, tip) { // 漆画细毫毛笔
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  softBlob(ctx, 4, 9, len * 0.62, 8, '#140a05', 0.4, 0);
  ctx.fillStyle = lin(ctx, 0, -4, 0, 4, [[0, '#a8875a'], [0.5, '#7d5e38'], [1, '#4e351c']]); ctx.fillRect(-len, -3.5, len, 7);
  ctx.fillStyle = 'rgba(30,16,8,0.5)'; for (let i = 1; i < 5; i++) ctx.fillRect(-len + i * len / 5, -3.5, 1.6, 7);
  ctx.fillStyle = '#d8cdb8'; ctx.fillRect(0, -4.2, 12, 8.4);
  ctx.fillStyle = tip; ctx.beginPath(); ctx.moveTo(12, -4.2); ctx.quadraticCurveTo(30, -3.4, 46, 0); ctx.quadraticCurveTo(30, 3.4, 12, 4.2); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function dish(ctx, x, y, r, pig) { // 朱砂 / 泥金颜料小碟
  softBlob(ctx, x + 4, y + 8, r * 1.15, r * 0.9, '#140a05', 0.45, 0);
  ctx.fillStyle = lin(ctx, x - r, y - r, x + r, y + r, [[0, '#fbfaf4'], [1, '#d2cfc4']]); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.8, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(90,96,100,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = pig; ctx.beginPath(); ctx.ellipse(x, y + 1, r * 0.68, r * 0.52, 0, 0, 6.2832); ctx.fill();
  softBlob(ctx, x - r * 0.2, y - r * 0.12, r * 0.3, r * 0.2, '#ffffff', 0.45, 0);
}
function sandpaper(ctx, x, y) { // 带木屑的打磨砂纸
  lay(ctx, x, y, 0.72, () => {
    softBlob(ctx, 6, 12, 110, 62, '#140a05', 0.4, 0);
    ctx.fillStyle = lin(ctx, -90, -60, 90, 60, [[0, '#8a6a4a'], [1, '#5e442c']]); ctx.beginPath(); ctx.roundRect(-90, -60, 180, 120, 4); ctx.fill();
    const rnd = mulberry32(12);
    for (let i = 0; i < 500; i++) { ctx.fillStyle = rnd() < 0.5 ? 'rgba(40,24,12,0.35)' : 'rgba(220,190,150,0.3)'; ctx.fillRect(-88 + rnd() * 176, -58 + rnd() * 116, 1.4, 1.4); }
    for (let i = 0; i < 120; i++) { const a = rnd() * 6.2832, d = Math.pow(rnd(), 0.6) * 80; ctx.fillStyle = 'rgba(232,206,150,0.75)'; ctx.save(); ctx.translate(Math.cos(a) * d, Math.sin(a) * d * 0.6); ctx.rotate(rnd() * 3); ctx.fillRect(-3, -0.8, 6, 1.6); ctx.restore(); }
  });
}
function wax(ctx, x, y) { // 蜂蜡块
  lay(ctx, x, y, 0.72, () => {
    softBlob(ctx, 4, 10, 50, 26, '#140a05', 0.45, 0);
    ctx.fillStyle = lin(ctx, -40, -26, 40, 26, [[0, '#f2d67a'], [1, '#c79a34']]);
    ctx.beginPath(); ctx.moveTo(-40, -8); ctx.lineTo(-22, -26); ctx.lineTo(34, -26); ctx.lineTo(44, -8); ctx.lineTo(44, 14); ctx.lineTo(28, 28); ctx.lineTo(-28, 28); ctx.lineTo(-40, 14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,80,20,0.5)'; ctx.lineWidth = 1; ctx.stroke();
    softBlob(ctx, -10, -10, 24, 12, '#fff6d0', 0.5, 0);
  });
}

export default {
  async draw(ctx) {
    wall(ctx); windowView(ctx); table(ctx); lamp(ctx, 1660, 600);
    blank(ctx, 300, 590, 170, 0.4); blank(ctx, 330, 700, 190, 0.75);
    yueshu(ctx, 640, 660, 190);
    biqi(ctx, 1080, 640, 430);
    dish(ctx, 1400, 580, 38, '#b5402c'); dish(ctx, 1470, 680, 34, '#d9b24a');
    saw(ctx, 900, 790, 200, 0.1); bladeTool(ctx, 1120, 800, 150, -0.12, 'scraper'); bladeTool(ctx, 1260, 782, 130, 0.2, 'knife');
    brush(ctx, 1430, 806, 170, -0.08, '#8e2a22');
    sandpaper(ctx, 520, 876); wax(ctx, 700, 884);
    // 墙上挂梳木架
    rect(ctx, 150, 150, 620, 12, lin(ctx, 0, 150, 0, 162, [[0, '#7a4526'], [1, '#3d1d10']]));
    for (let i = 0; i < 6; i++) { const x = 220 + i * 96; inkLine(ctx, [[x, 162], [x, 200]], { w: 1.6, color: '#2a1a10', alpha: 0.8, seed: i + 1, taper: 0.2 }); yueshu(ctx, x, 258, 38); }
    const sp = mulberry32(40);
    for (let i = 0; i < 1400; i++) { ctx.fillStyle = sp() < 0.5 ? 'rgba(20,8,4,0.18)' : 'rgba(214,160,110,0.1)'; ctx.fillRect(sp() * W, TY + 4 + sp() * (H - TY - 6), 1 + sp() * 2, 1); }
    grainOverlay(ctx, W, H, { seed: 18, strength: 0.14 });
    bottomShade(ctx, W, H, { start: 0.72, strength: 0.46, color: '#120804' });
  }
};
