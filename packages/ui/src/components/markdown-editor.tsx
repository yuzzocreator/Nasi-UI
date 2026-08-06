'use client'

import * as React from 'react'
import { Eye, Edit3 } from 'lucide-react'
import { cn } from '../lib/cn'
import { Button } from './button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'
import { Textarea } from './textarea'

export interface MarkdownEditorProps {
  value?: string
  onChange?: (markdown: string) => void
  placeholder?: string
  className?: string
}

function renderMarkdown(md: string) {
  return md
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-4 mb-2">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-4 mb-2">$1</h1>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/gim, '<em>$1</em>')
    .replace(/`(.*?)`/gim, '<code class="rounded bg-muted px-1 py-0.5 text-sm">$1</code>')
    .replace(/\n/gim, '<br />')
}

function MarkdownEditor({ value = '', onChange, placeholder, className }: MarkdownEditorProps) {
  const [tab, setTab] = React.useState<'write' | 'preview'>('write')

  return (
    <div className={cn('overflow-hidden rounded-lg border', className)}>
      <Tabs value={tab} onValueChange={(v) => setTab(v as 'write' | 'preview')}>
        <div className="flex items-center justify-between border-b px-2">
          <TabsList className="h-9 bg-transparent">
            <TabsTrigger value="write" className="gap-1.5 text-xs">
              <Edit3 className="h-3.5 w-3.5" /> Write
            </TabsTrigger>
            <TabsTrigger value="preview" className="gap-1.5 text-xs">
              <Eye className="h-3.5 w-3.5" /> Preview
            </TabsTrigger>
          </TabsList>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-xs"
            onClick={() => onChange?.('')}
          >
            Clear
          </Button>
        </div>
        <TabsContent value="write" className="m-0">
          <Textarea
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder ?? 'Write markdown…'}
            className="min-h-[200px] resize-y rounded-none border-0 shadow-none focus-visible:ring-0"
          />
        </TabsContent>
        <TabsContent value="preview" className="m-0">
          <div
            className="prose prose-sm dark:prose-invert min-h-[200px] max-w-none p-4 text-sm"
            dangerouslySetInnerHTML={{
              __html:
                renderMarkdown(value) || '<p class="text-muted-foreground">Nothing to preview</p>',
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export { MarkdownEditor }
