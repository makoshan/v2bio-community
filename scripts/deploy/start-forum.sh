#!/bin/sh
set -eu
umask 077
V2BIO_LIVE="${V2BIO_LIVE:-$HOME/v2bio-live}"
V2BIO_UID="$(id -u)"
V2BIO_GID="$(id -g)"
export V2BIO_LIVE V2BIO_UID V2BIO_GID
deploy="$(cd "$(dirname "$0")" && pwd)"
build="$V2BIO_LIVE/rails-build"
mkdir -p "$build"
# 只把依赖清单送进 Docker 构建上下文，账户、数据库和登录密钥始终留在卷中。
cp "$V2BIO_LIVE/release/forum/.ruby-version" "$V2BIO_LIVE/release/forum/Gemfile" "$V2BIO_LIVE/release/forum/Gemfile.lock" "$build/"
cp "$deploy/forum.Dockerfile" "$build/Dockerfile"
cp "$deploy/forum-entrypoint.sh" "$build/"
cat > "$build/.dockerignore" <<'ALLOWLIST'
*
!.ruby-version
!Gemfile
!Gemfile.lock
!forum-entrypoint.sh
!Dockerfile
ALLOWLIST
# 同一生产镜像可由同架构构建机生成。锁文件或构建方式变化才需要重建。
runtime_input="$(cd "$build" && sha256sum .ruby-version Gemfile Gemfile.lock Dockerfile forum-entrypoint.sh | sha256sum | cut -d' ' -f1)"
image_input="$(docker image inspect --format '{{index .Config.Labels "org.v2bio.runtime-input"}}' v2bio/forum-runtime:4.0.2 2>/dev/null || true)"
if [ "$image_input" != "$runtime_input" ]; then
  docker build --build-arg V2BIO_RUNTIME_INPUT="$runtime_input" -t v2bio/forum-runtime:4.0.2 "$build"
fi
for name in primary cache queue rack_attack; do test -s "$V2BIO_LIVE/data/sqlite/$name.sqlite3"; done
mkdir -p "$V2BIO_LIVE/data/assets" "$V2BIO_LIVE/data/forum-log" "$V2BIO_LIVE/data/forum-tmp" "$V2BIO_LIVE/data/forum-storage"
# 嵌套挂载的目标需预先存在，应用源码卷随后只读挂载。
mkdir -p "$V2BIO_LIVE/release/forum/log" "$V2BIO_LIVE/release/forum/tmp" "$V2BIO_LIVE/release/forum/storage" "$V2BIO_LIVE/release/forum/public/assets"
touch "$V2BIO_LIVE/release/forum/config/database.yml"
# Lobsters 的预编译任务还会写三个无指纹的旧地址，单独挂载这些文件。
mkdir -p "$V2BIO_LIVE/data/forum-aliases"
for asset in application.css application.js system-system.css; do
  touch "$V2BIO_LIVE/data/forum-aliases/$asset" "$V2BIO_LIVE/release/forum/public/$asset"
done
docker compose -f "$deploy/forum.compose.yml" up -d forum
