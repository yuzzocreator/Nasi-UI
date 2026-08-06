import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'NasiUI is open source and free. Pro features coming soon.',
}

const tiers = [
  {
    name: 'Open Source',
    price: 'Free',
    description: 'Everything you need to build production apps. MIT licensed.',
    features: [
      'All components & blocks',
      'CLI & registry',
      'Theme builder',
      'Community support',
      'MIT license',
    ],
    cta: 'Get Started',
    href: '/components',
    highlighted: true,
  },
  {
    name: 'Pro',
    price: 'Coming soon',
    description: 'Advanced tooling for teams shipping at scale.',
    features: [
      'AI Builder (early access)',
      'Private registry',
      'Team theme sync',
      'Priority support',
      'Commercial license option',
    ],
    cta: 'Join waitlist',
    href: '/ai',
    highlighted: false,
  },
]

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Pricing</h1>
        <p className="text-muted-foreground mt-3">
          NasiUI is open source and free forever. Pro features for teams are on the roadmap.
        </p>
      </div>

      <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
        {tiers.map((tier) => (
          <Card
            key={tier.name}
            className={`border-border/60 ${tier.highlighted ? 'border-primary/40 ring-primary/20 ring-1' : ''}`}
          >
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              <div className="mt-2">
                <span className="text-3xl font-semibold">{tier.price}</span>
              </div>
              <CardDescription>{tier.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="text-primary h-4 w-4 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-6 w-full"
                variant={tier.highlighted ? 'default' : 'outline'}
                asChild
              >
                <Link href={tier.href}>{tier.cta}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-muted-foreground mx-auto mt-12 max-w-lg text-center text-sm">
        Questions about licensing? Reach out on{' '}
        <a href={siteConfig.links.discord} className="text-primary hover:underline">
          Discord
        </a>{' '}
        or{' '}
        <a href={siteConfig.links.github} className="text-primary hover:underline">
          GitHub
        </a>
        .
      </p>
    </div>
  )
}
