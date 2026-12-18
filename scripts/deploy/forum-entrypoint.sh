#!/bin/sh
set -eu
# 从私有挂载中读取服务专用密钥，避免密钥写入容器配置或镜像层。
SECRET_KEY_BASE="$(cat /opt/v2bio/data/run/secret_key_base)"
export SECRET_KEY_BASE
test -n "$SECRET_KEY_BASE"
test -s /opt/v2bio/data/run/gate_passphrase.txt
test -s /opt/v2bio/data/sqlite/primary.sqlite3
bundle exec rails assets:precompile
exec bundle exec puma -C /dev/null -w 0 -t 2:4 -b tcp://0.0.0.0:3000 config.ru
