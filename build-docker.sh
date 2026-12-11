#!/usr/bin/env bash
set -euo pipefail

# Git Bash / MSYS fix: do NOT convert /app -> C:/Program Files/Git/app
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL="*"

docker run --rm --init \
  -e CI=true \
  -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
  -e NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=4096}" \
  -w /app \
  -v "$(pwd):/app" \
  -v nuxt_node_modules_xwkmfuozp5:/app/node_modules \
  -v nuxt_pnpm_store_xwkmfuozp5:/root/.local/share/pnpm/store \
  node:22.24.0 \
  bash -c '
    set -euo pipefail
    corepack enable
    pnpm config set store-dir /root/.local/share/pnpm/store

    if [ -f pnpm-lock.yaml ]; then
      pnpm install --frozen-lockfile
    else
      pnpm install
    fi
    pnpm build
  '
