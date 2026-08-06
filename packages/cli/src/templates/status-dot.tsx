import * as React from 'react'
import { cn } from '@/lib/utils'

export type StatusDotVariant = 'online' | 'offline' | 'busy' | 'away' | 'default'

export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: StatusDotVariant
  pulse?: boolean
}

const statusColors: Record<StatusDotVariant, string> = {
  online: 'bg-emerald-500',
  offline: 'bg-muted-foreground',
  busy: 'bg-destructive',
  away: 'bg-amber-500',
  default: 'bg-primary',
}

export function StatusDot({ status = 'default', pulse, className, ...props }: StatusDotProps) {
  return (
    <span className={cn('relative inline-flex', className)} {...props}>
      <span className={cn('h-2.5 w-2.5 rounded-full', statusColors[status])} />
      {pulse && (
        <span
          className={cn(
            'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75',
            statusColors[status],
          )}
        />
      )}
    </span>
  )
}
