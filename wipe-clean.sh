#!/usr/bin/env bash
set -euo pipefail

echo "🧹 Removing pnpm dependencies and Nuxt build/cache artifacts..."
rm -rf node_modules .nuxt .output dist .nitro .cache .data

echo "✅ Done. Kept package.json, pnpm-lock.yaml, nuxt.config.*, and source files."
