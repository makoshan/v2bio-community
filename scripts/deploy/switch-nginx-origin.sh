#!/usr/bin/env bash
# VPS 管理员在最终数据核对后运行。只修改现有 v2bio 站点的一条代理地址。
set -euo pipefail
mode=${1:-}
if [[ -z "$mode" ]]; then
    if [[ "$EUID" == 0 ]]; then mode=--apply; else mode=--check; fi
fi
case "$mode" in --check|--apply) ;; *) exit 2 ;; esac
site=/etc/nginx/sites-available/v2bio.org
target=http://127.0.0.1:13420
[[ "$(readlink -f /etc/nginx/sites-enabled/v2bio.org)" == "$site" ]]
[[ -f "$site" && ! -L "$site" ]]
grep -Eq '^[[:space:]]*server_name[[:space:]]+v2bio\.org([[:space:];])' "$site"
# 同时确认本机静态索引和动态原帖的正文，只有状态码不足以识别停放页。
verify() {
    local body
    body="$(curl -fsS --connect-timeout 3 --max-time 20 -H 'Host: v2bio.org' \
        -H 'X-Forwarded-Proto: https' "$target$1")"
    [[ "$body" == *"$2"* ]]
}
verify /biohci/semg-classic-papers/ /s/ca2019
# 使用论坛 JSON 短链，避免 Follow 绝对重定向时出站访问仍在运行的旧源站。
verify /s/ca2019.json 10.1109/TNSRE.2019.2896269
if grep -Eq '^[[:space:]]*proxy_pass[[:space:]]+http://127\.0\.0\.1:13420;' "$site"; then
    if [[ "$mode" == --apply ]]; then
        [[ "$EUID" == 0 ]] || { echo "请在 VPS 的 sudo 终端运行 --apply" >&2; exit 1; }
        /usr/sbin/nginx -t && systemctl reload nginx
    fi
    echo "nginx 已选用本站回环入口"
    exit
fi

# 首次切 nginx 时，13420 必须仍由用户服务原封不动转到同一旧源站。
# 检查实际进程的两个参数，避免凭程序名或一份未加载的配置推断。
origin_user="${SUDO_USER:-$(id -un)}"
if [[ "$EUID" == 0 && "$origin_user" != root ]]; then
    owner_uid="$(id -u "$origin_user")"
    ctl=(runuser -u "$origin_user" -- env XDG_RUNTIME_DIR="/run/user/$owner_uid"
        DBUS_SESSION_BUS_ADDRESS="unix:path=/run/user/$owner_uid/bus" systemctl --user)
else
    ctl=(systemctl --user)
fi
"${ctl[@]}" is-active --quiet v2bio-origin.socket v2bio-origin.service
pid="$("${ctl[@]}" show v2bio-origin.service -p MainPID --value)"
python3 - "$site" "$pid" <<'CHECK'
import ipaddress, pathlib, re, sys
addresses = re.findall(r"(?m)^\s*proxy_pass\s+http://([0-9.]+):3420;\s*$", pathlib.Path(sys.argv[1]).read_text())
if len(addresses) != 1 or ipaddress.ip_address(addresses[0]) not in ipaddress.ip_network("100.64.0.0/10"):
    sys.exit("当前 nginx 站点没有唯一的旧源站")
args = pathlib.Path("/proc", sys.argv[2], "cmdline").read_bytes().rstrip(b"\0").decode().split("\0")
if len(args) != 2 or pathlib.Path(args[0]).name != "systemd-socket-proxyd" or args[1] != addresses[0]+":3420":
    sys.exit("13420 尚未指向旧源站，保持现有 nginx 配置")
CHECK
if [[ "$mode" == --check ]]; then
    echo "过渡入口已核对实际进程、静态索引和原帖，仍由旧源站提供服务"
    exit
fi

[[ "$EUID" == 0 ]] || { echo "请在 VPS 的 sudo 终端运行 --apply" >&2; exit 1; }
exec 9>/run/lock/v2bio-nginx-switch.lock
flock -x 9
# 保留 Certbot 管理的 HTTPS 配置和其他站点，失败时原子恢复本文件。
backup="$(mktemp "${site}.before-origin.XXXXXXXX")"
cp -p -- "$site" "$backup"
stage="$(mktemp "${site}.new-origin.XXXXXXXX")"
trap 'rm -f -- "$stage"' EXIT
python3 - "$backup" "$stage" <<'PY'
import pathlib, re, sys
source, dest = map(pathlib.Path, sys.argv[1:])
text = source.read_text()
updated, count = re.subn(r'(?m)^(\s*proxy_pass\s+)http://[0-9.]+:3420;', r'\g<1>http://127.0.0.1:13420;', text)
if count != 1:
    sys.exit('当前站点的旧代理条数与预期不符，未切换')
dest.write_text(updated)
PY
chmod --reference="$site" "$stage"
mv -T -- "$stage" "$site"
if /usr/sbin/nginx -t && systemctl reload nginx; then
    echo "已切换 v2bio.org，原配置备份为 $backup"
else
    cp -p -- "$backup" "$stage"
    mv -T -- "$stage" "$site"
    /usr/sbin/nginx -t && systemctl reload nginx
    exit 1
fi
