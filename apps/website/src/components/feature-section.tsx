'use client'

import { Code2, Copy, Palette, Shield, Zap } from 'lucide-react'
import { motion } from 'motion/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Copy,
    title: 'Copy & Paste',
    description:
      'Own your components. No npm dependency — copy the source into your project and customize freely.',
  },
  {
    icon: Palette,
    title: 'Themeable',
    description:
      'CSS variables power every color and radius. Switch themes at runtime or build your own with the visual builder.',
  },
  {
    icon: Shield,
    title: 'Accessible',
    description:
      'Built on Radix primitives with WCAG 2.1 compliance. Keyboard navigation and screen reader support included.',
  },
  {
    icon: Zap,
    title: 'Performance',
    description:
      'Tree-shakeable, zero runtime overhead. Only ship what you use — no bloated component bundles.',
  },
  {
    icon: Code2,
    title: 'TypeScript First',
    description:
      'Full type safety with inferred props. Autocomplete and inline docs in your editor from day one.',
  },
]

export function FeatureSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to ship
          </h2>
          <p className="text-muted-foreground mt-4">
            A complete toolkit for building modern interfaces — without sacrificing control or
            performance.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <Card className="border-border/60 bg-card/50 hover:border-border h-full transition-colors">
                <CardHeader>
                  <div className="bg-primary/10 text-primary mb-2 flex h-9 w-9 items-center justify-center rounded-lg">
                    <feature.icon className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
