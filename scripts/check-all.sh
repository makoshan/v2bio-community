#!/bin/bash
# v2bio 顶层静态门禁统一入口（对齐 AGENTS.md：必红自检 + Token/双语词典/隐私/上游锁检查 + 禁宽泛杀进程扫描）
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [[ ! -s "$ROOT/wiki/_site/index.html" ]]; then
  bash "$ROOT/wiki/build-production.sh" --local
fi

node "$ROOT/scripts/check.mjs" --selftest
python3 "$ROOT/scripts/check-page-assets.py" --selftest
python3 "$ROOT/.claude/skills/v2bio-editorial-studio/scripts/check_style.py" --selftest
python3 "$ROOT/.claude/skills/v2bio-editorial-studio/scripts/check_style.py" "$ROOT/wiki/weekly.md" "$ROOT/wiki/weekly" "$ROOT/wiki/biohci"
ruby "$ROOT/scripts/deploy/strip-forum-english-summaries.rb" --selftest
bash "$ROOT/scripts/check-no-pkill.sh" --selftest >/dev/null
bash "$ROOT/scripts/check-no-pkill.sh" "$ROOT" scripts .claude/skills/verify-v2bio/scripts .claude/skills/v2bio-editorial-studio/scripts
echo "✓ check-all.sh PASSED"
