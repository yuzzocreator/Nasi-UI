import type { Metadata } from 'next'
import { ExternalLink, Play, Terminal } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata: Metadata = {
  title: 'Playground',
  description: 'Experiment with NasiUI components in an interactive playground environment.',
}

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Playground</h1>
        <p className="text-muted-foreground mt-3 max-w-2xl">
          Tweak components in real time. Preview props, themes, and variants before adding to your
          project.
        </p>
      </div>

      <Card className="border-border/60 overflow-hidden">
        <div className="border-border/60 bg-muted/30 border-b px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
            </div>
            <span className="text-muted-foreground ml-2 text-xs">playground.nasiui.dev</span>
          </div>
        </div>
        <CardContent className="p-0">
          <div className="from-muted/40 to-background flex min-h-[400px] flex-col items-center justify-center bg-gradient-to-br p-12 text-center">
            <div className="bg-primary/10 text-primary flex h-16 w-16 items-center justify-center rounded-2xl">
              <Play className="h-8 w-8" />
            </div>
            <h2 className="mt-6 text-xl font-semibold">Interactive Playground</h2>
            <p className="text-muted-foreground mt-2 max-w-md text-sm">
              The playground runs as a separate app in the monorepo. Start it locally with the
              command below.
            </p>
            <div className="border-border bg-muted/50 mt-6 flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-sm">
              <Terminal className="text-muted-foreground h-4 w-4" />
              pnpm dev:playground
            </div>
            <div className="mt-6 flex gap-3">
              <Button asChild>
                <Link href="/components">Browse Components</Link>
              </Button>
              <Button variant="outline" asChild>
                <a href="http://localhost:3001" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Open Localhost
                </a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
