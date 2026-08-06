import type { ComponentsConfig } from './config.js'

export type RegistryItemType = 'ui' | 'block' | 'community'

export interface RegistryItem {
  name: string
  type: RegistryItemType
  description: string
  template: string
  /** Path relative to project root, supports {alias.ui} placeholders */
  target: string
  dependencies: string[]
  registryDependencies: string[]
}

const ui = (
  name: string,
  deps: string[] = [],
  registryDeps: string[] = [],
): Pick<RegistryItem, 'name' | 'description' | 'dependencies' | 'registryDependencies'> => ({
  name,
  description: `${name} component`,
  dependencies: deps,
  registryDependencies: registryDeps,
})

export const REGISTRY: Record<string, RegistryItem> = {
  button: {
    ...ui('button', ['class-variance-authority', '@radix-ui/react-slot']),
    type: 'ui',
    template: 'button.tsx',
    target: '{alias.ui}/button.tsx',
  },
  card: {
    ...ui('card'),
    type: 'ui',
    template: 'card.tsx',
    target: '{alias.ui}/card.tsx',
  },
  input: {
    ...ui('input'),
    type: 'ui',
    template: 'input.tsx',
    target: '{alias.ui}/input.tsx',
  },
  dialog: {
    ...ui('dialog', ['@radix-ui/react-dialog', 'lucide-react'], ['button']),
    type: 'ui',
    template: 'dialog.tsx',
    target: '{alias.ui}/dialog.tsx',
  },
  'alert-dialog': {
    ...ui('alert-dialog', ['@radix-ui/react-alert-dialog'], ['button']),
    type: 'ui',
    template: 'alert-dialog.tsx',
    target: '{alias.ui}/alert-dialog.tsx',
  },
  breadcrumb: {
    ...ui('breadcrumb', ['lucide-react']),
    type: 'ui',
    template: 'breadcrumb.tsx',
    target: '{alias.ui}/breadcrumb.tsx',
  },
  badge: {
    ...ui('badge', ['class-variance-authority']),
    type: 'ui',
    template: 'badge.tsx',
    target: '{alias.ui}/badge.tsx',
  },
  label: {
    ...ui('label', ['@radix-ui/react-label', 'class-variance-authority']),
    type: 'ui',
    template: 'label.tsx',
    target: '{alias.ui}/label.tsx',
  },
  separator: {
    ...ui('separator', ['@radix-ui/react-separator']),
    type: 'ui',
    template: 'separator.tsx',
    target: '{alias.ui}/separator.tsx',
  },
  skeleton: {
    ...ui('skeleton'),
    type: 'ui',
    template: 'skeleton.tsx',
    target: '{alias.ui}/skeleton.tsx',
  },
  spinner: {
    ...ui('spinner', ['class-variance-authority']),
    type: 'ui',
    template: 'spinner.tsx',
    target: '{alias.ui}/spinner.tsx',
  },
  alert: {
    ...ui('alert', ['class-variance-authority']),
    type: 'ui',
    template: 'alert.tsx',
    target: '{alias.ui}/alert.tsx',
  },
  avatar: {
    ...ui('avatar', ['@radix-ui/react-avatar']),
    type: 'ui',
    template: 'avatar.tsx',
    target: '{alias.ui}/avatar.tsx',
  },
  textarea: {
    ...ui('textarea'),
    type: 'ui',
    template: 'textarea.tsx',
    target: '{alias.ui}/textarea.tsx',
  },
  checkbox: {
    ...ui('checkbox', ['@radix-ui/react-checkbox', 'lucide-react']),
    type: 'ui',
    template: 'checkbox.tsx',
    target: '{alias.ui}/checkbox.tsx',
  },
  switch: {
    ...ui('switch', ['@radix-ui/react-switch']),
    type: 'ui',
    template: 'switch.tsx',
    target: '{alias.ui}/switch.tsx',
  },
  tabs: {
    ...ui('tabs', ['@radix-ui/react-tabs']),
    type: 'ui',
    template: 'tabs.tsx',
    target: '{alias.ui}/tabs.tsx',
  },
  accordion: {
    ...ui('accordion', ['@radix-ui/react-accordion', 'lucide-react']),
    type: 'ui',
    template: 'accordion.tsx',
    target: '{alias.ui}/accordion.tsx',
  },
  tooltip: {
    ...ui('tooltip', ['@radix-ui/react-tooltip']),
    type: 'ui',
    template: 'tooltip.tsx',
    target: '{alias.ui}/tooltip.tsx',
  },
  popover: {
    ...ui('popover', ['@radix-ui/react-popover']),
    type: 'ui',
    template: 'popover.tsx',
    target: '{alias.ui}/popover.tsx',
  },
  'dropdown-menu': {
    ...ui('dropdown-menu', ['@radix-ui/react-dropdown-menu', 'lucide-react']),
    type: 'ui',
    template: 'dropdown-menu.tsx',
    target: '{alias.ui}/dropdown-menu.tsx',
  },
  sheet: {
    ...ui('sheet', ['@radix-ui/react-dialog', 'lucide-react'], ['button']),
    type: 'ui',
    template: 'sheet.tsx',
    target: '{alias.ui}/sheet.tsx',
  },
  table: {
    ...ui('table'),
    type: 'ui',
    template: 'table.tsx',
    target: '{alias.ui}/table.tsx',
  },
  select: {
    ...ui('select', ['@radix-ui/react-select', 'lucide-react']),
    type: 'ui',
    template: 'select.tsx',
    target: '{alias.ui}/select.tsx',
  },
  combobox: {
    ...ui('combobox', ['@radix-ui/react-popover', 'lucide-react'], ['button', 'popover']),
    type: 'ui',
    template: 'combobox.tsx',
    target: '{alias.ui}/combobox.tsx',
  },
  'multi-select': {
    ...ui('multi-select', ['@radix-ui/react-popover', 'lucide-react'], ['button', 'popover']),
    type: 'ui',
    template: 'multi-select.tsx',
    target: '{alias.ui}/multi-select.tsx',
  },
  'data-table': {
    ...ui('data-table', ['lucide-react'], ['table', 'input']),
    type: 'ui',
    template: 'data-table.tsx',
    target: '{alias.ui}/data-table.tsx',
  },
  'login-form': {
    ...ui(
      'login-form',
      ['lucide-react'],
      ['button', 'card', 'input', 'label', 'checkbox', 'separator'],
    ),
    type: 'ui',
    template: 'login-form.tsx',
    target: '{alias.ui}/login-form.tsx',
  },
  'search-input': {
    ...ui('search-input', ['lucide-react'], ['input']),
    type: 'ui',
    template: 'search-input.tsx',
    target: '{alias.ui}/search-input.tsx',
  },
  carousel: {
    ...ui('carousel', ['lucide-react'], ['button']),
    type: 'ui',
    template: 'carousel.tsx',
    target: '{alias.ui}/carousel.tsx',
  },
  resizable: {
    ...ui('resizable'),
    type: 'ui',
    template: 'resizable.tsx',
    target: '{alias.ui}/resizable.tsx',
  },
  'number-input': {
    ...ui('number-input', ['lucide-react'], ['button', 'input']),
    type: 'ui',
    template: 'number-input.tsx',
    target: '{alias.ui}/number-input.tsx',
  },
  'password-input': {
    ...ui('password-input', ['lucide-react'], ['button', 'input']),
    type: 'ui',
    template: 'password-input.tsx',
    target: '{alias.ui}/password-input.tsx',
  },
  'tag-input': {
    ...ui('tag-input', ['lucide-react'], ['badge', 'input']),
    type: 'ui',
    template: 'tag-input.tsx',
    target: '{alias.ui}/tag-input.tsx',
  },
  rating: {
    ...ui('rating', ['lucide-react']),
    type: 'ui',
    template: 'rating.tsx',
    target: '{alias.ui}/rating.tsx',
  },
  'step-nav': {
    ...ui('step-nav', ['lucide-react']),
    type: 'ui',
    template: 'step-nav.tsx',
    target: '{alias.ui}/step-nav.tsx',
  },
  banner: {
    ...ui('banner', ['lucide-react'], ['button']),
    type: 'ui',
    template: 'banner.tsx',
    target: '{alias.ui}/banner.tsx',
  },
  'copy-button': {
    ...ui('copy-button', ['lucide-react'], ['button']),
    type: 'ui',
    template: 'copy-button.tsx',
    target: '{alias.ui}/copy-button.tsx',
  },
  'code-block': {
    ...ui('code-block', ['lucide-react'], ['copy-button']),
    type: 'ui',
    template: 'code-block.tsx',
    target: '{alias.ui}/code-block.tsx',
  },
  'metric-card': {
    ...ui('metric-card', ['lucide-react'], ['card']),
    type: 'ui',
    template: 'metric-card.tsx',
    target: '{alias.ui}/metric-card.tsx',
  },
  'page-header': {
    ...ui('page-header', [], ['breadcrumb']),
    type: 'ui',
    template: 'page-header.tsx',
    target: '{alias.ui}/page-header.tsx',
  },
  'confirm-dialog': {
    ...ui('confirm-dialog', ['@radix-ui/react-alert-dialog'], ['alert-dialog']),
    type: 'ui',
    template: 'confirm-dialog.tsx',
    target: '{alias.ui}/confirm-dialog.tsx',
  },
  'phone-input': {
    ...ui('phone-input', [], ['input']),
    type: 'ui',
    template: 'phone-input.tsx',
    target: '{alias.ui}/phone-input.tsx',
  },
  newsletter: {
    ...ui('newsletter', [], ['button', 'input']),
    type: 'ui',
    template: 'newsletter.tsx',
    target: '{alias.ui}/newsletter.tsx',
  },
  'logo-cloud': {
    ...ui('logo-cloud'),
    type: 'ui',
    template: 'logo-cloud.tsx',
    target: '{alias.ui}/logo-cloud.tsx',
  },
  layout: {
    ...ui('layout'),
    type: 'ui',
    template: 'layout.tsx',
    target: '{alias.ui}/layout.tsx',
  },
  'status-dot': {
    ...ui('status-dot'),
    type: 'ui',
    template: 'status-dot.tsx',
    target: '{alias.ui}/status-dot.tsx',
  },
  'spinner-overlay': {
    ...ui('spinner-overlay', ['lucide-react'], ['spinner']),
    type: 'ui',
    template: 'spinner-overlay.tsx',
    target: '{alias.ui}/spinner-overlay.tsx',
  },
  list: {
    ...ui('list'),
    type: 'ui',
    template: 'list.tsx',
    target: '{alias.ui}/list.tsx',
  },
  'inline-error': {
    ...ui('inline-error', ['lucide-react']),
    type: 'ui',
    template: 'inline-error.tsx',
    target: '{alias.ui}/inline-error.tsx',
  },
  'image-compare': {
    ...ui('image-compare'),
    type: 'ui',
    template: 'image-compare.tsx',
    target: '{alias.ui}/image-compare.tsx',
  },
  hero: {
    name: 'hero',
    type: 'block',
    description: 'Marketing hero section block',
    template: 'hero.tsx',
    target: '{alias.components}/blocks/hero.tsx',
    dependencies: [],
    registryDependencies: ['button'],
  },
  dashboard: {
    name: 'dashboard',
    type: 'block',
    description: 'Dashboard layout block with sidebar and stats',
    template: 'dashboard.tsx',
    target: '{alias.components}/blocks/dashboard.tsx',
    dependencies: ['lucide-react'],
    registryDependencies: ['button', 'card', 'badge', 'separator', 'avatar'],
  },
  navbar: {
    name: 'navbar',
    type: 'block',
    description: 'Responsive navigation bar block',
    template: 'navbar.tsx',
    target: '{alias.components}/blocks/navbar.tsx',
    dependencies: ['lucide-react'],
    registryDependencies: ['button'],
  },
  sidebar: {
    name: 'sidebar',
    type: 'block',
    description: 'App sidebar navigation block',
    template: 'sidebar.tsx',
    target: '{alias.components}/blocks/sidebar.tsx',
    dependencies: ['lucide-react'],
    registryDependencies: ['button', 'separator'],
  },
  'admin-shell': {
    name: 'admin-shell',
    type: 'block',
    description: 'Admin dashboard shell with sidebar, header, and content area',
    template: 'admin-shell.tsx',
    target: '{alias.components}/blocks/admin-shell.tsx',
    dependencies: ['lucide-react'],
    registryDependencies: ['button', 'card', 'input', 'label', 'separator'],
  },
  'theme-toggle': {
    name: 'theme-toggle',
    type: 'block',
    description: 'Dark/light theme toggle button',
    template: 'theme-toggle.tsx',
    target: '{alias.components}/theme-toggle.tsx',
    dependencies: ['lucide-react'],
    registryDependencies: ['button'],
  },
  'username/super-card': {
    name: 'username/super-card',
    type: 'community',
    description: 'Community super-card component (example path)',
    template: 'community/super-card.tsx',
    target: '{alias.components}/username/super-card.tsx',
    dependencies: [],
    registryDependencies: ['card', 'badge', 'button'],
  },
}

export const BASE_DEPENDENCIES = ['clsx', 'tailwind-merge', 'class-variance-authority']

export function resolveRegistryName(input: string): string {
  return input.trim().toLowerCase()
}

export function getRegistryItem(name: string): RegistryItem | undefined {
  const key = resolveRegistryName(name)
  return REGISTRY[key]
}

export function resolveRegistryDependencies(names: string[]): RegistryItem[] {
  const resolved = new Map<string, RegistryItem>()
  const queue = [...names.map(resolveRegistryName)]

  while (queue.length > 0) {
    const current = queue.shift()!
    if (resolved.has(current)) continue

    const item = REGISTRY[current]
    if (!item) continue

    resolved.set(current, item)
    for (const dep of item.registryDependencies) {
      if (!resolved.has(dep)) queue.push(dep)
    }
  }

  const uiFirst = [...resolved.values()].sort((a, b) => {
    if (a.type === b.type) return a.name.localeCompare(b.name)
    if (a.type === 'ui') return -1
    if (b.type === 'ui') return 1
    return a.name.localeCompare(b.name)
  })

  return uiFirst
}

export function resolveTargetPath(target: string, config: ComponentsConfig): string {
  return target
    .replace('{alias.ui}', aliasToPath(config.aliases.ui))
    .replace('{alias.components}', aliasToPath(config.aliases.components))
    .replace('{alias.lib}', aliasToPath(config.aliases.lib))
    .replace('{alias.hooks}', aliasToPath(config.aliases.hooks))
    .replace('{alias.utils}', aliasToPath(config.aliases.utils))
}

function aliasToPath(alias: string): string {
  return alias.replace(/^@\//, '').replace(/^\.\//, '')
}

export function listRegistryItems(filter?: RegistryItemType): RegistryItem[] {
  return Object.values(REGISTRY)
    .filter((item) => (filter ? item.type === filter : true))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export function collectDependencies(items: RegistryItem[]): string[] {
  const deps = new Set<string>()
  for (const item of items) {
    for (const dep of item.dependencies) deps.add(dep)
  }
  return [...deps]
}
