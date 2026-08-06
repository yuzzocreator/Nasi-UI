'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Spinner } from '@/components/ui/spinner'

export interface SpinnerOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  visible?: boolean
  label?: string
  fullScreen?: boolean
}

export function SpinnerOverlay({
  visible = true,
  label = 'Loading…',
  fullScreen,
  className,
  ...props
}: SpinnerOverlayProps) {
  if (!visible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={cn(
        'bg-background/80 flex flex-col items-center justify-center gap-3 backdrop-blur-sm',
        fullScreen ? 'fixed inset-0 z-50' : 'absolute inset-0 z-10 rounded-[inherit]',
        className,
      )}
      {...props}
    >
      <Spinner className="h-8 w-8" />
      <span className="text-muted-foreground text-sm">{label}</span>
    </div>
  )
}
