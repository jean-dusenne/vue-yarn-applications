# yarn-modules-packages

## Versions and changelogs

Each package (`stock`, `refill`, `portal`, `shared`) has its own version and its own `CHANGELOG.md`, managed with [Changesets](https://github.com/changesets/changesets).

1. `yarn changeset`: pick the changed packages, the bump type (patch/minor/major) and a summary. Commit the file created in `.changeset/`.
2. `yarn version-packages` then `yarn install`: applies the versions, generates the changelogs and updates the lockfile. `portal` gets a patch bump when `stock`, `refill` or `shared` change, because it embeds their code.
3. `yarn release:tag`: creates the git tags per package (`stock@0.1.0`, etc.).
