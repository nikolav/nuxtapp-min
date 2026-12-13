#!/usr/bin/env bash
set -euo pipefail

# Git Bash / MSYS fix: do NOT convert /app -> C:/Program Files/Git/app
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL="*"

# Remove stale output before build to avoid cross-platform contamination
rm -rf .output .nuxt

docker run --rm --init \
  -e CI=true \
  -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
  -e NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=4096}" \
  -w /app \
  -v "$(pwd):/app" \
  -v nuxt_node_modules_ggufgab8c1et:/app/node_modules \
  -v nuxt_cache_ggufgab8c1et:/root/.cache/nuxt \
  -v nuxt_pnpm_store_ggufgab8c1et:/root/.local/share/pnpm/store \
  node:22-slim \
  bash -c '
    set -euo pipefail
    corepack enable
    if [ -f pnpm-lock.yaml ]; then
      pnpm install --frozen-lockfile
    else
      pnpm install
    fi
    pnpm generate
  '
