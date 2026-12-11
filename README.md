# 《江左补卷录》— 江苏十三城互动风物长卷

> **全程核心代码与 44 张 `2880×1620` 新中式青绿工笔插画均由 MiniMax M4 纯代码生成与渲染（零 AI 生图模型、零视频模型）｜Fork 并致谢开源项目 [`rockbenben/shanhe-14`](https://github.com/rockbenben/shanhe-14)**

[![在线试玩](https://img.shields.io/badge/在线试玩-GitHub%20Pages-b07a3a?style=flat-square)](https://liscuta.github.io/jiangsu-scroll/)
[![许可](https://img.shields.io/badge/license-MIT-22201c?style=flat-square)](#许可与素材声明)
[![MiniMax M4](https://img.shields.io/badge/核心代码-MiniMax%20M4%20纯代码-a8322a?style=flat-square)](#代码与效果验真指南一键复现)

- 在线试玩：<https://liscuta.github.io/jiangsu-scroll/>
- 仓库地址：<https://github.com/liscuta/jiangsu-scroll/>
- **MiniMax M4 全程开发与纯代码渲染留痕证据**：[`docs/m4-evidence/DEVELOPMENT-LOG.md`](docs/m4-evidence/DEVELOPMENT-LOG.md)（47 次真实执行明细 · 5 张留痕证据图 · 每条记录附 `rawLogSha256` 可溯源）
- **一键独立验真**（clone 后无需原始日志、无需网络）：`node scripts/verify-m4-evidence.mjs`

故事是虚构的，风物是真的。你是南京一位年轻的古书画修复师，要补全一幅残缺的清代长卷《江左风物图》，沿长江与京杭大运河走遍江苏十三城，每到一处，遇一位守艺人，补一段画，也做出自己的选择。

---

## 一、核心特色概览

| 维度 | 规模与实现 |
| --- | --- |
| 剧情结构 | **12 章 · 13 城 · 125 拍 DAG**（含分支、汇合与多结局，结局可达性由单测保证） |
| 叙事插画 | **44 张 `2880×1620` 新中式青绿工笔** + 5 张风物示意图，全部由 **MiniMax M4 编写的纯 Canvas 2D JavaScript 代码离线渲染**，零 AI 生图模型 |
| 风物笺 | **45 条**行内风物笺，每条附百科出处；40 张为真迹/文物/实拍（Wikimedia Commons，CC0 / 公有领域 / CC BY / CC BY-SA） |
| 声音 | **8 首真人演奏江南/传统名曲 BGM**（古琴《醉渔唱晚》《阳关三叠》《平沙落雁》、二胡《二泉映月》《江河水》、丝竹《雨打芭蕉》《连环扣》、古陶埙独奏）+ 翻书 / 点击音效 |
| 分享 | 客户端 Canvas 实时绘制 **`1200×2100` 江苏游历海报**（水脉图、十三城朱印、补卷手记、生成日期） |
| 离线 | **82.7 MB 单文件离线 HTML**，双击即玩，无需服务器与网络 |
| 交互 | 四大文脉动态主题、行内风物笺抽屉、江苏水脉图、粒子氛围、简繁切换、览图模式、图鉴与回顾 |

---

## 二、开源致谢与演进对比

本作的**互动阅读引擎骨架与克制叙事美学参考并 Fork 自开源项目
[`rockbenben/shanhe-14`（《山河十四年》）](https://github.com/rockbenben/shanhe-14)**，在此向原作者致以诚挚谢意——没有它的静态纯前端阅读骨架，就没有本作的起点。

**沿用 / 参考的骨架**

- 纯静态前端（React + TypeScript + Vite），无后端、无数据库，构建产物可直接托管
- 以「拍」为单位的线性叙事推进 + 选择点分支模型
- 克制的新中式排版：宣纸底、松烟墨、朱砂印、竖排标题
- 本地进度存储与「继续 / 重新开始」入口

**本作在其之上原创新增（浮生长卷 v2）**

| 新增能力 | 说明 |
| --- | --- |
| 江苏十三城 12 章全新剧情 | 原创虚构主线《江左风物图》修复故事，125 拍 DAG，多结局 |
| 四大文脉动态主题 | `--accent` 随章节切换并平滑过渡，CSS `@property` 注册 |
| 行内风物笺抽屉 | 正文内 `[[id\|词]]` 标记，点开即抽屉，阅读不打断 |
| 江苏水脉图 | 长江 / 京杭大运河 / 湖泊 SVG 地图，按进度点亮城市 |
| 粒子氛围 | Canvas 粒子层，随章节切换氛围参数 |
| 纯代码青绿工笔渲染器 | `scripts/art-renderer/`：44 张 `2880×1620` 插画全部由 Canvas 2D 代码绘制 |
| 多曲目江南 BGM | 8 首真人演奏传统名曲 + `scripts/build-audio.py` 响度标准化 |
| 客户端高清游历海报 | `src/ui/PosterGenerator.ts`，`1200×2100` Canvas 海报，一键下载 |
| 单文件离线打包 | `scripts/build-single-html.mjs`，素材内嵌为惰性脚本 |

---

## 三、代码与效果验真指南（一键复现）

环境：Node 22（`^22.12.0 || ^24.0.0 || >=26.0.0`）。

```bash
# 1) 安装与本地开发
npm install && npm run dev

# 2) 单元测试（64 项全绿：DAG 校验、结局可达性、海报渲染等）
npm test

# 3) 资产与许可反向核验（全量 12 章 / 125 拍 / 45 条风物笺 / 封面与音频许可）
npm run audit

# 4) 纯代码重渲 44 张 2880×1620 工笔插画 —— 验证「0 AI 生图」
npm run render:art

# 5) 构建普通静态站（dist/）与单文件离线 HTML（dist-single/）
npm run build
npm run build:single
```

想验证「插画确由代码生成」：打开 `scripts/art-renderer/`，随意改动某张插画的笔触参数后重跑 `npm run render:art`，对应图片即刻变化；整个过程没有任何生图模型调用。

---

## 四、实测开发复盘摘要

- **执行记录**：全本开发由 `mcode (MiniMax-M4)` 驱动，累计 **43+ 次执行记录**完成剧情、插画渲染器、风物笺、音频管线、海报与打包。
- **成本实测**：全本开发 + 插画渲染 API 实测约 **¥60 人民币**。
- **模型使用**：核心代码与全部插画由 **MiniMax M4** 生成与渲染；**未调用任何 AI 生图模型或视频生成模型**。
- **素材许可**：实拍与文物图片、BGM 录音的作者与许可逐条汇总于 [`public/covers/CREDITS.md`](public/covers/CREDITS.md)；插画与示意图一律标注「程序化代码渲染（非实拍）」。

---

## 五、目录结构

```
src/
  stories/           12 章剧情数据（Zod 校验）
  engine/            叙事引擎（拍推进、选择、结局、进度存储）
  ui/                首页 / 阅读器 / 风物笺 / 水脉图 / 海报 / 关于页
  assets/art/        44 张 2880×1620 渲染成品（webp）
scripts/
  art-renderer/      纯 Canvas 2D 青绿工笔渲染器（npm run render:art）
  audit-assets.mts   资产与许可反向核验（npm run audit）
  build-audio.py     BGM 响度标准化
  build-single-html.mjs  单文件离线打包（npm run build:single）
public/covers/       风物笺实拍与 CREDITS.md
tests/               DAG / 结局可达性 / 海报渲染单测
```

---

## 许可与素材声明

- 本作代码以 **MIT** 许可开源。
- 虚构声明：《江左风物图》、画师顾缃、沈奶奶与沈昭、周师傅、老郑，以及「金陵古籍书画修复所」，均为虚构；非遗项目、地名、史实、风物取自真实记载并随文附出处。
- 影像与音频素材版权归各自作者所有，许可详见 `public/covers/CREDITS.md`。
- 再次致谢开源项目 [`rockbenben/shanhe-14`](https://github.com/rockbenben/shanhe-14)。
