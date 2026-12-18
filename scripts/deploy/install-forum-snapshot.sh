#!/usr/bin/env bash
# VPS 端在旧站冻结后执行。只安装指定迁移目录中的四个库，并保留预演副本。
set -euo pipefail
umask 077
live="$HOME/v2bio-live"
incoming="${1:?需要最终快照目录}"
[[ "$(dirname "$(realpath "$incoming")")" == "$live/backup" ]]
run="$live/data/run"
export V2BIO_LIVE="$live" V2BIO_UID="$(id -u)" V2BIO_GID="$(id -g)"
stack=(docker compose -p v2bio -f "$live/release/scripts/deploy/forum.compose.yml")
exec 9>"$run/origin-selector.lock"
flock -x 9
[[ ! -e "$run/vps-origin-promoted" && ! -e "$run/final-snapshot-verified" ]]
for file in SHA256SUMS primary.sqlite3 cache.sqlite3 queue.sqlite3 rack_attack.sqlite3; do
  [[ -s "$incoming/$file" && ! -L "$incoming/$file" ]]
done
python3 - "$incoming" <<'PY'
import hashlib, pathlib, sqlite3, sys
base = pathlib.Path(sys.argv[1])
files = [f'{name}.sqlite3' for name in ('primary','cache','queue','rack_attack')]
expected = (base/'SHA256SUMS').read_text().splitlines()
digests = []
for filename in files:
    p = base/filename
    h = hashlib.sha256()
    with p.open('rb') as f:
        for block in iter(lambda: f.read(1024*1024), b''): h.update(block)
    digests.append(f'{h.hexdigest()}  {filename}')
    with sqlite3.connect(p.as_uri()+'?mode=ro&immutable=1',uri=True) as db:
        assert db.execute('PRAGMA integrity_check').fetchall() == [('ok',)]
        if filename == 'primary.sqlite3':
            for name in ('users','stories','comments','votes'):
                print(name,db.execute('select count(*) from '+name).fetchone()[0])
if sorted(expected) != sorted(digests): sys.exit('快照 SHA256SUMS 不一致')
PY
"${stack[@]}" stop forum
if [[ -n "$("${stack[@]}" ps -q --status running forum)" ]]; then exit 1; fi
# 分目录换入，预演数据库的 -wal 和 -shm 与旧副本一起移走。
fresh="$(mktemp -d "$live/data/sqlite.final.XXXXXXXX")"
for file in primary.sqlite3 cache.sqlite3 queue.sqlite3 rack_attack.sqlite3; do
    install -m 600 "$incoming/$file" "$fresh/$file"
done
(cd "$fresh" && sha256sum -c "$incoming/SHA256SUMS")
save="$(mktemp -d "$live/backup/pre-final.XXXXXXXX")"
mv "$live/data/sqlite" "$save/sqlite"
if ! mv "$fresh" "$live/data/sqlite"; then mv "$save/sqlite" "$live/data/sqlite"; exit 1; fi
(cd "$live/data/sqlite" && sha256sum -c "$incoming/SHA256SUMS")
"${stack[@]}" up -d --force-recreate forum
install -m 600 "$incoming/SHA256SUMS" "$run/final-snapshot-verified"
