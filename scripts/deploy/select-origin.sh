#!/usr/bin/env bash
# 13420 的用户级监听可独立于 nginx 在末次同步后换源。
set -euo pipefail
mode="${1:-local}"
run_dir="$HOME/v2bio-live/data/run"
marker="$run_dir/final-snapshot-verified"
promoted="$run_dir/vps-origin-promoted"
umask 077
mkdir -p "$run_dir"
exec 9>"$run_dir/origin-selector.lock"
flock -x 9
case "$mode" in
    local)
        # 四个数据库的最终快照比对成功后，迁移者才会创建本机私有凭据。
        python3 - "$marker" <<'CHECK'
import os, pathlib, re, stat, sys
p = pathlib.Path(sys.argv[1])
if not p.is_file() or p.is_symlink():
    sys.exit("缺少最终快照核验记录，保持当前源站")
info = p.stat()
if info.st_uid != os.getuid() or stat.S_IMODE(info.st_mode) != 0o600:
    sys.exit("快照核验记录须由部署用户持有，权限须为 0600")
digests = [re.fullmatch(r"[a-fA-F0-9]{64}  (primary|cache|queue|rack_attack)\.sqlite3", line) for line in p.read_text().splitlines()]
if len(digests) != 4 or any(x is None for x in digests) or {x[1] for x in digests} != {"primary", "cache", "queue", "rack_attack"}:
    sys.exit("最终快照核验记录缺少有效的四库 SHA256SUMS")
CHECK
        grep -Eq '^[[:space:]]*proxy_pass[[:space:]]+http://127\.0\.0\.1:13420;' /etc/nginx/sites-enabled/v2bio.org ||
            { echo "nginx 尚未切换至过渡入口" >&2; exit 1; }
        backend=127.0.0.1:13422
        ;;
    bridge)
        [[ ! -e "$promoted" && ! -e "$marker" ]] || { echo "已进入最终快照阶段，禁止重新启用旧源站" >&2; exit 1; }
        # 只接受当前 nginx 管理员已配置的单一 Tailnet 源地址。切换后此模式不再可用。
        backend="$(python3 - <<'PY'
from pathlib import Path
import ipaddress, re
config=Path("/etc/nginx/sites-enabled/v2bio.org").read_text()
matches=re.findall(r"(?m)^\s*proxy_pass\s+http://([0-9.]+):3420;\s*$", config)
if len(matches)!=1 or ipaddress.ip_address(matches[0]) not in ipaddress.ip_network("100.64.0.0/10"):
    raise SystemExit("站点的现有代理不符合过渡条件")
print(matches[0]+":3420")
PY
)"
        ;;
    *) echo '用法：select-origin.sh local|bridge' >&2; exit 2 ;;
esac
proxy="$(command -v systemd-socket-proxyd || true)"
[[ -n "$proxy" ]] || proxy=/usr/lib/systemd/systemd-socket-proxyd
[[ -x "$proxy" ]]
# 动态和静态两端必须同时可用，检查时不跟随站外跳转。
for route in '/s/ca2019.json' '/biohci/semg-classic-papers/'; do
    body="$(curl -fsS --connect-timeout 3 --max-time 15 -H 'Host: v2bio.org' \
        -H 'X-Forwarded-Proto: https' "http://$backend$route")"
    case "$route" in */) [[ "$body" == *'/s/ca2019'* ]] ;; *) [[ "$body" == *'TNSRE.2019.2896269'* ]] ;; esac
done
umask 077
unit_dir="${XDG_CONFIG_HOME:-$HOME/.config}/systemd/user"
mkdir -p "$unit_dir"
stage="$(mktemp -d "$unit_dir/v2bio.XXXXXXXX")"
trap 'rm -rf -- "$stage"' EXIT
cat > "$stage/v2bio-origin.socket" <<'UNIT'
[Unit]
Description=v2bio origin entrance

[Socket]
ListenStream=127.0.0.1:13420
NoDelay=true

[Install]
WantedBy=sockets.target
UNIT
cat > "$stage/v2bio-origin.service" <<UNIT
[Unit]
Description=v2bio origin forwarding
Requires=v2bio-origin.socket
After=v2bio-origin.socket

[Service]
ExecStart=$proxy $backend
NoNewPrivileges=true
UNIT
for name in v2bio-origin.socket v2bio-origin.service; do
    if ! cmp -s "$stage/$name" "$unit_dir/$name"; then
        mv -f -- "$stage/$name" "$unit_dir/$name"
    fi
done
systemctl --user daemon-reload
systemctl --user enable --now v2bio-origin.socket
systemctl --user restart v2bio-origin.service
systemctl --user is-active --quiet v2bio-origin.socket v2bio-origin.service
if [[ "$mode" == local ]]; then
    touch "$promoted"
fi
echo "13420 已切换至 $mode"
