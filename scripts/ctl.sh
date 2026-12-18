#!/bin/bash
# v2bio 进程守卫与生命周期管理脚本（Lobsters 2026-11 纯 SQLite3+FTS5 + Gwern 同源网关）
# 安全约定：status/--check 纯只读；SECRET_KEY_BASE 由 Python 子进程从文件读入环境变量字典，绝不出现在命令行 argv。
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RUN_DIR="$ROOT/data/run"
SQLITE_DIR="$ROOT/data/sqlite"

LEGACY_DB_PID_FILE="$RUN_DIR/mariadb.pid"
FORUM_PID_FILE="$RUN_DIR/forum.pid"
GW_PID_FILE="$RUN_DIR/gateway.pid"
SECRET_FILE="$RUN_DIR/secret_key_base"
GATE_FILE="$RUN_DIR/gate_passphrase.txt"
ENV_FILE="$RUN_DIR/v2bio.env"
ORIGIN_STATE="$RUN_DIR/origin-state"

# 启停、冻结共用一把进程锁。旧的 start 排在冻结之后时会重新读取持久模式。
case "${1:-status}" in
  start|stop-web|stop-all|origin-freeze|origin-redirect|origin-resume)
    if [[ "${V2BIO_CTL_LOCKED:-}" != "$RUN_DIR" ]]; then
      mkdir -p "$RUN_DIR"
      exec python3 - "$RUN_DIR" "$0" "$@" <<'PYLOCK'
import fcntl, os, subprocess, sys
run_dir, script, *args = sys.argv[1:]
with open(os.path.join(run_dir, "ctl.lock"), "a") as lock:
    fcntl.flock(lock, fcntl.LOCK_EX)
    sys.exit(subprocess.call(["/bin/bash", script, *args],
                             env={**os.environ, "V2BIO_CTL_LOCKED": run_dir}))
PYLOCK
    fi
    ;;
esac

origin_mode() {
  if [[ ! -e "$ORIGIN_STATE" ]]; then echo active; else cat "$ORIGIN_STATE"; fi
}


ensure_runtime_files() {
  mkdir -p "$RUN_DIR" "$SQLITE_DIR"
  if [ ! -f "$SECRET_FILE" ]; then
    /opt/homebrew/opt/ruby@4.0/bin/ruby -rsecurerandom -e 'print SecureRandom.hex(64)' > "$SECRET_FILE"
    chmod 600 "$SECRET_FILE"
  fi
  if [ ! -f "$GATE_FILE" ]; then
    local rand_gate
    rand_gate="$(/opt/homebrew/opt/ruby@4.0/bin/ruby -rsecurerandom -e 'print SecureRandom.alphanumeric(10).upcase')"
    printf 'WeChat 入群动态核验码: V2BIO-%s | Discord: #biohci-bench\n' "$rand_gate" > "$GATE_FILE"
    chmod 600 "$GATE_FILE"
  fi
  if [ -f "$ROOT/forum/config/database.v2bio.yml" ] && [ ! -f "$ROOT/forum/config/database.yml" ]; then
    command cp -f "$ROOT/forum/config/database.v2bio.yml" "$ROOT/forum/config/database.yml"
  fi
}

spawn_detached() {
  local logfile="$1"
  local secret_file="${2:-}"
  shift 2
  python3 - "$logfile" "$secret_file" "$ENV_FILE" "$@" <<'PY'
import os, pathlib, subprocess, sys
logfile = sys.argv[1]
secret_file = sys.argv[2]
env_file = sys.argv[3]
cmd = sys.argv[4:]
child_env = dict(os.environ)
# 加载未入库的运行期配置（如 V2BIO_DOMAIN / V2BIO_SSL / V2BIO_EXTRA_BIND），外层已传值优先
if env_file and os.path.exists(env_file):
    for raw in pathlib.Path(env_file).read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k = k.strip()
        v = v.strip().strip('"').strip("'")
        if k and k not in child_env:
            child_env[k] = v
child_env.pop("DATABASE_URL", None)
if secret_file and os.path.exists(secret_file):
    child_env["SECRET_KEY_BASE"] = pathlib.Path(secret_file).read_text().strip()
    child_env["BUNDLE_PATH"] = "vendor/bundle"
    # 部署配置显式选择生产模式。原有四个 SQLite 文件继续服务同一社区。
    mode = child_env.get("V2BIO_RAILS_ENV", "development")
    if mode not in ("production", "development"):
        raise SystemExit("V2BIO_RAILS_ENV 只接受 production 或 development")
    child_env["RAILS_ENV"] = child_env["RACK_ENV"] = mode
    if mode == "production":
        db_dir = pathlib.Path(secret_file).resolve().parents[1] / "sqlite"
        for name in ("primary", "cache", "queue", "rack_attack"):
            child_env[name.upper() + "_DATABASE_URL"] = "sqlite3:" + str(db_dir / (name + ".sqlite3"))
        child_env["RAILS_SERVE_STATIC_FILES"] = "1"
    child_env["WEB_CONCURRENCY"] = "0"
    child_env["OBJC_DISABLE_INITIALIZE_FORK_SAFETY"] = "YES"
    child_env["PATH"] = f"/opt/homebrew/opt/ruby@4.0/bin:/opt/homebrew/opt/sqlite/bin:/opt/homebrew/bin:{child_env.get('PATH', '')}"
with open(os.devnull, "rb") as devnull, open(logfile, "ab") as out:
    if secret_file and child_env["RAILS_ENV"] == "production":
        subprocess.run(["bundle", "exec", "rails", "assets:precompile"], env=child_env,
                       stdin=devnull, stdout=out, stderr=out, check=True)
    p = subprocess.Popen(
        cmd,
        stdin=devnull,
        stdout=out,
        stderr=out,
        env=child_env,
        start_new_session=True,
        close_fds=True,
    )
    print(p.pid)
PY
}

is_pid_matching() {
  local pid_file="$1"
  local expected_substr="$2"
  if [ ! -f "$pid_file" ]; then
    return 1
  fi
  local pid
  pid="$(cat "$pid_file" 2>/dev/null || true)"
  if [ -z "$pid" ] || ! kill -0 "$pid" 2>/dev/null; then
    return 1
  fi
  local cmdline
  cmdline="$(ps -p "$pid" -o command= 2>/dev/null || true)"
  case "$cmdline" in
    *"$expected_substr"*) return 0 ;;
    *) return 1 ;;
  esac
}

stop_guarded() {
  local name="$1"
  local pid_file="$2"
  local expected_substr="$3"
  if is_pid_matching "$pid_file" "$expected_substr"; then
    local pid
    pid="$(cat "$pid_file")"
    kill "$pid" 2>/dev/null || true
    for _ in 1 2 3 4 5 6 7 8 9 10; do
      kill -0 "$pid" 2>/dev/null || break
      sleep 0.3
    done
    if is_pid_matching "$pid_file" "$expected_substr"; then
      echo "ERROR: $name is still running (pid $pid)" >&2
      return 1
    fi
    rm -f "$pid_file"
    echo "stopped $name (pid $pid)"
  else
    echo "$name not running"
  fi
}

has_sqlite_fts5() {
  [ -s "$SQLITE_DIR/primary.sqlite3" ] || return 1
  /opt/homebrew/opt/sqlite/bin/sqlite3 "$SQLITE_DIR/primary.sqlite3" \
    "SELECT name FROM sqlite_master WHERE name='story_texts_fts';" 2>/dev/null | grep -q 'story_texts_fts'
}

ensure_sqlite_ready() {
  if ! has_sqlite_fts5; then
    echo "Initializing SQLite3 + FTS5 databases & seeding v2bio..."
    (
      cd "$ROOT/forum"
      env -u DATABASE_URL BUNDLE_PATH=vendor/bundle RAILS_ENV=development \
        PATH="/opt/homebrew/opt/ruby@4.0/bin:/opt/homebrew/opt/sqlite/bin:/opt/homebrew/bin:$PATH" \
        bundle exec rails db:schema:load db:schema:load:cache db:schema:load:queue db:schema:load:rack_attack
      env -u DATABASE_URL BUNDLE_PATH=vendor/bundle RAILS_ENV=development \
        PATH="/opt/homebrew/opt/ruby@4.0/bin:/opt/homebrew/opt/sqlite/bin:/opt/homebrew/bin:$PATH" \
        bundle exec rails runner script/seed_v2bio.rb
      bash "$ROOT/scripts/import-posts.sh" "$ROOT/forum/content/semg-classics" --apply --author=mako
    )
  fi
  # 已运行的社区只补新标签，保留已有帖子、作者和评论。
  local show_exists
  show_exists="$(/opt/homebrew/opt/sqlite/bin/sqlite3 "$SQLITE_DIR/primary.sqlite3" "SELECT EXISTS(SELECT 1 FROM tags WHERE tag='show');")"
  if [[ "$show_exists" = 0 ]]; then
    (
      cd "$ROOT/forum"
      env -u DATABASE_URL BUNDLE_PATH=vendor/bundle RAILS_ENV=development \
        PATH="/opt/homebrew/opt/ruby@4.0/bin:/opt/homebrew/opt/sqlite/bin:/opt/homebrew/bin:$PATH" \
        bundle exec rails runner script/seed_showcase.rb
    )
  fi
}

start_gateway() {
  if ! is_pid_matching "$GW_PID_FILE" "$ROOT/gateway.mjs"; then
    local gw_pid code mode
    mode="$(origin_mode)"
    gw_pid="$(spawn_detached "$RUN_DIR/gateway.log" "" node "$ROOT/gateway.mjs")"
    echo "$gw_pid" > "$GW_PID_FILE"
    for _ in 1 2 3 4 5 6 7 8; do
      code="$(curl -s --max-time 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:3420/ || true)"
      case "$mode:$code" in active:200|frozen:503|redirect:307) break ;; esac
      sleep 0.3
    done
    is_pid_matching "$GW_PID_FILE" "$ROOT/gateway.mjs" || { echo "ERROR: gateway(:3420) failed to start" >&2; exit 1; }
  fi
}

quiesce_forum() {
  if is_pid_matching "$FORUM_PID_FILE" "127.0.0.1:3421"; then
    local pid
    pid="$(cat "$FORUM_PID_FILE")"
    if ! lsof -a -p "$pid" -d cwd -Fn | grep -Fqx "n$ROOT/forum"; then
      echo "ERROR: forum pid does not belong to this checkout" >&2
      return 1
    fi
  fi
  stop_guarded "forum" "$FORUM_PID_FILE" "127.0.0.1:3421"
  if lsof -nP -iTCP:3421 -sTCP:LISTEN -t >/dev/null; then
    echo "ERROR: forum port 3421 is still occupied" >&2
    return 1
  fi
}

set_origin_mode() {
  local new_mode="$1" current
  current="$(origin_mode)"
  if [[ "$new_mode" == active && -e "$RUN_DIR/origin-sealed" ]]; then
    echo "已取末次快照，需核对远端状态和最新数据才能恢复。" >&2
    return 1
  fi
  # 旧库封存后，重复冻结也不能把它变回可写状态。
  if [[ "$current" == redirect && "$new_mode" != redirect ]]; then
    echo "本机已退役。重新成为源站需先停新源站并从最新快照恢复。" >&2
    return 1
  fi
  if [[ "$new_mode" == redirect && "$current" != frozen && "$current" != redirect ]]; then
    echo "先冻结并核验新源站，再开启跳转。" >&2
    return 1
  fi
  printf '%s\n' "$new_mode" > "$ORIGIN_STATE.tmp"
  mv -f "$ORIGIN_STATE.tmp" "$ORIGIN_STATE"
  if [[ "$new_mode" != active ]]; then
    quiesce_forum
    # 兼容首次部署开关前已经运行的旧版网关。
    stop_guarded "gateway" "$GW_PID_FILE" "$ROOT/gateway.mjs"
    start_gateway
    echo "origin=$new_mode"
  else
    start_all
  fi
}

start_all() {
  if [[ "$(origin_mode)" != active ]]; then
    quiesce_forum
    start_gateway
    echo "origin=$(origin_mode)"
    return
  fi
  if [[ ! -s "$ROOT/wiki/_site/index.html" ]]; then
    bash "$ROOT/wiki/build-production.sh" --local
  fi
  ensure_runtime_files
  if is_pid_matching "$LEGACY_DB_PID_FILE" "$ROOT/data/mariadb"; then
    stop_guarded "legacy-mariadb" "$LEGACY_DB_PID_FILE" "$ROOT/data/mariadb"
  fi

  ensure_sqlite_ready

  if ! is_pid_matching "$FORUM_PID_FILE" "127.0.0.1:3421"; then
    # 静态文章引用稳定短码，在启动论坛前补齐对应的原生讨论帖。
    (cd "$ROOT/forum" && env -u DATABASE_URL BUNDLE_PATH=vendor/bundle RAILS_ENV=development \
      PATH="/opt/homebrew/opt/ruby@4.0/bin:/opt/homebrew/opt/sqlite/bin:$PATH" \
      bundle exec rails runner script/seed_article_discussions.rb)
    rm -f "$FORUM_PID_FILE"
    (
      cd "$ROOT/forum"
      spawn_detached "$RUN_DIR/forum.log" "$SECRET_FILE" \
        /opt/homebrew/opt/ruby@4.0/bin/bundle exec puma -w 0 -b tcp://127.0.0.1:3421 --pidfile "$FORUM_PID_FILE" >/dev/null
    )
    for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20; do
      if is_pid_matching "$FORUM_PID_FILE" "127.0.0.1:3421" && curl -fsS -o /dev/null http://127.0.0.1:3421/ 2>/dev/null; then
        break
      fi
      sleep 0.5
    done
    is_pid_matching "$FORUM_PID_FILE" "127.0.0.1:3421" || { echo "ERROR: forum(:3421) failed to start with tracked pidfile (port 3421 already occupied?)" >&2; exit 1; }
  fi

  start_gateway
  status_check
}

status_check() {
  local repo_sha
  repo_sha="$(git -C "$ROOT" rev-parse --short HEAD 2>/dev/null || echo 'unknown')"
  echo "version: v2bio=$repo_sha origin=$(origin_mode)"
  has_sqlite_fts5 && echo "sqlite3+fts5=READY ($SQLITE_DIR/primary.sqlite3)" || echo "sqlite3+fts5=MISSING"
  is_pid_matching "$FORUM_PID_FILE" "127.0.0.1:3421" && echo "forum(:3421)=UP (pid $(cat "$FORUM_PID_FILE"))" || echo "forum(:3421)=DOWN"
  is_pid_matching "$GW_PID_FILE" "$ROOT/gateway.mjs" && echo "gateway(:3420)=UP (pid $(cat "$GW_PID_FILE"))" || echo "gateway(:3420)=DOWN"
  if [ -f "$ENV_FILE" ]; then
    local cfg_domain cfg_ssl
    cfg_domain="$(grep -E '^V2BIO_DOMAIN=' "$ENV_FILE" | head -n 1 | cut -d= -f2- || true)"
    cfg_ssl="$(grep -E '^V2BIO_SSL=' "$ENV_FILE" | head -n 1 | cut -d= -f2- || true)"
    echo "domain=${cfg_domain:-127.0.0.1:3420} ssl=${cfg_ssl:-false}"
  fi
}

case "${1:-status}" in
  start) start_all ;;
  origin-freeze) set_origin_mode frozen ;;
  origin-redirect) set_origin_mode redirect ;;
  origin-resume) set_origin_mode active ;;
  stop-web|stop-all)
    stop_guarded "gateway" "$GW_PID_FILE" "$ROOT/gateway.mjs"
    stop_guarded "forum" "$FORUM_PID_FILE" "127.0.0.1:3421"
    is_pid_matching "$LEGACY_DB_PID_FILE" "$ROOT/data/mariadb" && stop_guarded "legacy-mariadb" "$LEGACY_DB_PID_FILE" "$ROOT/data/mariadb" || true
    ;;
  --check|status) status_check ;;
  *)
    echo "Usage: $0 {start|stop-web|stop-all|status|origin-freeze|origin-redirect|origin-resume}" >&2
    exit 2
    ;;
esac
