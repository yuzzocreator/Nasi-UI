import { ArrowRight, Github } from 'lucide-react'
import Link from 'next/link'
import { siteConfig } from '@/lib/site-config'
import { Button } from '@/components/ui/button'

export function CtaSection() {
  return (
    <section className="border-border/60 border-t py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-border/60 bg-card/50 relative overflow-hidden rounded-2xl border px-8 py-16 text-center sm:px-16">
          <div
            className="mesh-gradient pointer-events-none absolute inset-0 opacity-60"
            aria-hidden
          />
          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to build something beautiful?
            </h2>
            <p className="text-muted-foreground mx-auto mt-4 max-w-lg">
              Join thousands of developers shipping with NasiUI. Open source, MIT licensed, and free
              forever.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" asChild>
                <Link href="/components">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                  Star on GitHub
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
