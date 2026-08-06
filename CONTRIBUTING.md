# Contributing to NasiUI

Thank you for your interest in contributing to NasiUI. This guide covers how to get set up, our conventions, and the pull request process.

## Getting started

1. Fork the repository and clone your fork
2. Install dependencies: `pnpm install`
3. Start development: `pnpm dev`
4. Create a feature branch: `git checkout -b feat/your-feature`

## Project structure

NasiUI is a pnpm + Turborepo monorepo. Key locations:

- `packages/ui` — Core components (primary contribution surface)
- `packages/cli` — CLI tooling
- `apps/registry` — Public registry API
- `apps/docs` — Documentation site
- `tooling/typescript` — Shared TypeScript configs

## Development workflow

```bash
# Build all packages
pnpm build

# Type-check
pnpm typecheck

# Unit tests
pnpm test

# Format
pnpm format
```

CI runs build, typecheck, and test on every push/PR to `main`. See [PRODUCTION.md](./PRODUCTION.md) for the production checklist.

When adding a component to `@nasiui/ui`:

1. Create the component in `packages/ui/src/components/`
2. Export it from `packages/ui/src/index.ts`
3. Add registry metadata in `apps/registry/src/lib/registry-data.ts`
4. Update documentation if applicable

## Code style

- TypeScript strict mode
- Functional React components with explicit types
- Tailwind CSS for styling (match existing patterns)
- Prefer composition over inheritance
- Keep PRs focused — one feature or fix per PR

## Commit messages

Use clear, descriptive commit messages:

```
feat(ui): add combobox component
fix(registry): handle missing component names
docs: update quick start guide
```

## Pull requests

1. Ensure `pnpm build` and `pnpm typecheck` pass
2. Fill out the PR template with a summary and test plan
3. Link related issues when applicable
4. Request review and address feedback promptly

## Reporting issues

When filing a bug report, include:

- NasiUI version
- Node.js and pnpm versions
- Steps to reproduce
- Expected vs. actual behavior
- Minimal reproduction when possible

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
