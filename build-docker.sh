#!/usr/bin/env bash
set -euo pipefail

# Git Bash / MSYS fix: do NOT convert /app -> C:/Program Files/Git/app
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL="*"

NODE_IMAGE="node:22.24.0"
NODE_MODULES_VOL="nuxt_node_modules_onpbrbjyuao"
PNPM_STORE_VOL="nuxt_pnpm_store_onpbrbjyuao"

docker run --rm --init \
  -e CI=true \
  -e NUXT_TELEMETRY_DISABLED=1 \
  -e NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=4096}" \
  -w /app \
  -v "$(pwd):/app" \
  -v "${NODE_MODULES_VOL}:/app/node_modules" \
  -v "${PNPM_STORE_VOL}:/root/.local/share/pnpm/store" \
  "$NODE_IMAGE" \
  bash -c '
    set -euo pipefail
    corepack enable
    pnpm config set store-dir /root/.local/share/pnpm/store

    if [ -f pnpm-lock.yaml ]; then
      pnpm install --frozen-lockfile
    else
      pnpm install
    fi

    pnpm postinstall
    pnpm build
  '
