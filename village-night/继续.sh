#!/bin/sh
# 继续这支片子。CPU 重：渲染约 9 分钟，QA 约 8 分钟（2 核机器上）。
# 用法：sh 继续.sh            # 渲染 + QA
#       sh 继续.sh render     # 只渲染
set -e
cd "$(dirname "$0")"
export PATH="$HOME/.local/bin:$PATH"

echo "== 渲染 15 秒成片"
cd 代码工程
uv run --with playwright python render.py --film village \
  --out ../成片.mp4 --audio ../配乐.wav --fps 30
cd ..

if [ "$1" = "render" ]; then exit 0; fi

echo "== QA（稳定 / 效率 / 动感 / 流畅 / 框景）"
python3 ~/.config/opencode/skills/huashu-art-motion/scripts/qa.py \
  --project 代码工程 --film village --ids vg_01,vg_02,vg_03,vg_04 \
  --fps 30 --out qa

echo "== 门禁预检"
python3 ~/.config/opencode/skills/huashu-art-motion/scripts/film_gate.py 成片.mp4 || true

echo
echo "下一步：派一个独立 agent 只看成片，把结论写进 审片/，再跑："
echo "  python3 ~/.config/opencode/skills/huashu-art-motion/scripts/deliver.py 成片.mp4 \\"
echo "    --project 代码工程 --qa qa --root . --out output/"
