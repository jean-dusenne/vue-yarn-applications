# yarn-modules-packages

Yarn 4 monorepo (workspaces) with three Vue 3 apps and a shared package:

- `apps/portal`: main app, embeds the code of `stock`, `refill` and `shared`
- `apps/stock`, `apps/refill`: standalone apps
- `packages/shared`: shared code (`BaseButton`, `useToggle`, `useSharedCounterStore`)
- `packages/server`: static Fastify server used by the Docker images

## Prerequisites

- Node.js 26 (`nvm use` reads `.nvmrc`)
- Yarn 4 (`corepack enable` activates the version pinned in `package.json`)

## Install

```sh
yarn install
```

## Run an app

From the repository root, use `yarn workspace <name> <script>`:

```sh
yarn workspace portal dev
yarn workspace stock dev
yarn workspace refill dev
```

Each command starts a Vite dev server (default port 5173; Vite picks the next free port if it is taken, so apps can run side by side in separate terminals). The URL is printed in the terminal.

Other per-app scripts: `build`, `preview` (serve the build), `test:unit`, `test:e2e`, `lint`, `type-check`.

```sh
yarn workspace portal build
yarn workspace portal preview
```

## Run on all workspaces

```sh
yarn build
yarn lint
yarn test:unit
yarn type-check
```

## Architecture

`portal` imports `stock` and `refill` through their public entry points only (`stock/routes`, `stock/messages`, same for `refill`), declared in each app's `exports`. This lets `stock` or `refill` be built and deployed alone, or be mounted inside `portal`.

### Import rules (ESLint)

`eslint.boundaries.ts` (shared by the three apps, based on `eslint-plugin-boundaries`) enforces:

- an app can import itself and `packages/shared`;
- `packages/shared` imports only itself, never an app;
- `portal` can import `stock`/`refill` only through `routes.ts` and `i18n/messages.ts`;
- `stock` and `refill` cannot import each other or `portal`.

Violations fail `yarn lint` (`boundaries/dependencies`).

### Shared code and stores

`shared` exports `BaseButton` (wrapper of Mozaic `MButton`), `useToggle`, `useSharedCounterStore` (Pinia), and the common app skeleton: `AppShell` (header, logo, nav, `RouterView`), `mountApp` (Pinia + plugins + mount) and `createAppRouter` (history router). Each app's `App.vue`, `main.ts` and `router/index.ts` only provide their own links, plugins and routes; `index.html` stays per app because Vite requires it at the app root. `refill` also has its own local `useCounterStore`. Each running app has its own Pinia instance: `stock` and `refill` do not share the counter value when deployed separately, but they do inside `portal`.

### Internationalisation

`vue-i18n` with `en` and `fr` (browser language, fallback `en`). Each app owns `src/i18n/{en,fr}.json` with keys prefixed by the app name (`stock.home.title`) and exposes them through `./messages`. `portal` merges its own messages with those of `stock` and `refill`, so there is no key collision and a standalone `stock` only ships its own texts.

### Dependency versions

Common versions live in the `catalog:` of `.yarnrc.yml`. As a demo, `stock` (`dayjs@1.10.8`) and `refill` (`dayjs@1.11.13`) pin different versions on purpose, outside the catalog. Yarn installs both (one hoisted, one in `apps/stock/node_modules`).

### Build output names

`apps/portal/vite.config.ts` prefixes the chunks and assets of `portal`'s build with their origin package (`stock-HomeView-<hash>.js`, `refill-HomeView-<hash>.css`, `portal-index-<hash>.css`), because `stock` and `refill` both have a `HomeView` and an `AboutView`. The main entry chunk keeps its `index-<hash>.js` name.

### Root scripts

`build`, `lint`, `test:unit` and `type-check` run `yarn workspaces foreach -A --exclude yarn-modules-packages --parallel run <script>`. The `--exclude` is required: `-A` includes the root workspace, which would re-run the same script recursively.

## Docker

One `Dockerfile` at the root builds any app of `apps/` (build arg `APP`, default `portal`; `stock`, `refill` or any future app) and serves it with a small Fastify server on a distroless Node image:

```sh
docker build --build-arg APP=portal -t vue-apps:portal .
docker build --build-arg APP=stock -t vue-apps:stock .
docker build --build-arg APP=refill -t vue-apps:refill .
docker run --rm -p 3000:3000 vue-apps:stock   # PORT overrides 3000
```

How it works (multi-stage):

1. `build`: `yarn install --immutable`, then `yarn workspace $APP build` (type-check + Vite build). An unknown `APP` fails fast with `Unknown app`.
2. `prod-deps`: `yarn workspaces focus server --production`, so only the server's dependencies (`fastify`, `@fastify/static`) are kept.
3. Final image `gcr.io/distroless/nodejs26-debian13:nonroot`: the production `node_modules`, `packages/server/src` (run with `node server/index.ts`) and the `dist` of the chosen app. No shell, non-root user.

The server (`packages/server`) serves `dist/` (`STATIC_ROOT` overrides) and falls back to `index.html` only for HTML navigations, so missing assets stay 404.

Node 26 no longer bundles corepack, so the image installs it to get the Yarn version pinned in `package.json`. Behind a TLS-intercepting proxy, put the CA in `docker/certs/ca.pem` (git-ignored); it is used through `NODE_EXTRA_CA_CERTS`.

## Versions and changelogs

Each package (`stock`, `refill`, `portal`, `shared`) has its own version and its own `CHANGELOG.md`, managed with [Changesets](https://github.com/changesets/changesets).

1. `yarn changeset`: pick the changed packages, the bump type (patch/minor/major) and a summary. Commit the file created in `.changeset/`.
2. `yarn version-packages` then `yarn install`: applies the versions, generates the changelogs and updates the lockfile. `portal` gets a patch bump when `stock`, `refill` or `shared` change, because it embeds their code.
3. `yarn release:tag`: creates the git tags per package (`stock@0.1.0`, etc.).
