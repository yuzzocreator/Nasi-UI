'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { CopyButton } from '@/components/ui/copy-button'

export interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  code: string
  language?: string
  showLineNumbers?: boolean
  showCopy?: boolean
}

export function CodeBlock({
  code,
  language,
  showLineNumbers = false,
  showCopy = true,
  className,
  ...props
}: CodeBlockProps) {
  const lines = code.split('\n')

  return (
    <div className="relative overflow-hidden rounded-lg border bg-muted/40">
      {(language || showCopy) && (
        <div className="flex items-center justify-between border-b bg-muted/60 px-3 py-1.5">
          <span className="text-xs text-muted-foreground">{language ?? 'code'}</span>
          {showCopy && <CopyButton value={code} size="sm" variant="ghost" />}
        </div>
      )}
      <pre
        className={cn('overflow-x-auto p-4 text-sm leading-relaxed', className)}
        {...props}
      >
        <code>
          {showLineNumbers
            ? lines.map((line, i) => (
                <div key={i} className="table-row">
                  <span className="table-cell select-none pr-4 text-right text-muted-foreground">
                    {i + 1}
                  </span>
                  <span className="table-cell">{line}</span>
                </div>
              ))
            : code}
        </code>
      </pre>
    </div>
  )
}
