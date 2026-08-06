import { TEMPLATES } from '@nasiui/templates'

export type Template = {
  id: string
  name: string
  description: string
  category: string
  tags: string[]
  featured?: boolean
  pages?: string[]
}

const categoryMap: Record<string, string> = {
  business: 'Dashboard',
  marketing: 'Marketing',
  content: 'Marketing',
  industry: 'App',
  utility: 'App',
}

export const templateCategories = [
  'All',
  'Dashboard',
  'Marketing',
  'Auth',
  'E-commerce',
  'App',
] as const

export const templates: Template[] = TEMPLATES.map((template, index) => ({
  id: template.id,
  name: template.name,
  description: template.description,
  category:
    template.id.includes('auth') || template.id === 'authentication'
      ? 'Auth'
      : template.id.includes('ecommerce') || template.id.includes('shop')
        ? 'E-commerce'
        : template.id.includes('dashboard') || template.id === 'crm' || template.id === 'cms'
          ? 'Dashboard'
          : (categoryMap[template.category] ?? 'App'),
  tags: template.features.slice(0, 3),
  featured: index < 4,
  pages: template.pages.map((page) => page.title),
}))
