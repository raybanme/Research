#!/usr/bin/env python3
"""15 秒村夜配乐：128 BPM 严格网格，纯标准库合成（无采样、无第三方包）。

网格：128 BPM → 每拍 0.46875s，每八分音符 0.234375s，每小节 1.875s。
四镜各 8 个八分音符 = 3.75s，四镜正好 15.0s；镜头切换（0 / 3.75 / 7.5 / 11.25）上都有一记短促的木质拨弦。

配器：坦布拉式持续低音（Sa-Pa-Sa）、三音动机（D-F-A）换三种音色、塔布拉式低音鼓、边框鼓轻击、竹笛式长音（带揉弦）。
输出：同目录 配乐.wav —— 48kHz / 立体声 / 15.0s，真峰 -1.5 dBFS。
"""
import math
import random
import struct
import wave
from pathlib import Path

SR = 48000
BPM = 128.0
BEAT = 60.0 / BPM                 # 0.46875
EIGHTH = BEAT / 2                 # 0.234375
BAR = BEAT * 4                    # 1.875
DUR = 15.0
N = int(DUR * SR)

L = [0.0] * N
R = [0.0] * N
rnd = random.Random(20261201)

NOTE = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def hz(name):
    s = NOTE[name[0]]
    i = 1
    while i < len(name) and name[i] in "#b":
        s += 1 if name[i] == "#" else -1
        i += 1
    midi = 12 * (int(name[i:]) + 1) + s
    return 440.0 * 2 ** ((midi - 69) / 12)


def put(buf_l, buf_r, start, sig, gain, pan):
    s = int(start * SR)
    if s >= N:
        return
    if s < 0:
        sig = sig[-s:]
        s = 0
    n = min(len(sig), N - s)
    gl = gain * math.cos((pan + 1) * math.pi / 4)
    gr = gain * math.sin((pan + 1) * math.pi / 4)
    for k in range(n):
        v = sig[k]
        buf_l[s + k] += v * gl
        buf_r[s + k] += v * gr


def pluck(f, dur, bright=0.5):
    """拨弦：几个谐波＋指数衰减，起音略软。"""
    n = int(dur * SR)
    out = [0.0] * n
    parts = [(1.0, 1.0), (2.01, 0.5 * bright), (3.02, 0.28 * bright), (4.05, 0.14 * bright)]
    for mult, amp in parts:
        w = 2 * math.pi * f * mult / SR
        dec = math.exp(-3.2 / (dur * SR))
        phase = rnd.random() * 6.283
        e = amp
        for k in range(n):
            out[k] += e * math.sin(w * k + phase)
            e *= dec
    # 起音包络
    atk = int(0.004 * SR)
    for k in range(min(atk, n)):
        out[k] *= k / atk
    return out


def flute(f, dur):
    n = int(dur * SR)
    out = [0.0] * n
    for k in range(n):
        t = k / SR
        vib = 1.0 + 0.004 * math.sin(2 * math.pi * 5.2 * t) * min(1.0, t / 0.25)
        env = min(1.0, t / 0.12) * min(1.0, (dur - t) / 0.35)
        body = math.sin(2 * math.pi * f * vib * t)
        body += 0.18 * math.sin(4 * math.pi * f * vib * t)
        body += 0.06 * math.sin(6 * math.pi * f * vib * t)
        out[k] = body * env
    return out


def thump(f0, f1, dur):
    """塔布拉低音：从 f0 滑到 f1，快衰减。"""
    n = int(dur * SR)
    out = [0.0] * n
    ph = 0.0
    for k in range(n):
        q = k / n
        f = f0 + (f1 - f0) * q
        ph += 2 * math.pi * f / SR
        out[k] = math.sin(ph) * math.exp(-6.0 * q)
    return out


def tick(dur=0.06):
    n = int(dur * SR)
    out = [0.0] * n
    prev = 0.0
    for k in range(n):
        q = k / n
        x = rnd.uniform(-1, 1)
        prev = prev * 0.72 + x * 0.28          # 一阶低通，去掉刺耳的高频
        out[k] = prev * math.exp(-16.0 * q)
    return out


def soften(sig, coef=0.55):
    out = [0.0] * len(sig)
    prev = 0.0
    for k, v in enumerate(sig):
        prev = prev * coef + v * (1 - coef)
        out[k] = prev
    return out


# ---------- 1. 坦布拉式持续音：整支片子不断，随段落慢慢起伏 ----------
def drone():
    voices = [(hz("D2"), 0.30), (hz("D3"), 0.26), (hz("A3"), 0.20), (hz("D4"), 0.12)]
    n = N
    for f, amp in voices:
        for ch, pan in ((L, -1), (R, 1)):
            det = 1.0 + (0.0012 if pan > 0 else -0.0012)
            w = 2 * math.pi * f * det / SR
            for k in range(n):
                t = k / SR
                lfo = 0.82 + 0.18 * math.sin(2 * math.pi * 0.11 * t + (0.7 if pan > 0 else 0))
                ch[k] += math.sin(w * k) * amp * 0.06 * lfo


drone()

# ---------- 2. 三音动机 D-F-A，按段落换音色 ----------
MOTIF = ["D4", "F4", "A4"]
pluck_order = [
    (0.0, ["D4", "A4"], 0.55),
    (BAR * 2, ["D4", "F4", "A4"], 0.5),
    (BAR * 4, ["F4", "A4", "D5"], 0.55),
    (BAR * 6, ["A4", "F4", "D4"], 0.5),
]
for t0, notes, amp in pluck_order:
    for i, nm in enumerate(notes):
        put(L, R, t0 + i * BEAT, pluck(hz(nm), 1.1, 0.55), amp * 0.22, -0.25 + 0.25 * i)

# 竹笛：第 3、4 小节起，一句长音跨两小节
for t0, nm, dur, amp in [(BAR * 2, "A4", 1.6, 0.16), (BAR * 3, "F4", 1.4, 0.14),
                         (BAR * 4, "D5", 1.8, 0.17), (BAR * 5, "A4", 1.3, 0.13),
                         (BAR * 6, "F4", 1.9, 0.15)]:
    put(L, R, t0, flute(hz(nm), dur), amp, 0.15)

# ---------- 3. 打击：塔布拉低音在 1、3 拍，边框鼓在 2、4 拍 ----------
for bar in range(8):
    t = bar * BAR
    put(L, R, t, thump(96, 54, 0.55), 0.42, 0.0)
    put(L, R, t + BEAT * 2, thump(104, 58, 0.5), 0.34, 0.0)
    for b in (1, 3):
        put(L, R, t + b * BEAT, tick(), 0.16, -0.3)
        put(L, R, t + b * BEAT + EIGHTH, tick(), 0.09, 0.35)

# 后半段加密：每小节末尾加一记轻拨
for bar in range(4, 8):
    put(L, R, bar * BAR + BEAT * 3.5, tick(0.05), 0.12, 0.5)

# ---------- 4. 镜头切换点上的一记木质音（和画面硬切同帧）----------
for i, t in enumerate([0.0, BAR * 2, BAR * 4, BAR * 6]):
    put(L, R, t, pluck(hz("D5"), 0.7, 0.7), 0.26, 0.0)
    put(L, R, t + 0.006, pluck(hz("A4"), 0.9, 0.5), 0.18, 0.2)

# 结尾：最后一小节收在一个低音拨弦上，让它自然衰减掉
put(L, R, BAR * 7 + BEAT * 2, pluck(hz("D3"), 2.2, 0.4), 0.34, 0.0)

# ---------- 5. 空间感：几层错开的短延迟 ----------
def space(buf):
    out = list(buf)
    for delay_ms, gain, sign in ((37, 0.16, 1), (61, 0.11, 1), (97, 0.07, 1)):
        d = int(delay_ms / 1000 * SR)
        for k in range(d, N):
            out[k] += buf[k - d] * gain * sign
    return out


L = space(L)
R = space(R)

# ---------- 6. 归一化到真峰 -1.5 dBFS，并做轻度软限幅 ----------
peak = max(max(abs(v) for v in L), max(abs(v) for v in R))
target = 10 ** (-2.2 / 20)
g = target / peak if peak > 0 else 1.0
frames = bytearray()
for k in range(N):
    l = math.tanh(L[k] * g * 1.15) / math.tanh(1.15)
    r = math.tanh(R[k] * g * 1.15) / math.tanh(1.15)
    frames += struct.pack("<hh", int(max(-1, min(1, l)) * 32767), int(max(-1, min(1, r)) * 32767))

out = Path(__file__).with_name("配乐.wav")
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(bytes(frames))
print(f"wrote {out}  {DUR:.2f}s  {SR}Hz stereo")
