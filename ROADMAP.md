# NasiUI Roadmap

An honest look at where NasiUI is today and where it is headed.

## v0.1 — Foundation (shipped)

The initial release establishes the core platform:

- **Monorepo** — pnpm workspaces with apps, packages, examples, and shared tooling
- **60+ components implemented** — Radix-based React primitives across form, layout, overlay, data, navigation, feedback, marketing, and advanced categories
- **CLI** (`@nasiui/cli`) — `init`, `add`, and project scaffolding with registry integration
- **Website** — Marketing site at [nasiui.dev](https://nasiui.dev)
- **Docs** — Documentation site at [docs.nasiui.dev](https://docs.nasiui.dev)
- **Playground** — Live component playground for interactive exploration
- **Registry** — Public component registry API with shadcn-style JSON definitions
- **Themes** — Design token presets and CSS variable system
- **Animations** — Motion-powered animation primitives (`@nasiui/animations`)
- **Templates metadata** — 20+ starter layout definitions in `@nasiui/templates`
- **AI generator** — Client-side template-matching page builder in `@nasiui/ai`
- **Component catalog** — 180+ registry entries (implemented + planned) in `packages/ui/src/registry.ts`

## v0.2 — Component expansion (in progress)

- **6 new components shipped:** Combobox, MultiSelect, DataTable, SearchInput, LoginForm, SignupForm
- Website catalog synced from `COMPONENT_REGISTRY` (191 entries)
- Templates gallery synced from `@nasiui/templates` (21 templates)
- Themes page synced from `@nasiui/themes` (10 presets)
- AI Builder wired to `@nasiui/ai` `generatePage()`
- CLI expanded with select, combobox, data-table, login-form, and more templates
- Playground presets expanded to 8 (dashboard, signup, data-table)
- Component docs added for combobox, data-table, multi-select, login-form, search-input
- Continue implementing planned catalog components toward **150+ shipped components**
- Additional stable components: NumberInput, PasswordInput, TagInput, Rating, Banner, MetricCard, PageHeader, ConfirmDialog, CopyButton, layout primitives, and more

## v0.2.1 — Production groundwork (in progress)

- GitHub Actions CI for build, typecheck, tests, format check, bundle budgets, and E2E smoke
- Vitest suites for `@nasiui/utils`, `@nasiui/ui`, `@nasiui/hooks`, `@nasiui/cli` (including CLI smoke + axe a11y)
- Playwright smoke tests for website + docs
- CLI path traversal guards for component install writes
- Publish metadata (`publishConfig`, repository) on core packages
- Changesets + Release workflow for versioning/publishing
- Tracking checklist in [PRODUCTION.md](./PRODUCTION.md)

## v0.3 — Documentation depth

- **Fumadocs full migration** — Rich MDX docs with live previews, props tables, and copy-paste examples
- Component anatomy and composition guides
- Theming and customization deep-dives
- Migration guides from shadcn/ui and other libraries
- Changelog and release notes per component

## v0.4 — AI builder (real LLM)

- Replace template-matching with **real LLM-powered generation**
- Prompt-to-page with component-aware context from the registry
- Streaming UI assembly with `@nasiui/ai` server integration
- Design system-aware output (tokens, spacing, accessibility)
- Export to Next.js project files

## v0.5 — Community registry

- **Community registry publish** — Submit and share custom components
- Namespace support (`@author/component`)
- Registry validation and schema versioning
- CLI support for community sources (`nasiui add @community/button`)
- Registry browser UI on [registry.nasiui.dev](https://registry.nasiui.dev)

## v0.6 — Developer tooling

- **VS Code extension** — Snippets, add-component command, docs shortcut (stub at `packages/vscode-extension`)
- **VS Code Marketplace publish**
- Figma kit and design tokens sync
- Storybook / Ladle integration option
- Component usage analytics (opt-in)

## v1.0 — Production ready

- Stable API with semver guarantees
- 150+ implemented, tested, and documented components
- Full accessibility audit (WCAG 2.1 AA)
- Performance benchmarks and bundle size budgets
- Enterprise support and SLA options (TBD)
- Long-term maintenance and LTS policy

## How to contribute

See [CONTRIBUTING.md](./CONTRIBUTING.md). Pick a `planned` component from the registry, open an issue, and submit a PR. Planned entries are catalog-only until implemented and marked `stable`.
