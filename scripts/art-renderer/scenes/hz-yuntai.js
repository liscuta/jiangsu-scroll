// 江左补卷录 · 海州楚风 —— 连云港云台山 · 花果山海奇观（空镜见人：无人物、无文字、无印章）
import { mulberry32 } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, cloudBand, gongbiMountain, ribbon, resample } from '../lib/gongbi.js';

const W = 1920, H = 1080, HZ = 690, TAU = 6.2832;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };

// 主峰玉女峰意象：多折锐脊
const RIDGE = [[480, 705], [520, 650], [556, 600], [590, 520], [620, 486], [650, 420], [684, 440], [712, 372], [744, 396], [776, 330], [808, 356], [840, 300], [872, 330], [904, 282], [936, 316], [968, 262], [1000, 292], [1030, 246], [1058, 272], [1088, 236], [1118, 258], [1148, 228], [1176, 262], [1206, 240], [1240, 300], [1272, 278], [1310, 340], [1344, 318], [1384, 372], [1424, 352], [1468, 410], [1512, 392], [1560, 446], [1610, 430], [1664, 486], [1720, 520], [1780, 556], [1850, 600], [1920, 640]];
const FAR = [[-20, 700], [60, 668], [130, 640], [200, 652], [270, 622], [340, 646], [410, 630], [470, 664], [540, 690], [620, 702]];
const SHOULDER = [[-20, 770], [50, 742], [120, 706], [190, 716], [260, 672], [330, 644], [400, 656], [462, 622], [520, 646], [580, 700], [640, 790], [700, 890], [750, 990], [790, 1080]];
const CLIFF = [[1150, 1080], [1200, 1000], [1250, 940], [1300, 890], [1360, 862], [1420, 818], [1470, 806], [1530, 770], [1590, 776], [1650, 738], [1710, 716], [1780, 704], [1860, 684], [1940, 672]];

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, HZ + 40, [[0, '#1d4660'], [0.28, '#3b7288'], [0.55, '#8cb6b4'], [0.78, '#e6dcb6'], [1, '#f7e5b2']]);
  ctx.fillRect(0, 0, W, HZ + 40);
  softBlob(ctx, 380, 560, 780, 300, '#ffe7a8', 0.6, 0, 'screen');
  softBlob(ctx, 300, 610, 320, 110, '#fff6d8', 0.55, 0, 'screen');
  cloudBand(ctx, 420, 300, 700, 80, { color: '#fbf3df', alpha: 0.5, lineAlpha: 0.3, seed: 3, line: '#e9c98a' });
  cloudBand(ctx, 1520, 190, 620, 70, { color: '#f7f1e0', alpha: 0.45, lineAlpha: 0.26, seed: 6 });
  cloudBand(ctx, 900, 110, 520, 50, { color: '#eef2ea', alpha: 0.35, lineAlpha: 0.2, seed: 8 });
}
function sea(ctx) {
  ctx.fillStyle = lin(ctx, 0, HZ, 0, 1080, [[0, '#ece6c8'], [0.08, '#c4d4c6'], [0.22, '#8fb3ae'], [0.45, '#4f7f85'], [0.72, '#2b5560'], [1, '#163238']]);
  ctx.fillRect(0, HZ, W, 1080 - HZ);
  const rnd = mulberry32(9);
  for (let i = 0; i < 340; i++) {
    const t = Math.pow(rnd(), 1.4), y = HZ + 3 + t * (1080 - HZ - 6), L = 24 + t * 240 + rnd() * 70, x = rnd() * W - 60;
    const sun = Math.max(0, 1 - Math.abs(x + L / 2 - 380) / 560);
    ctx.strokeStyle = rnd() < 0.5 + sun * 0.3 ? `rgba(250,250,236,${0.1 + rnd() * 0.2 + sun * 0.3})` : `rgba(22,58,66,${0.1 + rnd() * 0.16})`;
    ctx.lineWidth = 0.6 + t * 1.8;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke();
  }
  for (let i = 0; i < 170; i++) { // 银青波光
    const t = Math.pow(rnd(), 1.2), y = HZ + 6 + t * 380, x = 380 + (rnd() - 0.5) * 980, L = 10 + t * 62;
    softBlob(ctx, x, y, Math.max(2, L), Math.max(1, 1.2 + t * 3), '#f4fbf4', 0.32 + rnd() * 0.3, 0, 'screen');
  }
}
function reflect(ctx) { // 山影倒映（翻转多边形，非 getImageData）
  ctx.save();
  poly(ctx, RIDGE.map(p => [p[0], Math.max(HZ, HZ + (HZ - p[1]) * 0.5)]));
  ctx.fillStyle = lin(ctx, 0, HZ, 0, HZ + 240, [[0, 'rgba(28,64,76,0.32)'], [1, 'rgba(28,64,76,0)']]);
  ctx.fill(); ctx.clip();
  const rnd = mulberry32(71);
  for (let i = 0; i < 170; i++) { // 倒影区内补波纹，柔化倒影边
    const t = Math.pow(rnd(), 1.3), y = HZ + 4 + t * 232, x = 470 + rnd() * 1460, L = 30 + t * 200 + rnd() * 60;
    ctx.strokeStyle = rnd() < 0.55 ? `rgba(250,250,236,${0.12 + rnd() * 0.2})` : `rgba(22,58,66,${0.1 + rnd() * 0.14})`;
    ctx.lineWidth = 0.7 + t * 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke();
  }
  ctx.restore();
}
function roof(ctx, cx, y, w, h) { // 歇山飞檐
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 - 12, y - 2);
  ctx.quadraticCurveTo(cx - w / 2 + 4, y + 2, cx - w / 2 + 20, y - h * 0.45);
  ctx.lineTo(cx - w * 0.28, y - h); ctx.lineTo(cx + w * 0.28, y - h);
  ctx.lineTo(cx + w / 2 - 20, y - h * 0.45);
  ctx.quadraticCurveTo(cx + w / 2 - 4, y + 2, cx + w / 2 + 12, y - 2);
  ctx.lineTo(cx + w / 2 - 6, y + 5); ctx.lineTo(cx - w / 2 + 6, y + 5); ctx.closePath();
  ctx.fillStyle = lin(ctx, cx - w / 2, 0, cx + w / 2, 0, [[0, '#c2ab7c'], [0.25, '#5f6a70'], [0.7, '#39434a'], [1, '#232a30']]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(16,20,24,0.7)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = 'rgba(16,20,24,0.35)'; ctx.lineWidth = 0.9;
  for (let i = 1; i < 12; i++) { const t = i / 12, x0 = cx - w * 0.28 + w * 0.56 * t, x1 = cx - w / 2 + 14 + (w - 28) * t; ctx.beginPath(); ctx.moveTo(x0, y - h); ctx.lineTo(x1, y + 4); ctx.stroke(); }
  ctx.strokeStyle = '#20262b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - w * 0.3, y - h); ctx.lineTo(cx + w * 0.3, y - h); ctx.stroke();
}
function temple(ctx, x, y, s) { // 山腰古寺飞檐
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#77725f'; ctx.fillRect(-72, -6, 144, 9);
  ctx.fillStyle = lin(ctx, -56, 0, 56, 0, [[0, '#a65038'], [0.5, '#7d3a2a'], [1, '#4a2219']]);
  ctx.fillRect(-52, -46, 104, 40);
  ctx.strokeStyle = 'rgba(30,16,12,0.7)'; ctx.lineWidth = 1.2;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 14, -46); ctx.lineTo(i * 14, -6); ctx.stroke(); }
  roof(ctx, 0, -46, 128, 30);
  ctx.fillStyle = '#7d3a2a'; ctx.fillRect(-34, -86, 68, 22);
  ctx.strokeStyle = 'rgba(30,16,12,0.6)'; ctx.lineWidth = 1;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 13, -86); ctx.lineTo(i * 13, -64); ctx.stroke(); }
  roof(ctx, 0, -86, 96, 26);
  ctx.restore();
}
function pagoda(ctx, x, y, s) { // 九层八角阿育王塔剪影（x,y = 塔基中心）
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = lin(ctx, -40, 0, 40, 0, [[0, '#7a7a70'], [1, '#3a4046']]);
  ctx.fillRect(-38, -8, 76, 10);
  ctx.fillStyle = 'rgba(20,24,28,0.5)'; ctx.fillRect(-38, -1, 76, 3);
  let ty = -8;
  for (let i = 0; i < 9; i++) {
    const hw = 30 * (1 - i * 0.068), bh = 13;
    ctx.fillStyle = lin(ctx, -hw, 0, hw, 0, [[0, '#cfae7c'], [0.22, '#857f70'], [0.6, '#4b5560'], [1, '#2b343c']]);
    ctx.fillRect(-hw, ty - bh, hw * 2, bh);
    ctx.fillStyle = 'rgba(18,20,24,0.75)';
    ctx.beginPath(); ctx.moveTo(-3, ty); ctx.lineTo(-3, ty - bh * 0.55); ctx.arc(0, ty - bh * 0.55, 3, Math.PI, 0); ctx.lineTo(3, ty); ctx.closePath(); ctx.fill();
    ty -= bh;
    const ew = hw + 11;
    ctx.beginPath();
    ctx.moveTo(-ew - 3, ty - 4); ctx.quadraticCurveTo(-ew + 2, ty - 1, -hw - 1, ty + 2.5);
    ctx.lineTo(hw + 1, ty + 2.5); ctx.quadraticCurveTo(ew - 2, ty - 1, ew + 3, ty - 4);
    ctx.lineTo(hw - 1, ty - 6.5); ctx.lineTo(-hw + 1, ty - 6.5); ctx.closePath();
    ctx.fillStyle = lin(ctx, -ew, 0, ew, 0, [[0, '#e6c486'], [0.3, '#6e6a60'], [1, '#252c33']]); ctx.fill();
    ctx.strokeStyle = 'rgba(18,20,24,0.6)'; ctx.lineWidth = 0.8; ctx.stroke();
    ty -= 6.5;
  }
  ctx.strokeStyle = '#2b343c'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, ty); ctx.lineTo(0, ty - 34); ctx.stroke();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#c9a25a' : '#39424a'; ctx.beginPath(); ctx.ellipse(0, ty - 5 - i * 5, Math.max(0.6, 5.5 - i * 0.7), 1.8, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#d8b56a'; ctx.beginPath(); ctx.arc(0, ty - 35, 3.2, 0, TAU); ctx.fill();
  ctx.restore();
}
function cloudSea(ctx) { // 翻涌云海
  mist(ctx, W, [636, 722], { color: '#fbf6e6', alpha: 0.78, count: 28, seed: 14, rxMin: 180, rxMax: 520, ryMin: 18, ryMax: 46 });
  mist(ctx, W, [440, 560], { color: '#f7f2e2', alpha: 0.5, count: 18, seed: 15, rxMin: 160, rxMax: 420, ryMin: 14, ryMax: 32 });
  cloudBand(ctx, 700, 606, 720, 72, { color: '#fffaf0', alpha: 0.6, line: '#e3c27e', lineAlpha: 0.42, seed: 21 });
  cloudBand(ctx, 1430, 566, 640, 62, { color: '#fffaf0', alpha: 0.55, line: '#e3c27e', lineAlpha: 0.36, seed: 22 });
  cloudBand(ctx, 1080, 706, 940, 60, { color: '#fffaf0', alpha: 0.5, line: '#e3c27e', lineAlpha: 0.3, seed: 23 });
  cloudBand(ctx, 520, 500, 520, 52, { color: '#fffaf0', alpha: 0.45, line: '#e3c27e', lineAlpha: 0.3, seed: 24 });
}
function stair(ctx, pts, w0, w1, seed) { // 古青石登山石阶
  const P = resample(pts, 9), rnd = mulberry32(seed);
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i], b = P[i + 1], t = i / (P.length - 1);
    let dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
    const hw = (w0 + (w1 - w0) * t) / 2, nx = -dy, ny = dx;
    poly(ctx, [[a[0] + nx * hw, a[1] + ny * hw], [b[0] + nx * hw, b[1] + ny * hw], [b[0] - nx * hw, b[1] - ny * hw], [a[0] - nx * hw, a[1] - ny * hw]]);
    const sh = rnd();
    ctx.fillStyle = sh < 0.4 ? '#7f8882' : sh < 0.75 ? '#6a736e' : '#8d948a'; ctx.fill();
    ctx.strokeStyle = 'rgba(18,24,24,0.6)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = 'rgba(228,234,220,0.5)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(a[0] + nx * hw, a[1] + ny * hw); ctx.lineTo(a[0] - nx * hw, a[1] - ny * hw); ctx.stroke();
  }
}
function needles(ctx, x, y, r, ang, seed) { // 松针扇簇
  const rnd = mulberry32(seed);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  softBlob(ctx, 0, -r * 0.4, r * 0.95, r * 0.62, '#1f4633', 0.34, 0);
  for (let i = 0; i < 36; i++) {
    const a = -Math.PI / 2 + (i / 35 - 0.5) * 2.6 + (rnd() - 0.5) * 0.08, L = r * (0.8 + rnd() * 0.3);
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(96,138,98,0.88)' : 'rgba(26,56,40,0.9)';
    ctx.lineWidth = 1.1 + rnd() * 0.6;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * L, Math.sin(a) * L); ctx.stroke();
  }
  ctx.restore();
}
function pine(ctx) { // 绝壁迎客松
  ribbon(ctx, [[1730, 812], [1690, 748], [1652, 694], [1600, 664], [1540, 652], [1480, 632], [1420, 598], [1370, 572]], 48, 14, { color: '#4f3a2c', seed: 3, outline: 1.4, outlineColor: '#1c140e' });
  const rnd = mulberry32(19);
  for (let i = 0; i < 60; i++) { // 树皮鳞皴
    const t = rnd(), x = 1730 - t * 360 + (rnd() - 0.5) * 16, y = 812 - t * 240 + (rnd() - 0.5) * 16;
    ctx.strokeStyle = `rgba(24,16,10,${0.3 + rnd() * 0.35})`; ctx.lineWidth = 1 + rnd() * 1.4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8 - rnd() * 10, y - 5 - rnd() * 8); ctx.stroke();
  }
  const branches = [
    [[1600, 664], [1560, 612], [1500, 592], [1440, 602], [1392, 582]],
    [[1480, 632], [1430, 662], [1372, 672], [1312, 652]],
    [[1540, 652], [1560, 592], [1600, 542], [1650, 512]],
    [[1370, 572], [1322, 542], [1272, 532], [1232, 522]],
    [[1690, 748], [1736, 704], [1786, 692]],
    [[1652, 694], [1700, 640], [1750, 610]],
  ];
  branches.forEach((b, i) => ribbon(ctx, b, 13, 4, { color: '#45332a', seed: 20 + i, outline: 0.8, outlineColor: '#1c140e' }));
  const fans = [[1440, 602, 0], [1392, 582, -0.2], [1312, 652, -0.5], [1372, 672, -0.7], [1500, 592, 0.1], [1650, 512, 0.4], [1600, 542, 0.2], [1272, 532, -0.3], [1232, 522, -0.4], [1786, 692, 0.6], [1560, 612, 0.1], [1340, 548, -0.3], [1750, 610, 0.5], [1430, 662, -0.6]];
  fans.forEach((f, i) => {
    needles(ctx, f[0], f[1], 54, f[2], 60 + i);
    needles(ctx, f[0] - 26, f[1] + 8, 40, f[2] - 0.3, 90 + i);
    needles(ctx, f[0] + 24, f[1] + 6, 42, f[2] + 0.3, 120 + i);
  });
}
export default {
  async draw(ctx) {
    sky(ctx);
    gongbiMountain(ctx, FAR, { base: 706, seed: 3, top: '#5c8c99', mid: '#86aba6', ochre: '#cbc4a2', foot: '#eae4ca', alpha: 0.62, gold: 0.2, line: 0.3, cun: 0.4, moss: 0, scale: 0.7, warm: 0.3 });
    sea(ctx); reflect(ctx);
    gongbiMountain(ctx, RIDGE, { base: 726, seed: 11, top: '#17456b', mid: '#2f7a5c', ochre: '#b8834a', foot: '#e6dcc4', alpha: 0.97, gold: 0.82, line: 0.85, cun: 1.1, pines: 26, moss: 0.8, scale: 1.1, warm: 0.6 });
    temple(ctx, 838, 432, 0.86);
    pagoda(ctx, 1148, 232, 0.8);
    cloudSea(ctx);
    gongbiMountain(ctx, SHOULDER, { base: 1080, seed: 23, top: '#1d4a52', mid: '#356a4c', ochre: '#8a6a3c', foot: '#243a36', alpha: 0.98, gold: 0.3, line: 0.8, cun: 1, pines: 14, moss: 0.9, scale: 1.2, warm: 0.8 });
    stair(ctx, [[96, 1046], [210, 964], [336, 904], [256, 834], [156, 792], [262, 732], [382, 692], [444, 652]], 66, 26, 5);
    gongbiMountain(ctx, CLIFF, { base: 1080, seed: 31, top: '#173c46', mid: '#2c5c44', ochre: '#7d5f36', foot: '#1c2e2c', alpha: 0.99, gold: 0.28, line: 0.8, cun: 1.1, pines: 8, moss: 0.9, scale: 1.25, warm: 0.7 });
    pine(ctx);
    mist(ctx, W, [700, 780], { color: '#eef2e6', alpha: 0.22, count: 10, seed: 51, rxMin: 200, rxMax: 460, ryMin: 10, ryMax: 24 });
    grainOverlay(ctx, W, H, { seed: 23, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.68, strength: 0.5, color: '#0e2026' });
  },
};
