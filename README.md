# config

What jleveneur's repositories share instead of copying: the GitHub Actions
workflows that check, release and deploy them, and their Renovate policy.

| File                              | What it does                                                                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------- |
| `.github/workflows/ci.yml`        | Format, lint, typecheck, Knip, tests and build; Postgres integration tests; Playwright; Caddy |
| `.github/workflows/release.yml`   | release-please, acting as a GitHub App so its pull request and releases run workflows        |
| `.github/workflows/images.yml`    | Builds production images and pushes them to GHCR, tagged with their commit                    |
| `.github/workflows/deploy.yml`    | Checks a commit of `main`, builds its images, and puts it on the VPS over SSH                 |
| `default.json`                    | The Renovate preset: `"extends": ["github>jleveneur/config"]`                                 |
| `tsconfig/*.json`                 | TypeScript bases: `base`, `next` (apps), `node` (scripts), `react-library`                    |
| `oxlint/base.json`                | The Oxlint rules every repository lints with                                                 |
| `oxfmt.js`                        | The Oxfmt rules and ignored files                                                            |
| `commitlint.js`                   | Conventional Commits, as the PR titles and release-please need them                          |
| `lefthook.yml`                    | The pre-commit (format, syntax lint) and commit-msg hooks                                    |

Each workflow's header shows how to call it and what the caller configures.
The configuration files are a package installed from GitHub, no registry
involved:

```jsonc
// package.json
"devDependencies": { "@jleveneur/config": "github:jleveneur/config#v1.2.0" }
// tsconfig.json
{ "extends": "@jleveneur/config/tsconfig/next.json" }
// .oxlintrc.json
{ "extends": ["./node_modules/@jleveneur/config/oxlint/base.json"] }
// oxfmt.config.ts
export { default } from "@jleveneur/config/oxfmt.js"
// commitlint.config.ts
export default { extends: ["@jleveneur/config/commitlint.js"] }
// lefthook.yml
extends: [node_modules/@jleveneur/config/lefthook.yml]
```

`.editorconfig`, `.gitattributes` and `bunfig.toml` cannot extend a file, so
they stay copied in each repository.
The VPS itself, its shared services and the deploy account live in the private
`vps` repository.

## Versions

Callers pin a workflow by commit and the package by tag, and Renovate moves
both:

```yaml
uses: jleveneur/config/.github/workflows/ci.yml@<sha> # v1.0.0
```

A change here reaches every repository at once, so release it as a new tag
(`v1.1.0`, or `v2.0.0` when a caller has to change), then let one caller take
it before the others. A workflow calls the others in this repository by
relative path, so they always move together.
