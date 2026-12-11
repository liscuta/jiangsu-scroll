# MiniMax M4 全程开发与纯代码渲染留痕证据

> 本页数据由 `node scripts/build-m4-evidence.mjs` 从本机 **47 份真实 mcode stream-json 原始日志**、本仓 **Git 历史** 与 **44 份画作源码/成品** 自动采集生成，已严格脱敏（不含任何 API Key / Token / 本机私人路径）。
> 任何评委或开发者 clone 仓库后，执行 `node scripts/verify-m4-evidence.mjs` 即可独立验真。

## 一、核心结论

| 指标 | 实测值 |
| --- | --- |
| mcode 执行次数 | **47** |
| 模型 | **MiniMax-M4**（100%） |
| AI 生图 / 视频 / H3 模型调用 | **0** |
| 累计执行时长 | **322.3 分钟** |
| Token | 输入 **3,262,302** · 输出 **1,913,902** · 缓存读取 **28,682,808** |
| 工具调用总数 | 1,949 |
| 实测成本 | 约 **¥60**（约 ¥60 为项目作者依据 MiniMax 控制台实测账单录入；原始日志只能证明模型身份与 Token 用量，不含单价，无法由日志推导） |
| 画作源码 ↔ 成品 | **44/44** 一一对应，全部 2880×1620 |

> 透明披露：子 Agent 派发（`task` 工具）共 **3** 次，仅用于并行编写 Canvas 2D 场景代码，**不涉及任何生图 / 视频模型**；生图与视频模型调用恒为 0。

## 二、五张留痕证据图

| # | 证据 | 说明 |
| --- | --- | --- |
| 1 | ![时间轴](images/evidence-01-m4-timeline.webp) | 47 次 MiniMax-M4 执行时间轴与总审计面板 |
| 2 | ![stream-json 审计](images/evidence-02-stream-json-audit.webp) | 真实 mcode exec --model minimax/MiniMax-M4 命令与 stream-json 审计实录 |
| 3 | ![代码到渲染](images/evidence-03-code-to-render.webp) | 纯代码渲染 44 张 2880×1620 青绿工笔硬核实证 |
| 4 | ![迭代与自修](images/evidence-04-iteration-debug.webp) | 真实踩坑、视觉审图与 M4 自修留痕对照 |
| 5 | ![Git 与部署](images/evidence-05-git-fork-deploy.webp) | Git 里程碑谱系、Fork 认证与 GitHub Pages 上线留痕 |

## 三、八阶段开发进程

| 阶段 | 起始(BJT) | 名称 | 执行数 | 成功 | 累计耗时 | 样本 runId | 产出物 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | 14:49 | 引擎搭建 | 8 | 7 | 73.2 min | `mcode-task1` · `exec_turn_mximkxqt_zk0wpu` | art-renderer 工笔渲染引擎（lib/noise.js · paper.js · gongbi.js）+ render.mjs + 首批画卷 |
| S2 | 16:24 | 第一章 1.5× 清晰度重构与江南 BGM | 7 | 5 | 22.4 min | `mcode-task6a-oauth` · `exec_turn_mxipz3ni_lvdzfy` | 第一章 2880×1620 超采样重渲 + CSS 清晰度解放 + 古琴《醉渔唱晚》BGM |
| S3 | 16:55 | 第二章苏州及精修 | 5 | 5 | 36.9 min | `mcode-task8a` · `exec_turn_mxir2z3x_wle7ry` | 第二章《姑苏绣影》剧本 + 5 张 2880×1620 工笔插画 + 风物笺 |
| S4 | 17:23 | 无锡/常州/镇江 | 8 | 7 | 54.4 min | `mcode-task10a` · `exec_turn_mxis3ka8_yoqjfh` | ch03–ch05 剧本 + 10 张 2880×1620 插画 + 实拍 BGM |
| S5 | 18:17 | 淮扬五城 | 9 | 9 | 79.9 min | `mcode-task13a` · `exec_turn_mxiu0oxh_4tcad2` | ch06–ch10 剧本 + 16 张 2880×1620 插画 + 17 条风物笺 |
| S6 | 19:06 | 楚汉两章与五结局 | 3 | 3 | 29.1 min | `mcode-task17a` · `exec_turn_mxivrruy_rya930` | ch11–ch12 剧本 + 终章插画 + 五大结局 |
| S7 | 19:17 | 游历海报与单文件 HTML | 4 | 4 | 15.1 min | `mcode-task18a` · `exec_turn_mxiw5yvu_ndubu2` | 1200×2100 游历海报 + 单文件离线 HTML + 全量验收 |
| S8 | 20:31 | 开源 Fork 致谢与宣传物料 | 3 | 3 | 11.1 min | `mcode-task21a` · `exec_turn_mxiysvz1_0pwbwg` | Fork 谱系致谢 + README/Pages 部署 + B站封面与小红书图文 |

## 四、47 次 MiniMax-M4 执行明细

| # | 时间 | 任务 | 状态 | 模型 | 耗时 | 输入 | 输出 | 缓存读 | 工具 | runId | rawLogSha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 14:49:06 | `mcode-task1` | succeeded | MiniMax-M4 | 692.5s | 29,802 | 37,534 | 773,828 | 41 | `exec_turn_mximkxqt_zk0wpu` | `f6058ad7e65f` |
| 2 | 15:02:44 | `mcode-task2` | succeeded | MiniMax-M4 | 652.8s | 60,039 | 79,778 | 844,824 | 41 | `exec_turn_mxin2gaz_xf0asg` | `af15e9d12011` |
| 3 | 15:14:51 | `mcode-task3` | timeout | MiniMax-M4 | 720.6s | 26,062 | 59,631 | 109,332 | 19 | `exec_turn_mxini1ng_pxqibk` | `3b297617a925` |
| 4 | 15:28:21 | `mcode-task3a` | succeeded | MiniMax-M4 | 474.5s | 278,399 | 51,498 | 1,360,440 | 75 | `exec_turn_mxinzetw_j36in9` | `d2c25046355a` |
| 5 | 15:28:31 | `mcode-task3b` | succeeded | MiniMax-M4 | 641.1s | 60,979 | 71,112 | 676,528 | 53 | `exec_turn_mxinzmey_8odo9r` | `88fc45dd3f75` |
| 6 | 15:37:27 | `mcode-task4a` | succeeded | MiniMax-M4 | 537.8s | 91,480 | 63,528 | 716,912 | 37 | `exec_turn_mxiob3pl_4x215f` | `e3414e444a2e` |
| 7 | 15:40:09 | `mcode-task4b` | succeeded | MiniMax-M4 | 582.7s | 59,781 | 66,489 | 767,752 | 38 | `exec_turn_mxioekkt_fjr5in` | `17a9c3549144` |
| 8 | 15:50:38 | `mcode-task5` | succeeded | MiniMax-M4 | 91.6s | 34,278 | 9,637 | 216,784 | 39 | `exec_turn_mxios2fn_omyg43` | `2dcade5b143c` |
| 9 | 16:09:20 | `mcode-task6a` | failed | MiniMax-M4 | 21s | 27,151 | 1,137 | 26,136 | 17 | `exec_turn_mxipg3se_qohfml` | `e41ae5789c60` |
| 10 | 16:09:30 | `mcode-task6b` | failed | MiniMax-M4 | 4.2s | 20,675 | 216 | 2,692 | 3 | `exec_turn_mxipgbdh_wavbuu` | `ac9f70e94b97` |
| 11 | 16:24:06 | `mcode-task6a-oauth` | succeeded | MiniMax-M4 | 312s | 42,682 | 29,485 | 692,796 | 70 | `exec_turn_mxipz3ni_lvdzfy` | `41b7b4c36167` |
| 12 | 16:24:16 | `mcode-task6b-oauth` | succeeded | MiniMax-M4 | 340.6s | 77,012 | 43,661 | 392,712 | 45 | `exec_turn_mxipzbgz_r794kx` | `69c0ea5b5df6` |
| 13 | 16:31:34 | `mcode-task7a` | succeeded | MiniMax-M4 | 210.3s | 80,478 | 21,325 | 481,732 | 39 | `exec_turn_mxiq8p05_gqffhn` | `ae7e131cbda5` |
| 14 | 16:31:43 | `mcode-task7b` | succeeded | MiniMax-M4 | 390.7s | 90,618 | 51,985 | 963,932 | 36 | `exec_turn_mxiq8wkg_csmkme` | `9ceb5d1a1d20` |
| 15 | 16:40:11 | `mcode-task8` | succeeded | MiniMax-M4 | 65.2s | 42,255 | 7,237 | 243,712 | 24 | `exec_turn_mxiqjsk6_43mp9x` | `4a491b6e864c` |
| 16 | 16:55:06 | `mcode-task8a` | succeeded | MiniMax-M4 | 318.7s | 45,353 | 25,086 | 516,676 | 40 | `exec_turn_mxir2z3x_wle7ry` | `27ff560239e4` |
| 17 | 16:55:16 | `mcode-task8b` | succeeded | MiniMax-M4 | 668.6s | 128,724 | 80,400 | 540,632 | 40 | `exec_turn_mxir36sf_agsmtk` | `7d528175291c` |
| 18 | 17:01:17 | `mcode-task9a` | succeeded | MiniMax-M4 | 550.5s | 80,109 | 65,339 | 1,013,188 | 43 | `exec_turn_mxirawsh_12e3mc` | `7271c6955903` |
| 19 | 17:09:34 | `mcode-task9b` | succeeded | MiniMax-M4 | 591.4s | 76,107 | 74,136 | 1,147,692 | 42 | `exec_turn_mxirlkrw_jowp7o` | `d98e001c889a` |
| 20 | 17:20:15 | `mcode-task9c` | succeeded | MiniMax-M4 | 87.3s | 41,195 | 6,116 | 214,200 | 32 | `exec_turn_mxirzb39_7vh8d5` | `ff35ac52c0e0` |
| 21 | 17:23:33 | `mcode-task10a` | succeeded | MiniMax-M4 | 356.9s | 68,230 | 27,848 | 508,708 | 50 | `exec_turn_mxis3ka8_yoqjfh` | `968c6afeefb4` |
| 22 | 17:23:36 | `mcode-task10b` | succeeded | MiniMax-M4 | 581.8s | 130,258 | 73,108 | 1,200,668 | 47 | `exec_turn_mxis3mhh_2espoa` | `ca694ad73c69` |
| 23 | 17:30:41 | `mcode-task11a` | succeeded | MiniMax-M4 | 262.5s | 40,527 | 17,897 | 613,852 | 44 | `exec_turn_mxiscqgo_3o0gj7` | `27a166e147ef` |
| 24 | 17:34:37 | `mcode-task11b` | succeeded | MiniMax-M4 | 649.9s | 137,858 | 65,378 | 711,680 | 38 | `exec_turn_mxishsp4_3vhs7u` | `f36e476c659a` |
| 25 | 17:36:00 | `mcode-task12a` | succeeded | MiniMax-M4 | 287.4s | 59,680 | 23,558 | 521,752 | 44 | `exec_turn_mxisjk39_vqqgch` | `c9aca4970f98` |
| 26 | 17:41:40 | `mcode-task12b` | failed | MiniMax-M4 | 653.4s | 47,696 | 86,357 | 96,236 | 19 | `exec_turn_mxisquw2_we5kve` | `278fa94380bf` |
| 27 | 18:07:25 | `mcode-task12c` | succeeded | MiniMax-M4 | 182.3s | 61,892 | 16,599 | 491,160 | 53 | `exec_turn_mxitnz0d_8jo3vf` | `fda881cceb46` |
| 28 | 18:11:27 | `mcode-task12d` | succeeded | MiniMax-M4 | 291.2s | 71,218 | 26,774 | 1,022,896 | 52 | `exec_turn_mxitt5m6_8octye` | `69207fe64823` |
| 29 | 18:17:19 | `mcode-task13a` | succeeded | MiniMax-M4 | 431.6s | 59,609 | 30,828 | 633,336 | 51 | `exec_turn_mxiu0oxh_4tcad2` | `1f4fa7be0978` |
| 30 | 18:17:21 | `mcode-task13b` | succeeded | MiniMax-M4 | 627.7s | 49,057 | 89,145 | 537,904 | 29 | `exec_turn_mxiu0qyu_hv7xvw` | `53956a3a969a` |
| 31 | 18:25:33 | `mcode-task14a` | succeeded | MiniMax-M4 | 364.8s | 34,259 | 23,651 | 457,060 | 33 | `exec_turn_mxiubahf_8u0e2f` | `fa1f68b30617` |
| 32 | 18:28:46 | `mcode-task14b` | succeeded | MiniMax-M4 | 708.1s | 68,649 | 78,076 | 1,007,100 | 50 | `exec_turn_mxiufey8_eiu7jl` | `893976c28e5a` |
| 33 | 18:32:35 | `mcode-task15a` | succeeded | MiniMax-M4 | 582.3s | 62,863 | 30,793 | 856,252 | 40 | `exec_turn_mxiukbww_g7bzai` | `203aa29b1d2b` |
| 34 | 18:41:40 | `mcode-task15b` | succeeded | MiniMax-M4 | 844.9s | 106,372 | 55,853 | 1,060,352 | 38 | `exec_turn_mxiuw0fv_r2ioaj` | `d5fef91182c5` |
| 35 | 18:43:04 | `mcode-task16a` | succeeded | MiniMax-M4 | 392.8s | 43,876 | 42,936 | 448,848 | 32 | `exec_turn_mxiuxton_vwrxfz` | `bd73d9d04dba` |
| 36 | 18:50:43 | `mcode-task16b` | succeeded | MiniMax-M4 | 738.5s | 133,375 | 67,173 | 806,784 | 47 | `exec_turn_mxiv7nhn_q7was2` | `de1ba6cd7d4d` |
| 37 | 19:03:45 | `mcode-task16c` | succeeded | MiniMax-M4 | 105.9s | 55,497 | 10,044 | 370,592 | 49 | `exec_turn_mxivof2g_hoyi07` | `e83fbf8fcb57` |
| 38 | 19:06:22 | `mcode-task17a` | succeeded | MiniMax-M4 | 570s | 64,280 | 33,690 | 583,040 | 54 | `exec_turn_mxivrruy_rya930` | `03ebe922935a` |
| 39 | 19:06:25 | `mcode-task17b` | succeeded | MiniMax-M4 | 486.6s | 65,512 | 57,475 | 629,124 | 31 | `exec_turn_mxivru57_w4xkxf` | `2c604fbfc994` |
| 40 | 19:15:10 | `mcode-task17c` | succeeded | MiniMax-M4 | 690.1s | 84,949 | 81,601 | 1,250,056 | 50 | `exec_turn_mxiw33nn_uik6b3` | `0a5366f23a73` |
| 41 | 19:17:24 | `mcode-task18a` | succeeded | MiniMax-M4 | 170.3s | 78,557 | 29,866 | 504,832 | 46 | `exec_turn_mxiw5yvu_ndubu2` | `6ec224629d52` |
| 42 | 19:27:21 | `mcode-task19` | succeeded | MiniMax-M4 | 254.5s | 68,803 | 19,564 | 656,380 | 48 | `exec_turn_mxiwirjx_vre1g0` | `edd7924e40e0` |
| 43 | 19:32:57 | `mcode-task19b` | succeeded | MiniMax-M4 | 208.7s | 49,724 | 17,729 | 516,884 | 49 | `exec_turn_mxiwpyib_5g3334` | `27b81e2ffeb0` |
| 44 | 19:55:02 | `mcode-task20` | succeeded | MiniMax-M4 | 274.8s | 39,394 | 21,294 | 415,004 | 69 | `exec_turn_mxixid9q_okkwdz` | `531d73024d71` |
| 45 | 20:31:13 | `mcode-task21a` | succeeded | MiniMax-M4 | 200.5s | 49,126 | 10,795 | 403,840 | 37 | `exec_turn_mxiysvz1_0pwbwg` | `499ac1ecc30c` |
| 46 | 20:31:16 | `mcode-task21b` | succeeded | MiniMax-M4 | 431.8s | 98,447 | 28,113 | 543,360 | 55 | `exec_turn_mxiysyj5_0fxpwk` | `8f7fb1790043` |
| 47 | 20:39:55 | `mcode-task21c` | succeeded | MiniMax-M4 | 34.6s | 39,415 | 2,427 | 132,608 | 20 | `exec_turn_mxiz42pz_f6tm69` | `eb43c6283e68` |

## 五、独立验真

```bash
node scripts/verify-m4-evidence.mjs
```

验真内容：① manifest 全部记录 modelId === "MiniMax-M4" 且 forbiddenToolCalls === 0；② scenes/*.js 与 src/assets/art/*.webp 44 对一一对应且均为 2880×1620；③ scripts/art-renderer/ 源码零外部生图 API、零网络图片 URL（100% 纯 Canvas 2D）。

## 六、证据可溯源

每条记录附 rawLogSha256（原始 .jsonl 的 SHA-256）。持有原始日志者可用 shasum -a 256 <任务>.jsonl 比对，摘要一致即证明本表未经改写。原始日志仅存于作者本机，不随仓库公开。
