import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { getTemplate, getTemplateIds } from '@nasiui/templates'
import type { ComponentsConfig } from './config.js'
import { logger } from './logger.js'

export const SCAFFOLD_TEMPLATES = getTemplateIds()

export interface ScaffoldOptions {
  cwd: string
  templateId: string
  config: ComponentsConfig
}

type ScaffoldFile = {
  path: string
  content: string
}

const SAAS_FILES: ScaffoldFile[] = [
  {
    path: 'app/page.tsx',
    content: `import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <span className="text-lg font-semibold">Acme SaaS</span>
          <nav className="flex items-center gap-3">
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
              Pricing
            </Link>
            <Button asChild variant="outline" size="sm">
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <p className="text-sm font-medium text-primary">Built with NasiUI</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Ship your SaaS faster
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          A production-ready starter with marketing pages, auth, and a dashboard shell.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/dashboard">Open dashboard</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/pricing">View pricing</Link>
          </Button>
        </div>
      </section>

      <section className="border-t bg-muted/30 py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
          {['Composable', 'Accessible', 'Themeable'].map((feature) => (
            <Card key={feature}>
              <CardHeader>
                <CardTitle>{feature}</CardTitle>
                <CardDescription>Production patterns from day one.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Copy, customize, and ship with confidence using NasiUI components.
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}
`,
  },
  {
    path: 'app/pricing/page.tsx',
    content: `import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

const plans = [
  { name: 'Starter', price: '$0', description: 'For side projects' },
  { name: 'Pro', price: '$29', description: 'For growing teams', featured: true },
  { name: 'Enterprise', price: 'Custom', description: 'For large orgs' },
]

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Simple pricing</h1>
        <p className="mt-2 text-muted-foreground">Choose the plan that fits your team.</p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.featured ? 'border-primary shadow-lg' : ''}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{plan.price}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.featured ? 'default' : 'outline'} asChild>
                <Link href="/login">Get started</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  )
}
`,
  },
  {
    path: 'app/login/page.tsx',
    content: `import { LoginForm } from '@/components/ui/login-form'

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <LoginForm
        onLogin={(values) => console.log('login', values)}
        onSignUp={() => {}}
        onForgotPassword={() => {}}
        onOAuth={(provider) => console.log('oauth', provider)}
      />
    </main>
  )
}
`,
  },
  {
    path: 'app/dashboard/page.tsx',
    content: `import { AdminShell } from '@/components/blocks/admin-shell'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const stats = [
  { label: 'Revenue', value: '$12,450' },
  { label: 'Users', value: '1,204' },
  { label: 'Conversion', value: '3.2%' },
]

export default function DashboardPage() {
  return (
    <AdminShell
      brand="Acme SaaS"
      title="Overview"
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Dashboard' }]}
      nav={[
        { label: 'Overview', href: '/dashboard', active: true },
        { label: 'Analytics', href: '/dashboard' },
        { label: 'Settings', href: '/dashboard' },
      ]}
    >
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminShell>
  )
}
`,
  },
]

const SCAFFOLD_MAP: Record<string, ScaffoldFile[]> = {
  saas: SAAS_FILES,
  dashboard: [SAAS_FILES[3]!],
  authentication: [SAAS_FILES[2]!],
}

export function isScaffoldTemplate(templateId: string) {
  return templateId in SCAFFOLD_MAP
}

export async function scaffoldTemplate({ cwd, templateId, config }: ScaffoldOptions) {
  const template = getTemplate(templateId)
  if (!template) {
    throw new Error(`Unknown template "${templateId}". Run: nasiui templates list`)
  }

  const files = SCAFFOLD_MAP[templateId]
  if (!files) {
    logger.warn(`Template "${templateId}" has metadata only — no scaffold files yet.`)
    logger.dim(`Available scaffolds: ${Object.keys(SCAFFOLD_MAP).join(', ')}`)
    return
  }

  for (const file of files) {
    const target = join(cwd, file.path)
    if (existsSync(target)) {
      logger.warn(`Skipped ${file.path} (already exists)`)
      continue
    }

    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, file.content, 'utf8')
    logger.success(`Created ${file.path}`)
  }

  logger.info(`Scaffolded ${template.name} template (${files.length} files)`)
  void config
}

export function listScaffoldTemplates() {
  return SCAFFOLD_TEMPLATES.map((id) => {
    const template = getTemplate(id)
    return {
      id,
      name: template?.name ?? id,
      scaffold: isScaffoldTemplate(id),
    }
  })
}
