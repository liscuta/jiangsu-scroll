#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""《江左补卷录》声音素材构建脚本（可复现）。

用法：python3 scripts/build-audio.py [素材目录=/tmp/js-bgm /tmp/js-sfx]

输入（需先从 Wikimedia Commons 下载，见 public/covers/CREDITS.md）：
  /tmp/js-bgm/qin.ogg    File:Guqin-Zuiyu Changwan.ogg  (CC BY-SA 3.0, CharlieHuang)
  /tmp/js-sfx/page1.ogg  File:Turning a page.ogg        (Public domain, planish)
  /tmp/js-sfx/pages.ogg  File:Book paper pages assorted.ogg (Public domain, stephan)

输出（public/sound/）：
  ch01.mp3        江南名曲 BGM（古琴《醉渔唱晚》节选，立体声 160kbps）
  sfx-page-1.mp3  真实翻书声（取自 Turning a page.ogg）
  sfx-page-2.mp3  真实翻书声（取自 Book paper pages assorted.ogg）
  sfx-click.mp3   物理建模点击声（红木轻叩 / 青玉落案）

全程只用 numpy + scipy + ffmpeg，不调用任何生成式模型。
"""
import json
import os
import subprocess
import sys
import tempfile

import numpy as np
from scipy import signal

SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'sound')
BGM_DIR = sys.argv[1] if len(sys.argv) > 1 else '/tmp/js-bgm'
SFX_DIR = sys.argv[2] if len(sys.argv) > 2 else '/tmp/js-sfx'
RNG = np.random.default_rng(20261111)


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, **kw)


def load(path, ch=2, sr=SR):
    raw = run(['ffmpeg', '-v', 'error', '-i', path, '-ac', str(ch), '-ar', str(sr), '-f', 'f32le', '-'], check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    return x.reshape(-1, ch) if ch > 1 else x


def save_wav(path, x):
    ch = 1 if x.ndim == 1 else x.shape[1]
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(ch), '-i', '-', '-c:a', 'pcm_s24le', path],
        input=np.ascontiguousarray(x, dtype=np.float32).tobytes(), check=True)


def encode(src_wav, dst, bitrate):
    run(['ffmpeg', '-v', 'error', '-y', '-i', src_wav, '-c:a', 'libmp3lame', '-b:a', bitrate, '-ar', str(SR),
         '-ac', '2' if dst.endswith(('ch01.mp3',)) else '2', dst], check=True)


def fade(x, fin, fout):
    y = x.copy()
    n_in, n_out = int(fin * SR), int(fout * SR)
    if n_in > 0:
        ramp = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, n_in))
        y[:n_in] *= ramp[:, None] if y.ndim > 1 else ramp
    if n_out > 0:
        ramp = 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, n_out))
        y[-n_out:] *= ramp[:, None] if y.ndim > 1 else ramp
    return y


# ---------------------------------------------------------------- BGM
def build_bgm():
    src = os.path.join(BGM_DIR, 'qin.ogg')
    x = load(src, ch=2)
    mono = x.mean(axis=1)
    hop = int(0.05 * SR)
    env = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
    db = 20 * np.log10(np.maximum(env, 1e-9))
    # 起点取原曲开头（自然的起音），终点取 112s~142s 之间能量最低的乐句间隙，便于循环衔接
    t0 = 0.0
    lo, hi = int(112 / 0.05), int(142 / 0.05)
    win = 12  # 0.6s 窗口，避免选到单个音头
    best, best_v = lo, 1e9
    for i in range(lo, hi - win):
        v = float(np.mean(db[i:i + win]))
        if v < best_v:
            best, best_v = i, v
    t1 = (best + win // 2) * 0.05
    seg = x[int(t0 * SR):int(t1 * SR)]

    # 柔化：40Hz 高通去直流/极低频隆隆声 + 8.5kHz 温和低通，让音色温润不刺耳
    sos_hp = signal.butter(2, 40, 'hp', fs=SR, output='sos')
    sos_lp = signal.butter(2, 8500, 'lp', fs=SR, output='sos')
    seg = signal.sosfilt(sos_lp, signal.sosfilt(sos_hp, seg, axis=0), axis=0)

    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, 'raw.wav')
        save_wav(raw, seg)
        # loudnorm 两遍：先测量，再线性增益到 I=-22 / TP=-2 / LRA=9（不做动态压缩，避免抽吸感）
        p = run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-22:TP=-2:LRA=9:print_format=json', '-f', 'null', '-'])
        m = json.loads(p.stderr.decode('utf-8', 'ignore')[p.stderr.decode('utf-8', 'ignore').rindex('{'):p.stderr.decode('utf-8', 'ignore').rindex('}') + 1])
        # loudnorm 的测量结果字段名是 input_*，喂回滤镜时用 measured_*
        measured = {
            'measured_I': m['input_i'],
            'measured_TP': m['input_tp'],
            'measured_LRA': m['input_lra'],
            'measured_thresh': m['input_thresh'],
            'target_offset': m['target_offset'],
        }
        af = ('loudnorm=I=-22:TP=-2:LRA=9:linear=true:measured_I={measured_I}:measured_TP={measured_TP}:'
              'measured_LRA={measured_LRA}:measured_thresh={measured_thresh}:offset={target_offset}').format(**measured)
        norm = os.path.join(td, 'norm.wav')
        run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s24le', norm], check=True)
        y = load(norm, ch=2)
    y = fade(y, 2.5, 2.5)
    peak = np.max(np.abs(y))
    if peak > 0.98:
        y *= 0.98 / peak
    dst = os.path.join(OUT, 'ch01.mp3')
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'out.wav')
        save_wav(w, y)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '160k', '-ar', str(SR), '-ac', '2', dst], check=True)
    print(f'[bgm] ch01.mp3  segment {t0:.1f}s–{t1:.1f}s ({t1 - t0:.1f}s)  peak={20 * np.log10(np.max(np.abs(y))):.1f}dB  '
          f'rms={20 * np.log10(np.sqrt(np.mean(y ** 2))):.1f}dB')


# ---------------------------------------------------------------- 第二章 BGM
def build_bgm_ch02():
    """第二章《姑苏绣影》BGM：古琴《阳关三叠》节选（约 140 秒），规格与 ch01.mp3 一致。

    输入 BGM_DIR/qin2.ogg（File:Guqin-Yangguan Sandie.ogg，CC BY-SA 3.0，CharlieHuang）。
    处理：取原曲开头起音 → 在 112s–142s 之间找能量最低的乐句间隙收尾（便于循环衔接）
    → 40Hz 高通 + 8.5kHz 低通柔化 → loudnorm 两遍线性标准化（I=-22 / TP=-2 / LRA=9）
    → 首尾各 2.5 秒余弦淡入淡出 → 立体声 160kbps MP3。
    """
    src = os.path.join(BGM_DIR, 'qin2.ogg')
    x = load(src, ch=2)
    mono = x.mean(axis=1)
    hop = int(0.05 * SR)
    env = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
    db = 20 * np.log10(np.maximum(env, 1e-9))
    t0 = 0.0
    lo, hi = int(112 / 0.05), int(142 / 0.05)
    win = 12  # 0.6s 窗口，避免选到单个音头
    best, best_v = lo, 1e9
    for i in range(lo, min(hi - win, len(db) - win)):
        v = float(np.mean(db[i:i + win]))
        if v < best_v:
            best, best_v = i, v
    t1 = (best + win // 2) * 0.05 if len(db) > hi else len(x) / SR - 0.5
    seg = x[int(t0 * SR):int(t1 * SR)]

    sos_hp = signal.butter(2, 40, 'hp', fs=SR, output='sos')
    sos_lp = signal.butter(2, 8500, 'lp', fs=SR, output='sos')
    seg = signal.sosfilt(sos_lp, signal.sosfilt(sos_hp, seg, axis=0), axis=0)

    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, 'raw.wav')
        save_wav(raw, seg)
        p = run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-22:TP=-2:LRA=9:print_format=json', '-f', 'null', '-'])
        err = p.stderr.decode('utf-8', 'ignore')
        m = json.loads(err[err.rindex('{'):err.rindex('}') + 1])
        measured = {
            'measured_I': m['input_i'],
            'measured_TP': m['input_tp'],
            'measured_LRA': m['input_lra'],
            'measured_thresh': m['input_thresh'],
            'target_offset': m['target_offset'],
        }
        af = ('loudnorm=I=-22:TP=-2:LRA=9:linear=true:measured_I={measured_I}:measured_TP={measured_TP}:'
              'measured_LRA={measured_LRA}:measured_thresh={measured_thresh}:offset={target_offset}').format(**measured)
        norm = os.path.join(td, 'norm.wav')
        run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s24le', norm], check=True)
        y = load(norm, ch=2)
    y = fade(y, 2.5, 2.5)
    peak = np.max(np.abs(y))
    if peak > 0.98:
        y *= 0.98 / peak
    dst = os.path.join(OUT, 'ch02.mp3')
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'out.wav')
        save_wav(w, y)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '160k', '-ar', str(SR), '-ac', '2', dst], check=True)
    print(f'[bgm] ch02.mp3  segment {t0:.1f}s–{t1:.1f}s ({t1 - t0:.1f}s)  peak={20 * np.log10(np.max(np.abs(y))):.1f}dB  '
          f'rms={20 * np.log10(np.sqrt(np.mean(y ** 2))):.1f}dB')


# ---------------------------------------------------------------- 翻书声
def pick_page_transients(x, want, min_len=0.35, max_len=0.55):
    """在真实翻书录音里挑出最干净的单页翻动瞬态：前后有静音、起音干脆、长度落在 0.35–0.55s。"""
    mono = x.mean(axis=1) if x.ndim > 1 else x
    hop = int(0.005 * SR)
    env = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
    pk = float(env.max())
    thr = pk * 0.12
    peaks = [i for i in range(2, len(env) - 2)
             if env[i] > thr and env[i] >= env[i - 1] and env[i] >= env[i + 1]
             and env[i] >= env[i - 2] and env[i] >= env[i + 2]]
    merged = []
    for i in peaks:
        if merged and i - merged[-1] <= int(0.25 / 0.005):
            if env[i] > env[merged[-1]]:
                merged[-1] = i
        else:
            merged.append(i)
    cands = []
    for i in merged:
        j = i
        while j < len(env) and env[j] > thr * 0.15:
            j += 1
        dur = (j - i) * 0.005
        pre = float(np.mean(env[max(0, i - 20):max(1, i - 2)]))
        post = float(np.mean(env[min(len(env) - 1, j):j + 20]))
        peak = float(env[i])
        # 干净度：起音前安静、收尾后安静、峰够高
        if dur >= 0.15 and pre < peak * 0.35 and post < peak * 0.2:
            cands.append((peak / (pre + post + 1e-6), i * 0.005, dur))
    cands.sort(reverse=True)
    picked, used = [], []
    for _, t, dur in cands:
        if all(abs(t - u) > 1.0 for u in used):
            picked.append((t, dur))
            used.append(t)
        if len(picked) >= want:
            break
    return picked


def build_page(src_name, dst_name, index):
    x = load(os.path.join(SFX_DIR, src_name), ch=1)
    picked = pick_page_transients(x, 6)
    if not picked:
        raise SystemExit(f'no clean page-turn transient found in {src_name}')
    t, dur = picked[0]
    pre = 0.012
    # 窗口取 0.35–0.55s：真实翻书声的自然尾巴很短，多出来的部分用更长的淡出收干净
    length = min(max(dur + 0.10, 0.35), 0.55)
    a = max(0, int((t - pre) * SR))
    b = min(len(x), a + int(length * SR))
    seg = x[a:b].copy()
    # 去低频闷响（160Hz 高通），再把 6kHz 以上轻轻压下来，避免纸声尖锐
    sos_hp = signal.butter(3, 160, 'hp', fs=SR, output='sos')
    sos_lp = signal.butter(2, 6200, 'lp', fs=SR, output='sos')
    seg = signal.sosfilt(sos_lp, signal.sosfilt(sos_hp, seg))
    seg = fade(seg, 0.015, 0.015 if length <= dur + 0.02 else 0.09)
    seg *= 10 ** (-6.0 / 20) / np.max(np.abs(seg))  # 峰值 -6dBFS：清晰而克制
    stereo = np.stack([seg, seg], axis=1)
    dst = os.path.join(OUT, dst_name)
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'p.wav')
        save_wav(w, stereo)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', str(SR), '-ac', '2', dst], check=True)
    print(f'[sfx] {dst_name}  from {src_name} @ {t:.2f}s  len={(b - a) / SR:.3f}s  peak=-6.0dB')


# ---------------------------------------------------------------- 第三章 BGM
def build_bgm_ch03():
    """第三章《梁溪紫泥》BGM：无锡名曲《二泉映月》（阿炳原作，二胡）节选，规格与 ch01/ch02.mp3 完全一致。

    输入 BGM_DIR/erquan.ogg（File:二泉映月.ogg，CC BY-SA 4.0，阿炳原作 / David290 录音 / 张培坚演奏）。
    处理：取原曲开头起音 → 在 112s–142s 之间找能量最低的乐句间隙收尾（便于循环衔接）
    → 40Hz 高通 + 8.5kHz 低通柔化 → loudnorm 两遍线性标准化（I=-22 / TP=-2 / LRA=9）
    → 首尾各 2.5 秒余弦淡入淡出 → 立体声 160kbps MP3。
    """
    src = os.path.join(BGM_DIR, 'erquan.ogg')
    x = load(src, ch=2)
    mono = x.mean(axis=1)
    hop = int(0.05 * SR)
    env = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
    db = 20 * np.log10(np.maximum(env, 1e-9))
    t0 = 0.0
    lo, hi = int(112 / 0.05), int(142 / 0.05)
    win = 12  # 0.6s 窗口，避免选到单个音头
    best, best_v = lo, 1e9
    for i in range(lo, min(hi - win, len(db) - win)):
        v = float(np.mean(db[i:i + win]))
        if v < best_v:
            best, best_v = i, v
    t1 = (best + win // 2) * 0.05 if len(db) > hi else len(x) / SR - 0.5
    seg = x[int(t0 * SR):int(t1 * SR)]

    sos_hp = signal.butter(2, 40, 'hp', fs=SR, output='sos')
    sos_lp = signal.butter(2, 8500, 'lp', fs=SR, output='sos')
    seg = signal.sosfilt(sos_lp, signal.sosfilt(sos_hp, seg, axis=0), axis=0)

    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, 'raw.wav')
        save_wav(raw, seg)
        p = run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-22:TP=-2:LRA=9:print_format=json', '-f', 'null', '-'])
        err = p.stderr.decode('utf-8', 'ignore')
        m = json.loads(err[err.rindex('{'):err.rindex('}') + 1])
        measured = {
            'measured_I': m['input_i'],
            'measured_TP': m['input_tp'],
            'measured_LRA': m['input_lra'],
            'measured_thresh': m['input_thresh'],
            'target_offset': m['target_offset'],
        }
        af = ('loudnorm=I=-22:TP=-2:LRA=9:linear=true:measured_I={measured_I}:measured_TP={measured_TP}:'
              'measured_LRA={measured_LRA}:measured_thresh={measured_thresh}:offset={target_offset}').format(**measured)
        norm = os.path.join(td, 'norm.wav')
        run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s24le', norm], check=True)
        y = load(norm, ch=2)
    y = fade(y, 2.5, 2.5)
    peak = np.max(np.abs(y))
    if peak > 0.98:
        y *= 0.98 / peak
    dst = os.path.join(OUT, 'ch03.mp3')
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'out.wav')
        save_wav(w, y)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '160k', '-ar', str(SR), '-ac', '2', dst], check=True)
    print(f'[bgm] ch03.mp3  segment {t0:.1f}s–{t1:.1f}s ({t1 - t0:.1f}s)  peak={20 * np.log10(np.max(np.abs(y))):.1f}dB  '
          f'rms={20 * np.log10(np.sqrt(np.mean(y ** 2))):.1f}dB')


# ---------------------------------------------------------------- 第四章 BGM
def build_bgm_ch04():
    """第四章《龙城篦影》BGM：广东音乐名曲《雨打芭蕉》（高胡独奏）节选，规格与 ch01/ch02/ch03.mp3 完全一致。

    输入 BGM_DIR/bajiao.ogg（File:雨打芭蕉.ogg，CC BY-SA 4.0，丘鹤俦编曲 / David290 录音 / 张培坚演奏）。
    处理：取原曲开头起音 → 在 112s–142s 之间找能量最低的乐句间隙收尾（便于循环衔接）
    → 40Hz 高通 + 8.5kHz 低通柔化 → loudnorm 两遍线性标准化（I=-22 / TP=-2 / LRA=9）
    → 首尾各 2.5 秒余弦淡入淡出 → 立体声 160kbps MP3。
    """
    src = os.path.join(BGM_DIR, 'bajiao.ogg')
    x = load(src, ch=2)
    mono = x.mean(axis=1)
    hop = int(0.05 * SR)
    env = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
    db = 20 * np.log10(np.maximum(env, 1e-9))
    t0 = 0.0
    lo, hi = int(112 / 0.05), int(142 / 0.05)
    win = 12  # 0.6s 窗口，避免选到单个音头
    best, best_v = lo, 1e9
    for i in range(lo, min(hi - win, len(db) - win)):
        v = float(np.mean(db[i:i + win]))
        if v < best_v:
            best, best_v = i, v
    t1 = (best + win // 2) * 0.05 if len(db) > hi else len(x) / SR - 0.5
    seg = x[int(t0 * SR):int(t1 * SR)]

    sos_hp = signal.butter(2, 40, 'hp', fs=SR, output='sos')
    sos_lp = signal.butter(2, 8500, 'lp', fs=SR, output='sos')
    seg = signal.sosfilt(sos_lp, signal.sosfilt(sos_hp, seg, axis=0), axis=0)

    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, 'raw.wav')
        save_wav(raw, seg)
        p = run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-22:TP=-2:LRA=9:print_format=json', '-f', 'null', '-'])
        err = p.stderr.decode('utf-8', 'ignore')
        m = json.loads(err[err.rindex('{'):err.rindex('}') + 1])
        measured = {
            'measured_I': m['input_i'],
            'measured_TP': m['input_tp'],
            'measured_LRA': m['input_lra'],
            'measured_thresh': m['input_thresh'],
            'target_offset': m['target_offset'],
        }
        af = ('loudnorm=I=-22:TP=-2:LRA=9:linear=true:measured_I={measured_I}:measured_TP={measured_TP}:'
              'measured_LRA={measured_LRA}:measured_thresh={measured_thresh}:offset={target_offset}').format(**measured)
        norm = os.path.join(td, 'norm.wav')
        run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s24le', norm], check=True)
        y = load(norm, ch=2)
    y = fade(y, 2.5, 2.5)
    peak = np.max(np.abs(y))
    if peak > 0.98:
        y *= 0.98 / peak
    dst = os.path.join(OUT, 'ch04.mp3')
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'out.wav')
        save_wav(w, y)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '160k', '-ar', str(SR), '-ac', '2', dst], check=True)
    print(f'[bgm] ch04.mp3  segment {t0:.1f}s–{t1:.1f}s ({t1 - t0:.1f}s)  peak={20 * np.log10(np.max(np.abs(y))):.1f}dB  '
          f'rms={20 * np.log10(np.sqrt(np.mean(y ** 2))):.1f}dB')


# ---------------------------------------------------------------- 第五章 BGM
def build_bgm_ch05():
    """第五章《京口云山》BGM：古琴《平沙落雁》节选，规格与 ch01–ch04.mp3 完全一致。

    输入 BGM_DIR/pingsha.ogg（File:Pingsha Luoyan.ogg，CC BY 2.5，CharlieHuang 演奏，谱出《蕉庵琴谱》1868）。
    处理：取原曲开头起音 → 在 112s–142s 之间找能量最低的乐句间隙收尾（便于循环衔接）
    → 40Hz 高通 + 8.5kHz 低通柔化 → loudnorm 两遍线性标准化（I=-22 / TP=-2 / LRA=9）
    → 首尾各 2.5 秒余弦淡入淡出 → 立体声 160kbps MP3。
    """
    src = os.path.join(BGM_DIR, 'pingsha.ogg')
    x = load(src, ch=2)
    mono = x.mean(axis=1)
    hop = int(0.05 * SR)
    env = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
    db = 20 * np.log10(np.maximum(env, 1e-9))
    t0 = 0.0
    lo, hi = int(112 / 0.05), int(142 / 0.05)
    win = 12  # 0.6s 窗口，避免选到单个音头
    best, best_v = lo, 1e9
    for i in range(lo, min(hi - win, len(db) - win)):
        v = float(np.mean(db[i:i + win]))
        if v < best_v:
            best, best_v = i, v
    t1 = (best + win // 2) * 0.05 if len(db) > hi else len(x) / SR - 0.5
    seg = x[int(t0 * SR):int(t1 * SR)]

    sos_hp = signal.butter(2, 40, 'hp', fs=SR, output='sos')
    sos_lp = signal.butter(2, 8500, 'lp', fs=SR, output='sos')
    seg = signal.sosfilt(sos_lp, signal.sosfilt(sos_hp, seg, axis=0), axis=0)

    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, 'raw.wav')
        save_wav(raw, seg)
        p = run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-22:TP=-2:LRA=9:print_format=json', '-f', 'null', '-'])
        err = p.stderr.decode('utf-8', 'ignore')
        m = json.loads(err[err.rindex('{'):err.rindex('}') + 1])
        measured = {
            'measured_I': m['input_i'],
            'measured_TP': m['input_tp'],
            'measured_LRA': m['input_lra'],
            'measured_thresh': m['input_thresh'],
            'target_offset': m['target_offset'],
        }
        af = ('loudnorm=I=-22:TP=-2:LRA=9:linear=true:measured_I={measured_I}:measured_TP={measured_TP}:'
              'measured_LRA={measured_LRA}:measured_thresh={measured_thresh}:offset={target_offset}').format(**measured)
        norm = os.path.join(td, 'norm.wav')
        run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s24le', norm], check=True)
        y = load(norm, ch=2)
    y = fade(y, 2.5, 2.5)
    peak = np.max(np.abs(y))
    if peak > 0.98:
        y *= 0.98 / peak
    dst = os.path.join(OUT, 'ch05.mp3')
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'out.wav')
        save_wav(w, y)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '160k', '-ar', str(SR), '-ac', '2', dst], check=True)
    print(f'[bgm] ch05.mp3  segment {t0:.1f}s–{t1:.1f}s ({t1 - t0:.1f}s)  peak={20 * np.log10(np.max(np.abs(y))):.1f}dB  '
          f'rms={20 * np.log10(np.sqrt(np.mean(y ** 2))):.1f}dB')



# ---------------------------------------------------------------- 第六章 BGM
def build_bgm_ch06():
    """第六章《广陵漆香》BGM：传统器乐《连环扣》节选，规格与 ch01–ch05.mp3 完全一致。

    输入 BGM_DIR/lianhuankou.ogg（File:连环扣.ogg，CC BY-SA 4.0，严老烈作曲，David290 录音）。
    处理：取原曲开头起音 → 在 112s–142s 之间找能量最低的乐句间隙收尾（便于循环衔接）
    → 40Hz 高通 + 8.5kHz 低通柔化 → loudnorm 两遍线性标准化（I=-22 / TP=-2 / LRA=9）
    → 首尾各 2.5 秒余弦淡入淡出 → 立体声 160kbps MP3。
    """
    src = os.path.join(BGM_DIR, 'lianhuankou.ogg')
    x = load(src, ch=2)
    mono = x.mean(axis=1)
    hop = int(0.05 * SR)
    env = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
    db = 20 * np.log10(np.maximum(env, 1e-9))
    t0 = 0.0
    lo, hi = int(112 / 0.05), int(142 / 0.05)
    win = 12  # 0.6s 窗口，避免选到单个音头
    best, best_v = lo, 1e9
    for i in range(lo, min(hi - win, len(db) - win)):
        v = float(np.mean(db[i:i + win]))
        if v < best_v:
            best, best_v = i, v
    t1 = (best + win // 2) * 0.05 if len(db) > hi else len(x) / SR - 0.5
    seg = x[int(t0 * SR):int(t1 * SR)]

    sos_hp = signal.butter(2, 40, 'hp', fs=SR, output='sos')
    sos_lp = signal.butter(2, 8500, 'lp', fs=SR, output='sos')
    seg = signal.sosfilt(sos_lp, signal.sosfilt(sos_hp, seg, axis=0), axis=0)

    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, 'raw.wav')
        save_wav(raw, seg)
        p = run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-22:TP=-2:LRA=9:print_format=json', '-f', 'null', '-'])
        err = p.stderr.decode('utf-8', 'ignore')
        m = json.loads(err[err.rindex('{'):err.rindex('}') + 1])
        measured = {
            'measured_I': m['input_i'],
            'measured_TP': m['input_tp'],
            'measured_LRA': m['input_lra'],
            'measured_thresh': m['input_thresh'],
            'target_offset': m['target_offset'],
        }
        af = ('loudnorm=I=-22:TP=-2:LRA=9:linear=true:measured_I={measured_I}:measured_TP={measured_TP}:'
              'measured_LRA={measured_LRA}:measured_thresh={measured_thresh}:offset={target_offset}').format(**measured)
        norm = os.path.join(td, 'norm.wav')
        run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s24le', norm], check=True)
        y = load(norm, ch=2)
    y = fade(y, 2.5, 2.5)
    peak = np.max(np.abs(y))
    if peak > 0.98:
        y *= 0.98 / peak
    dst = os.path.join(OUT, 'ch06.mp3')
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'out.wav')
        save_wav(w, y)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '160k', '-ar', str(SR), '-ac', '2', dst], check=True)
    print(f'[bgm] ch06.mp3  segment {t0:.1f}s–{t1:.1f}s ({t1 - t0:.1f}s)  peak={20 * np.log10(np.max(np.abs(y))):.1f}dB  '
          f'rms={20 * np.log10(np.sqrt(np.mean(y ** 2))):.1f}dB')

def build_bgm_ch11():
    """第十一章《海州楚风》BGM：古陶埙独奏（《Recording of Xun》），规格与 ch01–ch06.mp3 一致。

    输入 BGM_DIR/xun.ogg（File:Recording of Xun.ogg，CC BY-SA 3.0，David290 演奏录制）。
    原始素材很短（约 28 秒），因此不硬截 112–142s：先去掉首尾静音取全曲完整乐句，
    再以 1.5 秒等功率交叉淡化做无缝衔接，把乐句连成约 150 秒的篇幅，
    之后在 112s–142s 之间找能量最低的乐句间隙收尾 → 40Hz 高通 + 8.5kHz 低通柔化
    → loudnorm 两遍线性标准化（I=-22 / TP=-2 / LRA=9）→ 首尾各 2.5 秒余弦淡入淡出
    → 立体声 160kbps MP3。
    """
    src = os.path.join(BGM_DIR, 'xun.ogg')
    x = load(src, ch=2)
    mono = x.mean(axis=1)
    hop = int(0.05 * SR)
    env = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
    db = 20 * np.log10(np.maximum(env, 1e-9))
    # 去掉首尾静音，取完整乐句
    thr = float(np.max(db)) - 45.0
    nz = np.where(db > thr)[0]
    a = max(0, int(nz[0] * hop) - int(0.05 * SR))
    b = min(len(x), int((nz[-1] + 1) * hop) + int(0.25 * SR))
    seg = x[a:b]
    # 无缝衔接：等功率交叉淡化（1.5s），把短乐句连成足够长的篇幅
    xf = min(int(1.5 * SR), len(seg) // 4)
    reps = int(np.ceil(150.0 * SR / max(1, len(seg) - xf)))
    body = seg.copy()
    fo = np.cos(np.linspace(0, np.pi / 2, xf))[:, None]
    fi = np.sin(np.linspace(0, np.pi / 2, xf))[:, None]
    for _ in range(reps - 1):
        body = np.concatenate([body[:len(body) - xf], body[len(body) - xf:] * fo + seg[:xf] * fi, seg[xf:]])
    mono2 = body.mean(axis=1)
    env2 = np.array([np.sqrt(np.mean(mono2[i:i + hop] ** 2)) for i in range(0, len(mono2) - hop, hop)])
    db2 = 20 * np.log10(np.maximum(env2, 1e-9))
    lo, hi = int(112 / 0.05), int(142 / 0.05)
    win = 12
    best, best_v = lo, 1e9
    for i in range(lo, min(hi - win, len(db2) - win)):
        v = float(np.mean(db2[i:i + win]))
        if v < best_v:
            best, best_v = i, v
    t1 = (best + win // 2) * 0.05 if len(db2) > hi else len(body) / SR - 0.5
    seg = body[:int(t1 * SR)]

    sos_hp = signal.butter(2, 40, 'hp', fs=SR, output='sos')
    sos_lp = signal.butter(2, 8500, 'lp', fs=SR, output='sos')
    seg = signal.sosfilt(sos_lp, signal.sosfilt(sos_hp, seg, axis=0), axis=0)

    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, 'raw.wav')
        save_wav(raw, seg)
        p = run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-22:TP=-2:LRA=9:print_format=json', '-f', 'null', '-'])
        err = p.stderr.decode('utf-8', 'ignore')
        m = json.loads(err[err.rindex('{'):err.rindex('}') + 1])
        measured = {
            'measured_I': m['input_i'],
            'measured_TP': m['input_tp'],
            'measured_LRA': m['input_lra'],
            'measured_thresh': m['input_thresh'],
            'target_offset': m['target_offset'],
        }
        af = ('loudnorm=I=-22:TP=-2:LRA=9:linear=true:measured_I={measured_I}:measured_TP={measured_TP}:'
              'measured_LRA={measured_LRA}:measured_thresh={measured_thresh}:offset={target_offset}').format(**measured)
        norm = os.path.join(td, 'norm.wav')
        run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s24le', norm], check=True)
        y = load(norm, ch=2)
    y = fade(y, 2.5, 2.5)
    peak = np.max(np.abs(y))
    if peak > 0.98:
        y *= 0.98 / peak
    dst = os.path.join(OUT, 'ch11.mp3')
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'out.wav')
        save_wav(w, y)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '160k', '-ar', str(SR), '-ac', '2', dst], check=True)
    print(f'[bgm] ch11.mp3  xun looped x{reps} (source {len(seg) / SR:.1f}s)  out {t1:.1f}s  '
          f'peak={20 * np.log10(np.max(np.abs(y))):.1f}dB  rms={20 * np.log10(np.sqrt(np.mean(y ** 2))):.1f}dB')


def build_bgm_ch12():
    """第十二章《彭城大风》BGM：二胡《江河水》节选，规格与 ch01–ch06.mp3 完全一致。

    输入 BGM_DIR/jiangheshui.ogg（File:江河水.ogg，CC BY-SA 4.0，黄海怀编曲 / David290 录音）。
    处理：取原曲开头起音 → 在 112s–142s 之间找能量最低的乐句间隙收尾（便于循环衔接）
    → 40Hz 高通 + 8.5kHz 低通柔化 → loudnorm 两遍线性标准化（I=-22 / TP=-2 / LRA=9）
    → 首尾各 2.5 秒余弦淡入淡出 → 立体声 160kbps MP3。
    """
    src = os.path.join(BGM_DIR, 'jiangheshui.ogg')
    x = load(src, ch=2)
    mono = x.mean(axis=1)
    hop = int(0.05 * SR)
    env = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
    db = 20 * np.log10(np.maximum(env, 1e-9))
    t0 = 0.0
    lo, hi = int(112 / 0.05), int(142 / 0.05)
    win = 12
    best, best_v = lo, 1e9
    for i in range(lo, min(hi - win, len(db) - win)):
        v = float(np.mean(db[i:i + win]))
        if v < best_v:
            best, best_v = i, v
    t1 = (best + win // 2) * 0.05 if len(db) > hi else len(x) / SR - 0.5
    seg = x[int(t0 * SR):int(t1 * SR)]

    sos_hp = signal.butter(2, 40, 'hp', fs=SR, output='sos')
    sos_lp = signal.butter(2, 8500, 'lp', fs=SR, output='sos')
    seg = signal.sosfilt(sos_lp, signal.sosfilt(sos_hp, seg, axis=0), axis=0)

    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, 'raw.wav')
        save_wav(raw, seg)
        p = run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-22:TP=-2:LRA=9:print_format=json', '-f', 'null', '-'])
        err = p.stderr.decode('utf-8', 'ignore')
        m = json.loads(err[err.rindex('{'):err.rindex('}') + 1])
        measured = {
            'measured_I': m['input_i'],
            'measured_TP': m['input_tp'],
            'measured_LRA': m['input_lra'],
            'measured_thresh': m['input_thresh'],
            'target_offset': m['target_offset'],
        }
        af = ('loudnorm=I=-22:TP=-2:LRA=9:linear=true:measured_I={measured_I}:measured_TP={measured_TP}:'
              'measured_LRA={measured_LRA}:measured_thresh={measured_thresh}:offset={target_offset}').format(**measured)
        norm = os.path.join(td, 'norm.wav')
        run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s24le', norm], check=True)
        y = load(norm, ch=2)
    y = fade(y, 2.5, 2.5)
    peak = np.max(np.abs(y))
    if peak > 0.98:
        y *= 0.98 / peak
    dst = os.path.join(OUT, 'ch12.mp3')
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'out.wav')
        save_wav(w, y)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '160k', '-ar', str(SR), '-ac', '2', dst], check=True)
    print(f'[bgm] ch12.mp3  segment {t0:.1f}s–{t1:.1f}s ({t1 - t0:.1f}s)  peak={20 * np.log10(np.max(np.abs(y))):.1f}dB  '
          f'rms={20 * np.log10(np.sqrt(np.mean(y ** 2))):.1f}dB')


# ---------------------------------------------------------------- 点击声
def build_click():
    """物理声学建模：红木轻叩 / 青玉落案。
    两枚带衰减的模态共振（420Hz 木腔 + 980Hz 面板）+ 极轻的 1.9kHz 触点泛音 +
    2ms 的带通噪声「纸木触感」瞬态。整体温暖中低频，绝无塑料滴答感。"""
    n = int(0.11 * SR)
    t = np.arange(n) / SR
    att = 1 - np.exp(-t / 0.0012)          # 1.2ms 起音
    body = 0.95 * np.sin(2 * np.pi * 420 * t) * np.exp(-t / 0.030)
    panel = 0.42 * np.sin(2 * np.pi * 980 * t + 0.4) * np.exp(-t / 0.017)
    touch = 0.10 * np.sin(2 * np.pi * 1900 * t + 1.1) * np.exp(-t / 0.007)
    noise = RNG.standard_normal(n)
    sos = signal.butter(2, [1400, 3800], 'bp', fs=SR, output='sos')
    noise = signal.sosfilt(sos, noise) * np.exp(-t / 0.0028) * 0.16
    x = (body + panel + touch + noise) * att
    x = fade(x, 0.002, 0.02)
    x *= 10 ** (-5.0 / 20) / np.max(np.abs(x))
    stereo = np.stack([x, x], axis=1)
    dst = os.path.join(OUT, 'sfx-click.mp3')
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, 'c.wav')
        save_wav(w, stereo)
        run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', str(SR), '-ac', '2', dst], check=True)
    spec = np.abs(np.fft.rfft(x))
    f = np.fft.rfftfreq(len(x), 1 / SR)
    print(f'[sfx] sfx-click.mp3  len={n / SR:.3f}s  centroid={float((f * spec ** 2).sum() / (spec ** 2).sum()):.0f}Hz  peak=-5.0dB')


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    # JS_ONLY=ch02 时只重建第二章 BGM（其余素材需各自的原始下载件）
    only = os.environ.get('JS_ONLY')
    only_set = set(only.split(',')) if only else None

    def want(k):
        return only_set is None or k in only_set

    if want('ch01'):
        build_bgm()
        build_page('page1.ogg', 'sfx-page-1.mp3', 1)
        build_page('pages.ogg', 'sfx-page-2.mp3', 2)
        build_click()
    if want('ch02'):
        build_bgm_ch02()
    if want('ch03'):
        build_bgm_ch03()
    if want('ch04'):
        build_bgm_ch04()
    if want('ch05'):
        build_bgm_ch05()
    if want('ch06'):
        build_bgm_ch06()
    if want('ch11'):
        build_bgm_ch11()
    if want('ch12'):
        build_bgm_ch12()
    for f in ('ch01.mp3', 'ch02.mp3', 'ch03.mp3', 'ch04.mp3', 'ch05.mp3', 'ch06.mp3', 'ch11.mp3', 'ch12.mp3', 'sfx-page-1.mp3', 'sfx-page-2.mp3', 'sfx-click.mp3'):
        p = os.path.join(OUT, f)
        d = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration,bit_rate:stream=codec_name,sample_rate,channels',
                 '-of', 'default=nw=1', p]).stdout.decode()
        print(f'  {f}: {os.path.getsize(p)} bytes | ' + ' '.join(d.split()))
