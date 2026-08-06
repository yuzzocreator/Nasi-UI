import * as React from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface InlineErrorProps extends React.HTMLAttributes<HTMLParagraphElement> {
  message?: string
}

export function InlineError({ message, className, children, ...props }: InlineErrorProps) {
  const content = message ?? children
  if (!content) return null

  return (
    <p
      role="alert"
      className={cn('text-destructive flex items-center gap-1.5 text-sm', className)}
      {...props}
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      {content}
    </p>
  )
}
