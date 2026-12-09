# syntax=docker/dockerfile:1

#build>        docker build -t 0imbn7v6rkw/nuxtapp .
#build:clean>  docker build --no-cache --pull -t 0imbn7v6rkw/nuxtapp .

# build stage
FROM node:22.23.5-alpine AS build
WORKDIR /usr/app

RUN corepack enable

COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml* ./

RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

# sanity check entry file exists
RUN test -f .output/server/index.mjs


# runtime stage
FROM node:22.23.5-alpine AS runner
WORKDIR /usr/app

ENV \
  ENV=production \
  NODE_ENV=production \
  NUXT_SITE_ENV=production \
  NITRO_HOST=0.0.0.0 \
  NITRO_PORT=3000

# runtime deps
RUN apk add --no-cache wget \
  && corepack enable

# runtime artifacts + pruned node_modules
COPY --from=build /usr/app/.output ./.output
COPY --from=build /usr/app/package.json ./package.json
COPY --from=build /usr/app/pnpm-lock.yaml* ./
COPY --from=build /usr/app/pnpm-workspace.yaml* ./

# production deps
RUN pnpm install --prod --frozen-lockfile && pnpm store prune

# non-root user
RUN addgroup -S nodejs && adduser -S nuxt -G nodejs
USER nuxt

# healthcheck inside
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q -O - http://127.0.0.1:3000/healthz || exit 1

EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
