// 江左补卷录 · 淮阴漕影 —— 清口枢纽与洪泽湖条石大堤（空镜见人：无人物、无文字、无印章）
import { mulberry32, makeNoise } from '../lib/noise.js';
import { grainOverlay, bottomShade } from '../lib/paper.js';
import { softBlob, mist, inkLine, cloudBand, foliage } from '../lib/gongbi.js';

const W = 1920, H = 1080, HZ = 470, DE = 1450; // 视平线 / 堤尽处
const U = (x) => Math.max(0, Math.min(1, x / DE));
const crest = (x) => 380 + 215 * Math.pow(U(x), 1.15) - 8 * Math.sin(x / 300);
const footY = (x) => (x <= DE ? 700 - 90 * Math.pow(U(x), 0.9) : 610);
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; };

function sky(ctx) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, HZ + 30, [[0, '#5b8895'], [0.4, '#9cc0bf'], [0.8, '#d8e3d7'], [1, '#eef0e2']]);
  ctx.fillRect(0, 0, W, HZ + 30);
  softBlob(ctx, 1500, 240, 640, 250, '#fff8e2', 0.5, 0, 'screen');
  ctx.beginPath(); ctx.moveTo(-20, HZ);
  for (const p of [[-20, 418], [160, 386], [340, 410], [520, 364], [700, 396], [900, 350], [1120, 390], [1320, 366], [1520, 398], [1720, 370], [1940, 400]]) ctx.lineTo(p[0], p[1]);
  ctx.lineTo(1940, HZ); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, 350, 0, HZ, [[0, 'rgba(112,156,168,0.55)'], [0.6, 'rgba(158,196,196,0.4)'], [1, 'rgba(214,228,222,0.2)']]); ctx.fill();
  mist(ctx, W, [396, 470], { color: '#f3f3e8', alpha: 0.6, count: 22, seed: 4, rxMin: 200, rxMax: 520, ryMin: 12, ryMax: 34 });
  cloudBand(ctx, 420, 150, 640, 76, { color: '#fbf7ea', alpha: 0.6, lineAlpha: 0.3, seed: 3 });
  cloudBand(ctx, 1420, 110, 560, 64, { color: '#f6f4e6', alpha: 0.55, lineAlpha: 0.26, seed: 6 });
  cloudBand(ctx, 900, 236, 520, 44, { color: '#f2f3e8', alpha: 0.4, lineAlpha: 0.18, seed: 8 });
}
function boat(ctx, x, y, s) { // 空载古漕船帆影
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  softBlob(ctx, 0, 8, 50, 8, '#1d3438', 0.3, 0, 'multiply');
  ctx.beginPath(); ctx.moveTo(-40, -4); ctx.quadraticCurveTo(-30, 10, 0, 10); ctx.quadraticCurveTo(32, 10, 46, -6); ctx.lineTo(30, -2); ctx.lineTo(-26, -2); ctx.closePath();
  ctx.fillStyle = '#4a3a2c'; ctx.fill(); ctx.strokeStyle = 'rgba(20,16,12,0.6)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#5a4634'; ctx.fillRect(-18, -12, 30, 10); ctx.fillStyle = '#3d3026'; ctx.fillRect(-22, -15, 38, 4);
  ctx.strokeStyle = '#2c241c'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(6, -2); ctx.lineTo(6, -78); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -76); ctx.quadraticCurveTo(36, -52, 30, -18); ctx.lineTo(8, -16); ctx.closePath();
  ctx.fillStyle = lin(ctx, 8, 0, 34, 0, [[0, '#ebe4ce'], [1, '#bdb59c']]); ctx.fill();
  ctx.strokeStyle = 'rgba(60,50,38,0.45)'; ctx.lineWidth = 0.8;
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(8, -76 + i * 12); ctx.lineTo(30, -18 - i * 3); ctx.stroke(); }
  ctx.restore();
}
function water(ctx) { // 浩淼洪泽湖 + 近处三水交汇
  ctx.fillStyle = lin(ctx, 0, HZ, 0, 1080, [[0, '#d8e3db'], [0.12, '#b4cdc6'], [0.26, '#7fa8a3'], [0.5, '#4f7b78'], [0.78, '#33585a'], [1, '#1f3b3c']]);
  ctx.fillRect(0, HZ, W, 1080 - HZ);
  const rnd = mulberry32(9);
  for (let i = 0; i < 220; i++) {
    const t = Math.pow(rnd(), 1.5), y = HZ + 4 + t * 180, L = 30 + t * 220 + rnd() * 60, x = rnd() * W;
    ctx.strokeStyle = rnd() < 0.55 ? `rgba(244,248,240,${0.12 + rnd() * 0.22})` : `rgba(40,78,84,${0.1 + rnd() * 0.16})`;
    ctx.lineWidth = 0.7 + t * 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke();
  }
  boat(ctx, 1560, 540, 0.8); boat(ctx, 1760, 512, 0.5); boat(ctx, 1880, 560, 1.0); boat(ctx, 1330, 500, 0.36); boat(ctx, 1640, 488, 0.3);
}
// 直立条石大堤（高家堰）：层层青灰玄武岩条石 + 严谨勾缝
function dike(ctx) {
  const rnd = mulberry32(17);
  ctx.save();
  ctx.beginPath(); ctx.moveTo(-20, crest(-20));
  for (let x = -20; x <= DE; x += 20) ctx.lineTo(x, crest(x));
  ctx.lineTo(DE + 6, footY(DE));
  for (let x = DE; x >= -20; x -= 20) ctx.lineTo(x, footY(x));
  ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, 380, 0, 720, [[0, '#808d8a'], [0.5, '#687571'], [1, '#48544f']]); ctx.fill();
  ctx.clip();
  const rows = 16, yAt = (x, t) => crest(x) + (footY(x) - crest(x)) * Math.pow(t, 0.92);
  for (let r = 0; r < rows; r++) {
    const t0 = r / rows, t1 = (r + 1) / rows;
    ctx.strokeStyle = 'rgba(22,30,30,0.5)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); for (let x = -20; x <= DE; x += 20) { const y = yAt(x, t1); if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
    ctx.strokeStyle = 'rgba(214,220,206,0.24)'; ctx.lineWidth = 1;
    ctx.beginPath(); for (let x = -20; x <= DE; x += 20) { const y = yAt(x, t1) - 2; if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
    let x = -20 - rnd() * 60;
    while (x < DE) {
      const wv = 34 + 92 * Math.pow(Math.max(0.03, 1 - x / 1600), 1.1) * (0.7 + rnd() * 0.6), x2 = x + wv, shade = rnd();
      ctx.fillStyle = shade < 0.34 ? 'rgba(30,40,40,0.17)' : shade < 0.67 ? 'rgba(220,226,214,0.10)' : 'rgba(58,84,74,0.13)';
      poly(ctx, [[x, yAt(x, t0)], [x2, yAt(x2, t0)], [x2, yAt(x2, t1)], [x, yAt(x, t1)]]); ctx.fill();
      ctx.strokeStyle = 'rgba(22,30,30,0.42)'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(x2, yAt(x2, t0)); ctx.lineTo(x2, yAt(x2, t1)); ctx.stroke();
      x = x2;
    }
  }
  for (let i = 0; i < 90; i++) { // 苔痕水渍
    const x = rnd() * DE, t = rnd(), y = yAt(x, t);
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(44,74,56,0.14)' : 'rgba(20,30,30,0.12)';
    ctx.fillRect(x, y, 2 + rnd() * 6, (20 + rnd() * 90) * (0.3 + t));
  }
  ctx.fillStyle = lin(ctx, 0, 500, 0, 720, [[0, 'rgba(40,66,58,0)'], [1, 'rgba(34,60,52,0.5)']]); ctx.fillRect(0, 500, DE, 240);
  ctx.restore();
  ctx.strokeStyle = '#aab3ab'; ctx.lineWidth = 5; ctx.beginPath();
  for (let x = -20; x <= DE; x += 20) { const y = crest(x); if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
  inkLine(ctx, [[-20, crest(-20) - 3], [300, crest(300) - 3], [700, crest(700) - 3], [1100, crest(1100) - 3], [DE, crest(DE) - 3]], { w: 1.8, color: '#1f2a2a', alpha: 0.6, seed: 5, jitter: 0.4 });
  for (let x = 30; x < DE; x += 54) { // 望柱
    const y = crest(x), s = Math.max(0.3, 1 - x / 1900), hgt = 34 * s, wd = 8 * s;
    ctx.fillStyle = lin(ctx, x - wd, 0, x + wd, 0, [[0, '#c3c9bc'], [1, '#6b7673']]); ctx.fillRect(x - wd, y - hgt, wd * 2, hgt);
    ctx.strokeStyle = 'rgba(22,30,30,0.55)'; ctx.lineWidth = 1; ctx.strokeRect(x - wd + 0.5, y - hgt + 0.5, wd * 2 - 1, hgt - 1);
    ctx.beginPath(); ctx.arc(x, y - hgt - 4 * s, Math.max(0.5, 6 * s), 0, 6.2832); ctx.fillStyle = '#9aa49d'; ctx.fill(); ctx.stroke();
  }
  for (let i = 0; i < 130; i++) { // 抛石护脚
    const x = rnd() * DE, y = footY(x) - 5 + rnd() * 12, r = 4 + rnd() * 11 * Math.max(0.25, 1 - x / 1700);
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.5, r), Math.max(0.5, r * 0.6), rnd() * 3, 0, 6.2832);
    ctx.fillStyle = rnd() < 0.5 ? '#56625f' : '#74807b'; ctx.fill(); ctx.strokeStyle = 'rgba(20,28,28,0.5)'; ctx.lineWidth = 1; ctx.stroke();
  }
}
function sluice(ctx) { // 石闸墩
  const rnd = mulberry32(41);
  for (const [x0, w, h] of [[170, 124, 196], [410, 110, 178]]) {
    const y1 = footY(x0 + w / 2) + 2, y0 = y1 - h;
    ctx.fillStyle = lin(ctx, x0, 0, x0 + w, 0, [[0, '#aab3ab'], [0.4, '#87918c'], [1, '#56615f']]); ctx.fillRect(x0, y0, w, h);
    ctx.strokeStyle = 'rgba(20,28,28,0.6)'; ctx.lineWidth = 1.4; ctx.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
    for (let r = 1; r < 8; r++) { ctx.strokeStyle = 'rgba(20,28,28,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0 + h * r / 8); ctx.lineTo(x0 + w, y0 + h * r / 8); ctx.stroke(); }
    for (let r = 0; r < 8; r++) for (let c = 0; c < 3; c++) { const xx = x0 + w * (c + (r % 2) * 0.5 + 0.25) / 3; ctx.beginPath(); ctx.moveTo(xx, y0 + h * r / 8); ctx.lineTo(xx, y0 + h * (r + 1) / 8); ctx.stroke(); }
    ctx.fillStyle = '#bcc3b6'; ctx.fillRect(x0 - 8, y0 - 14, w + 16, 14); ctx.strokeStyle = 'rgba(20,28,28,0.6)'; ctx.strokeRect(x0 - 7.5, y0 - 13.5, w + 15, 13);
    ctx.fillStyle = '#3a2c20'; ctx.fillRect(x0 + w * 0.3, y0 + 30, w * 0.4, h - 30);
    ctx.strokeStyle = 'rgba(16,12,8,0.6)';
    for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x0 + w * 0.3, y0 + 30 + (h - 30) * i / 6); ctx.lineTo(x0 + w * 0.7, y0 + 30 + (h - 30) * i / 6); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(226,232,220,0.16)'; ctx.fillRect(x0 + rnd() * w, y0 + rnd() * h, 2, 20 + rnd() * 50); }
  }
}
function steps(ctx) { // 青石阶（入水）
  const x0 = 600, y0 = footY(680) - 26;
  for (let i = 0; i < 10; i++) {
    const y = y0 + i * 17, ww = 190 + i * 20, x = x0 - i * 8;
    ctx.fillStyle = lin(ctx, 0, y, 0, y + 17, [[0, '#b8c0b4'], [0.4, '#8d9792'], [1, '#5d6866']]); ctx.fillRect(x, y, ww, 17);
    ctx.strokeStyle = 'rgba(20,28,28,0.55)'; ctx.lineWidth = 1.1; ctx.strokeRect(x + 0.5, y + 0.5, ww - 1, 16);
    ctx.fillStyle = 'rgba(40,70,54,0.2)'; ctx.fillRect(x, y + 10, ww, 7);
  }
  ctx.fillStyle = lin(ctx, 0, y0 + 60, 0, y0 + 170, [[0, 'rgba(52,96,94,0)'], [0.6, 'rgba(52,96,94,0.72)'], [1, 'rgba(46,88,88,0.96)']]);
  ctx.fillRect(x0 - 80, y0 + 60, 380, 112);
}
export default {
  async draw(ctx, w, h) {
    sky(ctx); water(ctx);
    foliage(ctx, 1640, 468, 280, 16, { count: 120, palette: ['#3d6458', '#557d6c', '#7a9c88'], size: [5, 10], seed: 31, vein: 0.1 });
    foliage(ctx, 600, 470, 420, 14, { count: 120, palette: ['#3d6458', '#557d6c', '#7a9c88'], size: [5, 10], seed: 32, vein: 0.1 });
    mist(ctx, W, [452, 488], { color: '#eef1e6', alpha: 0.55, count: 16, seed: 19, rxMin: 160, rxMax: 420, ryMin: 8, ryMax: 20 });
    dike(ctx); sluice(ctx);
    // —— 水面倒影：按 k = ctx.canvas.width / 1920（1.5×）校准 ——
    const k = ctx.canvas.width / 1920, cw = ctx.canvas.width, off = 0;
    const img = ctx.getImageData(0, 0, cw, ctx.canvas.height), d = img.data, n = makeNoise(31);
    for (let j = Math.round(HZ * k); j < img.height; j++) {
      const y = j / k;
      for (let i = 0; i < cw; i++) {
        const m = footY(i / k);
        if (y < m) continue;
        const t = Math.min(1, (y - m) / (1080 - m)), b = 0.22 + 0.5 * t;
        const sx = Math.min(cw - 1, Math.max(0, i + Math.round(Math.sin(y * 0.11 + i * 0.004) * (1.5 + t * 7))));
        const sr = Math.max(0, Math.round((m - (y - m) * 1.02) * k) - off), s = (sr * cw + sx) * 4, o = (j * cw + i) * 4;
        const dark = 0.74 - t * 0.3;
        d[o] = (d[s] * dark) * (1 - b) + d[o] * b;
        d[o + 1] = (d[s + 1] * dark * 1.02) * (1 - b) + d[o + 1] * b;
        d[o + 2] = (d[s + 2] * dark * 1.02) * (1 - b) + d[o + 2] * b;
      }
    }
    ctx.putImageData(img, 0, 0);
    // 三水交汇色带：清水 / 黄水
    softBlob(ctx, 1560, 800, 560, 120, '#b9a878', 0.22, -0.05);
    softBlob(ctx, 420, 930, 640, 150, '#9fc4b6', 0.16, 0.04);
    const rnd = mulberry32(23);
    for (let i = 0; i < 240; i++) { // 细腻流纹
      const t = rnd(), y = 630 + t * 430, x = rnd() * W, L = (60 + t * 300) * (0.5 + rnd());
      const bend = (n.v(x * 0.004, y * 0.02) - 0.5) * 26;
      ctx.strokeStyle = `rgba(232,240,232,${0.08 + rnd() * 0.18})`; ctx.lineWidth = 0.8 + t * 1.8;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + L * 0.5, y + bend, x + L, y + bend * 0.4); ctx.stroke();
    }
    steps(ctx);
    for (let i = 0; i < 150; i++) { // 闸口白色水花
      const x = 280 + rnd() * 260, y = footY(x) + 4 + rnd() * 70, r = 2 + rnd() * 9;
      softBlob(ctx, x, y, r * 2.4, r * 1.2, '#f4f8f0', 0.3 + rnd() * 0.3, rnd() * 3);
      ctx.fillStyle = `rgba(250,252,246,${0.4 + rnd() * 0.45})`; ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, r * 0.35), 0, 6.2832); ctx.fill();
    }
    for (let i = 0; i < 120; i++) {
      const x = 120 + rnd() * 1300, y = footY(x) + 2 + rnd() * 24, r = 1.5 + rnd() * 5;
      ctx.fillStyle = `rgba(248,251,244,${0.3 + rnd() * 0.4})`; ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, r), 0, 6.2832); ctx.fill();
    }
    for (let i = 0; i < 9; i++) {
      const y = footY(350) + 14 + i * 12, x0 = 250 + i * 8;
      inkLine(ctx, [[x0, y], [x0 + 120 + i * 26, y + 6 + i * 2], [x0 + 300 + i * 40, y + 2], [x0 + 460 + i * 30, y + 12]], { w: 1.6 + i * 0.25, color: '#f2f7ee', alpha: 0.5 - i * 0.035, seed: 40 + i, jitter: 1.2, press: 1 });
    }
    softBlob(ctx, 1500, 760, 520, 60, '#f4f1de', 0.2, 0, 'screen');
    mist(ctx, W, [600, 690], { color: '#eef2e6', alpha: 0.26, count: 14, seed: 51, x0: 0, x1: 1920, rxMin: 200, rxMax: 480, ryMin: 10, ryMax: 26 });
    grainOverlay(ctx, W, H, { seed: 23, strength: 0.1 });
    bottomShade(ctx, W, H, { start: 0.66, strength: 0.5, color: '#14262a' });
  },
};
