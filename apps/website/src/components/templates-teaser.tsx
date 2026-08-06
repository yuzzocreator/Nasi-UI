'use client'

import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { templates } from '@/lib/data/templates'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const featured = templates.filter((t) => t.featured).slice(0, 3)

export function TemplatesTeaser() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight">Start from a template</h2>
          <p className="text-muted-foreground mt-4">
            Full-page layouts ready to clone. Dashboards, landing pages, auth flows, and more.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {featured.map((template, i) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Link href="/templates" className="group block">
                <div className="border-border/60 bg-card/50 hover:border-primary/30 overflow-hidden rounded-xl border transition-all">
                  <div className="from-muted/80 to-muted/20 relative aspect-[4/3] bg-gradient-to-br">
                    <div className="border-border/40 bg-background/40 absolute inset-4 rounded-lg border p-3">
                      <div className="bg-muted h-2 w-16 rounded" />
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <div className="bg-muted/60 col-span-1 h-20 rounded" />
                        <div className="col-span-2 space-y-2">
                          <div className="bg-muted/60 h-2 w-full rounded" />
                          <div className="bg-muted/40 h-2 w-4/5 rounded" />
                          <div className="bg-muted/30 h-2 w-3/5 rounded" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">{template.name}</h3>
                      <Badge variant="secondary">{template.category}</Badge>
                    </div>
                    <p className="text-muted-foreground mt-1 text-sm">{template.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="outline" asChild>
            <Link href="/templates">
              Browse templates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
