'use client'

import { ArrowRight, Sparkles, Wand2 } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { generatePage, AI_PROMPTS } from '@nasiui/ai'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function AiBuilderDemo() {
  const [prompt, setPrompt] = useState(AI_PROMPTS[0]?.prompt ?? '')
  const [generating, setGenerating] = useState(false)
  const [result, setResult] = useState<ReturnType<typeof generatePage> | null>(null)

  const confidenceLabel = useMemo(() => {
    if (!result) return null
    const pct = Math.round(result.confidence * 100)
    return pct >= 70 ? 'High match' : pct >= 45 ? 'Good match' : 'Exploratory'
  }, [result])

  const handleGenerate = () => {
    setGenerating(true)
    setResult(null)
    window.setTimeout(() => {
      setResult(generatePage(prompt))
      setGenerating(false)
    }, 600)
  }

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Wand2 className="text-primary h-4 w-4" />
              Prompt
            </CardTitle>
            <CardDescription>Describe the UI you want to build.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="border-input focus-visible:ring-ring w-full resize-none rounded-lg border bg-transparent px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none"
              placeholder="Describe your component..."
            />
            <div className="flex flex-wrap gap-2">
              {AI_PROMPTS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPrompt(item.prompt)}
                  className="border-border text-muted-foreground hover:border-primary/30 hover:text-foreground rounded-md border px-2 py-1 text-xs transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <Button
              onClick={handleGenerate}
              disabled={generating || !prompt.trim()}
              className="w-full"
            >
              {generating ? 'Generating...' : 'Generate Component'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Output</CardTitle>
              {result && confidenceLabel && <Badge variant="secondary">{confidenceLabel}</Badge>}
            </div>
            <CardDescription>
              {result
                ? `${result.title} · template: ${result.templateId}`
                : 'NasiUI-compliant React component code.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {result ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {result.sections.map((section) => (
                    <Badge key={section.id} variant="outline">
                      {section.title}
                    </Badge>
                  ))}
                </div>
                <motion.pre
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-muted/50 max-h-[360px] overflow-auto rounded-lg p-4 font-mono text-xs leading-relaxed"
                >
                  {result.source}
                </motion.pre>
              </div>
            ) : (
              <div className="border-border text-muted-foreground flex min-h-[200px] items-center justify-center rounded-lg border border-dashed text-sm">
                {generating
                  ? 'Composing from NasiUI primitives...'
                  : 'Generated code will appear here'}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="mt-16 text-center">
        <p className="text-muted-foreground text-sm">
          <Sparkles className="mr-1 inline h-3.5 w-3.5" />
          v0.1 uses template matching. Real LLM generation is on the{' '}
          <Link href="/changelog" className="text-primary hover:underline">
            roadmap
          </Link>
          .
        </p>
      </div>
    </>
  )
}
