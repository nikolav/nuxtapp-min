#!/usr/bin/env bash
set -euo pipefail

# git bash / msys fix:
#   do not convert /app -> C:/Program Files/Git/app
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL="*"

NODE_IMAGE="${NODE_IMAGE:-node:24.24.0}"
NODE_MODULES_VOL="${NODE_MODULES_VOL:-nuxt_node_modules_xwkmfuozp5_node24}"
PNPM_STORE_VOL="${PNPM_STORE_VOL:-nuxt_pnpm_store_xwkmfuozp5_node24}"
PNPM_HOME_DIR="/root/.local/share/pnpm"

docker run --rm --init \
  -e CI=true \
  -e NODE_ENV=production \
  -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
  -e NPM_CONFIG_FETCH_RETRIES=5 \
  -e NPM_CONFIG_FETCH_RETRY_MINTIMEOUT=20000 \
  -e NPM_CONFIG_FETCH_RETRY_MAXTIMEOUT=120000 \
  -e NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=4096}" \
  -w /app \
  -v "$(pwd):/app" \
  -v "${NODE_MODULES_VOL}:/app/node_modules" \
  -v "${PNPM_STORE_VOL}:${PNPM_HOME_DIR}/store" \
  "${NODE_IMAGE}" \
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
