import { COMPONENT_REGISTRY, type ComponentCategory } from '@nasiui/ui/registry'

export type ComponentItem = {
  id: string
  name: string
  description: string
  category: string
  tags: string[]
  status: 'stable' | 'beta' | 'new' | 'planned'
}

const categoryLabels: Record<ComponentCategory, string> = {
  form: 'Forms',
  layout: 'Layout',
  overlay: 'Overlay',
  data: 'Data Display',
  navigation: 'Navigation',
  feedback: 'Feedback',
  marketing: 'Marketing',
  advanced: 'Advanced',
}

const categoryTags: Record<ComponentCategory, string[]> = {
  form: ['form', 'input'],
  layout: ['layout', 'structure'],
  overlay: ['modal', 'popover'],
  data: ['data', 'table'],
  navigation: ['nav', 'menu'],
  feedback: ['alert', 'toast'],
  marketing: ['landing', 'hero'],
  advanced: ['ai', 'editor'],
}

function toStatus(status?: 'stable' | 'beta' | 'planned'): ComponentItem['status'] {
  if (status === 'planned') return 'planned'
  if (status === 'beta') return 'beta'
  return 'stable'
}

function toId(name: string) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-')
    .toLowerCase()
}

export const components: ComponentItem[] = COMPONENT_REGISTRY.map((entry) => ({
  id: toId(entry.name),
  name: entry.name,
  description: entry.description,
  category: categoryLabels[entry.category],
  tags: categoryTags[entry.category],
  status: toStatus(entry.status),
}))

export const componentCategories = [
  'All',
  'Forms',
  'Layout',
  'Overlay',
  'Data Display',
  'Navigation',
  'Feedback',
  'Marketing',
  'Advanced',
] as const

export const componentStats = {
  total: components.length,
  stable: components.filter((c) => c.status === 'stable').length,
  beta: components.filter((c) => c.status === 'beta').length,
  planned: components.filter((c) => c.status === 'planned').length,
}
