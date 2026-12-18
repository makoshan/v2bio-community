#!/usr/bin/env bash
# v2bio 正式站发布前置硬闸：
# 1. 拒绝未提交或未跟踪的周刊/知识库/样式文件直推生产（--allow-dirty 仅限本机预览演练）
# 2. 跑通顶层静态门禁（含必红自检、Gwern 样式防穿透、编辑纯净度）
# 3. 跑通 v2bio-editorial-studio 中文风格门禁（含禁文末英文块与写稿自白）
# 4. 在真实无头浏览器执行运行期 DOM 断言并落盘整页（fullPage）截图
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
BASE=""
OUT_DIR=""
ALLOW_DIRTY=0
ROUTES="/weekly/,/weekly/flexemg/,/weekly/issue-001/,/weekly/issue-002/,/weekly/issue-003/,/weekly/issue-004/,/biohci/afe-and-electrodes/,/biohci/catalog/,/biohci/emg-canon/,/biohci/cross-donning/"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --base) BASE="$2"; shift 2 ;;
    --out-dir) OUT_DIR="$2"; shift 2 ;;
    --routes) ROUTES="$2"; shift 2 ;;
    --allow-dirty) ALLOW_DIRTY=1; shift ;;
    *) echo "未知参数: $1" >&2; exit 2 ;;
  esac
done

echo "== [1/4] 检查发布路径 Git 干净状态（禁止未跟踪/未提交草稿直推生产） =="
dirty="$(git -C "$ROOT" status --porcelain -- wiki/index.md wiki/about.md wiki/weekly.md wiki/weekly wiki/biohci wiki/sequences wiki/static forum/public/press scripts)"
if [[ -n "$dirty" ]]; then
  if [[ "$ALLOW_DIRTY" -eq 1 ]]; then
    echo "WARN: 使用 --allow-dirty 仅限本机预览演练，禁止用该状态同步正式站：" >&2
    printf '%s\n' "$dirty" >&2
  else
    echo "FAIL: 发布路径存在未提交或未跟踪文件，拒绝放行上线：" >&2
    printf '%s\n' "$dirty" >&2
    exit 1
  fi
fi

echo "== [2/4] 运行静态门禁与必红自检 =="
bash "$ROOT/scripts/check-all.sh"

echo "== [3/4] 运行周刊与知识库风格纯净度门禁 =="
python3 "$ROOT/.claude/skills/v2bio-editorial-studio/scripts/check_style.py" \
  "$ROOT/wiki/weekly.md" "$ROOT/wiki/weekly" "$ROOT/wiki/biohci"

echo "== [4/4] 运行真实无头浏览器 DOM 断言与整页截图 =="
if [[ -z "$BASE" ]]; then
  node "$ROOT/scripts/verify-rendered-pages.mjs" --selftest
  echo "提示：未传 --base，已完成浏览器门禁必红自检；正式上线前请传 --base <预览或公网地址> --out-dir <截图目录>"
else
  cmd=(node "$ROOT/scripts/verify-rendered-pages.mjs" --selftest --base "$BASE" --routes "$ROUTES")
  if [[ -n "$OUT_DIR" ]]; then
    cmd+=(--out-dir "$OUT_DIR")
  fi
  "${cmd[@]}"
fi

echo "✓ PREFLIGHT RELEASE GATE PASSED"
