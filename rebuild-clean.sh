#!/usr/bin/env bash
set -euo pipefail

echo "🧹 Cleaning Nuxt build artifacts..."
rm -rf .nuxt .output .data .nitro .cache dist node_modules/.vite node_modules

echo "🧾 Re-resolving deps + regenerating pnpm-lock.yaml..."
rm -f pnpm-lock.yaml
pnpm install --no-frozen-lockfile

echo "⚙️ Preparing Nuxt..."
pnpm run postinstall

echo "✅ Done."
