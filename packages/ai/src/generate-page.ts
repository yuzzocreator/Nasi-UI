import { getTemplate } from '@nasiui/templates'
import type { GeneratedPage, GeneratedPageLayout } from './types'

interface MatchRule {
  keywords: string[]
  templateId: string
  layout: GeneratedPageLayout
  title: string
  description: string
  sections: Array<{ id: string; type: string; title: string; description?: string }>
  source: string
}

const MATCH_RULES: MatchRule[] = [
  {
    keywords: ['dashboard', 'analytics', 'admin', 'metrics', 'kpi', 'chart'],
    templateId: 'dashboard',
    layout: 'dashboard',
    title: 'Analytics Dashboard',
    description: 'Sidebar navigation with KPI cards and chart placeholders.',
    sections: [
      { id: 'sidebar', type: 'navigation', title: 'Sidebar' },
      { id: 'stats', type: 'stats-grid', title: 'KPI Cards' },
      { id: 'charts', type: 'chart-grid', title: 'Charts' },
      { id: 'table', type: 'data-table', title: 'Recent Activity' },
    ],
    source: `import { LayoutDashboard, TrendingUp, Users, DollarSign } from '@nasiui/icons'

export default function GeneratedDashboardPage() {
  const stats = [
    { label: 'Revenue', value: '$48,200', icon: DollarSign, change: '+12%' },
    { label: 'Users', value: '2,350', icon: Users, change: '+8%' },
    { label: 'Growth', value: '18.2%', icon: TrendingUp, change: '+2.1%' },
  ]

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="hidden w-64 border-r bg-background p-6 md:block">
        <div className="mb-8 flex items-center gap-2 font-semibold">
          <LayoutDashboard className="size-5" />
          Dashboard
        </div>
        <nav className="space-y-2 text-sm text-muted-foreground">
          <div className="rounded-lg bg-muted px-3 py-2 text-foreground">Overview</div>
          <div className="px-3 py-2">Analytics</div>
          <div className="px-3 py-2">Settings</div>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="mt-2 text-muted-foreground">Your key metrics at a glance.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border bg-background p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <stat.icon className="size-4 text-muted-foreground" />
              </div>
              <div className="mt-2 text-2xl font-semibold">{stat.value}</div>
              <div className="mt-1 text-xs text-emerald-600">{stat.change}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}`,
  },
  {
    keywords: ['portfolio', 'designer', 'creative', 'projects', 'case study', 'work'],
    templateId: 'portfolio',
    layout: 'grid',
    title: 'Portfolio',
    description: 'Project grid with featured work and case study links.',
    sections: [
      { id: 'hero', type: 'hero-minimal', title: 'Intro' },
      { id: 'projects', type: 'project-grid', title: 'Selected Work' },
      { id: 'contact', type: 'cta', title: 'Contact' },
    ],
    source: `export default function GeneratedPortfolioPage() {
  const projects = [
    { title: 'Brand System', tag: 'Identity', year: '2025' },
    { title: 'Product UI', tag: 'Design', year: '2024' },
    { title: 'Marketing Site', tag: 'Web', year: '2024' },
  ]

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-16">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Portfolio</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">Selected work</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          A collection of product, brand, and web projects.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group rounded-2xl border bg-background p-8 transition hover:shadow-lg"
          >
            <div className="mb-24 rounded-xl bg-muted" />
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">{project.title}</h2>
              <span className="text-sm text-muted-foreground">{project.year}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{project.tag}</p>
          </article>
        ))}
      </div>
    </div>
  )
}`,
  },
  {
    keywords: ['login', 'sign in', 'signin', 'auth', 'authentication', 'register', 'oauth'],
    templateId: 'authentication',
    layout: 'auth',
    title: 'Sign In',
    description: 'Split auth layout with email/password form and OAuth providers.',
    sections: [
      { id: 'form', type: 'auth-form', title: 'Login Form' },
      { id: 'oauth', type: 'oauth-buttons', title: 'Social Login' },
      { id: 'footer', type: 'auth-links', title: 'Account Links' },
    ],
    source: `export default function GeneratedLoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden bg-gradient-to-br from-indigo-600 to-violet-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <h2 className="text-3xl font-bold">Welcome back</h2>
          <p className="mt-4 max-w-sm text-indigo-100">
            Sign in to access your workspace and continue building.
          </p>
        </div>
        <p className="text-sm text-indigo-200">Secured by NasiUI Auth patterns</p>
      </div>
      <div className="flex items-center justify-center p-8">
        <form className="w-full max-w-sm space-y-4">
          <div>
            <h1 className="text-2xl font-bold">Sign in</h1>
            <p className="mt-1 text-sm text-muted-foreground">Enter your credentials below</p>
          </div>
          <label className="block space-y-1">
            <span className="text-sm font-medium">Email</span>
            <input className="w-full rounded-lg border px-3 py-2" type="email" placeholder="you@company.com" />
          </label>
          <label className="block space-y-1">
            <span className="text-sm font-medium">Password</span>
            <input className="w-full rounded-lg border px-3 py-2" type="password" />
          </label>
          <button className="w-full rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground">
            Continue
          </button>
        </form>
      </div>
    </div>
  )
}`,
  },
  {
    keywords: ['pricing', 'plans', 'subscription', 'tiers', 'billing'],
    templateId: 'pricing',
    layout: 'single-column',
    title: 'Pricing',
    description: 'Pricing tiers with feature comparison and FAQ.',
    sections: [
      { id: 'header', type: 'page-header', title: 'Pricing Header' },
      { id: 'plans', type: 'pricing-cards', title: 'Plan Cards' },
      { id: 'faq', type: 'faq', title: 'FAQ' },
    ],
    source: `export default function GeneratedPricingPage() {
  const plans = [
    { name: 'Starter', price: '$19', features: ['5 projects', 'Basic analytics', 'Email support'] },
    { name: 'Pro', price: '$49', features: ['Unlimited projects', 'Advanced analytics', 'Priority support'], featured: true },
    { name: 'Enterprise', price: 'Custom', features: ['SSO', 'Dedicated support', 'SLA'] },
  ]

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Simple, transparent pricing</h1>
        <p className="mt-4 text-lg text-muted-foreground">Choose the plan that fits your team.</p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={\`rounded-2xl border p-8 \${plan.featured ? 'border-primary shadow-lg ring-1 ring-primary' : ''}\`}
          >
            <h2 className="text-lg font-semibold">{plan.name}</h2>
            <p className="mt-4 text-4xl font-bold">{plan.price}<span className="text-base font-normal text-muted-foreground">/mo</span></p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <button className="mt-8 w-full rounded-lg border px-4 py-2 font-medium">Get started</button>
          </div>
        ))}
      </div>
    </div>
  )
}`,
  },
  {
    keywords: ['saas', 'software', 'product', 'startup', 'b2b', 'platform', 'landing'],
    templateId: 'saas',
    layout: 'single-column',
    title: 'SaaS Landing',
    description: 'Hero, features, social proof, and pricing CTA for a SaaS product.',
    sections: [
      { id: 'hero', type: 'hero', title: 'Hero' },
      { id: 'features', type: 'feature-grid', title: 'Features' },
      { id: 'social-proof', type: 'logos', title: 'Social Proof' },
      { id: 'cta', type: 'cta-banner', title: 'Call to Action' },
    ],
    source: `import { ArrowRight, Sparkles } from '@nasiui/icons'

export default function GeneratedSaasPage() {
  return (
    <div className="min-h-screen">
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
          <Sparkles className="size-4" />
          Now in public beta
        </div>
        <h1 className="mt-6 text-5xl font-bold tracking-tight">
          Ship beautiful products faster
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          NasiUI helps teams design, build, and launch polished interfaces with confidence.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground">
            Start free trial
            <ArrowRight className="size-4" />
          </button>
          <button className="rounded-lg border px-6 py-3 font-medium">View demo</button>
        </div>
      </section>
      <section className="border-t bg-muted/30 py-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
          {['Composable', 'Accessible', 'Themeable'].map((feature) => (
            <div key={feature} className="rounded-xl border bg-background p-6">
              <h3 className="font-semibold">{feature}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Production-ready patterns built for modern React apps.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}`,
  },
]

function normalizePrompt(prompt: string): string {
  return prompt.toLowerCase().trim()
}

function scoreRule(prompt: string, rule: MatchRule): { score: number; matched: string[] } {
  const matched = rule.keywords.filter((keyword) => prompt.includes(keyword))
  return { score: matched.length, matched }
}

export function generatePage(prompt: string): GeneratedPage {
  const normalized = normalizePrompt(prompt)
  let best = MATCH_RULES[0]!
  let bestScore = 0
  let bestMatched: string[] = []

  for (const rule of MATCH_RULES) {
    const { score, matched } = scoreRule(normalized, rule)
    if (score > bestScore) {
      best = rule
      bestScore = score
      bestMatched = matched
    }
  }

  const template = getTemplate(best.templateId)
  const confidence = Math.min(1, bestScore / 3)

  return {
    id: `generated-${best.templateId}-${Date.now()}`,
    templateId: best.templateId,
    title: best.title,
    description: template?.description ?? best.description,
    layout: best.layout,
    sections: best.sections,
    source: best.source,
    matchedKeywords: bestMatched,
    confidence: bestScore === 0 ? 0.35 : confidence,
  }
}

export function matchTemplateId(prompt: string): string {
  return generatePage(prompt).templateId
}
