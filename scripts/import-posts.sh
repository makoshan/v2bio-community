#!/bin/bash
# v2bio 通用文稿/视频笔记批量预检与导入入口
# 用法：
#   bash scripts/import-posts.sh <zip|jsonl|csv|md_dir> [--dry-run] [--author=mako] [--only=id1,id2]
#   bash scripts/import-posts.sh <zip|jsonl|csv|md_dir> --apply --author=mako [--only=id1,id2]
#   bash scripts/import-posts.sh --selftest <zip_or_jsonl>   # 复制隔离临时 SQLite 库验证导入、FTS5 搜索与二次幂等，不碰线上库
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [ "${1:-}" = "--selftest" ]; then
  SAMPLE_SRC="${2:?Usage: $0 --selftest <zip|jsonl|md_dir>}"
  TMP_DIR="$(mktemp -d)"
  trap '/bin/rm -rf "$TMP_DIR"' EXIT
  command cp -f "$ROOT/data/sqlite/primary.sqlite3" "$TMP_DIR/primary.sqlite3"
  cat > "$TMP_DIR/database.yml" <<EOF
development:
  primary:
    adapter: sqlite3
    timeout: 2000
    database: $TMP_DIR/primary.sqlite3
EOF

  echo "== [Selftest 1/3] Isolated DB apply =="
  (
    cd "$ROOT/forum"
    DATABASE_URL="sqlite3:$TMP_DIR/primary.sqlite3" BUNDLE_PATH=vendor/bundle RAILS_ENV=development \
      PATH="/opt/homebrew/opt/ruby@4.0/bin:/opt/homebrew/opt/sqlite/bin:/opt/homebrew/bin:$PATH" \
      bundle exec rails runner script/import_posts.rb "$SAMPLE_SRC" --apply --author=mako
  )

  echo "== [Selftest 2/3] Verify second run is 100% idempotent (0 created) =="
  out2="$(
    cd "$ROOT/forum"
    DATABASE_URL="sqlite3:$TMP_DIR/primary.sqlite3" BUNDLE_PATH=vendor/bundle RAILS_ENV=development \
      PATH="/opt/homebrew/opt/ruby@4.0/bin:/opt/homebrew/opt/sqlite/bin:/opt/homebrew/bin:$PATH" \
      bundle exec rails runner script/import_posts.rb "$SAMPLE_SRC" --apply --author=mako
  )"
  printf '%s\n' "$out2" | grep -q 'created: 0' || { echo "SELFTEST FAIL: second run was not idempotent" >&2; exit 1; }

  echo "== [Selftest 3/3] Verify SQLite FTS5 indexed imported video articles =="
  fts_cnt="$(/opt/homebrew/opt/sqlite/bin/sqlite3 "$TMP_DIR/primary.sqlite3" "SELECT count(*) FROM story_texts_fts WHERE story_texts_fts MATCH 'OpenEMG';")"
  [ "$fts_cnt" -ge 1 ] || { echo "SELFTEST FAIL: FTS5 did not index imported OpenEMG post" >&2; exit 1; }
  echo "✓ import-posts.sh selftest PASSED (isolated DB + idempotency + FTS5 count=$fts_cnt; live DB untouched)"
  exit 0
fi

cd "$ROOT/forum"
env -u DATABASE_URL BUNDLE_PATH=vendor/bundle RAILS_ENV=development \
  PATH="/opt/homebrew/opt/ruby@4.0/bin:/opt/homebrew/opt/sqlite/bin:/opt/homebrew/bin:$PATH" \
  bundle exec rails runner script/import_posts.rb "$@"
