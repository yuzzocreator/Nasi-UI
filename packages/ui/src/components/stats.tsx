import * as React from 'react'
import { cn } from '../lib/cn'
import { formatNumber } from '@nasiui/utils'

export interface StatItem {
  label: string
  value: number | string
  change?: string
  trend?: 'up' | 'down' | 'neutral'
}

export interface StatsProps extends React.HTMLAttributes<HTMLDivElement> {
  items: StatItem[]
}

function Stats({ className, items, ...props }: StatsProps) {
  return (
    <div
      className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-4', className)}
      {...props}
    >
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border bg-card p-6 shadow-sm">
          <p className="text-sm text-muted-foreground">{item.label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight">
            {typeof item.value === 'number' ? formatNumber(item.value) : item.value}
          </p>
          {item.change ? (
            <p
              className={cn(
                'mt-1 text-xs font-medium',
                item.trend === 'up' && 'text-success',
                item.trend === 'down' && 'text-destructive',
                item.trend === 'neutral' && 'text-muted-foreground',
              )}
            >
              {item.change}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export { Stats }
