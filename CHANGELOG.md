# Changelog

All notable changes to NasiUI are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `@nasiui/registry` — Public component registry API (Next.js 15, port 3003)
- `@nasiui/templates` — Template metadata for 20+ starter layouts
- `@nasiui/icons` — NasiLogo component and curated Lucide icon re-exports
- `@nasiui/ai` — Client-side page builder with template keyword matching
- `examples/next-app` — Minimal Next.js integration example
- `tooling/typescript` — Shared `base.json` and `nextjs.json` configs
- Registry build script (`apps/registry/scripts/build-registry.ts`)
- Root README, CONTRIBUTING, and CHANGELOG documentation

### Registry components

- UI: `button`, `card`, `dialog`, `input`
- Blocks: `hero`, `dashboard`

## [0.1.0] — 2025-07-23

### Added

- Initial monorepo scaffold
- `@nasiui/ui` core component library
- `@nasiui/cli` for project scaffolding and component installs
- `@nasiui/themes`, `@nasiui/hooks`, `@nasiui/utils` support packages
- Apps: website, docs, playground

[Unreleased]: https://github.com/nasiui/nasiui/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/nasiui/nasiui/releases/tag/v0.1.0
