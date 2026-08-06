import type { Metadata } from 'next'
import { Sparkles } from 'lucide-react'
import { AiBuilderDemo } from '@/components/ai-builder-demo'

export const metadata: Metadata = {
  title: 'AI Builder',
  description: 'Generate production-ready NasiUI components from natural language prompts.',
}

export default function AiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <div className="border-primary/30 bg-primary/5 text-primary mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
          <Sparkles className="h-3.5 w-3.5" />
          AI Builder
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Describe it. Ship it.</h1>
        <p className="text-muted-foreground mt-3">
          Generate production-ready NasiUI components from natural language. Composes from our
          design system — not arbitrary HTML.
        </p>
      </div>
      <AiBuilderDemo />
    </div>
  )
}
