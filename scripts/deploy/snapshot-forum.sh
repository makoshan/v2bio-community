#!/usr/bin/env bash
# 在旧源站冻结后制作末次快照。目标目录必须是本次新建，失败的快照不能进入提升流程。
set -euo pipefail
umask 077
# 和论坛共用 Homebrew SQLite，系统 SQLite 对没有 -shm 的只读 WAL 库会报错。
sqlite_bin="${V2BIO_SQLITE_BIN:-/opt/homebrew/opt/sqlite/bin/sqlite3}"
[[ -x "$sqlite_bin" ]]
root="$(cd "$(dirname "$0")/../.." && pwd)"
destination="${1:?需要一个尚未存在的快照目录}"
# 和 ctl 共用 flock。快照开始后，到旧库签封前，其他会话无法恢复写入。
if [[ "${V2BIO_SNAPSHOT_LOCKED:-}" != "$root" ]]; then
  exec python3 - "$root" "$0" "$destination" <<'PYLOCK'
import fcntl, os, subprocess, sys
root, script, target = sys.argv[1:]
with open(os.path.join(root, "data/run/ctl.lock"), "a") as lock:
    fcntl.flock(lock, fcntl.LOCK_EX)
    sys.exit(subprocess.call(["/bin/bash", script, target],
                             env={**os.environ, "V2BIO_SNAPSHOT_LOCKED": root}))
PYLOCK
fi
[[ "$(cat "$root/data/run/origin-state")" == frozen ]]
if lsof -nP -iTCP:3421 -sTCP:LISTEN -t >/dev/null; then
  echo "旧论坛仍在监听，停止制作快照" >&2
  exit 1
fi
shopt -s nullglob
opened=()
for db in primary cache queue rack_attack; do
  for file in "$root/data/sqlite/$db.sqlite3" "$root/data/sqlite/$db.sqlite3"-{wal,shm}; do
    [[ -e "$file" ]] && opened+=("$file")
  done
done
if lsof -t "${opened[@]}" >/dev/null; then
  echo "仍有进程打开源数据库，请先结束写入并重新检查" >&2
  exit 1
fi
mkdir -m 700 "$destination"
cd "$destination"
for db in primary cache queue rack_attack; do
  "$sqlite_bin" -readonly "$root/data/sqlite/$db.sqlite3" ".backup '$db.sqlite3'"
  [[ "$( "$sqlite_bin" -readonly "$db.sqlite3" 'PRAGMA integrity_check')" == ok ]]
done
[[ "$(cat "$root/data/run/origin-state")" == frozen ]]
shasum -a 256 primary.sqlite3 cache.sqlite3 queue.sqlite3 rack_attack.sqlite3 > SHA256SUMS
chmod 600 ./*.sqlite3 SHA256SUMS
# 在释放 ctl 锁前记录末次快照。此后原库只能封存和跳转。
install -m 600 SHA256SUMS "$root/data/run/origin-sealed.tmp"
mv -f "$root/data/run/origin-sealed.tmp" "$root/data/run/origin-sealed"
