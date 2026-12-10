#!/usr/bin/env bash
set -euo pipefail

# Git Bash / MSYS fix: do NOT convert /app -> C:/Program Files/Git/app
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL="*"

IMAGE="node:22.24.0"
CONTAINER_NAME="nuxtapp-dev"
PORT="3000"

docker run --rm -it \
  --name "$CONTAINER_NAME" \
  -p "${PORT}:${PORT}" \
  -v "$(pwd):/app" \
  -v "${CONTAINER_NAME}-node_modules-shzyjj7ssurxjscbcn:/app/node_modules" \
  -v "${CONTAINER_NAME}-nuxt-shzyjj7ssurxjscbcn:/app/.nuxt" \
  -w /app \
  -e NUXT_HOST="0.0.0.0" \
  -e NUXT_PORT="$PORT" \
  -e CHOKIDAR_USEPOLLING="true" \
  "$IMAGE" \
  sh -c "corepack enable && corepack prepare pnpm@latest --activate && pnpm install && pnpm dev --host 0.0.0.0 --port $PORT"
