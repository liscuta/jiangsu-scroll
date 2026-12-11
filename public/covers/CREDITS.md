# 影像与声音署名

本作的实拍影像取自 Wikimedia Commons，逐张核验许可（仅用 CC0 / 公有领域 / CC BY / CC BY-SA）；AI 生成的图一律如实标注。
下载与核验记录见 `scripts/_credits_log.json`，开发期工具见 `scripts/fetch_commons.py`、`scripts/commons_search.py`。

## 章封

| 文件 | 内容 | 作者 | 许可 | 文件页 |
| --- | --- | --- | --- | --- |
| `ch01.jpg` | 南京明城墙（第一章章封与卷首切片） | Gary Todd | CC0 | https://commons.wikimedia.org/wiki/File:Nanjing_City_Wall_(10150679504).jpg |

## 风物笺配图

| 文件 | 内容 | 作者 | 许可 | 文件页 |
| --- | --- | --- | --- | --- |
| `cx-yunjin.jpg` | 南京云锦大花楼木织机 | KongFu Wang | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Nanjing_Brocade_Loom.jpg |
| `cx-wall.jpg` | 南京明城墙带铭文的城砖 | Gary Todd | CC0 | https://commons.wikimedia.org/wiki/File:Nanjing_City_Wall_Brick_with_Maker%27s_Mark_(10150866525).jpg |
| `cx-lantern.jpg` | 秦淮灯会 | Zhou Guanhuai | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Qinhuai_Lantern_Fair_2017.jpg |
| `cx-duck.jpg` | 南京盐水鸭 | Suginami | CC0 | https://commons.wikimedia.org/wiki/File:YanShuiYa_product(Nanjing_Salted_Duck).jpg |

> CC BY-SA 图（`cx-yunjin.jpg`、`cx-lantern.jpg`）在 Wikimedia Commons 原图基础上仅缩放为 ≤1920 宽，未作其他改动；如需再分发，请沿用相同许可并保留署名。

## AI 生成示意图（非实拍）

| 文件 | 内容 | 来源 |
| --- | --- | --- |
| `cx-gold.webp` | 金箔锻制场景。Commons 上未找到可用的南京金箔实拍，故以本作插画 `jl-gold` 作示意，风物笺内标注「AI 生成示意图（非实拍）」 | 本作插画（image-generator 生成，提示词见 `scripts/_art_jobs.json`） |

故事叙事插画（`src/assets/art/jl-*.webp`，共 6 张）同为 AI 生成，提示词与统一风格锁见 `scripts/_art_jobs.json`。

## 环境声

| 文件 | 内容 | 素材来源与许可 |
| --- | --- | --- |
| `ch01.mp3` | 第一章环境声（秋雨为底，远风与远处市声极弱铺垫，75 秒，首尾交叉可无缝循环） | ① 雨：ezwa（pdsounds.org）· 公有领域 · https://commons.wikimedia.org/wiki/File:Rain_(1).ogg ② 风：Tvabutzku1234 · CC0 · https://commons.wikimedia.org/wiki/File:Howling_wind.ogg（低通后极弱铺底）③ 远处人声：Marble Toast · CC0 · https://commons.wikimedia.org/wiki/File:Cafe_ambiance.ogg（带通后极弱）；经 ffmpeg 混音、`loudnorm=I=-28` 标准化 |
