# Production readiness checklist

Honest status of what must be true before treating NasiUI as production-ready for external apps.

## Current stage: **v0.2 → production groundwork**

Not production yet. This checklist tracks the path to **v1.0**.

### Infrastructure

- [x] Monorepo builds with Turborepo (`pnpm build`)
- [x] GitHub Actions CI (build, typecheck, test)
- [x] Shared Vitest test harness started (`@nasiui/utils`, `@nasiui/ui`, `@nasiui/hooks`, `@nasiui/cli`)
- [ ] Format check enforced (no `continue-on-error`)
- [ ] E2E smoke tests for website / docs / CLI
- [ ] Bundle size budgets in CI

### Packages & publish

- [x] `publishConfig.access = public` on publishable packages
- [x] Repository metadata on core packages
- [ ] npm org `@nasiui` created and packages published
- [ ] Changesets (or equivalent) release workflow
- [ ] `npx nasiui` works for external users
- [ ] Provenance / npm OIDC publishing

### Quality

- [ ] Component unit tests for all `stable` components
- [ ] Accessibility audits (axe / WCAG 2.1 AA)
- [ ] Visual regression tests (optional)
- [ ] Semver policy documented and followed

### Product

- [ ] 150+ implemented + documented components
- [ ] Full docs depth (props tables, live previews)
- [ ] Hosted website / docs / registry on production domains
- [ ] Security review of CLI file writes and registry fetch

## How to verify locally

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm test
```

## Definition of done for first public beta

1. CI green on `main`
2. `@nasiui/cli` and core packages published to npm
3. At least smoke tests for Button, registry resolve, and CLI list
4. Docs site deployable and linked from README
