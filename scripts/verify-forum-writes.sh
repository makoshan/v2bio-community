#!/bin/bash
# 在独立的测试库里走真实登录、发帖和投票路由，再另起 Rails 进程读取结果。
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
QA_DB_DIR="$(mktemp -d)"
trap 'rm -rf "$QA_DB_DIR"' EXIT
export QA_DB_DIR RAILS_ENV=test BUNDLE_PATH=vendor/bundle
export DATABASE_URL="sqlite3:$QA_DB_DIR/primary.sqlite3"
export CACHE_DATABASE_URL="sqlite3:$QA_DB_DIR/cache.sqlite3"
export QUEUE_DATABASE_URL="sqlite3:$QA_DB_DIR/queue.sqlite3"
export RACK_ATTACK_DATABASE_URL="sqlite3:$QA_DB_DIR/rack_attack.sqlite3"
if command -v brew >/dev/null; then
  export PATH="$(brew --prefix ruby@4.0)/bin:$(brew --prefix sqlite)/bin:$PATH"
fi
cd "$ROOT/forum"
bundle exec rails runner "$ROOT/scripts/forum-write-probe.rb" write
bundle exec rails runner "$ROOT/scripts/forum-write-probe.rb" read

# 对同一个文稿执行发布、撤回、预检与重复导入，验证旧文包不能把帖子重新发布。
cat > "$QA_DB_DIR/withdrawn.jsonl" <<'JSONL'
{"id":"qa-withdrawn","title":"撤回后的重复导入验收","tags":["semg"],"description":"用于验证文稿撤回后重新导入相同来源的行为。"}
JSONL
bundle exec rails runner script/import_posts.rb "$QA_DB_DIR/withdrawn.jsonl" --apply > "$QA_DB_DIR/import.log"
grep -q 'CREATED' "$QA_DB_DIR/import.log"
bundle exec rails runner 'Story.find_by!(title: "撤回后的重复导入验收").update!(is_deleted: true)'
for mode in --dry-run --apply; do
  bundle exec rails runner script/import_posts.rb "$QA_DB_DIR/withdrawn.jsonl" "$mode" > "$QA_DB_DIR/import.log"
  grep -q 'SKIP_WITHDRAWN' "$QA_DB_DIR/import.log"
done
bundle exec rails runner 'abort "重复导入重新发布了撤回帖" unless Story.where(title: "撤回后的重复导入验收").pluck(:is_deleted) == [true]'
echo "通过：撤回后重复导入未创建公开帖子"
