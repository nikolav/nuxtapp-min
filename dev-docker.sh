#!/usr/bin/env bash
set -euo pipefail

# Git Bash / MSYS fix: do NOT convert /app -> C:/Program Files/Git/app
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL="*"

PORT="${PORT:-3000}"

# Use -it only when attached to a terminal
TTY_FLAGS=()
if [ -t 0 ] && [ -t 1 ]; then
  TTY_FLAGS=(-it)
fi

docker run --rm --init "${TTY_FLAGS[@]}" \
  -p "${PORT}:3000" \
  -e HOST=0.0.0.0 \
  -e PORT=3000 \
  -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
  -e NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=4096}" \
  -w /app \
  -v "$(pwd):/app" \
  -v nuxt_node_modules_xwkvslhxoh8:/app/node_modules \
  -v nuxt_pnpm_store_xwkvslhxoh8:/root/.local/share/pnpm/store \
  node:22.24.0 \
  bash -c '
    set -euo pipefail
    corepack enable
    if [ -f pnpm-lock.yaml ]; then
      pnpm install --frozen-lockfile
    else
      pnpm install
    fi
    exec pnpm dev --host 0.0.0.0 --port 3000
  '
