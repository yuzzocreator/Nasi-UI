'use client'

import * as React from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export interface BannerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'info' | 'success' | 'warning' | 'destructive'
  dismissible?: boolean
  onDismiss?: () => void
  action?: React.ReactNode
}

const variantStyles = {
  default: 'border-border bg-muted/50 text-foreground',
  info: 'border-primary/30 bg-primary/10 text-foreground',
  success: 'border-emerald-500/30 bg-emerald-500/10 text-foreground',
  warning: 'border-amber-500/30 bg-amber-500/10 text-foreground',
  destructive: 'border-destructive/30 bg-destructive/10 text-foreground',
}

export function Banner({
  className,
  variant = 'default',
  dismissible,
  onDismiss,
  action,
  children,
  ...props
}: BannerProps) {
  const [visible, setVisible] = React.useState(true)
  if (!visible) return null

  return (
    <div
      role="status"
      className={cn(
        'flex items-center justify-between gap-4 border-b px-4 py-3 text-sm',
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      <div className="flex-1">{children}</div>
      <div className="flex items-center gap-2">
        {action}
        {dismissible && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => {
              setVisible(false)
              onDismiss?.()
            }}
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
