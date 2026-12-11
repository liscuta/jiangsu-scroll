// 江左补卷录 · 姑苏双艺案头 —— 苏州宋锦与桃花坞梨木雕版（空镜见人：无人物、无文字、无印章）
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, rgba } from '../lib/paper.js';
import { softBlob, inkLine, leaf, mottlePattern } from '../lib/gongbi.js';

const W = 1920, H = 1080, TY = 424;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const quad = (ctx, a, b, c, d, fill) => { poly(ctx, [a, b, c, d]); ctx.fillStyle = fill; ctx.fill(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };
const line = (ctx, a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
const oct = (c, cx, cy, r) => { c.beginPath(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); };

// ---------- 素雅白墙 ----------
function wall(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, TY, [[0, '#f2ecdd'], [0.55, '#ece4d2'], [1, '#d9ceb7']]);
  ctx.fillRect(0, 0, W, TY + 4);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.2;
  ctx.fillStyle = mottlePattern(ctx, 3, 1.3, 128, 130); ctx.fillRect(0, 0, W, TY); ctx.restore();
  softBlob(ctx, 1520, 230, 640, 340, '#e2f0ef', 0.3, 0, 'screen');
  ctx.fillStyle = lin(ctx, 0, TY - 30, 0, TY, [[0, 'rgba(58,38,22,0)'], [1, 'rgba(58,38,22,0.24)']]);
  ctx.fillRect(0, TY - 30, W, 30);
}

// ---------- 雕花苏式木格花窗（窗外细雨粉墙黛瓦） ----------
function latticeWindow(ctx) {
  const x0 = 1236, y0 = 28, x1 = 1852, y1 = 400, fw = 18;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#cfe2e1'], [0.5, '#bcd3d3'], [1, '#a6c2c2']]);
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  softBlob(ctx, 1620, 150, 220, 120, '#8fb4a4', 0.5, 0, 'source-over');
  // 远屋黛瓦
  const roof = (xa, ya, xb, yb, h) => {
    poly(ctx, [[xa, ya], [xb, yb], [xb, yb + h], [xa, ya + h]]); ctx.fillStyle = '#4d5f68'; ctx.fill();
    ctx.save(); ctx.strokeStyle = 'rgba(24,34,40,0.5)'; ctx.lineWidth = 1.4; ctx.beginPath();
    for (let x = xa; x <= xb; x += 9) { const t = (x - xa) / (xb - xa); ctx.moveTo(x, ya + (yb - ya) * t); ctx.lineTo(x, ya + (yb - ya) * t + h); }
    ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#33444d'; ctx.fillRect(xa, ya - 5, xb - xa, 6);
  };
  roof(1400, 196, 1852, 168, 46);
  // 粉墙
  ctx.fillStyle = lin(ctx, 0, 230, 0, 400, [[0, '#f4f1e8'], [1, '#dcdcd2']]); ctx.fillRect(1236, 240, 620, 170);
  ctx.fillStyle = 'rgba(120,140,140,0.25)'; ctx.fillRect(1236, 240, 620, 10);
  roof(1236, 228, 1560, 214, 26);
  ctx.fillStyle = '#39484f'; ctx.fillRect(1556, 240, 300, 8);
  roof(1556, 226, 1852, 214, 22);
  // 墙面水渍与雨痕
  const rnd = mulberry32(17);
  ctx.strokeStyle = 'rgba(90,110,112,0.22)'; ctx.lineWidth = 1;
  for (let i = 0; i < 60; i++) { const x = 1240 + rnd() * 600, y = 246 + rnd() * 40; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 20 + rnd() * 70); ctx.stroke(); }
  // 细雨
  ctx.strokeStyle = 'rgba(245,250,250,0.55)'; ctx.lineWidth = 1;
  for (let i = 0; i < 150; i++) { const x = 1236 + rnd() * 640, y = 28 + rnd() * 380, L = 16 + rnd() * 30; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - L * 0.2, y + L); ctx.stroke(); }
  ctx.restore();
  // 木格
  const ix0 = x0 + fw, iy0 = y0 + fw, ix1 = x1 - fw, iy1 = y1 - fw, nx = 4, ny = 3;
  const cw = (ix1 - ix0) / nx, ch = (iy1 - iy0) / ny;
  const bars = (c) => {
    c.beginPath();
    for (let i = 1; i < nx; i++) { const x = ix0 + cw * i; c.moveTo(x, iy0); c.lineTo(x, iy1); }
    for (let j = 1; j < ny; j++) { const y = iy0 + ch * j; c.moveTo(ix0, y); c.lineTo(ix1, y); }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const cx = ix0 + cw * (i + 0.5), cy = iy0 + ch * (j + 0.5);
      c.rect(cx - cw * 0.27, cy - ch * 0.27, cw * 0.54, ch * 0.54);
      c.moveTo(cx, cy - ch * 0.27); c.lineTo(cx, iy0 + ch * j); c.moveTo(cx, cy + ch * 0.27); c.lineTo(cx, iy0 + ch * (j + 1));
      c.moveTo(cx - cw * 0.27, cy); c.lineTo(ix0 + cw * i, cy); c.moveTo(cx + cw * 0.27, cy); c.lineTo(ix0 + cw * (i + 1), cy);
    }
  };
  ctx.save(); ctx.translate(2, 2.4); ctx.strokeStyle = 'rgba(20,10,6,0.5)'; ctx.lineWidth = 6; bars(ctx); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#4c2619'; ctx.lineWidth = 6; bars(ctx); ctx.stroke();
  ctx.save(); ctx.translate(-1.4, -1.4); ctx.strokeStyle = 'rgba(196,124,78,0.55)'; ctx.lineWidth = 1.4; bars(ctx); ctx.stroke(); ctx.restore();
  // 窗框
  ctx.fillStyle = lin(ctx, x0, y0, x1, y1, [[0, '#5e2e1e'], [0.5, '#4a2317'], [1, '#3b1a11']]);
  ctx.fillRect(x0, y0, x1 - x0, fw); ctx.fillRect(x0, y1 - fw, x1 - x0, fw); ctx.fillRect(x0, y0, fw, y1 - y0); ctx.fillRect(x1 - fw, y0, fw, y1 - y0);
  ctx.strokeStyle = 'rgba(214,146,96,0.6)'; ctx.lineWidth = 1.4; ctx.strokeRect(x0 + 1, y0 + 1, x1 - x0 - 2, y1 - y0 - 2);
  ctx.strokeStyle = 'rgba(18,8,5,0.7)'; ctx.lineWidth = 1.6; ctx.strokeRect(ix0, iy0, ix1 - ix0, iy1 - iy0);
  // 窗台
  ctx.fillStyle = lin(ctx, 0, y1, 0, y1 + 16, [[0, '#6b3624'], [1, '#3d1b12']]); ctx.fillRect(x0 - 14, y1, x1 - x0 + 28, 14);
  ctx.fillStyle = 'rgba(226,168,120,0.5)'; ctx.fillRect(x0 - 14, y1, x1 - x0 + 28, 2);
}

// ---------- 墙上裱好的宋锦卷轴 ----------
function scroll(ctx, x, w, y0, y1, tone) {
  const g = tone === 'qing' ? ['#9fbcb6', '#7fa39c', '#e6efe9'] : ['#d2b071', '#b08a48', '#f6ecd2'];
  ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, 0, w, TY - 4); ctx.clip();
  ctx.fillStyle = 'rgba(40,26,14,0.16)'; ctx.fillRect(x - w / 2 + 5, y0 + 5, w, y1 - y0);
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, g[0]], [0.5, g[1]], [1, g[0]]]);
  ctx.fillRect(x - w / 2, y0, w, y1 - y0);
  // 龟背纹
  ctx.strokeStyle = g[2]; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.85;
  const p = 26, a = 10, r = a / Math.cos(Math.PI / 8);
  for (let i = -1; i * p < w + p; i++) for (let j = 0; j * p < y1 - y0 + p; j++) {
    const cx = x - w / 2 + p * (i + 0.5) + ((j % 2) ? p / 2 : 0), cy = y0 + p * (j + 0.5);
    oct(ctx, cx, cy, r); ctx.stroke();
    ctx.fillStyle = tone === 'qing' ? '#c25a3c' : '#2d5a7a'; ctx.beginPath(); ctx.arc(cx, cy, 3.4, 0, 6.2832); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(60,40,20,0.5)'; ctx.lineWidth = 1.2; ctx.strokeRect(x - w / 2 + 7, y0 + 7, w - 14, y1 - y0 - 14);
  // 天杆地杆
  ctx.fillStyle = lin(ctx, 0, y0 - 8, 0, y0 + 6, [[0, '#7a4526'], [1, '#3d1d10']]); ctx.fillRect(x - w / 2 - 10, y0 - 8, w + 20, 14);
  ctx.fillStyle = lin(ctx, 0, y1 - 8, 0, y1 + 8, [[0, '#7a4526'], [1, '#33170d']]); ctx.fillRect(x - w / 2 - 12, y1 - 8, w + 24, 16);
  ctx.fillStyle = '#c9a25a'; ctx.fillRect(x - w / 2 - 18, y1 - 5, 8, 10); ctx.fillRect(x + w / 2 + 10, y1 - 5, 8, 10);
  ctx.restore();
  // 挂绳
  ctx.strokeStyle = 'rgba(70,46,26,0.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x - w / 2 + 8, y0 - 8); ctx.lineTo(x, y0 - 26); ctx.lineTo(x + w / 2 - 8, y0 - 8); ctx.stroke();
  ctx.fillStyle = '#8a6a3a'; ctx.beginPath(); ctx.arc(x, y0 - 26, 3, 0, 6.2832); ctx.fill();
}

// ---------- 木制画刷架 ----------
function brushRack(ctx, x0, x1, y) {
  ctx.strokeStyle = 'rgba(70,46,26,0.6)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(x0 + 20, y - 6); ctx.lineTo(x0 + 20, y - 30); ctx.moveTo(x1 - 20, y - 6); ctx.lineTo(x1 - 20, y - 30); ctx.stroke();
  ctx.fillStyle = lin(ctx, 0, y - 8, 0, y + 8, [[0, '#7d4728'], [0.5, '#5a2c19'], [1, '#3a1a0f']]);
  ctx.fillRect(x0, y - 8, x1 - x0, 16);
  ctx.fillStyle = 'rgba(226,168,120,0.45)'; ctx.fillRect(x0, y - 8, x1 - x0, 2);
  const rnd = mulberry32(23), n = 5;
  for (let i = 0; i < n; i++) {
    const x = x0 + 34 + i * (x1 - x0 - 68) / (n - 1), L = 150 + rnd() * 90, bw = 8 + rnd() * 5;
    ctx.fillStyle = '#c9a25a'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 6.2832); ctx.fill();
    ctx.fillStyle = lin(ctx, x - bw / 2, 0, x + bw / 2, 0, [[0, '#c8a468'], [0.5, '#a8824a'], [1, '#7a5a30']]);
    ctx.fillRect(x - bw / 2, y + 6, bw, L);
    ctx.fillStyle = 'rgba(60,40,20,0.35)'; for (let k = 1; k < 4; k++) ctx.fillRect(x - bw / 2, y + 6 + L * k / 4, bw, 1.4);
    ctx.fillStyle = '#3d2a1a'; ctx.fillRect(x - bw / 2 - 1, y + 6 + L, bw + 2, 14);
    ctx.fillStyle = lin(ctx, x - bw / 2, 0, x + bw / 2, 0, [[0, '#efe8d6'], [0.6, '#d6ccb4'], [1, '#a89c84']]);
    ctx.beginPath(); ctx.moveTo(x - bw / 2, y + 20 + L); ctx.lineTo(x + bw / 2, y + 20 + L); ctx.lineTo(x + bw * 0.18, y + 62 + L); ctx.lineTo(x - bw * 0.18, y + 62 + L); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(90,74,52,0.5)'; ctx.lineWidth = 0.8;
    for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(x + k * bw * 0.18, y + 22 + L); ctx.lineTo(x + k * bw * 0.06, y + 60 + L); ctx.stroke(); }
  }
}

// ---------- 暗红老木案面 ----------
function table(ctx) {
  ctx.fillStyle = lin(ctx, 0, TY, 0, H, [[0, '#572719'], [0.3, '#6a3120'], [0.75, '#5b2819'], [1, '#451d13']]);
  ctx.fillRect(0, TY, W, H - TY);
  const rnd = mulberry32(41), n = makeNoise(9);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 170; i++) {
    const y = TY + 6 + Math.pow(rnd(), 0.8) * (H - TY - 8), dark = rnd() < 0.62;
    ctx.strokeStyle = dark ? 'rgba(24,9,5,' + (0.1 + rnd() * 0.22) + ')' : 'rgba(200,124,80,' + (0.05 + rnd() * 0.12) + ')';
    ctx.lineWidth = 0.7 + rnd() * 1.8;
    ctx.beginPath(); let x = -40; ctx.moveTo(x, y);
    while (x < W + 40) { const nx2 = x + 120 + rnd() * 160; ctx.quadraticCurveTo(x + 60, y + (n.v(x * 0.004, i) - 0.5) * 16, nx2, y + (n.v(nx2 * 0.004, i) - 0.5) * 16); x = nx2; }
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = lin(ctx, 0, TY, 0, TY + 12, [[0, 'rgba(236,182,132,0.6)'], [1, 'rgba(236,182,132,0)']]);
  ctx.fillRect(0, TY, W, 12);
  softBlob(ctx, 1580, 560, 760, 300, '#ffe4bc', 0.17, 0, 'screen');
}

// ---------- 宋锦 ----------
const CQ = [[-70, 482], [846, 432], [1052, 1088], [104, 1088]];
const LU = 916, LV = 640;
function brocade(ctx) {
  const [TL, TR, BR, BL] = CQ;
  // 锦下阴影
  quad(ctx, [TL[0] + 14, TL[1] + 12], [TR[0] + 22, TR[1] + 14], [BR[0] + 22, BR[1]], [BL[0] + 14, BL[1]], 'rgba(18,7,4,0.42)');
  ctx.save(); poly(ctx, CQ); ctx.clip();
  ctx.fillStyle = lin(ctx, TL[0], TL[1], BR[0], BR[1], [[0, '#1d3854'], [0.5, '#1b3a58'], [1, '#152b43']]);
  ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.transform((TR[0] - TL[0]) / LU, (TR[1] - TL[1]) / LU, (BL[0] - TL[0]) / LV, (BL[1] - TL[1]) / LV, TL[0], TL[1]);
  const p = 104, A = 40, R = A / Math.cos(Math.PI / 8), Ri = R - 6.2;
  const gold = '#c0913f', goldD = '#8a6426', bai = '#ece7d6', zhu = '#b8432c', lv = '#4f8468';
  const ni = Math.ceil(LU / p) + 2, nj = Math.ceil(LV / p) + 2;
  for (let j = -2; j < nj; j++) for (let i = -2; i < ni; i++) {
    const cx = p * (i + 0.5), cy = p * (j + 0.5), alt = (i + j) & 1;
    // 八达晕骨架：金线龟背 + 连珠短棂 + 角方
    ctx.fillStyle = gold; oct(ctx, cx, cy, R); ctx.fill();
    ctx.fillStyle = alt ? '#1f3f60' : '#1b4457'; oct(ctx, cx, cy, Ri); ctx.fill();
    ctx.strokeStyle = goldD; ctx.lineWidth = 1; oct(ctx, cx, cy, Ri - 2.4); ctx.stroke();
    ctx.fillStyle = gold;
    ctx.fillRect(cx + A, cy - 5.5, p - 2 * A, 11); ctx.fillRect(cx - 5.5, cy + A, 11, p - 2 * A);
    ctx.fillStyle = goldD; ctx.fillRect(cx + A, cy - 1.2, p - 2 * A, 2.4); ctx.fillRect(cx - 1.2, cy + A, 2.4, p - 2 * A);
    // 角方四瓣花
    const sx = cx + p / 2, sy = cy + p / 2;
    ctx.fillStyle = gold; ctx.fillRect(sx - 11, sy - 11, 22, 22);
    ctx.fillStyle = '#17314c'; ctx.fillRect(sx - 8.5, sy - 8.5, 17, 17);
    ctx.fillStyle = alt ? zhu : bai;
    for (let k = 0; k < 4; k++) { ctx.save(); ctx.translate(sx, sy); ctx.rotate(k * Math.PI / 2 + Math.PI / 4); ctx.beginPath(); ctx.ellipse(0, -4.2, 2.5, 4.2, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(sx, sy, 1.6, 0, 6.2832); ctx.fill();
    // 填心折枝莲花
    ctx.strokeStyle = lv; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 20, cy + 22); ctx.quadraticCurveTo(cx - 6, cy + 14, cx, cy + 2); ctx.stroke();
    ctx.fillStyle = lv;
    ctx.save(); ctx.translate(cx - 16, cy + 17); ctx.rotate(-2.2); ctx.beginPath(); ctx.ellipse(0, -8, 4.4, 10, 0, 0, 6.2832); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(cx - 8, cy + 20); ctx.rotate(1.0); ctx.beginPath(); ctx.ellipse(0, -7, 3.8, 9, 0, 0, 6.2832); ctx.fill(); ctx.restore();
    for (let k = 0; k < 8; k++) { // 外轮月白瓣
      ctx.save(); ctx.translate(cx, cy - 3); ctx.rotate(k * Math.PI / 4);
      ctx.fillStyle = bai; ctx.beginPath(); ctx.moveTo(0, -4); ctx.quadraticCurveTo(6.4, -14, 0, -22); ctx.quadraticCurveTo(-6.4, -14, 0, -4); ctx.fill();
      ctx.strokeStyle = 'rgba(138,100,38,0.75)'; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.fillStyle = zhu; ctx.beginPath(); ctx.moveTo(0, -15); ctx.quadraticCurveTo(2.6, -18, 0, -21); ctx.quadraticCurveTo(-2.6, -18, 0, -15); ctx.fill();
      ctx.restore();
    }
    for (let k = 0; k < 8; k++) { // 内轮朱砂瓣
      ctx.save(); ctx.translate(cx, cy - 3); ctx.rotate(k * Math.PI / 4 + Math.PI / 8);
      ctx.fillStyle = zhu; ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(4.2, -8, 0, -13); ctx.quadraticCurveTo(-4.2, -8, 0, -2); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(cx, cy - 3, 3.4, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#f6e7b0'; ctx.beginPath(); ctx.arc(cx - 0.8, cy - 3.8, 1.3, 0, 6.2832); ctx.fill();
    // 四角小四瓣花
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const fx = cx + dx * 21, fy = cy + dy * 21;
      ctx.fillStyle = alt ? '#d9b56a' : zhu;
      for (let k = 0; k < 4; k++) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(k * Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, -3.2, 1.9, 3.2, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
      ctx.fillStyle = bai; ctx.beginPath(); ctx.arc(fx, fy, 1.2, 0, 6.2832); ctx.fill();
    }
  }
  // 丝绸微斜织纹（低频安全间距，绝不产生杂斑）
  ctx.lineCap = 'butt';
  for (let k = -LV; k < LU + LV; k += 3.6) {
    ctx.strokeStyle = (Math.round(k / 3.6) & 1) ? 'rgba(255,255,255,0.06)' : 'rgba(6,14,24,0.07)';
    ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(k, -40); ctx.lineTo(k + LV + 80, LV + 40); ctx.stroke();
  }
  ctx.restore();
  // 缎面折光起伏（平滑主光）
  ctx.save(); poly(ctx, CQ); ctx.clip();
  ctx.globalCompositeOperation = 'soft-light';
  ctx.fillStyle = lin(ctx, TL[0], TL[1], BL[0] + 60, BL[1], [[0, 'rgba(0,0,0,0.42)'], [0.1, 'rgba(255,255,255,0.2)'], [0.26, 'rgba(0,0,0,0.16)'], [0.46, 'rgba(255,255,255,0.22)'], [0.66, 'rgba(0,0,0,0.2)'], [0.86, 'rgba(255,255,255,0.18)'], [1, 'rgba(0,0,0,0.12)']]);
  ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.fillStyle = lin(ctx, TL[0], 0, TR[0], 0, [[0, 'rgba(0,0,0,0.2)'], [0.3, 'rgba(255,255,255,0.1)'], [0.62, 'rgba(0,0,0,0.12)'], [1, 'rgba(255,255,255,0.16)']]);
  ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = lin(ctx, 0, TL[1], 0, TL[1] + 260, [[0, 'rgba(190,214,232,0.2)'], [1, 'rgba(190,214,232,0)']]);
  ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.restore();
  // 锦边（右侧）
  ctx.save(); poly(ctx, CQ); ctx.clip();
  ctx.fillStyle = '#b98a3c';
  poly(ctx, [[TR[0] - 16, TR[1]], [TR[0], TR[1]], [BR[0], BR[1]], [BR[0] - 18, BR[1]]]); ctx.fill();
  ctx.fillStyle = '#8a6426'; poly(ctx, [[TR[0] - 18, TR[1]], [TR[0] - 15, TR[1]], [BR[0] - 17, BR[1]], [BR[0] - 20, BR[1]]]); ctx.fill();
  ctx.restore();
  line(ctx, TR, BR, 'rgba(255,244,214,0.55)', 1.6);
}

// 锦筒
function roll(ctx) {
  const A = [-70, 452], B = [846, 402], hw = 36;
  const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const P1 = [A[0] + nx * hw, A[1] + ny * hw], P2 = [B[0] + nx * hw, B[1] + ny * hw], P3 = [B[0] - nx * hw, B[1] - ny * hw], P4 = [A[0] - nx * hw, A[1] - ny * hw];
  // 筒下投影
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = lin(ctx, 0, A[1] + 20, 0, A[1] + 120, [[0, 'rgba(20,30,44,0.55)'], [1, 'rgba(20,30,44,0)']]);
  poly(ctx, [[A[0], A[1] + 20], [B[0], B[1] + 20], [B[0] + 14, B[1] + 130], [A[0] + 14, A[1] + 130]]); ctx.fill(); ctx.restore();
  poly(ctx, [P1, P2, P3, P4]);
  ctx.fillStyle = lin(ctx, A[0] + nx * hw, A[1] + ny * hw, A[0] - nx * hw, A[1] - ny * hw, [[0, '#0c1a2a'], [0.22, '#1b3552'], [0.5, '#2c547a'], [0.72, '#44719a'], [0.86, '#2a4e72'], [1, '#13253a']]);
  ctx.fill();
  ctx.save(); poly(ctx, [P1, P2, P3, P4]); ctx.clip();
  // 筒上锦纹（金线环带）
  for (let k = 0; k < 16; k++) { const t = k / 16, x = A[0] + dx * t, y = A[1] + dy * t; ctx.strokeStyle = 'rgba(192,145,63,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + nx * hw, y + ny * hw); ctx.lineTo(x - nx * hw, y - ny * hw); ctx.stroke(); }
  for (let k = 1; k < 8; k++) { const t = k / 8 - 0.5, x = A[0] + dx * t + nx * hw * 0.9, y = A[1] + dy * t + ny * hw * 0.9; ctx.strokeStyle = 'rgba(192,145,63,0.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x - dx / L * 40, y - dy / L * 40); ctx.lineTo(x + dx / L * 40, y + dy / L * 40); ctx.stroke(); }
  ctx.restore();
  // 筒端螺旋与木轴
  ctx.save(); ctx.translate(B[0], B[1]); ctx.rotate(Math.atan2(dy, dx));
  ctx.fillStyle = '#16293e'; ctx.beginPath(); ctx.ellipse(0, 0, 15, hw, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(192,145,63,0.75)'; ctx.lineWidth = 1.4;
  for (let r = 4; r < hw; r += 5) { ctx.beginPath(); ctx.ellipse(0, 0, 15 * r / hw, r, 0, 0, 6.2832); ctx.stroke(); }
  ctx.fillStyle = '#4a2317'; ctx.beginPath(); ctx.ellipse(2, 0, 5, 9, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#c9a25a'; ctx.beginPath(); ctx.ellipse(4, 0, 2.4, 4, 0, 0, 6.2832); ctx.fill();
  ctx.restore();
  line(ctx, P4, P3, 'rgba(190,214,232,0.4)', 1.4);
}

// ---------- 桃花坞梨木雕版 ----------
function block(ctx) {
  const A = [1062, 472], B = [1524, 442], C = [1606, 704], D = [1102, 754], th = 42;
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,8,4,0.45)';
  poly(ctx, [[D[0] - 6, D[1] + th], [C[0] + 26, C[1] + th], [C[0] + 34, C[1] + th + 22], [D[0] - 2, D[1] + th + 26]]); ctx.fill(); ctx.restore();
  quad(ctx, D, C, [C[0], C[1] + th], [D[0], D[1] + th], lin(ctx, 0, D[1], 0, C[1] + th, [[0, '#4a1a10'], [1, '#260d07']]));
  quad(ctx, B, C, [C[0], C[1] + th], [B[0], B[1] + th], lin(ctx, B[0], 0, C[0], 0, [[0, '#5a2115'], [1, '#2a0e08']]));
  // 凿痕
  const rnd = mulberry32(57);
  ctx.save(); ctx.strokeStyle = 'rgba(14,5,3,0.5)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 60; i++) { const t = rnd(), x = D[0] + (C[0] - D[0]) * t, y = D[1] + (C[1] - D[1]) * t + 4 + rnd() * (th - 8); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 5 + rnd() * 7, y + (rnd() - 0.5) * 5); ctx.stroke(); }
  ctx.restore();
  ctx.save(); poly(ctx, [A, B, C, D]); ctx.clip();
  ctx.fillStyle = lin(ctx, A[0], A[1], C[0], C[1], [[0, '#74291a'], [0.5, '#813420'], [1, '#5f2216']]);
  ctx.fillRect(0, 0, W, H);
  ctx.transform((B[0] - A[0]) / 600, (B[1] - A[1]) / 600, (D[0] - A[0]) / 400, (D[1] - A[1]) / 400, A[0], A[1]);
  // 梨木纹理
  ctx.strokeStyle = 'rgba(30,10,6,0.22)'; ctx.lineWidth = 1;
  for (let i = 0; i < 46; i++) { const y = 6 + i * 8.6 + (rnd() - 0.5) * 4; ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(200, y + (rnd() - 0.5) * 10, 400, y + (rnd() - 0.5) * 10, 600, y + (rnd() - 0.5) * 6); ctx.stroke(); }
  // 阳刻浮雕
  const rel = (fn, w = 5) => {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.save(); ctx.translate(2.6, 3); ctx.strokeStyle = 'rgba(16,5,2,0.78)'; ctx.lineWidth = w; ctx.beginPath(); fn(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = '#8f3c25'; ctx.lineWidth = w; ctx.beginPath(); fn(); ctx.stroke();
    ctx.save(); ctx.translate(-1, -1.2); ctx.strokeStyle = 'rgba(238,160,104,0.9)'; ctx.lineWidth = Math.max(0.9, w * 0.3); ctx.beginPath(); fn(); ctx.stroke(); ctx.restore();
  };
  rel(() => { ctx.rect(14, 14, 572, 372); }, 7);
  rel(() => { ctx.rect(27, 27, 546, 346); }, 2.6);
  const cloud = (x, y, s, d = 1) => {
    for (const [ox, oy, r] of [[0, 0, s], [d * s * 0.92, -s * 0.28, s * 0.7]]) {
      const cx = x + ox, cy = y + oy; ctx.moveTo(cx + r, cy);
      for (let a = 0; a <= Math.PI * 3.2; a += 0.22) { const rr = r * (1 - a / (Math.PI * 3.2) * 0.8); ctx.lineTo(cx + Math.cos(a + (d > 0 ? 0 : Math.PI)) * rr, cy + Math.sin(a + (d > 0 ? 0 : Math.PI)) * rr); }
    }
    ctx.moveTo(x - d * s * 1.1, y + s * 0.55); ctx.quadraticCurveTo(x, y + s * 1.15, x + d * s * 1.7, y + s * 0.4);
  };
  const crane = (x, y, s, d = 1) => {
    ctx.moveTo(x + d * s * 0.5, y); ctx.ellipse(x, y, s * 0.5, s * 0.2, -0.18 * d, 0, 6.2832);
    ctx.moveTo(x + d * s * 0.42, y - s * 0.06); ctx.quadraticCurveTo(x + d * s * 0.9, y - s * 0.2, x + d * s * 1.08, y - s * 0.52);
    ctx.moveTo(x + d * s * 1.16, y - s * 0.55); ctx.arc(x + d * s * 1.08, y - s * 0.55, s * 0.08, 0, 6.2832);
    ctx.moveTo(x + d * s * 1.16, y - s * 0.56); ctx.lineTo(x + d * s * 1.46, y - s * 0.52);
    ctx.moveTo(x - d * s * 0.08, y - s * 0.14); ctx.quadraticCurveTo(x - d * s * 0.42, y - s * 0.92, x - d * s * 1.02, y - s * 0.76); ctx.quadraticCurveTo(x - d * s * 0.62, y - s * 0.5, x - d * s * 0.3, y - s * 0.04);
    ctx.moveTo(x - d * s * 0.08, y + s * 0.14); ctx.quadraticCurveTo(x - d * s * 0.4, y + s * 0.8, x - d * s * 0.96, y + s * 0.62); ctx.quadraticCurveTo(x - d * s * 0.6, y + s * 0.42, x - d * s * 0.3, y + s * 0.04);
    ctx.moveTo(x - d * s * 0.46, y + s * 0.04); ctx.lineTo(x - d * s * 1.12, y + s * 0.2);
  };
  const flower = (x, y, r, n = 6) => {
    for (let k = 0; k < n; k++) { const a = k * 6.2832 / n; ctx.moveTo(x + Math.cos(a) * r + r * 0.42, y + Math.sin(a) * r); ctx.ellipse(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.42, r * 0.3, a, 0, 6.2832); }
    ctx.moveTo(x + r * 0.26, y); ctx.arc(x, y, r * 0.26, 0, 6.2832);
  };
  rel(() => { crane(210, 150, 62, 1); crane(392, 258, 54, -1); }, 4.2);
  rel(() => { cloud(96, 300, 26, 1); cloud(500, 96, 26, -1); cloud(300, 78, 20, 1); cloud(520, 330, 22, -1); }, 4.2);
  rel(() => { ctx.moveTo(60, 360); ctx.quadraticCurveTo(180, 320, 250, 350); ctx.moveTo(150, 336); ctx.quadraticCurveTo(190, 300, 230, 300); }, 4.4);
  rel(() => { flower(232, 298, 17); flower(300, 352, 15); flower(180, 304, 13, 5); }, 3.6);
  rel(() => { ctx.moveTo(350, 180); ctx.quadraticCurveTo(420, 150, 480, 176); ctx.moveTo(420, 160); ctx.quadraticCurveTo(440, 120, 470, 118); }, 4.2);
  rel(() => { flower(472, 118, 16); flower(392, 148, 13, 5); flower(486, 178, 12, 5); }, 3.4);
  rel(() => { for (let k = 0; k < 9; k++) { const x = 60 + k * 60; ctx.moveTo(x, 366); ctx.lineTo(x + 30, 366); } }, 2.6);
  ctx.restore();
  // 顶面受光
  ctx.save(); poly(ctx, [A, B, C, D]); ctx.clip(); ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = lin(ctx, A[0], A[1], C[0], C[1], [[0, 'rgba(255,214,160,0.26)'], [0.6, 'rgba(255,214,160,0.06)'], [1, 'rgba(255,214,160,0)']]);
  ctx.fillRect(0, 0, W, H); ctx.restore();
  line(ctx, A, B, 'rgba(244,186,132,0.8)', 2); line(ctx, A, D, 'rgba(244,186,132,0.55)', 1.6); line(ctx, D, C, 'rgba(244,186,132,0.5)', 1.6);
}

// ---------- 姑苏版年画（套色折枝花鸟，无字） ----------
function peony(ctx, x, y, r, c1, c2) {
  for (let k = 0; k < 10; k++) { const a = k * 0.6283; ctx.save(); ctx.translate(x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42); ctx.rotate(a); ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.52, r * 0.36, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = '#262420'; ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore(); }
  for (let k = 0; k < 7; k++) { const a = k * 0.8976 + 0.3; ctx.save(); ctx.translate(x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2); ctx.rotate(a); ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.32, r * 0.24, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = '#e3b23c'; ctx.beginPath(); ctx.arc(x, y, r * 0.15, 0, 6.2832); ctx.fill(); ctx.strokeStyle = '#262420'; ctx.lineWidth = 1.1; ctx.stroke();
}
function print(ctx) {
  const A = [1336, 768], B = [1806, 730], C = [1912, 1078], D = [1372, 1078];
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(20,8,4,0.4)';
  poly(ctx, [[A[0] + 10, A[1] + 10], [B[0] + 12, B[1] + 10], [C[0] + 10, C[1]], [D[0] + 10, D[1]]]); ctx.fill(); ctx.restore();
  ctx.save(); poly(ctx, [A, B, C, D]); ctx.clip();
  ctx.fillStyle = '#f3e9d3'; ctx.fillRect(0, 0, W, H);
  ctx.transform((B[0] - A[0]) / 520, (B[1] - A[1]) / 520, (D[0] - A[0]) / 360, (D[1] - A[1]) / 360, A[0], A[1]);
  ctx.fillStyle = lin(ctx, 0, 0, 520, 360, [[0, '#f7efdc'], [1, '#ebe0c6']]); ctx.fillRect(0, 0, 520, 360);
  ctx.strokeStyle = '#c8402a'; ctx.lineWidth = 7; ctx.strokeRect(16, 16, 488, 328);
  ctx.strokeStyle = '#262420'; ctx.lineWidth = 1.6; ctx.strokeRect(27, 27, 466, 306);
  // 折枝
  const br = [[56, 318], [150, 250], [250, 206], [340, 150], [450, 96]];
  inkLine(ctx, br, { w: 7, color: '#262420', alpha: 1, seed: 3, taper: 0.5, jitter: 0.4 });
  inkLine(ctx, [[250, 206], [300, 260], [372, 286]], { w: 4.4, color: '#262420', alpha: 1, seed: 4, taper: 0.6, jitter: 0.3 });
  inkLine(ctx, [[150, 250], [110, 190], [120, 130]], { w: 4, color: '#262420', alpha: 1, seed: 5, taper: 0.6, jitter: 0.3 });
  const lv = [[170, 232, -0.9, 30], [286, 176, 0.9, 28], [396, 118, -0.7, 26], [330, 268, 0.6, 26], [118, 176, 1.5, 24], [220, 222, 2.4, 26], [430, 150, 0.4, 24]];
  for (const [x, y, a, s] of lv) { leaf(ctx, x, y, s, a, '#2a5a8c', { type: 'plane', vein: 0.5, shade: 0, outline: 0.7 }); }
  for (const [x, y, a, s] of [[200, 240, 0.5, 22], [350, 160, 2.0, 22], [300, 250, -0.6, 20]]) leaf(ctx, x, y, s, a, '#7fae8a', { type: 'plane', vein: 0.5, shade: 0, outline: 0.7 });
  peony(ctx, 236, 186, 50, '#c8402a', '#e8836a');
  peony(ctx, 366, 126, 42, '#d9553c', '#f0a58c');
  peony(ctx, 386, 282, 36, '#c8402a', '#e8836a');
  peony(ctx, 120, 118, 30, '#e3b23c', '#f3d884');
  // 翠鸟
  ctx.save(); ctx.translate(150, 150); ctx.rotate(-0.35);
  ctx.fillStyle = '#2a5a8c'; ctx.beginPath(); ctx.ellipse(0, 0, 30, 17, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = '#262420'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#e3b23c'; ctx.beginPath(); ctx.ellipse(4, 7, 20, 9, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2a5a8c'; ctx.beginPath(); ctx.arc(26, -9, 11, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#c8402a'; ctx.beginPath(); ctx.moveTo(36, -10); ctx.lineTo(54, -6); ctx.lineTo(36, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f7efdc'; ctx.beginPath(); ctx.arc(29, -11, 2.6, 0, 6.2832); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1d3f63'; ctx.beginPath(); ctx.moveTo(-26, -4); ctx.lineTo(-66, -14); ctx.lineTo(-60, 4); ctx.lineTo(-28, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  // 散点四瓣花
  const rnd = mulberry32(71);
  for (let i = 0; i < 16; i++) {
    const x = 50 + rnd() * 420, y = 50 + rnd() * 260;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * 3); ctx.fillStyle = rnd() < 0.5 ? '#e3b23c' : '#c8402a';
    for (let k = 0; k < 4; k++) { ctx.rotate(1.5708); ctx.beginPath(); ctx.ellipse(0, -5, 3.2, 5, 0, 0, 6.2832); ctx.fill(); }
    ctx.fillStyle = '#262420'; ctx.beginPath(); ctx.arc(0, 0, 1.4, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  ctx.restore();
  line(ctx, A, B, 'rgba(255,250,236,0.75)', 1.4); line(ctx, A, D, 'rgba(255,250,236,0.6)', 1.4);
}

// ---------- 棕擦 ----------
function palmBrush(ctx, x, y) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(18,7,4,0.45)';
  ctx.beginPath(); ctx.ellipse(x + 8, y + 12, 70, 46, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, x - 66, y - 40, x + 66, y + 40, [[0, '#6b4426'], [0.5, '#4f3019'], [1, '#331c0d']]);
  ctx.beginPath(); ctx.ellipse(x, y, 66, 42, 0, 0, 6.2832); ctx.fill();
  const rnd = mulberry32(13);
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, 66, 42, 0, 0, 6.2832); ctx.clip();
  for (let i = 0; i < 520; i++) {
    const a = rnd() * 6.2832, r = Math.sqrt(rnd()), px = x + Math.cos(a) * r * 66, py = y + Math.sin(a) * r * 42;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(168,116,64,' + (0.2 + rnd() * 0.4) + ')' : 'rgba(26,13,6,' + (0.25 + rnd() * 0.4) + ')';
    ctx.lineWidth = 0.8 + rnd() * 1.2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a) * 9, py + Math.sin(a) * 6); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(20,9,4,0.7)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(x, y, 66, 42, 0, 0, 6.2832); ctx.stroke();
  ctx.fillStyle = lin(ctx, x - 26, y - 22, x + 26, y + 14, [[0, '#8a5630'], [1, '#4a2a14']]);
  ctx.beginPath(); ctx.ellipse(x, y - 8, 27, 16, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(22,10,5,0.7)'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = 'rgba(226,170,112,0.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(x, y - 8, 27, 16, 0, 3.4, 5.6); ctx.stroke();
  ctx.fillStyle = '#3a1f10'; ctx.beginPath(); ctx.ellipse(x, y - 10, 8, 5, 0, 0, 6.2832); ctx.fill();
}

// ---------- 青花瓷松烟墨碟 ----------
function inkDish(ctx, x, y) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(18,7,4,0.42)';
  ctx.beginPath(); ctx.ellipse(x + 7, y + 11, 62, 42, 0, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, x - 60, y - 40, x + 60, y + 40, [[0, '#f6f4ec'], [0.55, '#e6e4da'], [1, '#b9bcb4']]);
  ctx.beginPath(); ctx.ellipse(x, y, 58, 39, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(40,60,80,0.5)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 青花缠枝边
  ctx.strokeStyle = '#2b4f86'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(x, y, 50, 33, 0, 0, 6.2832); ctx.stroke();
  ctx.lineWidth = 1.2; ctx.beginPath();
  for (let a = 0; a < 6.2832; a += 0.02) { const r = 1 + 0.12 * Math.sin(a * 9); const px = x + Math.cos(a) * 45 * r, py = y + Math.sin(a) * 29.5 * r; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.stroke();
  ctx.fillStyle = '#2b4f86';
  for (let k = 0; k < 12; k++) { const a = k * 0.5236; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * 45, y + Math.sin(a) * 29.5, 3.2, 2.2, a, 0, 6.2832); ctx.fill(); }
  // 墨池
  ctx.fillStyle = lin(ctx, x - 30, y - 20, x + 30, y + 20, [[0, '#3a3a3c'], [0.5, '#1c1c1e'], [1, '#0c0c0e']]);
  ctx.beginPath(); ctx.ellipse(x, y, 31, 20, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(20,24,28,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = 'rgba(210,220,228,0.4)'; ctx.beginPath(); ctx.ellipse(x - 10, y - 7, 10, 4.4, -0.3, 0, 6.2832); ctx.fill();
}

// ---------- 木刻刻刀 ----------
function knife(ctx, x, y, ang, len, kind) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(18,7,4,0.4)'; ctx.fillRect(-6, 5, len + 12, 13); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, -7, 0, 7, [[0, '#8a4a28'], [0.5, '#5f2c18'], [1, '#33160b']]);
  ctx.beginPath(); ctx.roundRect(0, -7, len * 0.7, 14, 7); ctx.fill();
  ctx.fillStyle = 'rgba(232,172,116,0.55)'; ctx.fillRect(6, -5.4, len * 0.6, 2);
  ctx.fillStyle = '#c9a25a'; ctx.fillRect(len * 0.7 - 4, -7.6, 8, 15.2);
  ctx.fillStyle = lin(ctx, 0, -5, 0, 5, [[0, '#e8ecee'], [0.5, '#b4bcc0'], [1, '#6c7478']]);
  ctx.beginPath();
  if (kind === 'xie') { ctx.moveTo(len * 0.7 + 4, -5); ctx.lineTo(len + 6, -5); ctx.lineTo(len * 0.7 + 22, 5); ctx.lineTo(len * 0.7 + 4, 5); }
  else { ctx.moveTo(len * 0.7 + 4, -5); ctx.lineTo(len - 4, -5); ctx.quadraticCurveTo(len + 8, 0, len - 4, 5); ctx.lineTo(len * 0.7 + 4, 5); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(30,36,40,0.7)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(len * 0.7 + 6, -3.6); ctx.lineTo(len - 2, -3.6); ctx.stroke();
  ctx.restore();
}

// ---------- 连史纸 ----------
function paperStack(ctx) {
  const A = [1622, 452], B = [1912, 440], C = [1918, 566], D = [1650, 584];
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(18,7,4,0.4)';
  poly(ctx, [[A[0] + 8, A[1] + 10], [B[0] + 8, B[1] + 10], [C[0] + 8, C[1] + 12], [D[0] + 8, D[1] + 14]]); ctx.fill(); ctx.restore();
  for (let k = 7; k >= 0; k--) {
    const o = k * 2.6;
    poly(ctx, [[A[0] + o * 0.6, A[1] + o], [B[0] + o, B[1] + o], [C[0] + o, C[1] + o], [D[0] + o * 0.6, D[1] + o]]);
    ctx.fillStyle = k === 0 ? '#fbf8ee' : (k & 1 ? '#e9e4d4' : '#f4f0e2'); ctx.fill();
    ctx.strokeStyle = 'rgba(120,104,76,0.35)'; ctx.lineWidth = 0.9; ctx.stroke();
  }
  line(ctx, A, D, 'rgba(255,255,250,0.9)', 1.4); line(ctx, D, C, 'rgba(160,146,116,0.6)', 1.2);
}

export default {
  async draw(ctx) {
    wall(ctx); latticeWindow(ctx);
    scroll(ctx, 150, 132, 40, 418, 'jin'); scroll(ctx, 330, 118, 26, 418, 'qing'); scroll(ctx, 508, 138, 52, 418, 'jin');
    brushRack(ctx, 700, 1080, 108);
    table(ctx);
    paperStack(ctx); inkDish(ctx, 1742, 668); block(ctx); print(ctx);
    palmBrush(ctx, 1218, 902); knife(ctx, 1030, 850, 0.42, 150, 'xie'); knife(ctx, 1062, 928, 0.26, 138, 'yuan');
    brocade(ctx); roll(ctx);
    // 整体光影：右侧窗光 + 左下压暗
    softBlob(ctx, 1560, 300, 900, 520, '#fff0d6', 0.1, 0, 'screen');
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = ctx.createRadialGradient(960, 560, 520, 960, 600, 1500);
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, 'rgba(255,250,240,1)'], [0.75, 'rgba(240,228,212,1)'], [1, 'rgba(196,178,158,1)']]);
    ctx.fillRect(0, 0, W, H); ctx.restore();
    grainOverlay(ctx, W, H, { seed: 11, strength: 0.1 });
  }
};
