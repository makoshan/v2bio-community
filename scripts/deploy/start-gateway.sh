#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export V2BIO_UID="$(id -u)" V2BIO_GID="$(id -g)"
docker compose -p v2bio-edge -f compose.gateway.yml up -d
