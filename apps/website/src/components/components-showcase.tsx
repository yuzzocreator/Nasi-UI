'use client'

import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { components } from '@/lib/data/components'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const showcaseItems = components.slice(0, 6)

export function ComponentsShowcase() {
  return (
    <section className="border-border/60 border-t py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Component library</h2>
            <p className="text-muted-foreground mt-2 max-w-lg">
              Production-ready primitives for every interface pattern. Copy what you need, skip what
              you don&apos;t.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/components">
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <Link href="/components">
                <Card className="group border-border/60 bg-card/50 hover:border-primary/30 hover:bg-card h-full transition-all">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{item.name}</CardTitle>
                      <Badge
                        variant={
                          item.status === 'stable'
                            ? 'success'
                            : item.status === 'beta'
                              ? 'warning'
                              : 'default'
                        }
                      >
                        {item.status}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm">{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-xs">{item.category}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
