# Production readiness checklist

Honest status of what must be true before treating NasiUI as production-ready for external apps.

## Current stage: **v0.2.1 → production groundwork**

Not production yet. This checklist tracks the path to **v1.0**.

### Infrastructure

- [x] Monorepo builds with Turborepo (`pnpm build`)
- [x] GitHub Actions CI (build, typecheck, test)
- [x] Shared Vitest test harness started (`@nasiui/utils`, `@nasiui/ui`, `@nasiui/hooks`, `@nasiui/cli`)
- [x] Format check enforced in CI (Prettier pass + `.prettierignore`)
- [x] CLI smoke tests (`list`, `--help`)
- [x] Bundle size budgets in CI (`pnpm check:bundle`)
- [x] E2E smoke tests for website / docs (`pnpm test:e2e`)

### Packages & publish

- [x] `publishConfig.access = public` on publishable packages
- [x] Repository metadata on core packages
- [x] Changesets release workflow (`.github/workflows/release.yml`)
- [ ] npm org `@nasiui` created and packages published (`NPM_TOKEN` secret required) — see [PUBLISH.md](./PUBLISH.md)
- [ ] `npx @nasiui/cli` works for external users
- [ ] Provenance / npm OIDC publishing
- [x] Publish dry-run script (`pnpm publish:dry-run`)

### Quality

- [x] Unit tests for many stable primitives and blocks
- [x] Axe a11y smoke tests for core + common components
- [ ] Component unit tests for **all** `stable` components
- [ ] Full accessibility audits (WCAG 2.1 AA)
- [ ] Visual regression tests (optional)
- [x] Semver policy documented (see below)
- [x] CLI path traversal guards for file writes (`assertPathWithinCwd`)

### Product

- [ ] 150+ implemented + documented components
- [ ] Full docs depth (props tables, live previews)
- [ ] Hosted website / docs / registry on production domains
- [x] Initial CLI write-path security hardening (traversal blocked)
- [ ] Broader security review of registry fetch + template sources

## Semver policy

Until **1.0.0**:

- `0.x.y` versions — breaking changes allowed in minor bumps when necessary
- Prefer patch for fixes, minor for new components/features
- Document breaking changes in Changesets notes
- After **1.0.0**: follow strict semver (breaking = major)

## How to release (when npm org + token are ready)

```bash
pnpm changeset          # record a change
pnpm version-packages   # bump versions from changesets
pnpm release            # publish to npm (CI also does this on main)
```

Set repository secret `NPM_TOKEN` for the Release workflow.

## How to verify locally

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm check:bundle
pnpm format:check
```

## Definition of done for first public beta

1. CI green on `main`
2. `@nasiui/cli` and core packages published to npm
3. Smoke tests for Button, registry resolve, and CLI list
4. Docs site deployable and linked from README
