# 《江左补卷录》创作圣经

> 状态：v0.1（按计划推荐默认定稿；用户对 6 个开放问题未作答，全部取推荐项）
> 引擎：浮生长卷 v2（承袭 shanhe-14，新增主题 / 风物笺 / 氛围 / 地图）

## 0. 按推荐默认的决定

| 项 | 决定 |
| --- | --- |
| 主线 | A《江左补卷录》：当代南京青年古书画修复师，补全一幅虚构的清代长卷《江左风物图》 |
| 体量 | 全本 12 章覆盖 13 市；本轮只做「卷首 + 第一章（南京）」，余章只进本表与卷首路线 |
| 画风 | 新中式青绿工笔 · 宣纸淡金 |
| 素材 | 叙事插画与金箔示意图改为 MiniMax-M4 纯代码程序化渲染（Canvas 2D，空镜见人的新中式青绿工笔，源码在 `scripts/art-renderer/`，`npm run render:art` 可复跑），未使用 AI 生图模型；实拍/文物取 Wikimedia Commons 并逐张核验许可；环境声取公有领域/CC0 素材经 ffmpeg 混音 |
| 位置 | `jiangsu-scroll/`，shanhe-14 只读 |
| 载体 | 桌面宽屏优先，兼顾手机；分享海报留到 Step 6 |

## 1. 主线

「金陵古籍书画修复所」（虚构）收到沈奶奶（虚构）捐来的一卷残画：《江左风物图》，清代画师顾缃（**虚构人物**）所绘，原本十二段，每段一处江苏风物。卷首「金陵」一段完好，其余十一段或残、或佚。题跋写着「十二处风物，一处一匠，补卷须得亲到」。

「你」是修所里最年轻的修复师。每一章：去一座城，遇一位守艺人，补一段画；每次补法都是一次选择——

- **修旧如旧**（flag：`复古`）：严守原貌，笔笔有据。
- **推陈出新**（flag：`新意`）：在缺处写下今人的笔意。
- **人情**（flag：`受托`）：接过沈奶奶孙女托付的那封信，把一段家事也带上路。

核心价值冲突：修旧如旧，还是推陈出新。没有标准答案，结局只回应「你是什么样的修复师」。

**虚构声明**：《江左风物图》、顾缃、沈奶奶、周师傅等人物与修复所均为虚构；文中的风物、非遗、地名、史实取自真实记载，并随文附出处。

## 2. 章节与城市表

| 章 | 城市 | 文脉 region | 印文 | 氛围 | 主色 | 风物笺候选（4–6 个） |
| --- | --- | --- | --- | --- | --- | --- |
| ch01 | 南京 | jinling | 金陵 | leaves | #b07a3a | 云锦、明城墙、秦淮灯彩、金箔锻制、盐水鸭 |
| ch02 | 苏州 | wuyun | 姑苏 | rain | #3d6b73 | 苏绣、宋锦、昆曲、桃花坞年画、园林 |
| ch03 | 无锡 | wuyun | 梁溪 | mist | #4a7a86 | 惠山泥人、紫砂（宜兴）、太湖、锡剧 |
| ch04 | 常州 | wuyun | 龙城 | none | #6a7f6a | 梳篦、常州画派、天目湖 |
| ch05 | 镇江 | jinling | 京口 | mist | #7a8a8a | 镇江香醋、金山寺、西津渡 |
| ch06 | 扬州 | huaiyang | 广陵 | petals | #5f8a5a | 瘦西湖、雕版印刷、漆器、淮扬菜、扬州评话 |
| ch07 | 泰州 | huaiyang | 海陵 | none | #7c9266 | 溱潼会船、泰州学派、里下河 |
| ch08 | 南通 | huaiyang | 崇川 | none | #6b8aa0 | 蓝印花布、南通风筝、张謇与近代实业 |
| ch09 | 盐城 | huaiyang | 瓢城 | mist | #8a9a7a | 盐业史、丹顶鹤、湿地 |
| ch10 | 淮安 | huaiyang | 淮阴 | none | #7a8f70 | 漕运、淮扬菜源流、清口枢纽 |
| ch11 | 连云港 / 宿迁 | chuhan | 海州 | none | #7f6a58 | 云台山、花果山传说、项王故里、双沟酒 |
| ch12 | 徐州 | chuhan | 彭城 | dust | #8e3b2e | 汉画像石、汉兵马俑、云龙湖、徐州菜 |

> 十二章覆盖十三市：连云港、宿迁合为第十一章（海州 → 项王故里一线）。

## 3. Flag 与回响（全书骨架，ch01 先落地 3 个）

| Flag | 来源 | 含义 | 回响兑现（后续章） |
| --- | --- | --- | --- |
| 复古 | ch01 b4 | 请周师傅照古纹复织 | ch02 苏绣：绣娘问你「你信古法，还是信手」 |
| 新意 | ch01 b4 | 请周师傅为它织一段新纹 | ch06 扬州：漆器匠人看出你补笔里的今意 |
| 受托 | ch01 b6 | 应下沈家孙女那封信 | ch02 送信；终章结局分化 |
| 其余 flag | 待后续章 | 见各章细纲 | — |

结局（定稿 5 个，ch01 只含前述 2 个占位）：
1. 修旧如旧：`复古 & !新意` 向
2. 推陈出新：`新意 & !复古` 向
3. 一纸之托：`受托`
4. 两可之间：`复古 & 新意`
5. 兜底：「补卷未完」

## 4. 视觉圣经

设计令牌：

- `--paper #f3eee2`（宣纸）、`--ink #22201c`（松烟）、`--seal #a8322a`（朱砂）
- 四大文脉主色：金陵赭金 `#b07a3a`、吴韵青黛 `#3d6b73`、淮扬竹青 `#5f8a5a`、楚汉玄赤 `#8e3b2e`
- 切章时 `--accent` 以 1.2s 过渡到本章主色。

**插画风格锁（逐张原样追加到 prompt 末尾）**：

> Contemporary Chinese gongbi painting in the blue-green landscape tradition (新中式青绿工笔): fine ink outlines, mineral azurite blue and malachite green washes, warm ochre and pale gold accents, soft warm light, aged xuan paper texture with subtle silk sheen, elegant cinematic wide 16:9 composition, generous negative space, calm refined atmosphere. Setting is present-day Nanjing, Jiangsu: grey Ming city-wall bricks, white walls and dark tiles of Jiangnan, plane trees. All people are East Asian Chinese in tasteful modern clothing; the protagonist is seen only from behind or as hands. Absolutely no text, no letters, no Chinese characters, no seals, no signature, no watermark. No Japanese or Korean architecture or dress.

主角呈现规则：主角只露背影或双手，保住第二人称的代入。

## 5. 文风

第二人称，克制，具体。知识靠人物动作与物件带出，深度介绍放进「风物笺」；不说教，不堆形容词，不写百科腔。

## 6. 双轨画面

- **叙事插画**：风格锁统一、虚构场景。
- **实证影像**：Wikimedia Commons 公版/CC 实拍与文物，逐张核验许可，署名随图；找不到合规图时用本作的「程序化代码渲染画作（非实拍）」并如实标注。
- 诚实三原则沿用：查证不到的宁缺；署名如实；配不上的留白。
