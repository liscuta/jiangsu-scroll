# 影像与声音署名

本作的实拍影像取自 Wikimedia Commons，逐张核验许可（仅用 CC0 / 公有领域 / CC BY / CC BY-SA）；程序化代码渲染的画作一律如实标注为「非实拍」。
下载与核验记录见 `scripts/_credits_log.json`，开发期工具见 `scripts/fetch_commons.py`、`scripts/commons_search.py`。

## 章封

| 文件 | 内容 | 作者 | 许可 | 文件页 |
| --- | --- | --- | --- | --- |
| `ch01.jpg` | 南京明城墙（第一章章封与卷首切片） | Gary Todd | CC0 | https://commons.wikimedia.org/wiki/File:Nanjing_City_Wall_(10150679504).jpg |
| `ch02.jpg` | 苏州狮子林（第二章章封） | Jakub Hałun | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:20090905_Suzhou_Lion_Grove_Garden_4515.jpg |

## 风物笺配图

| 文件 | 内容 | 作者 | 许可 | 文件页 |
| --- | --- | --- | --- | --- |
| `cx-yunjin.jpg` | 南京云锦大花楼木织机 | KongFu Wang | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Nanjing_Brocade_Loom.jpg |
| `cx-wall.jpg` | 南京明城墙带铭文的城砖 | Gary Todd | CC0 | https://commons.wikimedia.org/wiki/File:Nanjing_City_Wall_Brick_with_Maker%27s_Mark_(10150866525).jpg |
| `cx-lantern.jpg` | 秦淮灯会 | Zhou Guanhuai | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Qinhuai_Lantern_Fair_2017.jpg |
| `cx-duck.jpg` | 南京盐水鸭 | Suginami | CC0 | https://commons.wikimedia.org/wiki/File:YanShuiYa_product(Nanjing_Salted_Duck).jpg |
| `cx-suxiu.jpg` | 清雍正朝袍（苏州织造局绣制，Peabody Essex Museum 藏） | Daderot | 公有领域 | https://commons.wikimedia.org/wiki/File:Court_robe_with_dragons_and_clouds,_China,_embroidery_by_Imperial_Silk_Manufactory,_Suzhou,_tailoring_by_Imperial_Workshop,_Beijing,_Yongzheng_period,_1723-1735_AD,_silk_-_Peabody_Essex_Museum_-_DSC07916.jpg |
| `cx-yuanlin.jpg` | 苏州网师园（苏州古典园林） | xiquinhosilva | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Master_of_the_Nets_Garden_(53682394088).jpg |
| `cx-taohuawu.jpg` | 清晚期桃花坞木版年画《武松血溅鸳鸯楼》 | 佚名（清末刻本） | 公有领域 | https://commons.wikimedia.org/wiki/File:%E6%B8%85%E6%99%9A%E6%9C%9F%E6%A1%83%E8%8A%B1%E5%9D%9E%E6%9C%A8%E7%89%88%E5%B9%B4%E7%94%BB_%E6%AD%A6%E6%9D%BE%E8%A1%80%E6%BA%85%E9%B8%B3%E9%B8%AF%E6%A5%BC.jpg |
| `cx-kunqu.jpg` | 昆曲演出（苏州） | Hugh Llewelyn | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Kunqu_Opera,_Suzhou_(50652659992).jpg |

> CC BY-SA 图（`cx-yunjin.jpg`、`cx-lantern.jpg`）在 Wikimedia Commons 原图基础上仅缩放为 ≤1920 宽，未作其他改动；如需再分发，请沿用相同许可并保留署名。

## 程序化代码渲染画作（非实拍）

以下 6 张 2880×1620 插画（`cx-gold.webp` 以及 `src/assets/art/jl-*.webp` 共 6 张）均由 MiniMax-M4 编写 `scripts/art-renderer/` 下的纯代码渲染生成：Canvas 2D 程序化绘制新中式青绿工笔画面，离线截图后转 WebP，**未使用任何 AI 生图模型**，也非实拍。渲染源码可复跑：`npm run render:art`。各张的 `n` / `slug` / `source` 记录见 `scripts/_art_jobs.json`。

| 文件 | 内容 | 来源 |
| --- | --- | --- |
| `cx-songjin.webp` | 苏州宋锦与桃花坞梨木雕版案头。Commons 上未找到可用的宋锦实拍，故以本作插画 `gs-songjin` 作示意；该文件与 `src/assets/art/gs-songjin.webp` 字节一致，风物笺内标注「程序化青绿工笔代码渲染（非实拍）」 | 本作插画（MiniMax-M4 纯代码渲染，源码 `scripts/art-renderer/scenes/gs-songjin.js`） |
| `cx-gold.webp` | 金箔锻制案头。Commons 上未找到可用的南京金箔实拍，故以本作插画 `jl-gold` 作示意；该文件与 `src/assets/art/jl-gold.webp` 字节一致，风物笺内标注「程序化青绿工笔代码渲染（非实拍）」 | 本作插画（MiniMax-M4 纯代码渲染，源码 `scripts/art-renderer/scenes/jl-gold.js`） |

故事叙事插画 `src/assets/art/jl-*.webp` 共 6 张（jl-studio、jl-loom、jl-wall、jl-qinhuai、jl-gold、jl-note），同为 MiniMax-M4 纯代码渲染，源码分别位于 `scripts/art-renderer/scenes/<slug>.js`，清单见 `scripts/_art_jobs.json`。

## 音乐与音效

全站 BGM 为江南传统名曲的真人演奏录音（节选并做柔化与响度标准化）；翻书声取自公有领域真实录音；点击声为本作物理建模合成。构建脚本：`scripts/build-audio.py`（numpy + scipy + ffmpeg，可复跑）。

| 文件 | 内容 | 素材来源与许可 |
| --- | --- | --- |
| `ch01.mp3` | 全站 / 首章 BGM：古琴《醉渔唱晚》节选（原曲 0–141 秒，立体声 160kbps / 44.1kHz，`loudnorm=I=-22:TP=-2:LRA=9` 两遍线性标准化，首尾各 2.5 秒淡入淡出可循环；40Hz 高通 + 8.5kHz 低通柔化，未改动旋律与演奏） | 演奏与录音：CharlieHuang · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Guqin-Zuiyu_Changwan.ogg |
| `ch02.mp3` | 第二章《姑苏绣影》BGM：古琴《阳关三叠》节选（原曲 0–129.6 秒，立体声 160kbps / 44.1kHz，`loudnorm=I=-22:TP=-2:LRA=9` 两遍线性标准化，首尾各 2.5 秒淡入淡出可循环；40Hz 高通 + 8.5kHz 低通柔化，未改动旋律与演奏） | 演奏与录音：CharlieHuang · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Guqin-Yangguan_Sandie.ogg |
| `sfx-page-1.mp3` | 翻书声（真实翻书录音，0.35 秒，160Hz 高通去闷、6.2kHz 低通去尖，首尾平滑包络，峰值 -6dBFS） | planish（pdsounds.org）· 公有领域 · https://commons.wikimedia.org/wiki/File:Turning_a_page.ogg |
| `sfx-page-2.mp3` | 翻书声（真实翻书录音，取自 6.99 秒处的单页翻动，0.39 秒，处理同 `sfx-page-1.mp3`） | stephan（pdsounds.org）· 公有领域 · https://commons.wikimedia.org/wiki/File:Book_paper_pages_assorted.ogg |
| `sfx-click.mp3` | 点击声（红木轻叩 / 青玉落案：420Hz + 980Hz 模态衰减 + 极轻带通噪声瞬态，0.11 秒） | 本作原创：MiniMax-M4 用 numpy + scipy 物理声学建模合成（`scripts/build-audio.py`），未使用任何录音或生成式模型 |
