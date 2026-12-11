// 江左补卷录 · 彭城大风 —— 终章压轴《江左风物图》十二城合璧全卷（空镜见人：无人物、无文字、无印章）
import { mulberry32, makeNoise, fbm } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, inkLine, gongbiMountain, foliage } from '../lib/gongbi.js';

const W = 1920, H = 1080, TAU = 6.2832;
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const arc = (ctx, x, y, r, a0, a1, ccw) => { ctx.arc(x, y, Math.max(0.5, r), a0, a1, ccw); };

// 手卷局部坐标（1500×430）→ 屏幕
const SO = [250, 336], EX = [0.9467, -0.0053], EY = [0.037, 0.93], LW = 1500, LH = 430, PX0 = 300, PY0 = 16, PW = 1130, PH = 398;
function ridge(seed, x0, x1, y0, amp, n = 48) {
  const nz = makeNoise(seed), pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t; pts.push([x, y0 - amp * (fbm(nz, t * 4.4, seed * 0.37, 5) * 1.4 - 0.28) - amp * 0.26 * Math.sin(Math.PI * t)]); }
  return pts;
}
function desk(ctx) { // 紫檀长案 + 台灯光晕
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#3c2129'], [0.5, '#2c161d'], [1, '#190b10']]); ctx.fillRect(0, 0, W, H);
  const rnd = mulberry32(9);
  for (let i = 0; i < 210; i++) {
    const y = rnd() * H;
    ctx.strokeStyle = rnd() < 0.6 ? `rgba(12,4,8,${0.16 + rnd() * 0.24})` : `rgba(214,150,120,${0.04 + rnd() * 0.08})`;
    ctx.lineWidth = 0.6 + rnd() * 1.6;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 18, W * 0.7, y + (rnd() - 0.5) * 18, W, y + (rnd() - 0.5) * 10); ctx.stroke();
  }
  softBlob(ctx, 960, 70, 1150, 540, '#ffd89a', 0.34, 0, 'screen');
  softBlob(ctx, 960, 530, 920, 380, '#ffc47a', 0.15, 0, 'screen');
}
function guibei(ctx, x0, y0, w, h) { // 苏州龟背纹宋锦
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  const r = 13;
  for (let j = -1; j * r * 1.5 < h + r; j++) for (let i = -1; i * r * 1.732 < w + r * 2; i++) {
    const cx = x0 + i * r * 1.732 + (j % 2 ? r * 0.866 : 0), cy = y0 + j * r * 1.5;
    ctx.beginPath();
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + 0.5236, px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
    ctx.closePath(); ctx.strokeStyle = 'rgba(40,72,96,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = 'rgba(214,170,80,0.38)'; ctx.beginPath(); arc(ctx, cx, cy, 3.4, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
function roof(ctx, cx, y, hw, h) {
  ctx.beginPath();
  ctx.moveTo(cx - hw - 16, y - 4); ctx.quadraticCurveTo(cx - hw * 0.6, y - h * 0.35, cx - hw * 0.28, y - h);
  ctx.lineTo(cx + hw * 0.28, y - h); ctx.quadraticCurveTo(cx + hw * 0.6, y - h * 0.35, cx + hw + 16, y - 4);
  ctx.quadraticCurveTo(cx + hw * 0.5, y + 3, cx, y + 2); ctx.quadraticCurveTo(cx - hw * 0.5, y + 3, cx - hw - 16, y - 4); ctx.closePath();
  ctx.fillStyle = '#272d33'; ctx.fill();
  ctx.strokeStyle = 'rgba(235,208,134,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
}
function pavilion(ctx, x, y, s) { // 彭城放鹤亭
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#6a5a4a'; ctx.fillRect(-48, -8, 96, 8);
  ctx.fillStyle = '#8e3b2e'; for (const px of [-34, -12, 12, 34]) ctx.fillRect(px - 3, -52, 6, 44);
  ctx.fillStyle = '#7a3226'; ctx.fillRect(-40, -22, 80, 4);
  roof(ctx, 0, -52, 70, 20); roof(ctx, 0, -72, 52, 22);
  ctx.fillStyle = '#e2b85c'; ctx.beginPath(); arc(ctx, 0, -98, 4, 0, TAU); ctx.fill();
  ctx.restore();
}
function crane(ctx, x, y, s) { // 丹顶鹤
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#f6f4ec'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, -10); ctx.quadraticCurveTo(-6, -2, 0, 0); ctx.quadraticCurveTo(6, -2, 16, -12); ctx.stroke();
  ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(18, 6); ctx.stroke();
  ctx.strokeStyle = '#2a2a28'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-14, 4); ctx.stroke();
  ctx.fillStyle = '#c8342a'; ctx.beginPath(); arc(ctx, 18, 6, 1.8, 0, TAU); ctx.fill();
  ctx.restore();
}
function panorama(ctx) { // 画心：十三城风物微缩长卷
  const rnd = mulberry32(61);
  ctx.fillStyle = lin(ctx, 0, 0, 0, PH, [[0, '#efe7d0'], [0.45, '#e6e0c8'], [1, '#d4dccb']]); ctx.fillRect(0, 0, PW, PH);
  gongbiMountain(ctx, ridge(71, -20, PW + 20, 150, 110, 40), { base: 232, seed: 31, top: '#1c4d6b', mid: '#3a7a5c', ochre: '#b8834a', foot: '#d9dcc8', gold: 0.9, pines: 16, cun: 0.8, scale: 0.5, mistBand: [192, 234], mistAlpha: 0.5 });
  // 浩荡青绿长江与运河水脉
  const river = (c) => {
    c.moveTo(-10, 250); c.bezierCurveTo(180, 232, 300, 286, 470, 262); c.bezierCurveTo(640, 238, 760, 300, 930, 272); c.bezierCurveTo(1040, 254, 1100, 262, 1140, 256);
    c.lineTo(1140, 330); c.bezierCurveTo(1100, 336, 1040, 330, 930, 346); c.bezierCurveTo(760, 372, 640, 312, 470, 336); c.bezierCurveTo(300, 360, 180, 306, -10, 324); c.closePath();
  };
  ctx.beginPath(); river(ctx); ctx.fillStyle = lin(ctx, 0, 240, 0, 372, [[0, '#3f8f8a'], [0.5, '#2f7a7c'], [1, '#235c66']]); ctx.fill();
  ctx.save(); ctx.clip();
  for (let i = 0; i < 110; i++) { const x = rnd() * PW, y = 248 + rnd() * 124; ctx.strokeStyle = 'rgba(255,255,255,0.42)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14 + rnd() * 26, y); ctx.stroke(); }
  ctx.restore();
  // ① 金陵明城墙与栖霞红枫
  ctx.fillStyle = '#5c6468'; ctx.fillRect(24, 196, 130, 34);
  for (let x = 24; x < 154; x += 13) ctx.fillRect(x, 190, 8, 8);
  ctx.fillStyle = '#2b3238'; ctx.fillRect(66, 176, 46, 18);
  ctx.beginPath(); ctx.moveTo(56, 178); ctx.quadraticCurveTo(89, 156, 122, 178); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1e2428'; ctx.beginPath(); arc(ctx, 89, 230, 11, Math.PI, 0); ctx.fill();
  for (let i = 0; i < 6; i++) foliage(ctx, 30 + i * 24, 176 - (i % 2) * 8, 20, 14, { count: 22, palette: ['#8a2c1c', '#b5432e', '#d9642e', '#f08a3c'], size: [3, 6], seed: 400 + i, alpha: 0.95, vein: 0.2 });
  // ② 姑苏烟雨小桥亭台
  ctx.fillStyle = '#e8e2d0'; ctx.beginPath(); ctx.moveTo(196, 300); ctx.quadraticCurveTo(250, 236, 304, 300); ctx.lineTo(304, 312); ctx.quadraticCurveTo(250, 262, 196, 312); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,60,56,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#5a4636'; ctx.fillRect(316, 262, 3, 30); ctx.fillRect(340, 262, 3, 30);
  roof(ctx, 330, 262, 22, 16);
  ctx.strokeStyle = 'rgba(90,110,120,0.26)'; ctx.lineWidth = 1;
  for (let i = 0; i < 46; i++) { const x = 180 + rnd() * 170, y = 60 + rnd() * 220; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 22); ctx.stroke(); }
  // ③ 太湖三山孤帆
  for (const [ix, iw, ih] of [[368, 60, 46], [416, 78, 64], [464, 52, 38]]) {
    ctx.beginPath(); ctx.moveTo(ix - iw / 2, 268); ctx.quadraticCurveTo(ix - iw * 0.2, 268 - ih * 1.2, ix, 268 - ih); ctx.quadraticCurveTo(ix + iw * 0.25, 268 - ih * 0.9, ix + iw / 2, 268); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, 268 - ih, 0, 268, [[0, '#1f5a68'], [0.6, '#3f8268'], [1, '#a8b48a']]); ctx.fill();
    ctx.strokeStyle = 'rgba(235,208,134,0.7)'; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.fillStyle = '#f4efe0'; ctx.beginPath(); ctx.moveTo(384, 306); ctx.lineTo(384, 266); ctx.quadraticCurveTo(400, 286, 400, 306); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2a1c'; ctx.fillRect(372, 306, 36, 6);
  // ④ 广陵五亭桥与白塔
  ctx.fillStyle = '#d9d2be'; ctx.fillRect(500, 268, 140, 12);
  ctx.fillStyle = 'rgba(47,54,60,0.5)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); arc(ctx, 514 + i * 29, 280, 9, Math.PI, 0); ctx.fill(); }
  for (let i = 0; i < 5; i++) {
    const px = 514 + i * 29;
    ctx.fillStyle = '#5a4636'; ctx.fillRect(px - 7, 250, 3, 18); ctx.fillRect(px + 4, 250, 3, 18);
    ctx.fillStyle = '#2f363c'; ctx.beginPath(); ctx.moveTo(px - 13, 252); ctx.quadraticCurveTo(px, 232, px + 13, 252); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b8862e'; ctx.beginPath(); arc(ctx, px, 240, 2, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#f2eee2'; ctx.beginPath(); ctx.moveTo(618, 268); ctx.lineTo(624, 214); ctx.lineTo(638, 214); ctx.lineTo(644, 268); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = '#d6d0be'; ctx.fillRect(620 - i * 0.6, 216 + i * 10, 22 + i * 1.2, 3); }
  ctx.fillStyle = '#f2eee2'; ctx.beginPath(); ctx.moveTo(624, 214); ctx.lineTo(631, 188); ctx.lineTo(638, 214); ctx.closePath(); ctx.fill();
  // ⑤ 兴化金黄千垛
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) {
    const x = 660 + i * 19 + (j % 2) * 8, y = 286 + j * 13;
    ctx.fillStyle = rnd() < 0.5 ? '#e8b93a' : '#f2cc52'; ctx.beginPath(); ctx.ellipse(x, y, 8, 4.5, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(96,130,80,0.6)'; ctx.lineWidth = 1; ctx.stroke();
  }
  // ⑥ 黄海红滩与振翅丹顶鹤
  ctx.fillStyle = lin(ctx, 800, 0, 956, 0, [[0, 'rgba(168,56,42,0)'], [0.3, 'rgba(168,56,42,0.86)'], [1, 'rgba(142,48,36,0.92)']]); ctx.fillRect(800, 300, 156, 44);
  crane(ctx, 850, 220, 1); crane(ctx, 902, 188, 0.8); crane(ctx, 822, 176, 0.7);
  // ⑦ 彭城玄赤汉山放鹤亭
  gongbiMountain(ctx, [[950, 300], [990, 262], [1030, 224], [1062, 206], [1094, 226], [1124, 262], [1150, 300]], { base: 300, seed: 47, top: '#7a2e26', mid: '#a8503a', ochre: '#c98a52', foot: '#e0c8a0', gold: 0.8, pines: 6, cun: 0.7, scale: 0.45 });
  pavilion(ctx, 1062, 206, 0.42);
  // 淡金箔光 + 青黛丝光
  for (let i = 0; i < 170; i++) { ctx.fillStyle = `rgba(236,208,134,${0.18 + rnd() * 0.5})`; ctx.fillRect(rnd() * PW, rnd() * PH, 1 + rnd() * 2.6, 1 + rnd() * 1.6); }
  ctx.strokeStyle = 'rgba(40,72,96,0.22)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 392); ctx.lineTo(PW, 392); ctx.stroke();
}
function scroll(ctx) {
  ctx.save(); ctx.transform(EX[0], EX[1], EY[0], EY[1], SO[0], SO[1]);
  ctx.fillStyle = 'rgba(6,2,4,0.5)'; ctx.fillRect(7, 11, LW + 4, LH + 4);
  // 南京云锦包首（深石青描金）
  ctx.fillStyle = lin(ctx, 0, 0, 160, 0, [[0, '#14294a'], [0.5, '#21426e'], [1, '#152a4c']]); ctx.fillRect(0, 0, 160, LH);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 160, LH); ctx.clip();
  ctx.strokeStyle = 'rgba(235,208,134,0.8)'; ctx.lineWidth = 1.2;
  for (let j = 0; j < 11; j++) for (let i = 0; i < 4; i++) { const x = 14 + i * 36, y = 16 + j * 38; ctx.beginPath(); ctx.moveTo(x, y + 16); ctx.lineTo(x, y); ctx.lineTo(x + 16, y); ctx.lineTo(x + 16, y + 12); ctx.lineTo(x + 5, y + 12); ctx.lineTo(x + 5, y + 6); ctx.lineTo(x + 11, y + 6); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(235,208,134,0.42)';
  for (let j = 0; j < 6; j++) { ctx.beginPath(); arc(ctx, 80, 40 + j * 70, 20, 0, TAU); ctx.stroke(); ctx.beginPath(); arc(ctx, 80, 40 + j * 70, 9, 0, TAU); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = '#d8caa4'; ctx.fillRect(160, 0, 16, LH);
  // 苏州龟背纹宋锦隔水
  ctx.fillStyle = '#c9b78a'; ctx.fillRect(176, 0, 116, LH); guibei(ctx, 176, 0, 116, LH);
  ctx.fillStyle = '#b08a3c'; ctx.fillRect(292, 0, 8, LH);
  // 画心
  ctx.fillStyle = '#d8caa4'; ctx.fillRect(300, 0, 1130, LH);
  ctx.save(); ctx.translate(PX0, PY0); ctx.beginPath(); ctx.rect(0, 0, PW, PH); ctx.clip(); panorama(ctx); ctx.restore();
  ctx.strokeStyle = 'rgba(90,66,36,0.6)'; ctx.lineWidth = 1.2; ctx.strokeRect(PX0, PY0, PW, PH);
  // 右端隔水 + 半卷 + 白玉轴头
  ctx.fillStyle = '#c9b78a'; ctx.fillRect(1430, 0, 44, LH); guibei(ctx, 1430, 0, 44, LH);
  ctx.fillStyle = lin(ctx, 1474, 0, 1500, 0, [[0, '#cdbf9c'], [0.45, '#f2e9d2'], [1, '#8f8262']]); ctx.fillRect(1474, -8, 26, LH + 16);
  ctx.strokeStyle = 'rgba(90,66,36,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(1474, -8, 26, LH + 16);
  for (const yy of [-8, LH + 8]) {
    ctx.fillStyle = lin(ctx, 1478, 0, 1496, 0, [[0, '#cfdccf'], [0.5, '#f6fbf4'], [1, '#9fb8a6']]);
    ctx.beginPath(); ctx.roundRect(1478, yy - 14, 18, 14, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(40,70,56,0.6)'; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.restore();
}
function jadeWeight(ctx, x, y) { // 青玉镇纸
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.02);
  ctx.fillStyle = 'rgba(8,2,4,0.5)'; ctx.fillRect(-138, 8, 286, 16);
  ctx.fillStyle = lin(ctx, 0, -14, 0, 12, [[0, '#e8f4ea'], [0.4, '#b6d8c2'], [1, '#6f9c86']]); ctx.fillRect(-140, -14, 280, 26);
  ctx.strokeStyle = 'rgba(24,52,40,0.75)'; ctx.lineWidth = 1.1; ctx.strokeRect(-140, -14, 280, 26);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-136, -11); ctx.lineTo(136, -11); ctx.stroke();
  ctx.strokeStyle = 'rgba(40,84,66,0.5)'; ctx.lineWidth = 1;
  for (let i = -5; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(i * 24 - 8, 4); ctx.quadraticCurveTo(i * 24, -6, i * 24 + 8, 4); ctx.stroke(); }
  ctx.restore();
}
function brush(ctx, x, y, s, rot) { // 装裱棕刷
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(8,2,4,0.45)'; ctx.fillRect(-70, 6, 148, 50);
  ctx.fillStyle = '#6a4a2a'; ctx.fillRect(-70, 8, 140, 38);
  const rnd = mulberry32(Math.round(x));
  for (let i = 0; i < 200; i++) { const x0 = -70 + rnd() * 140, y0 = 8 + rnd() * 24; ctx.strokeStyle = rnd() < 0.5 ? 'rgba(30,16,8,0.55)' : 'rgba(206,164,106,0.36)'; ctx.lineWidth = 0.8 + rnd(); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (rnd() - 0.5) * 4, y0 + 10 + rnd() * 10); ctx.stroke(); }
  ctx.fillStyle = lin(ctx, 0, -12, 0, 12, [[0, '#a8744a'], [0.5, '#74492a'], [1, '#442814']]); ctx.fillRect(-74, -10, 148, 22);
  ctx.strokeStyle = 'rgba(20,10,4,0.7)'; ctx.lineWidth = 1.1; ctx.strokeRect(-74, -10, 148, 22);
  ctx.restore();
}
function box(ctx, x, y) { // 樟木画匣 + 干桂花信封
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(8,2,4,0.5)'; ctx.fillRect(-150, 66, 318, 26);
  ctx.fillStyle = lin(ctx, 0, -70, 0, 78, [[0, '#c79a5e'], [0.45, '#a87a44'], [1, '#6e4a24']]); ctx.fillRect(-156, -70, 312, 148);
  ctx.strokeStyle = 'rgba(40,22,8,0.75)'; ctx.lineWidth = 1.4; ctx.strokeRect(-156, -70, 312, 148);
  const rnd = mulberry32(13);
  for (let i = 0; i < 26; i++) { const yy = -68 + rnd() * 144; ctx.strokeStyle = `rgba(60,34,14,${0.12 + rnd() * 0.2})`; ctx.lineWidth = 0.8 + rnd(); ctx.beginPath(); ctx.moveTo(-154, yy); ctx.bezierCurveTo(-60, yy + (rnd() - 0.5) * 8, 40, yy + (rnd() - 0.5) * 8, 154, yy + (rnd() - 0.5) * 6); ctx.stroke(); }
  ctx.fillStyle = 'rgba(40,22,8,0.5)'; ctx.fillRect(-156, -30, 312, 2);
  ctx.fillStyle = '#c9a24a'; ctx.fillRect(-14, -36, 28, 14); ctx.strokeStyle = 'rgba(60,40,10,0.8)'; ctx.lineWidth = 1; ctx.strokeRect(-14, -36, 28, 14);
  ctx.save(); ctx.translate(20, -14); ctx.rotate(-0.14);
  ctx.fillStyle = 'rgba(8,2,4,0.35)'; ctx.fillRect(-70, -40, 150, 96);
  ctx.fillStyle = lin(ctx, -70, -44, 70, 44, [[0, '#f3ead2'], [1, '#d9cba6']]); ctx.fillRect(-74, -46, 148, 92);
  ctx.strokeStyle = 'rgba(120,96,60,0.6)'; ctx.lineWidth = 1.1; ctx.strokeRect(-74, -46, 148, 92);
  ctx.beginPath(); ctx.moveTo(-74, -46); ctx.lineTo(0, 6); ctx.lineTo(74, -46); ctx.stroke();
  for (let i = 0; i < 48; i++) { ctx.fillStyle = rnd() < 0.6 ? '#d9a13a' : '#b87a26'; ctx.beginPath(); arc(ctx, -56 + rnd() * 112, 8 + rnd() * 30, 1.6 + rnd() * 1.6, 0, TAU); ctx.fill(); }
  ctx.restore();
  ctx.restore();
}
function tea(ctx, x, y) { // 一杯清茶
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(8,2,4,0.5)'; ctx.beginPath(); ctx.ellipse(8, 12, 86, 18, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, -80, 0, 80, 0, [[0, '#d8dad2'], [0.36, '#ffffff'], [0.75, '#cfd2ca'], [1, '#a2a8a2']]);
  ctx.beginPath(); ctx.moveTo(-74, -34); ctx.bezierCurveTo(-70, 26, -36, 40, 0, 40); ctx.bezierCurveTo(36, 40, 70, 26, 74, -34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,78,78,0.7)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -34, 74, 16, 0, 0, TAU); ctx.fillStyle = '#f6f7f2'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -32, 64, 12, 0, 0, TAU); ctx.fillStyle = lin(ctx, -60, -40, 60, -24, [[0, '#c9a24a'], [0.5, '#e6c874'], [1, '#a8802e']]); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(-20, -35, 34, 6, 0, 3.4, 4.7); ctx.stroke();
  ctx.restore();
  softBlob(ctx, x - 6, y - 112, 34, 80, '#ffffff', 0.2, 0.3);
  softBlob(ctx, x + 16, y - 172, 26, 70, '#ffffff', 0.14, -0.2);
}
function pen(ctx, x, y, rot) { // 毛笔
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(8,2,4,0.45)'; ctx.fillRect(-190, 6, 360, 8);
  ctx.fillStyle = lin(ctx, 0, -6, 0, 6, [[0, '#8a5a2e'], [0.4, '#5e3a1c'], [1, '#2e1a0a']]); ctx.fillRect(-160, -6, 290, 12);
  ctx.fillStyle = '#ebd086'; ctx.fillRect(-90, -6, 6, 12); ctx.fillRect(92, -6, 10, 12);
  ctx.fillStyle = '#e9e2cf'; ctx.fillRect(126, -7, 14, 14);
  ctx.beginPath(); ctx.moveTo(140, -7); ctx.quadraticCurveTo(172, -5, 192, 0); ctx.quadraticCurveTo(172, 5, 140, 7); ctx.closePath();
  ctx.fillStyle = lin(ctx, 140, 0, 194, 0, [[0, '#f2ecdc'], [0.55, '#b9b0a0'], [1, '#1e1b18']]); ctx.fill();
  ctx.restore();
}

export default {
  async draw(ctx) {
    desk(ctx);
    pen(ctx, 520, 236, -0.05); pen(ctx, 560, 276, 0.04);
    scroll(ctx);
    jadeWeight(ctx, 700, 814);
    brush(ctx, 1010, 836, 0.9, -0.08); brush(ctx, 1124, 884, 0.9, 0.12);
    box(ctx, 330, 884);
    tea(ctx, 1560, 868);
    grainOverlay(ctx, W, H, { seed: 29, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.74, strength: 0.46, color: '#100609' });
  }
};
