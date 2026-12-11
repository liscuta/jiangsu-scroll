#!/usr/bin/env node
// 江左补卷录 · 参赛封面与小红书 6 联图 —— 纯代码渲染器
// Node + HTML/CSS + Headless Chrome @2x，零 AI 生图：全部画面由真实 2880×1620 工笔插画、
// 真实 2× 界面截图与真实源码片段经 CSS 排版合成。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'promo-assets');
const ART = path.join(ROOT, 'src/assets/art');
const SHOTS = process.env.PROMO_SHOTS || '/Users/liscuta/.gemini/antigravity-cli/brain/dca5516f-9909-4b22-8f99-23d1436a7218/shots';
const ART_RENDERER = path.join(ROOT, 'scripts/art-renderer');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/* ---------------- 真实源码片段 + 语法高亮 ---------------- */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TOKEN = /(\/\/.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|(\b(?:const|let|var|function|return|for|of|if|else|break|new|import|from)\b)|(\b(?:ctx|c|canvas|I)\b)|([A-Za-z_$][\w$]*(?=\())|(#[0-9a-fA-F]{6}\b)/g;
const CLS = ['c-com', 'c-str', 'c-num', 'c-kw', 'c-ctx', 'c-fn', 'c-hex'];
function hl(line) {
  let out = '', last = 0, m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(line))) {
    out += esc(line.slice(last, m.index));
    const cls = CLS[m.slice(1).findIndex((g) => g !== undefined) - 1] || '';
    out += cls ? `<span class="${cls}">${esc(m[0])}</span>` : esc(m[0]);
    last = TOKEN.lastIndex;
  }
  return out + esc(line.slice(last));
}
function grab(file, patterns, maxChars = 88, dir = path.join(ART_RENDERER, 'scenes')) {
  const src = fs.readFileSync(path.join(dir, file), 'utf8').split('\n');
  return patterns.map(([re, nth = 0]) => {
    const line = src.filter((l) => re.test(l))[nth];
    if (!line) return '// …';
    const t = line.trim();
    return t.length > maxChars ? t.slice(0, maxChars - 1) + '…' : t;
  });
}
const KUNQU = grab('gs-kunqu.js', [
  [/^const W = 1920/], [/^const lin = /], [/^function sky/], [/ctx\.fillStyle = lin\(ctx, 0, 0, 0, 480/],
  [/^  mist\(ctx, W, \[140, 420\]/], [/ctx\.quadraticCurveTo\(cx - w \* 0\.6/], [/^  softBlob\(ctx, 960, 300/],
  [/水面：波纹倒影/], [/const band = Math\.pow\(0\.5/], [/ctx\.lineWidth = 0\.6 \+ t \* 1\.5/],
], 86);
const DUOTIAN = grab('tz-duotian.js', [
  [/^const W = 1920/], [/^const P = \(gx, z\)/], [/^const GOLD = \[/], [/^const chw = /], [/^  for \(let i = 0; i < 19/],
], 86);
const SS = grab('template.html', [[/逻辑坐标 1920×1080/], [/^const W = 1920, H = 1080, SS = 1\.5/]], 86, ART_RENDERER);
const FINALE = grab('xz-finale.js', [
  [/^const W = 1920/], [/^const SO = \[250, 336\]/], [/ctx\.bezierCurveTo\(W \* 0\.3/], [/^const arc = \(ctx/], [/^function guibei/],
], 86);
const clip = (lines, n) => lines.map((l) => (l.length > n ? l.slice(0, n - 1) + '…' : l));
const codeWin = (title, lines, extra = '') =>
  `<div class="win ${extra}"><div class="win-h"><i></i><i></i><i></i><span class="mono">${title}</span></div><div class="code mono">${lines
    .map((l, i) => `<div class="ln"><em>${String(i + 1).padStart(2, ' ')}</em><span>${hl(l)}</span></div>`)
    .join('')}</div></div>`;

/* ---------------- 通用样式 ---------------- */
const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;overflow:hidden;background:#0f1419}
.page{position:relative;overflow:hidden;color:#f3eee2;
  font-family:"PingFang SC","Hiragino Sans GB","Heiti SC",sans-serif;
  background:
    radial-gradient(900px 620px at 82% 6%, rgba(194,59,46,.20), transparent 62%),
    radial-gradient(820px 560px at 4% 96%, rgba(61,107,115,.42), transparent 62%),
    linear-gradient(160deg,#0f1419 0%,#172126 55%,#0b1013 100%)}
.frame{position:absolute;inset:12px;border:1px solid rgba(229,201,148,.34);border-radius:12px;pointer-events:none}
.frame:before,.frame:after{content:"";position:absolute;width:44px;height:44px;border:2px solid #e5c994}
.frame:before{left:-2px;top:-2px;border-right:0;border-bottom:0;border-radius:12px 0 0 0}
.frame:after{right:-2px;bottom:-2px;border-left:0;border-top:0;border-radius:0 0 12px 0}
.serif{font-family:"Songti SC","STSong","Hiragino Sans GB",serif}
.mono{font-family:"SF Mono","Menlo",monospace}
.gold{color:#e5c994}.red{color:#ef6a5c}.dim{color:#a9b6ba}
.h1{font-family:"Songti SC","STSong",serif;font-weight:900;letter-spacing:1px;text-shadow:0 6px 26px rgba(0,0,0,.6)}
.kicker{font-size:13px;letter-spacing:6px;color:#e5c994;font-weight:700}
.m4{background:linear-gradient(135deg,#fbe9bd,#e5c994 46%,#b98a3e);color:#17110b;font-weight:900;
  border-radius:999px;padding:7px 20px;letter-spacing:1px;white-space:nowrap;
  box-shadow:0 10px 30px rgba(229,201,148,.38),inset 0 1px 0 rgba(255,255,255,.6)}
.pill{border:1px solid rgba(229,201,148,.6);color:#e5c994;border-radius:999px;padding:6px 14px;
  font-size:15px;font-weight:700;background:rgba(229,201,148,.08);white-space:nowrap}
.pill.r{border-color:rgba(239,106,92,.85);color:#ffab9f;background:rgba(194,59,46,.26)}
.art{position:relative;border-radius:10px;overflow:hidden;background:#111;
  box-shadow:0 20px 44px rgba(0,0,0,.62),0 0 0 1px rgba(229,201,148,.55),0 0 0 5px rgba(15,20,25,.55)}
.art img{display:block;width:100%;height:100%;object-fit:cover}
.art .tag{position:absolute;left:8px;bottom:8px;background:rgba(12,16,20,.82);border:1px solid rgba(229,201,148,.6);
  color:#f1dcae;font-size:13px;font-weight:700;padding:3px 10px;border-radius:20px}
.art .tag.tl{left:8px;top:8px;bottom:auto}
.win{background:rgba(12,17,21,.9);border:1px solid rgba(229,201,148,.42);border-radius:12px;overflow:hidden;
  box-shadow:0 26px 60px rgba(0,0,0,.7),0 0 44px rgba(229,201,148,.13)}
.win-h{display:flex;align-items:center;gap:7px;padding:8px 12px;background:linear-gradient(#202a30,#161d22);
  border-bottom:1px solid rgba(229,201,148,.24);font-size:12px;color:#93a6ab}
.win-h i{width:11px;height:11px;border-radius:50%;background:#ff5f57;box-shadow:0 0 6px rgba(255,95,87,.6)}
.win-h i:nth-child(2){background:#febc2e}.win-h i:nth-child(3){background:#28c840}
.win-h span{margin-left:6px;letter-spacing:.5px}
.code{padding:10px 12px;font-size:12.5px;line-height:21px;color:#d7e0e2}
.ln{display:flex;gap:10px;white-space:pre}
.ln em{font-style:normal;color:#4b5d63;width:20px;text-align:right;flex:none}
.c-com{color:#6f8a8f;font-style:italic}.c-str{color:#f0bd7a}.c-num{color:#f58d7d}
.c-kw{color:#ff7b6b;font-weight:700}.c-ctx{color:#7fd6cc}.c-fn{color:#8fb8ff}.c-hex{color:#e5c994}
.seal{width:64px;height:64px;flex:none;background:linear-gradient(145deg,#d5473a,#a32a1f);color:#fbf1df;border-radius:9px;
  display:grid;place-items:center;text-align:center;font-family:"Songti SC","STSong",serif;font-weight:900;font-size:22px;
  line-height:1.06;letter-spacing:2px;box-shadow:0 10px 22px rgba(194,59,46,.5),inset 0 0 0 2px rgba(255,235,205,.34)}
.chip{background:linear-gradient(135deg,rgba(229,201,148,.18),rgba(229,201,148,.05));border:1px solid rgba(229,201,148,.46);
  border-radius:10px;display:flex;align-items:center;gap:10px;padding:0 14px}
.chip b{color:#f1dcae;font-size:21px;font-weight:900;white-space:nowrap}
.chip span{color:#c3cdd0;font-size:13.5px;white-space:nowrap}
.card{background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(229,201,148,.32);
  border-radius:12px;box-shadow:0 14px 30px rgba(0,0,0,.42)}
.foot{position:absolute;left:28px;right:28px;bottom:20px;display:flex;justify-content:space-between;
  font-size:11px;letter-spacing:2px;color:rgba(243,238,226,.46)}
`;
const shell = (w, h, inner, foot = '江左补卷录 · 100% 代码排版渲染') =>
  `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="page" style="width:${w}px;height:${h}px"><div class="frame"></div>${inner}<div class="foot"><span>${foot}</span><span>MiniMax M4 · #CodeToEverything</span></div></div><script>
  Promise.all([...document.images].map(i=>i.decode().catch(()=>0))).then(()=>{document.documentElement.dataset.ready='1'});</script></body></html>`;
const art = (name, w, h, label, style = '', cls = '') =>
  `<div class="art ${cls}" style="width:${w}px;height:${h}px;${style}"><img src="/art/${name}.webp" alt=""><span class="tag">${label}</span></div>`;
const shot = (name, w, h, label, style = '') =>
  `<div class="art" style="width:${w}px;height:${h}px;${style}"><img src="/shots/${name}.png" alt=""><span class="tag">${label}</span></div>`;
const ab = (s) => `<span style="position:absolute;${s}">`;

/* ---------------- 1. B 站横版封面 1280×720 ---------------- */
const bilibili = () => shell(1280, 720, `
${ab('left:56px;top:40px;display:flex;gap:12px;align-items:center')}
  <div class="m4" style="font-size:36px">MiniMax M4</div>
  <div class="pill" style="font-size:17px">#CodeToEverything</div>
  <div class="pill r" style="font-size:17px">0 张 AI 生图</div></span>
<div class="h1" style="position:absolute;left:56px;top:142px;width:690px;font-size:49px;line-height:1.26">
  我让 <span class="gold">MiniMax M4</span> 纯写代码<br>把江苏 <span class="red">13 座城</span><br>画成一卷<span class="gold">青绿工笔</span></div>
<div style="position:absolute;left:56px;top:420px;display:flex;align-items:center;gap:16px">
  <div class="seal">江左<br>补卷</div>
  <div style="font-size:20px;line-height:1.5;color:#d9e0e2">《江左补卷录》· 12 章 13 城互动长卷<br>
  <span class="gold" style="font-weight:700">44 张 2880×1620 超清插画，全部由 Canvas 2D 代码绘制</span></div></div>
<div style="position:absolute;left:56px;top:552px;width:640px;display:grid;grid-template-columns:1fr 1fr;gap:12px">
  <div class="chip" style="height:58px"><b>12 章 13 城</b><span>一卷走完江苏</span></div>
  <div class="chip" style="height:58px"><b>44 张</b><span>2880×1620 纯代码工笔</span></div>
  <div class="chip" style="height:58px"><b>45 条</b><span>真实风物笺</span></div>
  <div class="chip" style="height:58px"><b>8 首</b><span>江南名曲</span></div></div>
${art('gs-kunqu', 540, 304, '夜雨平江古戏台 · 昆曲', 'position:absolute;left:700px;top:44px;transform:rotate(-2.4deg)')}
${art('tz-duotian', 400, 225, '兴化千垛菜花', 'position:absolute;left:668px;top:330px;transform:rotate(2deg)')}
${art('xz-finale', 380, 214, '十二城合璧终章', 'position:absolute;left:872px;top:402px;transform:rotate(-3deg)')}
${codeWin('gs-kunqu.js · Canvas 2D', clip([KUNQU[1], KUNQU[3], SS[0]], 54), '').replace('class="win ', 'style="position:absolute;left:718px;top:546px;width:500px;transform:rotate(1.2deg)" class="win ')}
`, '江左补卷录 · 参赛封面');

/* ---------------- 2. 小红书 01 主封面 750×1000 ---------------- */
const xhs01 = () => shell(750, 1000, `
${ab('left:36px;top:34px;display:flex;gap:10px;align-items:center')}
  <div class="m4" style="font-size:29px">MiniMax M4</div>
  <div class="pill" style="font-size:14px">#CodeToEverything</div>
  <div class="pill r" style="font-size:14px">0 张 AI 生图</div></span>
${art('gs-kunqu', 440, 248, '夜雨平江古戏台 · 昆曲', 'position:absolute;left:34px;top:96px;transform:rotate(-3deg)')}
${art('tz-duotian', 420, 236, '兴化千垛菜花', 'position:absolute;left:262px;top:212px;transform:rotate(2.6deg)')}
${art('xz-finale', 396, 223, '十二城合璧终章', 'position:absolute;left:44px;top:344px;transform:rotate(-1.4deg)')}
${codeWin('gs-kunqu.js', clip([KUNQU[1], KUNQU[3], KUNQU[7], SS[1]], 36), '').replace('class="win ', 'style="position:absolute;left:392px;top:436px;width:330px;transform:rotate(3deg)" class="win ')}
<div class="h1" style="position:absolute;left:36px;top:594px;width:690px;font-size:42px;line-height:1.24">
  我让 <span class="gold">MiniMax M4</span> 纯写代码，<br>把江苏 <span class="red">13 座城</span> 画成<br>一卷<span class="gold">青绿工笔</span></div>
<div style="position:absolute;left:36px;top:768px;display:flex;align-items:center;gap:14px">
  <div class="seal">江左<br>补卷</div>
  <div style="font-size:18px;line-height:1.45;color:#d9e0e2">《江左补卷录》· 12 章 13 城互动长卷<br>
  <span class="gold" style="font-weight:700">44 张 2880×1620 插画 = 44 份 Canvas 代码</span></div></div>
<div style="position:absolute;left:36px;top:848px;width:678px;display:grid;grid-template-columns:1fr 1fr;gap:10px">
  <div class="chip" style="height:46px"><b>12 章 13 城</b><span>一卷走完江苏</span></div>
  <div class="chip" style="height:46px"><b>44 张</b><span>2880×1620 纯代码工笔</span></div>
  <div class="chip" style="height:46px"><b>45 条</b><span>真实风物笺</span></div>
  <div class="chip" style="height:46px"><b>8 首</b><span>江南名曲</span></div></div>
`, '江左补卷录 · 小红书 01');

/* ---------------- 3. 小红书 02 代码→工笔 ---------------- */
const xhs02 = () => shell(750, 1000, `
<div class="kicker" style="position:absolute;left:34px;top:30px">CODE → GONGBI ART</div>
<div class="h1" style="position:absolute;left:34px;top:54px;width:690px;font-size:30px;line-height:1.3">
  <span class="red">0 次生图模型！</span>纯 JS Canvas 代码<br>怎么“画”出青绿山水？</div>
<div style="position:absolute;left:32px;top:146px;width:686px">
  ${codeWin('scripts/art-renderer/scenes/gs-kunqu.js · tz-duotian.js', [
    ...clip([KUNQU[0], KUNQU[1], KUNQU[2], KUNQU[3], KUNQU[4], KUNQU[5], KUNQU[7], KUNQU[9], SS[0], SS[1], DUOTIAN[1], DUOTIAN[3]], 78),
  ])}
</div>
<div style="position:absolute;left:32px;top:446px;width:686px;height:74px;display:flex;align-items:center;gap:8px">
  <div class="flow">MiniMax M4<br><b>编写 Canvas 2D 代码</b></div><div class="arr">▶</div>
  <div class="flow">Headless Chrome<br><b>1.5× 超采样</b></div><div class="arr">▶</div>
  <div class="flow">零模糊输出<br><b>2880×1620 WebP</b></div></div>
<div style="position:absolute;left:32px;top:534px;width:686px;display:grid;grid-template-columns:1fr 1fr;gap:12px">
  ${art('gs-kunqu', 337, 198, '夜雨昆曲戏台 · 42 层灯笼光晕')}
  ${art('yz-lacquer', 337, 198, '扬州点螺漆器 · 螺钿描金')}
  ${art('tz-duotian', 337, 198, '兴化千垛 · 透视水网')}
  ${art('yc-crane', 337, 198, '盐城丹顶鹤 · 湿地晨雾')}
</div>
<style>
.flow{flex:1;height:74px;border-radius:10px;border:1px solid rgba(229,201,148,.55);display:grid;place-items:center;text-align:center;
  font-size:13px;color:#b9c4c7;line-height:1.35;background:linear-gradient(135deg,rgba(229,201,148,.2),rgba(229,201,148,.05));
  box-shadow:0 0 24px rgba(229,201,148,.16)}
.flow b{font-size:16px;color:#f6e3b6}
.arr{color:#e5c994;font-size:16px;text-shadow:0 0 12px rgba(229,201,148,.8)}
</style>
`, '江左补卷录 · 小红书 02');

/* ---------------- 4. 小红书 03 四大文脉 ---------------- */
const REGION = (name, color, hex, tag, a, b, la, lb, craft) => `
<div style="height:190px;border-left:8px solid ${color};padding-left:14px;display:flex;flex-direction:column;justify-content:space-between">
  <div style="display:flex;align-items:center;gap:12px;height:40px">
    <div style="width:38px;height:38px;border-radius:7px;background:${color};display:grid;place-items:center;
      font-family:'Songti SC',serif;font-weight:900;font-size:20px;color:#fbf1df;box-shadow:0 6px 14px rgba(0,0,0,.45)">${name[0]}</div>
    <div class="serif" style="font-size:27px;font-weight:900;color:#f6e3b6">${name}<span style="font-size:15px;color:${color};margin-left:8px;font-family:'PingFang SC'">${tag} ${hex}</span></div>
    <div style="margin-left:auto;font-size:13.5px;color:#c3cdd0">${craft}</div>
  </div>
  <div style="display:flex;gap:12px">${art(a, 333, 134, la)}${art(b, 333, 134, lb)}</div>
</div>`;
const xhs03 = () => shell(750, 1000, `
<div class="kicker" style="position:absolute;left:34px;top:30px">FOUR CULTURAL VEIN</div>
<div class="h1" style="position:absolute;left:34px;top:54px;width:690px;font-size:30px;line-height:1.3">
  一江一运河 · 江苏四大文脉<br><span class="gold">的色彩与风物</span></div>
<div style="position:absolute;left:32px;top:144px;width:686px;display:flex;flex-direction:column;gap:12px">
  ${REGION('金陵', '#b07a3a', '#b07a3a', '赭金', 'jl-qinhuai', 'zj-jinshan', '南京 · 秦淮灯彩', '镇江 · 金山慈寿塔', '非遗：云锦 · 秦淮灯彩 · 镇江香醋')}
  ${REGION('吴韵', '#3d6b73', '#3d6b73', '青黛', 'gs-pingjiang', 'wx-xiju', '苏州 · 平江雨巷', '无锡 · 清名桥月夜', '非遗：苏绣 · 昆曲 · 宜兴紫砂')}
  ${REGION('淮扬', '#5f8a5a', '#5f8a5a', '竹青', 'yz-shouxihu', 'yc-wetland', '扬州 · 瘦西湖五亭桥', '盐城 · 红海滩潮汐树', '非遗：雕版 · 扬州漆器 · 蓝印花布')}
  ${REGION('楚汉', '#8e3b2e', '#8e3b2e', '玄赤', 'hz-xichu', 'xz-yunlong', '宿迁 · 项王故里', '徐州 · 云龙湖落日', '风物：汉画像石 · 汉兵马俑 · 项王故里')}
</div>
`, '江左补卷录 · 小红书 03');

/* ---------------- 5. 小红书 04 交互与考据 ---------------- */
const FEAT = (n, t, d) => `<div class="card" style="padding:12px 14px;height:132px">
  <div style="display:flex;align-items:baseline;gap:8px"><b class="gold" style="font-size:24px;font-weight:900">${n}</b><span style="font-size:18px;font-weight:800">${t}</span></div>
  <div style="margin-top:6px;font-size:13.5px;line-height:1.55;color:#c3cdd0">${d}</div></div>`;
const xhs04 = () => shell(750, 1000, `
<div class="kicker" style="position:absolute;left:34px;top:30px">INTERACTIVE · VERIFIED</div>
<div class="h1" style="position:absolute;left:34px;top:54px;width:690px;font-size:30px;line-height:1.3">
  不止能看画：听曲、翻书、查真迹<br><span class="gold">点亮十三城</span></div>
${shot('final-home-desktop', 686, 316, '卷首 · 十二城全启', 'position:absolute;left:32px;top:144px')}
${shot('final-ch06-yz', 337, 200, '第六章 · 扬州点螺', 'position:absolute;left:32px;top:472px')}
${shot('final-map-all13', 337, 200, '江苏水脉图 · 13 城 12 印', 'position:absolute;left:381px;top:472px')}
<div style="position:absolute;left:32px;top:688px;width:686px;display:grid;grid-template-columns:1fr 1fr;gap:12px">
  ${FEAT('45 条', '行内风物笺', '大都会恽寿平公版真迹、维基实测出处，逐条可点开核对')}
  ${FEAT('8 首', '公版名曲', '真人演奏古琴二胡、江南丝竹与古陶埙')}
  ${FEAT('真实音效', '翻书与叩击', '公版真实翻书声 + 物理建模红木点击声')}
  ${FEAT('离线双击', '繁简一键切换', '单文件 HTML，无网也能完整游玩')}
</div>
`, '江左补卷录 · 小红书 04');

/* ---------------- 6. 小红书 05 终章与海报 ---------------- */
const END = (t, d) => `<div style="display:flex;gap:10px;align-items:baseline"><b class="serif gold" style="font-size:21px;font-weight:900;width:104px;flex:none">${t}</b><span style="font-size:13.5px;color:#c3cdd0;line-height:1.45">${d}</span></div>`;
const xhs05 = () => shell(750, 1000, `
<div class="kicker" style="position:absolute;left:34px;top:30px">FINALE · YOUR OWN SCROLL</div>
<div class="h1" style="position:absolute;left:34px;top:54px;width:690px;font-size:30px;line-height:1.3">
  走完十二城，一键生成<br><span class="gold">你的专属江苏游历长卷</span></div>
${art('xz-finale', 686, 386, '终章《江左风物图》· 云锦包首 → 宋锦隔水 → 十三城合璧', 'position:absolute;left:32px;top:140px', 'wide')}
<div class="card" style="position:absolute;left:32px;top:540px;width:414px;height:404px;padding:16px 18px">
  <div style="font-size:19px;font-weight:800;color:#f6e3b6;margin-bottom:10px">五大分支结局 · 你的选择</div>
  <div style="display:flex;flex-direction:column;gap:16px">
    ${END('一纸之托', '受托补卷，原样归还')}
    ${END('修旧如旧', '以古法补全残卷')}
    ${END('推陈出新', '新笔入古卷，另开一脉')}
    ${END('两可之间', '留白不补，把判断交给读者')}
    ${END('补卷未完', '卷终而事未竟，余响待续')}
  </div>
  <div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(229,201,148,.28);font-size:13.5px;line-height:1.55;color:#c3cdd0">
    <b class="gold">跨章回响</b>：前面每一章的取舍，都会改写终章的落款与印记。</div>
</div>
${shot('final-poster-desktop', 258, 376, '', 'position:absolute;left:460px;top:540px')}
<div style="position:absolute;left:460px;top:922px;width:258px;text-align:center;font-size:11.5px;color:#a9b6ba">客户端实时 Canvas 渲染<br><b class="gold">1200×2100 宣纸海报</b></div>
`, '江左补卷录 · 小红书 05');

/* ---------------- 7. 小红书 06 复盘与开源 ---------------- */
const STAT = (v, u, d) => `<div class="card" style="width:161px;height:116px;padding:12px 12px;text-align:center">
  <div class="gold" style="font-size:34px;font-weight:900;line-height:1.05">${v}<span style="font-size:15px">${u}</span></div>
  <div style="margin-top:8px;font-size:13px;color:#c3cdd0;line-height:1.4">${d}</div></div>`;
const PIT = (n, t, d) => `<div class="card" style="height:118px;padding:12px 16px;display:flex;gap:14px;align-items:center">
  <div style="width:46px;height:46px;flex:none;border-radius:50%;background:linear-gradient(145deg,#d5473a,#a32a1f);display:grid;place-items:center;
    font-size:20px;font-weight:900;color:#fbf1df">${n}</div>
  <div><div style="font-size:17px;font-weight:800;color:#f6e3b6">${t}</div>
  <div style="margin-top:5px;font-size:13.5px;line-height:1.5;color:#c3cdd0">${d}</div></div></div>`;
const xhs06 = () => shell(750, 1000, `
<div class="kicker" style="position:absolute;left:34px;top:30px">DEV RETRO · OPEN SOURCE</div>
<div class="h1" style="position:absolute;left:34px;top:54px;width:690px;font-size:30px;line-height:1.3">
  用 <span class="gold">MiniMax M4</span> 一口气<br>做完 12 章的真实体验</div>
<div style="position:absolute;left:32px;top:144px;width:686px;display:flex;gap:14px">
  ${STAT('44', ' 张', '纯代码超清插画')}${STAT('64/64', '', '自动化单测全绿')}${STAT('≈¥60', '', '12 章实测成本')}${STAT('0', ' 次', '生图/视频模型调用')}
</div>
<div style="position:absolute;left:32px;top:276px;width:686px;display:flex;flex-direction:column;gap:12px">
  ${PIT('①', '画面偏糊 → 1.5× 超采样', '初版带模糊滤镜发灰；改 1.5× 设备像素超采样并去掉模糊滤镜，秒变锐利。')}
  ${PIT('②', '昭关石塔负半径报错', 'ctx.arc 遇负半径直接中断渲染；M4 自己抓控制台堆栈定位，秒修。')}
  ${PIT('③', '82.7MB 单文件离线直开', '一键打包成单个 HTML，双击即可完整游玩，无需服务器。')}
</div>
<div class="card" style="position:absolute;left:32px;top:670px;width:686px;height:280px;padding:18px 22px;
  border-color:rgba(229,201,148,.7);box-shadow:0 18px 40px rgba(0,0,0,.5),0 0 40px rgba(229,201,148,.14)">
  <div style="display:flex;align-items:center;gap:12px">
    <div class="m4" style="font-size:24px">MiniMax M4</div>
    <div class="pill" style="font-size:14px">#CodeToEverything</div>
    <div class="seal" style="margin-left:auto;width:52px;height:52px;font-size:18px">江左<br>补卷</div>
  </div>
  <div style="margin-top:14px;display:flex;flex-direction:column;gap:9px">
    <div style="display:flex;gap:12px;align-items:baseline"><span class="gold" style="width:76px;flex:none;font-size:14px">开源仓库</span>
      <span class="mono" style="font-size:21px;font-weight:700;color:#f6e3b6">github.com/liscuta/jiangsu-scroll</span></div>
    <div style="display:flex;gap:12px;align-items:baseline"><span class="gold" style="width:76px;flex:none;font-size:14px">在线试玩</span>
      <span class="mono" style="font-size:21px;font-weight:700;color:#f6e3b6">liscuta.github.io/jiangsu-scroll</span></div>
    <div style="display:flex;gap:12px;align-items:baseline"><span class="gold" style="width:76px;flex:none;font-size:14px">架构致谢</span>
      <span style="font-size:15px;color:#d9e0e2">Fork 并致谢开源项目 <b class="mono gold">rockbenben/shanhe-14</b>（《山河十四年》）</span></div>
  </div>
  <div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(229,201,148,.3);display:flex;gap:10px">
    <div class="pill" style="font-size:14px">#MiniMaxM4</div><div class="pill" style="font-size:14px">#CodeToEverything</div><div class="pill r" style="font-size:14px">#VibeFriends</div>
  </div>
</div>
`, '江左补卷录 · 小红书 06');

/* ---------------- 渲染管线 ---------------- */
const PAGES = [
  { name: 'cover-bilibili-16x9', w: 1280, h: 720, html: bilibili() },
  { name: 'xhs-01-cover', w: 750, h: 1000, html: xhs01() },
  { name: 'xhs-02-code-to-art', w: 750, h: 1000, html: xhs02() },
  { name: 'xhs-03-four-regions', w: 750, h: 1000, html: xhs03() },
  { name: 'xhs-04-interactive', w: 750, h: 1000, html: xhs04() },
  { name: 'xhs-05-finale-poster', w: 750, h: 1000, html: xhs05() },
  { name: 'xhs-06-review', w: 750, h: 1000, html: xhs06() },
];
const MIME = { '.webp': 'image/webp', '.png': 'image/png', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const page = PAGES.find((p) => '/' + p.name === u);
  if (page) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); return res.end(page.html); }
  const file = u.startsWith('/art/') ? path.join(ART, path.basename(u))
    : u.startsWith('/shots/') ? path.join(SHOTS, path.basename(u))
    : u === '/' ? null : path.join(OUT, path.basename(u));
  if (!file || !fs.existsSync(file)) { res.writeHead(404); return res.end('404 ' + u); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
});
const run = (bin, args) => new Promise((resolve, reject) => {
  const p = spawn(bin, args, { stdio: ['ignore', 'pipe', 'pipe'] });
  let err = '';
  p.stderr.on('data', (d) => (err += d));
  p.on('close', (code) => (code === 0 ? resolve(err) : reject(new Error(`exit ${code}: ${err.slice(-600)}`))));
});
const dims = (f) => new Promise((resolve) => {
  const p = spawn('/usr/bin/sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', f]);
  let o = '';
  p.stdout.on('data', (d) => (o += d));
  p.on('close', () => { const w = /pixelWidth: (\d+)/.exec(o), h = /pixelHeight: (\d+)/.exec(o); resolve(w && h ? [+w[1], +h[1]] : [0, 0]); });
});

fs.mkdirSync(OUT, { recursive: true });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const only = process.argv.slice(2);
const results = [];
for (const pg of PAGES) {
  if (only.length && !only.some((o) => pg.name.includes(o))) continue;
  const tmp = path.join(os.tmpdir(), `promo-${pg.name}.html`);
  fs.writeFileSync(tmp, pg.html);
  const outFile = path.join(OUT, `${pg.name}.png`);
  if (fs.existsSync(outFile)) fs.unlinkSync(outFile);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'promo-chrome-'));
  await run(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
    `--window-size=${pg.w},${pg.h}`, `--user-data-dir=${profile}`, '--virtual-time-budget=20000',
    '--run-all-compositor-stages-before-draw', `--screenshot=${outFile}`, `http://127.0.0.1:${port}/${pg.name}`]);
  fs.rmSync(profile, { recursive: true, force: true });
  const [pw, ph] = await dims(outFile);
  const kb = Math.round(fs.statSync(outFile).size / 1024);
  const ok = pw === pg.w * 2 && ph === pg.h * 2;
  results.push({ name: pg.name, px: `${pw}×${ph}`, kb, ok });
  console.log(`${ok ? '✔' : '✘'} ${pg.name}.png  ${pw}×${ph}  ${kb}KB`);
}
server.close();
const bad = results.filter((r) => !r.ok);
if (bad.length) { console.error('尺寸不符：', bad.map((b) => b.name).join(', ')); process.exit(1); }
console.log(`全部 ${results.length} 张渲染完成 → ${path.relative(process.cwd(), OUT)}`);
