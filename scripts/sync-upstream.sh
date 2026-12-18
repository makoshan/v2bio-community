#!/bin/bash
# v2bio 上游同步与无冲突预检工具（对齐 Lobsters 覆盖层架构 + Gwern 引擎隔离规范）
# 用法：
#   bash scripts/sync-upstream.sh --check          # 只读拉取并检查上游缺失、路径碰撞及 views_v2bio 遮蔽模板漂移
#   bash scripts/sync-upstream.sh sync-lobsters    # 校验干净后，用独立临时 GIT_INDEX_FILE 安全同步 lobsters-upstream/main
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

MODE="${1:---check}"

fetch_upstreams() {
  echo "== Fetching lobsters-upstream & gwern-upstream =="
  git fetch --filter=blob:none --no-tags lobsters-upstream HEAD:refs/remotes/lobsters-upstream/main
  git fetch --depth=40 --filter=blob:none --no-tags gwern-upstream HEAD:refs/remotes/gwern-upstream/main
}

check_status() {
  fetch_upstreams
  python3 - <<'PY'
import re, subprocess, sys
from pathlib import Path

root = Path.cwd()
lob_sha = subprocess.check_output(["git", "rev-parse", "--short=10", "lobsters-upstream/main"], cwd=root, text=True).strip()
gwern_sha = subprocess.check_output(["git", "rev-parse", "--short=10", "gwern-upstream/main"], cwd=root, text=True).strip()
print(f"lobsters-upstream/main = {lob_sha}")
print(f"gwern-upstream/main    = {gwern_sha}")

lock_txt = (root / "UPSTREAM.lock").read_text()
m = re.search(r"^lobsters_fork_base=([0-9a-f]+)", lock_txt, re.M)
base_sha = m.group(1) if m else lob_sha

up_files = set(subprocess.check_output(["git", "ls-tree", "-r", "--name-only", "lobsters-upstream/main"], cwd=root, text=True).splitlines())
head_forum = set(subprocess.check_output(["git", "ls-tree", "-r", "--name-only", "HEAD:forum"], cwd=root, text=True).splitlines())
missing = sorted(up_files - head_forum)

# 检查 views_v2bio/<rel> 遮蔽的同名上游模板 app/views/<rel> 是否自 lobsters_fork_base 以来发生过上游变更
shadowed = sorted(
    p[len("app/views_v2bio/"):] for p in head_forum if p.startswith("app/views_v2bio/")
)
drifted_templates = []
for rel in shadowed:
    up_view = f"app/views/{rel}"
    if up_view in up_files:
        rc = subprocess.call(
            ["git", "diff", "--quiet", f"{base_sha}:{up_view}", f"lobsters-upstream/main:{up_view}"],
            cwd=root,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        if rc == 1:
            drifted_templates.append(up_view)

print(f"Upstream Lobsters files: {len(up_files)} | Missing in HEAD:forum: {len(missing)}")
print(f"Shadowed templates in views_v2bio: {len(shadowed)} | Drifted upstream since {base_sha}: {len(drifted_templates)}")
if drifted_templates:
    print(f"NOTICE: Review shadowed templates changed upstream: {drifted_templates}")
if missing:
    print(f"FAIL: missing upstream files in HEAD:forum: {missing}", file=sys.stderr)
    sys.exit(1)
print("✓ Preflight clean: 0 missing upstream files, shadowed template drift audited")
PY
}

sync_lobsters() {
  if [ -n "$(git status --porcelain -- forum)" ]; then
    echo "ABORT: forum/ has uncommitted changes. Commit or clean forum/ before running sync-lobsters." >&2
    exit 1
  fi

  fetch_upstreams
  local lob_sha gwern_sha ruby_ver tmp_idx
  lob_sha="$(git rev-parse --short=10 lobsters-upstream/main)"
  gwern_sha="$(git rev-parse --short=10 gwern-upstream/main)"
  ruby_ver="$(/opt/homebrew/opt/ruby@4.0/bin/ruby -e 'print RUBY_VERSION')"
  tmp_idx="$(mktemp)"
  trap '/bin/rm -f "$tmp_idx"' EXIT

  local tmp_dir="$ROOT/data/tmp-lobsters-sync"
  local preserve_dir="$ROOT/data/tmp-lobsters-preserve"
  /bin/rm -rf "$tmp_dir" "$preserve_dir"
  mkdir -p "$tmp_dir" "$preserve_dir"

  # 1. 保存非上游自有扩展文件与被忽略的本地目录/密钥
  python3 - "$preserve_dir" <<'PY'
import shutil, subprocess, sys
from pathlib import Path

root = Path.cwd()
preserve = Path(sys.argv[1])
up_set = set(subprocess.check_output(["git", "ls-tree", "-r", "--name-only", "lobsters-upstream/main"], cwd=root, text=True).splitlines())
tracked = [p[len("forum/"):] for p in subprocess.check_output(["git", "ls-files", "forum"], cwd=root, text=True).splitlines()]

for rel in tracked:
    if rel not in up_set:
        src = root / "forum" / rel
        dst = preserve / "overlay" / rel
        if src.exists() or src.is_symlink():
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst, follow_symlinks=False)

for rel in (".bundle", "config/database.yml", "config/master.key", "config/credentials", "log", "tmp", "storage"):
    src = root / "forum" / rel
    dst = preserve / "local" / rel
    if src.is_dir():
        shutil.copytree(src, dst, symlinks=True)
    elif src.is_file():
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
PY

  # 2. 使用一次性临时 GIT_INDEX_FILE 检出上游树（绝不触碰本仓 .git/index）
  GIT_INDEX_FILE="$tmp_idx" git read-tree lobsters-upstream/main
  GIT_INDEX_FILE="$tmp_idx" git checkout-index -a -f --prefix="$tmp_dir/"
  /bin/rm -f "$tmp_idx"

  [ -d "$ROOT/forum/vendor/bundle" ] && mkdir -p "$tmp_dir/vendor" && /bin/mv "$ROOT/forum/vendor/bundle" "$tmp_dir/vendor/bundle"
  /bin/rm -rf "$ROOT/forum"
  /bin/mv "$tmp_dir" "$ROOT/forum"

  # 3. 恢复兼容钩子、覆盖层与本地忽略文件
  printf '%s\n' "$ruby_ver" > "$ROOT/forum/.ruby-version"
  python3 - "$preserve_dir" <<'PY'
import shutil, sys
from pathlib import Path

root = Path.cwd()
preserve = Path(sys.argv[1])
forum = root / "forum"

gemfile = forum / "Gemfile"
gemfile.write_text(gemfile.read_text().replace('gem "commonmarker", "~> 2.6.3"', 'gem "commonmarker", ">= 2.6.3"'))
routes = forum / "config/routes.rb"
rtxt = routes.read_text()
if "draw :v2bio" not in rtxt:
    routes.write_text(rtxt.replace("Rails.application.routes.draw do\n", "Rails.application.routes.draw do\n  draw :v2bio\n", 1))

for base_sub in ("overlay", "local"):
    bdir = preserve / base_sub
    if not bdir.exists():
        continue
    for item in bdir.rglob("*"):
        rel = item.relative_to(bdir)
        dst = forum / rel
        if item.is_symlink() or item.is_file():
            dst.parent.mkdir(parents=True, exist_ok=True)
            if dst.exists() or dst.is_symlink():
                dst.unlink()
            shutil.copy2(item, dst, follow_symlinks=False)
PY
  /bin/rm -rf "$preserve_dir"

  # 4. 强制入库全部上游文件并更新 UPSTREAM.lock
  python3 - <<'PY'
import subprocess
from pathlib import Path
root = Path.cwd()
up_files = subprocess.check_output(["git", "ls-tree", "-r", "--name-only", "lobsters-upstream/main"], cwd=root, text=True).splitlines()
subprocess.check_call(["git", "add", "-f", "--"] + [f"forum/{p}" for p in up_files], cwd=root)
PY

  # 只更新本次同步的提交，保留独立锁定的 Wiki 编译器版本。
  python3 - "$ROOT/UPSTREAM.lock" "$lob_sha" "$gwern_sha" <<'PYLOCK'
import sys
from pathlib import Path
path = Path(sys.argv[1])
updated = {"lobsters_fork_base": sys.argv[2], "lobsters_latest_fetched": sys.argv[2],
           "gwern_latest_fetched": sys.argv[3]}
lines = []
for line in path.read_text().splitlines():
    key = line.partition("=")[0]
    lines.append(f"{key}={updated[key]}" if key in updated else line)
path.write_text("\n".join(lines) + "\n")
PYLOCK

  echo "✓ Synced forum/ to lobsters-upstream/main ($lob_sha) safely via isolated index."
}

case "$MODE" in
  --check|status) check_status ;;
  sync-lobsters) sync_lobsters ;;
  *)
    echo "Usage: $0 {--check|sync-lobsters}" >&2
    exit 2
    ;;
esac
