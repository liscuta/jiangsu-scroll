// 江左补卷录 · 彭城大风 —— 云龙湖与云龙山放鹤亭 · 彭城大风落日长卷（空镜见人：无人物、无文字、无印章）
import { mulberry32, makeNoise, fbm } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, inkLine, gongbiMountain } from '../lib/gongbi.js';

const W = 1920, H = 1080, TAU = 6.2832, HZ = 600;
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const arc = (ctx, x, y, r, a0, a1, ccw) => { ctx.arc(x, y, Math.max(0.5, r), a0, a1, ccw); };

function ridge(seed, x0, x1, y0, amp, n = 48) {
  const nz = makeNoise(seed), pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t; pts.push([x, y0 - amp * (fbm(nz, t * 4.4, seed * 0.37, 5) * 1.4 - 0.28) - amp * 0.26 * Math.sin(Math.PI * t)]); }
  return pts;
}
const MAIN = [[-40, 520], [120, 470], [260, 428], [400, 360], [520, 300], [620, 262], [700, 250], [780, 268], [860, 322], [960, 384], [1060, 442], [1160, 474], [1260, 484], [1380, 462], [1500, 430], [1620, 452], [1760, 482], [1960, 500]];

function sky(ctx) { // 玄赤 → 鎏金 → 暮青
  ctx.fillStyle = lin(ctx, 0, 0, 0, HZ + 10, [[0, '#131b31'], [0.22, '#3a2b49'], [0.45, '#7e3a34'], [0.65, '#c85f34'], [0.82, '#f0a850'], [1, '#fbe0a0']]);
  ctx.fillRect(0, 0, W, HZ + 10);
  softBlob(ctx, 1230, 430, 760, 380, '#ffae5a', 0.5, 0, 'screen');
  softBlob(ctx, 1230, 440, 260, 150, '#ffe2a0', 0.7, 0, 'screen');
  ctx.fillStyle = 'rgba(255,240,204,0.95)'; ctx.beginPath(); arc(ctx, 1230, 424, 46, 0, TAU); ctx.fill();
}
function windCloud(ctx, cx, cy, w, h, seed, color, lineColor, alpha) { // 大风拉长的长云
  const rnd = mulberry32(seed);
  for (let i = 0; i < 13; i++) softBlob(ctx, cx + (rnd() - 0.5) * w, cy + (rnd() - 0.5) * h * 0.6, w * (0.16 + rnd() * 0.22), h * (0.16 + rnd() * 0.22), color, alpha * (0.3 + rnd() * 0.4), 0);
  for (let i = 0; i < 4; i++) {
    const x = cx + (rnd() - 0.5) * w * 0.8, y = cy + (rnd() - 0.5) * h * 0.5, L = w * (0.16 + rnd() * 0.2);
    inkLine(ctx, [[x - L, y + 2], [x - L * 0.3, y - h * 0.16], [x + L * 0.4, y - h * 0.08], [x + L, y + h * 0.06]], { w: 1.5, color: lineColor, alpha: 0.45, seed: seed + i, jitter: 1.1, press: 1 });
  }
}
function roof(ctx, cx, y, hw, h) { // 飞檐翘角屋面
  ctx.beginPath();
  ctx.moveTo(cx - hw - 16, y - 4); ctx.quadraticCurveTo(cx - hw * 0.6, y - h * 0.35, cx - hw * 0.28, y - h);
  ctx.lineTo(cx + hw * 0.28, y - h); ctx.quadraticCurveTo(cx + hw * 0.6, y - h * 0.35, cx + hw + 16, y - 4);
  ctx.quadraticCurveTo(cx + hw * 0.5, y + 3, cx, y + 2); ctx.quadraticCurveTo(cx - hw * 0.5, y + 3, cx - hw - 16, y - 4); ctx.closePath();
  ctx.fillStyle = '#272d33'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,196,116,0.72)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(164,174,180,0.3)'; ctx.lineWidth = 1;
  for (let i = -4; i <= 4; i++) { const t = i / 5; ctx.beginPath(); ctx.moveTo(cx + t * hw * 0.28, y - h); ctx.lineTo(cx + t * (hw + 6), y); ctx.stroke(); }
}
function pavilion(ctx, x, y, s) { // 放鹤亭
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#6a5a4a'; ctx.fillRect(-48, -8, 96, 8);
  ctx.fillStyle = '#8e3b2e'; for (const px of [-34, -12, 12, 34]) ctx.fillRect(px - 3, -52, 6, 44);
  ctx.fillStyle = '#7a3226'; ctx.fillRect(-40, -22, 80, 4);
  roof(ctx, 0, -52, 70, 20); roof(ctx, 0, -72, 52, 22);
  ctx.fillStyle = '#e2b85c'; ctx.beginPath(); arc(ctx, 0, -98, 4, 0, TAU); ctx.fill();
  ctx.restore();
}
function pine(ctx, x, y, h, seed) { // 苍松古柏
  const rnd = mulberry32(seed);
  inkLine(ctx, [[x, y], [x + (rnd() - 0.5) * 4, y - h * 0.5], [x + (rnd() - 0.5) * 6, y - h]], { w: 2.6, color: '#1e1610', alpha: 0.95, seed, jitter: 0.4, taper: 1 });
  for (let j = 0; j < 4; j++) {
    const ty = y - h * (0.4 + j * 0.17), w = h * (0.5 - j * 0.09), ox = (rnd() - 0.5) * 6;
    inkLine(ctx, [[x + ox - w, ty + 3], [x + ox - w * 0.4, ty - 3], [x + ox + w * 0.4, ty - 3], [x + ox + w, ty + 3]], { w: 4.5, color: '#14281c', alpha: 0.92, seed: seed + j, jitter: 0.6, press: 1 });
    inkLine(ctx, [[x + ox - w, ty + 1], [x + ox, ty - 5], [x + ox + w, ty + 1]], { w: 1.2, color: '#e8b45a', alpha: 0.5, seed: seed + j + 9, jitter: 0.3, press: 1 });
  }
}
function pagoda(ctx, x, y, s) { // 苏公塔
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 7; i++) {
    const w = 26 - i * 2.6, h = 15, yb = -i * 17;
    ctx.fillStyle = '#3a2e28'; ctx.fillRect(-w * 0.5, yb - h, w, h);
    ctx.beginPath(); ctx.moveTo(-w * 0.5 - 6, yb - h + 2); ctx.quadraticCurveTo(-w * 0.5 - 2, yb - h - 3, 0, yb - h - 4); ctx.quadraticCurveTo(w * 0.5 + 2, yb - h - 3, w * 0.5 + 6, yb - h + 2); ctx.closePath();
    ctx.fillStyle = '#2a2220'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,190,110,0.55)'; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.strokeStyle = '#2a2220'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -119); ctx.lineTo(0, -134); ctx.stroke();
  ctx.restore();
}
function causeway(ctx) { // 长堤石桥
  poly(ctx, [[180, HZ], [180, HZ - 14], [900, HZ - 18], [900, HZ]]); ctx.fillStyle = '#3a332c'; ctx.fill();
  ctx.fillStyle = 'rgba(232,160,96,0.55)';
  for (let i = 0; i < 10; i++) { const cx = 236 + i * 68; ctx.beginPath(); arc(ctx, cx, HZ, 23, Math.PI, 0); ctx.fill(); }
  ctx.fillStyle = '#4c4238'; ctx.fillRect(180, HZ - 20, 720, 5);
  ctx.strokeStyle = 'rgba(255,200,130,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(180, HZ - 20.5); ctx.lineTo(900, HZ - 20.5); ctx.stroke();
  for (let x = 190; x < 900; x += 26) { ctx.fillStyle = '#3a332c'; ctx.fillRect(x, HZ - 26, 4, 7); }
  pagoda(ctx, 300, HZ - 20, 1.0);
}
function reflect(ctx) { // 水面倒影：按 k = ctx.canvas.width / 1920（1.5×）设备像素校准的镜像条带（纯 drawImage，无滤镜）
  const k = ctx.canvas.width / 1920, cw = ctx.canvas.width, ch = ctx.canvas.height, hz = Math.round(HZ * k);
  const R = 0.62; // 倒影纵向压缩，水面更显浩渺
  ctx.save(); ctx.setTransform(1, 0, 0, -R, 0, hz * (1 + R));
  ctx.drawImage(ctx.canvas, 0, 0, cw, hz, 0, 0, cw, hz);
  const sh = Math.max(2, Math.round(5 * k)), ss = sh / R;
  for (let y = hz; y < ch; y += sh) {
    const dep = (y - hz) / k, t = Math.min(1, dep / 460);
    const dx = Math.round((Math.sin(dep * 0.23) * 2.4 + Math.sin(dep * 0.071 + 1.3) * 3.2) * (0.35 + t) * k);
    const sy = Math.max(0, hz - (y - hz) / R - ss);
    ctx.globalAlpha = 0.55 + 0.25 * t;
    ctx.drawImage(ctx.canvas, 0, sy, cw, ss, dx, sy, cw, ss);
  }
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, HZ, 0, H, [[0, 'rgba(118,68,54,0.30)'], [0.3, 'rgba(40,54,62,0.56)'], [1, 'rgba(10,26,34,0.9)']]);
  ctx.fillRect(0, HZ, W, H - HZ);
}
function lake(ctx) {
  const rnd = mulberry32(77);
  for (let i = 0; i < 260; i++) { // 金色暮波微澜
    const t = Math.pow(rnd(), 1.3), y = HZ + 6 + t * 470, L = 14 + t * 80;
    softBlob(ctx, rnd() * W, y, Math.max(2, L), Math.max(1, 1.2 + t * 3), '#ffd894', 0.2 + rnd() * 0.28, 0, 'screen');
  }
  for (let i = 0; i < 100; i++) { // 落日金路
    const t = rnd(), y = HZ + 8 + t * 440, w = 30 + t * 240;
    softBlob(ctx, 1230 + (rnd() - 0.5) * w, y, Math.max(2, w * 0.5), Math.max(1, 1.5 + t * 4), '#ffb45a', 0.28 + rnd() * 0.3, 0, 'screen');
  }
  // 远帆
  ctx.save(); ctx.translate(560, 704);
  ctx.fillStyle = '#1e1a18'; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(32, 0); ctx.lineTo(24, 9); ctx.lineTo(-22, 9); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(40,30,24,0.92)'; ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(-4, -56); ctx.quadraticCurveTo(26, -30, 22, -2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,196,116,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-4, -56); ctx.quadraticCurveTo(26, -30, 22, -2); ctx.stroke();
  ctx.restore();
}

export default {
  async draw(ctx) {
    sky(ctx);
    windCloud(ctx, 420, 150, 900, 90, 4, '#5a2f3a', '#e8b070', 0.5);
    windCloud(ctx, 1420, 112, 760, 70, 7, '#4a2a3c', '#e8b070', 0.45);
    windCloud(ctx, 980, 250, 1100, 80, 9, '#a84a34', '#ffd28a', 0.42);
    windCloud(ctx, 1520, 330, 700, 60, 11, '#e08a48', '#ffe2a8', 0.4);
    windCloud(ctx, 300, 380, 620, 50, 13, '#d87a44', '#ffe2a8', 0.36);
    const rnd = mulberry32(19);
    for (let i = 0; i < 9; i++) { // 归雁
      const x = 520 + rnd() * 420, y = 190 + rnd() * 90, s = 6 + rnd() * 5;
      inkLine(ctx, [[x - s, y - s * 0.5], [x, y], [x + s, y - s * 0.6]], { w: 1.5, color: '#1c1418', alpha: 0.7, seed: i, jitter: 0.2, press: 1 });
    }
    gongbiMountain(ctx, ridge(21, -40, 1960, 470, 120, 50), { base: HZ, seed: 3, alpha: 0.78, top: '#3a3552', mid: '#5a4a5e', ochre: '#8e5a4a', foot: '#c98a62', gold: 0.3, pines: 0, cun: 0.5, moss: 0.2 });
    gongbiMountain(ctx, MAIN, { base: HZ, seed: 8, top: '#1d3f52', mid: '#3d6b55', ochre: '#a8603c', foot: '#d6a071', gold: 0.85, pines: 26, cun: 1, mistBand: [520, 596], mistAlpha: 0.3, mistColor: '#f6c88c' });
    pavilion(ctx, 700, 250, 1.0);
    [[620, 268, 30, 1], [664, 256, 24, 2], [742, 258, 28, 3], [786, 274, 34, 4], [560, 288, 30, 5], [820, 300, 26, 6], [480, 322, 32, 7], [900, 356, 30, 8], [1040, 436, 26, 9], [1460, 444, 30, 10], [1560, 440, 26, 11], [1700, 470, 28, 12]].forEach((p) => pine(ctx, p[0], p[1], p[2], p[3]));
    causeway(ctx);
    reflect(ctx);
    lake(ctx);
    grainOverlay(ctx, W, H, { seed: 37, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.7, strength: 0.5, color: '#0a1418' });
  }
};
