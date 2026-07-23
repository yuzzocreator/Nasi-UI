import * as React from 'react'
import { cn } from '../lib/cn'

export interface TimelineItem {
  id: string
  title: string
  description?: string
  date?: string
  icon?: React.ReactNode
}

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  items: TimelineItem[]
}

function Timeline({ className, items, ...props }: TimelineProps) {
  return (
    <div className={cn('relative space-y-0', className)} {...props}>
      {items.map((item, index) => (
        <div key={item.id} className="relative flex gap-4 pb-8 last:pb-0">
          {index < items.length - 1 ? (
            <span className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-border" aria-hidden />
          ) : null}
          <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-background text-muted-foreground">
            {item.icon ?? <span className="h-2 w-2 rounded-full bg-primary" />}
          </div>
          <div className="flex-1 pt-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-semibold">{item.title}</h4>
              {item.date ? (
                <time className="text-xs text-muted-foreground">{item.date}</time>
              ) : null}
            </div>
            {item.description ? (
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  )
}

export { Timeline }
