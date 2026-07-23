"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { templates } from "@/lib/data/templates";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const featured = templates.filter((t) => t.featured).slice(0, 3);

export function TemplatesTeaser() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight">Start from a template</h2>
          <p className="mt-4 text-muted-foreground">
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
                <div className="overflow-hidden rounded-xl border border-border/60 bg-card/50 transition-all hover:border-primary/30">
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-muted/80 to-muted/20">
                    <div className="absolute inset-4 rounded-lg border border-border/40 bg-background/40 p-3">
                      <div className="h-2 w-16 rounded bg-muted" />
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <div className="col-span-1 h-20 rounded bg-muted/60" />
                        <div className="col-span-2 space-y-2">
                          <div className="h-2 w-full rounded bg-muted/60" />
                          <div className="h-2 w-4/5 rounded bg-muted/40" />
                          <div className="h-2 w-3/5 rounded bg-muted/30" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">{template.name}</h3>
                      <Badge variant="secondary">{template.category}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{template.description}</p>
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
  );
}
