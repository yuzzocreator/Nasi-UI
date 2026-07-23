export type GeneratedPageLayout = 'single-column' | 'split' | 'dashboard' | 'grid' | 'auth'

export interface GeneratedPageSection {
  id: string
  type: string
  title: string
  description?: string
}

export interface GeneratedPage {
  id: string
  templateId: string
  title: string
  description: string
  layout: GeneratedPageLayout
  sections: GeneratedPageSection[]
  /** React component source as a string (TSX) */
  source: string
  matchedKeywords: string[]
  confidence: number
}

export interface AIPrompt {
  id: string
  label: string
  prompt: string
  templateId: string
}

export const AI_PROMPTS: AIPrompt[] = [
  {
    id: 'saas-landing',
    label: 'SaaS landing page',
    prompt: 'Build a modern SaaS landing page with pricing and feature highlights',
    templateId: 'saas',
  },
  {
    id: 'portfolio',
    label: 'Creative portfolio',
    prompt: 'Create a minimal portfolio site showcasing design projects',
    templateId: 'portfolio',
  },
  {
    id: 'login',
    label: 'Login page',
    prompt: 'Design a clean login page with email and OAuth options',
    templateId: 'authentication',
  },
  {
    id: 'dashboard',
    label: 'Analytics dashboard',
    prompt: 'Build an analytics dashboard with sidebar, stats, and charts',
    templateId: 'dashboard',
  },
  {
    id: 'pricing',
    label: 'Pricing page',
    prompt: 'Create a pricing page with monthly/yearly toggle and comparison table',
    templateId: 'pricing',
  },
  {
    id: 'startup',
    label: 'Startup launch',
    prompt: 'Launch page for a startup with waitlist and investor logos',
    templateId: 'startup',
  },
]
