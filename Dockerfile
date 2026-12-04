FROM node:26-alpine AS base
WORKDIR /app
# Optional corporate CA (docker/certs/ca.pem, git-ignored) for TLS-intercepting proxies.
COPY docker/certs /certs
ENV NODE_EXTRA_CA_CERTS=/certs/ca.pem
# Node 26 no longer bundles corepack.
RUN npm install -g corepack && corepack enable

FROM base AS build
# Name of a workspace in apps/ (portal, stock, refill, ...).
ARG APP=portal
COPY . .
RUN case "$APP" in *[!A-Za-z0-9_-]*) bad=1 ;; esac; \
    [ -z "$bad" ] && [ -f "apps/$APP/package.json" ] \
      || { echo "Unknown app: '$APP'" >&2; exit 1; }
RUN yarn install --immutable
RUN yarn workspace "$APP" build

FROM base AS prod-deps
COPY . .
RUN yarn workspaces focus server --production

FROM gcr.io/distroless/nodejs26-debian13:nonroot
ARG APP=portal
ENV NODE_ENV=production
WORKDIR /app

COPY --from=prod-deps --chown=nonroot:nonroot /app/node_modules ./node_modules
COPY --chown=nonroot:nonroot packages/server/package.json ./package.json
COPY --chown=nonroot:nonroot packages/server/src ./server
COPY --from=build --chown=nonroot:nonroot /app/apps/${APP}/dist ./dist

EXPOSE 3000
ENTRYPOINT ["/nodejs/bin/node", "server/index.ts"]
