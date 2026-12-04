# yarn-modules-packages

Yarn 4 monorepo (workspaces) with three Vue 3 apps and a shared package:

- `apps/portal`: main app, embeds the code of `stock`, `refill` and `shared`
- `apps/stock`, `apps/refill`: standalone apps
- `packages/shared`: shared code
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

## Docker

One `Dockerfile` builds any app of `apps/` (build arg `APP`, default `portal`) and serves it with a small Fastify server (`packages/server`, SPA fallback, port 3000, `PORT` overrides) on a distroless Node image:

```sh
docker build --build-arg APP=portal -t vue-apps:portal .
docker build --build-arg APP=stock -t vue-apps:stock .
docker build --build-arg APP=refill -t vue-apps:refill .
docker run --rm -p 3000:3000 vue-apps:stock
```

An unknown `APP` fails the build. Behind a TLS-intercepting proxy, put the CA in `docker/certs/ca.pem` (git-ignored).

## Versions and changelogs

Each package (`stock`, `refill`, `portal`, `shared`) has its own version and its own `CHANGELOG.md`, managed with [Changesets](https://github.com/changesets/changesets).

1. `yarn changeset`: pick the changed packages, the bump type (patch/minor/major) and a summary. Commit the file created in `.changeset/`.
2. `yarn version-packages` then `yarn install`: applies the versions, generates the changelogs and updates the lockfile. `portal` gets a patch bump when `stock`, `refill` or `shared` change, because it embeds their code.
3. `yarn release:tag`: creates the git tags per package (`stock@0.1.0`, etc.).
