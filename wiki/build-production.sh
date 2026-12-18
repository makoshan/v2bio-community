#!/usr/bin/env bash
# 使用本站的 Gwern 编译器；干净检出时只取锁定版本的构建源码。
set -euo pipefail
wiki_dir="$(cd "$(dirname "$0")" && pwd)"
root_dir="$(dirname "$wiki_dir")"
cd "$wiki_dir"
case "${1:-}" in
  --local) export GWERN_ANNOTATIONS=0 GWERN_LINK_ANNOTATIONS=0 GWERN_LINK_SIZES=0 ;;
  "") ;;
  *) echo "用法：bash wiki/build-production.sh [--local]" >&2; exit 2 ;;
esac

revision="$(sed -n 's/^gwern_compiler_commit=//p' "$root_dir/UPSTREAM.lock")"
repository="$(sed -n 's/^gwern_compiler_repo=//p' "$root_dir/UPSTREAM.lock")"
[[ "$revision" =~ ^[a-f0-9]{40}$ && -n "$repository" ]]
cache="$root_dir/data/toolchain"
legacy="build/.cache/hakyll/hakyll"
verified_hash="$(sed -n "s/^gwern_compiler_binary_${revision}=//p" "$root_dir/UPSTREAM.lock")"
compiler="${V2BIO_HAKYLL:-}"
if [[ -n "$compiler" ]]; then
  [[ "$compiler" = /* && -x "$compiler" ]] || { echo "V2BIO_HAKYLL 需要可执行文件的绝对路径" >&2; exit 1; }
elif [[ -x "$legacy" && -n "$verified_hash" ]] &&
    printf '%s  %s\n' "$verified_hash" "$legacy" | shasum -a 256 --check --status; then
  compiler="$wiki_dir/$legacy"
else
  compiler="$cache/hakyll-$revision"
  if [[ ! -x "$compiler" ]]; then
    mkdir -p "$cache"
    scratch="$(mktemp -d "$cache/build.XXXXXX")"
    trap 'rm -rf "$scratch"' EXIT
    git -C "$scratch" init --quiet
    git -C "$scratch" remote add origin "$repository"
    git -C "$scratch" config remote.origin.promisor true
    git -C "$scratch" config remote.origin.partialclonefilter blob:none
    git -C "$scratch" fetch --quiet --depth=1 --filter=blob:none origin "$revision"
    git -C "$scratch" restore --source="$revision" --worktree -- build
    (
      cd "$scratch/build"
      cabal update
      cabal build exe:hakyll
      install -m 755 "$(cabal list-bin exe:hakyll)" "$scratch/compiled"
    )
    mv -f "$scratch/compiled" "$compiler"
  fi
fi
# 首次编译时这些生成目录还不存在，Gwern 会在初始化阶段枚举它们。
mkdir -p metadata/annotation/{id,backlink,similar,link-bibliography}
"$compiler" build +RTS -N2 -RTS
