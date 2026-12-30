#!/usr/bin/env bash
set -euo pipefail

# git bash / msys fix:
#   do not convert /app -> C:/Program Files/Git/app
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL="*"

docker run --rm --init \
  -e CI=true \
  -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
  -e NPM_CONFIG_FETCH_RETRIES=5 \
  -e NPM_CONFIG_FETCH_RETRY_MINTIMEOUT=20000 \
  -e NPM_CONFIG_FETCH_RETRY_MAXTIMEOUT=120000 \
  -e NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=4096}" \
  -w /app \
  -v "$(pwd):/app" \
  -v "nuxt_node_modules_xwkmfuozp5_node24:/app/node_modules" \
  -v "nuxt_pnpm_store_xwkmfuozp5_node24:/root/.local/share/pnpm/store" \
  node:24.24.0 \
  bash -c '
    set -euo pipefail

    corepack enable || true
    export PNPM_HOME="/root/.local/share/pnpm"
    export PATH="${PNPM_HOME}:${PATH}"

    # ensure pnpm is available without failing if corepack lacks a matching pin
    if ! command -v pnpm >/dev/null 2>&1; then
      corepack prepare --activate || npm install -g pnpm@latest
    fi

    pnpm config set store-dir /root/.local/share/pnpm/store

    if [ -f pnpm-lock.yaml ]; then
      pnpm install --frozen-lockfile
    else
      pnpm install
    fi

    # rebuild native addons if a volume was ever reused across node majors
    pnpm rebuild --pending || true

    pnpm build
  '
